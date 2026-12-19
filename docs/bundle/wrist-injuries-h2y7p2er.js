import"./shared-6bmb288d.js";var a=[{id:"wrist-start",type:"question",module:0,title:"Wrist Injury Assessment",body:`Wrist injuries account for ~15% of ED orthopedic visits. Recognition of fracture patterns, associated dislocations, and neurovascular compromise is critical.

**Mechanism guides injury pattern:**
• **FOOSH (fall on outstretched hand)** → distal radius, scaphoid, perilunate dislocation
• **Fall on dorsum of hand** → Smith fracture, triquetral fracture
• **Direct blow to hypothenar** → hamate hook fracture
• **High-energy hyperextension** → perilunate/lunate dislocation
• **Forced rotation** → DRUJ dislocation, TFCC tear

**Red flags requiring emergent management:**
• Neurovascular compromise (absent pulses, motor deficit, median nerve symptoms)
• Open fracture
• Compartment syndrome
• Obvious dislocation
• Tense swelling with skin tenting [1][2]`,options:[{label:"Distal radius fracture",description:"",next:"wrist-distal-radius"},{label:"Carpal bone fracture",description:"",next:"wrist-carpal-type"},{label:"Perilunate/lunate dislocation",description:"",next:"wrist-peri-lunate"},{label:"DRUJ dislocation",description:"",next:"wrist-druj"},{label:"Ligament injury (TFCC, scapholunate)",description:"",next:"wrist-ligament"},{label:"Soft tissue injury / uncertain",description:"",next:"wrist-imaging"}],citation:[1,2],summary:"Mechanism-based triage: FOOSH, dorsal fall, direct blow, high-energy; assess neurovascular status first"},{id:"wrist-distal-radius",type:"info",module:1,title:"Distal Radius Fracture Types",body:`**Three main patterns:**

**1. Colles Fracture (Most Common)**
• Dorsal angulation + displacement
• "Dinner fork" deformity
• FOOSH with wrist dorsiflexion
• Often with ulnar styloid fracture

**2. Smith Fracture (Reverse Colles)**
• Volar displacement/angulation
• "Garden spade" deformity
• Fall on dorsum of hand
• **More unstable** — often requires surgery

**3. Barton Fracture**
• Intra-articular rim fracture (dorsal or volar)
• **Carpal bones dislocate with rim fragment**
• Inherently unstable
• High likelihood of operative fixation

**\uD83D\uDEA8 ALWAYS assess for:**
• Neurovascular status (median nerve most at risk)
• Ulnar styloid fracture (base fractures can disrupt DRUJ)
• DRUJ stability
• Acute carpal tunnel syndrome (up to 20% incidence) [1][3]`,citation:[1,3],next:"wrist-dr-which-type",summary:"Colles (dorsal), Smith (volar), Barton (intra-articular rim) — always check median nerve and DRUJ stability",skippable:!0},{id:"wrist-dr-which-type",type:"question",module:1,title:"Distal Radius Fracture Classification",body:"Based on radiographs, what type of distal radius fracture?",options:[{label:"Colles (dorsal angulation)",description:"",next:"wrist-colles"},{label:"Smith (volar angulation)",description:"",next:"wrist-smith"},{label:"Barton (rim fracture + carpal dislocation)",description:"",next:"wrist-barton"}],citation:[1],summary:"Classify by radiograph: Colles (dorsal angulation), Smith (volar), or Barton (rim + carpal dislocation)"},{id:"wrist-colles",type:"result",module:1,title:"Colles Fracture Management",body:`**Classic Charnley Reduction Technique:**

**Pre-Reduction:**
• Procedural sedation
• Consider hematoma block (10-15 mL lidocaine into fracture site)
• Finger traps × 10 minutes (optional)

**Reduction Steps:**
1. Apply continuous longitudinal traction
2. **Disimpact** fracture: exaggerate dorsal angulation (increase deformity)
3. **Robert-Jones maneuver:** While maintaining traction, force distal fragment volarly (push volar with thumbs on dorsal fragment)
4. Return wrist to neutral to slight extension (10-20°)
5. Maintain traction while applying splint

**Post-Reduction:**
• Sugar tong splint (limits forearm rotation)
• Post-reduction films (PA, lateral, oblique)
• Reassess neurovascular status

**Acceptable Reduction:**
• Radial shortening <3mm
• Dorsal tilt <10° (or <5° for intra-articular)
• Intra-articular step-off <2mm

**\uD83D\uDCDE Urgent ortho if:**
• Unable to achieve acceptable reduction
• Intra-articular involvement
• Significant comminution
• Loss of reduction after splinting [1][3][4]`,recommendation:"Reduce with Charnley technique. Sugar tong splint. Ortho follow-up 3-5 days if stable, urgent if intra-articular or unable to maintain reduction.",citation:[1,3,4],next:"wrist-splinting"},{id:"wrist-smith",type:"result",module:1,title:"Smith Fracture Management",body:`**Smith Fracture = Reverse Colles**

**Key Point:** More difficult to maintain closed reduction than Colles. High rate of operative intervention.

**Reduction Technique:**
1. Procedural sedation
2. Apply longitudinal traction
3. Force distal fragment dorsally (opposite of Colles)
4. Return to neutral position

**Immobilization:**
• Volar splint if attempting closed management
• BUT: inherently unstable, often loses reduction

**\uD83D\uDCDE URGENT Orthopedic Referral:**
• Most Smith fractures require surgical fixation
• Low threshold for urgent consultation (within 24-48h)

**Pitfall:** Attempting prolonged conservative management in the ED → refer early for definitive fixation [1][5]`,recommendation:"Urgent orthopedic consultation (24-48h). If attempting ED reduction, use volar splint, but expect surgical referral. Smith fractures are inherently unstable.",citation:[1,5],next:"wrist-splinting"},{id:"wrist-barton",type:"result",module:1,title:"Barton Fracture Management",body:`**Barton Fracture = Intra-Articular Rim + Carpal Dislocation**

**Definition:**
• Fracture of dorsal or volar articular rim of distal radius
• **Carpal bones sublux/dislocate WITH the rim fragment**
• Dorsal rim more common (forced dorsiflexion + pronation)

**Why It Matters:**
• Inherently unstable
• Intra-articular involvement
• High likelihood of operative fixation
• Cannot be adequately treated with closed reduction

**ED Management:**
1. Neurovascular assessment
2. Splint for comfort (sugar tong)
3. **URGENT orthopedic consultation**

**\uD83D\uDCDE Call Orthopedics NOW:**
• All Barton fractures require urgent surgical evaluation
• Do not attempt closed reduction in ED
• High risk of post-traumatic arthritis if not anatomically reduced

**Pitfall:** Mistaking for simple distal radius fracture → missing intra-articular involvement and carpal subluxation [1][6]`,recommendation:"Urgent orthopedic consultation. Sugar tong splint. Do NOT attempt closed reduction in ED. Barton fractures require surgical fixation.",citation:[1,6],next:"wrist-splinting"},{id:"wrist-carpal-type",type:"question",module:2,title:"Carpal Bone Fracture Identification",body:`**Carpal bone fracture frequency:**
1. **Scaphoid** — 60-70% (most common)
2. **Triquetrum** — 15% (second most common)
3. **Lunate** — 0.5-4%
4. **Hamate** — 2-4%
5. **Others** — trapezium, trapezoid, capitate, pisiform (rare)

**Clinical exam guides diagnosis:**
• Snuffbox tenderness → scaphoid
• Dorsal ulnar tenderness → triquetrum
• Central dorsal wrist pain → lunate
• Hypothenar pain → hamate

**⚠️ High-risk fractures for AVN:**
• Scaphoid (proximal pole)
• Lunate (Kienböck disease)

Both have retrograde blood supply → immobilize aggressively [7]`,options:[{label:"Scaphoid (snuffbox tenderness)",description:"",next:"wrist-scaphoid"},{label:"Triquetrum (dorsal ulnar pain)",description:"",next:"wrist-triquetrum"},{label:"Lunate (central wrist pain)",description:"",next:"wrist-lunate"},{label:"Hamate (hypothenar pain)",description:"",next:"wrist-hamate"}],citation:[7],summary:"Scaphoid 60-70% of carpal fractures; scaphoid and lunate at high AVN risk due to retrograde blood supply"},{id:"wrist-scaphoid",type:"result",module:2,title:"Scaphoid Fracture Management",body:`**Most commonly fractured carpal bone (60-70%)**

**Clinical Diagnosis (even if X-rays negative):**
• Snuffbox tenderness (dorsal)
• Scaphoid tubercle tenderness (volar)
• Pain with axial thumb loading
• Decreased grip strength

**Imaging:**
• Initial: PA, lateral, oblique, **scaphoid view** (PA with ulnar deviation)
• **Plain X-rays only 70% sensitive** — negative films do NOT exclude fracture
• If clinical suspicion + negative X-rays → **immobilize and arrange MRI/CT in 3-5 days**
• MRI preferred (detects bone marrow edema)
• CT: alternative for immediate triage

**Immobilization:**
• **Thumb spica splint** (includes thumb IP joint)
• Position: wrist extended 20-30°, thumb in "soda can" grasp
• Even for **clinically suspected** fractures with negative X-rays

**Why Aggressive Treatment:**
• **Retrograde blood supply** via dorsal ridge vessels
• Proximal pole at highest AVN risk (poor blood supply)
• Complications: AVN, nonunion, SNAC wrist (scapholunate advanced collapse)

**\uD83D\uDCDE Orthopedic Referral:**
• **Urgent (24-48h):** Displaced fractures, proximal pole fractures
• **Routine (3-7 days):** Non-displaced waist or distal pole fractures

**Follow-Up Imaging:**
• If initial X-rays negative but clinical suspicion: MRI at 3-5 days or repeat X-rays at 10-14 days [7][8][9][10]`,recommendation:"Thumb spica splint for all clinically suspected scaphoid fractures, even if X-rays negative. Arrange MRI/CT in 3-5 days if initial films negative. Urgent ortho for proximal pole or displaced fractures.",citation:[7,8,9,10],next:"wrist-splinting"},{id:"wrist-triquetrum",type:"result",module:2,title:"Triquetral Fracture Management",body:`**Second most common carpal fracture (15%)**

**Two Types:**
1. **Dorsal chip fracture** (most common) — FOOSH mechanism, visible on lateral view
2. **Body fracture** — less common, requires CT for diagnosis

**Imaging:**
• Standard wrist series
• **18.9% require CT for accurate diagnosis**
• Dorsal chip: look on lateral radiograph

**Clinical Presentation:**
• Tenderness over dorsal triquetrum (between pisiform and ulnar head)
• Pain with ulnar deviation

**Management:**
• **Dorsal chip (FOOSH mechanism):**
  - Removable splint × 3-4 weeks
  - Early mobilization acceptable
  - Very low complication rate

• **Body fracture:**
  - Plaster/fiberglass splint initially
  - Short arm cast × 6 weeks
  - Early orthopedic follow-up

**Prognosis:** Excellent. Very low rate of complications and nonunion compared to scaphoid.

**\uD83D\uDCDE Orthopedic Referral:**
• **Urgent:** Large displaced body fractures
• **Routine (3-7 days):** Most triquetral fractures [7][11]`,recommendation:"Dorsal chip: removable splint × 3-4 weeks. Body fracture: short arm cast × 6 weeks. Routine ortho follow-up. Excellent prognosis.",citation:[7,11],next:"wrist-splinting"},{id:"wrist-lunate",type:"result",module:2,title:"Lunate Fracture Management",body:`**Rare (0.5-4% of carpal fractures) but HIGH RISK**

**Mechanism:** High-energy trauma, axial loading

**Clinical Presentation:**
• Central wrist pain
• Tenderness over lunate (dorsal and volar)
• Reduced grip strength

**Imaging:**
• Standard wrist radiographs
• **MRI for suspected occult fracture** (preferred)
• Look for:
  - Lunate fracture line
  - Increased density (suggests AVN/Kienböck disease)
  - Collapse (late finding)

**⚠️ HIGH RISK FOR AVN (Kienböck Disease):**
• Tenuous retrograde blood supply (like scaphoid)
• Can progress to collapse, fragmentation, carpal instability
• Early immobilization critical

**Immobilization:**
• **Long arm thumb spica × 10-12 weeks**
• First half: cast
• Second half: custom orthosis

**\uD83D\uDCDE URGENT Orthopedic Referral (24-48h):**
• All lunate body fractures (high AVN risk)
• Close monitoring for signs of AVN on follow-up imaging

**Pitfall:** Missing lunate fracture on initial X-rays → late AVN and collapse [7][12]`,recommendation:"Long arm thumb spica × 10-12 weeks. URGENT orthopedic referral (24-48h) for all lunate fractures due to high AVN risk. Consider MRI if clinical suspicion despite negative X-rays.",citation:[7,12],next:"wrist-splinting"},{id:"wrist-hamate",type:"result",module:2,title:"Hamate Fracture Management",body:`**Hook of Hamate Fracture (Most Common Hamate Injury)**

**Mechanism:**
• Direct blow to hypothenar eminence
• Common in racquet sports, baseball, golf ("grip injuries")

**Clinical Presentation:**
• Hypothenar pain and tenderness
• Pain with resisted finger flexion (FDP to ring/small fingers)
• May have ulnar nerve symptoms (paresthesias in ring/small fingers)

**Imaging Challenge:**
• **Standard wrist views often MISS hook fractures**
• **Carpal tunnel view (skyline view)** — hand supinated, wrist hyperextended
• **CT scan for confirmation** (gold standard)

**Complications if Missed:**
• Non-union → chronic pain, weak grip
• Flexor tendon rupture (FDP)
• Ulnar nerve injury

**Management:**
• **Non-displaced fractures:** Short arm cast × 6 weeks
• **Displaced or symptomatic non-unions:** Often require surgical excision

**Body Fractures:**
• Less common
• Higher energy mechanism
• May be associated with CMC joint disruption
• Requires orthopedic consultation

**\uD83D\uDCDE Orthopedic Referral:**
• **Routine (3-7 days):** Suspected or confirmed hook fractures
• Surgical excision often preferred over prolonged immobilization

**Clinical Pearl:** High index of suspicion in athletes with hypothenar pain + grip weakness. Standard X-rays inadequate — get carpal tunnel view or CT [7][13]`,recommendation:"High clinical suspicion in athletes with hypothenar pain. Carpal tunnel view or CT for diagnosis (standard X-rays miss it). Short arm cast × 6 weeks for non-displaced. Routine ortho referral; surgical excision often needed.",citation:[7,13],next:"wrist-splinting"},{id:"wrist-peri-lunate",type:"info",module:3,title:"Perilunate vs Lunate Dislocation",body:`**Two stages of the same injury spectrum:**

**1. Perilunate Dislocation:**
• Carpus (capitate + distal row) dislocates **dorsally**
• Lunate maintains normal relationship with radius
• **Lateral X-ray:** Lunate aligned with radius, capitate displaced dorsally

**2. Lunate Dislocation (More Severe):**
• Lunate dislocates **volarly** (rotates into carpal tunnel)
• "Spilled teacup" sign on lateral view
• **Lateral X-ray:** Lunate tilted volar, loss of relationship with radius

**Mechanism:**
• High-energy hyperextension injury (FOOSH with ulnar deviation)
• MVA, fall from height
• Progressive perilunate instability (Mayfield classification)

**\uD83D\uDEA8 ACUTE CARPAL TUNNEL SYNDROME:**
• **15-50% of cases**
• Median nerve compressed by displaced lunate or hematoma
• Paresthesias in thumb, index, middle, radial half of ring finger
• **Resolve in 92% after reduction**

**Associated Injuries:**
• Trans-scaphoid perilunate fracture-dislocation (scaphoid fracture + dislocation)
• Other carpal fractures

**⚠️ REDUCE EMERGENTLY** to decompress median nerve and restore vascular supply [14][15][16]`,citation:[14,15,16],next:"wrist-peri-reduce",summary:"Perilunate: capitate dorsal; lunate dislocation: lunate volar into carpal tunnel; 15-50% acute CTS — reduce emergently",safetyLevel:"critical"},{id:"wrist-peri-reduce",type:"result",module:3,title:"Perilunate/Lunate Reduction Technique",body:`**Tavernier Method for ED Reduction:**

**Pre-Reduction:**
• Procedural sedation (required)
• Neurovascular documentation (especially median nerve)
• Assistant for countertraction

**Reduction Steps:**
1. **Finger trap traction × 10 minutes** with elbow flexed 90°
2. After distraction, **release traction**
3. **Extend wrist** while stabilizing lunate on volar aspect with thumb
4. **Gradually flex wrist** to allow capitate to reduce into lunate concavity
5. **Push lunate dorsally** while flexing wrist
6. **Return to neutral position**
7. Maintain reduction while applying splint

**Alternative Technique (if finger traps unavailable):**
• Assistant applies longitudinal traction
• Operator extends wrist maximally
• Apply pressure to capitate dorsally while pushing lunate volarly
• Gradually flex wrist into neutral

**Success Rate:** >80% ED closed reduction success

**Post-Reduction:**
• **Dorsal short arm thumb spica** in neutral position
• Post-reduction films (PA and lateral)
• Reassess median nerve function
• **Median nerve symptoms resolve in 92% after reduction**

**\uD83D\uDCDE EMERGENT Orthopedic Consultation:**
• Call after successful reduction
• Most require surgical repair (ligament reconstruction, K-wire fixation)
• If irreducible in ED → urgent OR
• Acute carpal tunnel → decompress within 40 hours

**Pitfall:** Delaying reduction → increased risk of permanent median nerve injury and AVN [14][15][17]`,recommendation:"REDUCE EMERGENTLY using Tavernier method (finger traps × 10min, extend then flex wrist, push lunate dorsally). Thumb spica after reduction. Call ortho immediately — most require surgery.",citation:[14,15,17],next:"wrist-splinting"},{id:"wrist-druj",type:"result",module:4,title:"DRUJ (Distal Radioulnar Joint) Dislocation",body:`**DRUJ Dislocation — Easily Missed!**

**Types:**
• **Dorsal** (more common) — forced pronation + hyperextension
• **Volar** — forced supination injury

**Clinical Presentation:**
• Ulnar-sided wrist pain
• **Dorsal dislocation:** Prominent ulnar head dorsally
• **Volar dislocation:** Absent ulnar head prominence
• Limited/painful forearm rotation (pronation/supination)
• Often subtle → frequently missed

**Imaging:**
• **True lateral wrist radiograph** essential
• Compare DRUJ relationship bilaterally
• **CT for subtle cases**

**\uD83D\uDEA8 ASSOCIATED WITH:**
• Distal radius fractures (Galeazzi fracture-dislocation)
• Ulnar styloid base fractures (>2mm displacement disrupts TFCC)
• **Always assess DRUJ with ANY distal radius or ulnar fracture**

**Reduction Technique:**

**Dorsal Dislocation:**
1. Elbow at 90° flexion
2. Apply longitudinal traction
3. Direct dorsal pressure on ulnar head
4. **Fully supinate forearm** (key maneuver)
5. Feel/hear clunk as ulnar head reduces

**Volar Dislocation:**
1. Longitudinal traction
2. **Fully pronate forearm**
3. Direct pressure on ulnar head volarly

**Post-Reduction:**
• **Above-elbow cast** in position of stability
• Dorsal dislocation: **supination**
• Volar dislocation: **pronation**
• Duration: 4-6 weeks

**Stability Assessment:**
• Test stability after reduction in neutral, pronation, supination
• If unstable → may require K-wire fixation

**\uD83D\uDCDE URGENT Orthopedic Referral:**
• All DRUJ dislocations, especially if unstable or irreducible
• Associated distal radius fractures

**Pitfall:** Missing DRUJ dislocation with distal radius fracture (Galeazzi) → chronic pain, instability, limited rotation [18][19][20]`,recommendation:"Reduce with longitudinal traction + forced supination (dorsal) or pronation (volar). Above-elbow cast in position of stability × 4-6 weeks. URGENT ortho referral, especially if unstable. Always check DRUJ with distal radius fractures.",citation:[18,19,20],next:"wrist-splinting"},{id:"wrist-ligament",type:"question",module:4,title:"Wrist Ligament Injury Type",body:`**Two major ligamentous injuries:**

**1. Scapholunate Dissociation**
• Disruption of scapholunate interosseous ligament
• Radial-sided wrist pain
• "Terry Thomas sign" (gap >5mm on PA X-ray)
• Progressive SLAC wrist if untreated

**2. TFCC (Triangular Fibrocartilage Complex) Tear**
• Ulnar-sided wrist pain
• Clicking with forearm rotation
• Associated with DRUJ instability
• Often requires MRI or arthroscopy for diagnosis

Both can be occult on plain films. Clinical suspicion guides management [21][22]`,options:[{label:"Scapholunate dissociation (radial pain, widened gap)",description:"",next:"wrist-sl-dissoc"},{label:"TFCC tear (ulnar pain, clicking, DRUJ instability)",description:"",next:"wrist-tfcc"}],citation:[21,22],summary:"Scapholunate: radial pain, Terry Thomas sign >5mm gap; TFCC: ulnar pain, clicking with rotation"},{id:"wrist-sl-dissoc",type:"result",module:4,title:"Scapholunate Dissociation Management",body:`**Scapholunate Dissociation = Disruption of SL Interosseous Ligament**

**Mechanism:** Forceful wrist hyperextension in ulnar deviation (FOOSH)

**Clinical Presentation:**
• Radial-sided wrist pain
• Tenderness over scapholunate interval (1cm distal to Lister tubercle)
• **Watson test (scaphoid shift test):** Clunk/pain with scaphoid displacement
• Weakened grip strength

**Imaging:**
• **PA radiograph:**
  - **Scapholunate gap ≥5mm** ("Terry Thomas sign" or "David Letterman sign")
  - Normal gap: ≤2mm
  - **Clenched fist PA view** accentuates gap

• **Lateral radiograph:**
  - Scapholunate angle >70° (normal: 30-60°)
  - **DISI pattern** (dorsal intercalated segment instability) — lunate tilts dorsally

• **MRI:** Useful preliminary diagnostic tool (shows ligament disruption)
• **Wrist arthroscopy:** Gold standard

**Complications if Untreated:**
• Progressive carpal instability
• **SLAC wrist** (scapholunate advanced collapse) — severe degenerative arthritis

**Emergency Management:**
1. Thumb spica splint
2. Analgesia
3. **URGENT hand specialist referral (24-48h)**

**Surgical Timing:**
• **Acute injuries (<6 weeks):** Primary ligament repair possible
• **Chronic injuries:** More complex reconstruction required
• Best outcomes with early intervention

**\uD83D\uDCDE URGENT Orthopedic Referral (24-48h):**
• All suspected or confirmed scapholunate dissociations
• Time-sensitive — early surgery improves outcomes

**Pitfall:** Dismissing as "wrist sprain" → progressive arthritis and disability [21][23][24]`,recommendation:"Thumb spica splint. URGENT hand specialist referral (24-48h). Surgical repair within 6 weeks for best outcomes. Do not dismiss as simple sprain — risk of SLAC wrist.",citation:[21,23,24],next:"wrist-splinting"},{id:"wrist-tfcc",type:"result",module:4,title:"TFCC Tear Management",body:`**Triangular Fibrocartilage Complex (TFCC) Tear**

**Anatomy:** TFCC = fibrocartilaginous disc + ulnar collateral ligament + ECU subsheath + radioulnar ligaments

**Mechanism:**
• **Acute:** FOOSH, axial loading with pronation/ulnar deviation
• **Degenerative:** Chronic overload, positive ulnar variance

**Classification:**
• **Class 1:** Traumatic (1A-D)
• **Class 2:** Degenerative (2A-E)

**Clinical Presentation:**
• Ulnar-sided wrist pain
• Clicking/popping with forearm rotation
• Point tenderness between pisiform and ulnar head
• **TFCC compression test:** Pain with ulnar deviation + axial loading
• **Ulnar grind test:** Pain with passive pronation/supination

**Associated Injuries:**
• DRUJ instability (common)
• Lunotriquetral ligament tear
• Ulnar styloid fractures (base fractures disrupt TFCC attachment)

**Imaging:**
• Plain X-rays: Often normal (diagnoses exclusion, ulnar variance)
• **MRI:** Useful preliminary diagnostic tool (shows TFCC tear)
• **Wrist arthroscopy:** Gold standard for diagnosis and treatment

**Emergency Management:**
1. Splint immobilization (ulnar gutter or sugar tong)
2. Rest, ice, NSAIDs
3. Activity modification

**Conservative Treatment Trial:**
• Splinting × 3-6 weeks
• Physical therapy
• NSAIDs
• Many improve without surgery

**\uD83D\uDCDE Orthopedic Referral:**
• **URGENT (24-48h):** DRUJ instability present
• **Routine (1-2 weeks):** Failed conservative treatment, mechanical symptoms (clicking, locking)
• **Consider surgical referral:** Persistent symptoms after 3-6 weeks conservative treatment

**Surgical Options:**
• Arthroscopic debridement (peripheral tears)
• TFCC repair (central tears in young patients)
• Ulnar shortening (if positive ulnar variance)

**Prognosis:** Variable. Peripheral tears heal better than central tears. Many respond to conservative treatment [22][25][26]`,recommendation:"Ulnar gutter splint. Trial of conservative treatment × 3-6 weeks (splint, NSAIDs, rest). URGENT ortho if DRUJ unstable. Routine ortho if failed conservative treatment or mechanical symptoms. Many improve without surgery.",citation:[22,25,26],next:"wrist-splinting"},{id:"wrist-imaging",type:"info",module:5,title:"Wrist Imaging Approach",body:`**Standard Wrist Series:**
• PA (posteroanterior)
• Lateral (true lateral, not oblique)
• Oblique

**Special Views:**
• **Scaphoid view:** PA with ulnar deviation + slight supination (for suspected scaphoid fracture)
• **Carpal tunnel view:** Wrist hyperextended, hand supinated (for hook of hamate)
• **Clenched fist PA:** Accentuates scapholunate dissociation

**Systematic Review:**

**PA View:**
1. **Carpal arcs:** Three smooth curves (proximal carpal row, distal carpal row, distal carpal articular surfaces)
   - Disruption suggests dislocation
2. **Scapholunate gap:** Normal ≤2mm; ≥5mm = dissociation
3. **Carpal alignment:** Lunate should be quadrilateral (triangular = dislocation)
4. **Fracture lines**

**Lateral View:**
1. **Lunate alignment:** Lunate should articulate with radius ("cup of radius")
   - Volar tilt = lunate dislocation ("spilled teacup")
2. **Capitate-lunate-radius alignment:** Should form straight line
   - Capitate displaced dorsally = perilunate dislocation
3. **Scapholunate angle:** Normal 30-60°; >70° = dissociation/DISI
4. **DRUJ relationship:** Ulnar head should align with sigmoid notch of radius

**⚠️ ALWAYS ASSESS:**
• **DRUJ on lateral view** (easily missed with distal radius fractures)
• **Radial head-capitellum alignment** (if ulnar shaft fracture present → rule out Monteggia)

**Advanced Imaging Indications:**
• **MRI:** Suspected occult scaphoid or lunate fracture (3-5 days if initial X-rays negative), ligament tears, AVN
• **CT:** Immediate triage for scaphoid fractures, complex carpal fractures, surgical planning, hook of hamate
• **Wrist arthroscopy:** Gold standard for ligament injuries [2][27]`,citation:[2,27],next:"wrist-splinting",summary:"PA + lateral + oblique standard; scaphoid view with ulnar deviation; always check DRUJ on lateral and carpal arcs on PA"},{id:"wrist-splinting",type:"info",module:5,title:"Wrist Splinting Techniques",body:`**Four Main Splint Types:**

**1. Volar Splint**
• **Indications:** Carpal fractures (except scaphoid), soft tissue injuries, stable distal radius
• **Position:** Wrist 20° extension
• **Coverage:** Volar forearm from proximal forearm to just proximal to MCP joints
• **Advantage:** Allows thumb motion

**2. Sugar Tong Splint**
• **Indications:** Acute distal radius fractures, distal ulna fractures
• **Position:** Forearm neutral rotation, wrist neutral to 10-20° extension, elbow 90°
• **Coverage:** U-shaped from dorsal MCPs, along dorsal forearm, around elbow, along volar forearm to volar MCPs
• **Advantage:** Limits forearm rotation (pronation/supination)

**3. Thumb Spica Splint**
• **Indications:** **Scaphoid fractures** (confirmed or suspected), first metacarpal fractures, de Quervain tenosynovitis
• **Position:** Forearm neutral, wrist extended 20-30°, thumb in "soda can" grasp position
• **Coverage:** Radial forearm to just past thumb IP joint
• **Critical:** Immobilize thumb IP joint (some protocols allow IP free for distal pole scaphoid)
• **⚠️ Use for ALL suspected scaphoid fractures** (even if X-rays negative)

**4. Ulnar Gutter Splint**
• **Indications:** 4th/5th metacarpal fractures, ulnar-sided wrist injuries, ulnar styloid fractures
• **Position:** Wrist neutral to slight extension, slight ulnar deviation
• **Coverage:** Ulnar forearm to fingertips of 4th and 5th digits
• **Position:** MCP 70-90° flexion, PIP/DIP slight flexion

**Post-Splint Check:**
• Capillary refill <2 seconds
• Sensation intact (median, radial, ulnar distributions)
• Finger movement (flexion/extension)
• No excessive tightness or pressure points

**Splinting Pearls:**
• Apply over stockinette + padding (especially bony prominences)
• Plaster: 8-10 layers; fiberglass: 3-4 layers
• Splint should cover 1/2 to 2/3 circumference (not circumferential)
• Edges smooth and rolled to prevent skin irritation [2][28][29][30]`,citation:[2,28,29,30],next:"wrist-complications",summary:"Sugar tong for distal radius; thumb spica for scaphoid (even if XR negative); ulnar gutter for 4th/5th MC"},{id:"wrist-complications",type:"info",module:6,title:"Wrist Injury Complications",body:`**1. Acute Carpal Tunnel Syndrome**
• **Incidence:** Up to 20% of wrist fractures; 15-50% of perilunate dislocations
• **Pathophysiology:** Hematoma, fracture displacement, soft tissue swelling compress median nerve
• **Presentation:** Median nerve paresthesias (thumb, index, middle, radial half ring finger), thenar weakness (late)
• **Management:** Urgent carpal tunnel decompression + fracture fixation
• **Best outcomes:** Decompression within 40 hours of symptom onset

**2. Avascular Necrosis (AVN)**
• **High-risk fractures:**
  - **Scaphoid** (especially proximal pole) — retrograde blood supply
  - **Lunate** (Kienböck disease) — tenuous retrograde blood supply
• **Prevention:** Early immobilization, appropriate splinting, close follow-up
• **Late findings:** Increased density, collapse, fragmentation on X-rays

**3. Missed Galeazzi & Monteggia Fracture-Dislocations**
• **Galeazzi:** Distal radius fracture + DRUJ dislocation
• **Monteggia:** Proximal ulna fracture + radial head dislocation
• **Why missed:** Dislocation component overlooked
• **Recognition tip:** ANY radius/ulna fracture → specifically assess DRUJ and radial head alignment
• **Consequences:** Chronic pain, malunion, instability, restricted rotation, deformity

**4. Compartment Syndrome**
• Rare but devastating
• High-energy trauma, crush injuries, vascular injury
• **5 Ps:** Pain (out of proportion, with passive stretch), Pressure, Paresthesias, Pallor, Pulselessness (late)
• **Measurement:** Compartment pressure >30 mmHg absolute or within 30 mmHg of diastolic BP
• **Management:** Emergent fasciotomy

**5. Complex Regional Pain Syndrome (CRPS)**
• Chronic complication
• Disproportionate pain, swelling, temperature changes, skin changes
• Prevention: Early mobilization when appropriate, adequate analgesia [31][32][33][34]`,citation:[31,32,33,34],next:"wrist-referral",summary:"Acute CTS up to 20% of wrist fractures; AVN risk for scaphoid/lunate; always check DRUJ with radius fractures",safetyLevel:"warning"},{id:"wrist-referral",type:"result",module:6,title:"Orthopedic Referral Guidelines",body:`**\uD83D\uDEA8 EMERGENT Referral (Immediate ED Consultation):**
• Open fractures
• Neurovascular compromise (absent pulses, motor deficit, acute carpal tunnel syndrome)
• Compartment syndrome
• Tense compartments, severe skin tenting
• All perilunate/lunate dislocations (after ED reduction attempt)
• Joint dislocation with neurovascular compromise
• Irreducible dislocations

**⚠️ URGENT Referral (24-48 Hours):**
• Intra-articular fractures with displacement
• Unstable fractures (Barton, Smith, most DRUJ dislocations)
• Scapholunate dissociation
• TFCC injury with DRUJ instability
• Fractures that lose reduction after splinting
• Scaphoid proximal pole fractures
• All lunate fractures (AVN risk)
• Post-reduction distal radius with:
  - Radial shortening >3mm
  - Dorsal tilt >10°
  - Intra-articular step-off >2mm (non-geriatric)
• Significant comminution

**\uD83D\uDCC5 ROUTINE Referral (3-7 Days):**
• Stable, minimally displaced distal radius fractures
• Non-displaced scaphoid waist/distal pole fractures
• Triquetral fractures
• Hamate fractures
• Ulnar styloid tip fractures with stable DRUJ
• Radiographic parameters outside acceptable range but stable
• Most TFCC tears (after conservative trial)

**Acceptable Radiographic Parameters for Distal Radius:**
• Radial inclination: 15-25° (normal 22-23°)
• Radial length: 9-12mm (normal 11-12mm)
• Volar tilt: 0-15° (normal 11-12°)
• Intra-articular step-off: <2mm
• Radial shortening: <3mm
• Dorsal angulation: <10°

**Discharge Instructions for All Wrist Injuries:**
• Keep splint clean and dry
• Elevate hand above heart level × 48-72 hours
• Ice 20 min q2-4h × 48 hours
• Finger ROM exercises (unless contraindicated)
• Return immediately if:
  - Increasing pain despite elevation/meds
  - Numbness/tingling
  - Fingers cold, blue, or unable to move
  - Splint too tight
  - Fever, drainage, foul odor
• Follow up with orthopedics as directed [1][2][35]`,recommendation:"Refer emergently for open fractures, neurovascular compromise, compartment syndrome, or irreducible dislocations. Urgent referral (24-48h) for unstable fractures, intra-articular displacement, scapholunate dissociation, proximal scaphoid/lunate fractures. Routine referral (3-7 days) for stable fractures within acceptable parameters.",citation:[1,2,35]}],b=["Recognition","Distal Radius","Carpal Fractures","Dislocations","Ligaments & DRUJ","Imaging & Splinting","Complications & Referral"],c=[{num:1,text:"Distal Radius Fractures. StatPearls. 2024. https://www.ncbi.nlm.nih.gov/books/NBK536916/"},{num:2,text:"Evaluation and Management of Wrist Injuries in the Urgent Care Setting. EB Medicine. June 2025. https://www.ebmedicine.net/topics/orthopedic-musculoskeletal/urgent-care-wrist-injuries"},{num:3,text:"Colles Fracture. StatPearls. 2024. https://www.ncbi.nlm.nih.gov/books/NBK553071/"},{num:4,text:"Closed reduction methods for treating distal radial fractures. PMC. 2021. https://pmc.ncbi.nlm.nih.gov/articles/PMC8728634/"},{num:5,text:"Smith Fracture. StatPearls. 2024. https://www.ncbi.nlm.nih.gov/books/NBK547714/"},{num:6,text:"Barton Fracture. StatPearls. 2024. https://www.ncbi.nlm.nih.gov/books/NBK499906/"},{num:7,text:"Carpal Bone Injuries - The Big 4. Emergency Medicine Cases. https://emergencymedicinecases.com/carpal-bone-injuries-big-4/"},{num:8,text:"Acute scaphoid fractures: guidelines for diagnosis and treatment. PMC. 2020. https://pmc.ncbi.nlm.nih.gov/articles/PMC7047900/"},{num:9,text:"CT for Triage of Suspected Scaphoid Fractures. PMC. 2008. https://pmc.ncbi.nlm.nih.gov/articles/PMC2529140/"},{num:10,text:"MRI for clinically suspected scaphoid fractures. PMC. 2022. https://pmc.ncbi.nlm.nih.gov/articles/PMC8244792/"},{num:11,text:"Triquetral fractures: a retrospective multi-centre study. AJOPS. 2025. https://ajops.com/article/33245-triquetral-fractures-a-retrospective-multi-centre-study-of-management-and-outcomes"},{num:12,text:"Carpal Fractures. OrthoPaedia. https://www.orthopaedia.com/carpal-fractures/"},{num:13,text:"Carpal Fractures in Athletes. Orthobullets. https://upload.orthobullets.com/journalclub/free_pdf/19643337_19643337.pdf"},{num:14,text:"Perilunate Dislocation Reduction Technique. PubMed. 2025. https://pubmed.ncbi.nlm.nih.gov/39949064/"},{num:15,text:"Perilunate Dislocation. PMC. 2015. https://pmc.ncbi.nlm.nih.gov/articles/PMC4321386/"},{num:16,text:"Lunate Dislocation. Core EM. https://coreem.net/core/lunate-dislocation/"},{num:17,text:"Review of Perilunate Dislocations and Acute Carpal Tunnel Syndrome. PMC. 2024. https://pmc.ncbi.nlm.nih.gov/articles/PMC12304676/"},{num:18,text:"Isolated acute dorsal DRUJ dislocation. PMC. 2022. https://pmc.ncbi.nlm.nih.gov/articles/PMC9118533/"},{num:19,text:"Distal Radioulnar Joint Instability. PMC. 2015. https://pmc.ncbi.nlm.nih.gov/articles/PMC4536508/"},{num:20,text:"Systematic Review of DRUJ Dislocation Treatment. MDPI. 2024. https://www.mdpi.com/2077-0383/13/24/7817"},{num:21,text:"Image Diagnosis: Scapholunate Dissociation. PMC. 2019. https://pmc.ncbi.nlm.nih.gov/articles/PMC6443367/"},{num:22,text:"Triangular Fibrocartilage Complex. StatPearls. 2024. https://www.ncbi.nlm.nih.gov/books/NBK537055/"},{num:23,text:"Treatment of scapholunate ligament injury. PMC. 2017. https://pmc.ncbi.nlm.nih.gov/articles/PMC5644424/"},{num:24,text:"Scapholunate Dissociation. Physiopedia. https://www.physio-pedia.com/Scapholunate_dissociation"},{num:25,text:"TFCC Tear. Cleveland Clinic. https://my.clevelandclinic.org/health/diseases/21832-triangular-fibrocartilage-complex-tear-tfcc"},{num:26,text:"Combined repair of scapholunate and TFCC lesions. PubMed. 2023. https://pubmed.ncbi.nlm.nih.gov/37227663/"},{num:27,text:"Distal Radius Fractures. Core EM. https://coreem.net/core/distal-radius-fractures/"},{num:28,text:"Wrist Splint. StatPearls. 2024. https://www.ncbi.nlm.nih.gov/sites/books/NBK557630/"},{num:29,text:"Splints and Casts: Indications and Methods. AAFP. 2009. https://www.aafp.org/pubs/afp/issues/2009/0901/p491.html"},{num:30,text:"Thumb Spica Splinting. StatPearls. 2024. https://www.ncbi.nlm.nih.gov/books/NBK538525/"},{num:31,text:"Incidence of Carpal Tunnel Syndrome after Distal Radius Fracture. PMC. 2022. https://pmc.ncbi.nlm.nih.gov/articles/PMC9678711/"},{num:32,text:"Acute Carpal Tunnel Syndrome: Early Decompression. PMC. 2023. https://pmc.ncbi.nlm.nih.gov/articles/PMC10079339/"},{num:33,text:"Orthopedic pitfalls in the ED: Galeazzi and Monteggia. PubMed. 2001. https://pubmed.ncbi.nlm.nih.gov/11326352/"},{num:34,text:"Monteggia Fractures. StatPearls. 2024. https://www.ncbi.nlm.nih.gov/books/NBK470575/"},{num:35,text:"Common Fractures of the Radius and Ulna. AAFP. 2021. https://www.aafp.org/pubs/afp/issues/2021/0315/p345.html"}];export{a as WRIST_INJURIES_NODES,b as WRIST_INJURIES_MODULE_LABELS,c as WRIST_INJURIES_CITATIONS};
