import"./shared-wvd4rcy7.js";var a=[{id:"sports-start",type:"question",module:1,title:"Sports injury — first triage",body:`First decision: any red flags that bypass routine workup?

**Critical bypass triggers:**
- Loss of consciousness, persistent confusion, or seizure → [head/concussion pathway](#/info/sports-head-redflags)
- Suspected cervical spine injury (axial neck pain, neurologic deficit, high-energy mechanism) → immobilize and image
- Open fracture, neurovascular compromise distal to injury → orthopedics now
- Suspected joint dislocation that has NOT spontaneously reduced → urgent reduction
- Chest pain or syncope during exertion → cardiac workup, NOT a routine sports complaint`,citation:[1],options:[{label:"Head injury / concussion concern",next:"sports-head-entry",urgency:"critical"},{label:"Suspected cervical spine injury",next:"sports-cspine",urgency:"critical"},{label:"Open fracture / NV compromise",next:"sports-vascular",urgency:"critical"},{label:"Acute joint dislocation (still out)",next:"sports-dislocation"},{label:"Routine extremity injury",next:"sports-region"}],skippable:!1,safetyLevel:"critical"},{id:"sports-region",type:"question",module:1,title:"Body region",body:"Localize the injury to choose the workup pathway.",citation:[1],options:[{label:"Shoulder",next:"sports-shoulder-entry"},{label:"Knee",next:"sports-knee-entry"},{label:"Ankle / foot",next:"sports-ankle-entry"},{label:"Pediatric / suspected physeal injury",next:"sports-peds-entry"}],skippable:!1},{id:"sports-vascular",type:"info",module:1,title:"Open fracture / vascular compromise",body:`**Action checklist:**
- Stop active bleeding (direct pressure, tourniquet for life-threatening hemorrhage)
- Reduce gross deformity if pulse absent and orthopedics delayed (gentle longitudinal traction)
- Cover open wound with sterile saline-soaked gauze
- IV access, tetanus, and weight-based first-dose antibiotic as soon as possible
  - **Gustilo I/II:** [cefazolin](#/drug/cefazolin/open-fracture) 2 g IV for gram-positive coverage
  - **Gustilo III:** use the local orthopedic-trauma protocol; current options include ceftriaxone or piperacillin-tazobactam monotherapy
  - **Soil, fecal, farm, or suspected clostridial contamination:** add anaerobic coverage (for example, metronidazole) or high-dose penicillin per local protocol
  - Do **not** reflexively add an aminoglycoside; older EAST protocols differ from newer AAOS/AAST recommendations and local trauma policy should control
- NPO, type & screen, plain films, advanced imaging if pulse not restored
- Orthopedic surgery consult NOW; vascular surgery if pulse asymmetry persists`,citation:[2,15,16],next:"sports-disposition",safetyLevel:"critical"},{id:"sports-dislocation",type:"info",module:1,title:"Acute joint dislocation",body:`Dislocation pathways live in the joint-specific consult trees:
- [Shoulder dislocation](#/tree/shoulder-dislocation) — anterior/posterior reduction techniques, sling care
- [Wrist injuries](#/tree/wrist-injuries) — perilunate / lunate dislocation pathway
- Patellar dislocation → reduction with knee extension + medial pressure on patella
- Hip dislocation → urgent reduction (avascular necrosis risk if delayed >6 h)

**General principles:** procedural sedation as needed, post-reduction films, orthopedics follow-up, sling/splint per joint.`,citation:[2],next:"sports-disposition",safetyLevel:"critical"},{id:"sports-head-entry",type:"question",module:2,title:"Concussion vs structural head injury",body:`Is there any sign of structural injury that mandates CT?

**Concerning features:**
- LOC >1 minute
- Persistent confusion or amnesia >30 min
- Severe or worsening headache
- Repeated vomiting
- Focal neurologic deficit
- Seizure
- High-energy mechanism
- Anticoagulation / coagulopathy
- Suspected skull fracture (basilar signs, palpable depression)`,citation:[3],options:[{label:"Concerning features → CT head",next:"sports-ct-head"},{label:"No concerning features → symptom assessment / concussion path",next:"sports-concussion"}],skippable:!1,safetyLevel:"critical"},{id:"sports-ct-head",type:"info",module:2,title:"CT head — adult or pediatric pathway",body:`For adults, use the **Canadian CT Head Rule** or **New Orleans Criteria**.
For children, use **PECARN** age-stratified criteria.[3,4]

While awaiting imaging:
- C-spine precautions if mechanism warrants
- Anticoagulation reversal if applicable ([warfarin → 4F-PCC + vitamin K](#/tree/anticoag-reversal))
- Repeat neuro exam every 15–30 minutes

**If CT positive** → neurosurgery consult, admit.
**If CT negative + persistent symptoms** → admit for observation if anticoagulated; otherwise discharge with strict head-injury precautions and concussion follow-up.`,citation:[3,4],next:"sports-disposition",safetyLevel:"critical"},{id:"sports-concussion",type:"info",module:2,title:"Concussion — assessment and early activity",body:`[Concussion symptom checklist](#/info/sports-concussion-checklist) at presentation and again before discharge.

**Discharge criteria (no CT indicated):**
- GCS 15, normal neuro exam, symptoms improving
- Reliable observer at home
- Clear instructions to return for any neurologic decline

**Early recovery:**
- Use **relative rest for the first 24-48 hours**, not strict physical and cognitive rest until symptom-free
- Begin symptom-limited daily activity within 24 hours as tolerated; light aerobic activity is encouraged when it does not substantially worsen symptoms

**Return-to-sport (Amsterdam 2022):** six steps, with **at least 24 hours at each step**. A mild, brief symptom increase (no more than 2/10 and resolving within 1 hour) can be tolerated; if symptoms are more severe or persist, reduce activity and return to the prior tolerated step.
- Step 1: symptom-limited activity
- Step 2: light, then moderate aerobic exercise
- Step 3: individual sport-specific exercise, no head-impact risk
- Step 4: non-contact training drills
- Step 5: full-contact practice
- Step 6: return to sport

A clinician familiar with concussion management should clear progression into stages with head-impact risk. No same-day return to sport.[5]`,citation:[3,5],next:"sports-disposition",safetyLevel:"warning"},{id:"sports-cspine",type:"info",module:2,title:"Cervical spine evaluation",body:`Use **NEXUS** or **Canadian C-Spine Rule** to determine need for imaging:
- **NEXUS:** no midline tenderness, no focal neuro deficit, normal alertness, no intoxication, no distracting injury → no imaging.
- **Canadian C-Spine:** age >65, dangerous mechanism, paresthesias → image. Otherwise low-risk factors permit clinical clearance.

If any criterion fails → maintain immobilization, CT cervical spine. **MRI** if persistent pain with normal CT or any neurologic finding.[6]

**Critical:** in athletes wearing helmets/shoulder pads, follow sport-specific equipment-removal protocols. Football helmet + shoulder pads removed together to maintain alignment.`,citation:[6],next:"sports-disposition",safetyLevel:"critical"},{id:"sports-shoulder-entry",type:"question",module:3,title:"Shoulder injury — pattern",body:"Identify the dominant pattern.",citation:[7],options:[{label:"Dislocation (still out / recently reduced)",next:"sports-dislocation"},{label:"AC joint pain after fall on shoulder",next:"sports-ac-joint"},{label:"Pain with overhead use, no trauma",next:"sports-rotator-cuff"},{label:"Clavicle pain after direct blow / fall",next:"sports-clavicle"},{label:"Other / unsure",next:"sports-shoulder-exam"}],skippable:!1},{id:"sports-shoulder-exam",type:"info",module:3,title:"Focused shoulder exam",body:`**Inspection:** asymmetry, deformity, swelling.
**Palpation:** AC joint, sternoclavicular joint, biceps groove, greater tuberosity.
**ROM:** active forward flexion, abduction, internal/external rotation. Pain arc 60–120° → impingement; pain at end-range → AC joint.
**Provocative tests:** Neer, Hawkins-Kennedy (impingement); empty can (supraspinatus); apprehension/relocation (anterior instability); cross-body adduction (AC joint).
**Neurovascular:** axillary nerve (lateral deltoid sensation, deltoid contraction), radial pulse.

If exam is non-localizing or trauma severe → AP and axillary or scapular Y plain films.`,citation:[7],next:"sports-shoulder-imaging",safetyLevel:"warning"},{id:"sports-ac-joint",type:"info",module:3,title:"AC joint sprain (Rockwood I–VI)",body:`Direct blow or fall on adducted shoulder → AC joint injury graded I–VI by Rockwood:
- **I:** sprain, no deformity → sling 1–2 wk, NSAIDs, early ROM
- **II:** AC ligament torn, coracoclavicular intact, mild step-off → sling 2–3 wk
- **III:** both ligaments torn, prominent distal clavicle → sling, conservative trial; surgery if persistent symptoms or laborer/athlete
- **IV–VI:** posterior, severe inferior, or panclavicular displacement → orthopedic surgery

Plain films (AP, Zanca view) confirm grade.[7]`,citation:[7],next:"sports-disposition",safetyLevel:"warning"},{id:"sports-rotator-cuff",type:"info",module:3,title:"Rotator cuff tendinopathy / tear",body:`**Tendinopathy** (overuse): pain with overhead activity, painful arc, positive Neer/Hawkins. Treatment: relative rest, NSAIDs, structured PT (4–6 wk).

**Acute tear** (often after fall or sudden lift): weakness with empty can / external rotation, drop arm sign. MRI for diagnosis if conservative trial fails or weakness severe.

**Disposition:** sling for comfort, NSAIDs, sports medicine or orthopedics follow-up within 1–2 weeks. Inability to elevate the arm at all → urgent orthopedic referral (massive tear).[7,8]`,citation:[7,8],next:"sports-disposition",safetyLevel:"warning"},{id:"sports-clavicle",type:"info",module:3,title:"Clavicle fracture",body:`**Most fractures (middle third, <100% displaced, <2 cm shortening):** sling, ice, NSAIDs, early ROM at 2 wk, ortho follow-up.

**Surgical indications:**
- Open fracture
- Skin tenting / threat
- Neurovascular compromise
- Distal third with coracoclavicular ligament disruption
- Significant displacement (>2 cm shortening) in athlete or laborer

Obtain AP and 30° cephalad films. Examine for pneumothorax (rib/clavicle proximity) and brachial plexus injury.[7]`,citation:[7],next:"sports-disposition",safetyLevel:"warning"},{id:"sports-shoulder-imaging",type:"info",module:3,title:"When to image the shoulder",body:`**Plain films (AP + axillary or scapular Y):**
- Trauma with deformity, suspected fracture, suspected dislocation
- Persistent symptoms after 2–3 weeks of conservative care

**MRI:**
- Suspected rotator cuff tear with weakness
- Suspected labral injury (recurrent dislocations, mechanical symptoms)
- Persistent pain after normal X-ray and conservative trial

**ED MRI rarely indicated** for sports shoulder injuries unless concerning for septic arthritis, abscess, or massive cuff tear with functional loss.[7]`,citation:[7],next:"sports-disposition",safetyLevel:"warning"},{id:"sports-knee-entry",type:"question",module:4,title:"Knee injury — Ottawa Knee Rule first",body:`[Ottawa Knee Rule](#/calculator/sports-ottawa-knee) — image the knee if any of:
- Age ≥55
- Isolated patellar tenderness
- Tenderness at fibular head
- Inability to flex to 90°
- Inability to bear weight (4 steps) immediately AND in ED

Use the calculator to score this patient.`,citation:[9],options:[{label:"Image-positive — order plain films",next:"sports-knee-imaging"},{label:"Image-negative — exam-driven workup",next:"sports-knee-exam"}],skippable:!1,safetyLevel:"warning"},{id:"sports-knee-imaging",type:"info",module:4,title:"Knee plain films + targeted exam",body:`AP, lateral, and skyline patellar views. Add tibial plateau views if posterolateral pain or high-energy mechanism (Lipscomb sign).

**If fracture present:**
- Tibial plateau / patella displaced → orthopedics
- Avulsion fragment with knee instability → consider Segond fracture (pathognomonic for ACL tear)
- Open fracture → see [vascular pathway](#/node/sports-vascular)

**If no fracture but clinically unstable (positive Lachman or pivot shift):** MRI as outpatient within 1 week.[9,10]`,citation:[9,10],next:"sports-knee-exam",safetyLevel:"warning"},{id:"sports-knee-exam",type:"question",module:4,title:"Knee exam — special tests",body:`**Mechanism + tests narrow the differential:**
- Pop + immediate effusion + giving way → ACL
- Twisting + locking + joint-line tenderness → meniscus
- Direct lateral blow + medial pain → MCL
- Hyperextension + posterior pain → PCL
- Patellar dislocation history → patellofemoral instability

Key tests: Lachman (most sensitive for ACL), McMurray (meniscus), valgus/varus stress, posterior drawer, patellar apprehension.`,citation:[10],options:[{label:"ACL tear suspected",next:"sports-acl"},{label:"Meniscus injury suspected",next:"sports-meniscus"},{label:"MCL/LCL sprain",next:"sports-collateral"},{label:"Patellar dislocation / subluxation",next:"sports-patellar"}],skippable:!1},{id:"sports-acl",type:"info",module:4,title:"ACL tear — ED management",body:`**Ottawa rules positive or normal X-ray:** rest, ice, NSAIDs, knee immobilizer, crutches, weight-bear as tolerated. Outpatient MRI within 1 week and orthopedics referral.

Do not promise return-to-play timeline in the ED — surgical management (BTB or hamstring graft) typically requires 6–9 months of rehab. Some non-pivoting athletes manage non-operatively.

**Pearl:** Segond fracture on plain film = ACL tear with high specificity.[10]`,citation:[10],next:"sports-disposition",safetyLevel:"warning"},{id:"sports-meniscus",type:"info",module:4,title:"Meniscus injury",body:`**Findings:** joint-line tenderness, positive McMurray, locked knee (mechanical block to extension).

**ED workup:** plain films to rule out fracture; if locked, prompt orthopedic consult — may need urgent surgical reduction.

**Disposition (non-locked):** rest, ice, NSAIDs, range-of-motion exercises, outpatient MRI and ortho referral within 1–2 weeks.[10]`,citation:[10],next:"sports-disposition",safetyLevel:"warning"},{id:"sports-collateral",type:"info",module:4,title:"Collateral ligament sprain (MCL/LCL)",body:`Graded I (sprain) → III (complete tear).

**Treatment:**
- Grade I/II: hinged knee brace, weight-bear as tolerated, NSAIDs, PT, return to sport in 2–6 weeks.
- Grade III: brace at 30° flexion, ortho referral; surgical repair occasionally needed (especially LCL with posterolateral corner injury).

**Pearl:** isolated LCL injuries are rare — always evaluate posterolateral corner with PCL when LCL torn.[10]`,citation:[10],next:"sports-disposition",safetyLevel:"warning"},{id:"sports-patellar",type:"info",module:4,title:"Patellar dislocation",body:`Reduction: extend knee + medial pressure on patella. Procedural sedation rarely needed.

Post-reduction films (AP, lateral, skyline) to evaluate for osteochondral fracture. MRI if locked, hemarthrosis, or recurrent.

**Disposition:** knee immobilizer in extension, weight-bear as tolerated, outpatient orthopedics within 1 week, PT for VMO strengthening.[10]`,citation:[10],next:"sports-disposition",safetyLevel:"warning"},{id:"sports-ankle-entry",type:"question",module:5,title:"Ankle injury — Ottawa Ankle Rule",body:`[Ottawa Ankle Rule](#/calculator/sports-ottawa-ankle) — image if any of:
- Bone tenderness at posterior edge or tip of either malleolus
- Bone tenderness at base of 5th metatarsal or navicular (foot rule)
- Inability to bear weight 4 steps immediately AND in ED

Sensitivity ~98% for clinically significant fractures.`,citation:[11],options:[{label:"Image-positive — plain films",next:"sports-ankle-imaging"},{label:"Image-negative — sprain pathway",next:"sports-ankle-sprain"}],skippable:!1,safetyLevel:"warning"},{id:"sports-ankle-imaging",type:"info",module:5,title:"Ankle / foot imaging interpretation",body:`**Ankle:** AP, lateral, mortise.
**Foot:** AP, lateral, oblique.

**Critical fractures to recognize:**
- Maisonneuve fracture (proximal fibula + medial malleolus / deltoid disruption) — palpate proximal fibula on every ankle injury
- Lisfranc injury (tarsometatarsal disruption) — tenderness at base of 1st/2nd MT, weight-bearing films, MRI/CT if subtle
- Jones fracture (5th MT base, proximal diaphysis) — high non-union risk
- Pilon fracture (distal tibia plafond) — high-energy, requires CT

Unstable / displaced → orthopedics, splint, NWB.[11,12]`,citation:[11,12],next:"sports-disposition",safetyLevel:"warning"},{id:"sports-ankle-sprain",type:"info",module:5,title:"Ankle sprain",body:`Most are **lateral ankle sprains** (ATFL > CFL > PTFL).

**Treatment:**
- PRICE: protection, relative rest, ice, compression, elevation
- Functional bracing or lace-up brace (better than rigid immobilization for return-to-sport)
- Weight-bear as tolerated
- Early ROM + proprioception PT
- NSAIDs short course

**High ankle sprain (syndesmosis):** squeeze test positive, external rotation pain — longer recovery, may need boot, ortho follow-up.

**Pearl:** persistent pain >6 weeks → MRI to evaluate for occult fracture, osteochondral lesion, or syndesmotic injury.[11]`,citation:[11],next:"sports-disposition",safetyLevel:"warning"},{id:"sports-peds-entry",type:"question",module:6,title:"Pediatric athlete — physeal considerations",body:`**Open growth plates change everything:**
- Ligaments are stronger than physes — what looks like a "sprain" in an adult may be a Salter-Harris fracture in a child.
- Tenderness at the physis on plain film (or even with negative X-ray) → treat as Salter-Harris I and immobilize.
- Apophyseal injuries (Osgood-Schlatter, Sever, Little League shoulder/elbow) are overuse — relative rest, gradual return.[13]`,citation:[13],options:[{label:"Acute traumatic injury",next:"sports-salter"},{label:"Overuse / apophysitis",next:"sports-overuse"},{label:"Suspected stress fracture",next:"sports-stress"}],skippable:!1,safetyLevel:"warning"},{id:"sports-salter",type:"info",module:6,title:"Salter-Harris classification",body:`**Mnemonic SALTR:**
- **S — Slipped (I):** through physis only — often radiographically occult
- **A — Above (II):** through physis + metaphysis (most common)
- **L — Lower (III):** through physis + epiphysis (intra-articular)
- **T — Through (IV):** through physis, metaphysis, epiphysis (intra-articular)
- **R — Ruined (V):** crush injury — worst prognosis for growth

**Disposition:**
- I & II: closed reduction + immobilization, outpatient ortho
- III, IV, V: orthopedics consult (often need OR for anatomic reduction)
- Always document neurovascular status, especially distal radius and supracondylar elbow injuries.[13]`,citation:[13],next:"sports-disposition",safetyLevel:"warning"},{id:"sports-overuse",type:"info",module:6,title:"Apophysitis / overuse syndromes",body:`- **Osgood-Schlatter** (tibial tubercle apophysitis): pain at tibial tubercle in adolescent. Treatment: relative rest, ice, NSAIDs, quad/hamstring stretching. Resolves with skeletal maturity.
- **Sever disease** (calcaneal apophysitis): heel pain in active 8–14 year-old. Treatment: relative rest, heel cup, calf stretching.
- **Little League elbow** (medial epicondyle apophysitis): pain in pitching arm. STOP THROWING — strict pitch counts on return.
- **Little League shoulder** (proximal humeral physeal injury): X-ray may show widening of proximal humeral physis. Stop throwing for at least 3 months.

Key is education — overuse injuries respond to rest and gradual progression, not prolonged casting.[13,14]`,citation:[13,14],next:"sports-disposition",safetyLevel:"warning"},{id:"sports-stress",type:"info",module:6,title:"Stress fracture — adolescent athlete",body:`Sports-driven stress fractures (tibia, metatarsals, navicular, femoral neck, pars interarticularis) appear in adolescent runners and gymnasts.

**Workup:** plain films often negative for 2–4 weeks; MRI is gold standard for early diagnosis.

**High-risk locations** (need urgent ortho):
- Femoral neck (tension side, superior cortex)
- Anterior tibial cortex ("dreaded black line")
- Navicular
- Talus, 5th MT base

**Pearl:** female athletes with amenorrhea + low energy availability + low BMD = "Female Athlete Triad" — screen for eating disorder, refer to sports medicine.[13]`,citation:[13],next:"sports-disposition",safetyLevel:"warning"},{id:"sports-disposition",type:"info",module:7,title:"Disposition and follow-up",body:`**ED pearls:**
- Splint or sling for comfort, NSAIDs, ice, elevation
- Crutches if NWB
- Ortho or sports medicine follow-up — concussions ideally to a concussion clinic
- Strict return precautions (worsening pain, neurovascular changes, fever, increased swelling)
- Discuss timeline expectations — sports injuries rarely resolve in days

For concussion specifically, discharge instructions should include relative rest for 24-48 hours, early symptom-limited activity, no same-day return to sport, and no return to contact or collision risk until the six-step progression is complete and the patient has clinician clearance for the relevant stages.[5]`,citation:[5],next:"sports-rtp-checklist",safetyLevel:"warning"},{id:"sports-rtp-checklist",type:"info",module:7,title:"Return-to-play general checklist",body:`**A patient is ready to return to play when:**
- Full pain-free ROM
- Strength symmetric to uninjured side (≥90%)
- No swelling at rest or after activity
- Sport-specific functional testing (cutting, jumping) without symptoms
- Cleared by treating clinician (concussion: cleared by physician familiar with concussion management)

**Criteria are joint- and sport-specific** — refer to sports medicine for definitive clearance.

Avoid blanket "return when pain-free" advice — this is too lenient for ACL, concussion, stress fractures, and Salter-Harris fractures.[5,14]`,citation:[5,14],next:"sports-pitfalls",safetyLevel:"warning"},{id:"sports-pitfalls",type:"info",module:7,title:"Pitfalls in sports injury workup",body:`1. **Missing the proximal fibula in ankle injuries** — Maisonneuve fracture goes home as "ankle sprain"
2. **Calling pediatric extremity tenderness "sprain"** — physes fail before ligaments
3. **Discharging concussion without explicit RTP plan** — second-impact syndrome can be fatal
4. **Returning ACL-injured athlete to play same day** — knee instability + cutting = catastrophic re-injury
5. **Ignoring posterolateral corner with LCL** — combined injury misses surgical window
6. **Not screening female adolescent athletes for the Triad** — stress fracture without metabolic workup misses underlying eating disorder
7. **Helmet/pads removal in suspected c-spine injury** — remove together, do not pull helmet off alone[6]`,citation:[5,6,13],next:"sports-summary",safetyLevel:"warning"},{id:"sports-summary",type:"info",module:7,title:"Summary card",body:`**Sports injury workup at a glance:**

- **Triage red flags first:** head, c-spine, vascular, dislocation
- **Decision rules** save imaging: Ottawa Knee, Ottawa Ankle, NEXUS, Canadian C-Spine
- **Concussion** → relative rest 24-48h, early symptom-limited activity, then six-step RTP with no same-day return
- **Knee + ACL** → Lachman is most sensitive; Segond = ACL
- **Maisonneuve** → palpate proximal fibula on every ankle
- **Pediatric:** physes fail before ligaments → Salter-Harris until proven otherwise
- **Female adolescent athlete + stress fracture** → screen for the Triad
- **Disposition:** splint/sling, NSAIDs, ice, elevation, ortho/sports med follow-up, strict return precautions`,citation:[5,9,11,13],safetyLevel:"warning"}],b=["Triage & Red Flags","Head / Concussion / C-Spine","Shoulder","Knee","Ankle / Foot","Pediatric Considerations","Disposition & Return-to-Play"],c=[{num:1,text:"McGuire CS, Black AM, Caron JG, et al. Recognition, assessment and management of sport-related injuries in the emergency department. CJEM. 2020;22(6):770-780."},{num:2,text:"American College of Surgeons Committee on Trauma. Advanced Trauma Life Support, 10th ed. Chicago, IL: 2018."},{num:3,text:"McCrory P, Meeuwisse W, Dvořák J, et al. Consensus statement on concussion in sport-the 5th international conference on concussion in sport. Br J Sports Med. 2017;51(11):838-847."},{num:4,text:"Kuppermann N, Holmes JF, Dayan PS, et al. Identification of children at very low risk of clinically-important brain injuries after head trauma: a prospective cohort study (PECARN). Lancet. 2009;374(9696):1160-1170."},{num:5,text:"Patricios JS, Schneider KJ, Dvorak J, et al. Consensus statement on concussion in sport (Amsterdam, 2022). Br J Sports Med. 2023;57(11):695-711."},{num:6,text:"Stiell IG, Wells GA, Vandemheen K, et al. The Canadian C-spine rule for radiography in alert and stable trauma patients. JAMA. 2001;286(15):1841-1848."},{num:7,text:"Burbank KM, Stevenson JH, Czarnecki GR, Dorfman J. Chronic shoulder pain: part I. Evaluation and diagnosis. Am Fam Physician. 2008;77(4):453-460."},{num:8,text:"Petri M, Ettinger M, Brand S, et al. Non-operative management of rotator cuff tears. Open Orthop J. 2016;10:349-356."},{num:9,text:"Stiell IG, Greenberg GH, Wells GA, et al. Derivation of a decision rule for the use of radiography in acute knee injuries (Ottawa Knee Rule). Ann Emerg Med. 1995;26(4):405-413."},{num:10,text:"Bronstein RD, Schaffer JC. Physical examination of the knee: meniscus, cartilage, and patellofemoral conditions. J Am Acad Orthop Surg. 2017;25(5):365-374."},{num:11,text:"Stiell IG, Greenberg GH, McKnight RD, et al. A study to develop clinical decision rules for the use of radiography in acute ankle injuries (Ottawa Ankle Rule). Ann Emerg Med. 1992;21(4):384-390."},{num:12,text:"Eleftheriou KI, Rosenfeld PF, Calder JD. Lisfranc injuries: an update. Knee Surg Sports Traumatol Arthrosc. 2013;21(6):1434-1446."},{num:13,text:"DiFiori JP, Benjamin HJ, Brenner JS, et al. Overuse injuries and burnout in youth sports: a position statement from the American Medical Society for Sports Medicine. Br J Sports Med. 2014;48(4):287-288."},{num:14,text:"Mountjoy M, Sundgot-Borgen J, Burke L, et al. The IOC consensus statement: beyond the Female Athlete Triad-Relative Energy Deficiency in Sport (RED-S). Br J Sports Med. 2014;48(7):491-497."},{num:15,text:"Appelbaum RD et al. Antibiotic prophylaxis in injury: an American Association for the Surgery of Trauma Critical Care Committee clinical consensus document. Trauma Surg Acute Care Open. 2024;9:e001304. doi:10.1136/tsaco-2023-001304."},{num:16,text:"American Academy of Orthopaedic Surgeons. Prevention of Surgical Site Infections After Major Extremity Trauma: Clinical Practice Guideline. 2023."}],d=a.length,e=[{text:"Triage every sports injury for red flags first: head, c-spine, vascular, unreduced dislocation.",nodeId:"sports-start"},{text:"Use Ottawa Ankle/Knee, NEXUS, and Canadian C-Spine rules to safely avoid unnecessary imaging.",nodeId:"sports-knee-entry"},{text:"Concussion: relative rest 24-48h, early symptom-limited activity, then six-step RTP with ≥24h per step and clinician clearance before head-impact risk.",nodeId:"sports-concussion"},{text:"Pediatric tenderness near a physis = Salter-Harris until proven otherwise; ligaments are stronger than physes.",nodeId:"sports-salter"},{text:"Palpate proximal fibula on every ankle injury — Maisonneuve fracture is the classic miss.",nodeId:"sports-ankle-imaging"},{text:"Female adolescent athlete + stress fracture → screen for the Female Athlete Triad / RED-S.",nodeId:"sports-stress"},{text:"In suspected c-spine injury, remove helmet AND shoulder pads together, never alone.",nodeId:"sports-cspine"}];export{d as SPORTS_INJURIES_NODE_COUNT,a as SPORTS_INJURIES_NODES,b as SPORTS_INJURIES_MODULE_LABELS,e as SPORTS_INJURIES_CRITICAL_ACTIONS,c as SPORTS_INJURIES_CITATIONS};
