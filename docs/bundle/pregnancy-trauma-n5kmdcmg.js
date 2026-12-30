import"./shared-yfkerqfw.js";var b=[{text:"MOTHER FIRST — fetal survival depends on maternal survival. Resuscitate the mother aggressively.",nodeId:"preg-trauma-start"},{text:"LEFT UTERINE DISPLACEMENT after 20 weeks — tilt 15-30° or manual displacement to prevent IVC compression",nodeId:"preg-trauma-positioning"},{text:"RESUSCITATIVE HYSTEROTOMY within 4-5 min of maternal cardiac arrest if >20 weeks — do NOT delay",nodeId:"preg-trauma-cardiac-arrest"},{text:"Pregnant patients can lose 30% blood volume before showing shock — the fetus suffers first",nodeId:"preg-trauma-resus"},{text:"Placental abruption can occur up to 24h post-trauma — minimum 4-6h monitoring, 24h if high-risk features",nodeId:"preg-trauma-abruption"},{text:"RhIg 300 mcg to ALL Rh-negative patients within 72h of trauma — prevents isoimmunization",nodeId:"preg-trauma-rhig"},{text:"Kleihauer-Betke for all Rh-NEGATIVE patients with significant trauma: quantifies fetomaternal hemorrhage for RhIg dosing (do not wait for the result to give the first 300 mcg)",nodeId:"preg-trauma-kb"},{text:"Uterine rupture: sudden severe pain, loss of fetal station, easily palpable fetal parts — emergent laparotomy",nodeId:"preg-trauma-rupture"},{text:"Radiation exposure: CT is safe in pregnancy — do NOT withhold necessary imaging",nodeId:"preg-trauma-imaging"}],a=[{id:"preg-trauma-start",type:"info",module:1,title:"Pregnancy in Trauma",body:`[Pregnancy Trauma Tools](#/info/preg-trauma-tools) — resuscitative hysterotomy, RhIg calculator, monitoring guide.

**Trauma is the leading non-obstetric cause of maternal death** — affects 6-7% of pregnancies. [1][2]

**GOLDEN RULE: Mother First**
> The best fetal resuscitation is maternal resuscitation.
> Fetal survival depends on maternal survival.

**Key physiologic changes:**
• Blood volume ↑ 50% — can lose 30% before shock signs
• Cardiac output ↑ 30-50% — heart rate ↑ 15-20 bpm baseline
• Plasma > RBC expansion → "physiologic anemia" (Hgb 11 g/dL normal)
• IVC compression after 20 weeks → supine hypotension syndrome
• Uterine blood flow = 500-700 mL/min at term — massive hemorrhage risk

**Fetus is first to suffer:** Blood shunted away from uterus to preserve maternal vital organs. [1][2][3]`,citation:[1,2,3],next:"preg-trauma-ga",calculatorLinks:[{id:"gestational-age",label:"Gestational Age"},{id:"rhig-calculator",label:"RhIg Dosing"},{id:"resuscitative-hysterotomy",label:"Resuscitative Hysterotomy",kind:"tree"}],summary:"Mother first — fetal survival depends on maternal survival. Blood volume ↑50%, can lose 30% before shock.",safetyLevel:"critical"},{id:"preg-trauma-ga",type:"question",module:1,title:"Gestational Age Assessment",body:`**Fundal height landmarks:**
• Symphysis pubis: 12 weeks
• Umbilicus: 20 weeks
• Xiphoid: 36 weeks

**Why GA matters:**
• <20 weeks: Standard trauma care, no aortocaval compression
• 20-24 weeks: Left tilt required, viability borderline
• >24 weeks: Viable fetus, continuous fetal monitoring required

**If unsure:** Fundus at or above umbilicus = treat as ≥20 weeks. [1][2]`,citation:[1,2],options:[{label:"<20 weeks gestation",description:"Standard trauma resuscitation",next:"preg-trauma-early"},{label:"20-24 weeks gestation",description:"Left tilt required, borderline viability",next:"preg-trauma-resus",urgency:"urgent"},{label:">24 weeks gestation",description:"Viable fetus, continuous monitoring",next:"preg-trauma-resus",urgency:"critical"},{label:"Unknown — fundus at/above umbilicus",description:"Treat as ≥20 weeks",next:"preg-trauma-resus",urgency:"critical"}],summary:"Fundus at umbilicus = 20 weeks. Above umbilicus = left tilt required + continuous monitoring."},{id:"preg-trauma-early",type:"info",module:1,title:"Early Pregnancy (<20 weeks)",body:`**Management is essentially standard trauma care:**

• No aortocaval compression concerns
• Fetus not yet viable
• Left tilt NOT required but not harmful

**Still required:**
• Rh status and RhIg if Rh-negative
• OB consultation
• Pelvic ultrasound to confirm pregnancy status
• Consider ectopic if <12 weeks with abdominal trauma

**Radiation:**
• Risk of teratogenicity highest in first trimester
• But: still perform necessary imaging — risk of missed injury > radiation risk
• Shield when possible

**Disposition:** OB follow-up, standard trauma disposition criteria. [1][2]`,citation:[1,2],next:"preg-trauma-dispo",summary:"Standard trauma care. No left tilt required. RhIg if Rh-negative. OB follow-up."},{id:"preg-trauma-resus",type:"info",module:2,title:"Maternal Resuscitation Priorities",body:`**ABCs with pregnancy modifications:**

**A — Airway:**
• Airway edema is common — use smaller ETT (6.0-7.0)
• Increased aspiration risk — RSI preferred
• Preoxygenation critical — FRC ↓, O2 consumption ↑

**B — Breathing:**
• Chest tube placement 1-2 intercostal spaces higher (elevated diaphragm)
• SpO2 target >95% (fetal oxygenation)

**C — Circulation:**
• **LEFT UTERINE DISPLACEMENT** if >20 weeks
• Aggressive fluid resuscitation — 2L crystalloid, then blood
• Target SBP >90 mmHg (uterine perfusion)
• Vasopressors if needed — phenylephrine or norepinephrine

**Remember:** Vital signs may appear normal despite 30% blood loss. [1][2][3]`,citation:[1,2,3],next:"preg-trauma-positioning",summary:"Smaller ETT, chest tubes 1-2 spaces higher, LEFT UTERINE DISPLACEMENT >20 weeks, target SBP >90.",safetyLevel:"warning"},{id:"preg-trauma-positioning",type:"info",module:2,title:"Left Uterine Displacement",body:`**CRITICAL after 20 weeks gestation:**

**Why?**
• Gravid uterus compresses IVC and aorta when supine
• Can reduce cardiac output by **25-30%**
• Causes supine hypotension syndrome

---

**METHODS:**

**1. Manual displacement (preferred during CPR):**
• Stand at patient's right side
• Place hands on right side of uterus
• Push uterus to the LEFT and upward
• Maintain throughout resuscitation

**2. Left lateral tilt (if not in arrest):**
• Tilt entire patient 15-30° to the left
• Place wedge or rolled towels under right hip/back
• If on backboard: tilt entire board

---

**⚠️ Do NOT compromise CPR quality for positioning**
Manual displacement allows supine CPR with effective compressions. [1][2][4]`,citation:[1,2,4],next:"preg-trauma-labs",summary:"Manual displacement: push uterus LEFT from patient's right side. Or tilt 15-30° left.",safetyLevel:"critical"},{id:"preg-trauma-labs",type:"info",module:2,title:"Laboratory Studies",body:`**Standard trauma labs PLUS:**

**Pregnancy-specific:**
• **Type and screen** — Rh status critical
• **Kleihauer-Betke test** — quantifies fetomaternal hemorrhage
• **Fibrinogen** — <200 mg/dL suggests DIC/abruption (normal pregnancy 400-600)
• **PT/PTT/INR** — DIC screening

**⚠️ Normal pregnancy lab changes:**
• Hgb 10-11 g/dL (hemodilution)
• WBC 10-15k (normal)
• Platelets may ↓ slightly
• Fibrinogen elevated (400-600 normal in pregnancy)

**Kleihauer-Betke:**
• Detects fetal RBCs in maternal circulation
• Guides RhIg dosing (one 300 mcg vial per 30 mL fetal blood)
• NOT diagnostic of abruption — clinical decision
• Perform on ALL Rh-negative patients with trauma [1][2][5]`,citation:[1,2,5],calculatorLinks:[{id:"rhig-calculator",label:"RhIg Dosing Calculator"}],next:"preg-trauma-imaging",summary:"KB test on all trauma. Fibrinogen <200 = DIC/abruption. Normal pregnancy Hgb 10-11 g/dL."},{id:"preg-trauma-imaging",type:"info",module:2,title:"Imaging in Pregnancy",body:`**DO NOT WITHHOLD NECESSARY IMAGING**

**Risk perspective:**
• Fetal radiation threshold for harm: >100 mGy (10 rad)
• CT abdomen/pelvis: ~25 mGy
• CT chest: ~0.06 mGy to fetus
• Plain films: <0.01 mGy

**Multiple CT scans are still below harm threshold.**

---

**IMAGING APPROACH:**

**Safe — no restrictions:**
• Ultrasound (preferred for fetal evaluation)
• MRI without contrast (avoid gadolinium at ANY gestational age unless it significantly improves diagnostic performance and is expected to improve maternal or fetal outcome)
• Plain radiographs (shield when possible)

**Acceptable when indicated:**
• CT — use when clinically necessary
• Shield pelvis when feasible but DO NOT compromise image quality

**Avoid if alternative exists:**
• Fluoroscopy (higher cumulative dose)
• Nuclear medicine studies

**BOTTOM LINE:** Missed maternal injury >> radiation risk. [1][2][6]`,citation:[1,2,6],next:"preg-trauma-fetal-assess",summary:"CT is safe — fetal dose is well below harm threshold. Do NOT withhold necessary imaging."},{id:"preg-trauma-fetal-assess",type:"info",module:3,title:"Fetal Assessment",body:`**Components of fetal evaluation:**

**1. Fetal heart tones:**
• Normal: 110-160 bpm
• Bradycardia (<110): Fetal distress — may need emergent delivery
• Tachycardia (>160): Maternal fever, hypovolemia, fetal distress

**2. Ultrasound:**
• Confirm fetal heart activity
• Assess placental location
• Look for retroplacental hematoma (abruption)
• Estimate amniotic fluid volume
• Gestational age if unknown

**3. Continuous fetal monitoring (>24 weeks):**
• Minimum 4-6 hours for all trauma
• 24 hours if high-risk features
• Looking for: late decelerations, loss of variability, bradycardia

**High-risk features requiring 24h monitoring:**
• ≥6 contractions/hour
• Vaginal bleeding
• Abdominal tenderness
• Non-reassuring FHR pattern
• Positive KB test
• Significant mechanism [1][2][7]`,citation:[1,2,7],next:"preg-trauma-monitoring",summary:"FHR 110-160 normal. Minimum 4-6h monitoring. 24h if high-risk features.",safetyLevel:"warning"},{id:"preg-trauma-monitoring",type:"question",module:3,title:"Monitoring Duration",body:`**Continuous cardiotocographic (CTG) monitoring is standard for viable pregnancies (>24 weeks).**

**Minimum 4-6 hours for:**
• Minor trauma
• Normal FHR pattern
• No contractions
• No vaginal bleeding
• Negative or low KB

**Extend to 24 hours if ANY:**
• ≥6 contractions/hour
• Vaginal bleeding
• Significant abdominal tenderness
• Non-reassuring FHR
• Positive Kleihauer-Betke
• High-energy mechanism
• Seatbelt sign
• Visible abdominal injury [1][2][7]`,citation:[1,2,7],options:[{label:"Low-risk — 4-6 hour monitoring",description:"Minor trauma, normal assessment",next:"preg-trauma-dispo"},{label:"High-risk features — 24 hour monitoring",description:"Contractions, bleeding, +KB, etc.",next:"preg-trauma-injuries",urgency:"urgent"},{label:"Non-reassuring FHR pattern NOW",description:"Fetal distress — urgent OB",next:"preg-trauma-fetal-distress",urgency:"critical"}],summary:"Low-risk: 4-6h monitoring. High-risk: 24h. Non-reassuring FHR: urgent OB consultation."},{id:"preg-trauma-fetal-distress",type:"result",module:3,title:"Non-Reassuring Fetal Status",body:`**Signs of fetal distress:**
• Persistent bradycardia (<110 bpm)
• Recurrent late decelerations
• Loss of beat-to-beat variability
• Prolonged deceleration (>2 min)
• Sinusoidal pattern

---

**IMMEDIATE ACTIONS:**

1. **Optimize maternal status:**
   • Left uterine displacement
   • Oxygen supplementation
   • IV fluid bolus
   • Correct hypotension
   • Stop any oxytocin if running

2. **STAT OB consultation**

3. **Prepare for emergent cesarean delivery** if:
   • No improvement with resuscitation
   • Sustained bradycardia
   • Evidence of abruption or rupture

**Decision for cesarean:** OB decision, but EM must recognize and escalate urgently. [1][2][7]`,recommendation:"Optimize maternal status, left displacement, O2, fluids. STAT OB. Prepare for emergent cesarean.",confidence:"definitive",citation:[1,2,7],summary:"Bradycardia, late decels, loss of variability = fetal distress. Optimize mother, STAT OB, prepare for cesarean.",safetyLevel:"critical"},{id:"preg-trauma-injuries",type:"question",module:4,title:"Pregnancy-Specific Injuries",body:`**Injuries unique to or modified by pregnancy:**

• **Placental abruption** — most common cause of fetal death after trauma
• **Uterine rupture** — rare but catastrophic
• **Preterm labor** — may occur after any trauma
• **Fetomaternal hemorrhage** — mixing of fetal/maternal blood
• **Direct fetal injury** — rare, usually late pregnancy

[Pregnancy Trauma Differential](#/info/preg-trauma-ddx) — complete differential diagnosis.

Which condition are you evaluating?`,citation:[1,2],options:[{label:"Placental abruption",description:"Vaginal bleeding, uterine tenderness, FHR abnormalities",next:"preg-trauma-abruption",urgency:"critical"},{label:"Uterine rupture",description:"Severe pain, loss of fetal station, palpable parts",next:"preg-trauma-rupture",urgency:"critical"},{label:"Preterm labor",description:"Regular contractions, cervical change",next:"preg-trauma-preterm"},{label:"Fetomaternal hemorrhage / Rh concerns",description:"KB testing, RhIg administration",next:"preg-trauma-fmh"}],summary:"Abruption most common cause of fetal death. Rupture rare but catastrophic. KB test for all."},{id:"preg-trauma-abruption",type:"result",module:4,title:"Placental Abruption",body:`**Separation of placenta from uterine wall before delivery.**

**#1 cause of fetal death after trauma.** Occurs in 1-5% of minor trauma, 40-50% of major trauma. [1][2]

---

**CLINICAL FEATURES:**
• Vaginal bleeding (may be absent in concealed abruption)
• Uterine tenderness
• Increased uterine tone/tetanic contractions
• Back pain
• Non-reassuring FHR
• Maternal instability out of proportion to visible blood loss

---

**DIAGNOSIS:**
• **Clinical diagnosis** — do not wait for imaging
• Ultrasound: **sensitivity only 25%** — cannot rule out abruption
• Retroplacental hematoma on US is specific but often absent
• Fibrinogen <200 suggests significant abruption/DIC

---

**MANAGEMENT:**
• Maternal stabilization (IVF, blood products)
• Continuous fetal monitoring
• OB consultation urgently
• Mild/stable: observation, serial exams
• Moderate/severe: emergent cesarean delivery

**Can occur up to 24 hours after trauma** — hence the monitoring period. [1][2][5]

[Placental Disorders: abruption](#/tree/placental-disorders/node/plac-abruption)`,recommendation:"Clinical diagnosis — US sensitivity only 25%. Fibrinogen <200 = significant. Emergent cesarean if unstable.",confidence:"definitive",citation:[1,2,5],summary:"US sensitivity only 25% — clinical diagnosis. Fibrinogen <200 = DIC/severe. Monitor 24h.",safetyLevel:"critical"},{id:"preg-trauma-rupture",type:"result",module:4,title:"Uterine Rupture",body:`**Complete disruption of all uterine layers — OBSTETRIC EMERGENCY**

Rare (0.6% of all uterine ruptures are trauma-related) but nearly 100% fetal mortality if not rapidly recognized. [1][8]

---

**CLINICAL FEATURES:**
• Sudden, severe abdominal pain
• **Loss of fetal station** on vaginal exam (cardinal sign)
• **Easily palpable fetal parts** through abdomen
• Fetal bradycardia → absent FHT
• Maternal shock
• Shoulder-tip pain (hemoperitoneum irritating diaphragm)
• Sensation that "something gave way"

---

**RISK FACTORS:**
• Prior cesarean (most common)
• High-energy mechanism
• Prior uterine surgery
• Grand multiparity

---

**MANAGEMENT:**
1. **Immediate laparotomy** — do not delay for imaging
2. Aggressive maternal resuscitation
3. Emergency cesarean delivery
4. Repair uterus vs. hysterectomy (OB decision)
5. Massive transfusion protocol

**Time to delivery: 10-35 minutes** to avoid fetal brain injury. [1][8]`,recommendation:"IMMEDIATE LAPAROTOMY. Loss of fetal station + palpable parts = rupture until proven otherwise.",confidence:"definitive",citation:[1,8],treatment:{firstLine:{drug:"Massive Transfusion Protocol",dose:"1:1:1 PRBC:FFP:Platelets",route:"IV",frequency:"Per protocol",duration:"Until hemostasis",notes:"Activate early. Do not delay laparotomy to wait for products."},monitoring:"Immediate laparotomy. OB + trauma surgery. Prepare for hysterectomy."},summary:"Loss of fetal station + palpable parts = RUPTURE. Immediate laparotomy. 10-35 min to prevent fetal death.",safetyLevel:"critical"},{id:"preg-trauma-preterm",type:"info",module:4,title:"Preterm Labor",body:`**Regular uterine contractions with cervical change before 37 weeks.**

**After trauma:**
• Common — uterine irritability expected
• Most contractions resolve with observation
• True preterm labor requires cervical change

---

**EVALUATION:**
• Tocodynamometry — ≥6 contractions/hour is significant
• Cervical exam (if no vaginal bleeding and not previa)
• Fetal fibronectin (if 22-34 weeks, membranes intact)
• Cervical length by TVUS (<25mm concerning)

---

**MANAGEMENT:**
• Hydration
• Observation
• OB consultation
• Tocolytics are generally **NOT recommended** in trauma setting
  • May mask abruption symptoms
  • Beta-agonists cause tachycardia (confuses shock assessment)
• Steroids (betamethasone) if 24-34 weeks and delivery anticipated — OB decision
• Magnesium sulfate for neuroprotection if <32 weeks

**If contractions persist with cervical change:** Admission, prepare for delivery. [1][2][7]`,citation:[1,2,7],next:"preg-trauma-dispo",summary:"≥6 contractions/hr significant. Tocolytics NOT recommended in trauma. Steroids if 24-34 weeks."},{id:"preg-trauma-fmh",type:"info",module:4,title:"Fetomaternal Hemorrhage & Rh Considerations",body:`**Fetomaternal hemorrhage (FMH):** Fetal blood enters maternal circulation.

Occurs in **8-30% of minor trauma, 40% of major trauma.** [1][5]

---

**RH-NEGATIVE PATIENTS:**

**Risk:** If mother is Rh-negative and fetus is Rh-positive, exposure causes isoimmunization → affects future pregnancies (hydrops fetalis, fetal anemia).

**Only 0.01-0.03 mL needed to isoimmunize.**

---

**KLEIHAUER-BETKE TEST:**
• Quantifies fetal RBCs in maternal blood
• Order on ALL Rh-negative patients with trauma
• Also useful for risk stratification (predicts adverse outcomes)
• Sensitivity for abruption is poor — do NOT use to rule out abruption

---

**Rh(D) immune globulin (RhIg) DOSING:**

**Standard dose:** 300 mcg IM covers up to 30 mL fetal blood.

**Formula for large FMH:**
Vials needed = (KB % × 50) ÷ 30, round to the nearest whole vial, then add 1

**Timing:** Within 72 hours of trauma.

**Give to ALL Rh-negative patients** regardless of KB result (standard 300 mcg protects most). [1][2][5]`,citation:[1,2,5],calculatorLinks:[{id:"rhig-calculator",label:"RhIg Dosing Calculator"}],next:"preg-trauma-dispo",summary:"RhIg 300 mcg to ALL Rh-negative patients within 72h. Vials: KB % × 50 ÷ 30, nearest whole, plus 1."},{id:"preg-trauma-cardiac-arrest",type:"info",module:5,title:"Cardiac Arrest in Pregnancy",body:`**Modified ACLS with pregnancy-specific considerations:**

**KEY MODIFICATIONS:**

1. **Manual left uterine displacement** — assign team member
2. **Defibrillation** — same doses, remove fetal monitors
3. **Chest compressions** — may need slightly higher on sternum
4. **IV access** — above diaphragm preferred (IVC compression)
5. **Intubation** — smaller ETT (6.0-7.0), increased aspiration risk
6. **No modification to medications** — standard ACLS drugs

---

**THE 4-MINUTE RULE:**

**Traumatic arrest, uterus ≥20 weeks:** begin resuscitative hysterotomy **as soon as possible**, alongside resuscitative thoracotomy when one is performed (EAST 2025, conditional). Do NOT wait out a 4-minute timer. [1]

**Non-traumatic arrest:** prepare at arrest recognition. If no ROSC by **4 minutes** and uterus is ≥20 weeks:
→ **Begin resuscitative hysterotomy**
→ Goal: delivery by **5 minutes** of arrest

**Purpose:** Relieve aortocaval compression to improve maternal resuscitation.

[Resuscitative Hysterotomy Procedure](#/info/preg-resuscitative-hysterotomy) — step-by-step technique.

**Do NOT move to OR.** Perform at bedside. Continue CPR throughout. [4][9]`,citation:[4,9],next:"preg-trauma-rhyst",calculatorLinks:[{id:"resuscitative-hysterotomy",label:"Resuscitative Hysterotomy Guide",kind:"tree"}],summary:"Manual LUD, same defib doses. No ROSC by 4 min + ≥20 weeks = begin resuscitative hysterotomy.",safetyLevel:"critical"},{id:"preg-trauma-rhyst",type:"info",module:5,title:"Resuscitative Hysterotomy Technique",body:`**Formerly "perimortem cesarean section"**

**INDICATION:** Maternal cardiac arrest with uterus ≥20 weeks (fundus at/above umbilicus) and no ROSC within 4 minutes.

**GOAL:** Relieve aortocaval compression. Primary benefit is MATERNAL.

---

**EQUIPMENT:**
• Scalpel (#10 blade)
• Mayo scissors
• Hemostats/clamps (for cord)
• Bulb suction
• Towels for packing
• Neonatal resuscitation ready

---

**STEP-BY-STEP:**

**1. Vertical midline incision** — umbilicus to pubic symphysis
• Cut through skin, subcutaneous tissue, fascia
• Bluntly dissect rectus muscles

**2. Enter peritoneum** — identify uterus

**3. Vertical uterine incision** — low segment to fundus
• Avoid bladder (inferior)
• If anterior placenta: cut through it

**4. Insert fingers** — lift uterine wall away from fetus

**5. Extend incision** with Mayo scissors

**6. Deliver fetus head-first**
• Clamp and cut cord
• Hand off to neonatal team

**7. Remove placenta** — pack uterus with towels

**8. Continue maternal resuscitation**

---

**Maternal survival documented at 15 min. Neonatal survival at 30 min.** Do not give up early. [4][9][10]`,citation:[4,9,10],next:"preg-trauma-post-rhyst",summary:"Vertical midline skin + vertical uterus. Begin at 4 min, deliver by 5 min. Primary benefit is maternal.",safetyLevel:"critical"},{id:"preg-trauma-post-rhyst",type:"info",module:5,title:"Post-Resuscitative Hysterotomy",body:`**After delivery:**

**MATERNAL:**
• Continue CPR
• Cardiac output should improve once aortocaval compression relieved
• If ROSC achieved: definitive surgical management
• Pack uterus with towels for hemorrhage control
• May need definitive uterine repair or hysterectomy

**NEONATAL:**
• Immediate neonatal resuscitation
• Prepare for profound asphyxia
• May need full NRP including intubation, compressions
• NICU team if available

---

**OUTCOMES:**
• Maternal survival: ~54% in some series when performed within 5 min
• Neonatal survival: ~45% overall, better if >24 weeks
• Better outcomes with shorter arrest-to-delivery time

**Even delayed delivery may have benefit** — do not abandon if >5 min. [4][9]`,citation:[4,9],next:"preg-trauma-dispo",summary:"Continue CPR after delivery. Pack uterus. Neonatal resuscitation. Survival possible even if delayed."},{id:"preg-trauma-dispo",type:"question",module:6,title:"Disposition",body:`**Disposition depends on:**
• Gestational age
• Severity of trauma
• Maternal stability
• Fetal status
• Monitoring findings [1][2]`,citation:[1,2],options:[{label:"Discharge after monitoring",description:"Low-risk, 4-6h monitoring complete, reassuring findings",next:"preg-trauma-discharge"},{label:"Admit for observation",description:"High-risk features, 24h monitoring required",next:"preg-trauma-admit"},{label:"Emergent cesarean delivery",description:"Fetal distress, abruption, rupture",next:"preg-trauma-emergent",urgency:"critical"}],summary:"Low-risk: discharge after 4-6h. High-risk: 24h admission. Fetal distress: emergent cesarean."},{id:"preg-trauma-discharge",type:"result",module:6,title:"Discharge Criteria",body:`**Safe to discharge if ALL:**

✓ Minimum 4-6 hours monitoring completed
✓ Reassuring fetal heart rate pattern throughout
✓ <6 contractions per hour
✓ No vaginal bleeding
✓ No significant abdominal tenderness
✓ Maternal vitals stable
✓ Negative or trivial Kleihauer-Betke
✓ RhIg given if Rh-negative

---

**DISCHARGE INSTRUCTIONS:**

**Return immediately for:**
• Vaginal bleeding
• Decreased fetal movement
• Regular contractions
• Severe abdominal pain
• Leaking fluid
• Dizziness, lightheadedness

**Follow-up:** OB within 24-48 hours.

**Activity:** Rest for 24-48 hours. No strenuous activity. [1][2]`,recommendation:"Discharge if reassuring monitoring, no bleeding, stable vitals, RhIg given. OB follow-up in 24-48h.",confidence:"recommended",citation:[1,2],summary:"Reassuring FHR, <6 contractions/hr, no bleeding, RhIg given. Return for bleeding, decreased movement, pain."},{id:"preg-trauma-admit",type:"result",module:6,title:"Admission Criteria",body:`**Admit for 24-hour monitoring if ANY:**

• ≥6 contractions per hour
• Vaginal bleeding
• Abdominal tenderness
• Non-reassuring FHR (even if now normalized)
• Positive Kleihauer-Betke (>5 fetal cells/500)
• High-energy mechanism
• Seatbelt sign
• Significant maternal injuries requiring admission
• Concern for abruption
• Preterm labor (<37 weeks)

---

**ADMISSION PLAN:**

• L&D if OB unit available
• Continuous fetal monitoring
• Serial abdominal exams
• IV access maintained
• Type and screen current
• OB managing care
• Repeat KB at 24h if initially positive
• Betamethasone if 24-34 weeks and delivery possible

**Discharge after 24h if stable and reassuring.** [1][2][7]`,recommendation:"Admit to L&D. Continuous monitoring 24h. Serial exams. OB management.",confidence:"recommended",citation:[1,2,7],summary:"L&D admission. Continuous fetal monitoring. Serial exams. Steroids if 24-34 weeks."},{id:"preg-trauma-emergent",type:"result",module:6,title:"Emergent Cesarean Delivery",body:`**INDICATIONS FOR EMERGENT CESAREAN:**

**Fetal:**
• Persistent fetal bradycardia (<110 bpm)
• Prolonged deceleration unresponsive to resuscitation
• Sinusoidal pattern
• Evidence of severe abruption

**Maternal:**
• Uterine rupture
• Severe hemorrhage with maternal instability
• Maternal cardiac arrest (resuscitative hysterotomy)

---

**PREPARATION:**
• Activate OR (or perform at bedside if arrest)
• Blood products available
• NICU team notified
• General anesthesia often required
• Prepare for hysterectomy

---

**TIMING:**
• Decision-to-incision goal: <30 minutes (non-arrest)
• Cardiac arrest: delivery within 5 minutes

**OB + anesthesia + NICU + EM coordination critical.** [1][2][4]`,recommendation:"Immediate OR activation. Blood ready. NICU team. Decision-to-incision <30 min (cardiac arrest: 5 min).",confidence:"definitive",citation:[1,2,4],summary:"Bradycardia, abruption, rupture = emergent cesarean. Decision-to-incision <30 min.",safetyLevel:"critical"},{id:"preg-trauma-rhig",type:"info",module:4,title:"RhIg Administration",body:`**Rh Immune Globulin (RhoGAM):**

**WHO:** All Rh-negative pregnant patients after trauma.

**WHEN:** Within 72 hours of trauma (ideally within 12h).

**STANDARD DOSE:** 300 mcg IM
• Covers up to 30 mL of fetal whole blood
• Adequate for most minor-moderate trauma

**LARGE FMH (KB >30 mL fetal blood):**
Vials = (KB % × 50) ÷ 30, round to the nearest whole vial, then add 1

The added vial is a safety margin for the test's imprecision, so a result between 15 and 30 mL also comes out at 2 vials.

**Example:**
KB = 2.5% fetal cells
(2.5 × 50) ÷ 30 = 4.2 → round to 4, add 1 = **5 vials**

---

**COMMON ERROR:** Waiting for KB results before giving RhIg.

**CORRECT:** Give standard 300 mcg immediately. Add more if KB shows large FMH.

**If >12 weeks:** 300 mcg
**If <12 weeks:** 50 mcg (MICRhoGAM) is sufficient [1][5]`,citation:[1,5],calculatorLinks:[{id:"rhig-calculator",label:"RhIg Dosing Calculator"}],next:"preg-trauma-dispo",summary:"Give 300 mcg immediately to all Rh-neg patients. Add more if KB shows large FMH."},{id:"preg-trauma-kb",type:"info",module:4,title:"Kleihauer-Betke Testing",body:`**Kleihauer-Betke Test:**

**Purpose:** Detects and quantifies fetal RBCs in maternal circulation.

**Principle:** Fetal hemoglobin (HbF) resists acid elution; adult Hgb does not. Fetal cells stain pink; adult cells appear as ghosts.

---

**INDICATIONS:**
• All Rh-negative pregnant patients with trauma
• Quantifying fetomaternal hemorrhage
• Can be done on Rh-positive if risk stratification desired

---

**INTERPRETING RESULTS:**

**Calculation of fetal blood volume:**
Fetal blood (mL) = KB % × maternal blood volume (mL)
Maternal blood volume ≈ 5000 mL

So: **Fetal blood (mL) = KB % × 50**

---

**LIMITATIONS:**
• Does NOT diagnose abruption (can be negative with abruption)
• False positives in sickle cell, thalassemia, HPFH
• Operator-dependent
• 30-60 min turnaround

**Give RhIg empirically — do NOT wait for KB.** [1][5]`,citation:[1,5],calculatorLinks:[{id:"rhig-calculator",label:"RhIg Dosing Calculator"}],next:"preg-trauma-dispo",summary:"Fetal blood (mL) = KB % × 50. Does NOT rule out abruption. Give RhIg empirically."}],c=a.length,d=["Initial Assessment","Maternal Resuscitation","Fetal Assessment","Pregnancy-Specific Injuries","Cardiac Arrest","Disposition"],e=[{num:1,text:"EAST Practice Management Guidelines: Trauma in Pregnancy. Eastern Association for the Surgery of Trauma. Updated 2023."},{num:2,text:"ACOG Practice Bulletin No. 211: Critical Care in Pregnancy. Obstet Gynecol. 2019;133(5):e303-e319."},{num:3,text:"Soma-Pillay P, et al. Physiological changes in pregnancy. Cardiovasc J Afr. 2016;27(2):89-94."},{num:4,text:"AHA Guidelines 2025: Cardiac Arrest in Pregnancy In-Hospital ACLS Algorithm. Circulation. 2025."},{num:5,text:"Sandler SG. Kleihauer-Betke Test. StatPearls. Updated 2024."},{num:6,text:"ACOG Committee Opinion No. 723: Guidelines for Diagnostic Imaging During Pregnancy and Lactation. Obstet Gynecol. 2017;130(4):e210-e216."},{num:7,text:"Barraco RD, et al. Practice management guidelines for the diagnosis and management of injury in the pregnant patient. J Trauma. 2010;69(1):211-214."},{num:8,text:"Gardeil F, et al. Uterine rupture in pregnancy. StatPearls. Updated 2024."},{num:9,text:"Eldridge AJ, et al. Perimortem Cesarean Delivery. StatPearls. Updated 2024."},{num:10,text:"Roberts JR, Hedges JR. Roberts and Hedges' Clinical Procedures in Emergency Medicine and Acute Care. 7th ed. Chapter: Resuscitative Hysterotomy. Elsevier; 2019."}];export{c as PREGNANCY_TRAUMA_NODE_COUNT,a as PREGNANCY_TRAUMA_NODES,d as PREGNANCY_TRAUMA_MODULE_LABELS,b as PREGNANCY_TRAUMA_CRITICAL_ACTIONS,e as PREGNANCY_TRAUMA_CITATIONS};
