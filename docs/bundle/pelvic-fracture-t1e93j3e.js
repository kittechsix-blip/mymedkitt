import"./shared-eyvtjz05.js";var b=[{text:"Apply pelvic binder immediately at level of greater trochanters (NOT iliac crests)",nodeId:"pelvic-unstable"},{text:"TXA 1g IV load within 3h of injury, then 1g over 8h - mortality benefit",nodeId:"pelvic-unstable"},{text:"FAST positive + unstable → OR for laparotomy (NOT angiography)",nodeId:"pelvic-fast-positive"},{text:"Do NOT rock pelvis to assess stability - may dislodge clots and worsen bleeding",nodeId:"pelvic-start"},{text:"Retrograde urethrogram BEFORE Foley if blood at meatus, high-riding prostate, or scrotal hematoma",nodeId:"pelvic-urethral-injury"},{text:"Intraperitoneal bladder rupture requires surgical repair - extraperitoneal can be managed with Foley",nodeId:"pelvic-intraperitoneal-bladder"},{text:"90% of pelvic hemorrhage is venous (binder + resuscitation), 10% arterial (needs angio)",nodeId:"pelvic-fast-negative"},{text:"REBOA Zone 3 buys time but target <30 min, max 60 min occlusion - bridge to PPP or angio (2025 update)",nodeId:"pelvic-reboa"}],a=[{id:"pelvic-start",type:"info",module:1,title:"Pelvic Fracture Management",body:`[Pelvic Fracture Steps Summary](#/info/pelvic-summary) — quick reference for trauma resuscitation.

**High-energy pelvic fractures are potentially life-threatening injuries** with mortality rates of 5-16% (up to 50% in hemodynamically unstable patients). [1][2]

**Immediate priorities:**
• Primary survey (ATLS)
• Establish two large-bore IVs
• Type and crossmatch
• Activate massive transfusion protocol if unstable
• **Do NOT rock the pelvis** — may dislodge clots and worsen bleeding

**Key mechanism patterns:**
• MVC with lateral impact → lateral compression (LC)
• MVC with frontal impact → anterior-posterior compression (APC)
• Fall from height → vertical shear (VS)
• Motorcycle/pedestrian → combined mechanism

Related: [ATLS: binder position and Young-Burgess classes](#/tree/atls/node/atls-pelvis).`,citation:[1,2,3],next:"pelvic-exam",summary:"Mortality 5-16% (50% if unstable); do NOT rock pelvis; activate MTP if unstable; mechanism predicts fracture pattern"},{id:"pelvic-exam",type:"info",module:1,title:"Physical Examination",body:`**Pelvic instability assessment** (perform ONCE — repeated exam disrupts clots):
• Gentle AP compression at iliac crests
• Gentle lateral compression
• Leg length discrepancy
• Rotational deformity

**Signs of urethral injury** (evaluate BEFORE Foley placement):
• Blood at urethral meatus
• High-riding or boggy prostate on DRE
• Scrotal or perineal hematoma/ecchymosis
• Inability to void

**Other findings:**
• Perineal laceration → open fracture until proven otherwise
• Destot sign — scrotal/labial hematoma
• Roux sign — decreased distance from greater trochanter to pubic spine
• Earle sign — palpable fracture line on rectal exam

[Urethral Injury Risk Calculator](#/calculator/urethral-injury-risk)`,citation:[1,3,4],calculatorLinks:[{id:"urethral-injury-risk",label:"Urethral Injury Risk"}],next:"pelvic-imaging",summary:"Assess stability ONCE (do not repeat); check for urethral injury BEFORE Foley; perineal laceration = open fracture"},{id:"pelvic-imaging",type:"info",module:1,title:"Initial Imaging",summary:"AP pelvis in trauma series; FAST for hemoperitoneum; CT with contrast is gold standard for stable patients; symphysis >2.5cm = unstable",body:`**AP Pelvis X-ray:**
• Part of trauma series (chest, pelvis, C-spine)
• Identifies gross instability, pubic symphysis diastasis, sacral fractures
• Pubic symphysis >2.5 cm = significant instability

**FAST Exam:**
• Evaluates for free fluid (hemoperitoneum)
• Positive FAST in unstable patient → OR for laparotomy
• Negative FAST does NOT rule out pelvic hemorrhage (retroperitoneal)

**CT Pelvis with IV Contrast:**
• Gold standard for fracture characterization
• Identifies arterial contrast blush (active hemorrhage)
• Defines injury pattern for classification
• CT cystogram if bladder injury suspected

**Indications for CT:**
• All hemodynamically stable patients with pelvic fracture on X-ray
• Unstable patients — only if can be stabilized for transport`,images:[{src:"images/pelvic-fracture/pelvis-fracture-xray.jpg",alt:"AP pelvis radiograph showing fracture of the left inferior pubic ramus and left acetabular wall",caption:"AP pelvic X-ray — pubic ramus and acetabular wall fracture. Part of mandatory trauma series in any hemodynamically unstable trauma patient. (CC BY-SA 4.0, Cerevisae)"}],citation:[1,2,5],next:"pelvic-hemodynamics"},{id:"pelvic-hemodynamics",type:"question",module:2,title:"Hemodynamic Status",body:`Assess hemodynamic stability to guide management pathway.

**Stable:** SBP >90 mmHg, HR <100, responsive to initial crystalloid

**Transient responder:** Initial response to fluids but recurrent hypotension

**Unstable:** SBP <90 mmHg despite resuscitation, HR >120, signs of shock

[WSES Pelvic Trauma Grade Calculator](#/calculator/wses-pelvic)`,citation:[2,6],calculatorLinks:[{id:"wses-pelvic",label:"WSES Grade"}],options:[{label:"Hemodynamically stable",description:"SBP >90, responsive to fluids",next:"pelvic-stable-workup"},{label:"Transient responder",description:"Responds then deteriorates",next:"pelvic-transient",urgency:"urgent"},{label:"Hemodynamically unstable",description:"SBP <90 despite resuscitation",next:"pelvic-unstable",urgency:"critical"}],summary:"Classify stable, transient responder, or unstable; hemodynamic status drives entire management pathway"},{id:"pelvic-unstable",type:"info",module:2,title:"Unstable Patient — Immediate Actions",body:`**CRITICAL: Apply pelvic binder immediately if not already done.**

**Pelvic Binder Indications:**
• Hemodynamic instability with pelvic fracture
• Clinical or radiographic evidence of pelvic instability
• APC (open book) or VS injury patterns
• Any unstable patient with high-energy mechanism

**Binder Placement:**
• Position at level of greater trochanters (NOT iliac crests)
• Tighten until pelvis is reduced to anatomic position
• Do not over-tighten in LC injuries (may worsen displacement)

**Contraindications (relative):**
• Isolated LC fractures with medial displacement
• Open pelvic wounds at binder site

**MTP Activation Criteria:**
• Unstable pelvic fracture + shock
• Predicted need for >10 units pRBCs
• ABC Score ≥2

[Tranexamic Acid](#/drug/tranexamic-acid/trauma) 1 g IV over 10 min, then 1 g over 8 hours if <3h from injury.`,citation:[1,2,6],treatment:{firstLine:{drug:"Tranexamic Acid",dose:"1 g IV load, then 1 g over 8h",route:"IV",frequency:"Load then infusion",duration:"If <3h from injury",notes:"CRASH-2: Mortality benefit when given within 3h"},monitoring:"Continuous BP, HR. Serial lactate. ABG. Hgb q2-4h. TEG/ROTEM if available."},next:"pelvic-unstable-source",summary:"Apply pelvic binder at greater trochanters immediately; TXA 1g IV if <3h from injury; activate MTP",safetyLevel:"critical"},{id:"pelvic-unstable-source",type:"question",module:2,title:"Identify Hemorrhage Source",body:`**FAST exam result determines next step:**

**Positive FAST** (free intraperitoneal fluid):
• Likely intra-abdominal hemorrhage source
• May have concurrent pelvic bleeding

**Negative FAST:**
• Hemorrhage likely retroperitoneal (pelvic source)
• 90% of pelvic hemorrhage is venous
• 10% arterial — requires angioembolization

[Pelvic Hemorrhage Source Calculator](#/calculator/pelvic-hemorrhage-source)`,citation:[2,6],calculatorLinks:[{id:"pelvic-hemorrhage-source",label:"Hemorrhage Source"}],options:[{label:"FAST Positive",description:"Free intraperitoneal fluid present",next:"pelvic-fast-positive",urgency:"critical"},{label:"FAST Negative",description:"No free fluid — pelvic source",next:"pelvic-fast-negative",urgency:"critical"}],summary:"FAST positive = likely intra-abdominal source; FAST negative = retroperitoneal pelvic hemorrhage (90% venous, 10% arterial)"},{id:"pelvic-fast-positive",type:"result",module:2,title:"FAST Positive — Emergent Laparotomy",body:`**Unstable patient with FAST positive → OR for laparotomy.**

**Intraoperatively:**
• Control intra-abdominal hemorrhage first
• Damage control surgery principles
• Consider preperitoneal pelvic packing if pelvic bleeding continues
• External fixation can be applied in OR

**Sequence if concurrent pelvic and abdominal hemorrhage:**
1. Laparotomy for abdominal hemorrhage control
2. Preperitoneal packing (extraperitoneal approach)
3. Pelvic external fixation
4. Angioembolization if arterial bleeding persists

**Do NOT delay laparotomy for angiography in FAST+ unstable patients.**`,recommendation:"Emergent laparotomy. Consider preperitoneal packing and external fixation intraoperatively. Angioembolization post-op if arterial bleeding persists.",confidence:"definitive",citation:[2,6],treatment:{firstLine:{drug:"Massive Transfusion Protocol",dose:"1:1:1 ratio pRBC:FFP:Platelets",route:"IV",frequency:"Continuous",duration:"Until hemorrhage controlled",notes:"Target: Hgb >7, Plt >50k, Fibrinogen >150, INR <1.5"},monitoring:"Intraoperative: TEG/ROTEM, serial ABG/lactate. Post-op: ICU, serial Hgb, consider repeat imaging."}},{id:"pelvic-fast-negative",type:"question",module:2,title:"FAST Negative — Pelvic Hemorrhage",body:`**Hemorrhage source is likely pelvic (retroperitoneal).**

**Management depends on injury pattern and available resources:**

**Venous bleeding (90% of cases):**
• Responds to pelvic binder + resuscitation
• Preperitoneal packing if refractory

**Arterial bleeding (10%):**
• Identified by contrast blush on CT (if obtained)
• Requires angioembolization

**Decision point: Does patient respond to binder + resuscitation?**`,citation:[2,6],options:[{label:"Responds to binder + MTP",description:"Hemodynamics improving",next:"pelvic-binder-response",urgency:"urgent"},{label:"Refractory to initial measures",description:"Ongoing shock despite binder/MTP",next:"pelvic-refractory",urgency:"critical"}]},{id:"pelvic-binder-response",type:"info",module:2,title:"Responding to Resuscitation",body:`**Continue current management:**
• Maintain pelvic binder
• Continue MTP until targets met
• Obtain CT pelvis with IV contrast when stable

**CT findings guide next steps:**
• No contrast blush → continue supportive care
• Contrast blush → angioembolization

**Resuscitation targets:**
• SBP >90 mmHg (permissive hypotension in trauma)
• Hgb >7-8 g/dL
• Platelets >50,000
• INR <1.5
• Fibrinogen >150-200 mg/dL
• Lactate trending down`,citation:[2,6],next:"pelvic-classification-decision"},{id:"pelvic-refractory",type:"question",module:2,title:"Refractory Hemorrhage",body:`**Options for refractory pelvic hemorrhage:**

**Preperitoneal Pelvic Packing (PPP):**
• Rapidly controls venous bleeding
• Can be performed bedside or in OR
• Effective within 20-30 minutes
• Packs placed in space of Retzius

**Angioembolization:**
• Targets arterial bleeding (contrast blush on CT)
• Requires angiography suite availability
• May take 1-2 hours to complete
• 80-100% success for arterial hemorrhage

**REBOA (Resuscitative Endovascular Balloon Occlusion of Aorta):**
• Zone 3 placement (infrarenal)
• Bridge to definitive hemorrhage control
• Target <30 min, max 60 min total occlusion (2025 AAOS update)
• Requires trained personnel

**Decision based on suspected source and resources:**`,citation:[2,6,7],options:[{label:"Preperitoneal packing",description:"Venous bleeding suspected, OR available",next:"pelvic-ppp",urgency:"critical"},{label:"Angioembolization",description:"Arterial blush on CT, IR available",next:"pelvic-angio",urgency:"critical"},{label:"REBOA",description:"Bridge while preparing definitive control",next:"pelvic-reboa",urgency:"critical"}]},{id:"pelvic-ppp",type:"result",module:2,title:"Preperitoneal Pelvic Packing",body:`**Procedure:**
• Midline or Pfannenstiel incision
• Stay extraperitoneal (do NOT enter peritoneum)
• Pack space of Retzius with laparotomy pads
• 3 packs per side, directed toward SI joints
• Apply external fixation if available
• Close fascia loosely, leave skin open

**Expected outcomes:**
• 80-90% hemostasis for venous bleeding
• Mean blood loss reduction: 50%
• Pack removal in 24-48 hours

**If bleeding continues after PPP:**
• Arterial source likely — proceed to angioembolization
• Re-pack if venous oozing persists`,recommendation:"Emergent preperitoneal packing. Consider external fixation. Proceed to angioembolization if arterial bleeding persists.",confidence:"definitive",citation:[2,6],treatment:{firstLine:{drug:"Massive Transfusion Protocol",dose:"1:1:1 ratio",route:"IV",frequency:"Continuous",duration:"Until hemostasis"},monitoring:"Serial Hgb, lactate, ABG. Remove packs in 24-48h. Consider repeat CT before pack removal."}},{id:"pelvic-angio",type:"result",module:2,title:"Angioembolization",body:`**Indications:**
• Contrast blush on CT angiography
• Ongoing hemorrhage despite binder + resuscitation
• Hemodynamically stable enough for transport

**Technique:**
• Selective internal iliac artery embolization
• Bilateral embolization if diffuse bleeding
• Coils or gelfoam depending on vessel size

**Success rate:** 80-100% for arterial hemorrhage

**Complications:**
• Gluteal necrosis (rare with selective embolization)
• Impotence (bilateral internal iliac)
• Re-bleeding (5-10%)

**Post-procedure:**
• ICU admission
• Maintain pelvic binder
• Serial Hgb monitoring
• Consider repeat angiography if ongoing hemorrhage`,recommendation:"Emergent angioembolization for arterial pelvic hemorrhage. Continue MTP during procedure.",confidence:"definitive",citation:[2,6,7],treatment:{firstLine:{drug:"Massive Transfusion Protocol",dose:"1:1:1 ratio",route:"IV",frequency:"During procedure",duration:"Until hemostasis"},monitoring:"Post-embolization: ICU, serial Hgb q4h x 24h, repeat CT if concern for re-bleeding."}},{id:"pelvic-reboa",type:"result",module:2,title:"REBOA Placement",body:`**Zone 3 REBOA for pelvic hemorrhage:**

**Placement:**
• Common femoral artery access (7-12 Fr sheath)
• Advance balloon to Zone 3 (infrarenal aorta, above bifurcation)
• Confirm position with portable X-ray
• Inflate balloon to occlude aorta

**Physiology:**
• Increases central perfusion pressure
• Reduces distal hemorrhage
• Buys time for definitive control

**Limitations:**
• Target inflation <30 min, max 60 min total (2025 AAOS update)
• Requires trained personnel
• Limb ischemia risk
• Does NOT stop hemorrhage — only temporizes

**Bridge to:**
• Preperitoneal packing
• Angioembolization
• OR for external fixation

Partial REBOA (pREBOA) allows longer inflation times with lower ischemic burden.`,recommendation:"Zone 3 REBOA as bridge to definitive hemorrhage control. Target <30 min, max 60 min total occlusion (per 2025 AAOS hemorrhage control update). Proceed urgently to PPP or angioembolization.",confidence:"recommended",citation:[6,7],treatment:{firstLine:{drug:"MTP + REBOA",dose:"Continue resuscitation",route:"IV",frequency:"Continuous",duration:"Bridge therapy",notes:"Target <30 min, max 60 min total occlusion (per 2025 AAOS hemorrhage control update). Consider partial REBOA for longer duration."},monitoring:"Bilateral lower extremity pulses. Lactate (expect rise with occlusion). Prepare definitive intervention."}},{id:"pelvic-transient",type:"info",module:2,title:"Transient Responder",body:`**Initial response then recurrent hypotension suggests ongoing hemorrhage.**

**Immediate actions:**
• Apply/tighten pelvic binder
• Activate MTP if not already done
• [TXA](#/drug/tranexamic-acid/trauma) if <3h from injury
• Obtain CT if brief stability window allows

**Close monitoring required:**
• May convert to stable or unstable category
• Serial reassessment q15-30 min
• Low threshold for intervention

**If deteriorates → treat as hemodynamically unstable.**`,citation:[2,6],treatment:{firstLine:{drug:"Tranexamic Acid",dose:"1 g IV load, then 1 g over 8h",route:"IV",frequency:"Load then infusion",duration:"If <3h from injury"},monitoring:"Continuous BP, HR. Serial lactate q1-2h. Repeat FAST if deteriorates. Low threshold for definitive intervention."},next:"pelvic-hemodynamics"},{id:"pelvic-stable-workup",type:"info",module:2,title:"Hemodynamically Stable — Complete Workup",body:`**Proceed with comprehensive imaging:**
• CT pelvis with IV contrast (arterial and delayed phases)
• CT abdomen if indicated
• CT cystogram if bladder injury suspected

**Assess for associated injuries:**
• Bladder injury: 5-10% of pelvic fractures
• Urethral injury: 5-25% in males
• Rectal injury: 1-5%
• Lumbosacral plexus injury: variable

**Classification guides management:**
• Young-Burgess classification (mechanism-based)
• Tile classification (stability-based)
• WSES grading (hemodynamics + injury pattern)`,citation:[1,2,5],next:"pelvic-classification-decision"},{id:"pelvic-classification-decision",type:"question",module:3,title:"Fracture Classification",body:`**Choose classification system:**

**Young-Burgess** — mechanism-based, predicts bleeding risk:
• LC (Lateral Compression)
• APC (Anterior-Posterior Compression)
• VS (Vertical Shear)
• CM (Combined Mechanism)

**Tile** — stability-based, guides surgical decision:
• Type A: Stable
• Type B: Rotationally unstable, vertically stable
• Type C: Rotationally and vertically unstable

[Young-Burgess Calculator](#/calculator/young-burgess)
[Tile Classification Calculator](#/calculator/tile-classification)`,citation:[1,3,5],calculatorLinks:[{id:"young-burgess",label:"Young-Burgess Classification"},{id:"tile-classification",label:"Tile Classification"}],options:[{label:"LC — Lateral Compression",description:"Transverse pubic rami fractures, internal rotation",next:"pelvic-lc"},{label:"APC — Open Book",description:"Pubic symphysis diastasis, external rotation",next:"pelvic-apc"},{label:"VS — Vertical Shear",description:"Vertical displacement, highest bleeding risk",next:"pelvic-vs",urgency:"urgent"},{label:"CM — Combined Mechanism",description:"Mixed pattern",next:"pelvic-cm",urgency:"urgent"}],summary:"Young-Burgess (mechanism-based) and Tile (stability-based) guide management; LC/APC/VS/CM each have distinct bleeding profiles"},{id:"pelvic-lc",type:"info",module:3,title:"Lateral Compression (LC) Injuries",body:`**Mechanism:** Side impact (T-bone MVC, fall onto side)

**LC-I:**
• Transverse pubic rami fractures
• Sacral compression (anterior) fracture
• Stable — often non-operative

**LC-II:**
• LC-I + posterior iliac wing fracture (crescent fracture)
• Rotationally unstable
• May require fixation

**LC-III:**
• LC-I or LC-II ipsilateral
• Contralateral APC (windswept pelvis)
• Highly unstable — operative

**Bleeding risk:** Lower than APC/VS (pelvic volume decreases)

**Caution with pelvic binder:** May worsen displacement in pure LC injuries. Use with caution or leave loose.`,citation:[1,3,5],next:"pelvic-classification-management",summary:"LC: side impact, lower bleeding risk; caution with binder (may worsen LC); LC-III windswept = highly unstable"},{id:"pelvic-apc",type:"info",module:3,title:"Anterior-Posterior Compression (APC) Injuries",body:`**Mechanism:** Frontal impact (head-on MVC, crush injury)

**APC-I:**
• Pubic symphysis diastasis <2.5 cm
• Anterior SI ligaments intact
• Stable — often non-operative

**APC-II:**
• Symphysis diastasis >2.5 cm
• Anterior SI ligaments torn, posterior intact
• "Open book" — rotationally unstable
• Requires fixation
• 2.5 cm is a traditional, approximate cut-off: a 2025 review found no exact value separates stable from unstable lesions [11]

**APC-III:**
• Complete SI disruption (anterior + posterior)
• Rotationally and vertically unstable
• High bleeding risk — operative emergency

**Bleeding risk:** HIGH — pelvic volume increases, venous plexus disrupted

**Pelvic binder:** HIGHLY EFFECTIVE — reduces pelvic volume, tamponades bleeding.`,citation:[1,3,5,11],next:"pelvic-classification-management",summary:"APC: frontal impact, open book; HIGH bleeding risk; pelvic binder HIGHLY effective; APC-III = complete SI disruption"},{id:"pelvic-vs",type:"info",module:3,title:"Vertical Shear (VS) Injuries",body:`**Mechanism:** Axial load (fall from height, motorcycle ejection)

**Characteristics:**
• Vertical displacement of hemipelvis
• Complete disruption of all pelvic ligaments
• Highest bleeding risk of all patterns
• Associated with L5 transverse process fractures

**Findings:**
• Leg length discrepancy (affected side shortened)
• Hemipelvis displaced cranially
• Often involves sacral fractures

**Management:**
• Always operative
• May require traction in addition to binder
• High incidence of associated injuries

**Pelvic binder:** Helps but may not fully reduce — consider longitudinal traction.`,citation:[1,3,5],next:"pelvic-classification-management",summary:"VS: axial load, highest bleeding risk, complete ligament disruption; always operative; may need traction plus binder",safetyLevel:"warning"},{id:"pelvic-cm",type:"info",module:3,title:"Combined Mechanism (CM) Injuries",body:`**Mixed patterns combining LC, APC, and/or VS elements.**

**Common combinations:**
• LC + VS (lateral impact with axial load)
• APC + VS (frontal with axial)
• Bilateral injuries with different patterns

**Characteristics:**
• Complex, unpredictable bleeding patterns
• Often require individualized surgical approach
• High associated injury rate

**Management principles:**
• Treat as unstable
• Early orthopedic consultation
• May require staged procedures
• Liberal use of preperitoneal packing if refractory`,citation:[1,3],next:"pelvic-classification-management"},{id:"pelvic-classification-management",type:"question",module:3,title:"Management Based on Classification",body:`**Tile Classification guides operative decision:**

**Type A (Stable):**
• LC-I, isolated rami fractures
• Weight-bearing as tolerated
• Rarely requires surgery

**Type B (Rotationally Unstable):**
• APC-II, LC-II
• External fixation or ORIF
• Internal rotation injuries may not need binder

**Type C (Completely Unstable):**
• APC-III, VS, LC-III
• Definitive ORIF required
• May need staged approach

**What is the injury stability?**`,citation:[1,3,5],options:[{label:"Stable (Tile A)",description:"No operative intervention needed",next:"pelvic-stable-management"},{label:"Rotationally unstable (Tile B)",description:"Consider fixation",next:"pelvic-tile-b"},{label:"Completely unstable (Tile C)",description:"Operative fixation required",next:"pelvic-tile-c",urgency:"urgent"}]},{id:"pelvic-stable-management",type:"result",module:3,title:"Stable Fracture Management",body:`**Tile A / Mechanically stable fractures:**

**Treatment:**
• Weight-bearing as tolerated with assistive device
• Pain control (multimodal analgesia)
• DVT prophylaxis
• Physical therapy

**Typical patterns:**
• Isolated pubic rami fractures
• Avulsion fractures
• Transverse sacral fractures without displacement

**Follow-up:**
• Orthopedic follow-up in 1-2 weeks
• Repeat imaging only if symptoms worsen
• Expected healing: 6-12 weeks

**Discharge criteria:**
• Ambulatory with assistive device
• Pain controlled with oral medications
• No urologic injury
• Reliable follow-up`,recommendation:"Conservative management with weight-bearing as tolerated. Multimodal analgesia. DVT prophylaxis. Orthopedic follow-up.",confidence:"definitive",citation:[1,3],treatment:{firstLine:{drug:"Multimodal Analgesia",dose:"Acetaminophen 1g + NSAID + PRN opioid",route:"PO",frequency:"Scheduled + PRN",duration:"Until pain controlled",notes:"NSAID if no renal injury. Opioid PRN for breakthrough."},monitoring:"Mobility assessment. DVT prophylaxis (LMWH or mechanical). Pain control adequacy."}},{id:"pelvic-tile-b",type:"result",module:3,title:"Rotationally Unstable (Tile B)",body:`**Rotationally unstable, vertically stable fractures:**

**Surgical options:**
• Symphyseal plating (APC-II with >2.5 cm diastasis)
• Percutaneous SI screw fixation
• External fixation (temporary or definitive)

**Indications for surgery:**
• Symphysis diastasis >2.5 cm
• Sacral fracture with displacement
• Associated acetabular fracture
• Open fracture

**Timing:**
• Damage control: external fixation acutely
• Definitive ORIF: when patient stabilized (typically 5-14 days)

**Non-operative candidates:**
• Minimally displaced (<2.5 cm)
• Non-ambulatory baseline
• High surgical risk`,recommendation:"Orthopedic consultation for surgical planning. External fixation if acute stabilization needed. Definitive ORIF when patient stable.",confidence:"recommended",citation:[1,3,5],treatment:{firstLine:{drug:"DVT Prophylaxis",dose:"Enoxaparin 40 mg SQ daily OR mechanical",route:"SQ",frequency:"Daily",duration:"Until ambulatory",notes:"Mechanical only if active bleeding. Start chemical when hemostasis achieved."},monitoring:"Serial imaging if non-operative. Neurovascular exam. Mobility progression."}},{id:"pelvic-tile-c",type:"result",module:3,title:"Completely Unstable (Tile C)",body:`**Rotationally AND vertically unstable — requires operative fixation.**

**Acute management:**
• Pelvic binder (maintain)
• Skeletal traction if vertical shear component
• External fixation as bridge

**Definitive surgical options:**
• Anterior symphyseal plating
• Posterior SI screw fixation
• Posterior tension band plating
• Spinopelvic fixation (for highly comminuted sacral fractures)

**Staged approach typical:**
1. Damage control: binder, traction, external fixation
2. Hemorrhage control: PPP, angioembolization
3. Definitive ORIF: when physiology normalized (typically day 5-14)

**Associated injuries common:**
• Lumbosacral plexus (motor/sensory deficits)
• Morel-Lavallée lesion (degloving)
• Open fractures`,recommendation:"Emergent orthopedic consultation. Damage control stabilization acutely. Definitive ORIF when patient stable.",confidence:"definitive",citation:[1,3,5],treatment:{firstLine:{drug:"Damage Control Resuscitation",dose:"MTP targets, DVT prophylaxis when stable",route:"IV",frequency:"Continuous",duration:"Until definitive fixation"},monitoring:"ICU admission. Serial exams for compartment syndrome. Neurovascular assessment. Wound care for degloving."}},{id:"pelvic-urogenital",type:"question",module:4,title:"Urogenital Injury Assessment",body:`**Evaluate for urethral and bladder injury before Foley placement.**

**Signs of urethral injury (evaluate BEFORE Foley):**
• Blood at urethral meatus
• High-riding prostate on DRE (males)
• Scrotal hematoma/ecchymosis
• Perineal hematoma (butterfly pattern)
• Inability to void
• Pelvic fracture pattern (symphysis diastasis, pubic rami)

[Urethral Injury Risk Calculator](#/calculator/urethral-injury-risk)

**Are signs of urethral injury present?**`,citation:[4,8],calculatorLinks:[{id:"urethral-injury-risk",label:"Urethral Injury Risk"}],options:[{label:"Yes — urethral injury suspected",description:"Blood at meatus, high-riding prostate, scrotal hematoma",next:"pelvic-urethral-injury",urgency:"urgent"},{label:"No signs of urethral injury",description:"Foley placement safe",next:"pelvic-foley-safe"}],summary:"Evaluate BEFORE Foley: blood at meatus, high-riding prostate, scrotal/perineal hematoma, inability to void",safetyLevel:"warning"},{id:"pelvic-foley-safe",type:"info",module:4,title:"Foley Placement Safe",body:`**No signs of urethral injury — proceed with Foley catheterization.**

**After Foley placement:**
• Note gross hematuria (bladder injury indicator)
• Monitor urine output
• If gross hematuria → CT cystogram

**Bladder injury evaluation:**
• Occurs in 5-10% of pelvic fractures
• Higher risk with pubic rami fractures, symphysis diastasis
• CT cystogram is gold standard`,citation:[4,8],next:"pelvic-bladder-eval"},{id:"pelvic-urethral-injury",type:"info",module:4,title:"Urethral Injury Suspected",body:`**DO NOT attempt blind Foley placement.**

**Retrograde Urethrogram (RUG) Indications:**
• Blood at urethral meatus
• High-riding prostate
• Scrotal/perineal hematoma
• Unable to void with full bladder

[RUG Procedure Guide](#/info/pelvic-rug-procedure)

**RUG Interpretation:**
• Normal → proceed with gentle Foley attempt
• Extravasation → suprapubic catheter
• Partial tear → may attempt gentle single Foley attempt by experienced provider
• Complete disruption → suprapubic catheter

**Male urethral anatomy:**
• Anterior (bulbar, penile) — below UG diaphragm
• Posterior (membranous, prostatic) — above UG diaphragm
• Pelvic fractures typically cause posterior urethral injuries`,citation:[4,8],next:"pelvic-rug-decision",summary:"Do NOT attempt blind Foley; RUG first if urethral signs present; complete disruption requires suprapubic catheter",safetyLevel:"critical"},{id:"pelvic-rug-decision",type:"question",module:4,title:"RUG Result",body:`**What does the retrograde urethrogram show?**

**Normal RUG findings:**
• Contrast fills entire urethra
• No extravasation
• Contrast enters bladder

**Abnormal findings:**
• Extravasation at bulbar urethra → anterior injury
• Extravasation at membranous urethra → posterior injury (pelvic fracture-related)
• Complete disruption — no contrast reaches bladder`,citation:[4,8],options:[{label:"Normal RUG",description:"No extravasation — Foley safe",next:"pelvic-rug-normal"},{label:"Partial urethral tear",description:"Extravasation with some contrast reaching bladder",next:"pelvic-partial-tear",urgency:"urgent"},{label:"Complete urethral disruption",description:"No contrast reaches bladder",next:"pelvic-complete-disruption",urgency:"urgent"}]},{id:"pelvic-rug-normal",type:"info",module:4,title:"Normal RUG — Proceed with Foley",body:`**RUG shows intact urethra.**

**Proceed with gentle Foley placement:**
• Single attempt only
• If resistance encountered → do not force
• Use appropriate size catheter (16-18 Fr typical)
• Consider coudé tip if prostatic enlargement

**After successful Foley:**
• Evaluate for bladder injury if gross hematuria
• CT cystogram if hematuria present`,citation:[4,8],next:"pelvic-bladder-eval"},{id:"pelvic-partial-tear",type:"result",module:4,title:"Partial Urethral Tear",body:`**Extravasation with some contrast reaching bladder = partial tear.**

**Options:**

**Option 1 — Single gentle Foley attempt:**
• By experienced provider only
• If passes easily → leave in place for 2-3 weeks
• If any resistance → abort and place suprapubic

**Option 2 — Suprapubic catheter:**
• Safer option
• Allows urethra to heal
• Requires imaging guidance or surgical placement

**Urology consultation required.**

**Long-term management:**
• Repeat imaging at 2-3 weeks
• May require delayed urethroplasty
• Stricture risk: 50-70%`,recommendation:"Urology consultation. Consider single gentle Foley attempt by experienced provider OR suprapubic catheter. Follow-up imaging.",confidence:"recommended",citation:[4,8],treatment:{firstLine:{drug:"Suprapubic Catheter",dose:"N/A — procedural",route:"Surgical/percutaneous",frequency:"Placement",duration:"2-3 weeks minimum",notes:"Preferred for complete tears. Consider for partial tears if Foley attempt fails."},monitoring:"Urology follow-up. Repeat imaging at 2-3 weeks. Monitor for stricture development."}},{id:"pelvic-complete-disruption",type:"result",module:4,title:"Complete Urethral Disruption",body:`**No contrast reaches bladder = complete urethral tear.**

**DO NOT attempt Foley — place suprapubic catheter.**

**Suprapubic catheter placement:**
• Ultrasound-guided percutaneous (if bladder distended)
• Open surgical placement (if bladder not visible)
• Place above pubic symphysis in midline

**Management:**
• Urology consultation (emergent)
• Suprapubic catheter decompresses bladder
• Definitive repair delayed 3-6 months
• Primary realignment controversial — higher incontinence/impotence rates

**Long-term outcomes:**
• Stricture rate: nearly 100% without surgery
• Impotence rate: 20-60%
• Incontinence rate: 5-20%`,recommendation:"Emergent suprapubic catheter. Do NOT attempt urethral catheterization. Urology consultation. Delayed urethroplasty in 3-6 months.",confidence:"definitive",citation:[4,8],treatment:{firstLine:{drug:"Suprapubic Catheter",dose:"N/A — procedural",route:"Percutaneous or open",frequency:"Placement",duration:"3-6 months until urethroplasty"},monitoring:"Urology follow-up. Suprapubic catheter care. Delayed urethroplasty planning."}},{id:"pelvic-bladder-eval",type:"question",module:4,title:"Bladder Injury Evaluation",body:`**Assess for bladder injury:**

**Risk factors:**
• Pubic rami fractures (bone fragments can lacerate bladder)
• Symphysis diastasis
• Gross hematuria on Foley placement

**CT Cystogram technique:**
• Retrograde fill bladder with 300-350 mL dilute contrast
• CT with filled bladder
• Post-void images

**Is gross hematuria present?**`,citation:[4,8],options:[{label:"Gross hematuria present",description:"CT cystogram indicated",next:"pelvic-cystogram"},{label:"Clear urine",description:"Bladder injury unlikely",next:"pelvic-no-bladder-injury"}]},{id:"pelvic-cystogram",type:"question",module:4,title:"CT Cystogram Results",body:`**CT cystogram findings:**

**Intraperitoneal bladder rupture:**
• Contrast in paracolic gutters, around bowel loops
• Usually at bladder dome (weakest point)
• **Requires surgical repair**

**Extraperitoneal bladder rupture:**
• Contrast in perivesical space (flame-shaped)
• Usually at bladder base/neck
• **Usually managed non-operatively**

**What does the cystogram show?**`,citation:[4,8],options:[{label:"Intraperitoneal rupture",description:"Contrast in peritoneal cavity",next:"pelvic-intraperitoneal-bladder",urgency:"urgent"},{label:"Extraperitoneal rupture",description:"Contrast in perivesical space only",next:"pelvic-extraperitoneal-bladder"},{label:"Normal cystogram",description:"No extravasation",next:"pelvic-no-bladder-injury"}]},{id:"pelvic-intraperitoneal-bladder",type:"result",module:4,title:"Intraperitoneal Bladder Rupture",body:`**Contrast in peritoneal cavity — requires surgical repair.**

**Mechanism:**
• Blunt trauma to distended bladder
• Rupture at dome (weakest point)
• Urine leaks into peritoneal cavity → chemical peritonitis

**Surgical repair:**
• Primary closure in 2-3 layers
• Can often be done laparoscopically
• Foley drainage for 7-14 days post-op

**Complications of delayed/missed diagnosis:**
• Peritonitis
• Sepsis
• Electrolyte abnormalities (urea reabsorption)

**If associated with pelvic fracture requiring ORIF:**
• Bladder repair at same operation
• Coordinate with orthopedic surgery`,recommendation:"Emergent surgical repair of intraperitoneal bladder rupture. Urology consultation. Foley drainage 7-14 days post-op.",confidence:"definitive",citation:[4,8],treatment:{firstLine:{drug:"Surgical Repair",dose:"N/A — procedural",route:"Laparotomy or laparoscopic",frequency:"Emergent",duration:"Single procedure"},monitoring:"Post-op Foley x 7-14 days. Cystogram before catheter removal. Monitor for infection."}},{id:"pelvic-extraperitoneal-bladder",type:"result",module:4,title:"Extraperitoneal Bladder Rupture",body:`**Contrast in perivesical space — usually managed non-operatively.**

**Non-operative management:**
• Foley catheter drainage for 10-14 days
• Antibiotics if concerned for infection
• Repeat cystogram before catheter removal

**Indications for surgical repair:**
• Bladder neck injury
• Bone fragments in bladder
• Concomitant vaginal or rectal injury
• Planned pelvic ORIF (repair at same time)
• Failure of non-operative management

**If going to OR for pelvic ORIF anyway:**
• Repair extraperitoneal bladder injury at same operation
• Reduces catheter time and complications`,recommendation:"Non-operative management with Foley drainage x 10-14 days. Surgical repair if bladder neck involved, bone fragments present, or at time of pelvic ORIF.",confidence:"definitive",citation:[4,8],treatment:{firstLine:{drug:"Foley Catheter Drainage",dose:"N/A — procedural",route:"Urethral",frequency:"Continuous drainage",duration:"10-14 days",notes:"Repeat cystogram before removal. Antibiotics if infection concern."},monitoring:"Cystogram at 10-14 days. Remove Foley if no leak. Monitor for UTI."}},{id:"pelvic-no-bladder-injury",type:"info",module:4,title:"No Bladder Injury",body:`**No evidence of bladder injury.**

**Continue standard pelvic fracture management:**
• Foley to gravity drainage
• Monitor urine output
• Pain control
• DVT prophylaxis

**Proceed to definitive fracture management planning.**`,citation:[4,8],next:"pelvic-definitive-summary"},{id:"pelvic-definitive-summary",type:"question",module:5,title:"Definitive Management Summary",body:`**Management pathway determined by:**
• Hemodynamic status (WSES Grade)
• Fracture stability (Tile classification)
• Associated injuries (bladder, urethra, rectum)

**Key decision points:**
• OR vs conservative
• Timing of definitive fixation
• Need for additional interventions

**What is the primary management pathway?**`,citation:[1,2,3],options:[{label:"Conservative (non-operative)",description:"Stable fracture, no associated injuries requiring OR",next:"pelvic-conservative-final"},{label:"Operative fixation needed",description:"Unstable fracture or associated injuries",next:"pelvic-operative-final"},{label:"Damage control completed",description:"Post-PPP/angio, planning staged ORIF",next:"pelvic-damage-control-final"}]},{id:"pelvic-conservative-final",type:"result",module:5,title:"Conservative Management",body:`**Stable pelvic fracture — non-operative treatment.**

**Inpatient management:**
• Weight-bearing as tolerated with assistive device
• Multimodal pain control
• DVT prophylaxis (LMWH preferred, mechanical if bleeding)
• Physical therapy evaluation
• Bowel regimen (opioids + immobility = constipation)

**Discharge criteria:**
• Ambulatory with assistive device
• Pain controlled with oral medications
• Stable hemoglobin
• No urologic complications
• Reliable follow-up

**Follow-up:**
• Orthopedics in 1-2 weeks
• Repeat X-ray at follow-up
• Expect healing in 6-12 weeks`,recommendation:"Weight-bearing as tolerated. Multimodal analgesia. DVT prophylaxis. Orthopedic follow-up in 1-2 weeks.",confidence:"definitive",citation:[1,3],treatment:{firstLine:{drug:"Enoxaparin",dose:"40 mg SQ daily",route:"SQ",frequency:"Daily",duration:"Until ambulatory or 4 weeks",notes:"Start when hemostasis achieved. Mechanical prophylaxis if active bleeding."},alternative:{drug:"Multimodal Analgesia",dose:"Acetaminophen 1g q6h + Ibuprofen 400-600mg q6h + PRN oxycodone",route:"PO",frequency:"Scheduled + PRN",duration:"Until pain controlled",notes:"Avoid NSAIDs if renal injury. Bowel regimen with opioids."},monitoring:"Daily hemoglobin x 2 days. Mobility assessment. Pain control adequacy. DVT prophylaxis compliance."}},{id:"pelvic-operative-final",type:"result",module:5,title:"Operative Management",body:`**Unstable pelvic fracture requiring surgical fixation.**

**Timing considerations:**
• Damage control (acute): External fixation, traction
• Definitive ORIF: When patient optimized (typically day 5-14)

**Surgical approaches:**
• Anterior: Pfannenstiel, ilioinguinal, Stoppa
• Posterior: Prone positioning, percutaneous SI screws
• Combined: For complex injuries

**Fixation options:**
• Symphyseal plating (APC injuries)
• SI screw fixation (posterior ring)
• Anterior external fixation (temporary)
• Posterior tension band plating (vertical shear)

**Post-operative care:**
• ICU admission for unstable patients
• DVT prophylaxis (start 24-48h post-op)
• Early mobilization when fixation allows
• PT/OT evaluation`,recommendation:"Orthopedic surgical fixation. Timing based on patient stability. Post-op DVT prophylaxis and early mobilization.",confidence:"definitive",citation:[1,3,5],treatment:{firstLine:{drug:"Enoxaparin",dose:"40 mg SQ daily",route:"SQ",frequency:"Daily",duration:"4 weeks minimum",notes:"Start 24-48h post-op when hemostasis confirmed."},monitoring:"Post-op X-ray. Serial hemoglobin. Wound checks. Neurovascular exam. Mobilization progression."}},{id:"pelvic-damage-control-final",type:"result",module:5,title:"Post-Damage Control — Staged ORIF",body:`**Damage control completed — planning staged definitive fixation.**

**Current interventions in place:**
• Pelvic binder or external fixation
• ± Preperitoneal packing (remove in 24-48h)
• ± Post-angioembolization

**Optimization goals before ORIF:**
• Lactate normalizing
• Temperature >36°C
• pH >7.2
• INR <1.5
• Platelets >50,000
• No active hemorrhage

**Typical ORIF timing: Day 5-14**

**If preperitoneal packs in place:**
• Remove in OR at 24-48 hours
• Can perform definitive fixation at pack removal if patient optimized
• Consider repeat angiography if ongoing hemorrhage after pack removal`,recommendation:"ICU optimization. Remove preperitoneal packs at 24-48h. Definitive ORIF when physiology normalized (typically day 5-14).",confidence:"definitive",citation:[2,6],treatment:{firstLine:{drug:"ICU Resuscitation",dose:"MTP targets, temperature, pH goals",route:"IV",frequency:"Continuous",duration:"Until optimized for ORIF"},monitoring:"Daily labs: lactate, ABG, CBC, coags. Temperature. Hemodynamic trends. Coordinate with orthopedics for ORIF timing."}}],c=a.length,d=["Initial Assessment","Hemodynamic Management","Classification","Urogenital Injury","Definitive Management"],e=[{num:1,text:"Tran TLN, et al. Western Trauma Association Critical Decisions in Trauma: Management of Pelvic Fracture with Hemodynamic Instability 2016 Updates. J Trauma Acute Care Surg. 2016;81(6):1171-1174."},{num:2,text:"Coccolini F, et al. Pelvic Trauma: WSES Classification and Guidelines. World J Emerg Surg. 2017;12:5."},{num:3,text:"Costantini TW, et al. EAST Guidelines: Pelvic Fracture Hemorrhage. J Trauma Acute Care Surg. 2016;80(2):384-392."},{num:4,text:"Morey AF, et al. AUA Urotrauma Guidelines. J Urol. 2021;205(1):30-35."},{num:5,text:"ACS TQIP Best Practices Guidelines: Pelvic Fracture Management. American College of Surgeons. 2020."},{num:6,text:"Farrell MS, et al. REBOA for Pelvic Fractures: A Systematic Review. J Trauma Acute Care Surg. 2020;88(5):712-720."},{num:7,text:"Tesoriero RB, et al. Angioembolization for Pelvic Fracture Hemorrhage: Outcomes and Predictors. J Trauma Acute Care Surg. 2017;82(5):835-842."},{num:8,text:"Kitrey ND, et al. EAU Guidelines on Urological Trauma. Eur Urol. 2020;78(5):725-734."},{num:9,text:"Farrell JJ, et al. IBCC Chapter: Pelvic Trauma. Internet Book of Critical Care. 2023."},{num:10,text:"American College of Surgeons. ATLS Student Course Manual. 10th ed. 2018."},{num:11,text:"Gänsslen A, Lindahl J, Krappinger D, Lindtner RA, Staresinic M. The myth of 2.5 cm symphyseal diastasis. Arch Orthop Trauma Surg. 2025;145(1):306. doi:10.1007/s00402-025-05904-x. PMID 40397156"}],f=["90% of pelvic hemorrhage is venous — responds to binder and resuscitation. Only 10% is arterial requiring angioembolization.","Pelvic binder placement: at level of greater trochanters, NOT iliac crests.","Do NOT rock the pelvis to assess stability — may dislodge clots. Perform gentle compression ONCE only.","FAST negative does NOT rule out pelvic hemorrhage — bleeding is retroperitoneal.","Blood at meatus, high-riding prostate, scrotal hematoma = do NOT attempt Foley until RUG performed.","Extraperitoneal bladder rupture usually heals with Foley drainage alone. Intraperitoneal requires surgical repair.","TXA benefit in trauma is time-dependent — give within 3 hours of injury or not at all."];export{c as PELVIC_FRACTURE_NODE_COUNT,a as PELVIC_FRACTURE_NODES,d as PELVIC_FRACTURE_MODULE_LABELS,b as PELVIC_FRACTURE_CRITICAL_ACTIONS,f as PELVIC_FRACTURE_CLINICAL_NOTES,e as PELVIC_FRACTURE_CITATIONS};
