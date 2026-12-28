import type { DecisionNode } from '../../models/types.js';

export const BOXER_MODULE_LABELS = [
  "Exam",
  "Films",
  "Decide",
  "Reduce",
  "Splint"
];

export const BOXER_CRITICAL_ACTIONS = [
  {
    text: "Escalate possible fight bites and open injuries immediately.",
    nodeId: "boxer-bite"
  },
  {
    text: "Check for scissoring before choosing treatment.",
    nodeId: "boxer-rotation"
  },
  {
    text: "Reassess immediately for new pain or neurovascular change.",
    nodeId: "boxer-danger"
  }
];

export const BOXER_CITATIONS = [
  {
    num: 1,
    text: "Merck • Metacarpal neck fractures https://www.merckmanuals.com/professional/injuries-poisoning/fractures/metacarpal-neck-fractures"
  },
  {
    num: 2,
    text: "BSSH • Human and animal bites https://www.bssh.ac.uk/_userfiles/pages/files/professionals/Trauma%20standards/8%20Bites.pdf"
  },
  {
    num: 3,
    text: "NICE NG184 • Bite antibiotics https://www.nice.org.uk/guidance/ng184/chapter/Recommendations"
  },
  {
    num: 4,
    text: "Padegimas et al. • Imaging and operative indications https://pmc.ncbi.nlm.nih.gov/articles/PMC5078834/"
  },
  {
    num: 5,
    text: "StatPearls • Fifth metacarpal fracture, reduction and follow-up https://www.ncbi.nlm.nih.gov/books/NBK470428/"
  },
  {
    num: 6,
    text: "Martínez-Catalán et al. • Randomized trial, 2020 https://pubmed.ncbi.nlm.nih.gov/32718787/"
  },
  {
    num: 7,
    text: "van Aaken et al. • Multicenter randomized trial https://pubmed.ncbi.nlm.nih.gov/26559192/"
  },
  {
    num: 8,
    text: "Merck • Buddy taping technique https://www.merckmanuals.com/professional/injuries-poisoning/how-to-splint-or-immobilize-an-upper-limb/how-to-buddy-tape-fingers"
  },
  {
    num: 9,
    text: "Merck • Ulnar gutter technique https://www.merckmanuals.com/professional/injuries-poisoning/how-to-splint-or-immobilize-an-upper-limb/how-to-apply-an-ulnar-gutter-splint"
  },
  {
    num: 10,
    text: "DBTH NHS • Healing and exercises https://www.dbth.nhs.uk/wp-content/uploads/2023/08/WPR45650-Neck-of-5th-metacarpal.pdf"
  },
  {
    num: 11,
    text: "Sussex NHS • Early motion and advice https://www.uhsussex.nhs.uk/resources/neck-of-5th-metacarpal-fracture-2/"
  },
  {
    num: 12,
    text: "Kaynak et al. • Splint comparison and figures 1 and 3, CC BY 4.0 https://doi.org/10.1186/s12891-019-2556-6"
  },
  {
    num: 13,
    text: "Hellerhoff • Boxerfraktur, CC BY-SA 3.0 https://commons.wikimedia.org/wiki/File:Boxerfraktur.png"
  }
];

export const BOXER_NODES: DecisionNode[] = [
  {
    id: "boxer-exam",
    type: "question",
    module: 1,
    title: "Boxer’s fracture · Adult fifth metacarpal neck",
    body: "Remove rings. Check color, temperature, refill and sensation now. Any wound over a punched knuckle may communicate with tendon, joint or bone. Escalate immediately for a possible fight bite, open fracture, ischemia, threatened skin or compartment syndrome. [1][2]",
    citation: [
      1,
      2
    ],
    options: [
      {
        label: "Fight bite or open wound",
        next: "boxer-bite",
        urgency: "urgent"
      },
      {
        label: "Test rotation and tendons",
        next: "boxer-rotation"
      },
      {
        label: "Other injury patterns",
        next: "boxer-other"
      },
      {
        label: "Read the films",
        next: "boxer-films"
      },
      {
        label: "Assess treatment options",
        next: "boxer-decide"
      },
      {
        label: "Closed reduction",
        next: "boxer-reduce"
      },
      {
        label: "Ulnar gutter or buddy taping",
        next: "boxer-splint"
      }
    ]
  },
  {
    id: "boxer-bite",
    type: "result",
    module: 1,
    title: "Fight bite or open injury",
    body: "Ask privately about tooth contact. Examine the wound in flexion and extension because the tendon and capsule move relative to skin. Document tendon function. Obtain films for fracture, tooth fragments and gas. A normal film cannot exclude joint penetration.\n\nCover, elevate, keep NPO and call hand surgery immediately. Irrigate contaminated bite wounds with saline per hand protocol. Avoid blind probing or primary closure. Update tetanus and assess blood-borne exposure. Start antibiotics promptly per local open-fracture or human-bite protocol. For a deep fight bite cover Eikenella, streptococci, staphylococci and anaerobes. Arrange urgent surgical exploration for a suspected fight bite. Discuss IV antibiotics with hand surgery. Simple oral prophylaxis alone is inadequate for suspected deep involvement. [2][3]\n\n[Bite consult ↗](#/tree/mammalian-bite)",
    citation: [
      2,
      3
    ]
  },
  {
    id: "boxer-rotation",
    type: "question",
    module: 1,
    title: "Check rotation before the angle",
    body: "**1　Localize.** This pathway covers the adult fifth metacarpal neck. Ask timing, mechanism, hand dominance, grip demands, prior deformity and baseline function. Palpate the entire fifth ray, neighboring rays, hamate and carpometacarpal (CMC) joints. Loss of knuckle contour alone is often cosmetic.\n\n**2　Watch a slow fist.** Compare both hands. View nails end-on, then follow the fingertips toward the scaphoid tubercle. New crossing of the little finger over or under the ring finger suggests malrotation. Swelling can mimic overlap. Compare with the uninjured side and recheck after analgesia. If pain limits movement, gentle wrist extension can reveal the passive flexion cascade. Never force a fist.\n\n**3　Test function.** Before anesthesia record sensation on both sides of the digit, perfusion, active MCP extension against resistance and isolated PIP and DIP flexion. Look for extensor tendon displacement, grip block and a palpable head in the palm. Retest PIP extension with MCP flexed and extended for pseudoclawing. A painful or incomplete exam remains unresolved. [1][4][5]",
    citation: [
      1,
      4,
      5
    ],
    options: [
      {
        label: "Review films",
        next: "boxer-films"
      },
      {
        label: "Other injuries",
        next: "boxer-other"
      }
    ]
  },
  {
    id: "boxer-other",
    type: "result",
    module: 1,
    title: "Injuries that change the plan",
    body: "Base pain or CMC step-off suggests a reverse Bennett injury or CMC fracture-dislocation. Dorsal snapping and inability to initiate MCP extension suggest sagittal band disruption. A head split enters the joint. A shaft fracture tolerates less bend. Children with open physes require a pediatric pathway. None inherits the adult neck trial criteria. [4][5]",
    citation: [
      4,
      5
    ]
  },
  {
    id: "boxer-films",
    type: "question",
    module: 2,
    title: "Read all three views",
    body: "**PA, oblique and true lateral hand films.** Trace the metacarpal head, neck, shaft and base. Check adjacent fractures, MCP congruity, shortening and parallel CMC joint spaces. On the lateral, look for dorsal CMC displacement. Request a better lateral if the rays overlap. Consider CT with hand surgery for suspected occult CMC or complex articular injury. [1][4][5]",
    citation: [
      1,
      4,
      5,
      13
    ],
    options: [
      {
        label: "Measure angulation and shortening",
        next: "boxer-measure"
      },
      {
        label: "Assess treatment options",
        next: "boxer-decide"
      }
    ],
    images: [
      {
        src: "assets/boxers-fracture/neck.png",
        alt: "Frontal hand film showing a fracture immediately proximal to the fifth metacarpal head",
        caption: "Boxerfraktur • Hellerhoff • CC BY-SA 3.0 • unchanged",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Boxerfraktur.png",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        note: "Trace the little finger down the right edge. The break lies below the rounded head. This view cannot establish rotation or sagittal angulation.",
        uncapped: true
      }
    ]
  },
  {
    id: "boxer-measure",
    type: "question",
    module: 2,
    title: "Measure consistently",
    body: "The head typically tips palmward, leaving a dorsal apex. On a true lateral draw the medullary shaft axis and a second line from the fracture center to the head center. Report the smaller angle between axes, view and method. For this head-axis method, some authors subtract about 15° of native tilt. State whether corrected. Never subtract again from an already corrected report or apply that correction to a different method. [4]\n\nOblique films can overestimate bend. Compare the same projection and convention before and after reduction. If the choice hinges on a number, review images with radiology or hand surgery.",
    citation: [
      4,
      12
    ],
    options: [
      {
        label: "Assess treatment options",
        next: "boxer-decide"
      }
    ],
    images: [
      {
        src: "assets/boxers-fracture/measure.jpg",
        alt: "Two published hand radiographs with red lines across heads on the left and along the fractured metacarpal on the right",
        caption: "Kaynak et al. • Fig. 3 • CC BY 4.0 • unchanged",
        sourceUrl: "https://doi.org/10.1186/s12891-019-2556-6",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        note: "Left, compare metacarpal head height. Right, study-specific oblique angle. Do not transfer it directly to a lateral threshold.",
        uncapped: true
      }
    ]
  },
  {
    id: "boxer-decide",
    type: "question",
    module: 3,
    title: "Choose care · Adult neck injury",
    body: "Clinical checklist only. Reassess unknown findings. No automatic clearance.",
    citation: [
      1,
      2,
      4,
      5,
      6,
      7
    ],
    options: [
      {
        label: "Why 45° and 70° both appear",
        next: "boxer-angles"
      },
      {
        label: "Reduction guide",
        next: "boxer-reduce"
      },
      {
        label: "Support and follow-up",
        next: "boxer-splint"
      }
    ]
  },
  {
    id: "boxer-angles",
    type: "result",
    module: 3,
    title: "Why 45° and 70° both appear",
    body: "Merck describes less than 45° as generally acceptable in the fifth neck. Two randomized trials studied selected isolated fractures without rotation, one below 70° and another through 70°. Routine reduction and casting showed no meaningful functional advantage over early motion with buddy support in these populations. Reduction can drift. An angle alone neither mandates reduction nor guarantees safe discharge. [1][6][7]\n\nDiscuss expected knuckle flattening, cosmetic preference, pain, occupation, grip and likelihood of follow-up. Beyond trial limits, meaningful shortening, unstable comminution, extensor lag or palmar head prominence warrant individual hand assessment. [4][5]",
    citation: [
      1,
      4,
      5,
      6,
      7
    ]
  },
  {
    id: "boxer-reduce",
    type: "question",
    module: 4,
    title: "Closed reduction · Jahss maneuver",
    body: "**Confirm the indication first.** For an acute, closed, displaced neck fracture with unacceptable clinical alignment, agree on the plan with hand surgery when uncertain. New malrotation needs correction and hand review. Open injuries, threatened perfusion, fracture-dislocations or a fixed delayed deformity need urgent specialist direction. Do not delay limb-saving realignment for routine imaging. [1][4][5]",
    citation: [
      1,
      4,
      5
    ],
    options: [
      {
        label: "Prepare and anesthetize",
        next: "boxer-prep"
      },
      {
        label: "90–90 technique",
        next: "boxer-jahss"
      },
      {
        label: "Stop and reassess",
        next: "boxer-stop"
      },
      {
        label: "When fixation enters the discussion",
        next: "boxer-fix"
      }
    ]
  },
  {
    id: "boxer-prep",
    type: "question",
    module: 4,
    title: "Preparation and analgesia",
    body: "Discuss pain, loss of reduction, persistent deformity, stiffness, neurovascular injury and possible fixation. Confirm side, document rotation and neurovascular status, review films, obtain consent and have an assistant prepare the gutter. Provide analgesia. A trained operator may use a sterile hematoma block through intact skin or an ulnar nerve block. Check cumulative local anesthetic exposure. Verify anesthesia before proceeding. Use monitored procedural sedation only with appropriate personnel and rescue equipment. [1][5]",
    citation: [
      1,
      4,
      5
    ],
    options: [
      {
        label: "Jahss technique",
        next: "boxer-jahss"
      }
    ]
  },
  {
    id: "boxer-jahss",
    type: "question",
    module: 4,
    title: "Jahss · Use the proximal phalanx",
    body: "1. **Support the shaft.** Rest the forearm on a firm surface. Stabilize proximal to the break and identify the dorsal apex and displaced head.\n\n2. **Flex the small-finger MCP and PIP to about 90°.** This brings the proximal phalanx into position to transmit pressure to the head. Protect the adjacent digits.\n\n3. **Drive the head dorsally.** With broad contact on the flexed PIP, press along the long axis of the proximal phalanx toward the MCP. The head moves toward the back of the hand. Do not pull on the fingertip or hyperextend the MCP.\n\n4. **Counter the apex.** Simultaneously apply controlled palmward pressure over the dorsal fracture apex while stabilizing the shaft. Correct rotation gently under direct observation of the finger cascade. Avoid focal pressure on tenuous skin.\n\n5. **Release gradually.** Assess stability as the finger comes out of the maneuver. Do not splint in a clenched fist. [4][5]\n\n[Jahss maneuver • JBJS figure 13 ↗](https://pmc.ncbi.nlm.nih.gov/articles/PMC6145626/#fig13)\n\nOnline surgical example. Focus on hand positioning. Pin fixation is an operative procedure.",
    citation: [
      1,
      4,
      5
    ],
    options: [
      {
        label: "Reassess",
        next: "boxer-stop"
      }
    ]
  },
  {
    id: "boxer-stop",
    type: "question",
    module: 4,
    title: "Stop and reassess",
    body: "Stop for unexpected resistance, escalating pain, skin compromise, new sensory loss or perfusion change. Recheck circulation and sensation immediately. No repeated forceful attempts. Persistent crossing, instability or a blocked reduction needs hand surgery. [4][5]\n\nRecheck the active cascade and extension when feasible. Hold correction during gutter placement. Repeat radiographs in the splint and document alignment, skin and post-splint neurovascular findings. A straight film cannot clear clinical malrotation.",
    citation: [
      1,
      4,
      5
    ],
    options: [
      {
        label: "Apply support",
        next: "boxer-splint"
      }
    ]
  },
  {
    id: "boxer-fix",
    type: "result",
    module: 4,
    title: "Operative considerations",
    body: "Hand surgery may use percutaneous wires, intramedullary fixation or plate and screws for selected irreducible, unstable, multiple or joint-involving injuries. Balance stability and early motion against pin infection, hardware irritation, tendon adhesion and stiffness. [4]",
    citation: [
      1,
      4,
      5
    ]
  },
  {
    id: "boxer-splint",
    type: "question",
    module: 5,
    title: "Ulnar gutter · Digits 4 and 5",
    body: "Use after reduction, when additional protection or pain control is needed, or pending specialist review. Allow for swelling. [5][9]\n\n• Wrist extension **10–20°**\n• MCP flexion **70–90°**\n• PIP and DIP in slight flexion\n\n**Hold the MCP joints flexed as the slab sets.** This maintains collateral ligament length. Keep IP joints near straight with slight flexion in this ED technique. Leave the thumb, index, middle finger and elbow mobile.",
    citation: [
      5,
      9,
      12
    ],
    options: [
      {
        label: "New pain, cold digits or numbness",
        next: "boxer-danger",
        urgency: "urgent"
      },
      {
        label: "Build and mold the gutter",
        next: "boxer-build"
      },
      {
        label: "Stable injury · Buddy taping",
        next: "boxer-buddy"
      },
      {
        label: "Functional support",
        next: "boxer-functional"
      },
      {
        label: "Before discharge",
        next: "boxer-check"
      },
      {
        label: "Follow-up and motion",
        next: "boxer-follow"
      }
    ],
    images: [
      {
        src: "assets/boxers-fracture/ulnar-gutter.jpg",
        alt: "Two clinical views of an ulnar gutter enclosing ring and little fingers and extending along the forearm",
        caption: "Kaynak et al. • Fig. 1 • CC BY 4.0 • unchanged",
        sourceUrl: "https://doi.org/10.1186/s12891-019-2556-6",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        note: "Coverage example only. The study used 30° wrist extension and straight PIPs. For this ED technique use wrist extension 10–20°, MCP flexion 70–90° and slight IP flexion. Keep fingertips visible.",
        uncapped: true
      }
    ]
  },
  {
    id: "boxer-build",
    type: "question",
    module: 5,
    title: "Build and mold the gutter",
    body: "1. Remove jewelry. Inspect skin, cover wounds and document perfusion, sensation and motor function. Choose a slab wide enough to cradle both digits dorsally and palmarly without meeting around the radial side.\n\n2. Dry-fit from the ring and small finger DIP region along the ulnar border to mid-forearm. Extend stockinette and padding past both ends. Pad between digits 4 and 5 and cushion the ulnar styloid, metacarpal head and edges.\n\n3. Wrap padding from distal to proximal with half overlap. Smooth folds. Use 8–10 layers for single-roll plaster or follow the prefabricated product instructions. Wet with lukewarm water. Squeeze gently. Avoid hot water and excess thickness.\n\n4. Form a U around the little-finger border, with leaves supporting the palm and dorsum. Fold padding over edges. Secure distally to proximally with half-overlapping elastic wrap under minimal tension.\n\n5. Maintain position with an assistant. Mold with broad palms. For a reduced dorsal apex, support the head and proximal shaft from the palm side with broad opposing support dorsally at the apex. Avoid indentations and focal pressure. Do not let the MCP joints straighten as the material sets.\n\n6. Once firm, inspect edges and accessible nail alignment. Compare color, warmth, refill and sensation with baseline. Check motion in free joints. Obtain post-reduction films. Never assume a numb finger is simply the block.",
    citation: [
      9,
      12
    ],
    options: [
      {
        label: "Check for complications",
        next: "boxer-danger",
        urgency: "urgent"
      },
      {
        label: "Discharge checklist",
        next: "boxer-check"
      }
    ]
  },
  {
    id: "boxer-danger",
    type: "result",
    module: 5,
    title: "Splint complications",
    body: "**New numbness, cold digits, delayed refill or escalating pain?** Immediately loosen or remove constricting material, reassess alignment and perfusion and get urgent hand evaluation. Pain with passive stretch or tense swelling can signal compartment syndrome even with a pulse. Do not discharge with unresolved findings. [5][9]",
    citation: [
      5,
      9
    ]
  },
  {
    id: "boxer-buddy",
    type: "question",
    module: 5,
    title: "Buddy taping and early motion",
    body: "Use only after the uncomplicated pathway is established. Check skin and circulation. Pair little and ring fingers in natural alignment. Place dry, flat gauze between them. Apply two loose tape loops around both digits, one between MCP and PIP and one between PIP and DIP. Keep creases free. Recheck refill, sensation and active fist without crossing. Teach reapplication, daily skin checks and replacement of wet tape. [6][7][8]\n\nEncourage gentle active motion as pain allows from the outset. Support for comfort, often around three weeks according to local protocol. Avoid forceful gripping. [10][11]",
    citation: [
      6,
      7,
      8,
      10,
      11
    ],
    options: [
      {
        label: "Before discharge",
        next: "boxer-check"
      }
    ]
  },
  {
    id: "boxer-functional",
    type: "result",
    module: 5,
    title: "Functional metacarpal support",
    body: "Selected stable fractures may use a hand-therapy fitted functional splint that leaves the wrist and MCP joints free. This differs from an acute post-reduction gutter. A prospective comparative study found similar longer-term outcomes in selected patients. Follow the treating service’s protocol. [12]",
    citation: [
      12
    ]
  },
  {
    id: "boxer-check",
    type: "question",
    module: 5,
    title: "Before discharge",
    body: "Documentation aid only. Resolve abnormal findings before discharge.",
    citation: [
      1,
      5,
      9
    ],
    options: [
      {
        label: "Follow-up and motion",
        next: "boxer-follow"
      }
    ]
  },
  {
    id: "boxer-follow",
    type: "result",
    module: 5,
    title: "Follow-up and motion",
    body: "Arrange hand review within a week for a reduced fracture with repeat radiographs to detect drift. Expedite for tenuous alignment. Discuss uncertainty with hand surgery before discharge. Uncomplicated injuries may use an established fracture-clinic or patient-initiated pathway with clear access back. [5][10][11]\n\nElevate, keep the splint dry and move free joints. Use acetaminophen or an NSAID if appropriate. If splinted after reduction, maintain rigid support until reviewed. Start protected motion as soon as stability permits. Arrange hand therapy for stiffness or lag. Healing commonly takes 4–6 weeks. Defer heavy grip, punching and contact sport until healed with painless functional motion, strength and clearance.\n\n**Return now** for worsening pain, a tight splint, numbness, pale or cold digits, new crossing or lost movement, fever, redness or drainage. Seek prompt refitting if wet, loose or broken. [9][10]",
    citation: [
      5,
      9,
      10,
      11
    ]
  }
];
