import"./shared-qbsgwmgy.js";var a=[{text:"Remove jewelry/constrictive items immediately",nodeId:"snake-start"},{text:"Mark leading edge of swelling with time to track progression",nodeId:"snake-start"},{text:"Obtain baseline labs: CBC, PT/INR, PTT, fibrinogen, BMP, CK",nodeId:"snake-start"},{text:"Do NOT apply ice, tourniquets, or incise/suction bite",nodeId:"snake-start"},{text:"Grade pit viper envenomation severity (mild/moderate/severe)",nodeId:"snake-pit-severity-grade"},{text:"Initial CroFab: 4-6 vials when indicated; 8-12 only for immediately life-threatening effects such as shock or serious active bleeding",nodeId:"snake-crofab"},{text:"Monitor for coagulopathy (PT/INR, fibrinogen q6h × 3 days)",nodeId:"snake-recurrence-counseling"},{text:"Admit all moderate-severe envenomations and coral snake bites",nodeId:"snake-dispo-decision"}],b=[{id:"snake-start",type:"info",module:1,title:"Snake Bite: Initial Assessment",body:`**North American venomous snakes:**
- **Pit vipers (Crotalinae)** — 99% of US venomous bites
  - Rattlesnakes (50-55%)
  - Copperheads (30-45%)
  - Cottonmouths/water moccasins
- **Coral snakes (Elapidae)** — ~1% of bites

**Immediate Actions:**
1. Remove jewelry/constrictive items
2. Immobilize extremity at heart level
3. Mark leading edge of swelling with time
4. Large-bore IV access
5. Baseline labs: CBC, PT/INR, PTT, fibrinogen, BMP, CK, T&S

**DO NOT:**
- Apply ice or cold water
- Use tourniquet or constrictive bands
- Incise and suction ("cut and suck")
- Give NSAIDs (bleeding risk)

**20-25% of pit viper bites are "dry"** — no venom injected. [1][2]`,citation:[1,2],next:"snake-id",summary:"Remove jewelry, immobilize, mark swelling edge with time, baseline labs — do NOT ice, tourniquet, or incise; 20-25% are dry bites"},{id:"snake-id",type:"question",module:2,title:"Snake Identification",body:`**Can you identify the snake type?**

**Pit Viper Features:**
- Triangular head
- Elliptical (cat-like) pupils
- Heat-sensing pit between eye and nostril
- Retractable front fangs
- Rattlesnakes have rattle (may be broken)

**Coral Snake Features:**
- Small, slender (40-70 cm)
- Round pupils
- Red, yellow, black bands
- **"Red touches yellow, kill a fellow"** (US only)
- ⚠️ Rhyme NOT reliable outside US

**Clinical Clue:**
- Pit vipers → significant LOCAL effects (pain, swelling)
- Coral snakes → minimal local, DELAYED neurotoxicity

If snake not identified, treat based on clinical presentation.`,citation:[1,2],options:[{label:"Pit Viper (or Unknown)",description:"Rattlesnake, copperhead, cottonmouth, or unidentified",next:"snake-pit-viper-assess"},{label:"Coral Snake",description:"Red-yellow-black banding, confirmed or suspected",next:"snake-coral-start",urgency:"critical"}],summary:"Pit vipers cause significant local swelling; coral snakes cause minimal local but delayed neurotoxicity — treat by presentation if unidentified"},{id:"snake-pit-viper-assess",type:"info",module:3,title:"Pit Viper: Severity Assessment",body:`**Perform serial assessments every 30-60 minutes:**
- Circumference measurements at consistent landmarks
- Leading edge marking with time stamps
- Pain assessment
- Systemic symptoms review

**Snakebite Severity Score (SSS):** 0-20 points
- Change of 1 point = clinically significant worsening
- Used to track progression and response to treatment

[Severity Score Calculator](#/calculator/snake-severity)

**Initial Lab Thresholds Requiring Antivenom:**
- Platelets < 100,000
- Fibrinogen < 100 mg/dL
- INR > 3.0
- PTT > 50 seconds

**Repeat labs at 6 hours** (or before discharge for dry bites). [1][3]`,images:[{src:"images/snake-envenomation/pit-viper-bite.jpg",alt:"Left calf 48 hours after Fer-de-Lance pit viper bite showing swelling, ecchymosis, and local tissue reaction",caption:"Pit viper (Fer-de-Lance) bite — local tissue swelling and ecchymosis at bite site. Serial limb circumference measurements are key. (CC BY-SA 4.0)"}],citation:[1,3],calculatorLinks:[{id:"snake-severity",label:"Severity Score"}],next:"snake-pit-severity-grade",summary:"Serial circumference measurements q30-60min; labs requiring antivenom: plt <100K, fibrinogen <100, INR >3, PTT >50"},{id:"snake-pit-severity-grade",type:"question",module:3,title:"Severity Grade",body:`**Grade the envenomation:**

| Grade | Local Signs | Systemic | Labs |
|-------|------------|----------|------|
| **Dry (0)** | Fang marks only | None | Normal |
| **Mild (1)** | Local edema, not crossing joint | Minimal | Normal |
| **Moderate (2)** | Entire extremity | Nausea, paresthesias | Minor abnl |
| **Severe (3)** | Rapid progression, necrosis | Hypotension, AMS | Severe abnl |

**Copperhead bites** are often mild — many do NOT require antivenom.

**Rattlesnake bites** more likely to cause coagulopathy and systemic toxicity.

**Severity grade does not determine the initial CroFab dose.** Rapid progression or coagulopathy alone does not justify 8-12 vials. Use 4-6 vials initially when antivenom is indicated; reserve 8-12 for immediately life-threatening venom effects such as shock or serious active bleeding. [7]

What is the severity grade?`,citation:[1,3,7],options:[{label:"Dry Bite (Grade 0)",description:"Fang marks only, no swelling or symptoms",next:"snake-dry-bite"},{label:"Mild (Grade 1)",description:"Local edema only, no systemic symptoms",next:"snake-mild"},{label:"Moderate (Grade 2)",description:"Extremity involvement, minor systemic symptoms",next:"snake-moderate"},{label:"Severe (Grade 3)",description:"Rapid progression, hypotension, coagulopathy",next:"snake-severe",urgency:"critical"}],summary:"Grade 0-3: dry (fang marks only) to severe (rapid progression, hypotension, coagulopathy); copperheads often mild"},{id:"snake-dry-bite",type:"info",module:3,title:"Dry Bite Management",body:`**No envenomation detected — observation protocol:**

**Observation Period:**
- Minimum 8 hours (some recommend 12-24h)
- Serial exams every 2-4 hours
- Repeat labs before discharge

**Tetanus prophylaxis** if not current.

**Wound care:**
- Clean with soap and water
- No prophylactic antibiotics (unless infection signs)

**Discharge criteria:**
- No progression of swelling
- Normal repeat labs
- No systemic symptoms
- Able to tolerate PO

**Return precautions:**
- Progressive swelling
- Bleeding, bruising
- Numbness, tingling
- Difficulty breathing

**20-25% of pit viper bites are dry.** [1][2]`,citation:[1,2],next:"snake-dispo-decision",summary:"Observe minimum 8hr, repeat labs before discharge, tetanus prophylaxis — 20-25% of pit viper bites are dry",skippable:!0},{id:"snake-mild",type:"question",module:3,title:"Mild Envenomation",body:`**Mild envenomation — management decision:**

**Current status:**
- Local edema not crossing a major joint
- No systemic symptoms
- Normal or near-normal labs

**Copperhead bites:**
- Often managed WITHOUT antivenom
- Observation 12-24 hours
- Antivenom if progression

**Rattlesnake bites:**
- Lower threshold for antivenom
- Watch closely for progression

**Monitor for progression to moderate/severe:**
- Swelling crossing joint
- Systemic symptoms
- Lab abnormalities

Is the bite progressing or is it a rattlesnake bite with high concern?`,citation:[1,3],options:[{label:"Stable — Observe",description:"No progression, copperhead, observation appropriate",next:"snake-observe-protocol"},{label:"Progressing or High Risk",description:"Consider antivenom",next:"snake-antivenom-decision"}],summary:"Copperhead bites often managed without antivenom; rattlesnake bites have lower threshold for antivenom; watch for progression"},{id:"snake-moderate",type:"info",module:3,title:"Moderate Envenomation",body:`**Moderate envenomation — antivenom indicated:**

**Indications for antivenom:**
- Progressive local swelling beyond bite site
- Systemic toxicity (hypotension, airway swelling, neurotoxicity)
- Hematologic abnormalities:
  - Platelets < 100,000
  - Fibrinogen < 100 mg/dL
  - INR > 3.0
  - PTT > 50 seconds

**Proceed to antivenom selection and dosing.**

**Key Point:** Swelling is typically subcutaneous. True compartment syndrome is RARE. **Antivenom is the treatment for swelling** — NOT fasciotomy.

[Antivenom Calculator](#/calculator/snake-antivenom) [1][3][4]`,citation:[1,3,4],calculatorLinks:[{id:"snake-antivenom",label:"Antivenom Dosing"}],next:"snake-antivenom-decision",summary:"Antivenom indicated for progressive swelling, systemic toxicity, or lab abnormalities — antivenom treats swelling, NOT fasciotomy"},{id:"snake-severe",type:"info",module:3,title:"Severe Envenomation",body:`**Severe envenomation — aggressive management:**

**Immediate priorities:**
1. Airway assessment — early intubation for head/neck bites
2. Large-bore IV × 2
3. Aggressive fluid resuscitation
4. Blood products if active bleeding (see below)
5. **PROMPT ANTIVENOM**

**Initial antivenom dosing is based on immediate life threats, not severity grade:**
- CroFab: **4-6 vials** for progressive swelling or coagulopathy without immediately life-threatening effects.
- Reserve **8-12 vials** for immediately life-threatening venom effects such as **shock or serious active bleeding**. Rapid progression or abnormal coagulation tests alone do not select this higher initial dose.
- Anavip: **10 vials** initially.
- Reassess response after infusion; repeat antivenom if initial control is not achieved. Consult Poison Control (1-800-222-1222). [7]

**Coagulopathy management:**
⚠️ **Treat with ANTIVENOM, not blood products first**
- FFP/platelets/cryo only for ACTIVE SIGNIFICANT BLEEDING
- Blood products alone only temporarily correct coagulopathy
- Antivenom addresses the underlying cause

**Hypotension:**
- IVF resuscitation
- Vasopressors if refractory

[Antivenom Calculator](#/calculator/snake-antivenom) [1][3][4]`,citation:[1,3,4,7],calculatorLinks:[{id:"snake-antivenom",label:"Antivenom Dosing"}],treatment:{firstLine:{drug:"CroFab or Anavip",dose:"CroFab 4-6 vials; 8-12 only for immediately life-threatening effects (e.g., shock or serious active bleeding). Anavip 10 vials",route:"IV",frequency:"Repeat until control achieved",duration:"Until initial control, then maintenance per protocol",notes:"No maximum dose. Treat coagulopathy with antivenom first, not blood products. Blood products only for active significant bleeding."},alternative:{drug:"Blood products (for active bleeding only)",dose:"FFP 2-4 units, Platelets 1 apheresis unit, Cryoprecipitate 10 units",route:"IV",frequency:"PRN for active bleeding",duration:"Until bleeding controlled",notes:"Only use WITH antivenom for active significant bleeding. Blood products alone only temporarily correct coagulopathy."},monitoring:"Continuous hemodynamic monitoring. Serial labs q4-6h. Airway reassessment for head/neck bites. Watch for progression despite treatment."},next:"snake-antivenom-decision",summary:"CroFab initially 4-6 vials; 8-12 only for immediately life-threatening effects such as shock or serious active bleeding. Anavip 10 vials. Coagulopathy alone does not justify higher initial dosing",safetyLevel:"critical"},{id:"snake-antivenom-decision",type:"question",module:4,title:"Antivenom Selection",body:`**Two FDA-approved pit viper antivenoms:**

**CroFab (Fab - Ovine):**
- Shorter half-life
- Requires maintenance dosing (2 vials at 6, 12, 18h)
- Higher recurrence rates (32-50%)
- More clinical experience

**Anavip (F(ab')₂ - Equine):**
- Longer half-life
- No scheduled maintenance dosing
- Lower recurrence rates
- Newer, less clinical experience

**Both are effective** — use what is available.

**Pediatric dose = Adult dose**
Dosing is based on venom amount, NOT patient weight.

Which antivenom is available?`,citation:[3,4],options:[{label:"CroFab",description:"Crotalidae Polyvalent Immune Fab (ovine)",next:"snake-crofab"},{label:"Anavip",description:"Crotalidae Immune F(ab')₂ (equine)",next:"snake-anavip"}],summary:"CroFab (shorter half-life, needs maintenance) vs Anavip (longer half-life, no maintenance); pediatric dose = adult dose"},{id:"snake-crofab",type:"info",module:4,title:"CroFab Administration",body:`**CroFab Dosing Protocol:**

**Reconstitution:**
1. Reconstitute each vial with 18 mL NS
2. Mix by continuous manual inversion (1-2/sec)
3. **DO NOT SHAKE** (causes foaming)
4. Reconstitution should take < 7 min
5. Dilute total dose to 250 mL NS
6. Use within 4 hours

**Initial Dose:**
- Standard: **4-6 vials** IV
- **8-12 vials** IV only for **immediately life-threatening venom effects**, such as **shock or serious active bleeding**.
- Rapid progression or coagulopathy alone: start with **4-6 vials**, regardless of severity grade. Reassess after infusion and repeat antivenom if initial control is not achieved. [7]
- Pediatric = Adult dose

**Administration:**
- Start slow: 25-50 mL/hr × 10 min
- If no reaction: increase to 250 mL/hr
- Monitor for anaphylaxis

**Maintenance Dosing (Controversial):**
- 2 vials at 6, 12, and 18 hours post-initial control
- Consult poison center for guidance

[CroFab/Anavip Calculator](#/calculator/snake-antivenom) [3][4]`,citation:[3,4,7],calculatorLinks:[{id:"snake-antivenom",label:"Antivenom Dosing"}],treatment:{firstLine:{drug:"CroFab (Crotalidae Polyvalent Immune Fab)",dose:"4-6 vials initially; 8-12 only for immediately life-threatening effects such as shock or serious active bleeding",route:"IV",frequency:"Initial dose, then reassess; maintenance 2 vials at 6, 12, 18h if needed",duration:"Until initial control achieved",notes:"Reconstitute each vial with 18 mL NS, dilute total dose to 250 mL NS. Start infusion at 25-50 mL/hr x 10 min, then increase to 250 mL/hr if no reaction. Pediatric dose = adult dose."},monitoring:"Monitor for anaphylaxis during infusion. Serial exams q30-60 min post-infusion. Repeat labs at 6, 12, 24 hours. Watch for recurrence phenomenon days 2-7."},next:"snake-response-assess",summary:"CroFab initially 4-6 vials; 8-12 only for immediately life-threatening effects (shock or serious active bleeding); dilute in 250mL NS; start slow 25-50mL/hr x10min then 250mL/hr; maintenance 2 vials at 6/12/18hr"},{id:"snake-anavip",type:"info",module:4,title:"Anavip Administration",body:`**Anavip Dosing Protocol:**

**Reconstitution:**
1. Reconstitute each vial with 10 mL NS
2. Dilute total dose to 250 mL NS

**Initial Dose:**
- **10 vials** IV over 60 minutes
- Pediatric = Adult dose

**Administration:**
- Infuse over 60 minutes
- Monitor for anaphylaxis

**Repeat Dosing:**
- Repeat 10 vials every hour until initial control
- No scheduled maintenance required
- For recurrence: 4 vials as needed

**Advantages:**
- Longer half-life
- Lower recurrence rates
- No maintenance schedule

[CroFab/Anavip Calculator](#/calculator/snake-antivenom) [3][4]`,citation:[3,4],calculatorLinks:[{id:"snake-antivenom",label:"Antivenom Dosing"}],treatment:{firstLine:{drug:"Anavip (Crotalidae Immune F(ab')2)",dose:"10 vials",route:"IV",frequency:"Repeat 10 vials every hour until initial control; 4 vials PRN for recurrence",duration:"Until initial control achieved",notes:"Reconstitute each vial with 10 mL NS, dilute total dose to 250 mL NS. Infuse over 60 minutes. No scheduled maintenance required. Pediatric dose = adult dose."},monitoring:"Monitor for anaphylaxis during infusion. Serial exams q30-60 min post-infusion. Repeat labs at 6, 12, 24 hours. Lower recurrence risk than CroFab due to longer half-life."},next:"snake-response-assess",summary:"Anavip 10 vials over 60min; repeat hourly until control; no scheduled maintenance needed; 4 vials PRN for recurrence"},{id:"snake-response-assess",type:"question",module:4,title:"Response Assessment",body:`**Assess response to antivenom:**

**Initial control achieved if:**
- Swelling progression halted
- Systemic symptoms improving
- Labs stabilizing

**Reassess 30-60 minutes post-infusion.**

**If inadequate response:**
- Repeat initial dose
- Continue until control achieved

**Allergic reactions:**
- Stop infusion
- IM epinephrine (preferred over SC)
- IVF, supportive care
- When stable: restart at slower rate

**Papain/papaya/bromelain allergies** increase CroFab reaction risk.

What is the response?`,citation:[3,4],options:[{label:"Controlled",description:"Swelling stopped, improving",next:"snake-controlled"},{label:"Inadequate Response",description:"Continued progression",next:"snake-inadequate"},{label:"Allergic Reaction",description:"Anaphylaxis or hypersensitivity",next:"snake-allergy"}],summary:"Assess 30-60min post-infusion: swelling halted, systemic symptoms improving, labs stabilizing = initial control"},{id:"snake-controlled",type:"info",module:4,title:"Initial Control Achieved",body:`**Envenomation controlled — ongoing management:**

**If using CroFab:**
- Maintenance: 2 vials at 6, 12, and 18 hours
- Controversial — consult poison center

**If using Anavip:**
- No scheduled maintenance
- PRN dosing for recurrence

**Monitoring:**
- Serial exams q2-4h
- Repeat labs at 6, 12, 24 hours
- Watch for recurrence phenomenon

**Recurrence Risk (especially CroFab):**
- 32-50% develop late hematologic toxicity
- Peak at days 2-7 post-treatment
- Can occur after discharge

[Recurrence Monitor](#/calculator/snake-recurrence) [3][5]`,citation:[3,5],calculatorLinks:[{id:"snake-recurrence",label:"Recurrence Monitor"}],treatment:{firstLine:{drug:"CroFab (maintenance)",dose:"2 vials",route:"IV",frequency:"At 6, 12, and 18 hours post-initial control",duration:"3 maintenance doses total",notes:"Maintenance dosing is controversial. Consult poison center for guidance. Higher recurrence risk (32-50%) due to shorter half-life."},alternative:{drug:"Anavip (no scheduled maintenance)",dose:"4 vials PRN",route:"IV",frequency:"Only for recurrence",duration:"As needed",notes:"No scheduled maintenance required due to longer half-life. Lower recurrence rates than CroFab."},monitoring:"Serial exams q2-4h. Repeat labs at 6, 12, 24 hours. Watch for recurrence phenomenon - peak risk days 2-7. Follow-up labs days 2-3 and 5-7 if rattlesnake or antivenom given."},next:"snake-special-pops",summary:"CroFab: 32-50% late hematologic recurrence days 2-7; follow-up labs days 2-3 and 5-7 for all rattlesnake/antivenom cases"},{id:"snake-inadequate",type:"info",module:4,title:"Inadequate Response",body:`**Continued progression despite antivenom:**

**Repeat antivenom:**
- CroFab: Repeat 4-6 vials
- Anavip: Repeat 10 vials
- Continue hourly until control

**No maximum dose** — give what is needed.

**Persistent coagulopathy without bleeding:**
- More antivenom (NOT blood products)
- Antivenom addresses underlying cause
- Blood products only temporarily effective

**Persistent coagulopathy WITH significant bleeding:**
- Antivenom PLUS blood products
- FFP, platelets, cryo as needed

**Consult Poison Center:** 1-800-222-1222

**Tissue swelling:**
- Antivenom is the treatment
- True compartment syndrome is RARE
- Fasciotomy is historical/last resort only [3][4]

Related: [Compartment Syndrome consult](#/tree/compartment-syndrome)`,citation:[3,4],treatment:{firstLine:{drug:"CroFab or Anavip (repeat dosing)",dose:"CroFab 4-6 vials or Anavip 10 vials",route:"IV",frequency:"Continue hourly until control achieved",duration:"No maximum dose - give what is needed",notes:"Treat persistent coagulopathy with more antivenom, NOT blood products. Antivenom addresses underlying cause."},alternative:{drug:"Blood products (for active bleeding WITH antivenom)",dose:"FFP 2-4 units, Platelets 1 apheresis unit, Cryoprecipitate 10 units",route:"IV",frequency:"PRN for active significant bleeding",duration:"Until bleeding controlled",notes:"Only use WITH antivenom for active significant bleeding. Consult Poison Center: 1-800-222-1222."},monitoring:"Serial exams q30-60 min. Repeat labs after each antivenom dose. Monitor for control: swelling halted, systemic symptoms improving, labs stabilizing."},next:"snake-response-assess",summary:"No maximum dose — repeat antivenom until control; persistent coagulopathy = more antivenom, NOT blood products alone",safetyLevel:"warning"},{id:"snake-allergy",type:"info",module:4,title:"Antivenom Allergic Reaction",body:`**Anaphylaxis/Hypersensitivity Management:**

**Immediate:**
1. STOP infusion
2. **Epinephrine 0.3-0.5 mg IM** (preferred over SC)
3. IVF bolus
4. Supportive care

**When stable:**
- Restart infusion at SLOWER rate
- Antivenom benefit usually outweighs reaction risk
- Premedicate if restarting (diphenhydramine, steroids)

**Risk factors for CroFab retext:**
- Papain, chymopapain, papaya extract allergy
- Bromelain (pineapple enzyme) allergy
- Dust mite allergies (share papain antigens)
- Latex allergies

**Delayed Reactions (Serum Sickness):**
- 5-14 days post-antivenom
- Rash, fever, myalgia, arthralgia
- Incidence: 5-10%
- Counsel all patients on return precautions [3][4]`,citation:[3,4],treatment:{firstLine:{drug:"Epinephrine",dose:"0.3-0.5 mg (adult); 0.01 mg/kg (peds, max 0.3 mg)",route:"IM (anterolateral thigh preferred)",frequency:"May repeat every 5-15 minutes PRN",duration:"Until anaphylaxis resolved",notes:"IM preferred over SC for faster absorption. Stop antivenom infusion immediately."},alternative:{drug:"Diphenhydramine + Methylprednisolone (premedication for restart)",dose:"Diphenhydramine 25-50 mg IV; Methylprednisolone 125 mg IV",route:"IV",frequency:"Once before restarting antivenom",duration:"Single dose",notes:"Give before restarting antivenom at slower rate. Antivenom benefit usually outweighs reaction risk."},monitoring:"Continuous monitoring during and after epinephrine administration. When stable, restart antivenom at slower rate with premedication."},next:"snake-special-pops",summary:"Stop infusion, epinephrine 0.3-0.5mg IM; when stable restart at slower rate — antivenom benefit usually outweighs reaction risk",safetyLevel:"warning"},{id:"snake-observe-protocol",type:"info",module:3,title:"Observation Protocol",body:`**Observation without antivenom:**

**Monitoring:**
- Serial exams q30-60 min × 4h, then q2h
- Mark swelling edge with time
- Circumference measurements at fixed landmarks

**Repeat labs:**
- At 6 hours (minimum)
- Before discharge

**Indications to give antivenom:**
- Swelling crosses major joint
- Systemic symptoms develop
- Lab abnormalities:
  - Platelets < 100,000
  - Fibrinogen < 100
  - INR > 3.0
  - PTT > 50

**Copperhead bites:**
- Often mild
- CDU observation 12-24h often sufficient
- 5% readmission rate [1][2]`,citation:[1,2],next:"snake-special-pops",summary:"Serial exams q30-60min x4hr then q2h; repeat labs at 6hr minimum; give antivenom if crosses joint or labs abnormal"},{id:"snake-special-pops",type:"question",module:5,title:"Special Populations",body:`**Does the patient fall into a special population?**

- **Pediatric** — dosing considerations
- **Pregnant** — maternal/fetal considerations
- **Head/Neck bite** — airway concerns
- **None** — standard management`,citation:[3,4],options:[{label:"Pediatric",description:"Child or infant",next:"snake-peds"},{label:"Pregnant",description:"Pregnant patient",next:"snake-pregnancy"},{label:"Head/Neck Bite",description:"Airway risk",next:"snake-airway",urgency:"critical"},{label:"None",description:"Standard population",next:"snake-dispo-decision"}],summary:"Screen for pediatric, pregnant, or head/neck bite — each has specific management considerations"},{id:"snake-peds",type:"info",module:5,title:"Pediatric Considerations",body:`**Pediatric snake envenomation:**

**Key Point: SAME ANTIVENOM DOSE AS ADULTS**
- Dosing is based on VENOM amount
- NOT based on patient weight
- Children may have more severe effects (smaller body mass dilutes venom less)

**Fluid Volume:**
- Adjust dilution volume for small children
- Prevent fluid overload
- Use smaller volume (100-150 mL) for infants

**Antivenom Safety:**
- Safe in pediatric and infant populations
- Benefits outweigh risks

**CroFab Thimerosal:**
- Theoretical concern
- Risk of untreated envenomation >> thimerosal risk
- Do NOT withhold antivenom

**Family counseling:**
- Reassure about antivenom safety
- Explain same dosing rationale [3][4]`,citation:[3,4],next:"snake-dispo-decision",summary:"SAME antivenom dose as adults — dosing based on venom amount, NOT weight; children may have more severe effects"},{id:"snake-pregnancy",type:"info",module:5,title:"Pregnancy Considerations",body:`**Pregnant patient with snake envenomation:**

**Key Point: DO NOT WITHHOLD ANTIVENOM**
- Maternal health and prognosis takes priority
- Untreated envenomation poses greater fetal risk than antivenom
- Standard dosing applies

**Fetal Monitoring:**
- Continuous fetal monitoring
- OB consultation
- Monitor for placental abruption (coagulopathy risk)

**Limited Data:**
- No RCTs in pregnancy (obviously)
- Case reports support antivenom use
- Theoretical risks < envenomation risks

**Coagulopathy:**
- Higher concern for placental complications
- Lower threshold for antivenom
- Monitor fibrinogen closely

**Disposition:**
- Higher threshold for discharge
- OB follow-up mandatory [3][4]`,citation:[3,4],next:"snake-dispo-decision",summary:"Do NOT withhold antivenom in pregnancy — untreated envenomation poses greater fetal risk; monitor for placental abruption",safetyLevel:"warning"},{id:"snake-airway",type:"info",module:5,title:"Head/Neck Bite — Airway Management",body:`**Head, face, or neck bites — high airway risk:**

**Early Intubation Considerations:**
- Progressive facial/oropharyngeal edema
- Stridor or voice changes
- Difficulty managing secretions
- Concern for rapid progression

**Do NOT wait** for respiratory distress — edema may make later intubation impossible.

**Approach:**
- Early airway assessment
- Prepare for difficult airway
- Have surgical airway available
- Consider early intubation if ANY airway concerns

**Antivenom:**
- Give aggressively to reduce swelling
- CroFab initially 4-6 vials when indicated. Reserve 8-12 vials for immediately life-threatening venom effects (e.g., shock, serious active bleeding, or impending airway obstruction), not bite location alone. Obtain urgent toxicology guidance. [7]

**Disposition:**
- ICU admission
- Close airway monitoring [1][3]`,citation:[1,3,7],next:"snake-dispo-decision",summary:"Early intubation for progressive facial/oropharyngeal edema — do NOT wait for respiratory distress; prompt antivenom; CroFab 4-6 initially, 8-12 only for immediately life-threatening effects, not bite location alone",safetyLevel:"critical"},{id:"snake-coral-start",type:"info",module:6,title:"Coral Snake Envenomation",body:`**Coral snake (Elapidae) — DIFFERENT from pit vipers:**

**Clinical Pattern:**
- **Minimal local effects** (unlike pit vipers)
- **Delayed neurotoxicity** (may take 12+ hours)
- Presynaptic neurotoxin → potentially irreversible

**Identification:**
- Red, yellow, black bands
- "Red touches yellow, kill a fellow" (US only)
- Small, slender snake
- Round pupils

**⚠️ DO NOT wait for symptoms to develop**
- Once neurotoxicity appears, may be irreversible
- Presynaptic toxins cannot be reversed by antivenom

**All suspected coral snake bites require:**
- Immediate evaluation
- Minimum 24-hour ICU observation
- Low threshold for antivenom

[Coral Snake Protocol](#/calculator/coral-snake) [1][2][6]`,citation:[1,2,6],calculatorLinks:[{id:"coral-snake",label:"Coral Snake Protocol"}],next:"snake-coral-antivenom",summary:"Minimal local effects but delayed neurotoxicity (12+ hr) — presynaptic toxin may be irreversible; ALL bites need 24hr ICU",safetyLevel:"critical"},{id:"snake-coral-antivenom",type:"info",module:6,title:"Coral Snake Antivenom",body:`**North American Coral Snake Antivenin (NACSA):**

**⚠️ AVAILABILITY CRISIS:**
- Production stopped 2003
- FDA extending expiration on existing lots
- Current lot (CL6814) extended through June 30, 2026 (FDA stability data)
- No FDA-approved alternative in US

**Dosing:**
- 3-5 vials IV for adults/adolescents
- **Do NOT give empirically before symptoms**
- Give at first sign of neurotoxicity

**Alternative (Investigational):**
- Coralmyn (Mexican antivenom)
- Available through Poison Control/FDA
- 1-800-222-1222

**If Antivenom Unavailable:**
- Supportive care
- Early intubation for respiratory failure
- May require prolonged mechanical ventilation (weeks)
- Recovery possible with support [6]`,citation:[6],treatment:{firstLine:{drug:"North American Coral Snake Antivenin (NACSA)",dose:"3-5 vials",route:"IV",frequency:"May repeat 3-5 vials if symptoms progress",duration:"Until neurotoxicity stabilized",notes:"Do NOT give empirically before symptoms. Give at first sign of neurotoxicity. Limited availability - contact Poison Control 1-800-222-1222."},alternative:{drug:"Coralmyn (Mexican coral snake antivenom)",dose:"Per Poison Control guidance",route:"IV",frequency:"Per protocol",duration:"Per protocol",notes:"Investigational in US. Available through Poison Control/FDA when NACSA unavailable. Contact 1-800-222-1222."},monitoring:"ICU monitoring for minimum 24 hours. Neuro checks q1-2h for ptosis, diplopia, dysarthria, dysphagia, limb weakness, respiratory depression. Early intubation for bulbar weakness or declining respiratory effort."},next:"snake-coral-monitor",summary:"NACSA 3-5 vials at first neurotoxicity sign — availability crisis (production stopped 2003); Coralmyn via Poison Control if unavailable",safetyLevel:"critical"},{id:"snake-coral-monitor",type:"info",module:6,title:"Coral Snake Monitoring",body:`**ICU monitoring for all suspected coral snake bites:**

**Neurotoxicity Signs (may be delayed 12+ hours):**
- Ptosis (early sign)
- Diplopia
- Dysarthria, dysphagia
- Limb weakness
- Respiratory depression

**Monitoring:**
- Neuro checks q1-2h
- Respiratory monitoring
- Bedside spirometry if available
- ABG if respiratory concerns

**Intubation Criteria:**
- Progressive bulbar weakness
- Declining respiratory effort
- Hypoxia or hypercarbia
- Do NOT wait for respiratory arrest

**Minimum Observation:**
- 24 hours ICU
- If symptoms develop → prolonged admission
- Full recovery possible with supportive care

**Wound Care:**
- Same as pit viper (clean, tetanus, no antibiotics) [1][6]`,citation:[1,6],next:"snake-coral-dispo",summary:"ICU neuro checks q1-2h for ptosis (early sign), diplopia, dysarthria, limb weakness — early intubation for bulbar weakness"},{id:"snake-coral-dispo",type:"info",module:6,title:"Coral Snake Disposition",body:`**Coral snake disposition:**

**All patients:**
- ICU admission for minimum 24 hours
- Cannot be discharged from ED

**If no symptoms at 24 hours:**
- Discharge with close follow-up
- Return precautions for delayed symptoms

**If symptoms develop:**
- Antivenom if available and early
- Prolonged ICU stay
- May require weeks of mechanical ventilation
- Full recovery possible with support

**Poison Control:** 1-800-222-1222
- Coordinate antivenom acquisition
- Guidance on investigational alternatives
- Expert consultation available 24/7

**Documentation:**
- Time of bite
- Snake description/photo if available
- Time of symptom onset
- All treatments given [6]`,citation:[6],summary:"All coral snake bites: ICU 24hr minimum; if no symptoms at 24hr may discharge with return precautions; full recovery possible with support",options:[{label:"Return to Overview",description:"Back to initial assessment",next:"snake-start"}]},{id:"snake-dispo-decision",type:"question",module:7,title:"Disposition Decision",body:`**Determine appropriate disposition:**

**Consider:**
- Severity grade
- Antivenom given?
- Response to treatment
- Lab trends
- Social factors (distance from hospital, reliability)`,citation:[1,2],options:[{label:"Discharge Candidate",description:"Dry bite or mild, controlled envenomation",next:"snake-discharge"},{label:"Observation Unit",description:"Mild/moderate, needs monitoring",next:"snake-obs-admit"},{label:"Inpatient Admission",description:"Moderate/severe, antivenom given",next:"snake-inpatient"},{label:"ICU Admission",description:"Severe, airway risk, unstable",next:"snake-icu",urgency:"critical"}],summary:"Disposition based on severity, antivenom given, lab trends, and social factors — dry/mild may discharge, moderate/severe admit"},{id:"snake-discharge",type:"info",module:7,title:"Discharge Criteria",body:`**Safe for discharge if ALL criteria met:**

**Clinical:**
- Minimum 8 hours observation (dry bite)
- Minimum 12-24 hours (mild envenomation)
- No progression of swelling
- No systemic symptoms
- Tolerating PO
- Adequate pain control with oral medications

**Labs:**
- Normal or stable repeat labs
- No unfavorable trends

**Social:**
- Reliable patient
- Access to return if needed
- Understands return precautions

**Discharge Instructions:**
- Elevate extremity
- Return for: progressive swelling, bleeding, bruising, numbness, difficulty breathing
- No NSAIDs
- Follow-up labs days 2-3 and 5-7 (if rattlesnake or antivenom given)

**5% readmission rate.** [1][2]`,citation:[1,2],next:"snake-recurrence-counseling",summary:"Minimum 8hr dry bite, 12-24hr mild; normal repeat labs, no progression, no NSAIDs; 5% readmission rate"},{id:"snake-obs-admit",type:"info",module:7,title:"Observation Unit",body:`**Observation unit admission:**

**Appropriate for:**
- Mild envenomation without antivenom
- Copperhead bites (often mild)
- Stable after initial antivenom
- Needs extended monitoring

**Monitoring:**
- Serial exams q2-4h
- Repeat labs at 6, 12 hours
- Circumference measurements
- Pain assessment

**Escalation criteria:**
- Progression of swelling
- New systemic symptoms
- Lab abnormalities
- Inadequate pain control

**Discharge from CDU:**
- Stable × 12-24 hours
- Normal labs
- Pain controlled with PO meds
- Follow-up arranged [1][2]`,citation:[1,2],next:"snake-recurrence-counseling",summary:"CDU 12-24hr for mild/copperhead without antivenom; serial exams q2-4h, repeat labs at 6 and 12hr"},{id:"snake-inpatient",type:"info",module:7,title:"Inpatient Admission",body:`**Inpatient admission indicated for:**

**Clinical:**
- Moderate/severe envenomation
- Antivenom administered
- Ongoing swelling or symptoms
- Significant pain requiring IV medications

**Lab abnormalities:**
- Persistent coagulopathy
- Thrombocytopenia
- Need for repeat antivenom

**Monitoring:**
- Serial exams q2-4h
- Labs q6-12h until stable
- Maintenance antivenom if CroFab (controversial)

**Recurrence monitoring:**
- Watch for late coagulopathy
- Peak risk days 2-7
- May need retreatment

[Recurrence Monitor](#/calculator/snake-recurrence) [1][3][5]`,citation:[1,3,5],calculatorLinks:[{id:"snake-recurrence",label:"Recurrence Monitor"}],next:"snake-recurrence-counseling",summary:"Admit for moderate/severe or antivenom-treated; labs q6-12h; watch for late coagulopathy peak days 2-7"},{id:"snake-icu",type:"info",module:7,title:"ICU Admission",body:`**ICU admission criteria:**

**Mandatory ICU:**
- Airway involvement (head/neck/face bites with edema)
- Anaphylaxis to antivenom
- Severe systemic toxicity
- Hemodynamic instability
- Coral snake envenomation (any)

**Consider ICU:**
- Severe coagulopathy
- Need for blood products
- Multiple comorbidities
- Uncertain trajectory

**ICU Management:**
- Airway monitoring/protection
- Hemodynamic monitoring
- Serial labs q4-6h
- Repeat antivenom as needed
- Blood products for significant bleeding

**Disposition from ICU:**
- Stable airway
- Hemodynamically stable
- Labs improving
- Downgrade to floor [1][3]`,citation:[1,3],next:"snake-recurrence-counseling",summary:"ICU for airway involvement, anaphylaxis, severe systemic toxicity, hemodynamic instability, or any coral snake bite"},{id:"snake-recurrence-counseling",type:"info",module:7,title:"Recurrence Phenomenon",body:`**Late Coagulopathy — Important Patient Counseling:**

**CroFab-Specific Issue:**
- Half-life < 12 hours (shorter than venom persistence)
- 32-50% develop late hematologic toxicity
- Occurs days to weeks after treatment
- Venom depots released after antivenom clears

**Peak Risk:**
- Days 2-7 post-treatment
- Rattlesnake > copperhead
- Can occur even after hospital discharge

**Follow-up Labs (Rattlesnake or antivenom given):**
- Days 2-3
- Days 5-7

**Retreat with Antivenom if:**
- INR > 3.0
- PTT > 50 seconds
- Platelets < 25,000
- Fibrinogen < 50 mg/dL
- Multi-component coagulopathy

**Anavip may have lower recurrence rates** (longer half-life).

[Recurrence Monitor](#/calculator/snake-recurrence) [3][5]`,citation:[3,5],calculatorLinks:[{id:"snake-recurrence",label:"Recurrence Monitor"}],summary:"CroFab recurrence 32-50% at days 2-7; follow-up labs days 2-3 and 5-7; retreat if INR >3, plt <25K, fibrinogen <50",options:[{label:"Complete — Return to Start",description:"Consult complete",next:"snake-start"}]}],c=["Initial Assessment","Snake ID","Pit Viper Grading","Antivenom","Special Populations","Coral Snake","Disposition"],d=[{num:1,text:"EB Medicine. Evidence-Based Management of Snake Envenomations. 2023."},{num:2,text:"Surgical Critical Care Guidelines. Envenomation Management. 2023."},{num:3,text:"CroFab Prescribing Information. BTG International."},{num:4,text:"Anavip Prescribing Information. Instituto Bioclon."},{num:5,text:"Boyer LV, et al. Recurrence phenomena after immunoglobulin therapy for snake envenomations. Ann Emerg Med. 2001."},{num:7,text:"Lavonas EJ, Ruha AM, Banner W, et al. Unified treatment algorithm for the management of crotaline snakebite in the United States. BMC Emerg Med. 2011;11:2. doi:10.1186/1471-227X-11-2. https://pmc.ncbi.nlm.nih.gov/articles/PMC3042971/"},{num:6,text:"FDA. Coral Snake Antivenin Lot Extension. 2024."}];export{b as SNAKE_ENVENOMATION_NODES,c as SNAKE_ENVENOMATION_MODULE_LABELS,a as SNAKE_ENVENOMATION_CRITICAL_ACTIONS,d as SNAKE_ENVENOMATION_CITATIONS};
