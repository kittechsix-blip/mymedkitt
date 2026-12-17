import"./shared-wxh6z97e.js";var a=[{text:"Document neurovascular exam BEFORE reduction: pulses, sensation, motor, skin",nodeId:"mjd-vascular"},{text:"Knee dislocation = popliteal artery injury until proven otherwise (ABI + vascular surgery)",nodeId:"mjd-knee-vascular"},{text:"Hip reduction within 6 hours to minimize AVN risk",nodeId:"mjd-hip-posterior"},{text:"Reassess neurovascular status AFTER every reduction attempt",nodeId:"mjd-post-reduction"},{text:"Vascular surgery emergency consult for any pulse deficit or ABI <0.9",nodeId:"mjd-vascular-emergency"}],b=[{id:"mjd-start",type:"question",module:1,title:"Major Joint Dislocation — ED Evaluation",body:`[Steps Summary](#/info/mjd-steps)

**TIME-CRITICAL INJURIES:**
Hip, knee, and ankle dislocations are orthopedic emergencies with vascular compromise risk.

**Initial Assessment:**
1. ABCs and trauma survey
2. Neurovascular status BEFORE anything else
3. Open vs closed injury
4. Associated fractures

**Document before reduction:**
• Pulses (palpable, Doppler, ABI)
• Sensation (dermatomes)
• Motor function
• Skin integrity

**Which joint is dislocated?** [1][2]`,options:[{label:"Hip dislocation",description:"Posterior (most common) or anterior",next:"mjd-hip-assessment",urgency:"critical"},{label:"Knee dislocation",description:"Highest vascular risk",next:"mjd-knee-assessment",urgency:"critical"},{label:"Ankle dislocation",description:"Usually with fracture",next:"mjd-ankle-assessment",urgency:"urgent"}],citation:[1,2],calculatorLinks:[{id:"weight-dose",label:"Weight Calculator"}]},{id:"mjd-vascular",type:"question",module:2,title:"Vascular Assessment",body:`**Critical: Check pulses BEFORE and AFTER reduction**

**Assessment:**
• Palpate distal pulses (dorsalis pedis, posterior tibial)
• Compare to uninjured side
• Check capillary refill (<2 seconds)
• Note skin color and temperature

**If pulses absent or asymmetric:**
• Doppler assessment
• Calculate ABI (abnormal <0.9)

**Red Flags:**
\uD83D\uDD34 Absent pulse
\uD83D\uDD34 ABI <0.9
\uD83D\uDD34 Expanding hematoma
\uD83D\uDD34 Bruit
\uD83D\uDD34 Cool/pale limb

**Vascular status?** [2][3]`,options:[{label:"Pulses intact, normal exam",description:"Proceed with reduction",next:"mjd-reduction-prep"},{label:"Abnormal pulse or ABI <0.9",description:"Vascular emergency",next:"mjd-vascular-emergency",urgency:"critical"},{label:"Unable to assess (deformity)",description:"Reduce first, then reassess",next:"mjd-reduction-prep"}],citation:[2,3]},{id:"mjd-vascular-emergency",type:"info",module:2,title:"Vascular Emergency — Immediate Action",body:`**Absent or diminished pulse = emergency:**

**Immediate steps:**
1. Call vascular surgery STAT
2. Attempt reduction if not already done
3. Reassess pulse after reduction
4. If pulse returns — CTA, close monitoring
5. If pulse absent after reduction — OR immediately

**Do NOT delay:**
• Ischemia time >6 hours = high amputation risk
• "Golden window" for limb salvage

**Imaging:**
• CTA if stable and time permits
• Do not delay OR for imaging if clearly ischemic

**Prepare for:**
• Fasciotomy (reperfusion injury)
• Vascular repair or bypass
• Possible amputation if delayed [2][3]`,next:"mjd-reduction-prep",citation:[2,3],safetyLevel:"critical"},{id:"mjd-reduction-prep",type:"info",module:2,title:"Reduction Preparation",body:`**Before Reduction:**

**Consent:**
• Explain procedure and risks
• Document neurovascular exam

**Sedation Options:**
• Procedural sedation (propofol, ketamine, etomidate)
• Regional block + sedation
• Intra-articular lidocaine (hip)
• General anesthesia (OR)

**Equipment:**
• Monitoring (pulse ox, BP, ECG)
• Suction and airway equipment
• Adequate personnel (1-2 assistants)
• X-ray or fluoro available

**Post-reduction plan:**
• Immediate pulse check
• Post-reduction films
• Splint/immobilize
• Repeat neurovascular exam

**Proceed to joint-specific reduction.** [1]`,next:"mjd-start",citation:[1]},{id:"mjd-hip-assessment",type:"question",module:3,title:"Hip Dislocation — Assessment",body:`**Hip Dislocation Types:**

**Posterior (90%):**
• Hip flexed, adducted, internally rotated
• Leg appears shortened
• Associated with dashboard injury
• Sciatic nerve at risk

**Anterior (10%):**
• Hip extended, abducted, externally rotated
• Femoral head palpable in groin
• Femoral nerve/vessels at risk

**Associated injuries:**
• Acetabular fracture (assess on CT)
• Femoral head fracture
• Knee injury (dashboard mechanism)
• Sciatic nerve injury (10-20%)

**What type of dislocation?** [4][5]`,options:[{label:"Posterior dislocation",description:"Flexed, adducted, internally rotated",next:"mjd-hip-posterior"},{label:"Anterior dislocation",description:"Extended, abducted, externally rotated",next:"mjd-hip-anterior"},{label:"Uncertain — need imaging",description:"Get XR before reduction",next:"mjd-hip-imaging"}],citation:[4,5]},{id:"mjd-hip-imaging",type:"info",module:3,title:"Hip Imaging",body:`**Pre-reduction imaging:**

**X-ray (AP pelvis + lateral hip):**
• Confirm dislocation
• Identify associated fractures
• Assess acetabulum

**Signs of posterior dislocation:**
• Femoral head superior/posterior to acetabulum
• Lesser trochanter less visible (internal rotation)

**Signs of anterior dislocation:**
• Femoral head inferior/anterior
• Greater trochanter prominent

**After reduction:**
• CT scan to assess:
  - Acetabular fracture
  - Femoral head fracture
  - Loose bodies in joint
  - Reduction adequacy

**Do NOT delay reduction for CT if neurovascularly compromised.** [4]`,next:"mjd-hip-posterior",citation:[4]},{id:"mjd-hip-posterior",type:"info",module:3,title:"Posterior Hip Reduction",body:`**TIME CRITICAL:**
Reduce within 6 hours to minimize AVN risk.

**Allis Maneuver (most common):**
1. Patient supine on stretcher
2. Assistant stabilizes pelvis
3. Flex hip and knee to 90°
4. Apply steady axial traction along femur
5. Gently rotate internally then externally
6. Feel for "clunk" of reduction

**Stimson Technique (alternative):**
1. Patient prone, leg hanging off bed
2. Flex knee 90°
3. Apply downward pressure on calf
4. Assistant stabilizes pelvis

**Post-reduction:**
• Immediate pulse check
• AP pelvis X-ray
• CT scan (rule out fracture, loose bodies)
• Knee exam (concomitant injury common)

**AVN risk:** 10% overall, higher if delayed >6h [4][5]`,next:"mjd-post-reduction",citation:[4,5],safetyLevel:"warning"},{id:"mjd-hip-anterior",type:"info",module:3,title:"Anterior Hip Reduction",body:`**Anterior Hip Dislocation (rare ~10%):**

**Reduction Technique:**
1. Patient supine
2. Apply inline traction
3. Externally rotate and adduct
4. Direct pressure on femoral head (if palpable)
5. Internal rotation as head enters acetabulum

**Reverse Allis:**
1. Hip and knee flexed 90°
2. Axial traction
3. Internal rotation and adduction

**Complications:**
• Femoral artery/vein injury
• Femoral nerve injury
• AVN (lower risk than posterior)

**Post-reduction:**
• Neurovascular check (femoral nerve)
• AP pelvis X-ray
• CT scan
• Monitor for compartment syndrome [4][5]`,next:"mjd-post-reduction",citation:[4,5]},{id:"mjd-knee-assessment",type:"question",module:4,title:"Knee Dislocation — Assessment",body:`**HIGHEST VASCULAR RISK:**
Popliteal artery injury in 20-40% of knee dislocations.

**Types (based on tibia position):**
• Anterior (most common) — hyperextension
• Posterior — dashboard injury
• Medial/Lateral — varus/valgus force
• Rotatory — complex

**Warning: May spontaneously reduce:**
• High suspicion with multi-ligament injury
• Gross instability in multiple planes
• History consistent with dislocation

**Check immediately:**
• Popliteal pulse (compare to other side)
• ABI (abnormal if <0.9)
• Peroneal nerve (foot drop, sensation)

**Current vascular status?** [2][6]`,options:[{label:"Pulse absent or ABI <0.9",description:"Vascular emergency",next:"mjd-knee-vascular",urgency:"critical"},{label:"Pulse present, ABI >0.9",description:"Still needs monitoring",next:"mjd-knee-reduction"},{label:"Already reduced (spontaneously)",description:"Multi-ligament injury",next:"mjd-knee-reduced"}],citation:[2,6]},{id:"mjd-knee-vascular",type:"info",module:4,title:"Knee Dislocation — Vascular Emergency",body:`**Popliteal Artery at Risk:**
• Tethered at adductor hiatus and soleal arch
• Intimal tear, thrombosis, or transection
• Ischemia time critical — 6-8 hour window

**Immediate Actions:**
1. **Reduce NOW** — do not wait for OR
2. Reassess pulse after reduction
3. If pulse returns: CTA, close monitoring
4. If pulse absent: OR immediately

**CTA vs Immediate OR:**
• Hard signs (absent pulse, expanding hematoma): OR
• Soft signs (ABI 0.8-0.9): CTA then decide
• Normal exam after reduction: Serial ABI x 24-48h

**Vascular surgery STAT consultation**

**Do NOT delay definitive care for imaging if limb clearly ischemic.** [2][6]`,next:"mjd-knee-reduction",citation:[2,6],safetyLevel:"critical"},{id:"mjd-knee-reduction",type:"info",module:4,title:"Knee Dislocation Reduction",body:`**Reduction Technique:**

**Anterior Dislocation:**
1. Inline traction on tibia
2. Lift distal femur anteriorly
3. Push tibia posteriorly
4. Knee should reduce with slight flexion

**Posterior Dislocation:**
1. Inline traction
2. Lift tibia anteriorly
3. Push femur posteriorly
4. Reduce into extension

**Post-Reduction:**
• Immediate pulse check (CRITICAL)
• ABI measurement
• Posterior splint at 20° flexion
• Repeat neurovascular exam
• Post-reduction X-ray

**Even with normal pulses:**
• Intimal injury can thrombose delayed
• Serial ABI q4h x 24-48 hours
• Consider CTA for all knee dislocations [6][7]`,next:"mjd-post-reduction",citation:[6,7]},{id:"mjd-knee-reduced",type:"info",module:4,title:"Spontaneously Reduced Knee",body:`**High Suspicion — History + Instability:**

**Signs of reduced knee dislocation:**
• Gross multi-planar instability
• Effusion/hemarthrosis
• Ligamentous laxity (ACL, PCL, MCL, LCL)
• History consistent (hyperextension, dashboard)

**Still at vascular risk:**
• Intimal tears can be occult
• Delayed thrombosis possible

**Management:**
• Serial ABI q4h x 24-48h
• CTA recommended for all suspected knee dislocations
• MRI (outpatient) for ligament assessment
• Knee immobilizer
• Ortho consult

**Admit for observation** — vascular injury can present delayed. [6][7]`,next:"mjd-post-reduction",citation:[6,7]},{id:"mjd-ankle-assessment",type:"question",module:5,title:"Ankle Dislocation — Assessment",body:`**Ankle Dislocation:**
Usually associated with fracture (fracture-dislocation).

**Types:**
• Posterior (most common) — plantarflexion force
• Anterior — dorsiflexion force
• Lateral — inversion/eversion
• Superior (rare) — axial load

**Neurovascular concerns:**
• Skin tenting (risk of necrosis)
• Posterior tibial artery/nerve
• Dorsalis pedis
• Deep peroneal nerve

**Open injury?**
• Any break in skin near joint = open until proven otherwise
• Medial skin most at risk for compromise

**What is the status?** [1][8]`,options:[{label:"Closed with intact skin",description:"Reduce promptly",next:"mjd-ankle-reduction"},{label:"Skin tenting/blanching",description:"Reduce immediately",next:"mjd-ankle-urgent",urgency:"critical"},{label:"Open injury",description:"Antibiotics, tetanus, reduce, OR",next:"mjd-ankle-open",urgency:"critical"}],citation:[1,8]},{id:"mjd-ankle-urgent",type:"info",module:5,title:"Ankle — Skin at Risk",body:`**Skin Tenting = Emergency:**

**Risks if not reduced promptly:**
• Skin necrosis
• Open fracture (skin breaks down)
• Vascular compromise
• Compartment syndrome

**Immediate Reduction:**
• Do NOT wait for X-ray
• Do NOT wait for full sedation setup
• Procedural sedation if immediately available
• Otherwise: local hematoma block + reduce

**Technique:**
1. Grasp heel and forefoot
2. Apply inline traction
3. Reverse the deformity
4. For posterior: dorsiflex while pushing talus anteriorly

**After reduction:**
• Pulse check immediately
• Posterior splint
• Ice, elevation
• X-ray to confirm reduction [1][8]`,next:"mjd-ankle-reduction",citation:[1,8],safetyLevel:"critical"},{id:"mjd-ankle-reduction",type:"info",module:5,title:"Ankle Dislocation Reduction",body:`**Reduction Technique:**

**Posterior Dislocation (most common):**
1. Patient supine, knee flexed (relaxes gastrocnemius)
2. Grasp heel with one hand
3. Apply inline traction
4. Dorsiflex foot while pushing talus anteriorly
5. Reduce should be felt/heard

**Anterior Dislocation:**
1. Plantarflex the foot
2. Apply traction
3. Push talus posteriorly

**Lateral/Medial:**
1. Inline traction
2. Reverse the lateral force
3. May need direct pressure on talus

**Post-Reduction:**
• Immediate pulse check
• Posterior splint at 90°
• Elevate above heart
• Post-reduction X-ray
• CT if concern for articular injury [1][8]`,next:"mjd-post-reduction",citation:[1,8]},{id:"mjd-ankle-open",type:"info",module:5,title:"Open Ankle Dislocation",body:`**Open Fracture-Dislocation Protocol:**

**Immediate:**
1. Photograph wound (documentation)
2. Remove gross contamination
3. Sterile saline-moistened dressing
4. Reduce dislocation (reduces contamination risk)
5. Posterior splint

**Antibiotics — timing is the #1 driver of infection risk. Give ASAP, ideally within 1 hr of injury (never delay past 3 hr):**
• **All grades: Cefazolin 2g IV** (weight-based: 3g if ≥120 kg) — gram-positive coverage is the backbone (2023 AAOS / Surgical Infection Society)
• PCN allergy: Clindamycin 900mg IV
• Gustilo III (or heavily contaminated): add gram-negative coverage — **piperacillin-tazobactam 4.5g IV preferred over aminoglycosides** (aminoglycosides no longer routinely recommended — no proven infection benefit + nephrotoxicity/resistance risk)
• Farm/soil/fecal contamination: add high-dose penicillin (anti-clostridial)

**Duration:** cefazolin ≤24 hr after wound closure (extended-spectrum coverage does not improve outcomes).

**Tetanus:** Update if needed

**OR for:**
• Irrigation and debridement
• Definitive fixation
• Usually within 6-24 hours

**Do NOT delay reduction for OR availability.** [1][8][9]`,next:"mjd-post-reduction",citation:[1,8,9],safetyLevel:"critical"},{id:"mjd-post-reduction",type:"question",module:6,title:"Post-Reduction Assessment",body:`**Immediately After Reduction:**

**Checklist:**
☐ Pulse check (compare to pre-reduction)
☐ Sensation check (all dermatomes)
☐ Motor check (can move toes/ankle?)
☐ Skin integrity (no tenting)
☐ Splint applied
☐ Post-reduction X-ray obtained

**Document:**
• Pre-reduction neurovascular status
• Reduction technique used
• Sedation used
• Post-reduction neurovascular status
• X-ray findings

**What is the post-reduction status?** [1]`,options:[{label:"Reduced, neurovascularly intact",description:"Good reduction, normal exam",next:"mjd-disposition"},{label:"Reduced but vascular concern",description:"Pulse changed or ABI abnormal",next:"mjd-vascular-emergency",urgency:"critical"},{label:"Unable to reduce",description:"Need OR for closed reduction",next:"mjd-failed-reduction"},{label:"Reduced but unstable/re-dislocates",description:"Need operative stabilization",next:"mjd-failed-reduction"}],citation:[1]},{id:"mjd-failed-reduction",type:"result",module:6,title:"Failed Reduction — OR Required",body:`**Indications for OR:**
• Unable to achieve closed reduction
• Reduced but immediately re-dislocates
• Interposed soft tissue or bone
• Open injury
• Associated fracture needing fixation

**While awaiting OR:**
• Maintain best possible alignment
• Splint in position of stability
• Continuous neurovascular monitoring
• Keep NPO
• Analgesia (avoid NSAIDs if OR anticipated)

**Consult:**
• Ortho surgery (emergent)
• Vascular if any pulse concern

**Timing:**
• Vascular compromise: OR immediately
• Open: OR within 6 hours
• Closed/stable: OR within 24 hours`,recommendation:"Failed closed reduction. Splint, continuous neurovascular monitoring, NPO. Emergent ortho consult for OR.",citation:[1]},{id:"mjd-disposition",type:"question",module:6,title:"Disposition",body:`**All major joint dislocations require admission or close follow-up.**

**Admit for:**
• Vascular injury (CTA positive or monitoring needed)
• Open injury
• Associated fracture needing surgery
• Unable to maintain reduction
• Compartment syndrome concern
• Unreliable patient/no follow-up

**May discharge (rare) if:**
• Simple dislocation, successfully reduced
• Normal neurovascular exam before AND after
• Appropriate splinting
• Reliable patient
• Next-day ortho follow-up arranged

**What is the plan?**`,options:[{label:"Admit",description:"Vascular monitoring, OR, or observation",next:"mjd-admit"},{label:"Discharge with next-day follow-up",description:"Stable, reliable, simple injury",next:"mjd-discharge"}],citation:[1]},{id:"mjd-admit",type:"result",module:6,title:"Admit — Monitoring and/or Surgery",body:`**Admission Orders:**

**All patients:**
• Neurovascular checks q4h minimum
• Elevate extremity above heart
• Ice (20 min on, 40 off)
• Splint/immobilization
• DVT prophylaxis (mechanical if OR planned)

**Knee dislocation:**
• Serial ABI q4h x 24-48h
• CTA if any concern
• Vascular surgery involvement

**Hip dislocation:**
• CT scan for occult fracture
• AVN risk counseling
• Ortho to determine weight-bearing status

**Open injuries:**
• NPO for OR
• IV antibiotics continued
• Tetanus documentation

**Consults:** Ortho, ± Vascular surgery`,recommendation:"Admit for major joint dislocation. Neurovascular checks q4h. Ortho consult. Serial ABI for knee. DVT prophylaxis.",citation:[1,2]},{id:"mjd-discharge",type:"result",module:6,title:"Discharge — Strict Precautions",body:`**Discharge only if ALL criteria met:**
• Successful reduction confirmed on X-ray
• Normal neurovascular exam (documented)
• Stable in splint (no re-dislocation)
• Reliable patient
• Next-day ortho follow-up CONFIRMED

**Instructions:**
• Strict non-weight-bearing (crutches)
• Elevate above heart level
• Ice 20 min every 2-3 hours
• Keep splint dry and intact
• Pain control (acetaminophen, limited narcotics)

**Return IMMEDIATELY for:**
\uD83D\uDD34 Numbness or tingling
\uD83D\uDD34 Toes/fingers turn blue, white, or cold
\uD83D\uDD34 Increasing pain despite elevation and meds
\uD83D\uDD34 Splint feels too tight
\uD83D\uDD34 Unable to move toes/fingers

**Follow-up:** Ortho NEXT DAY (not optional)`,recommendation:"Discharge after successful reduction. NWB, elevate, ice. Written return precautions. MANDATORY next-day ortho.",citation:[1]}],c=["Initial Assessment","Vascular Check","Hip Dislocation","Knee Dislocation","Ankle Dislocation","Post-Reduction"],d=[{num:1,text:"Roberts JR, et al. Roberts and Hedges' Clinical Procedures in Emergency Medicine and Acute Care. 7th ed. Elsevier; 2019."},{num:2,text:"Mills WJ, et al. Vascular Injuries with Knee Dislocation: A Review. Am J Sports Med. 2018;46(14):3537-3545."},{num:3,text:"Stannard JP, et al. Vascular Injuries in Knee Dislocations: The Role of Physical Examination in Determining the Need for Arteriography. J Bone Joint Surg Am. 2004;86(5):910-915."},{num:4,text:"Cornwall R, Radomisli TE. Nerve Injury in Traumatic Dislocation of the Hip. Clin Orthop Relat Res. 2000;(377):84-91."},{num:5,text:"Clegg TE, et al. Time to reduction is correlated with the rate of avascular necrosis in hip dislocation. Injury. 2010;41(5):557-560."},{num:6,text:"Levy BA, et al. Controversies in the Treatment of Knee Dislocations and Multiligament Reconstruction. J Am Acad Orthop Surg. 2009;17(4):197-206."},{num:7,text:"Patterson BM, et al. Popliteal Artery Injury in Knee Dislocation: Risk Factors and Outcomes. J Vasc Surg. 2021;73(2):593-600."},{num:8,text:"Marsh JL, et al. Ankle Fractures and Dislocations. J Am Acad Orthop Surg. 2016;24(11):770-779."},{num:9,text:"AAOS/Surgical Infection Society. Prevention of Surgical Site Infection After Major Extremity Trauma / open fracture antibiotic prophylaxis. 2023. (Cefazolin monotherapy backbone; gram-negative coverage reserved for Gustilo III, pip-tazo preferred over aminoglycosides). See also EAST Open Fractures Prophylactic Antibiotic Use Update."}];export{b as MAJOR_JOINT_DISLOCATION_NODES,c as MAJOR_JOINT_DISLOCATION_MODULE_LABELS,a as MAJOR_JOINT_DISLOCATION_CRITICAL_ACTIONS,d as MAJOR_JOINT_DISLOCATION_CITATIONS};
