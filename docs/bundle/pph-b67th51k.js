import"./shared-bhdkw3cb.js";var b=[{text:"Call for help: OB, anesthesia, blood bank, charge nurse",nodeId:"pph-call-team"},{text:"Two large-bore IVs, T&C 4-6 units, CBC/PT/PTT/fibrinogen",nodeId:"pph-access-labs"},{text:"Fundal massage immediately — do not delay",nodeId:"pph-massage-fundus"},{text:"Tranexamic acid 1 g IV within 3 hours",nodeId:"pph-txa"},{text:"Start oxytocin infusion — never give IV push",nodeId:"pph-oxytocin"},{text:"Check the 4 T's: Tone, Trauma, Tissue, Thrombin",nodeId:"pph-four-ts"},{text:"If ongoing bleeding: Bakri balloon ± MTP activation",nodeId:"pph-bakri"}],a=[{id:"pph-start",type:"info",module:1,title:"Postpartum Hemorrhage",body:`[PPH Steps Summary](#/info/pph-steps-summary) — quick-reference checklist to review before and during resuscitation.

**Postpartum hemorrhage (PPH)** is the leading cause of maternal mortality worldwide and remains a top cause of preventable maternal death in the US. [1][2]

**Call for help early.** Mortality triples when diagnosis or escalation is delayed.

This consult walks through ED management of PPH in **6 modules**:

• Module 1: Recognition & Call for Help
• Module 2: Immediate Measures — massage, TXA, bimanual compression
• Module 3: 4 T's Differential — Tone, Trauma, Tissue, Thrombin
• Module 4: Uterotonic Ladder — Oxytocin → Methergine → Hemabate → Misoprostol
• Module 5: Advanced Interventions — Bakri balloon, MTP, surgical
• Module 6: Disposition

**This consult assumes the placenta has already delivered.** For active delivery in progress, see the [Precipitous Delivery](#/tree/precip-delivery) consult.`,citation:[1,2],next:"pph-definition",summary:"Leading cause of maternal mortality — call for help early. 6-module approach starts here.",skippable:!0,images:[{src:"images/pph/gray1170-uterine-artery.png",alt:"Schematic drawing of the uterine artery ascending along the lateral uterus and anastomosing with the ovarian artery, showing the vascular arcades feeding the fundus",caption:"Uterine vascular supply: uterine artery anastomoses with the ovarian artery — the rich arcade is why atony bleeds fast. (Gray's Anatomy, Plate 1170 — Public Domain.)"}]},{id:"pph-definition",type:"info",module:1,title:"PPH Definition (ACOG 2017)",body:`ACOG / reVITALize consensus definition (2017): [1]

**Cumulative blood loss ≥1000 mL** OR **blood loss accompanied by signs or symptoms of hypovolemia** within 24 hours following the birth process — regardless of delivery route.

**Timing:**
• **Primary (early) PPH** — within 24 hours of delivery — ~99% of cases
• **Secondary (late) PPH** — 24 hours to 12 weeks postpartum — think retained products, endometritis, subinvolution, gestational trophoblastic disease

**Incidence:** 3–5% of all deliveries; severe PPH (≥1500 mL or transfusion) in ~1–2%. [1][2]

**Underestimation is the rule.** Visual estimation undercounts blood loss by 30–50%. Use calibrated under-buttocks drapes, weigh sponges, and trust the vital signs and [shock index](#/calculator/shock-index) over the estimate.

**Most common cause:** uterine atony (~70–80% of cases). But **always check the 4 T's** — missing a laceration or retained placenta delays definitive treatment.`,citation:[1,2],next:"pph-initial-assess",summary:"≥1000 mL OR signs of hypovolemia within 24h post-delivery — EBL is underestimated 30-50%.",skippable:!0},{id:"pph-initial-assess",type:"question",module:1,title:"Hemodynamic Assessment",body:`Assess the patient **before** fixating on blood estimation:

• Vital signs — HR, SBP, SpO₂, mental status
• [Shock Index](#/calculator/shock-index) — HR/SBP ratio: ≥0.9 flags need for referral (sensitivity 100%); ≥1.4 urgent need for intervention; ≥1.7 high chance of adverse maternal outcome. Derived in low-resource settings (n=958), not yet prospectively validated [3]
• Skin: pallor, cold, clammy, mottling
• Urine output if catheterized

**Pregnancy physiology obscures early shock.** Healthy peripartum patients compensate well — tachycardia and narrowed pulse pressure appear before hypotension. By the time SBP drops, blood loss is often ≥25% of blood volume (~1500 mL).

**Use the shock index — it outperforms HR or SBP alone for detecting occult obstetric hemorrhage.** [3][4]`,citation:[3,4],options:[{label:"Unstable — SI >1.0, SBP <90, or altered mental status",description:"Activate hemorrhage protocol NOW",next:"pph-unstable",urgency:"critical"},{label:"Stable but actively bleeding",description:"Call team, initiate measures",next:"pph-call-team",urgency:"urgent"}],summary:"Shock Index ≥0.9 refer, ≥1.4 urgent intervention, ≥1.7 high risk (El Ayadi 2016). Pregnancy masks early hypotension."},{id:"pph-unstable",type:"info",module:1,title:"Unstable — Activate Protocol",body:`**HEMORRHAGE EMERGENCY — EXECUTE IN PARALLEL**

**Call STAT:** OB attending, anesthesia, charge nurse, blood bank ("MTP on standby for OB hemorrhage"), OR if not already aware.

**Position:** Trendelenburg, 2–3 assistants at bedside.

**Airway/Breathing:** High-flow O₂ via NRB, prepare for intubation if obtunded.

**Circulation:**
• **2 large-bore IVs (16-18g)** or IO if access fails
• **Warmed crystalloid** bolus (LR or NS) — 1–2 L, but **do not dilute** — move to blood products early
• **Emergency release O-negative blood** if crossmatched unavailable — 2 units
• **Activate [Massive Transfusion Protocol](#/tree/massive-transfusion)** if ongoing bleeding or [Shock Index](#/calculator/shock-index) >1.0 with blood loss

**Monitoring:** Foley for strict I/O, continuous pulse ox, ECG, arterial line if feasible.

**Keep warm** — hypothermia worsens coagulopathy. Warm blankets, Bair Hugger, warm fluids.

**The first 30 minutes determine outcome.** [1][5][8]`,citation:[1,5,8],next:"pph-call-team",summary:"Trendelenburg + 2 large-bore IVs + O-neg blood + activate MTP if SI >1.0. Keep patient warm.",safetyLevel:"critical"},{id:"pph-call-team",type:"info",module:1,title:"Team Assembly",body:`**CALL FOR HELP — assign roles:**

• **OB attending** — definitive management, surgical decisions
• **OB anesthesia** — airway, access, hemodynamic support, arterial line
• **Blood bank** — activate MTP, confirm sample available, send emergency-release cooler
• **Charge nurse** — runner, documentation, recorder
• **Second RN** — dedicated to medications and blood products
• **Pharmacy** — mix uterotonics, prepare TXA

---

**IF OB NOT AVAILABLE — alternative specialists:**

**Interventional Radiology (IR):**
• Uterine artery embolization (UAE) — 84-96% success rate
• Procedure time ~90 min; wait 30 min after prostaglandins (uterine artery spasm)
• **Fertility impact:** 70-80% can still conceive, BUT:
  - 24% recurrent PPH in future pregnancies (vs 6.6% baseline)
  - 3.4% placenta accreta risk in subsequent pregnancy
  - Higher preterm birth, placental abnormalities
• Best option when hemodynamically stable

**Vascular Surgery:**
• Internal iliac artery ligation — 75-88% success rate
• **No evidence of impaired future fertility** — collaterals re-establish
• 57% pregnancy rate within 1 year of ligation
• Call when IR unavailable or failed

**General/Trauma Surgery:**
• Emergency peripartum hysterectomy (last resort)
• Subtotal hysterectomy preferred in emergencies (faster, less blood loss)
• Call early if hysterectomy likely — they can assist or perform

**Hematology:**
• Call for massive PPH (>1500 mL) with coagulopathy
• DIC management, point-of-care testing guidance
• Fibrinogen replacement targets

---

**Announce clearly:** "Postpartum hemorrhage. Estimated blood loss X mL. We need [blood/team/OR]."

**Designate a timekeeper** — call out every 5 minutes. PPH mortality is driven by cumulative delay.

**Notify pediatrics** if newborn remains in the room — they should not be forgotten during maternal resuscitation. [5][9][20][21]`,citation:[5,9,20,21],next:"pph-access-labs",summary:"OB primary; if unavailable: IR (UAE 84-96% success, fertility impact), Vascular (IIA ligation, no fertility impact), Surgery (hysterectomy last resort), Hematology (DIC)."},{id:"pph-access-labs",type:"info",module:1,title:"Access, Labs & Blood",body:`**VASCULAR ACCESS**
• 2 large-bore IVs (16-18g) minimum — IO if peripheral access fails
• Arterial line if ongoing resuscitation

**LABS (send STAT)**
• CBC with platelets, fibrinogen, PT/PTT, INR
• **Type & crossmatch 4-6 units pRBC** (if not already typed, draw and send)
• Basic metabolic panel, LFTs, lactate
• Ionized calcium (hypocalcemia from citrated blood worsens coagulopathy)
• ABG if unstable

**FIBRINOGEN IS CRITICAL** — in pregnancy, baseline fibrinogen is elevated (400-600 mg/dL at term). A "normal" 300 mg/dL actually indicates consumption. **Fibrinogen <200 mg/dL** is the earliest lab marker of severe PPH and predicts massive hemorrhage. [1][6]

**BLOOD PRODUCTS — ORDER EARLY**
• 2 units pRBC emergency release (O-negative or type-specific if known)
• For MTP: 1:1:1 ratio of pRBC : FFP : platelets [See Massive Transfusion consult](#/tree/massive-transfusion)
• **Cryoprecipitate 10 units** if fibrinogen <200 mg/dL (target >200 mg/dL) [6]

**Consider Rh status** — document and plan for [Rh Immune Globulin (RhoGAM)](#/drug/rh-immune-globulin/rh negative postpartum) if Rh-negative mother. [23]`,citation:[1,6,9,23],next:"pph-massage-fundus",summary:"2 IVs, CBC/fibrinogen/coags/T&C 4-6u. Fibrinogen <200 = severe PPH. Early blood products."},{id:"pph-massage-fundus",type:"info",module:2,title:"Fundal Massage — Do This NOW",body:`**External fundal massage is the first mechanical intervention.** Do not wait for uterotonics to mix.

**TECHNIQUE**
1. Place one hand flat on the lower abdomen, palm over the uterine fundus
2. **Massage firmly in a circular motion** — "cup" the fundus and knead
3. Apply downward compression toward the pelvis
4. Continue until the uterus feels firm, globular, and well-contracted
5. **Keep massaging intermittently** for the first hour post-delivery — atony recurs

**ASSESS TONE CONSTANTLY**
• "Boggy" uterus = atony = active bleeding
• Firm, well-contracted uterus ≈ tone is not the primary problem

**EMPTY THE BLADDER** — a distended bladder prevents uterine contraction. Place a Foley catheter if not already done. This alone often reduces bleeding. [1][5]

**Fundal massage + bladder drainage is the fastest, cheapest, most forgotten intervention.** [5]`,citation:[1,5],next:"pph-txa",summary:"Cup fundus + circular massage + empty bladder — fastest intervention for atony."},{id:"pph-txa",type:"info",module:2,title:"Tranexamic Acid (TXA) — Within 3 Hours",body:`**Give [Tranexamic Acid](#/drug/tranexamic-acid/postpartum hemorrhage) 1 g IV over 10 minutes as soon as PPH is diagnosed.**

**EVIDENCE — WOMAN TRIAL (Lancet 2017)** [7]
• 20,060 women with PPH, 21 countries
• TXA vs placebo within 3 hours of delivery
• **Death from bleeding: 1.5% vs 1.9%** (RR 0.81, p=0.045)
• **Greater benefit when given within 3 hours of birth:** death from bleeding 1.2% vs 1.7% (RR 0.69, 95% CI 0.52-0.91). Give it as early as possible.
• **NO BENEFIT if given >3 hours post-delivery** — do not give late

**DOSE**
• 1 g IV over 10 minutes (infuse at 1 mL/min — faster infusion causes hypotension)
• **Repeat 1 g IV at 30 minutes** if bleeding continues or restarts within 24 hours

**NO DELAY FOR LABS OR FIBRINOGEN.** TXA is safe at standard obstetric doses — no increase in thromboembolic events in the WOMAN trial.

**CONTRAINDICATIONS**
• Known hypersensitivity
• Acquired defective color vision
• Active thromboembolic disease (rare to be true CI in active hemorrhage)

**DO NOT DELAY uterotonics or mechanical measures to give TXA** — it is an adjunct, not a substitute. [1][7][8]`,citation:[1,7,8],next:"pph-bimanual-compression",summary:"TXA 1g IV within 3h of delivery (WOMAN trial) — faster is better, repeat at 30 min if ongoing.",safetyLevel:"warning"},{id:"pph-bimanual-compression",type:"info",module:2,title:"Bimanual Uterine Compression",body:`**If bleeding continues despite massage and uterotonics are mixing — perform bimanual uterine compression.** This is the single most effective mechanical maneuver for uterine atony.

**TECHNIQUE** (see diagram)
1. **Gloved, dominant hand** — insert into vagina, form a fist, and press against the anterior vaginal fornix
2. **Non-dominant hand** — place flat on the abdomen and **cup the posterior uterine wall from above**
3. **Compress the uterus firmly between both hands** — the uterus is sandwiched anteriorly and posteriorly
4. Maintain compression continuously for **5-10 minutes or until bleeding controlled**
5. Keep pressure during transport to OR or interventional radiology

**What you are doing:** mechanically tamponading open arteries in the uterine wall and stimulating myometrial contraction.

**It is tiring.** Trade off with a second provider every 5 minutes if possible.

**Bimanual compression buys time** — for uterotonics to take effect, for blood to arrive, for OR/IR to be ready. It is a **bridge, not a destination**. [1][5]

**If bleeding does not slow within 5 minutes of compression + uterotonics → prepare for Bakri balloon and escalation.**`,citation:[1,5],next:"pph-four-ts",summary:"Vaginal fist + abdominal hand compress uterus between both — 5-10 min or until bleeding controlled.",safetyLevel:"warning",images:[{src:"images/pph/bimanual-compression.jpg",alt:"Cross-sectional illustration showing one hand in the vagina forming a fist beneath the uterus while the other hand presses the fundus through the abdominal wall, compressing the uterus between both hands",caption:"Bimanual uterine compression: vaginal fist anteriorly, abdominal hand posteriorly, compressing the uterus between them. (Hirst, A Text-Book of Obstetrics, 1898 — Public Domain.)"}]},{id:"pph-four-ts",type:"info",module:3,title:"The 4 T's of PPH",body:`[4 T's Differential Reference](#/info/pph-four-ts-info) — full differential with clinical clues.

**The 4 T's** is the universal PPH differential. Commit it to memory — you will use it in every hemorrhage. [1][5][8]

| **T** | **Cause** | **Frequency** | **Clinical clue** |
|---|---|---|---|
| **Tone** | Uterine atony | ~70-80% | Boggy, soft uterus; fundus above umbilicus |
| **Trauma** | Lacerations, hematoma, inversion, uterine rupture | ~20% | Firm uterus but active bleeding |
| **Tissue** | Retained placenta/products, accreta | ~10% | Incomplete placenta on exam; persistent bleeding |
| **Thrombin** | Coagulopathy (DIC, Amniotic Fluid Embolism, HELLP, dilutional) | <1% | Oozing from IV sites, hematuria, petechiae |

**Always check Tone first.** If the uterus is firm and well-contracted but bleeding continues — think **Trauma** or **Tissue**.

**Physical exam BEFORE diving deeper:**
• Fundus position and tone
• Speculum exam of cervix and vagina for lacerations
• Inspect placenta for completeness (every cotyledon, intact membranes)
• IV site oozing, gingival bleeding, petechiae (Thrombin)`,citation:[1,5,8],next:"pph-four-ts-q",summary:"Tone (70%) → Trauma (20%) → Tissue (10%) → Thrombin (<1%). Check tone first."},{id:"pph-four-ts-q",type:"question",module:3,title:"Primary Cause?",body:`Based on the exam, what is the most likely primary cause of bleeding?

**Tone = boggy/soft uterus**
**Trauma = firm uterus, active bleeding from canal, or signs of inversion/rupture**
**Tissue = incomplete placenta or persistent bleeding despite firm uterus and no lacerations**
**Thrombin = generalized oozing (IV sites, mucosa) or known coagulopathy/Amniotic Fluid Embolism**

If unclear, default to **Tone** — it is the most common and uterotonics buy time. [1][2]`,citation:[1,2],options:[{label:"Tone — Boggy uterus",description:"Uterine atony (most common)",next:"pph-atony-intro"},{label:"Trauma — Laceration, inversion, or rupture",description:"Genital tract injury",next:"pph-trauma-assess"},{label:"Tissue — Retained placenta/products",description:"Manual exploration needed",next:"pph-tissue"},{label:"Thrombin — Coagulopathy",description:"DIC, Amniotic Fluid Embolism, dilutional",next:"pph-thrombin"}],summary:"4-way branch: Tone (boggy) / Trauma (firm + bleeding) / Tissue (retained) / Thrombin (oozing)."},{id:"pph-trauma-assess",type:"question",module:3,title:"Trauma — Which Injury?",body:`**Firm uterus + active bleeding = trauma.** Speculum exam under adequate light and analgesia.

**Inspect systematically:**
• Cervix — grasp with ring forceps, walk around every quadrant
• Vagina — sidewalls and posterior fornix
• Perineum — 1st–4th degree laceration grading
• Vulvar/paravaginal mass — hematoma
• Fundus — appears indented or absent abdominally = uterine inversion

**Uterine rupture** (prior C-section, trauma, extreme multiparity) — severe pain, loss of fetal station, abdominal tenderness, hemodynamic collapse. [1][2][12]`,citation:[1,2,12],options:[{label:"Cervical / vaginal / perineal laceration",description:"Visible tear with active bleeding",next:"pph-laceration"},{label:"Uterine inversion",description:"Dimpled or absent fundus abdominally",next:"pph-uterine-inversion",urgency:"critical"},{label:"Vulvar / paravaginal hematoma",description:"Expanding firm mass",next:"pph-hematoma"},{label:"Suspected uterine rupture",description:"Severe pain, hemodynamic collapse",next:"pph-rupture",urgency:"critical"}],summary:"Speculum every quadrant — cervix, vagina, perineum. Check fundus for inversion."},{id:"pph-laceration",type:"info",module:3,title:"Laceration Repair",body:`**GENITAL TRACT LACERATIONS**

**Classification (perineal):**
• **1st degree** — skin/mucosa only
• **2nd degree** — extends to perineal muscles
• **3rd degree** — involves anal sphincter
• **4th degree** — extends through rectal mucosa

**Cervical lacerations** — common at 3 and 9 o'clock; bleed briskly. Use ring forceps to walk around the entire cervix.

**MANAGEMENT**
• **Optimize exposure** — adequate lighting, retractors, assistants, analgesia (pudendal block, regional, or moderate sedation)
• **Repair in layers** — 2-0 or 3-0 absorbable suture (Vicryl or chromic)
• **1st and 2nd degree** — can be repaired by EM provider if comfortable
• **3rd, 4th degree, or any cervical laceration** — defer to OB for specialist repair

**WHILE WAITING FOR REPAIR**
• Direct pressure with packed gauze against the tear
• Continue uterotonics and volume resuscitation
• **Never pack blindly** — identifying the source is essential

**Large cervical or high vaginal tears may be difficult to visualize** — move to OR for exam under anesthesia if not controlled. [1][8]`,citation:[1,8],next:"pph-bleeding-check",summary:"1st/2nd OK for EM; 3rd/4th/cervical → OB. Optimize exposure before repair.",images:[{src:"images/pph/perineal-laceration.jpg",alt:"Illustration of a postpartum perineum with a midline laceration extending through the perineal body, and an additional lateral vaginal sulcus tear",caption:"Perineal laceration with sulcus tear — inspect every quadrant before assuming atony. (Hirst, A Text-Book of Obstetrics, 1898 — Public Domain.)"}]},{id:"pph-uterine-inversion",type:"info",module:3,title:"Uterine Inversion — Emergency",body:`**UTERINE INVERSION — TRUE OBSTETRIC EMERGENCY**

Incidence: 1 in 2,000–20,000 deliveries. Mortality reaches 15% with delayed recognition. [10]

**CLINICAL CLUES**
• Sudden, profuse hemorrhage after placental delivery
• **Absent or dimpled fundus on abdominal palpation**
• Bluish-gray fleshy mass visible at introitus (complete inversion) or palpable in the vagina
• Neurogenic shock **out of proportion** to blood loss (vagal response from traction on peritoneum)

**IMMEDIATE MANAGEMENT — TIME-CRITICAL**

1. **STOP ALL UTEROTONICS** — contracted cervical ring prevents replacement
2. **Call OB and anesthesia STAT** — may need general anesthesia or tocolysis
3. **Attempt manual replacement immediately** — Johnson maneuver:
   • Grasp the inverted uterus with the palm of the hand, fingers splayed
   • **Push the fundus upward along the long axis of the vagina** toward the umbilicus
   • Hold continuously until the uterus is reverted
   • Do NOT release until uterotonics are administered to maintain tone

4. **If cervical ring has formed** — use tocolysis to relax:
   • Nitroglycerin 50-100 mcg IV push (quick, reversible) OR
   • [Terbutaline](#/drug/terbutaline/uterine tocolysis) 0.25 mg IV/SC OR
   • Magnesium sulfate 2-4 g IV over 5-10 min OR
   • General anesthesia (halogenated agent) for uterine relaxation

5. **Once replaced** → resume uterotonics to prevent re-inversion

**IF MANUAL REPLACEMENT FAILS** → OR for operative replacement (Huntington or Haultain procedure).

**Do not attempt to remove an adherent placenta before reducing the inversion** — unnecessary traction worsens the problem. [1][5][10]`,citation:[1,5,10],next:"pph-bleeding-check",summary:"STOP uterotonics → Johnson maneuver (push fundus up) → tocolyze if needed → resume uterotonics.",safetyLevel:"critical",images:[{src:"images/pph/uterine-inversion.jpg",alt:"Line drawing showing complete uterine inversion with the fundus protruding through the cervix into the vagina with the placenta still attached",caption:"Complete uterine inversion — fundus protrudes through the cervix into the vagina. (Lusk, The Science and Art of Midwifery, 1897 — Public Domain.)"},{src:"images/pph/uterine-inversion-reduction.jpg",alt:"Three-panel illustration showing sequential manual reinversion of the uterus: the fundus is pushed upward along the long axis of the vagina while tocolysis relaxes the cervical ring",caption:"Manual reduction of uterine inversion (Johnson maneuver lineage): push the fundus upward along the long axis of the vagina until reverted. (Hirst, 1899 — Public Domain.)"}]},{id:"pph-hematoma",type:"info",module:3,title:"Vulvar / Paravaginal Hematoma",body:`**VULVAR AND PARAVAGINAL HEMATOMAS**

Unlike laceration bleeding, hematomas occur from injured vessels under intact mucosa. Blood accumulates rapidly in the pelvic soft tissue and can hide significant volume loss.

**CLINICAL CLUES**
• Severe, **disproportionate** perineal or rectal pain
• Expanding firm mass at the vulva or vaginal sidewall
• Hemodynamic decline without visible blood loss
• Inability to void (urethral obstruction)

**MANAGEMENT**
• **Stable, small (<5 cm), non-expanding** — pressure + ice, serial exams, analgesia; often managed conservatively with close observation
• **Expanding or hemodynamically significant** — incise, evacuate clot, ligate bleeding vessel(s), pack, and close in OR with OB
• **Retroperitoneal/supralevator hematoma** — may require interventional radiology (uterine artery embolization) or surgical exploration
• Broad-spectrum antibiotics after evacuation (infection risk)

**Do not ignore a "hard, painful mass" after delivery** — hematomas can conceal 1-2 L of blood with little external bleeding. [1][11]`,citation:[1,11],next:"pph-bleeding-check",summary:"Expanding mass + disproportionate pain → OR for evacuation. IR if supralevator."},{id:"pph-rupture",type:"info",module:3,title:"Uterine Rupture",body:`**UTERINE RUPTURE**

Catastrophic disruption of the uterine wall. Incidence 0.3-0.7% in VBAC (trial of labor after cesarean), ~0.02% in unscarred uterus. [12]

**RISK FACTORS**
• Prior C-section or uterine surgery (including myomectomy)
• Trauma (MVC, penetrating, blunt abdominal)
• Oxytocin augmentation, induction with prostaglandins
• Grand multiparity, obstructed labor

**CLINICAL CLUES**
• **Severe abdominal pain** — may feel "like a pop"
• Fetal bradycardia or loss of fetal heart tones (if antepartum)
• **Loss of fetal station** on vaginal exam
• Vaginal bleeding (variable; often less impressive than intra-abdominal)
• Rapid maternal hemodynamic decline, abdominal distension
• Free fluid on FAST (hemoperitoneum)

**MANAGEMENT**
• **OR immediately** — only definitive treatment is laparotomy
• Activate MTP — ruptures bleed massively
• Contact OB and surgery simultaneously
• FAST can confirm hemoperitoneum but do not delay transport to OR
• Anticipate hysterectomy in severe cases; repair may be possible in stable patients

**This is a surgical emergency — mobilize the OR while resuscitating.** [12]`,citation:[12],next:"pph-bleeding-check",summary:"Prior C-section + severe pain + loss of fetal station → OR for laparotomy. Activate MTP.",safetyLevel:"critical"},{id:"pph-tissue",type:"info",module:3,title:"Tissue — Retained Products",body:`**RETAINED PLACENTA / PRODUCTS OF CONCEPTION**

**CLINICAL CLUES**
• Placenta appears incomplete on inspection (missing cotyledon, torn edge, ragged membranes)
• Firm uterus but persistent bleeding
• Placenta not delivered within 30 minutes postpartum (retained placenta by definition)
• Bedside ultrasound: echogenic material in the uterine cavity

**MANAGEMENT**

**1. MANUAL EXTRACTION / EXPLORATION**
• Adequate analgesia — regional, procedural sedation, or general anesthesia
• Insert a gloved hand into the uterus, sweep with fingers to detach adherent placenta or fragments
• **Stop if you encounter a plane of cleavage resistance** — suspect [placenta accreta spectrum](#/info/pph-accreta)
• Broad-spectrum antibiotics (ampicillin + gentamicin or cefoxitin)

**2. CURETTAGE (if needed)** — in OR with ultrasound guidance, blunt curette preferred over sharp

**3. IF ACCRETA / INCRETA / PERCRETA SUSPECTED**
• **DO NOT force separation** — catastrophic hemorrhage
• Leave placenta in situ, resuscitate, transfer to OR for controlled delivery and likely hysterectomy
• Risk factors: prior C-section (especially multiple), prior uterine surgery, placenta previa overlying scar, advanced maternal age

**4. SECONDARY (LATE) PPH** — retained products are the most common cause of hemorrhage 24 hours to 12 weeks postpartum; treat with [methylergonovine](#/drug/methylergonovine/postpartum hemorrhage), antibiotics, and consider D&C with ultrasound guidance. [1][13]

[Placental Disorders: retained placenta](#/tree/placental-disorders/node/plac-retained)`,citation:[1,13],next:"pph-bleeding-check",summary:"Explore uterus manually — stop if resistance (accreta). Ultrasound-guided D&C if needed.",images:[{src:"images/pph/placenta-accreta.png",alt:"Side-by-side diagram of a uterus showing three types of abnormal placental invasion — accreta (attached to myometrium), increta (into myometrium), and percreta (through serosa)",caption:"Placenta accreta spectrum: accreta (attached to myometrium) → increta (invades into myometrium) → percreta (penetrates serosa and can invade adjacent organs). (Wikimedia Commons — Public Domain.)"}]},{id:"pph-thrombin",type:"info",module:3,title:"Thrombin — Coagulopathy",body:`**COAGULOPATHY IN PPH**

Less than 1% of PPH as primary cause, but **common as a secondary complication** after massive transfusion or prolonged severe hemorrhage. Early recognition changes management.

**CAUSES**
• **Dilutional coagulopathy** — after large crystalloid or unbalanced blood product resuscitation
• **DIC (disseminated intravascular coagulation)** — severe PPH, sepsis, abruption, intrauterine fetal demise
• **Amniotic Fluid Embolism** — cardiogenic collapse + DIC + respiratory failure, often within minutes of delivery
• **HELLP / severe preeclampsia** — low platelets + hepatic coagulopathy
• **Pre-existing** — vWD, hemophilia carrier, therapeutic anticoagulation

**CLINICAL CLUES**
• Oozing from IV sites, incisions, mucosal surfaces
• Petechiae, ecchymoses
• Hematuria
• Non-clotting blood in the specimen tube or on drapes

**LABS** — CBC, fibrinogen, PT/PTT, INR, D-dimer, thromboelastography/ROTEM if available

**MANAGEMENT**
• **Balanced transfusion — 1:1:1 pRBC:FFP:platelets** via [Massive Transfusion Protocol](#/tree/massive-transfusion)
• **Cryoprecipitate 10 units** if fibrinogen <200 mg/dL — maintain fibrinogen >200
• [Platelets](#/drug/platelets/massive transfusion) to maintain >50,000 (>100,000 if ongoing bleeding)
• **Calcium gluconate 1-2 g IV** per every 4 units blood (citrate chelation)
• **Keep warm** — hypothermia triples coagulopathy severity
• **Correct acidosis** — pH <7.2 impairs clotting
• **TXA** — already given if within 3h of delivery onset
• **Amniotic Fluid Embolism** — supportive, consider ECMO, hysterectomy; mortality ~40% [1][14]

**The lethal triad: hypothermia + acidosis + coagulopathy** — treat all three. [6]`,citation:[1,6,14],next:"pph-bleeding-check",summary:"Oozing + labs (fibrinogen <200) → 1:1:1 MTP + cryo + Ca + keep warm. Treat lethal triad.",safetyLevel:"warning"},{id:"pph-atony-intro",type:"info",module:4,title:"Uterine Atony — Start the Ladder",body:`[Uterotonic Ladder Reference](#/info/pph-uterotonic-ladder) — full comparison with contraindications.

**Boggy uterus = atony = #1 cause of PPH (70-80%).**

**MECHANICAL MEASURES** (continue while starting meds)
• Fundal massage (ongoing)
• Bimanual compression
• Empty bladder (Foley)

**UTEROTONIC LADDER — escalate every 5-10 minutes if bleeding uncontrolled:**

1. **[Oxytocin](#/drug/oxytocin/postpartum hemorrhage)** — first-line (already running for prevention)
2. **[Methylergonovine (Methergine)](#/drug/methylergonovine/postpartum hemorrhage)** — 2nd line — **AVOID in HTN, preeclampsia**
3. **[Carboprost (Hemabate)](#/drug/carboprost/postpartum hemorrhage)** — 3rd line — **AVOID in asthma, pulmonary HTN**
4. **[Misoprostol](#/drug/misoprostol/postpartum hemorrhage)** — adjunct/alternative — few contraindications

**Use medications in parallel with mechanical measures and TXA — not sequentially.** [1][5][8]`,citation:[1,5,8],next:"pph-oxytocin",summary:"4-drug ladder: Oxytocin → Methergine (avoid HTN) → Hemabate (avoid asthma) → Miso. Use in parallel with mechanical measures."},{id:"pph-oxytocin",type:"info",module:4,title:"Oxytocin (Pitocin) — First Line",body:`**[Oxytocin (Pitocin)](#/drug/oxytocin/postpartum hemorrhage)** — first-line uterotonic in every PPH.

**DOSE**
• **20 units in 1 L NS or LR — infuse at 250 mL/hr** (≈83 mU/min)
• Alternative if no IV access: **10 units IM**
• **NEVER give IV push** — causes profound hypotension and can trigger cardiac arrest

**MAX** 40 units / 500 mL (higher concentrations trigger hypotension)

**CAUTIONS**
• Water intoxication with prolonged high-dose infusion (antidiuretic effect)
• Hypotension with rapid bolus

**ASSESS IN 5-10 MINUTES**
• Uterus firm? → Continue infusion, monitor
• Still boggy / still bleeding → **escalate to Methylergonovine** [1][8]`,citation:[1,8],next:"pph-methergine-check",summary:"20u in 1L NS at 250 mL/hr (or 10u IM). NEVER IV push. Reassess in 5-10 min.",treatment:{firstLine:{drug:"Oxytocin",dose:"20 units in 1L NS or LR",route:"IV infusion",frequency:"250 mL/hr (~83 mU/min)",duration:"Until uterine tone maintained",notes:"Never IV push — causes profound hypotension. Alternative: 10 units IM if no IV."},monitoring:"Uterine tone every 5 min, vital signs, urine output. If still boggy at 5-10 min → escalate."}},{id:"pph-methergine-check",type:"question",module:4,title:"Second-Line — HTN / Preeclampsia?",body:`**Before giving methylergonovine**, screen for the key contraindication:

**METHYLERGONOVINE CONTRAINDICATIONS**
• Hypertension (any SBP ≥140 or DBP ≥90)
• Preeclampsia, eclampsia, HELLP
• Coronary artery disease (vasoconstriction risk)
• Raynaud's phenomenon

Methylergonovine causes significant vasoconstriction and has triggered MI, CVA, and severe hypertensive emergencies when misused in these patients.

**BASIS FOR THIS SCREEN:** Hypertension and toxemia of pregnancy (preeclampsia) are listed contraindications in the FDA-approved Methergine prescribing information; ACOG Practice Bulletin No. 183 likewise identifies hypertensive disease as the limiting factor for ergot alkaloids in PPH. Review the primary sources before acting. [1][25]`,citation:[1,25],options:[{label:"No HTN, no preeclampsia, no CAD — safe to give",description:"Proceed to methylergonovine",next:"pph-methergine"},{label:"HTN / preeclampsia / CAD present — CANNOT give",description:"Skip to misoprostol or check carboprost",next:"pph-carboprost-check"}],summary:"Methergine CI: HTN, preeclampsia, CAD, Raynaud. If any present → skip to Hemabate/Miso."},{id:"pph-methergine",type:"info",module:4,title:"Methylergonovine (Methergine)",body:`**[Methylergonovine (Methergine)](#/drug/methylergonovine/postpartum hemorrhage)** — ergot alkaloid uterotonic.

**DOSE**
• **0.2 mg IM** — onset 2-5 minutes, duration 3 hours
• May **repeat every 2-4 hours** as needed, maximum 5 doses (1 mg total)
• **NEVER give IV** — severe hypertensive reactions, MI, CVA reported

**CONTRAINDICATIONS** (re-verify) [1][25]
• Hypertension / preeclampsia / eclampsia
• CAD, recent MI, CVA
• Raynaud's
• Sepsis (risk of vasospasm, gangrene)

**ADVERSE EFFECTS**
• Nausea, vomiting (give antiemetic prophylactically)
• Transient HTN (expected; significant HTN is pathologic)
• Coronary vasospasm → chest pain

**ASSESS IN 5-10 MINUTES**
• Uterus firm + bleeding controlled → monitor
• Still bleeding → **escalate to Carboprost (Hemabate)**. May also repeat methylergonovine q2-4h as adjunct.`,citation:[1,8,25],next:"pph-carboprost-check",summary:"0.2 mg IM, may repeat q2-4h (max 5 doses). NEVER IV. Reassess in 5-10 min.",treatment:{firstLine:{drug:"Methylergonovine (Methergine)",dose:"0.2 mg",route:"IM",frequency:"q2-4h PRN, max 5 doses",duration:"Short-term — single dose often sufficient",notes:"NEVER IV. CONTRAINDICATED in HTN, preeclampsia, CAD, Raynaud, sepsis."},monitoring:"BP (check before each dose), uterine tone, nausea."},safetyLevel:"warning"},{id:"pph-carboprost-check",type:"question",module:4,title:"Third-Line — Asthma / Pulmonary HTN?",body:`**Before giving carboprost (Hemabate)**, screen for the key contraindication:

**CARBOPROST CONTRAINDICATIONS**
• **Asthma (active or history) — absolute CI** (causes bronchospasm, can trigger fatal attack)
• Pulmonary hypertension
• Significant cardiac, renal, or hepatic disease
• Active pelvic inflammatory disease

Carboprost is a PGF2α analog. Bronchoconstriction is the most dangerous adverse effect.

**BASIS FOR THIS SCREEN:** ACOG Practice Bulletin No. 183 identifies asthma as the contraindication governing carboprost use in PPH. The FDA-approved Hemabate labeling lists acute pelvic inflammatory disease and active cardiac, pulmonary, renal, or hepatic disease among its contraindications and carries a specific warning for use in patients with asthma. Review the primary sources before acting. [1][26]`,citation:[1,26],options:[{label:"No asthma, no pulmonary HTN — safe to give",description:"Proceed to carboprost",next:"pph-carboprost"},{label:"Asthma or pulm HTN present — CANNOT give",description:"Skip to misoprostol",next:"pph-misoprostol"}],summary:"Hemabate CI: asthma (absolute), pulmonary HTN, severe cardiac/hepatic disease."},{id:"pph-carboprost",type:"info",module:4,title:"Carboprost (Hemabate)",body:`**[Carboprost (Hemabate)](#/drug/carboprost/postpartum hemorrhage)** — 15-methyl PGF2α analog.

**DOSE**
• **0.25 mg (250 mcg) IM** — into the deltoid or vastus lateralis
• **May repeat every 15-90 minutes** to a maximum of **8 doses (2 mg total)**
• Onset: 3-5 minutes; duration ~2 hours
• **Intramyometrial dosing** (by OB during laparotomy) also effective — 0.25 mg directly into the myometrium

**CONTRAINDICATIONS** (re-verify) [1][26]
• **Asthma (any history) — absolute**
• Pulmonary hypertension
• Active hepatic, pulmonary, cardiac, or renal disease

**ADVERSE EFFECTS (~20-30% of patients)**
• **Bronchospasm** (stop immediately if wheezing develops)
• Nausea, vomiting, diarrhea (common — premedicate with antiemetic and antidiarrheal)
• Fever and flushing
• Hypertension
• Uterine hyperstimulation

**ASSESS IN 15 MINUTES**
• Bleeding controlled → monitor and continue scheduled doses as needed
• Still bleeding despite uterotonics → **escalate to misoprostol + advanced interventions ([Bakri balloon](#/node/pph-bakri))**. [1][8]`,citation:[1,8,26],next:"pph-misoprostol",summary:"0.25 mg IM q15-90 min (max 8 doses = 2 mg). ABSOLUTE CI: asthma. Causes GI side effects.",treatment:{firstLine:{drug:"Carboprost (Hemabate)",dose:"0.25 mg (250 mcg)",route:"IM (or intramyometrial)",frequency:"q15-90 min PRN, max 8 doses (2 mg)",duration:"Short-term",notes:"ABSOLUTE CI: asthma. Premedicate with ondansetron + loperamide for GI side effects."},monitoring:"Uterine tone, respiratory exam (bronchospasm), temperature, BP."},safetyLevel:"warning"},{id:"pph-misoprostol",type:"info",module:4,title:"Misoprostol (Cytotec)",body:`**[Misoprostol (Cytotec)](#/drug/misoprostol/postpartum hemorrhage)** — synthetic PGE1 analog. Useful when other uterotonics are contraindicated (HTN + asthma).

**DOSE**
• **800-1000 mcg PR (rectal) or SL (sublingual)** — single dose
• Onset: 10-15 minutes rectally, faster SL
• Cheap, shelf-stable, does not require refrigeration — widely used globally

**CONTRAINDICATIONS**
• Known hypersensitivity to prostaglandins — essentially none other than this
• **No contraindication in HTN, preeclampsia, asthma, or cardiac disease** — fills the gap left by methylergonovine and carboprost

**ADVERSE EFFECTS**
• **Fever, shivering** — very common (~30-50%); not infection
• Diarrhea
• Nausea, vomiting

**EVIDENCE**
• WHO recommends for PPH in settings where injectable uterotonics are unavailable
• Less effective than oxytocin as first-line but valuable as an adjunct or when other agents CI

**REASSESS BLEEDING**

If bleeding persists despite **mechanical measures + TXA + full uterotonic ladder** → **advanced interventions**.`,citation:[1,8,15],next:"pph-bleeding-check",summary:"800-1000 mcg PR or SL. Few CIs — useful when HTN + asthma block other agents. Fever/shivering common.",treatment:{firstLine:{drug:"Misoprostol (Cytotec)",dose:"800-1000 mcg",route:"PR or SL",frequency:"Single dose",duration:"-",notes:"No major contraindications. Fever and shivering expected — not infection."},monitoring:"Uterine tone, temperature, bleeding volume."}},{id:"pph-bleeding-check",type:"question",module:5,title:"Reassess — Bleeding Controlled?",body:`After mechanical measures + TXA + targeted 4T's treatment, reassess:

**CONTROLLED**
• Uterus firm
• Bleeding <100 mL in last 15 minutes
• Vital signs stabilizing or normalized
• No expanding hematoma

**UNCONTROLLED / ONGOING**
• Any of: persistent heavy bleeding, worsening shock, cumulative EBL ≥1500 mL, ongoing transfusion need, falling fibrinogen
• Escalate to **advanced interventions**. [1][5][9]`,citation:[1,5,9],options:[{label:"Controlled — bleeding has stopped",description:"Transition to monitoring",next:"pph-post-monitoring"},{label:"Ongoing or recurrent bleeding",description:"Escalate: Bakri, MTP, OR/IR",next:"pph-bakri",urgency:"urgent"}],summary:"Controlled = firm uterus, <100 mL/15 min. Ongoing → advanced interventions."},{id:"pph-bakri",type:"info",module:5,title:"Bakri Balloon — Intrauterine Tamponade",body:`[Bakri Balloon Placement Guide](#/info/pph-bakri-technique) — detailed step-by-step.

**Bakri balloon** is the first-line advanced intervention when uterotonics fail. Success rate **75-86%** for atony, reducing the need for hysterectomy. [16]

**INDICATIONS**
• Persistent uterine atony despite maximal medical therapy
• Bleeding from lower uterine segment (placental site after previa)
• Temporizing measure during transport to OR or IR

**CONTRAINDICATIONS**
• Known uterine anomaly preventing balloon placement
• Uterine rupture
• Active uterine infection

**TECHNIQUE (SUMMARY)**
1. Empty bladder (Foley)
2. Visualize cervix with speculum
3. Insert deflated Bakri into uterine cavity under ultrasound guidance
4. **Inflate with 300-500 mL sterile saline** (max 500 mL — Bakri)
5. Apply gentle downward traction on drainage port and secure balloon stem to thigh
6. **Monitor drainage port** — >100 mL/hr of ongoing bloody drainage = tamponade failure → escalate
7. Continue oxytocin infusion
8. Antibiotics (ampicillin-sulbactam or cefazolin)
9. **Leave in place 12-24 hours**, then deflate in a controlled setting

**NO BAKRI AVAILABLE?** → **[Condom Catheter (Akhter method) — step-by-step](#/info/pph-condom-catheter)**. Foley + condom + IV saline, assembled at bedside in 2–3 min. 85–95% success, WHO-endorsed, standard of care in LMIC settings.

**Other alternatives:** Foley alone (30-60 mL balloon, weakest), Sengstaken-Blakemore tube, or manually-packed gauze.

**If bleeding continues despite tamponade → OR / Interventional Radiology.** [1][16][24]`,citation:[1,16,24],next:"pph-mtp",summary:"Bakri 300-500 mL saline under US — 75-86% success. >100 mL/hr drainage = failure.",safetyLevel:"warning"},{id:"pph-mtp",type:"info",module:5,title:"Activate Massive Transfusion Protocol",body:`**When to activate [Massive Transfusion Protocol (MTP)](#/tree/massive-transfusion):**
• Ongoing hemorrhage after 2 units pRBC without control
• Shock Index >1.0 with active bleeding
• Cumulative EBL ≥1500 mL with ongoing transfusion need
• Hemodynamic collapse (SBP <90 or lactate >4)
• Cardiac arrest from hemorrhage (CPR with ongoing transfusion)

**RATIO**
• **1:1:1** pRBC : FFP : platelets (or closest institutional equivalent)
• Cryoprecipitate 10 units if fibrinogen <200 mg/dL (keep >200)

**ADJUNCTS**
• **Calcium gluconate 1-2 g IV** per 4 units of citrated blood (prevents hypocalcemic cardiovascular collapse)
• **Keep warm** — fluid warmer, Bair Hugger, warm blankets
• **Correct acidosis** (pH <7.2 cripples clotting factors)
• **[Tranexamic Acid](#/drug/tranexamic-acid/postpartum hemorrhage)** 1 g IV (if not already given within 3h of delivery)

**ROTEM / TEG** if available — guides targeted factor/product replacement. **Empiric balanced resuscitation is the standard** in the first wave.

**LETHAL TRIAD** — hypothermia, acidosis, coagulopathy — treat all three aggressively. [6][9]`,citation:[6,9],next:"pph-surgical",summary:"1:1:1 pRBC:FFP:plts; cryo if fib <200; Ca per 4u blood; TXA + warm + correct pH. Treat lethal triad.",safetyLevel:"critical"},{id:"pph-surgical",type:"info",module:5,title:"Surgical & Interventional Options",body:`**If bleeding persists despite uterotonics + Bakri + MTP → definitive intervention.**

**INTERVENTIONAL RADIOLOGY**
• **Uterine artery embolization (UAE)** — fertility-preserving; ideal for stable-enough-to-transport patient
• Success rate ~80-90%
• Requires rapid access to IR suite — not a solution for the crashing patient

**SURGICAL (in OR with OB)**
• **B-Lynch compression suture** — vertical suture compresses uterine body; preserves fertility; 80%+ success for atony
• **Uterine artery ligation (O'Leary)** — stepwise ligation of uterine → utero-ovarian → internal iliac arteries
• **Hypogastric (internal iliac) artery ligation** — reduces pelvic pulse pressure ~85%
• **Hysterectomy** — **definitive** treatment when above fail; **indicated without delay** for placenta accreta spectrum, catastrophic rupture, or refractory atony

**DECISION POINT**
• Stable, transportable, fertility-preserving desired → **IR / B-Lynch**
• Unstable, catastrophic, or accreta → **hysterectomy** — do not delay out of fertility preservation at the cost of maternal life

**Call early.** OR and IR both have setup times measured in tens of minutes. Activating them before the patient is in extremis saves lives. [1][8][17][20][21]`,citation:[1,8,17,20,21],next:"pph-massive-reassess",summary:"IR (UAE) for stable; B-Lynch, O'Leary, hypogastric ligation; hysterectomy for refractory/accreta.",images:[{src:"images/pph/gray667-pelvic-arteries.png",alt:"Line drawing of the female pelvic arterial tree showing internal iliac, uterine, and ovarian arteries posterior to the pelvic organs",caption:"Female pelvic arterial supply — the internal iliac, uterine, and ovarian arteries are the key targets for stepwise surgical ligation and embolization. (Gray's Anatomy, Plate 667 — Public Domain.)"}]},{id:"pph-massive-reassess",type:"question",module:5,title:"Definitive Control?",body:`After escalation to surgical or interventional management, reassess:

**CONTROLLED**
• Bleeding stopped
• Hemodynamics improving
• Transfusion requirements decreasing

**REFRACTORY**
• Ongoing bleeding despite uterotonics + Bakri + MTP + IR/OR
• **Proceed to hysterectomy** — this is the final life-saving step [1][5][22]`,citation:[1,5,22],options:[{label:"Bleeding controlled after intervention",description:"Transition to ICU monitoring",next:"pph-controlled"},{label:"Refractory — hysterectomy needed",description:"Definitive surgical treatment",next:"pph-hysterectomy",urgency:"critical"}],summary:"Controlled → ICU. Refractory despite everything → hysterectomy is the final step."},{id:"pph-hysterectomy",type:"info",module:5,title:"Peripartum Hysterectomy",body:`**Peripartum hysterectomy — the final life-saving step.**

Incidence: ~1 in 1000 deliveries; the most common indication is **placenta accreta spectrum**, followed by refractory atony, rupture, and lacerations. [22]

**INDICATIONS (any one triggers operative discussion)**
• Refractory hemorrhage despite all conservative and fertility-preserving measures
• Placenta accreta / increta / percreta
• Uterine rupture with extensive injury
• Broad ligament or cervical lacerations not amenable to repair

**OPTIONS**
• **Supracervical (subtotal)** — faster, less morbidity; preferred when the patient is crashing
• **Total hysterectomy** — required for cervical or lower segment bleeding

**COUNSELING** (when time permits)
• Loss of fertility — confirm patient understanding if conscious
• Document the indication clearly — imminent mortality without surgery
• In unconscious/unstable patients: proceed based on life-saving indication with two-physician consent per institutional policy

**DO NOT DELAY** peripartum hysterectomy out of inappropriate attachment to fertility preservation when the patient's life is threatened. Maternal mortality rises sharply with every additional hour of uncontrolled hemorrhage. [17][18]`,citation:[13,17,18,22],next:"pph-uncontrolled",summary:"Final step when all else fails. Supracervical faster; total needed for lower-segment bleeding.",safetyLevel:"critical"},{id:"pph-post-monitoring",type:"info",module:6,title:"Post-PPH Monitoring",body:`**After bleeding is controlled, intensive monitoring for 4-24 hours.** Late decompensation and re-bleeding are common.

**MONITORING**
• Vital signs every 15 minutes × 1 hour, then q30 min × 2 hours, then hourly × 24 hours
• **Uterine tone checks** every 15 min × 1 hour, then hourly — recurrent atony triggers re-bleeding
• Foley catheter strict I/O — urine output goal >30 mL/hr
• CBC, fibrinogen, coags at 2-4 hours
• Continuous pulse ox, telemetry

**LABS**
• Repeat CBC in 2-4 hours to confirm hemoglobin stabilization
• Fibrinogen trend — continued decline predicts re-bleeding
• Lactate trend — clearance in 2-4 hours

**ONGOING MEDS**
• [Oxytocin](#/drug/oxytocin/postpartum hemorrhage) infusion continued for 4-24 hours
• Methylergonovine q4-6h for 24 hours if atony was the cause (and no HTN)
• Iron supplementation once stable
• **VTE prophylaxis** (mechanical, delay pharmacologic until hemostasis confirmed and fibrinogen >200) — PPH dramatically increases post-partum VTE risk

**ADMIT**
• ICU if transfused ≥4 units, hysterectomy, or persistent instability
• Step-down / L&D with close monitoring for controlled PPH with stable vitals [1][5]`,citation:[1,5],next:"pph-rh-check",summary:"VS q15min ×1h → q30 ×2h → hourly ×24h. Oxytocin infusion 4-24h. Repeat CBC/fibrinogen 2-4h."},{id:"pph-rh-check",type:"info",module:6,title:"Rh Status & Other Postpartum Care",body:`**RH IMMUNE GLOBULIN (RhoGAM)**
• All **Rh-negative mothers with Rh-positive or unknown newborn** should receive **[Rh Immune Globulin](#/drug/rh-immune-globulin/rh negative postpartum) 300 mcg IM within 72 hours of delivery** [23]
• Rh immune globulin is only for mothers **not already sensitized** to Rh D. It does not help once she has formed her own anti-D
• If the antibody screen is positive after an antenatal dose, the antibody may be leftover from that dose: confirm with the blood bank/OB before withholding
• Larger doses if large fetomaternal hemorrhage suspected (Kleihauer-Betke test guides dosing) [23]

**ANTIBIOTIC PROPHYLAXIS**
• Following manual placental extraction, uterine exploration, Bakri balloon, or laceration repair
• Single dose cefazolin or ampicillin-sulbactam, or extend for 24 hours if instrumentation

**THROMBOPROPHYLAXIS**
• Pregnancy is hypercoagulable; PPH + immobility + large transfusion dramatically increases VTE risk
• **Mechanical (SCDs)** immediately
• **Pharmacologic (enoxaparin)** — start once hemostasis confirmed and fibrinogen ≥200, typically 12-24 hours post-bleeding

**MENTAL HEALTH**
• Severe PPH is associated with post-traumatic stress and postpartum depression
• Acknowledge the experience with the patient when she is awake and stable
• Lactation support; newborn bonding often disrupted — coordinate with pediatrics and nursing`,citation:[1,5,19,23],next:"pph-controlled",summary:"RhoGAM if Rh-neg mom w/in 72h; abx after instrumentation; mechanical VTE prophylaxis immediately.",skippable:!0},{id:"pph-controlled",type:"result",module:6,title:"PPH Controlled — Disposition",body:`**Postpartum hemorrhage controlled with appropriate measures.**

[PPH Discharge Instructions](#/info/pph-discharge) — shareable return precautions for once the patient is ready for discharge or transfer to the postpartum unit.

**DISPOSITION**
• **ICU admission** if: ≥4 units transfused, hysterectomy, hemodynamic instability, coagulopathy, Amniotic Fluid Embolism, or requiring vasopressors
• **Step-down / OB unit** if: controlled bleeding, stable vitals, <4 units transfused, no ongoing organ dysfunction

**24-HOUR MANAGEMENT GOALS**
• Hemodynamic stability off vasopressors
• Uterus firm and not re-bleeding
• Hemoglobin stable (trend)
• Fibrinogen >200 mg/dL
• Urine output >30 mL/hr
• VTE prophylaxis started once hemostatic

**DOCUMENT**
• Estimated blood loss (cumulative)
• Interventions performed and their timing
• Products transfused (pRBC, FFP, platelets, cryo, factors)
• Primary cause (Tone / Trauma / Tissue / Thrombin)
• Consultants involved (OB, anesthesia, IR, blood bank)
• Debrief team after stabilization — quality improvement, emotional processing

**FOLLOW-UP**
• OB follow-up in 1-2 weeks
• Lactation support
• Postpartum depression screening
• Iron supplementation as needed`,recommendation:"PPH controlled. Admit to ICU if ≥4 units transfused, hysterectomy, or instability; otherwise step-down / L&D. Continue oxytocin infusion 4-24h. Repeat labs at 2-4h. VTE prophylaxis (mechanical immediate, pharmacologic once hemostasis confirmed). Document cause, interventions, timing, team. OB follow-up 1-2 weeks.",confidence:"recommended",citation:[1,5,8]},{id:"pph-uncontrolled",type:"result",module:6,title:"Refractory PPH — OR / Hysterectomy",body:`**Refractory postpartum hemorrhage despite full medical, mechanical, and initial surgical measures.**

**DEFINITIVE SURGICAL MANAGEMENT — OR NOW**

**PROCEED WITH:**
• **Peripartum hysterectomy** (supracervical if crashing; total for lower-segment or cervical bleeding)
• Anticipated blood product requirements: ≥10 units pRBC, matching FFP and platelets, cryoprecipitate
• Continued TXA, calcium replacement, warming
• Anticipate post-operative ICU with mechanical ventilation, vasopressor support

**AFTER SURGICAL CONTROL**
• ICU for ongoing resuscitation, ventilator support, monitoring for organ injury
• Serial labs q4-6h: CBC, fibrinogen, coags, lactate, ABG
• Continue balanced transfusion until hemodynamics, coagulation, and fibrinogen stabilize
• Early VTE prophylaxis (mechanical, then pharmacologic once stable)
• Infection prophylaxis — broad-spectrum antibiotics ×24-48h after surgery

**DEBRIEF**
• Multidisciplinary debrief within 24 hours
• Institutional PPH review — track metrics (time to TXA, MTP activation, time to hysterectomy)
• Emotional support for patient, family, and team — severe PPH is traumatic for everyone present`,recommendation:"Refractory PPH → OR for peripartum hysterectomy. Continue MTP, TXA, calcium, warming. Post-op ICU with ventilator support, vasopressors, q4-6h labs. Multidisciplinary debrief within 24 hours.",confidence:"definitive",citation:[1,8,17,18]}],c=a.length,d=["Recognition & Call for Help","Immediate Measures","4 T's Differential","Uterotonic Ladder","Advanced Interventions","Disposition"],e=[{num:1,text:"ACOG Practice Bulletin No. 183: Postpartum Hemorrhage. Obstet Gynecol. 2017;130(4):e168-e186. Reaffirmed 2024. doi:10.1097/AOG.0000000000002351. PMID 28937571. https://www.acog.org/clinical/clinical-guidance/practice-bulletin/articles/2017/10/postpartum-hemorrhage"},{num:2,text:"Bienstock JL, Eke AC, Hueppchen NA. Postpartum Hemorrhage. N Engl J Med. 2021;384(17):1635-1645. doi:10.1056/NEJMra1513247. PMID 33913640. https://www.nejm.org/doi/full/10.1056/NEJMra1513247"},{num:3,text:"El Ayadi AM, Nathan HL, Seed PT, et al. Vital Sign Prediction of Adverse Maternal Outcomes in Women with Hypovolemic Shock: The Role of Shock Index. PLoS One. 2016;11(2):e0148729. doi:10.1371/journal.pone.0148729. PMID 26901161. https://pubmed.ncbi.nlm.nih.gov/26901161/"},{num:4,text:"Sohn CH, Kim WY, Kim SR, et al. An increase in initial shock index is associated with the requirement for massive transfusion in emergency department patients with primary postpartum hemorrhage. Shock. 2013;40(2):101-105. doi:10.1097/SHK.0b013e31829b1778. PMID 23707978. https://pubmed.ncbi.nlm.nih.gov/23707978/"},{num:5,text:"Lagrew D, McNulty J, Sakowski C, Cape V, McCormick E, Morton CH. Improving Health Care Response to Obstetric Hemorrhage, Version 3.0: A California Quality Improvement Toolkit. California Maternal Quality Care Collaborative (CMQCC); 2022 (July 2022 errata). https://www.cmqcc.org/resources-tool-kits/toolkits/ob-hemorrhage-toolkit"},{num:6,text:"Collins PW, Lilley G, Bruynseels D, et al. Fibrin-based clot formation as an early and rapid biomarker for progression of postpartum hemorrhage: a prospective study. Blood. 2014;124(11):1727-1736. doi:10.1182/blood-2014-04-567891. PMID 25024304. https://pubmed.ncbi.nlm.nih.gov/25024304/"},{num:7,text:"WOMAN Trial Collaborators. Effect of early tranexamic acid administration on mortality, hysterectomy, and other morbidities in women with post-partum haemorrhage (WOMAN): an international, randomised, double-blind, placebo-controlled trial. Lancet. 2017;389(10084):2105-2116. doi:10.1016/S0140-6736(17)30638-4. PMID 28456509. https://pubmed.ncbi.nlm.nih.gov/28456509/"},{num:8,text:"World Health Organization, FIGO, ICM. Consolidated guidelines for the prevention, diagnosis and treatment of postpartum haemorrhage. Geneva: WHO; 2025. ISBN 978-92-4-011563-7. https://www.who.int/publications/i/item/9789240115637 (supersedes WHO 2012 recommendations and the 2017 TXA update)"},{num:9,text:"Main EK, Goffman D, Scavone BM, et al; National Partnership for Maternal Safety, Council on Patient Safety in Women's Health Care. National Partnership for Maternal Safety: Consensus Bundle on Obstetric Hemorrhage. Obstet Gynecol. 2015;126(1):155-162. doi:10.1097/AOG.0000000000000869. PMID 26241269. (Co-published: Anesth Analg. 2015;121(1):142-148, PMID 26091046; J Midwifery Womens Health. 2015;60(4):458-464, PMID 26059199.) https://pubmed.ncbi.nlm.nih.gov/26241269/"},{num:10,text:"Wendel MP, Shnaekel KL, Magann EF. Uterine Inversion: A Review of a Life-Threatening Obstetrical Emergency. Obstet Gynecol Surv. 2018;73(7):411-417. doi:10.1097/OGX.0000000000000580. PMID 30062382. https://pubmed.ncbi.nlm.nih.gov/30062382/"},{num:11,text:"Rani PR, Begum J. Recent Advances in the Management of Major Postpartum Haemorrhage — A Review. J Clin Diagn Res. 2017;11(2):QE01-QE05. doi:10.7860/JCDR/2017/22659.9463. PMID 28384942. https://pubmed.ncbi.nlm.nih.gov/28384942/"},{num:12,text:"ACOG Practice Bulletin No. 205: Vaginal Birth After Cesarean Delivery. Obstet Gynecol. 2019;133(2):e110-e127. Reaffirmed 2024. doi:10.1097/AOG.0000000000003078. PMID 30681543. https://pubmed.ncbi.nlm.nih.gov/30681543/"},{num:13,text:"Sentilhes L, Kayem G, Chandraharan E, Palacios-Jaraquemada J, Jauniaux E; FIGO Placenta Accreta Diagnosis and Management Expert Consensus Panel. FIGO consensus guidelines on placenta accreta spectrum disorders: Conservative management. Int J Gynaecol Obstet. 2018;140(3):291-298. doi:10.1002/ijgo.12410. PMID 29405320. https://pubmed.ncbi.nlm.nih.gov/29405320/"},{num:14,text:"Pacheco LD, Saade G, Hankins GDV, Clark SL; Society for Maternal-Fetal Medicine. Amniotic fluid embolism: diagnosis and management (SMFM Clinical Guideline No. 9). Am J Obstet Gynecol. 2016;215(2):B16-B24. doi:10.1016/j.ajog.2016.03.012. PMID 26987420. https://pubmed.ncbi.nlm.nih.gov/26987420/"},{num:15,text:"Blum J, Winikoff B, Raghavan S, et al. Treatment of post-partum haemorrhage with sublingual misoprostol versus oxytocin in women receiving prophylactic oxytocin: a double-blind, randomised, non-inferiority trial. Lancet. 2010;375(9710):217-223. doi:10.1016/S0140-6736(09)61923-1. PMID 20060162. https://pubmed.ncbi.nlm.nih.gov/20060162/"},{num:16,text:"Aibar L, Aguilar MT, Puertas A, Valverde M. Bakri balloon for the management of postpartum hemorrhage. Acta Obstet Gynecol Scand. 2013;92(4):465-467. doi:10.1111/j.1600-0412.2012.01497.x. PMID 22762694. https://pubmed.ncbi.nlm.nih.gov/22762694/"},{num:17,text:"B-Lynch C, Coker A, Lawal AH, Abu J, Cowen MJ. The B-Lynch surgical technique for the control of massive postpartum haemorrhage: an alternative to hysterectomy? Five cases reported. Br J Obstet Gynaecol. 1997;104(3):372-375. doi:10.1111/j.1471-0528.1997.tb11471.x. PMID 9091019. https://pubmed.ncbi.nlm.nih.gov/9091019/"},{num:18,text:"Shields LE, Wiesner S, Fulton J, Pelletreau B. Comprehensive maternal hemorrhage protocols reduce the use of blood products and improve patient safety. Am J Obstet Gynecol. 2015;212(3):272-280. doi:10.1016/j.ajog.2014.07.012. PMID 25025944. https://pubmed.ncbi.nlm.nih.gov/25025944/"},{num:19,text:"ACOG Committee Opinion No. 736: Optimizing Postpartum Care. Obstet Gynecol. 2018;131(5):e140-e150. doi:10.1097/AOG.0000000000002633. PMID 29683911. https://pubmed.ncbi.nlm.nih.gov/29683911/"},{num:20,text:"Sentilhes L, Gromez A, Clavier E, Resch B, Verspyck E, Marpeau L. Fertility and pregnancy following pelvic arterial embolisation for postpartum haemorrhage. BJOG. 2010;117(1):84-93. doi:10.1111/j.1471-0528.2009.02381.x. PMID 19832826. https://pubmed.ncbi.nlm.nih.gov/19832826/"},{num:21,text:"Joshi VM, Otiv SR, Majumder R, Nikam YA, Shrivastava M. Internal iliac artery ligation for arresting postpartum haemorrhage. BJOG. 2007;114(3):356-361. doi:10.1111/j.1471-0528.2006.01235.x. PMID 17261120. https://pubmed.ncbi.nlm.nih.gov/17261120/"},{num:22,text:"Bateman BT, Mhyre JM, Callaghan WM, Kuklina EV. Peripartum hysterectomy in the United States: nationwide 14 year experience. Am J Obstet Gynecol. 2012;206(1):63.e1-63.e8. doi:10.1016/j.ajog.2011.07.030. PMID 21982025. https://pubmed.ncbi.nlm.nih.gov/21982025/"},{num:23,text:"ACOG Practice Bulletin No. 181: Prevention of Rh D Alloimmunization. Obstet Gynecol. 2017;130(2):e57-e70. Reaffirmed 2021. doi:10.1097/AOG.0000000000002232. PMID 28742673. https://pubmed.ncbi.nlm.nih.gov/28742673/"},{num:24,text:"ACOG Clinical Practice Update: Use of Nonsurgical Hemorrhage-Control Devices for Postpartum Hemorrhage Management. Obstet Gynecol. 2025;146(4):569-571. doi:10.1097/AOG.0000000000006024. https://www.acog.org/clinical/clinical-guidance/clinical-practice-update"},{num:25,text:"Methergine (methylergonovine maleate) tablets/injection — US FDA Prescribing Information. Novartis Pharmaceuticals; revised 2012. Contraindications: hypertension, toxemia/preeclampsia, hypersensitivity. https://www.accessdata.fda.gov/drugsatfda_docs/label/2012/006035s078lbl.pdf"},{num:26,text:"Hemabate (carboprost tromethamine) injection — US FDA Prescribing Information. Pharmacia & Upjohn/Pfizer; revised 2019. Contraindications include acute pelvic inflammatory disease and active cardiac, pulmonary, renal, or hepatic disease; Warnings: use with caution in asthma. https://labeling.pfizer.com/showlabeling.aspx?id=598"}];export{c as PPH_NODE_COUNT,a as PPH_NODES,d as PPH_MODULE_LABELS,b as PPH_CRITICAL_ACTIONS,e as PPH_CITATIONS};
