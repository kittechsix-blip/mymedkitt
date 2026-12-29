import{xd as h,yd as b}from"./shared-06qbxmbt.js";import"./shared-x43f9v0e.js";var u=h,v=[{text:"Bleeding: resuscitate the mother first and call obstetrics, anesthesia and neonatal",nodeId:"plac-unstable"},{text:"No digital vaginal exam until ultrasound has excluded previa",nodeId:"plac-unstable"},{text:"A normal ultrasound does not exclude abruption",nodeId:"plac-abruption"},{text:"Do not pull on an adherent placenta",nodeId:"plac-accreta"},{text:"Suspected vasa previa: immediate cesarean, do not delay to confirm",nodeId:"plac-vasa"}],k=[{id:"plac-start",type:"question",module:1,title:"Placental Disorders: What Is the Problem?",summary:"Heavy bleeding or unstable? Start resuscitation first.",body:`[Placental Disorders Steps Summary](#/info/plac-steps)

**Treat first** [1]
• The mother is stabilized before the fetus is assessed
• No digital vaginal exam until ultrasound has excluded previa`,options:[{label:"Unstable or heavy bleeding",description:"First minutes",next:"plac-unstable",urgency:"critical"},{label:"Bleeding after 20 weeks",description:"Abruption, previa, vasa previa, accreta",next:"plac-bleeding",urgency:"urgent"},{label:"After delivery",description:"Retained, adherent or late bleeding",next:"plac-after"},{label:"Fever",description:"Intraamniotic and placental infection",next:"plac-iai"},{label:"Found on ultrasound",description:"Low placenta, clot, scar, shape or mass",next:"plac-found"},{label:"Less fetal movement or no clear cause",description:"Insufficiency, fetomaternal hemorrhage",next:"plac-dfm"}],calculatorLinks:[{kind:"info",id:"plac-index",label:"All Placental Disorders",slot:"choices"}],citation:[1],safetyLevel:"critical"},{id:"plac-unstable",type:"result",module:1,title:"First Minutes: Bleeding in Pregnancy",recommendation:"Resuscitate the mother: left tilt, two large IVs, crossmatch and fibrinogen. Call obstetrics, anesthesia and neonatal now. No digital exam.",body:`**Do now** [1]
1. Airway, breathing, circulation. Stabilize the mother before assessing the fetus
2. Left lateral tilt and keep her warm
3. Two large IVs, 14 gauge
4. CBC, coagulation tests, fibrinogen, kidney and liver tests, crossmatch 4 units
5. Call obstetrics, anesthesia, neonatal team and blood bank. Massive bleeding: [Massive Transfusion](#/tree/massive-transfusion)
6. Cannot wait for crossmatch: O RhD-negative blood
7. Continuous fetal monitoring once the mother is being resuscitated, if viable
8. Rh negative: anti-D [18]

**Never**
• Digital vaginal exam before ultrasound has excluded previa [1]
• Tocolysis for major bleeding, instability or fetal compromise [1]
• Waiting for ultrasound to treat abruption. A normal scan does not exclude it [1]

**Speculum before the placenta is located: sources differ**

| Source | Speculum |
|---|---|
| SOGC trauma 2015 | Defer until previa excluded, from 23 weeks [13] |
| WHO 2017 | Careful speculum exam may be done [10] |
| AFP 2025 | Sterile speculum is safe at any placental site [15] |

**Blood products: sources differ**

| Source | Guidance |
|---|---|
| RCOG 2011, relentless bleeding | Up to 1 L FFP and 10 units cryoprecipitate empirically [1] |
| RCOG 2011 fibrinogen | Cryoprecipitate under 100 mg/dL [1] |
| WHO 2025, after birth | Keep fibrinogen at least 200 mg/dL [9] |
| ACOG/SMFM 2018 | Under 200 mg/dL goes with severe hemorrhage [5] |

**Tranexamic acid before birth**
• Its evidence is for bleeding after birth [9]
• A Norwegian guideline suggests 1 g slow IV, 1 mL per minute, for acute major bleeding before birth [16]
• After birth: [Tranexamic acid](#/drug/tranexamic-acid/postpartum) within 3 hours [9]

**Also**
• No obstetrics on site: stabilize and transfer to a maternity unit that can resuscitate and deliver [1]
• Maternal cardiac arrest: [Resuscitative Hysterotomy](#/tree/resuscitative-hysterotomy), by 4 minutes when possible [13]

**Next:** [Which cause?](#/node/plac-bleeding) · [Compare](#/info/plac-compare) · [After delivery](#/node/plac-after)`,citation:[1,5,9,10,13,15,16,18],confidence:"recommended",safetyLevel:"critical"},{id:"plac-bleeding",type:"question",module:2,title:"Bleeding After 20 Weeks: Which Fits?",summary:"Get the placental site by ultrasound before any digital exam.",body:`[Compare the four causes](#/info/plac-compare)

Consider uterine rupture with a prior cesarean or uterine surgery and sudden pain: [Uterine Rupture](#/tree/pph/node/pph-rupture). [24]`,options:[{label:"Pain, tense uterus or trauma",description:"Abruption",next:"plac-abruption",urgency:"critical"},{label:"Painless, or low placenta on a scan",description:"Placenta previa",next:"plac-previa",urgency:"urgent"},{label:"Bleeding as membranes broke",description:"Vasa previa",next:"plac-vasa",urgency:"critical"},{label:"Previa with a prior cesarean",description:"Accreta spectrum",next:"plac-accreta",urgency:"urgent"}],citation:[1,24]},{id:"plac-abruption",type:"result",module:2,title:"Placental Abruption",recommendation:"Treat on clinical grounds: resuscitate, monitor the fetus, call obstetrics. Compromise of mother or fetus means immediate delivery.",images:[b("abruptionUs"),b("abruptionSpecimen")],body:`**Treat now**
• [First Minutes](#/node/plac-unstable): IVs, crossmatch, coagulation, fibrinogen [1]
• Fetus compromised: cesarean while resuscitating the mother [1]
• Fibrinogen under 200 mg/dL warns of severe bleeding. It does not diagnose abruption [1][5]
• Fetal death with a stable mother: vaginal birth for most [1]
• Expect postpartum hemorrhage: [PPH](#/tree/pph). Coagulopathy: [DIC](#/tree/dic) [1]
• Rh negative: anti-D, and Kleihauer-Betke to size the dose [1][4]

**Never**
• Never let ultrasound rule it out. Sensitivity 24%, about 1 in 4 found [1]. SMFM gives 20 to 50% missed [4]
• No tocolysis [1]
• The Kleihauer-Betke test does not diagnose it [1]

**Think of it**
• Continuous pain, bleeding, tender woody uterus, contractions, abnormal tracing [1][4]
• Bleeding can be hidden. A posterior placenta may give only back pain [4][16]
• Pain, bleeding and a tense uterus together in only about 10% [15]
• Prior abruption, hypertension or preeclampsia, trauma, cocaine, smoking, ruptured membranes, growth restriction, polyhydramnios [1]
• About 70% occur in low-risk pregnancies [1]

**Confirm**
• Clinical diagnosis with fetal monitoring. Tracing abnormal in 69% [1]
• Ultrasound: collection behind the placenta, thick placenta, jelly-like shake on probe pressure [16]
• Blood in a red-top tube should clot within 6 minutes [4] (WHO: 7 minutes) [10]
• Severe-range blood pressure or low platelets: [Preeclampsia and HELLP](#/node/plac-preeclampsia)

**After trauma: sources differ**

| Source | Monitor at least 4 hours | Monitor 24 hours |
|---|---|---|
| SOGC 2015 | All viable, 23 weeks or more | Tenderness, marked pain, bleeding, over 1 contraction in 10 minutes, ruptured membranes, abnormal tracing, high-risk mechanism, fibrinogen under 200 mg/dL [13] |
| AFP 2014 | Over 20 weeks | 6 or more contractions an hour (its table: 3 to 7), bad tracing, bleeding, tenderness, serious injury, positive Kleihauer-Betke [14] |

Abruption can appear up to 24 hours after trauma. [14] [Pregnancy Trauma](#/tree/pregnancy-trauma/node/preg-trauma-abruption)

**Disposition** [1]
• More than spotting, or still bleeding: admit until it stops
• Spotting that has stopped, previa excluded, reassuring assessment: may go home
• Delivery timing: [table by disorder](#/info/plac-timing)`,citation:[1,4,5,10,13,14,15,16],confidence:"recommended",safetyLevel:"critical"},{id:"plac-previa",type:"result",module:2,title:"Placenta Previa and Low-Lying Placenta",recommendation:"No digital exam. Locate the placenta by ultrasound and call obstetrics. Heavy, continuing bleeding needs cesarean at any gestational age.",images:[b("previa")],body:`**Treat now**
• Active bleeding: two large IVs, crossmatch 2 to 4 units [4]. Heavier: [First Minutes](#/node/plac-unstable)
• Heavy and continuous: cesarean whatever the maturity [10]
• Late preterm and bleeding actively: do not delay delivery to give steroids [4]
• Rh negative: anti-D [1]

**Never**
• Digital vaginal exam [1]
• Tocolysis when delivery is indicated [2]

**Think of it**
• Classically painless bleeding with a soft, non-tender uterus and a high presenting part [1][4]
• Pain or contractions can coexist [2]
• Intercourse may set it off [10]
• Prior previa, prior cesarean (risk rises with each), assisted conception, smoking, age over 40, multiples [1][2]

**Confirm**
• Transvaginal ultrasound is the best test and is safe [2]
• Previa: placenta over the internal os. Low-lying: edge 20 mm or less from it, over 16 weeks [2]
• Most seen in the second trimester clear by 32 weeks [2]
• A 2026 RCOG edition exists and was not read [2]

**Disposition**
• More than spotting, or still bleeding: admit [1]
• A first small bleed that has stopped may be observed [4]
• After a heavy bleed that stops, SMFM describes 24 to 48 hours of observation [4]
• Previa is delivered by cesarean [4]. [Timing](#/info/plac-timing)

**Next:** [Could it be accreta?](#/node/plac-accreta)`,citation:[1,2,4,10],confidence:"recommended",safetyLevel:"critical"},{id:"plac-vasa",type:"result",module:2,title:"Vasa Previa",recommendation:"Bleeding as the membranes break with a bad fetal tracing: immediate cesarean and neonatal blood. Do not delay delivery to confirm.",images:[b("vasa"),b("velamentous")],body:`**Treat now** [3]
• Emergency cesarean and neonatal resuscitation with blood ready
• Do not wait for a test for fetal blood
• At birth clamp the cord early and leave a long stump for an umbilical line [1]
• [Acute vasa previa](#/tree/cord-emergencies/node/cord-vasa-acute)

**Never**
• Delay delivery to confirm the diagnosis [3]
• Rupture the membranes over a known vasa previa [3]

**Think of it** [3]
• Painless dark red bleeding when the membranes rupture, with acute fetal compromise
• The blood is fetal. Term fetal blood volume is about 80 to 100 mL per kilogram: 240 to 300 mL at 3 kg
• Pulsating vessels may be felt inside the os
• Velamentous cord, low-lying placenta, extra or bilobed lobe, assisted conception, twins

**Confirm, only if stable**
• Transvaginal color and pulsed Doppler [3][4]
• RCOG 2018: vessel in the membranes within 2 cm of the os [3]. Delphi 2024: not limited to 2 cm [25]

**Disposition**
• Known and stable: admit under obstetrics. [Delivery plan](#/tree/cord-emergencies/node/cord-vasa-planned) · [Timing](#/info/plac-timing)
• Undiagnosed, fetal deaths are at least 60%. Diagnosed before birth, survival is over 95% [3]`,citation:[1,3,4,25],confidence:"recommended",safetyLevel:"critical"},{id:"plac-accreta",type:"result",module:2,title:"Placenta Accreta Spectrum",recommendation:"Do not pull. Leave an adherent placenta in place, pause, and get an experienced surgeon, anesthesia, more IV access and blood.",images:[b("accretaBladder"),b("accretaHigh")],body:`**Treat now**
• Found unexpectedly at delivery: pause until surgical expertise arrives. Alert anesthesia and critical care, add IVs, order blood [5]
• Baby delivered: placenta stays in; emergency hysterectomy [2]
• Stable but no one can operate well: pack, tranexamic acid, transfuse, transfer [5]
• Bleeding: [First Minutes](#/node/plac-unstable) · [Massive Transfusion](#/tree/massive-transfusion)
• Known accreta with late preterm bleeding: delivery, delayed only briefly to organize if stable [4]
• After a vaginal birth: the consensus gives no separate algorithm [5]

**Never**
• Force the placenta out [5]
• Watch and wait with major bleeding [2]
• Let a normal ultrasound exclude it [5]

**Think of it: previa plus prior cesareans** [5]

| Prior cesareans | Accreta risk with previa |
|---|---|
| None | 3% |
| 1 | 11% |
| 2 | 40% |
| 3 | 61% |
| 4 or more | 67% |

RCOG 2018 words the same figures as one to five cesareans. [2]
• Without previa: 0.3% after one cesarean to 6.7% after five or more [5]
• Prior accreta, uterine surgery or curettage, manual removal, IVF, scar pregnancy [2][5]

**Confirm** [5]
• Ultrasound: previa (over 80%), many lacunae, lost clear zone, myometrium under 1 mm, abnormal bladder line, bridging vessels
• MRI is not the first test

**Disposition**
• Plan delivery at a level III or IV maternal center [5]
• Scheduled at 34 0/7 to 35 6/7 (ACOG/SMFM) [5]. [Other guidelines](#/info/plac-timing)
• [Accreta in postpartum hemorrhage](#/info/pph-accreta)`,citation:[2,4,5],confidence:"recommended",safetyLevel:"critical"},{id:"plac-after",type:"question",module:3,title:"After Birth: What Is Happening?",summary:"Heavy bleeding? Start PPH care while you find the cause.",body:"[Examine the placenta](#/info/plac-exam)",options:[{label:"Placenta still in",description:"Time limits and manual removal",next:"plac-retained",urgency:"urgent"},{label:"Placenta will not separate",description:"Accreta spectrum",next:"plac-accreta",urgency:"critical"},{label:"Bleeding days to weeks later",description:"Retained products, subinvolution",next:"plac-late"}],calculatorLinks:[{kind:"tree",id:"pph",label:"Postpartum Hemorrhage",slot:"choices"},{kind:"tree",id:"peripartum-infection",node:"ppi-postpartum",label:"Fever After Birth",slot:"choices"}],citation:[10]},{id:"plac-retained",type:"result",module:3,title:"Retained Placenta and Manual Removal",recommendation:"Bleeding with the placenta in: remove it now, with anesthesia or analgesia, a uterotonic, antibiotic and blood ready.",body:`**Time limits without bleeding: sources differ**

| Source | When to act |
|---|---|
| WHO 2025 | 15 minutes: controlled cord traction, empty bladder. 30: prepare manual removal [9] |
| NICE 2026 | Delayed at 30 minutes with active management, 60 without [11] |
| WHO 2017 | 30 minutes: manual removal; may watch 30 more [10] |

**Treat now**
• IV, crossmatch, empty the bladder [10]
• Bleeding: uterotonic [9][11]. [Oxytocin](#/drug/oxytocin/postpartum) 10 units IM or IV with controlled cord traction [10]
• NICE: no uterine exploration without an anesthetic [11]. WHO 2017 also allows slow IV morphine and diazepam (separate syringes) or ketamine; no opioids or sedatives in shock [10]
• Antibiotic once: ampicillin 2 g IV or cefazolin 1 g IV [9][10]

**Manual removal** [10]
1. Long sterile gloves. Hold the clamped cord level with the floor
2. Follow the cord into the uterus with the other hand
3. Move the cord hand to the abdomen and steady the fundus
4. Find the placental edge. With fingers together, open the plane all round with the side of the hand
5. Check the cavity. Bring the placenta out while pushing the fundus the opposite way
6. Oxytocin 20 units in 1 L at 60 drops per minute, and massage
7. Still heavy: ergometrine 0.2 mg IM (not with hypertension [1]) or a prostaglandin
8. Inspect placenta, cervix and vagina. Vitals every 15 minutes for 2 hours, then every 30 minutes for 6 hours

Hand position: [MSF guide](https://medicalguidelines.msf.org/en/viewport/ONC/english/9-2-manual-removal-of-the-placenta-51417920.html) · [Merck video](https://www.merckmanuals.com/professional/multimedia/video/manual-removal-of-the-placenta)

**Stuck**
• Very adherent: suspect [accreta](#/node/plac-accreta) and go to laparotomy [10]
• Tight ring or long delay: remove in pieces with fingers, ovum forceps or a wide curette [10]

**Never**
• Pull hard on the cord or push on the fundus: inversion or a torn cord [10]
• Ergometrine or dinoprostone while the placenta is retained [9]
• Inject the umbilical vein [11]

**Uterus not felt, shock out of proportion:** inversion. Stop uterotonics and push the fundus back at once; an attached placenta stays on until it is back [24]. [Uterine Inversion](#/tree/pph/node/pph-uterine-inversion)

**Disposition:** admit under obstetrics. [Send the placenta](#/info/plac-exam)`,citation:[1,9,10,11,24],confidence:"recommended",safetyLevel:"critical"},{id:"plac-late",type:"result",module:3,title:"Late Bleeding After Birth",recommendation:"Resuscitate if needed, get Doppler ultrasound and hCG, and call obstetrics before anyone curettes the uterus.",images:[b("rpoc")],body:`**Think of it** [28]
• From 24 hours to 12 weeks after birth (WHO 2017: to 6 weeks) [10]
• Retained products, subinvolution of the placental site, endometritis, trophoblastic disease, arteriovenous malformation, pseudoaneurysm

**Confirm**
• Transvaginal ultrasound first. An echogenic mass is the best sign [26]
• Endometrium under 10 mm with no mass makes retained tissue unlikely; negative predictive value 96%, positive 46% [26]
• ED ultrasound: sensitivity 79%, specificity 94%, in a group that included pregnancy loss [27]
• Increased myometrial flow is usually normal [28]. Possible malformation: image further before any surgery [26]
• Bleeding that persists after any pregnancy: send hCG [56]

**Treat**
• Heavy: [Postpartum Hemorrhage](#/tree/pph)
• Fever or tender uterus: [Endometritis](#/tree/peripartum-infection/node/ppi-endo)
• Raised hCG: [After a mole](#/tree/molar-pregnancy/node/molar-after)

**Disposition:** obstetrics or gynecology decides on admission and evacuation.`,citation:[10,26,27,28,56],confidence:"recommended",safetyLevel:"warning"},{id:"plac-iai",type:"result",module:4,title:"Fever: Intraamniotic Infection",recommendation:"Start antibiotics as soon as you suspect it, call obstetrics for delivery, and monitor mother and fetus.",body:`**Treat now**
• [Antibiotics and delivery plan](#/tree/peripartum-infection/node/ppi-iai-rx): doses, penicillin allergy, cesarean additions
• Sepsis or shock: [Sepsis](#/tree/sepsis)

**Suspect it** [30]
• 39.0°C or higher alone
• 38.0 to 38.9°C with one clinical risk factor: [Criteria](#/tree/peripartum-infection/node/ppi-iai)
• It can be diagnosed without fever when other signs are present

**Never**
• Cesarean for infection alone: rarely if ever a reason [29]

**Note:** these data are from term and labor. Guidance for a preterm patient not in labor was not found. WHO requires no clinical infection before giving steroids. [34]

**Other causes of fever:** [Listeria, malaria, syphilis](#/node/plac-other) · After birth: [Postpartum infection](#/tree/peripartum-infection)

**Disposition:** admit to labor and delivery.`,citation:[29,30,34],confidence:"recommended",safetyLevel:"critical"},{id:"plac-fmh",type:"result",module:4,title:"Fetomaternal Hemorrhage and Rh",recommendation:"Send Kleihauer-Betke or flow cytometry, monitor the fetus, call obstetrics. Rh negative: anti-D within 72 hours.",images:[b("sinusoidal")],body:`**Think of it**
• Less fetal movement, sinusoidal tracing, signs of fetal anemia, fetal death [20]
• Acute: fetal hypovolemia and shock. Chronic: heart failure and hydrops [21]
• A normal Doppler and tracing do not exclude fetal anemia [20]

**Dose**
• 300 mcg covers 15 mL of red cells, about 30 mL fetal blood [17]
• Fraction of a vial: round up [17]; the AABB rule also adds one [23]
• Missed the 72 hours: SOGC allows up to 28 days [19]
• [Worked example and differences](#/info/plac-rh)

**Never**
• Use the Kleihauer-Betke test to diagnose abruption [1]

**Disposition:** obstetrics, with fetal monitoring.`,calculatorLinks:[{id:"kb-dosing",label:"KB Dosing"},{id:"rhig-calculator",label:"Rh Immune Globulin Decision"}],citation:[1,17,19,20,21,23],confidence:"recommended",safetyLevel:"warning"},{id:"plac-dfm",type:"result",module:4,title:"Less Fetal Movement and Placental Insufficiency",recommendation:"A heart tone alone is not reassurance. Send her for cardiotocography now and ultrasound if it recurs or concern remains.",images:[b("normalTrace"),b("sinusoidal")],body:`**Treat now**
• Confirm the fetus is alive [32]
• Over 26 weeks: immediate in-person review with cardiotocography [31]
• 24 to 26 weeks: heartbeat, fundal height, blood pressure, urine protein [31]
• Abnormal tracing: obstetrics now; think [fetomaternal hemorrhage](#/node/plac-fmh) [20]

**Ultrasound**
• First episode with a normal computerized tracing and no other reason: not required [32]
• Recurrent after 28 weeks: growth, fluid, umbilical artery Doppler [32]

**Placental insufficiency** [33]
• Estimated weight or abdominal circumference under the 10th centile
• Absent end-diastolic flow: admit, steroids, tracing at least daily
• [Delivery timing](#/info/plac-timing)

**Also think of**
• COVID placentitis after recent infection: it can cause stillbirth without fetal infection [46]

**Never**
• Rely on a home heart-rate device or a movement count for reassurance [31]

**Disposition**
• After 38+6 weeks, discuss induction [32]
• A 2026 RCOG guideline on reduced movements exists and was not read [31]`,citation:[20,31,32,33,46],confidence:"recommended",safetyLevel:"warning"},{id:"plac-preeclampsia",type:"result",module:4,title:"Preeclampsia and HELLP",recommendation:"Treat severe-range blood pressure within 30 to 60 minutes and use the matching consult.",body:`• [Severe blood pressure treatment](#/tree/htn-pregnancy/node/htnp-severe-acute) [35]
• [Eclampsia](#/tree/eclampsia)
• [HELLP](#/tree/htn-pregnancy/node/htnp-hellp)
• Bleeding or pain: think [abruption](#/node/plac-abruption) [1]`,citation:[1,35],confidence:"recommended",safetyLevel:"warning"},{id:"plac-found",type:"question",module:5,title:"Found on Ultrasound: What Do You See?",summary:"Pick the finding. Compare with the pictures if unsure.",body:"[Picture atlas](#/info/plac-us)",options:[{label:"Placenta over or near the os",next:"plac-previa"},{label:"Vessel over the os",next:"plac-vasa",urgency:"urgent"},{label:"Signs of accreta",next:"plac-accreta",urgency:"urgent"},{label:"Clot beside the sac",next:"plac-sch"},{label:"Sac in a cesarean scar",next:"plac-scar",urgency:"critical"},{label:"Odd shape, cord or mass",next:"plac-names"}],citation:[2]},{id:"plac-sch",type:"result",module:5,title:"Subchorionic Hematoma",recommendation:"With a live intrauterine pregnancy, manage as threatened miscarriage, settle Rh status and arrange obstetric follow-up.",images:[b("sch")],body:`**Treat now**
• Unstable or heavy bleeding: resuscitate and call gynecology
• [Threatened miscarriage care](#/tree/first-trimester/node/ft-threatened) · After IVF: [hematoma after ART](#/tree/ivf/node/ivf-sch)
• Rh: [Early pregnancy guidance](#/tree/rhogam-early-pregnancy)
• Progesterone: NICE notes a small benefit with early bleeding and a previous miscarriage; obstetrics decides [38]

**Confirm**
• Dark crescent between chorion and myometrium [36]

**Risk** [37]

| Outcome | Without | With hematoma |
|---|---|---|
| Miscarriage | 8.9% | 17.6% |
| Stillbirth | 0.9% | 1.9% |
| Abruption | 0.7% | 3.6% |
| Preterm birth | 10.1% | 13.6% |
| Ruptured membranes | 2.3% | 3.8% |

In assisted conception pregnancies a later analysis found no significant increase in early loss. [59]

**Disposition:** stable: outpatient obstetric follow-up with return precautions. No guideline specific to this finding was found.`,citation:[36,37,38,59],confidence:"consider"},{id:"plac-scar",type:"result",module:5,title:"Cesarean Scar Pregnancy",recommendation:"Call obstetrics now. No expectant management, no sharp curettage alone and no systemic methotrexate alone.",images:[b("scar")],body:`**Treat now** [39]
• Bleeding or unstable: resuscitate; [Massive Transfusion](#/tree/massive-transfusion)
• Obstetrics chooses operative resection, ultrasound-guided aspiration or intragestational methotrexate
• Rh: [Early pregnancy guidance](#/tree/rhogam-early-pregnancy)

**Think of it** [39]
• Early pregnancy implanted in a cesarean scar; high risk of severe harm

**Confirm:** ultrasound is the primary test. [39]

**Disposition**
• Same visit obstetric care
• If the pregnancy continues: repeat cesarean at 34 0/7 to 35 6/7 [39]`,citation:[39],confidence:"recommended",safetyLevel:"critical"},{id:"plac-names",type:"result",module:5,title:"Cord, Shape and Masses",recommendation:"Obstetrics or maternal-fetal medicine follows these. Before labor, ask whether fetal vessels cross the cervix.",images:[b("accessory"),b("dysplasia")],body:`**Velamentous cord insertion** (1.4%) [47]
• Cord vessels run through membrane. More stillbirth, abruption and preterm birth. Check for [vasa previa](#/node/plac-vasa)

**Marginal insertion** (6%) [48]
• Cord at the edge. Slightly more small babies, preeclampsia, abruption and stillbirth

**Succenturiate or multilobed** [49]
• Extra lobe with connecting vessels. More emergency cesarean. Look for a retained lobe after birth

**Placenta membranacea** (very rare) [49]
• Placenta over most of the sac. High rates of accreta and pregnancy loss

**Circumvallate:** raised rim on the fetal surface
• A meta-analysis found more preterm birth and abruption [49]; a 2024 study of scan-diagnosed cases found no worse outcomes [50]

**Chorioangioma** [51]
• Vascular tumor. Over 4 cm is giant: polyhydramnios, hydrops, fetal heart failure

**Mesenchymal dysplasia** [52]
• Large cystic placenta mistaken for a mole, often with a live fetus. Growth restriction, fetal death, Beckwith-Wiedemann. Genetics and maternal-fetal medicine

**Infarction or thick, bright placenta** [54]
• Some in normal pregnancy; more with preeclampsia, growth restriction, autoimmune disease, infection. Serial fetal checks

**Next:** [Twins, infections, lesions](#/node/plac-other)`,citation:[47,48,49,50,51,52,54],confidence:"consider"},{id:"plac-other",type:"result",module:5,title:"Twins, Infections and Other Names",recommendation:"Shared placenta with sudden swelling, pain, breathlessness or changed movements: same-day maternal-fetal medicine.",body:`**Twin-twin transfusion and TAPS** [40][41]
• One shared placenta. Surveillance every 2 weeks from 16 weeks; laser surgery for stage II to IV at 16 to 26 weeks

**Listeria** [42][43]
• Exposed, over 38.1°C, flu-like illness: culture blood and treat. Ampicillin 6 to 12 g a day IV for 14 days, consider gentamicin; trimethoprim-sulfamethoxazole for penicillin allergy. Afebrile with no symptoms: no testing

**Malaria** [44]
• Treat now: [Malaria](#/tree/malaria). Never primaquine or tafenoquine in pregnancy

**Syphilis** [45]
• Penicillin, desensitize if allergic. Treatment can bring on contractions or fetal distress: [Syphilis](#/tree/syphilis)

**COVID placentitis** [46]
• Can cause stillbirth. Monitor the fetus

**CMV** [33]
• Obstetric referral. A cause of unexplained growth restriction

**Perivillous fibrin, intervillositis, villitis** [53]
• Found on pathology. Cause growth restriction and fetal death and tend to recur: high-risk next pregnancy

**Choriocarcinoma, PSTT, ETT** [56]
• Can follow any pregnancy. Send hCG; gynecologic oncology. [Molar Pregnancy](#/tree/molar-pregnancy)`,citation:[33,40,41,42,43,44,45,46,53,56],confidence:"consider"}],x=k.length,y=["Start","Bleeding","After Birth","Fever and Fetus","Ultrasound Findings"];export{x as PLACENTAL_DISORDERS_NODE_COUNT,k as PLACENTAL_DISORDERS_NODES,y as PLACENTAL_DISORDERS_MODULE_LABELS,v as PLACENTAL_DISORDERS_CRITICAL_ACTIONS,u as PLACENTAL_DISORDERS_CITATIONS};
