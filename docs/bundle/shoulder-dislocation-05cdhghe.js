import"./shared-948kd5gs.js";var b=[{text:"Document pre-reduction neurovascular exam (axillary nerve: regimental badge sensation)",nodeId:"shoulder-neurovascular"},{text:"FARES method - highest success (89-95%), lowest pain",nodeId:"shoulder-fares"},{text:"Intra-articular lidocaine 20 mL - fewer adverse events than PSA",nodeId:"shoulder-ial-technique"},{text:"Post-reduction radiographs to confirm reduction and assess for fractures",nodeId:"shoulder-post-reduction"},{text:"Repeat neurovascular exam post-reduction",nodeId:"shoulder-post-reduction"},{text:"First-time young patients (<30) - consider external rotation brace (reduced recurrence)",nodeId:"shoulder-er-brace"},{text:"Greater tuberosity fracture: single attempt only, immobilize in abduction sling",nodeId:"shoulder-gt-fracture"},{text:"Age >40 - high risk rotator cuff tear (70% at age >60)",nodeId:"shoulder-elderly"}],a=[{id:"shoulder-start",type:"info",module:1,title:"Shoulder Dislocation",body:`**Shoulder Reduction Summary** — assessment, reduction, and disposition pathway.

**Most common large joint dislocation** — comprising ~50% of all major joint dislocations seen in the ED.

**Anterior dislocation: 95-97%** of all shoulder dislocations
• Mechanism: abduction + external rotation + extension
• Arm held in slight abduction, externally rotated
• Loss of deltoid contour, prominent acromion

**Posterior dislocation: 2-4%** (easily missed)
• Mechanism: seizure, electrocution, direct anterior force
• Arm held in adduction, internally rotated
• Coracoid prominent, limited external rotation

**Inferior (luxatio erecta): <1%**
• Arm locked in full abduction overhead
• High association with neurovascular injury`,citation:[1,2],calculatorLinks:[{id:"isis-score",label:"ISIS Score"},{id:"shoulder-recurrence",label:"Recurrence Risk"},{id:"quebec-xray",label:"Quebec Decision Rule"}],next:"shoulder-neurovascular",summary:"Most common large joint dislocation — anterior 95-97%; posterior easily missed (seizure/electrocution); inferior is rare but high NV injury",skippable:!0},{id:"shoulder-neurovascular",type:"info",module:1,title:"Neurovascular Assessment",body:`**MANDATORY pre-reduction neurovascular exam:**

**Axillary nerve (most commonly injured — 5-35%):**
• Sensation: "regimental badge" area (lateral deltoid)
• Motor: deltoid contraction (difficult to test pre-reduction)
• Document ANY sensory deficit before reduction

**Musculocutaneous nerve:**
• Sensation: lateral forearm
• Motor: elbow flexion

**Vascular assessment:**
• Radial pulse — compare to unaffected side
• Capillary refill
• Axillary artery injury: expanding hematoma, absent pulse, bruit

**Document findings clearly** — neurovascular deficits are common and must be established as pre-existing vs iatrogenic.`,citation:[1,3],next:"shoulder-first-recurrent",summary:"MANDATORY pre-reduction exam — axillary nerve (regimental badge sensation), radial pulse, document ALL deficits",safetyLevel:"critical"},{id:"shoulder-first-recurrent",type:"question",module:1,title:"First-Time or Recurrent?",body:`**Determine dislocation history:**

**First-time dislocation:**
• Higher risk of associated injuries (Bankart, Hill-Sachs, GT fracture)
• Pre-reduction imaging more important
• Higher recurrence risk in young patients

**Recurrent dislocation:**
• Often requires less analgesia/sedation
• May self-reduce or reduce easily
• Known mechanism and anatomy
• May defer pre-reduction imaging

Is this a **first-time** or **recurrent** dislocation?`,citation:[1,4],options:[{label:"First-time dislocation",description:"No prior history of this shoulder dislocating",next:"shoulder-imaging-decision"},{label:"Recurrent dislocation",description:"Has dislocated before, known mechanism",next:"shoulder-recurrent-path"},{label:"Uncertain history",description:"Cannot confirm prior dislocations",next:"shoulder-imaging-decision"}],summary:"First-time needs pre-reduction imaging and has higher injury risk; recurrent may reduce easily with less analgesia"},{id:"shoulder-recurrent-path",type:"question",module:1,title:"Recurrent Dislocation Assessment",body:`**Recurrent dislocators often require:**
• Less or no sedation
• Simpler reduction techniques
• May self-reduce with coaching

**Consider pre-reduction imaging if:**
• Different mechanism than usual
• Higher energy mechanism
• More pain than prior episodes
• Concern for new fracture

**Red flags in recurrent dislocator:**
• New neurovascular deficit
• Unusual limb position
• Significantly more pain than prior

Does this recurrent dislocation have any concerning features?`,citation:[4,5],options:[{label:"Typical presentation",description:"Same as prior episodes, low-energy, no red flags",next:"shoulder-analgesia-choice"},{label:"Atypical or concerning features",description:"Different mechanism, more pain, new deficits",next:"shoulder-imaging-decision"}],summary:"Red flags in recurrent dislocators: new neurovascular deficit, unusual position, significantly more pain than usual"},{id:"shoulder-imaging-decision",type:"question",module:2,title:"Pre-Reduction Imaging",body:`**Pre-reduction radiographs add ~30 minutes to treatment** [5]

**Quebec Decision Rule suggests imaging when:**
• Age >40 years
• First episode
• High-energy mechanism (fall >1 flight, MVA, assault)

**May defer pre-reduction imaging if:**
• Age 18-40 years (fracture risk <1%)
• Recurrent dislocator with typical mechanism
• Clinical certainty by experienced provider
• Low-energy mechanism

**Note:** 37.5% of fractures visible only post-reduction [5]

What is the patient's age and mechanism?`,citation:[5,6],calculatorLinks:[{id:"quebec-xray",label:"Quebec Decision Rule"}],options:[{label:"Age <40, low energy",description:"Low fracture risk, may defer imaging",next:"shoulder-analgesia-choice"},{label:"Age >40 or high energy",description:"Higher fracture risk, image first",next:"shoulder-xray-findings"},{label:"First episode, any age",description:"Consider imaging for baseline",next:"shoulder-xray-findings"},{label:"Clinical certainty, defer imaging",description:"Experienced provider, typical presentation",next:"shoulder-analgesia-choice"}],summary:"Pre-reduction XR adds ~30min — defer if age 18-40 low-energy recurrent; 37.5% of fractures only visible post-reduction"},{id:"shoulder-xray-findings",type:"question",module:2,title:"Radiograph Findings",body:`**Standard views:** AP, scapular Y (or axillary)

**Confirm dislocation direction:**
• Anterior: humeral head inferior to coracoid
• Posterior: "lightbulb sign" (internal rotation), loss of half-moon overlap

**Associated fractures:**
• **Greater tuberosity (15-25%)** — usually reduces with humeral head
• **Hill-Sachs (40-90%)** — posterolateral humeral head compression
• **Bankart (bony)** — anteroinferior glenoid avulsion
• **Humeral neck fracture** — change reduction strategy

Are there associated fractures?`,citation:[1,7],images:[{src:"images/shoulder-dislocation/shoulder-anterior-dislocation.png",alt:"Anterior shoulder dislocation X-ray — AP view showing subcoracoid displacement",caption:"Anterior dislocation (95% of cases): humeral head displaced anterior/inferior to glenoid, subcoracoid position — AP and scapular Y views confirm (Wikimedia Commons, CC BY-SA 4.0)"}],options:[{label:"No fracture",description:"Isolated dislocation",next:"shoulder-analgesia-choice"},{label:"Greater tuberosity fracture",description:"15-25% of anterior dislocations",next:"shoulder-gt-fracture"},{label:"Humeral neck/surgical neck fracture",description:"Fracture-dislocation, modify approach",next:"shoulder-fracture-dislocation"},{label:"Glenoid fracture (bony Bankart)",description:"May affect stability",next:"shoulder-analgesia-choice"}],summary:"Confirm direction on AP/scapular Y; assess for GT fracture (15-25%), Hill-Sachs, bony Bankart, or neck fracture"},{id:"shoulder-gt-fracture",type:"info",module:2,title:"Greater Tuberosity Fracture",body:`**Greater tuberosity fractures (15-25% of anterior dislocations):**

**ED reduction criteria:** [7]
• Age <50 years
• Good bone quality
• No concern for neck fracture
• Experienced provider
• **Single attempt only**

**Consider OR reduction if:**
• Age >50 with osteoporosis
• Concern for pathologic fracture
• Multi-part fracture
• Failed ED attempt

**Post-reduction management:**
• GT typically reduces anatomically with humeral head
• Immobilize in abduction pillow sling for 6 weeks
• Weekly radiographs x3 weeks to monitor displacement
• Ortho referral — surgery if >5mm displacement`,citation:[7],next:"shoulder-analgesia-choice",summary:"GT usually reduces with humeral head — single attempt only; abduction pillow sling 6wk; surgery if >5mm displacement"},{id:"shoulder-fracture-dislocation",type:"info",module:2,title:"Fracture-Dislocation",body:`**Humeral neck fracture-dislocation requires modified approach:**

**High risk for:**
• Neurovascular injury (5-34% have nerve injury)
• Iatrogenic fracture displacement
• Need for surgical intervention

**ED approach:**
• **Single gentle reduction attempt** under procedural sedation
• Use traction-based technique (NOT leverage)
• Avoid rotation-based maneuvers
• Low threshold for OR reduction

**Call orthopedics early:**
• Multi-part fractures
• Surgical neck involvement
• Vascular compromise
• Failed single attempt

**If successful:** Coaptation splint, strict non-weight bearing, ortho follow-up within 48 hours.`,citation:[1,7],next:"shoulder-analgesia-choice",summary:"Single gentle traction-based attempt only — avoid rotation; call ortho early for multi-part or surgical neck involvement",safetyLevel:"warning"},{id:"shoulder-analgesia-choice",type:"question",module:3,title:"Analgesia Strategy",body:`**Two main approaches with similar success rates:**

**Intra-articular lidocaine (IAL):**
• 20 mL of 1% lidocaine into glenohumeral joint
• Fewer adverse events than PSA
• Shorter ED length of stay
• Patient satisfaction slightly lower
• Ideal for: hemodynamically unstable, difficult airway, solo coverage

**Procedural sedation and analgesia (PSA):**
• Propofol, ketamine, or etomidate
• Higher patient satisfaction
• More adverse events (hypotension, apnea)
• Requires monitoring, recovery time

**Meta-analysis [8]:** IAL similar effectiveness with fewer adverse events

Select analgesia approach:`,citation:[8,9],options:[{label:"Intra-articular lidocaine",description:"IAL — fewer adverse events, shorter stay",next:"shoulder-ial-technique"},{label:"Procedural sedation",description:"PSA — higher satisfaction, more monitoring",next:"shoulder-psa"},{label:"No sedation/analgesia",description:"Cooperative patient, biomechanical technique",next:"shoulder-technique-select"}],summary:"IAL (20mL 1% lidocaine) has fewer adverse events and shorter stay; PSA has higher satisfaction; both similarly effective"},{id:"shoulder-ial-technique",type:"info",module:3,title:"Intra-Articular Lidocaine",body:`**IAL Injection Technique:**

**Position:** Patient seated or supine, arm supported

**Approach (posterior):**
1. Identify landmarks: acromion, coracoid, humeral head
2. Entry point: 2 cm inferior and 2 cm medial to posterolateral acromion
3. Direct needle anteriorly toward coracoid
4. Advance until joint space entered (loss of resistance)

**Injection:**
• **20 mL of 1% lidocaine** (some use 10 mL if confident)
• May aspirate hemarthrosis first
• Wait 10-15 minutes for full effect

**Alternative (lateral approach):**
• 2 cm below lateral acromion
• Direct medially toward glenoid

**Onset:** 10-15 minutes | **Duration:** 60-90 minutes`,citation:[8],next:"shoulder-technique-select",summary:"Posterior approach 2cm inferior/medial to acromion — inject 20mL 1% lidocaine; wait 10-15 min for effect; 60-90min duration"},{id:"shoulder-psa",type:"info",module:3,title:"Procedural Sedation",body:`**Procedural Sedation Options:**

**[Propofol](#/drug/propofol/sedation):**
• 0.5-1 mg/kg IV, titrate to effect
• Rapid onset, short duration
• Risk: hypotension, apnea

**[Ketamine](#/drug/ketamine/sedation):**
• 1-2 mg/kg IV
• Maintains airway reflexes
• Ideal for younger patients

**[Etomidate](#/drug/etomidate/sedation):**
• 0.1-0.2 mg/kg IV
• Hemodynamically stable
• Brief myoclonus

**Ketofol (ketamine + propofol):**
• 0.5 mg/kg each
• Synergistic, fewer adverse effects

**Required monitoring:**
• Continuous pulse oximetry
• Capnography (recommended)
• BP monitoring
• Suction, BVM, rescue airway ready`,citation:[9],next:"shoulder-technique-select",summary:"Propofol 0.5-1mg/kg, ketamine 1-2mg/kg, or etomidate 0.1-0.2mg/kg — requires monitoring, BVM, and rescue airway ready"},{id:"shoulder-technique-select",type:"question",module:4,title:"Reduction Technique Selection",body:`**First-line techniques (evidence-based ranking):**

| Technique | Success | Pain | Sedation |
|-----------|---------|------|----------|
| **FARES** | 89-95% | Low (VAS 1.6) | Often not needed |
| **Scapular manipulation** | 79-97% | Low-moderate | Often not needed |
| **External rotation** | 78-90% | Low | 61-81% not needed |
| **Cunningham** | 35-77% | Minimal | Not needed |

**Second-line:**
• Stimson (prone): 28-97%, no assistant needed
• Traction-countertrtext: ~80%, backup method

**Avoid:** Kocher technique, Hippocratic (foot in axilla) — high complication rates

Select your reduction technique:`,citation:[2,10,11],options:[{label:"FARES Method",description:"Best evidence — highest success, lowest pain",next:"shoulder-fares"},{label:"Scapular Manipulation",description:"Fast, simple, high success",next:"shoulder-scapular"},{label:"External Rotation",description:"Low-tech, cooperative patient",next:"shoulder-external-rotation"},{label:"Cunningham Technique",description:"No force, muscle relaxation",next:"shoulder-cunningham"},{label:"Stimson (Prone)",description:"No assistant needed",next:"shoulder-stimson"},{label:"Traction-Countertraction",description:"Backup method, high success",next:"shoulder-traction"}],summary:"FARES has best evidence (89-95%, lowest pain); avoid Kocher (forceful leverage) and Hippocratic (foot in axilla)"},{id:"shoulder-fares",type:"info",module:4,title:"FARES Method",body:`**FARES (Fast, Reliable, and Safe)** — Success: 89-95%, VAS pain 1.6

**Position:** Patient supine, arm at side

**Steps:**
1. **Grasp wrist** with both hands
2. Apply **gentle longitudinal traction** (along axis of arm)
3. Begin **vertical oscillations** (±5 cm up/down) at 2-3 cycles/second
4. **Slowly abduct** arm while maintaining traction and oscillations
5. At ~90° abduction, add **external rotation**
6. Continue oscillations until reduction achieved (~120° abduction)

**Key points:**
• Oscillations relax muscles, reduce pain
• No sudden movements or force
• Can be performed by junior residents
• Average time: 2-3 minutes

**Signs of reduction:** Palpable clunk, restored contour, patient relief`,citation:[10],next:"shoulder-post-reduction",summary:"FARES: gentle traction + vertical oscillations while slowly abducting — oscillations relax muscles; avg 2-3 min"},{id:"shoulder-scapular",type:"info",module:4,title:"Scapular Manipulation",body:`**Scapular Manipulation** — Success: 79-97%, 65% reduced in <1 minute

**Position:** Patient prone (original) or seated

**Prone technique:**
1. Patient prone on stretcher, affected arm hanging off edge
2. Apply **5-10 lbs downward traction** on arm
3. Push **inferior tip of scapula medially** (toward spine)
4. Simultaneously push **superior scapula laterally**
5. This rotates glenoid to meet humeral head

**Seated/upright variation:**
1. Assistant applies forward traction on arm (10-15°)
2. Operator pushes inferior scapular tip medially
3. Superior scapula pushed laterally

**Advantages:**
• Very fast when successful
• 81% report no/mild pain
• Works well in recurrent dislocators (100% success in one study)`,citation:[11],next:"shoulder-post-reduction",summary:"Push inferior scapula medially + superior laterally — rotates glenoid to meet humeral head; 65% reduced in <1 min"},{id:"shoulder-external-rotation",type:"info",module:4,title:"External Rotation Method",body:`**External Rotation** — Success: 78-90%

**Position:** Patient supine or seated, arm at side

**Steps:**
1. **Flex elbow to 90°**, arm adducted at side
2. Slowly **externally rotate** forearm (moving hand away from body)
3. Rotate at ~1° per second — SLOW is key
4. Continue to maximum external rotation (~90°)
5. If not reduced, **abduct arm** while maintaining external rotation
6. Then **internally rotate** to complete reduction

**Key points:**
• Stop if patient reports significant pain
• Requires patient cooperation
• 61-81% success without any sedation (ERWOSA study)
• Average time: <2 minutes

**Contraindications:**
• Uncooperative patient
• Surgical neck fracture`,citation:[2],next:"shoulder-post-reduction",summary:"Slowly externally rotate at 1deg/sec to 90deg — 61-81% success without sedation; contraindicated with surgical neck fracture"},{id:"shoulder-cunningham",type:"info",module:4,title:"Cunningham Technique",body:`**Cunningham Technique** — Success: 35-77% (highly variable)

**Position:** Patient seated, examiner at same level

**Steps:**
1. Patient sits upright, **relaxes shoulders back**
2. **Flex elbow to 90°**, support wrist on your forearm
3. Patient **shrugs shoulders** then relaxes them down
4. **Massage biceps** — firm strokes from mid-arm to elbow
5. **Massage trapezius** and deltoid similarly
6. Patient focuses on **relaxing** — humeral head self-reduces

**Key points:**
• Works via muscle relaxation, NOT force
• Requires calm, cooperative patient
• May take several minutes
• Best for: recurrent dislocators, pre-hospital

**If not working after 5-10 minutes:** Switch to another technique`,citation:[12],next:"shoulder-post-reduction",summary:"Massage biceps/trapezius/deltoid to relax muscles — no force; works via relaxation; best for cooperative recurrent dislocators"},{id:"shoulder-stimson",type:"info",module:4,title:"Stimson Technique (Prone)",body:`**Stimson Technique** — Success: 28-97% (variable)

**Position:** Patient prone on stretcher, arm hanging off edge

**Steps:**
1. Patient prone with affected arm **hanging freely**
2. Apply **5-10 lbs weight** to wrist (or gentle manual traction)
3. Wait 15-30 minutes for muscle fatigue and relaxation
4. May gently **externally rotate** arm if needed
5. Reduction occurs as muscles relax

**Advantages:**
• No assistant required
• Minimal manipulation

**Disadvantages:**
• Time-intensive (15-30 min)
• Monitoring in prone position
• Lower success without sedation (28% in one RCT)
• Risk of patient sliding off stretcher

**Alternative: Milch technique** — 82.8% success (supine, external rotation + abduction)`,citation:[13],next:"shoulder-post-reduction",summary:"Prone with arm hanging + 5-10lb weight — wait 15-30 min for muscle fatigue; no assistant needed but time-intensive"},{id:"shoulder-traction",type:"info",module:4,title:"Traction-Countertraction",body:`**Traction-Countertraction** — Success: ~80%

**Position:** Patient supine

**Steps:**
1. Wrap **sheet around patient's chest** (under axilla on affected side)
2. Assistant provides **countertraction** via sheet
3. Operator applies **inline traction** on arm (slight abduction)
4. Gradually **externally rotate** while maintaining traction
5. May add gentle **lateral traction** on proximal humerus

**Key points:**
• Usually requires procedural sedation
• Sheet padding prevents axillary injury
• Avoid excessive force
• Good backup method when others fail

**AVOID:**
• Hippocratic technique (foot in axilla) — neurovascular injury risk
• Kocher technique (forceful leverage) — fracture risk`,citation:[1,2],next:"shoulder-post-reduction",summary:"Sheet countertraction + inline arm traction with gradual external rotation — good backup; avoid Hippocratic technique"},{id:"shoulder-post-reduction",type:"info",module:5,title:"Post-Reduction Assessment",body:`**Immediate post-reduction steps:**

**1. Clinical confirmation:**
• Palpate deltoid contour — should be restored
• Assess range of motion — improved
• Patient reports relief

**2. Neurovascular re-examination:**
• Axillary nerve: regimental badge sensation
• Distal pulses: radial artery
• Compare to pre-reduction exam
• **Document any changes**

**3. Post-reduction radiographs:**
• Confirm anatomic reduction
• Assess for iatrogenic fracture
• Identify Hill-Sachs/Bankart lesions

**4. Immobilization:**
• Sling and swathe initially
• Decision on internal vs external rotation positioning`,citation:[1,4],calculatorLinks:[{id:"isis-score",label:"ISIS Score"},{id:"shoulder-recurrence",label:"Recurrence Risk"}],next:"shoulder-immobilization",summary:"Confirm contour restored, repeat neurovascular exam documenting changes, post-reduction XR, then immobilize"},{id:"shoulder-immobilization",type:"question",module:5,title:"Immobilization Strategy",body:`**Internal vs External Rotation Debate:**

**Traditional (internal rotation — sling):**
• Standard sling with arm at side
• More comfortable for patient
• Easier compliance

**External rotation brace:**
• Some RCTs show reduced recurrence (RR 0.56)
• Best evidence in patients ≤30 years
• Anatomical rationale: better Bankart coaptation on MRI
• Other studies show no difference

**2016 meta-analysis:** No overall significant difference [14]

**Duration:** 3-6 weeks regardless of position

Patient age and risk factors?`,citation:[14],options:[{label:"Age <30, first dislocation",description:"Consider external rotation brace",next:"shoulder-er-brace"},{label:"Age >30 or recurrent",description:"Standard sling adequate",next:"shoulder-sling"},{label:"Patient preference",description:"Discuss options with patient",next:"shoulder-sling"}],summary:"External rotation brace may reduce recurrence (RR 0.56) in patients <=30yr; 2016 meta-analysis shows no overall difference"},{id:"shoulder-er-brace",type:"info",module:5,title:"External Rotation Immobilization",body:`**External rotation brace for high-risk patients:**

**Best candidates:**
• Age 20-30 years
• First-time dislocation
• Bankart lesion on imaging
• Greater tuberosity fracture
• Motivated, compliant patient

**Evidence:**
• 46% relative risk reduction in recurrence (age ≤30)
• Better Bankart lesion coaptation on MRI
• May reduce surgical need

**Prescription:**
• External rotation brace at 10-15° ER
• Wear 24/7 except for bathing
• Duration: 3-4 weeks
• Follow with physical therapy

**Patient counseling:**
• More cumbersome than sling
• Evidence not conclusive
• Shared decision-making`,citation:[14],next:"shoulder-disposition",summary:"ER brace at 10-15deg for 3-4wk in age 20-30 first-time with Bankart lesion — more cumbersome, evidence not conclusive"},{id:"shoulder-sling",type:"info",module:5,title:"Standard Sling Immobilization",body:`**Standard sling immobilization:**

**Application:**
• Arm at side, elbow flexed 90°
• Sling supports forearm and wrist
• Swathe optional for first few days

**Duration:**
• **Age <40:** 3 weeks (balance stability vs stiffness)
• **Age >40:** 1-2 weeks (prioritize early ROM to prevent stiffness)

**Patient instructions:**
• Remove sling 3x daily for elbow/wrist ROM
• Pendulum exercises after 1 week
• Ice for pain and swelling
• No lifting, pushing, pulling with affected arm

**When to remove:**
• Pain controlled
• Starting physical therapy
• Per orthopedic guidance`,citation:[1,4],next:"shoulder-disposition",summary:"Standard sling at 90deg elbow; age <40: 3wk; age >40: 1-2wk to prevent stiffness; pendulum exercises after 1 week"},{id:"shoulder-disposition",type:"question",module:6,title:"Disposition Planning",body:`**Factors determining disposition:**

**Urgent orthopedic consult (consider admission):**
• Failed reduction
• Neurovascular compromise
• Open dislocation
• Fracture-dislocation requiring surgery
• Bilateral dislocations

**Outpatient orthopedic follow-up:**
• Successful reduction
• All first-time dislocations
• Recurrent dislocations (surgical evaluation)
• Associated fractures

**Follow-up timing:**
• First-time, age <30: within 1 week (high recurrence risk)
• First-time, age >40: within 1-2 weeks (rotator cuff evaluation)
• Recurrent: 1-2 weeks (surgical discussion)

What is the clinical situation?`,citation:[1,4,15],calculatorLinks:[{id:"shoulder-recurrence",label:"Recurrence Risk"}],options:[{label:"Successful reduction, stable",description:"Discharge with follow-up",next:"shoulder-discharge"},{label:"Failed reduction",description:"Ortho consult, likely OR",next:"shoulder-failed"},{label:"Neurovascular compromise",description:"Urgent ortho consult",next:"shoulder-nv-compromise"},{label:"Young athlete",description:"Special considerations",next:"shoulder-athlete"},{label:"Elderly patient (>40)",description:"Rotator cuff concerns",next:"shoulder-elderly"}],summary:"Failed reduction, NV compromise, or open dislocation need urgent ortho; all first-time need ortho follow-up within 1-2wk"},{id:"shoulder-discharge",type:"info",module:6,title:"Discharge Instructions",body:`**Discharge checklist:**

**Medications:**
• NSAIDs: [Ibuprofen](#/drug/ibuprofen/pain) 600-800mg TID with food
• Consider short course opioid for severe pain
• Muscle relaxant optional: [Cyclobenzaprine](#/drug/cyclobenzaprine/musculoskeletal pain) 10mg TID

**Activity restrictions:**
• Sling immobilization as prescribed
• No lifting >5 lbs with affected arm
• No overhead activities
• No driving until out of sling

**Return precautions:**
• Numbness/tingling that worsens
• New weakness
• Severe pain not controlled with medications
• Signs of re-dislocation

**Follow-up:**
• Orthopedics within 1-2 weeks
• Physical therapy referral
• First-time young patients: discuss surgical options`,citation:[1],next:"shoulder-recurrence-counseling",summary:"NSAIDs + optional muscle relaxant, sling, no lifting >5lbs, ortho within 1-2wk, PT referral"},{id:"shoulder-recurrence-counseling",type:"info",module:6,title:"Recurrence Counseling",body:`**Age-based recurrence risk (5-year rates):**

| Age at First Dislocation | Recurrence Risk |
|--------------------------|------------------|
| **15-20 years** | 86.6% |
| **21-25 years** | 73.8% |
| **26-30 years** | 48.8% |
| **31-35 years** | 30.7% |
| **>40 years** | 10-15% |

**Additional risk factors:**
• Male sex (OR 1.92)
• Contact/collision sports
• Hyperlaxity
• Manual occupation

**Surgical consideration:**
• Age <25: Surgery reduces re-dislocation significantly (RR 0.14-0.15)
• ISIS score ≥4: Augmented repair (Latarjet) may be needed
• Discuss early surgical referral with high-risk patients`,citation:[4,15],calculatorLinks:[{id:"shoulder-recurrence",label:"Recurrence Risk"},{id:"isis-score",label:"ISIS Score"}],next:void 0,summary:"Age 15-20: 87% recurrence at 5yr; age >40: 10-15%; age <25 benefits most from early surgical referral"},{id:"shoulder-failed",type:"info",module:6,title:"Failed Reduction",body:`**Failed closed reduction — call orthopedics:**

**Reasons for failure:**
• Soft tissue interposition (capsule, labrum, biceps tendon)
• Associated fracture blocking reduction
• Locked dislocation (chronic)
• Inadequate muscle relaxation

**Next steps:**
• Deeper sedation/general anesthesia
• OR reduction with fluoroscopy
• Arthroscopic or open reduction
• Address concurrent injuries

**While awaiting OR:**
• Sling immobilization
• Pain control
• Ice
• Neurovascular monitoring
• NPO for OR`,citation:[1,3],next:void 0,summary:"Call ortho for failed closed reduction — may need deeper sedation/GA, fluoroscopy, or open/arthroscopic reduction"},{id:"shoulder-nv-compromise",type:"info",module:6,title:"Neurovascular Compromise",body:`**Neurovascular compromise is a surgical emergency:**

**Vascular injury (rare but catastrophic):**
• Axillary artery injury: expanding hematoma, absent pulse, bruit
• Immediate vascular surgery consult
• CTA if stable, OR if unstable

**Nerve injury (5-35%):**
• Axillary nerve most common
• Most are neurapraxia — resolve in weeks to months
• EMG at 3-4 weeks if no improvement

**Management of nerve deficit:**
• Document pre- and post-reduction status
• Neurapraxia: observation, PT
• No improvement at 3 months: consider exploration

**Vascular compromise:**
• Do NOT attempt reduction
• Emergent vascular surgery
• May need OR reduction with vascular repair`,citation:[1,3],next:void 0,summary:"Vascular compromise: do NOT attempt reduction, emergent vascular surgery; nerve injury (5-35%): most are neurapraxia resolving in weeks",safetyLevel:"critical"},{id:"shoulder-athlete",type:"info",module:6,title:"Athlete Considerations",body:`**Athletic shoulder dislocation — special considerations:**

**In-season quick return:**
• Possible in 2-3 weeks with protective bracing
• **Recurrence risk: 37-90%** if return to contact sports
• Discuss risk with athlete and team

**Return-to-play criteria:**
• Pain-free
• Symmetric shoulder strength
• Bilateral scapular strength
• Functional ROM for sport-specific activities

**Surgical consideration:**
• First-time dislocation in young athlete: discuss early surgery
• Post-Latarjet return: 88% return to sport, 72.6% at prior level
• Conservative: 3+ months before vigorous training

**2022 Bern Consensus Statement:**
• Best-practice guidance for prevention, rehab, return to sport`,citation:[15],calculatorLinks:[{id:"isis-score",label:"ISIS Score"}],next:void 0,summary:"In-season return possible in 2-3wk with brace but 37-90% recurrence; early surgery discussion for first-time young athletes",skippable:!0},{id:"shoulder-elderly",type:"info",module:6,title:"Elderly Patient Considerations",body:`**Age >40 — rotator cuff concerns:**

**Risk of rotator cuff tear:**
• Age >60: 70% risk of full-thickness tear
• Age >80: 80% tear rate
• Significantly higher than young patients

**Red flags for cuff tear:**
• Persistent weakness after reduction
• Inability to actively abduct
• Positive drop arm test
• Pain out of proportion

**Imaging:**
• MRI preferred for full assessment
• Ultrasound alternative if skilled operator

**Management:**
• Early surgical repair of acute cuff tears (within 4 weeks) yields better outcomes
• 84% excellent/good results with early surgery vs 50% non-operative
• Consider reverse total shoulder arthroplasty for irreparable tears

**Immobilization:**
• Shorter duration (1-2 weeks) to prevent stiffness
• Early ROM exercises`,citation:[3],next:void 0,summary:"Age >60: 70% full-thickness rotator cuff tear risk; early surgical repair within 4wk yields better outcomes; shorter immobilization (1-2wk)"}],c=[{num:1,text:"Medscape eMedicine. Shoulder Dislocation Treatment & Management. Updated 2024."},{num:2,text:"Alkaduhimi H, et al. Network meta-analysis of closed reduction methods for anterior shoulder dislocation. Bone Joint J. 2023;105-B(3):274-282. PMID: 36797133"},{num:3,text:"ACEP Sports Medicine Section. Pain Control Options for Shoulder Reduction. September 2022."},{num:4,text:"Olds M, et al. Predicting recurrent instability of the shoulder (PRIS). JOSPT. 2020;50(8):431-437."},{num:5,text:"Hendey GW, et al. Selective radiography in 100 patients with suspected shoulder dislocation. J Emerg Med. 2006;31(1):23-28. PMID: 20825841"},{num:6,text:"Emond M, et al. Clinical prediction rule for delayed diagnosis of posterior shoulder dislocation. CJEM. 2009;11(6):543-549. PMC6637797"},{num:7,text:"Neumann WH, et al. Anterior shoulder dislocation with greater tuberosity fracture. JSES Int. 2024;8(2):308-315. PMC11329025"},{num:8,text:"Jiang N, et al. Intra-articular lidocaine versus intravenous sedation for shoulder dislocation reduction: a meta-analysis. Am J Emerg Med. 2022;61:46-52. PMID: 36181665"},{num:9,text:"REBEL EM. Intra-articular Lidocaine vs Procedural Sedation for Closed Reduction of Acute Anterior Shoulder Dislocation. 2022."},{num:10,text:"Sayegh FE, et al. Reduction of acute anterior dislocations: a prospective randomized study comparing a new technique with the Hippocratic and Kocher methods. JBJS Am. 2009;91(12):2884-2891."},{num:11,text:"McNamara RM. Reduction of anterior shoulder dislocations by scapular manipulation. Ann Emerg Med. 1993;22(7):1140-1144. PMID: 8517564"},{num:12,text:"Cunningham NJ. Techniques for reduction of anteroinferior shoulder dislocation. Emerg Med Australas. 2005;17(5-6):463-471. PMID: 29044033"},{num:13,text:"Garnavos C, et al. Comparison of Stimson and Milch techniques for closed reduction of anterior shoulder dislocation: a prospective randomized study. Injury. 2013;44(7):985-990. PMID: 22516569"},{num:14,text:"Whelan DB, et al. Immobilization in external rotation versus internal rotation after primary anterior shoulder dislocation: a meta-analysis. Am J Sports Med. 2016;44(2):521-532. PMC7297495"},{num:15,text:"Ardern CL, et al. 2022 Bern Consensus Statement on Shoulder Injury Prevention, Rehabilitation, and Return to Sport. JOSPT. 2022;52(1):11-28."}],d=a.length,e=["Assessment","Imaging","Analgesia","Reduction","Post-Reduction","Disposition"];export{d as SHOULDER_DISLOCATION_NODE_COUNT,a as SHOULDER_DISLOCATION_NODES,e as SHOULDER_DISLOCATION_MODULE_LABELS,b as SHOULDER_DISLOCATION_CRITICAL_ACTIONS,c as SHOULDER_DISLOCATION_CITATIONS};
