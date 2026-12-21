import"./shared-j3pt7ce0.js";var a=[{id:"af-start",type:"question",module:1,title:"Ankle Injury — ED Evaluation",body:`[Steps Summary](#/info/af-steps)

**Ottawa Ankle Rules (OAR):**
Sensitivity 97.6% for excluding fracture. NPV >99%.

**X-ray indicated if ANY:**
• Bone tenderness at posterior edge of lateral malleolus (distal 6cm)
• Bone tenderness at posterior edge of medial malleolus (distal 6cm)
• Inability to bear weight (4 steps) immediately AND in ED

**Also check midfoot (separate Ottawa Foot Rules):**
• Base of 5th metatarsal tenderness
• Navicular bone tenderness

**Does patient meet Ottawa Ankle Rules criteria?** [1][2]`,options:[{label:"OAR positive — X-ray indicated",description:"Malleolar tenderness or cannot bear weight",next:"af-xray-findings"},{label:"OAR negative — no X-ray needed",description:"No bony tenderness, can bear weight",next:"af-sprain"},{label:"OAR not applicable",description:"Age <2 or >55, intoxicated, distracting injury",next:"af-xray-findings"}],citation:[1,2],calculatorLinks:[{id:"weight-dose",label:"Weight Calculator"}]},{id:"af-sprain",type:"result",module:1,title:"Ankle Sprain — No Fracture",body:`**Ottawa Ankle Rules Negative:**
Fracture very unlikely (sensitivity 97.6%, NPV >99%).

**Management:**
• RICE protocol (Rest, Ice, Compression, Elevation)
• NSAIDs PRN
• Ankle brace or stirrup splint for comfort
• Early mobilization encouraged
• Weight-bearing as tolerated

**Return Precautions:**
• Worsening pain despite rest
• New inability to bear weight
• Significant swelling increase

**Follow-up:** PCP in 1-2 weeks if symptoms persist.

**High Ankle Sprain (Syndesmotic):**
If tenderness ABOVE malleoli or positive squeeze test, consider syndesmotic injury even without fracture. [1]`,recommendation:"Ankle sprain. RICE protocol, NSAIDs, ankle brace. Weight-bearing as tolerated. PCP follow-up if symptoms persist >2 weeks.",citation:[1]},{id:"af-xray-findings",type:"question",module:2,title:"X-Ray Findings",body:`**Standard Views:** AP, Mortise (15° internal rotation), Lateral

**Assess:**
1. **Fibula fracture location** (Weber classification)
2. **Medial malleolus** — fracture or widened medial clear space
3. **Posterior malleolus** — lateral view
4. **Mortise alignment** — talar dome congruent?

**Weber Classification (based on fibula fracture level):**
• **Weber A** — Below syndesmosis (infrasyndesmotic)
• **Weber B** — At syndesmosis level (transsyndesmotic)
• **Weber C** — Above syndesmosis (suprasyndesmotic)

**What does the X-ray show?** [3]`,options:[{label:"No fracture on X-ray",description:"Negative radiographs",next:"af-occult"},{label:"Weber A (below syndesmosis)",description:"Lateral malleolus avulsion/fracture",next:"af-weber-a"},{label:"Weber B (at syndesmosis)",description:"Spiral fibula at joint line",next:"af-weber-b"},{label:"Weber C (above syndesmosis)",description:"Fibula fracture above joint",next:"af-weber-c",urgency:"urgent"},{label:"Bimalleolar or trimalleolar",description:"Multiple malleoli fractured",next:"af-bimalleolar",urgency:"critical"}],citation:[3]},{id:"af-occult",type:"info",module:2,title:"Negative X-Ray — Consider Occult Injury",body:`**X-ray negative but high clinical suspicion:**

**Consider:**
• Occult fracture (MRI sensitivity >CT for subtle injuries)
• Syndesmotic injury without fracture (high ankle sprain)
• Osteochondral lesion of talus
• Stress fracture

**Syndesmotic Injury Exam:**
• **Squeeze test** — compress tibia/fibula at mid-calf, pain at ankle = positive
• **External rotation test** — knee bent, externally rotate foot, pain = positive
• Tenderness anterior to syndesmosis

**If syndesmotic injury suspected:**
• Weight-bearing films if possible
• Consider MRI outpatient
• Ortho follow-up within 5-7 days

**Otherwise:** Treat as sprain with close follow-up. [4]`,citation:[4],next:"af-disposition-nonop"},{id:"af-weber-a",type:"info",module:3,title:"Weber A — Infrasyndesmotic",body:`**Weber A Fractures:**
Fibula fracture BELOW the syndesmosis.

**Characteristics:**
• Usually stable
• Syndesmosis intact
• Often avulsion fracture from lateral ligament
• Low energy mechanism

**Stability Assessment:**
• Check medial clear space on mortise view
• Normal: ≤4 mm (equal to superior clear space)
• Widened: >4 mm = unstable

**Management:**
• **Stable (isolated):** Non-operative
  - Walking boot or short leg cast
  - Weight-bearing as tolerated
• **Unstable (medial involvement):** Operative

**Prognosis:** Excellent with conservative management. [3][5]`,citation:[3,5],next:"af-disposition-nonop"},{id:"af-weber-b",type:"question",module:3,title:"Weber B — Transsyndesmotic",body:`**Weber B Fractures:**
Fibula fracture AT the level of the syndesmosis.

**Key Question: Is it STABLE or UNSTABLE?**

**Stability Indicators:**

| Stable | Unstable |
|--------|----------|
| Mortise congruent | Mortise widened |
| Medial clear space ≤4mm | Medial clear space >4mm |
| No medial tenderness | Medial malleolus fracture or deltoid rupture |
| Negative stress test | Positive stress test |

**Assess medial structures:**
• Palpate medial malleolus
• Check for deltoid ligament tenderness
• Review mortise view carefully

**Is the fracture stable?** [3][5]`,options:[{label:"Stable Weber B",description:"Mortise congruent, no medial injury",next:"af-disposition-nonop"},{label:"Unstable Weber B",description:"Widened mortise or medial involvement",next:"af-operative"},{label:"Uncertain — need stress films",description:"Borderline findings",next:"af-stress-test"}],citation:[3,5]},{id:"af-stress-test",type:"info",module:3,title:"Stress Testing",body:`**Weight-Bearing or Stress Films:**

Used when stability uncertain on non-weight-bearing films.

**Options:**
1. **Weight-bearing mortise view** — patient stands on injured leg
2. **Gravity stress view** — external rotation with leg hanging
3. **Manual stress** — external rotation under fluoro (usually ortho)

**Positive Test:**
• Medial clear space widens >4-5 mm under stress
• Indicates deltoid ligament rupture
• Fracture is UNSTABLE

**If pain prevents weight-bearing:**
• Consider short-term immobilization
• Repeat films in 5-7 days when swelling decreased
• Ortho follow-up arranged

**Clinical Pearl:** If in doubt, treat as unstable and get ortho involved. [5]`,citation:[5],next:"af-operative"},{id:"af-weber-c",type:"info",module:3,title:"Weber C — Suprasyndesmotic",body:`**Weber C Fractures:**
Fibula fracture ABOVE the syndesmosis.

**Characteristics:**
• Almost always UNSTABLE
• Syndesmosis disrupted by definition
• Higher energy mechanism
• May have associated medial injury

**CRITICAL: Rule out Maisonneuve Fracture**
• Proximal fibula fracture + syndesmotic disruption
• Palpate entire fibula to knee
• If proximal tenderness: full leg films

**Management:**
• Virtually ALL require operative fixation
• Syndesmotic screw placement needed
• Posterior splint, strict non-weight-bearing
• Ortho consult in ED

**Complications if missed:**
• Chronic instability
• Post-traumatic arthritis
• Poor functional outcomes [3][6]`,citation:[3,6],safetyLevel:"warning",next:"af-maisonneuve"},{id:"af-maisonneuve",type:"info",module:3,title:"Maisonneuve Fracture — Do Not Miss",body:`**Maisonneuve Fracture:**
Proximal fibula fracture + complete syndesmotic disruption + medial injury.

**Why Commonly Missed:**
• Ankle pain dominates — proximal fibula not examined
• Proximal fracture not on ankle films
• High index of suspicion required

**Red Flags — Get Full Leg Films:**
• Medial malleolus fracture without lateral malleolus fracture
• Syndesmotic widening on ankle films
• Tenderness over proximal fibula
• High ankle sprain findings
• Weber C fracture pattern

**Exam:**
• Palpate ENTIRE fibula from ankle to knee
• Squeeze test
• Proximal fibula tenderness = Maisonneuve until proven otherwise

**Management:**
• Full tibia/fibula X-rays (AP + lateral)
• ALL require operative fixation
• Non-weight-bearing, posterior splint
• Ortho consult in ED [6]`,citation:[6],safetyLevel:"critical",next:"af-operative"},{id:"af-bimalleolar",type:"info",module:4,title:"Bimalleolar / Trimalleolar Fractures",body:`**Bimalleolar:**
Fractures of BOTH lateral AND medial malleoli.

**Trimalleolar:**
Lateral + medial + posterior malleolus (posterior tibial lip).

**Key Points:**
• ALL are inherently UNSTABLE
• ALL require operative fixation
• Higher complication rates than unimalleolar
• Posterior malleolus involvement affects outcomes

**ED Management:**
• Assess neurovascular status
• Reduce if grossly displaced/dislocated
• Posterior splint in neutral
• Strict non-weight-bearing
• Ice, elevation
• Ortho consult — admission vs next-day OR

**Timing of Surgery:**
• Within 24 hours optimal
• Delay >12 days associated with worse outcomes
• May delay for severe swelling (wait for "wrinkle sign") [5][7]`,citation:[5,7],safetyLevel:"critical",next:"af-operative"},{id:"af-operative",type:"result",module:5,title:"Operative Fracture — Ortho Consult",body:`**Indications for Operative Fixation (ORIF):**
• Weber C (suprasyndesmotic)
• Unstable Weber B
• Bimalleolar or trimalleolar
• Maisonneuve fracture
• Ankle dislocation (after reduction)
• Intra-articular displacement >2mm

**ED Management:**
1. **Neurovascular check** — document pulse, sensation, motor
2. **Reduction** if dislocated (procedural sedation)
3. **Posterior splint** — ankle at 90°, well-padded
4. **Non-weight-bearing**
5. **Ice and elevation** — critical for swelling
6. **Analgesia** — consider nerve block
7. **Ortho consult** — same day

**Admit vs Discharge:**
• Admit if: open fracture, neurovascular compromise, unable to manage at home
• Discharge OK if: closed, reduced, splinted, reliable follow-up 24-48h

**Surgery Timing:** Within 24h optimal; may delay for soft tissue swelling. [5][7]`,recommendation:"Operative ankle fracture. Reduce if displaced. Posterior splint, non-weight-bearing. Ortho consult today. Follow-up 24-48h for OR planning.",citation:[5,7]},{id:"af-disposition-nonop",type:"result",module:5,title:"Non-Operative Fracture — Conservative Management",body:`**Non-Operative Management:**

**Indications:**
• Stable Weber A
• Stable Weber B (congruent mortise, no medial injury)
• Isolated lateral malleolus avulsion

**Immobilization:**
• **Walking boot** (preferred) — allows early weight-bearing
• **Posterior splint** — if significant swelling initially
• Short leg cast — if non-compliance concern

**Weight-Bearing:**
• Modern approach: weight-bearing as tolerated from day 1
• Evidence supports early mobilization (better outcomes, faster return to work)
• Traditional NWB x 6 weeks no longer recommended for most stable fractures

**Duration:**
• Boot/cast: 4-6 weeks
• Healing: 10-12 weeks

**Follow-up:**
• Ortho within 5-7 days
• Repeat films at follow-up to confirm alignment
• Progress to ROM exercises as tolerated [5][7]`,recommendation:"Stable ankle fracture. Walking boot, weight-bearing as tolerated. Ice, elevation, NSAIDs. Ortho follow-up within 5-7 days for repeat films.",citation:[5,7]},{id:"af-disposition",type:"question",module:6,title:"Disposition",body:`**Admission Criteria:**
• Open fracture
• Neurovascular compromise
• Irreducible dislocation
• Unable to manage at home
• Pending OR (surgeon preference)

**Discharge Criteria:**
• Closed, stable or reduced fracture
• Neurovascularly intact
• Adequate pain control
• Reliable follow-up arranged
• Can manage non-weight-bearing at home

**Follow-up Timing:**
• Operative fractures: 24-48 hours (ortho)
• Non-operative: 5-7 days (ortho)
• Return precautions given`,options:[{label:"Admit",description:"Open, NV compromise, OR today",next:"af-admit"},{label:"Discharge with ortho follow-up",description:"Stable, closed, good follow-up",next:"af-discharge"}],citation:[5,7]},{id:"af-admit",type:"result",module:6,title:"Admit — Operative Management",body:`**Admission Orders:**

• NPO after midnight (anticipate OR)
• Posterior splint, elevate on pillows
• Ice 20 min q2h while awake
• Strict non-weight-bearing
• DVT prophylaxis if prolonged immobility expected
• Pain management (consider regional block)
• Ortho to determine OR timing

**Open Fracture Protocol:**
• Tetanus update
• IV antibiotics (cefazolin ± gentamicin per Gustilo grade)
• Irrigation in ED if contaminated
• OR within 6-24h depending on grade

**Neurovascular Compromise:**
• Emergent reduction
• Vascular surgery if pulse not restored
• Compartment syndrome watch [7]

Related: [Compartment Syndrome consult](#/tree/compartment-syndrome)`,recommendation:"Admit for operative ankle fracture. NPO, posterior splint, elevation, DVT prophylaxis. Ortho to schedule OR.",citation:[7]},{id:"af-discharge",type:"result",module:6,title:"Discharge — Outpatient Management",body:`**Discharge Instructions:**

**Immobilization:**
• Keep splint/boot on at all times except bathing
• Do not get splint wet

**Activity:**
• Elevate above heart level as much as possible first 48-72h
• Ice 20 min every 2-3 hours while awake
• Weight-bearing per ortho instructions (usually WBAT in boot for stable fractures)

**Medications:**
• NSAIDs (ibuprofen 400-600mg q6h with food) or acetaminophen
• Narcotic for breakthrough pain only

**Follow-up:**
• Ortho appointment within 5-7 days
• Bring all imaging

**Return to ED if:**
• Increasing pain despite elevation and meds
• Numbness or tingling in toes
• Toes turn blue or white
• Fever >101°F
• Splint becomes too tight or loose`,recommendation:"Discharge with walking boot/splint. RICE protocol, NSAIDs. Ortho follow-up 5-7 days. Written return precautions.",citation:[5]}],b=["Ottawa Ankle Rules","Classification","Syndesmosis","Bimalleolar/Trimalleolar","Treatment","Disposition"],c=[{num:1,text:"Stiell IG, Greenberg GH, McKnight RD, et al. Decision rules for the use of radiography in acute ankle injuries. JAMA. 1993;269(9):1127-1132."},{num:2,text:"Bachmann LM, Kolb E, Koller MT, et al. Accuracy of Ottawa ankle rules to exclude fractures of the ankle and mid-foot: systematic review. BMJ. 2003;326(7386):417."},{num:3,text:"Okanobo H, Khurana B, Sheehan S, et al. Simplified diagnostic algorithm for Lauge-Hansen classification of ankle injuries. Radiographics. 2012;32(2):E71-E84."},{num:4,text:"van den Bekerom MPJ, Kerkhoffs GMMJ, McCollum GA, et al. Management of acute lateral ankle ligament injury in the athlete. Knee Surg Sports Traumatol Arthrosc. 2013;21(6):1390-1395."},{num:5,text:"NICE. Fractures (non-complex): assessment and management. NICE guideline NG38. 2016 (updated 2023)."},{num:6,text:"Stufkens SA, van den Bekerom MP, Kerkhoffs GM, et al. Long-term outcome after 1822 operatively treated ankle fractures. Acta Orthop. 2011;82(4):445-452."},{num:7,text:"Konrath GA, Karges DE, Watson JT, et al. Early versus delayed treatment of severe ankle fractures. J Orthop Trauma. 1995;9(5):377-380."}],d=a.length;export{d as ANKLE_FRACTURES_NODE_COUNT,a as ANKLE_FRACTURES_NODES,b as ANKLE_FRACTURES_MODULE_LABELS,c as ANKLE_FRACTURES_CITATIONS};
