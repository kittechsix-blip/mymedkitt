import"./shared-ak41wf4b.js";var b=[{text:"Test extension strength with active ROM against gravity",nodeId:"ext-exam"},{text:"Determine zone of injury using anatomic landmarks",nodeId:"ext-zones"},{text:"Refer Zones III, VII, VIII to hand surgery (complex anatomy)",nodeId:"ext-zones"},{text:"Irrigate wound thoroughly before repair",nodeId:"ext-repair-overview"},{text:"Repair with 4-0 or 5-0 non-absorbable suture (nylon/prolene)",nodeId:"ext-repair-overview"},{text:"Use figure-of-8 or horizontal mattress for flat tendons",nodeId:"ext-repair-overview"},{text:"Splint in extension with proper position for each zone",nodeId:"ext-splint-overview"},{text:"Arrange hand surgery follow-up within 5-7 days",nodeId:"ext-splint-overview"}],a=[{id:"ext-start",type:"question",module:1,title:"Extensor Tendon Repair",body:`Extensor tendon injuries are common in the ED. Unlike flexor tendons, many extensor injuries can be definitively managed by emergency physicians with appropriate training. [1][2]

**Key Principles:**
- Extensor tendons lack true sheaths, making them prone to adhesions
- Flat, thin distal tendons are more challenging than thick proximal tendons
- Zone classification guides repair approach and referral decisions
- Up to 90% tendon laceration can preserve gravity-dependent extension - examine carefully [3]

**ED-Repairable Zones:** I, II, IV, V, VI (with conditions)
**Refer to Hand Surgery:** III, VII, VIII (complex anatomy)`,citation:[1,2,3],options:[{label:"Physical Examination",description:"Assessment techniques for extensor injury",next:"ext-exam"},{label:"Zone Classification",description:"Zones I-VIII with anatomic landmarks",next:"ext-zones"},{label:"Repair Techniques",description:"Suture methods by zone",next:"ext-repair-overview"},{label:"Splinting Protocols",description:"Immobilization by zone",next:"ext-splint-overview"}],summary:"ED-repairable zones: I, II, IV, V, VI. Refer zones III, VII, VIII to hand surgery"},{id:"ext-exam",type:"info",module:2,title:"Physical Examination",body:`**Preparation**
- Adequate lighting and analgesia (digital or regional block)
- Hemostasis: Penrose drain wrap for digit; BP cuff at 260 mmHg for hand/forearm [4]
- Examine through full ROM - position at time of injury may differ from presentation

**Key Assessment Steps:**

1. **Digital Cascade Assessment**
   - Compare resting posture to contralateral hand
   - Loss of normal cascade = tendon injury

2. **Active Extension Testing**
   - Test extension at each joint (DIP, PIP, MCP) in isolation
   - Test against resistance - partial injuries may have weak extension
   - Juncturae tendinae allow MCP extension despite single EDC laceration

3. **Elson Test (Central Slip Injury - Zone III)**
   - Flex PIP to 90 degrees over table edge
   - Ask patient to extend against resistance
   - Positive: rigid DIP (lateral bands compensating) or inability to extend DIP
   - Tests central slip integrity

4. **Drop Finger Test**
   - Patient cannot maintain active extension of digit
   - Pathognomonic for complete tendon disruption

5. **Wound Exploration**
   - Extend wounds if needed to visualize tendon
   - Examine with finger in position it was at time of injury
   - Look for partial lacerations (>50% requires repair)`,citation:[3,4,5],images:[{src:"images/extensor-tendon/elson-test.png",alt:"Elson test for central slip injury: PIP flexed 90 degrees over table edge, testing DIP extension",caption:"Elson test: Positive if DIP is rigid during attempted PIP extension (lateral band compensation)"}],next:"ext-exam-pearls",summary:"Test extension against resistance at each joint — 90% laceration can still allow gravity extension",safetyLevel:"warning"},{id:"ext-exam-pearls",type:"info",module:2,title:"Examination Pearls",body:`**Critical Pitfalls:**

- **Up to 90% tendon laceration can still allow gravity-dependent extension** - always test against resistance [3]
- **Position of injury matters** - examine with joint in the position it was when injured
- **Zone V over MCP** - treat as human bite until proven otherwise ("fight bite")

**When to Suspect Partial Injury:**
- Pain with extension against resistance
- Weak extension compared to contralateral side
- Visible tendon damage on wound exploration

**Repair Thresholds:**
| Injury | Management |
|--------|------------|
| <50% tendon | Splint x 6 weeks |
| >50% tendon | Surgical repair (ED or OR) |
| Complete laceration | Surgical repair |

**Imaging:**
- X-ray to rule out fracture/foreign body
- High-resolution ultrasound more accurate than exam or MRI for detecting tendon injury [6]
- MRI rarely needed in acute setting`,citation:[3,5,6],next:"ext-start",summary:"Zone V over MCP = fight bite until proven otherwise. Always test against resistance, not just gravity",skippable:!0,safetyLevel:"warning"},{id:"ext-zones",type:"question",module:3,title:"Zone Classification (Kleinert-Verdan)",body:`The dorsum of hand, wrist, and forearm are divided into **8 zones** (I-VIII). Odd numbers overlie joints; even numbers are between joints. [1][3]

**Thumb has separate classification (TI-TV)** - generally parallels finger zones.

| Zone | Location | Key Structures |
|------|----------|----------------|
| I | DIP joint to fingertip | Terminal tendon |
| II | Middle phalanx | Lateral bands |
| III | PIP joint | Central slip |
| IV | Proximal phalanx | Broad expansion |
| V | MCP joint | Sagittal bands |
| VI | Dorsum of hand | Juncturae |
| VII | Wrist/retinaculum | Extensor retinaculum |
| VIII | Distal forearm | Muscle-tendon junction |

**Select a zone for details:**`,citation:[1,3,7],calculatorLinks:[{id:"extensor-zone-guide",label:"Zone Quick Reference"}],images:[{src:"images/extensor-tendon/zone-classification.png",alt:"Dorsal hand and wrist colored by extensor zone I through VIII, with thumb zones TI to TIV",caption:"Extensor zones: odd zones lie over joints (I DIP, III PIP, V MCP, VII wrist), even zones between joints. On this picture the finger bands sit too far distal (zone I is drawn over the nail).",uncapped:!0}],options:[{label:"Zone I (DIP) - Mallet",description:"Terminal tendon injuries",next:"ext-zone-1"},{label:"Zone II (Middle Phalanx)",description:"Lateral band injuries",next:"ext-zone-2"},{label:"Zone III (PIP) - Boutonniere",description:"Central slip injuries",next:"ext-zone-3"},{label:"Zone IV (Proximal Phalanx)",description:"Extensor expansion",next:"ext-zone-4"},{label:"Zone V (MCP)",description:"Fight bites, sagittal band",next:"ext-zone-5"},{label:"Zones VI-VIII",description:"Hand, wrist, forearm",next:"ext-zone-6-8"}],summary:"Odd zones overlie joints, even zones between joints — classification guides repair and referral"},{id:"ext-zone-1",type:"info",module:3,title:"Zone I - Mallet Finger",body:`**Anatomy:** DIP joint to fingertip. Terminal extensor tendon inserts on distal phalanx.

**Mechanism:**
- Closed: Forced flexion of extended DIP (ball striking fingertip)
- Open: Laceration over dorsal DIP

**Presentation:**
- Flexion deformity at DIP (cannot actively extend)
- "Dropped" fingertip

**Classification:**
- Type I: Closed, no fracture (most common)
- Type II: Open laceration
- Type III: Open with skin loss
- Type IV: Fracture (A: pediatric, B: <50% articular, C: >50% articular)

**ED Management:**

**Closed (Type I):**
- Stack splint (aluminum) x 8 weeks continuous, then 2 weeks night splinting [8]
- DIP in slight hyperextension (0-10 degrees)
- PIP FREE - prevents stiffness
- Must maintain extension 100% of the time - any flexion restarts the clock
- Even delayed splinting (weeks) can be effective

**Open (Type II-III):**
- Dermatotenodesis technique or figure-of-8 suture
- Stack splint post-repair

**With Fracture (Type IV):**
- <50% articular, no subluxation: Splint
- >50% articular or volar subluxation: Hand surgery referral`,citation:[1,3,8],images:[{src:"images/extensor-tendon/mallet-finger.png",alt:"Opened finger showing a torn extensor tendon with frayed ends near the distal joint",caption:"Mallet finger: terminal tendon disrupted at the DIP, so the fingertip rests flexed; treatment is continuous DIP extension splinting x 8+ weeks. The picture shows the torn tendon in an opened finger, not the drooping fingertip."}],next:"ext-zones",summary:"Mallet finger: stack splint DIP in hyperextension x 8 weeks continuous — PIP must be free",skippable:!0},{id:"ext-zone-2",type:"info",module:3,title:"Zone II - Middle Phalanx",body:`**Anatomy:** Lateral bands merge with central slip contribution at middle phalanx level.

**ED Management:**

**Partial Laceration (<50%):**
- Wound care
- Splint in extension x 3-4 weeks
- Hand surgery follow-up

**Complete or >50% Laceration:**
- May repair in ED
- Figure-of-8 sutures with 4-0 or 5-0 non-absorbable braided suture
- Avoid shortening - can cause extension lag
- Splint DIP in slight extension

**Pearls:**
- Tendons thin at this level - may not hold core sutures well
- Use horizontal mattress or figure-of-8 rather than Kessler
- Extension splint x 6 weeks post-repair`,citation:[1,5,9],next:"ext-zones",summary:"Zone II: figure-of-8 sutures for >50% laceration, splint DIP in extension x 6 weeks",skippable:!0},{id:"ext-zone-3",type:"info",module:3,title:"Zone III - Boutonniere (Central Slip)",body:`**Anatomy:** Central slip inserts at base of middle phalanx. Lateral bands pass on either side.

**REFER TO HAND SURGERY** - Complex anatomy beyond ED scope [4][5]

**Why Zone III is Complex:**
- Intricate interaction of central slip, lateral bands, and lumbrical insertion
- Missed injuries lead to boutonniere deformity
- Repair requires precise reconstruction to prevent deformity

**Boutonniere Deformity (if missed/undertreated):**
- PIP flexion + DIP hyperextension
- Lateral bands migrate volar to PIP axis
- Develops over days-weeks after injury

**Closed Injuries:**
- Splint PIP in full extension x 6 weeks
- Leave DIP free (active flexion exercises prevent lateral band adhesion)
- Prolonged night splinting x 6 more weeks

**Open Injuries:**
- Irrigate, debride, loosely close skin
- Splint in extension
- Hand surgery follow-up within 3-5 days for operative repair

**Elson Test Reminder:**
- Flex PIP 90 degrees over table edge
- Positive: DIP rigid during attempted PIP extension`,citation:[3,4,5,10],images:[{src:"images/extensor-tendon/boutonniere.png",alt:"Finger shown in cutaway with the PIP joint flexed and the torn central slip labeled",caption:"Boutonniere deformity: PIP flexion with DIP hyperextension, the result of an untreated central slip injury at Zone III. The picture shows the torn central slip and the flexed PIP; the DIP hyperextension is not drawn."}],next:"ext-zones",summary:"Zone III (boutonniere): REFER to hand surgery — missed injuries cause PIP flexion + DIP hyperextension",safetyLevel:"warning"},{id:"ext-zone-4",type:"info",module:3,title:"Zone IV - Proximal Phalanx",body:`**Anatomy:** Broad extensor expansion with contributions from intrinsic muscles.

**ED Management:**

**May repair in ED** - relatively straightforward anatomy [4][5]

**Partial (<50%):**
- Splint x 3-4 weeks
- Hand therapy follow-up

**Complete or >50%:**
- Modified Kessler or Bunnell stitch with 4-0 or 5-0 non-absorbable
- Can use 2 figure-of-8 sutures side-by-side for broad tendon
- Volar splint with wrist 30-45 degrees extension
- MCP neutral, PIP/DIP free

**Splinting Position:**
- Wrist: 30-45 degrees extension
- MCP: neutral to slight flexion
- IP joints: free for motion

**Follow-up:**
- Hand surgery within 7 days
- Hand therapy for early mobilization protocols`,citation:[4,5,9],next:"ext-zones",summary:"Zone IV: modified Kessler or Bunnell stitch — wrist 30-45 ext, MCP neutral splint x 6 weeks",skippable:!0},{id:"ext-zone-5",type:"info",module:3,title:"Zone V - MCP Joint",body:`**CRITICAL: Treat as human bite until proven otherwise** [4][5]

**Anatomy:** Sagittal bands stabilize extensor tendon over MCP. EDC, EIP, EDM present.

**Fight Bite Protocol (Any laceration over MCP from punch):**
1. X-ray for tooth fragment, fracture, air in joint
2. Copious irrigation - at least 500 mL saline
3. Wound exploration - look for joint capsule violation
4. **Do NOT close primarily** - leave open
5. Antibiotics: Amoxicillin-clavulanate 875/125 mg BID x 5-7 days
6. Tetanus update if needed
7. Hand surgery follow-up within 24-48 hours

**Clean, Sharp Laceration (NOT bite):**
- May repair in ED
- Modified Kessler or Bunnell stitch with 4-0 non-absorbable
- Repair sagittal bands if lacerated (prevents subluxation)
- Splint: Wrist 45 degrees extension, MCP 20 degrees flexion

**Splinting Position for Zone V:**
- Wrist: 45 degrees extension
- MCP: 20 degrees flexion
- IP joints: free

**Sagittal Band Repair:**
- If lacerated, repair with figure-of-8 sutures
- Prevents tendon subluxation with MCP flexion`,citation:[4,5,11],images:[{src:"images/extensor-tendon/fight-bite.png",alt:"Fight bite over MCP joint with wound exploration",caption:"Fight bite: Any MCP laceration from punch is contaminated until proven otherwise"}],next:"ext-zones",summary:"Zone V MCP: ANY laceration from punch = fight bite — irrigate, do NOT close, antibiotics, hand surgery",safetyLevel:"critical"},{id:"ext-zone-6-8",type:"info",module:3,title:"Zones VI, VII, VIII",body:`**ZONE VI - Dorsum of Hand**

**May repair in ED** - often technically easy [4][5]

- Juncturae tendinae connect adjacent tendons
- Juncturae minimize tendon retraction after laceration
- Multiple tendons may be involved

**Repair:**
- Modified Bunnell stitch with 4-0 non-absorbable
- Excellent prognosis with primary repair

**Splint:** Wrist 30 degrees, MCP neutral

---

**ZONE VII - Wrist/Retinaculum**

**REFER TO HAND SURGERY** [4][5]

- Extensor retinaculum covers tendons in 6 compartments
- High risk of adhesion formation
- Retinaculum release/repair requires OR expertise
- Risk of tendon bowstringing if retinaculum not properly managed

**ED Management:**
- Irrigate, debride
- Loosely close skin
- Volar splint in extension
- Urgent hand surgery referral

---

**ZONE VIII - Distal Forearm**

**REFER TO HAND SURGERY** [4][5]

- Muscle-tendon junction (musculotendinous junction)
- Multiple tendons likely involved
- Muscle bellies require figure-of-8 mattress sutures
- Complex repair requiring OR

**ED Management:**
- Same as Zone VII
- Static immobilization: Wrist 45 degrees extension x 4-5 weeks`,citation:[4,5,9],next:"ext-zones",summary:"Zone VI: ED-repairable. Zones VII-VIII: REFER — retinaculum/muscle-tendon junction complexity",skippable:!0},{id:"ext-repair-overview",type:"question",module:4,title:"Repair Techniques Overview",body:`**General Principles** [2][9]

**Suture Selection:**
- 3-0 for tendons at hand level (Zone VI)
- 4-0 to 5-0 for finger tendons (Zones I-V)
- Braided non-absorbable (Ethibond, Ticron) preferred
- Tapered needle (avoid cutting needles)

**Surgical Field:**
- Good lighting, analgesia, tourniquet/hemostasis
- Handle tendons delicately - avoid crushing with forceps
- Minimize excessive punctures - adhesion risk
- May need to extend wound for adequate exposure

**Tendon Characteristics by Location:**
- Proximal: Round, thick - holds core sutures well
- Distal: Flat, thin - may only tolerate mattress/figure-of-8

**Repair Timing:**
- Optimal: Within 5 days (97.8% ROM vs 89.5% if >5 days) [12]
- Delayed repair feasible up to 7 days with proper wound care
- If delayed: irrigate, debride, loose skin closure, splint, hand surgery F/U

**Select a technique:**`,citation:[2,9,12],calculatorLinks:[{id:"extensor-suture-guide",label:"Suture Selection Guide"}],options:[{label:"Modified Kessler",description:"Core suture for thicker tendons",next:"ext-kessler"},{label:"Modified Bunnell",description:"Core suture alternative",next:"ext-bunnell"},{label:"Figure-of-8",description:"Versatile for thin tendons",next:"ext-figure8"},{label:"Dermatotenodesis",description:"For distal injuries (Zone I)",next:"ext-dermatotenodesis"}],summary:"Use 4-0/5-0 braided non-absorbable suture — repair within 5 days for best outcomes (97.8% ROM)"},{id:"ext-kessler",type:"info",module:4,title:"Modified Kessler Stitch",body:`**Indications:** Zones IV, V, VI - thicker tendons that hold core sutures [2][9]

**Technique:**

1. Single suture enters tendon 1/3 diameter deep, approximately 1 cm from cut end
2. Pass through lateral margin of tendon
3. Wrap around tendon
4. Re-enter perpendicular, 1-2 mm from cut end
5. Thread through tendon to exit at cut surface
6. Repeat on opposing half of tendon
7. Tie knot within repair (buried)

**Key Points:**
- Creates a locking loop configuration
- Knot buried between tendon ends
- Maintains tendon apposition without gapping
- Add epitendinous running suture for smooth gliding surface (optional in ED)

**Suture:** 4-0 braided non-absorbable (Ethibond)

**Post-Repair:**
- Verify no gap at repair site
- Test gentle passive ROM - repair should hold
- Splint in appropriate position for zone`,citation:[2,9],images:[{src:"images/extensor-tendon/kessler-stitch.png",alt:"Modified Kessler stitch technique showing locking loop configuration",caption:"Modified Kessler: Locking core suture, knot buried centrally"}],next:"ext-repair-overview",summary:"Modified Kessler: locking loop core suture for zones IV-VI, knot buried between tendon ends",skippable:!0},{id:"ext-bunnell",type:"info",module:4,title:"Modified Bunnell Stitch",body:`**Indications:** Zones V, VI - alternative core suture technique [2][9]

**Technique:**

1. Single suture enters tendon 1/3 diameter deep
2. Pass diagonally, exiting ulnar side
3. Wrap around tendon
4. Re-enter dorsally, pull through to exit radial side
5. Diagonally cross initial stitch to exit ulnar side (creates X pattern)
6. Repeat mirror image on opposite tendon end
7. Tie ends together

**Key Points:**
- Creates crisscrossing pattern within tendon
- Good purchase in flat tendons
- Slightly more tendon trauma than Kessler
- Provides strong repair

**Zone VI Specific:**
- Preferred technique for dorsal hand injuries
- 4-0 suture adequate for larger tendons at this level

**Post-Repair:**
- Splint: Wrist 30 degrees extension, MCP neutral`,citation:[2,9],images:[{src:"images/extensor-tendon/bunnell-stitch.png",alt:"Modified Bunnell stitch showing crisscross pattern",caption:"Modified Bunnell: Crisscross core suture with good tendon purchase"}],next:"ext-repair-overview",summary:"Modified Bunnell: crisscross pattern, good purchase in flat tendons — zones V-VI",skippable:!0},{id:"ext-figure8",type:"info",module:4,title:"Figure-of-8 Suture",body:`**Indications:** All zones, especially thin distal tendons (I, II, III) [2][5][9]

**Technique:**

1. Insert needle through one tendon end, approximately 3-4 mm from cut edge
2. Pass across to opposite tendon end
3. Insert through opposite tendon, same distance from edge
4. Cross back to first side, creating figure-of-8 pattern
5. Tie knot on dorsal surface or buried
6. May use 2-3 figure-of-8 sutures for broader tendons

**Advantages:**
- Simple technique familiar to ED physicians
- Works well for flat, thin tendons
- Less tendon trauma than core sutures
- Acceptable strength for zones where tendons are thin

**Zone I-II Application:**
- 5-0 suture
- 2 buried figure-of-8 sutures often sufficient

**Zone VIII (Muscle Belly):**
- Multiple figure-of-8 sutures required
- Mattress configuration through muscle

**Post-Repair:**
- Extension splint appropriate to zone`,citation:[2,5,9],images:[{src:"images/extensor-tendon/figure-8-suture.png",alt:"Figure-of-8 suture technique for extensor tendon",caption:"Figure-of-8: Simple, versatile technique for thin tendons"}],next:"ext-repair-overview",summary:"Figure-of-8: simplest technique, works for all zones especially thin distal tendons",skippable:!0},{id:"ext-dermatotenodesis",type:"info",module:4,title:"Dermatotenodesis",body:`**Indications:** Zone I (DIP) open mallet injuries [2]

**Concept:** Incorporates skin closure with tendon repair - single suture anchors skin edges while passing through dorsal tendon.

**Technique:**

1. Place 4-0 or 5-0 non-absorbable suture
2. Enter skin edge approximately 3 mm from wound
3. Pass through dorsal aspect of tendon stump
4. Continue through opposite tendon stump
5. Exit through opposite skin edge
6. Tie suture - approximates skin AND tendon

**Advantages:**
- Single suture repairs tendon and closes wound
- Useful when tendon is too thin for traditional repair
- Effective for terminal tendon at DIP level

**Post-Procedure:**
- Stack splint x 8 weeks (same as closed mallet)
- DIP in slight hyperextension
- Leave PIP free

**Alternative:** Standard figure-of-8 tendon repair + separate skin closure`,citation:[2],images:[{src:"images/extensor-tendon/dermatotenodesis.png",alt:"Dermatotenodesis technique showing skin and tendon incorporation",caption:"Dermatotenodesis: Combined skin/tendon repair for distal injuries"}],next:"ext-repair-overview",summary:"Dermatotenodesis: combined skin + tendon repair for Zone I open mallet injuries",skippable:!0},{id:"ext-splint-overview",type:"info",module:5,title:"Splinting Protocols by Zone",body:`**Splinting is Critical for Extensor Tendon Healing** [1][8][9]

| Zone | Position | Duration |
|------|----------|----------|
| I (Mallet) | DIP extension/slight hyperextension, PIP FREE | 8 wks continuous + 2 wks night |
| II | DIP extension | 6 weeks |
| III | PIP full extension, DIP FREE | 6 wks + 6 wks night |
| IV | Wrist 30-45 ext, MCP neutral | 6 weeks |
| V | Wrist 45 ext, MCP 20 flex | 6 weeks |
| VI | Wrist 30 ext, MCP neutral | 6 weeks |
| VII-VIII | Wrist 30-45 ext | 4-5 weeks |

**Key Principles:**

1. **Continuous Extension** - Any flexion at the repair site disrupts healing
2. **Free Adjacent Joints** - Prevents adhesion of uninvolved structures
3. **Compliance Critical** - Patient education essential
4. **Early Mobilization Protocols** - Available for zones 4-7 with hand therapy`,citation:[1,8,9],calculatorLinks:[{id:"extensor-splint-guide",label:"Splint Protocol Guide"}],next:"ext-splint-types",summary:"Continuous extension critical — any flexion at repair site disrupts healing and restarts the clock",safetyLevel:"warning"},{id:"ext-splint-types",type:"info",module:5,title:"Splint Types and Application",body:`**STACK SPLINT (Zone I - Mallet)**
- Aluminum finger splint
- Extends from PIP joint to nail tip
- DIP in 0-10 degrees hyperextension
- Commercial stack splints available
- CRITICAL: PIP must be FREE

**FINGER SPLINT (Zone II-III)**
- Dorsal or volar aluminum splint
- Zone II: DIP extension
- Zone III: PIP extension, DIP free
- Custom molded to digit

**VOLAR WRIST/HAND SPLINT (Zone IV-VIII)**
- Plaster or fiberglass
- Extends from forearm to MCPs or fingertips depending on zone
- Position per zone requirements

**Application Technique:**
1. Apply over stockinette and padding
2. Mold while drying for secure fit
3. Ensure appropriate joint positioning
4. Verify neurovascular status post-application
5. Provide written instructions on splint care

**Patient Instructions:**
- Keep splint DRY
- Do NOT remove splint (Zone I) or only as directed
- Any flexion at repair site restarts healing clock
- Follow-up within 7 days`,citation:[1,8,9],images:[{src:"images/extensor-tendon/stack-splint.png",alt:"Stack splint application for mallet finger",caption:"Stack splint: DIP hyperextension, PIP free. Continuous x 8 weeks."}],next:"ext-splint-early-motion",summary:"Stack splint for Zone I, finger splint for II-III, volar wrist/hand splint for IV-VIII",skippable:!0},{id:"ext-splint-early-motion",type:"info",module:5,title:"Early Motion Protocols",body:`**Static vs Dynamic vs Early Active Motion**

Research shows early controlled mobilization improves short-term outcomes compared to static immobilization. [9][12]

**Static Immobilization:**
- Traditional approach
- 64% good/excellent results
- Higher adhesion rates
- Appropriate when hand therapy not available

**Early Passive Motion (Dynamic Splinting):**
- Outrigger splint holds fingers in extension
- Allows active flexion against resistance
- Requires dedicated hand therapy
- Better outcomes but resource-intensive

**Early Active Motion (EAM):**
- Most cost-effective for Zones III-VI
- Relative motion splint: Injured finger 15-20 degrees less motion than adjacent
- 90% recovery in compliant patients
- Requires patient compliance and therapist monitoring

**ED Disposition:**
- Static splinting appropriate for ED discharge
- Early motion protocols initiated at hand therapy follow-up
- All repairs need hand surgery F/U within 7 days`,citation:[9,12],next:"ext-start",summary:"Static splinting for ED discharge — early motion protocols initiated at hand therapy follow-up",skippable:!0},{id:"ext-disposition",type:"question",module:6,title:"Disposition Decision",body:`**All extensor tendon injuries require specialist follow-up.** [4][5]

Even uncomplicated repairs need:
- Hand surgery follow-up in 7 days
- Reassessment of repair
- Skin suture removal (if applicable)
- Hand therapy referral

**Select disposition pathway:**`,citation:[4,5],options:[{label:"ED Repair Candidates",description:"When to repair and discharge",next:"ext-ed-repair"},{label:"Refer to Hand Surgery",description:"When to defer repair",next:"ext-refer"},{label:"Complications",description:"What to warn patients about",next:"ext-complications"}],summary:"ALL extensor tendon injuries need hand surgery follow-up within 7 days"},{id:"ext-ed-repair",type:"info",module:6,title:"ED Repair Candidates",body:`**Zones Appropriate for ED Repair:** [4][5]

| Zone | Condition |
|------|----------|
| I | Closed or open mallet (splint or dermatotenodesis) |
| II | >50% laceration |
| IV | Clean, sharp laceration |
| V | Clean, sharp laceration (NOT fight bite) |
| VI | Clean, any laceration |

**Prerequisites for ED Repair:**
- Adequate lighting, analgesia, tourniquet
- Appropriate suture material available
- Physician comfortable with technique
- Ability to splint appropriately
- Reliable follow-up confirmed

**Relative Contraindications:**
- Delayed presentation (>7 days) - may still attempt if wound clean
- Significant contamination
- Extensive tissue loss
- Associated fracture requiring fixation
- Tendon retraction beyond wound

**Post-Repair Instructions:**
- Tetanus update if needed
- Keep splint dry and in place
- Elevate hand above heart level
- Return for worsening pain, swelling, drainage
- Hand surgery follow-up in 7 days`,citation:[4,5],next:"ext-disposition",summary:"ED repair zones I, II, IV, V (not bite), VI — confirm adequate equipment and reliable follow-up",skippable:!0},{id:"ext-refer",type:"info",module:6,title:"Refer to Hand Surgery",body:`**Mandatory Hand Surgery Referral:** [4][5]

| Indication | Reason |
|------------|--------|
| Zone III (PIP) | Complex anatomy, boutonniere risk |
| Zone VII (Wrist) | Retinaculum management, adhesion risk |
| Zone VIII (Forearm) | Multiple structures, muscle repair |
| Fight bite (Zone V) | Contamination, infection risk |
| Open fracture | Concurrent fixation needed |
| Neurovascular injury | Multistructure repair |
| Extensive skin loss | May need grafting |
| Thumb injuries | Specialized repair |
| Elite athletes | Optimal repair critical |
| Immunocompromised | Higher infection risk |

**ED Management for Referral Cases:**

1. Irrigate thoroughly (500-1000 mL saline)
2. Debride devitalized tissue
3. Loosely approximate skin (do NOT close tightly)
4. Volar resting splint in extension
5. Antibiotics if contaminated:
   - Amoxicillin-clavulanate 875/125 mg BID x 5-7 days
6. Tetanus update
7. Urgent hand surgery follow-up (24-72 hours)

**Fight Bite - Leave Wound OPEN**`,citation:[4,5,11],next:"ext-disposition",summary:"Refer zones III, VII, VIII, fight bites, open fractures — irrigate, splint, urgent hand surgery 24-72h"},{id:"ext-complications",type:"info",module:6,title:"Complications",body:`**Common Complications by Zone** [3][9][10]

**Zone I-II:**
- Swan neck deformity (DIP hyperextension, PIP flexion)
- Mallet recurrence
- Skin ulceration from splint

**Zone III:**
- Boutonniere deformity (PIP flexion, DIP hyperextension)
- Most common long-term complication if missed/undertreated

**Zone IV-VI:**
- Adhesion formation (most common overall)
- Extensor lag
- Loss of flexion (impacts grip more than extension loss)
- Tendon rupture (0.2-1.7%)

**Zone VII-VIII:**
- Adhesions to retinaculum
- Tendon bowstringing
- Reduced ROM

**Reoperation Rates:**
- Tenolysis for adhesions: 0-17%
- Higher with static immobilization vs early motion protocols

**Prognostic Factors:**
- Repair within 5 days: 97.8% ROM vs 89.5% if >5 days [12]
- Early mobilization improves outcomes
- Patient compliance critical
- Children heal better than adults despite prolonged immobilization

**Miller Outcome Criteria:**
- Excellent: No extension lag
- Good: <10 degrees lag
- Fair: 11-45 degrees lag
- Poor: >45 degrees lag`,citation:[3,9,10,12],next:"ext-disposition",summary:"Adhesion formation most common — boutonniere deformity if Zone III missed, tendon rupture 0.2-1.7%",skippable:!0},{id:"ext-summary",type:"info",module:6,title:"Quick Reference Summary",body:`**ED Repair Decision Matrix:**

| Zone | Location | ED Repair? | Technique | Splint Position |
|------|----------|------------|-----------|------------------|
| I | DIP | Yes | Stack splint/Dermatotenodesis | DIP ext, PIP free |
| II | Mid phalanx | Yes | Figure-of-8 | DIP extension |
| III | PIP | **NO** | Refer | PIP ext, DIP free |
| IV | Prox phalanx | Yes | Kessler | Wrist 30, MCP 0 |
| V | MCP | Conditional* | Kessler/Bunnell | Wrist 45, MCP 20 |
| VI | Hand | Yes | Bunnell | Wrist 30, MCP 0 |
| VII | Wrist | **NO** | Refer | Wrist ext |
| VIII | Forearm | **NO** | Refer | Wrist ext |

*Zone V: Only if clean, sharp laceration. Fight bites require irrigation, leave open, antibiotics, referral.

**Suture Selection:**
- Hand (Zone VI): 3-0 to 4-0 braided non-absorbable
- Fingers (Zones I-V): 4-0 to 5-0 braided non-absorbable

**Universal Follow-Up:**
- ALL injuries need hand surgery F/U within 7 days
- Hand therapy referral for rehabilitation

**Timing Matters:**
- Repair within 5 days optimal
- Delayed repair up to 7 days acceptable with good wound care`,citation:[1,2,3,4,5],next:"ext-start",summary:"Quick reference: zone-by-zone repair decisions, suture selection, splint positions, and follow-up",skippable:!0}],c=a.length,d=["Overview","Examination","Zone Classification","Repair Techniques","Splinting","Disposition"],e=[{num:1,text:"Roberts JR, Hedges JR, et al. Roberts and Hedges' Clinical Procedures in Emergency Medicine. 7th ed. Elsevier; 2019. Chapter 48: Extensor and Flexor Tendon Injuries in the Hand, Wrist, and Foot."},{num:2,text:"Peterson JJ, Bancroft LW. Extensor Tendon Repair by Emergency Physicians. ACEP Now. 2023. Available at: acepnow.com/article/extensor-tendon-repair-by-emergency-physicians/"},{num:3,text:"Newport ML. Upper extremity disorders in women. Clin Orthop Relat Res. 2000;372:85-94."},{num:4,text:"Lin JC, Strauch RJ. Extensor Tendon Injuries of the Hand: Emergency Department Management. ALiEM. 2021. Available at: aliem.com/extensor-tendon-injuries-hand/"},{num:5,text:"Griffin M, Hindocha S, et al. Open Extensor Tendon Repair in the ED. Brown EM Blog. 2021. Available at: brownemblog.com/blogposts/2021/4/5/open-extensor-tendon-repair-in-the-ed"},{num:6,text:"Lee DH, Robbin ML, Galliott R, Graveman VA. Ultrasound evaluation of flexor tendon lacerations. J Hand Surg Am. 2000;25(2):236-41."},{num:7,text:"Kleinert HE, Verdan C. Report of the Committee on Tendon Injuries. J Hand Surg Am. 1983;8(5 Pt 2):794-8."},{num:8,text:"Handoll HH, Vaghela MV. Interventions for treating mallet finger injuries. Cochrane Database Syst Rev. 2004;(3):CD004574."},{num:9,text:"Collocott SJ, Kelly E. Rehabilitation Regimens Following Surgical Repair of Extensor Tendon Injuries of the Hand - A Systematic Review of Controlled Trials. J Hand Ther. 2013;26(4):269-75."},{num:10,text:"Matzon JL, Bozentka DJ. Extensor Tendon Injuries. J Hand Surg Am. 2010;35(5):854-61."},{num:11,text:"Kennedy SA, Stoll LE, Lauder AS. Human and Other Mammalian Bite Wounds of the Hand: Evaluation and Management. J Am Acad Orthop Surg. 2015;23(1):47-57."},{num:12,text:"Patillo D, Rayan GM. Open Extensor Tendon Injuries: An Epidemiologic Study. Hand Surg. 2012;17(1):37-42."}];export{c as EXTENSOR_TENDON_NODE_COUNT,a as EXTENSOR_TENDON_NODES,d as EXTENSOR_TENDON_MODULE_LABELS,b as EXTENSOR_TENDON_CRITICAL_ACTIONS,e as EXTENSOR_TENDON_CITATIONS};
