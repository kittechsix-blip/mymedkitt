import"./shared-5v15kf1h.js";var b=["Initial Assessment","Irrigation & Prep","Anesthesia","Closure Decision","Technique","Special Sites","Aftercare & Disposition"],c=[{num:1,text:"Forsch RT, Little SH, Williams C. Laceration repair: a practical approach. Am Fam Physician. 2017;95(10):628-636. PMID: 28671378."},{num:2,text:"Prabhakar H, Rath S, Kalaivani M, Bhanderi N. Adrenaline with lidocaine for digital nerve blocks. Cochrane Database Syst Rev. 2015;(3):CD010645. PMID: 25756162."},{num:3,text:"Karounis H, et al. A randomized, controlled trial comparing long-term cosmetic outcomes of traumatic pediatric lacerations repaired with absorbable plain gut versus nonabsorbable nylon sutures. Acad Emerg Med. 2004;11(7):730-735. PMID: 15231459."},{num:4,text:"Quinn JV, et al. A randomized trial comparing octylcyanoacrylate tissue adhesive and sutures in the management of lacerations. JAMA. 1997;277(19):1527-1530. PMID: 9153366."},{num:5,text:"Hollander JE, Singer AJ. Laceration management. Ann Emerg Med. 1999;34(3):356-367. PMID: 10459093."},{num:6,text:"CDC. Tetanus: For Clinicians. Updated 2022. Available at cdc.gov/tetanus/clinicians.html."},{num:7,text:"Moscati RM, et al. A multicenter comparison of tap water versus sterile saline for wound irrigation. Acad Emerg Med. 2007;14(5):404-409. PMID: 17456554."},{num:8,text:"StatPearls. Laceration Repair. NBK470598. Updated 2024."},{num:9,text:"ALiEM. Sutures: When and What to Use. 2019. Available at aliem.com."}],d=[{text:"Screen for nerve, tendon, vessel, or joint involvement before closure",nodeId:"lac-assessment"},{text:"Tap water irrigation is non-inferior to sterile saline (Moscati 2007)",nodeId:"lac-irrigation"},{text:"Lidocaine + epi is safe in digits (Prabhakar 2015 Cochrane — no necrosis)",nodeId:"lac-anesthesia"},{text:"Absorbable plain gut equivalent to nylon for pediatric facial lacs (Karounis 2004)",nodeId:"lac-suture-selection"},{text:"Tetanus prophylaxis per CDC schedule — booster if >5 yr for dirty wound",nodeId:"lac-aftercare"},{text:"Bite wounds on face <24 hr may close primarily; hand bites do NOT close",nodeId:"lac-bite-wounds"}],a=[{id:"lac-start",type:"info",module:1,title:"Laceration Repair",body:`> **First-pass goal:** rule out occult injury (nerve/tendon/vessel/joint/foreign body), then decide closure method and timing.

**Workflow:**
1. Triage emergent findings
2. Neurovascular and tendon exam **before anesthesia**
3. Irrigation + foreign body sweep
4. Anesthesia
5. Closure decision (suture / staple / glue / leave open)
6. Technique + special-site rules
7. Aftercare + tetanus + follow-up

Steps Summary · Suture Selection Table · Anesthesia Cheat Sheet`,citation:[1,8],next:"lac-triage",skippable:!1},{id:"lac-triage",type:"question",module:1,title:"Emergent Findings?",body:"Screen for injuries that change the workup.",options:[{label:"Arterial bleeding / pulsatile flow",description:"Pressure, tourniquet if needed, surgical consult",next:"lac-arterial",urgency:"critical"},{label:"Open fracture / joint capsule violation",description:"Bone visible, fat globules, air in joint",next:"lac-open-fx",urgency:"critical"},{label:"Suspected nerve or tendon injury",description:"Motor or sensory deficit distal to wound",next:"lac-tendon-nerve",urgency:"urgent"},{label:"Bite wound (animal/human)",description:"Different irrigation, antibiotic, closure rules",next:"lac-bite-wounds",urgency:"urgent"},{label:"Routine soft tissue laceration",description:"No vital structures, intact NV exam",next:"lac-assessment"}],summary:"Screen arterial, open fx, tendon/nerve, and bite wounds before routine pathway"},{id:"lac-arterial",type:"result",module:1,title:"Arterial Bleeding — STOP",body:"> **Active arterial injury changes the algorithm.** Do not blind-clamp; vessel ligation in ED risks nerve injury.",recommendation:`**Bleeding control ladder:**
1. Direct pressure × 10 min uninterrupted
2. Elevate above heart if extremity
3. Pressure dressing
4. Tourniquet (note time) if life-threatening
5. Surgical consult for exploration

**Avoid:** blind hemostat clamping near nerves (hand, face, neck).

Return to [assessment](#/node/lac-assessment) only after definitive bleeding control.`,citation:[1,5],safetyLevel:"critical"},{id:"lac-open-fx",type:"result",module:1,title:"Open Fracture / Joint — STOP",body:"> Bone visible, fat globules, or air in joint = open fracture or joint capsule violation.",recommendation:`**Actions:**
• Cover with saline-moist gauze
• X-ray (consider [Ottawa rules](#/tree/ankle-fractures) if applicable)
• Tetanus prophylaxis
• IV antibiotics: [cefazolin](#/drug/cefazolin/open-fracture) within 1 hr of presentation
• Orthopedics consult for OR washout (Gustilo I-IIIc)
• Do NOT close in ED — surgical washout first`,citation:[1,8],safetyLevel:"critical"},{id:"lac-tendon-nerve",type:"result",module:1,title:"Tendon or Nerve Injury Suspected",body:"> Any motor weakness, sensory deficit, or tendon visible in wound base needs hand/plastic surgery.",recommendation:`**Document before block:**
• Two-point discrimination (<6 mm normal fingertip)
• Motor: each FDS, FDP, EPL, EIP, etc. independently
• Capillary refill

**Disposition:**
• Partial laceration <50%: can close skin, sling, hand clinic 3-5 d
• Complete laceration or >50%: ED repair NOT indicated — splint, hand surgery in 1-2 wk
• Open digital nerve repair within 7-14 d for best outcome

Get hand/plastics consult.`,citation:[1,8],safetyLevel:"critical"},{id:"lac-bite-wounds",type:"info",module:1,title:"Bite Wound Pathway",body:`> Bites need separate rules. **Hand bites do not close primarily.**

**Irrigation:** copious; consider extending wound to expose deep extent.

**Closure:**
• Face bite <24 hr, low-tension, clean: primary closure OK
• Hand bite (human or animal): leave open, delayed primary closure at 72 hr if clean
• Cat bite (deep puncture): leave open — high infection rate (~50%)
• Dog bite trunk/extremity: case-by-case; primary if <12 hr and clean

**Antibiotics (preemptive, IDSA 2014):** [amoxicillin-clavulanate](#/drug/amoxicillin-clavulanate/bite-wound) 875/125 mg PO BID × 3-5 d for high-risk bites: immunocompromised, asplenia, advanced liver disease, edema of the affected area, moderate-to-severe injury (especially hand or face), or possible periosteum/joint capsule penetration.
• PCN allergy: [doxycycline](#/drug/doxycycline/bite-wound) + [metronidazole](#/drug/metronidazole/anaerobic-coverage).

**Rabies risk:** assess per [CDC rabies pathway](#/tree/rabies).`,citation:[1,6,8],next:"lac-assessment",safetyLevel:"critical"},{id:"lac-assessment",type:"info",module:1,title:"Wound Assessment",body:`**Document before anesthesia:**
• Location, length, depth
• Mechanism (clean cut, crush, contamination)
• Time since injury (no fixed golden period: clean, noninfected wounds may be closed up to 18 hr or more after injury, head/face wounds up to 24 hr; weigh contamination, site and host factors)
• Foreign body suspected? (glass, wood, metal)
• Motor and sensory exam distal to wound
• Tendon function each compartment
• Capillary refill + pulses

**X-ray indications:**
• Suspected radiopaque foreign body (glass >2 mm visible on plain film)
• Injury near joint, periosteum
• High-velocity mechanism

**Ultrasound:** sensitive for wood/organic foreign body that x-ray misses.`,citation:[1,8],next:"lac-irrigation",summary:"Mechanism, time, FB risk, neurovascular exam documented before block"},{id:"lac-irrigation",type:"info",module:2,title:"Irrigation & Preparation",body:`> **Irrigation is the single most important infection-prevention step.** Volume > antiseptic choice.

**Solution:** tap water non-inferior to sterile saline (Moscati 2007). Use whichever is faster and adequate volume.

**Volume:** 50-100 mL per cm of wound length. Pressure: 5-8 psi (19-gauge angiocath on 35-60 mL syringe, or commercial splash shield).

**Avoid in wound:** povidone-iodine, hydrogen peroxide, chlorhexidine — all cytotoxic to fibroblasts.

**OK on intact skin around wound:** chlorhexidine or povidone-iodine prep.

**Hair removal:** clip if needed (do NOT shave eyebrows — may not grow back).`,citation:[1,7,8],next:"lac-foreign-body",summary:"Tap water = saline; 50-100 mL/cm at 5-8 psi; no antiseptics in wound"},{id:"lac-foreign-body",type:"question",module:2,title:"Foreign Body Concern?",body:"After irrigation, sweep wound for residual debris.",options:[{label:"No foreign body suspected, wound clean",description:"Glass/wood/metal mechanism ruled out",next:"lac-anesthesia"},{label:"Possible FB — get imaging",description:"Glass mechanism, crush injury, organic material",next:"lac-imaging"}],summary:"Sweep then image if any FB suspicion"},{id:"lac-imaging",type:"info",module:2,title:"Imaging for Foreign Body",body:`**Choose modality by FB type:**

| FB type | Best test |
|--|--|
| Glass >2 mm | Plain x-ray (99% sensitive) |
| Metal | Plain x-ray |
| Wood/plastic/thorn | **Ultrasound** (US) |
| Deep, complex, near joint | CT |

**Tip:** Mark wound entry with paperclip taped to skin to localize on film.

If FB found and removable: extract, re-irrigate. If buried deep/migrated: ortho or surgery consult.`,citation:[1,8],next:"lac-anesthesia",summary:"X-ray for glass/metal; US for wood/organic; mark with paperclip"},{id:"lac-anesthesia",type:"info",module:3,title:"Anesthesia Selection",body:`> [Lidocaine](#/drug/lidocaine/laceration-repair) is workhorse. **Epi up to 1:100,000 is acceptable in digits when there is no concern for vascular compromise** (Forsch 2017; the Prabhakar 2015 Cochrane review of 4 small RCTs, n=167, judged the evidence insufficient to recommend for or against).

**Local infiltration:**
• [Lidocaine 1%](#/drug/lidocaine/laceration-repair): max 4.5 mg/kg (300 mg adult)
• [Lidocaine 1% with epi 1:100,000](#/drug/lidocaine/laceration-repair): max 7 mg/kg (500 mg adult), longer duration, less bleeding
• Bicarb buffer 1:10 (1 mL 8.4% NaHCO3 per 9 mL lido) reduces sting
• Warm to body temp reduces sting
• 30-gauge needle, inject through wound edge (not skin)

**Regional blocks:** preferred when feasible — less distortion, larger area covered.
• Digital block: finger, toe
• Wrist block: hand
• Ankle block: foot
• Supraorbital / infraorbital / mental block: face

**Topical (pediatric, low-tension face/scalp):**
• [LET gel](#/drug/let-gel/topical-anesthesia) (lidocaine-epinephrine-tetracaine): apply 20-30 min; check for blanching.
• Avoid on mucous membranes, end-arteries (nose tip, ears, digits, penis).`,citation:[1,2,8,9],next:"lac-anesthesia-special",safetyLevel:"critical",summary:"Lido+epi safe in digits per Cochrane; max dose 7 mg/kg with epi; bicarb buffer reduces sting"},{id:"lac-anesthesia-special",type:"question",module:3,title:"Special Anesthesia Situation?",body:"Most lacs use local + epi. Special cases:",options:[{label:"Pediatric — anxious, small lac",description:"Consider LET + procedural sedation backup",next:"lac-peds-anesthesia"},{label:"Large wound, multiple sites",description:"Need higher total dose — block over infiltration",next:"lac-block"},{label:"Standard infiltration, proceed",description:"Lido or lido+epi as planned",next:"lac-closure-decision"}],summary:"Peds → LET; large wound → regional; standard → infiltrate"},{id:"lac-peds-anesthesia",type:"info",module:3,title:"Pediatric Anesthesia",body:`**Stepwise:**
1. Topical [LET gel](#/drug/let-gel/topical-anesthesia) × 20-30 min — sufficient for many small face/scalp lacs.
2. Add small-volume infiltration if needed — use 30-gauge through wound edge, inject slowly, buffered lido.
3. Consider [intranasal midazolam](#/drug/midazolam/anxiolysis-peds) 0.4-0.5 mg/kg (max 10 mg total, split between nostrils) or [PO midazolam](#/drug/midazolam/anxiolysis-peds) 0.5 mg/kg (max 20 mg) for anxiolysis, with continuous respiratory and cardiac monitoring.
4. Procedural sedation ([ketamine](#/drug/ketamine/procedural-sedation) IM/IV) if needed — see [Pediatric Procedural Sedation](#/tree/procedural-sedation).

**Restraint:** papoose or parent-hold for short procedures only; high stress alternative to sedation.`,citation:[1,8],next:"lac-closure-decision",summary:"LET first; add infiltration; intranasal midaz for anxiolysis; PSA if complex"},{id:"lac-block",type:"info",module:3,title:"Regional Block",body:`**Why block over infiltration?**
• Higher total dose available without tissue distortion
• Single injection covers large area
• Better cosmesis (no tissue swelling at repair site)

**Most useful:**
• Digital block: 1 mL lido per side of digit, dorsal approach (Prabhakar — epi OK)
• Supraorbital/infraorbital/mental: 1-2 mL each, onset 5-10 min
• Wrist median/ulnar/radial: 3-5 mL each

**Always:** aspirate before injecting; avoid intravascular.

Full technique details.`,citation:[1,2],next:"lac-closure-decision",summary:"Block for larger wounds; 1-5 mL per nerve; aspirate before inject"},{id:"lac-closure-decision",type:"question",module:4,title:"Closure Method?",body:"Match closure to wound type, location, tension, contamination.",options:[{label:"Standard sutured closure",description:"Most lacerations >0.5 cm, any depth, any tension",next:"lac-suture-selection"},{label:"Tissue adhesive (glue)",description:"Low-tension, dry, linear, <5 cm, face/scalp/extremity",next:"lac-glue"},{label:"Staples",description:"Scalp, trunk — fast, cosmesis less critical",next:"lac-staples"},{label:"Steri-Strips / hair apposition",description:"Very superficial, no tension, scalp hair apposition",next:"lac-steristrips"},{label:"Leave open / delayed primary",description:"Heavily contaminated, presented late, hand bite",next:"lac-leave-open"}],summary:"Sutures default; glue for low-tension; staples for scalp; leave open if contaminated"},{id:"lac-glue",type:"info",module:4,title:"Tissue Adhesive (Cyanoacrylate)",body:`> Equivalent cosmesis to sutures for low-tension, dry wounds (Quinn 1997).

**Indications:**
• Linear, <5 cm, low tension
• Face, scalp, extremity (NOT joints, hands, feet bottom)
• Dry, hemostatic wound bed

**Contraindications:**
• High-tension or joint-crossing wound
• Mucosal surfaces
• Hair-bearing scalp (consider hair apposition first)
• Infected or contaminated
• Bite wound

**Technique:**
• Approximate edges with fingers/forceps
• Apply 3 thin layers, 30 s between layers
• Avoid pooling in wound (causes inflammation, dehiscence)
• Sloughs in 5-10 d — no removal needed

**Aftercare:** keep dry × 5 d. No bacitracin (dissolves adhesive).`,citation:[4,8,9],next:"lac-aftercare",summary:"Low-tension, <5 cm; 3 thin layers; keep dry × 5 d; no ointment"},{id:"lac-staples",type:"info",module:4,title:"Staples",body:`**Best for:** scalp, trunk, extremity (not face, hands, feet, joints).

**Pros:** fast, lower infection rate than sutures, removable without anesthesia.

**Technique:**
• Approximate edges with forceps, evert
• Staple every 0.5-1 cm, perpendicular to long axis
• Confirm scalp galea closed first if deep

**Removal:** 7-14 d depending on site (see aftercare table).`,citation:[1,8],next:"lac-aftercare",summary:"Scalp/trunk/extremity; fast; remove 7-14 d"},{id:"lac-steristrips",type:"info",module:4,title:"Steri-Strips / Hair Apposition",body:`**Steri-Strips:**
• Very superficial, no tension
• Pre-treat skin with benzoin or Mastisol for adhesion
• Cross-strips of perpendicular tape add strength
• Avoid joint creases

**Hair apposition technique (HAT):**
• Scalp lacs with hair ≥3 cm long
• Twist 4-5 strands from each side, cross over wound
• Glue twist with cyanoacrylate
• No suturing or shaving needed
• Equivalent cosmesis to sutures`,citation:[1,8],next:"lac-aftercare",summary:"Steri-Strips for superficial no-tension; HAT for scalp ≥3 cm hair"},{id:"lac-leave-open",type:"info",module:4,title:"Leave Open / Delayed Primary Closure",body:`**Indications:**
• Heavily contaminated
• Hand bite (human or cat)
• Presented late (>24 hr head/face; >18 hr elsewhere, individualized: no fixed golden period, weigh contamination, site and host factors)
• Crush with significant devitalized tissue
• Abscess

**Management:**
• Irrigate thoroughly
• Pack lightly with iodoform or wet-to-dry gauze
• Daily wound check
• Delayed primary closure at 72-96 hr if no infection

**Antibiotics:** consider for high-risk wounds — see [bite wound pathway](#/node/lac-bite-wounds) or skin & soft tissue infection.`,citation:[1,5,8],next:"lac-aftercare",safetyLevel:"critical",summary:"Contaminated, bite, late presentation → leave open, recheck 72-96 h"},{id:"lac-suture-selection",type:"info",module:5,title:"Suture Selection",body:`> Match suture to location and tension.

**Skin (non-absorbable):**
| Site | Size | Removal |
|--|--|--|
| Face | 6-0 nylon/prolene | 5 d |
| Scalp | 4-0 to 5-0 nylon | 7-14 d |
| Arm | 4-0 to 5-0 | 7-10 d |
| Trunk/leg | 4-0 to 5-0 | 10-14 d |
| Hand/foot | 4-0 to 5-0 | 10-14 d |
| Over joint | 3-0 to 4-0 | 10-14 d |

**Absorbable for skin:** Karounis 2004 showed plain gut equivalent to nylon for pediatric face — avoids removal visit. Reasonable for any peds face or low-tension area.

**Deep / dermal:** absorbable (Vicryl, Monocryl) 4-0 or 5-0.

**Galea (scalp):** 3-0 Vicryl to prevent hematoma if deep.

Full table: Suture selection by site.`,citation:[1,3,8],next:"lac-technique",summary:"Nylon 6-0 face / 4-0 trunk; absorbable OK for peds face (Karounis)"},{id:"lac-technique",type:"info",module:5,title:"Closure Technique",body:`**Principles:**
• Evert edges (avoids inversion → depressed scar)
• Equal bites either side
• No tension across closure (use deep sutures if needed)
• Match landmarks (vermillion border, eyebrow, hairline) FIRST
• Knots 3 throws minimum (4 for monofilament)
• Keep knots off the wound line

**Stitch types:**
• **Simple interrupted:** workhorse — most lacs
• **Vertical mattress:** high tension, gaping wounds
• **Horizontal mattress:** fragile tissue, ear cartilage
• **Running:** long linear lacs, faster, less precise
• **Subcuticular:** deep dermal, cosmetic
• **Deep absorbable:** wounds deeper than dermis, reduce tension

**Spacing:** 2-5 mm apart, 2-5 mm from edge — closer on face, wider on trunk.

**Special:** vermillion border, eyebrow, ear cartilage, eyelid.`,citation:[1,8,9],next:"lac-special-sites",summary:"Evert edges; match landmarks first; spacing 2-5 mm; technique by tension"},{id:"lac-special-sites",type:"question",module:6,title:"Special Site Considerations?",body:"Some locations have specific rules.",options:[{label:"Face — vermillion, eyebrow, ear, eyelid",description:"Cosmetic + functional concerns",next:"lac-face"},{label:"Hand / digit",description:"Tendon, nerve, joint concerns",next:"lac-hand"},{label:"Scalp",description:"Galea check, hematoma prevention",next:"lac-scalp"},{label:"No special site — proceed to aftercare",description:"Routine trunk or extremity",next:"lac-aftercare"}],summary:"Face/hand/scalp have site-specific rules"},{id:"lac-face",type:"info",module:6,title:"Facial Lacerations",body:`**Landmarks first** — match before closure to avoid step-off.

**Vermillion border (lip):** First stitch IS the vermillion line. Use 6-0 nylon, place suture exactly at white roll. A 1 mm step-off is visible at conversational distance.

**Eyebrow:** Do NOT shave. Approximate hair direction. 5-0 or 6-0 nylon.

**Ear:** Cover all exposed cartilage with skin — exposed cartilage = chondritis. Use 5-0 or 6-0 nylon through skin, NOT cartilage. Consider antibiotic ([ciprofloxacin](#/drug/ciprofloxacin/auricular)) if cartilage involved.

**Eyelid:** Refer to ophthalmology if:
• Through tarsal plate
• Through lid margin
• Medial 1/3 (canalicular system)
• Levator involvement (ptosis)
• Fat extruding (orbital septum violated → [globe rupture](#/tree/globe-rupture) workup)

Simple superficial lid skin lac: 6-0 fast-absorbing gut.`,citation:[1,8],next:"lac-aftercare",safetyLevel:"critical",summary:"Vermillion = first stitch; never shave brow; cover ear cartilage; eyelid red flags → ophtho"},{id:"lac-hand",type:"info",module:6,title:"Hand & Digit Lacerations",body:`**Before closing any hand lac, document:**
• Two-point discrimination each digit
• FDP, FDS, EPL, EIP function
• Capillary refill, Doppler if concerned
• Range of motion each joint

**Closure:**
• Digital block with [lido + epi](#/drug/lidocaine/laceration-repair) (safe per Prabhakar 2015)
• 4-0 or 5-0 nylon, simple interrupted
• Splint in position of function if over joint
• Elevate × 24 hr

**Specific:**
• Subungual hematoma + nail-bed lac: see nail-bed repair
• Mallet finger / extensor injury: splint, hand follow-up
• Volar > 1 cm: high index of suspicion for tendon
• Web space: avoid running stitch (contracture)

Removal 10-14 d.`,citation:[1,2,8],next:"lac-aftercare",summary:"Document nerve/tendon before block; lido+epi OK in fingers; remove 10-14 d"},{id:"lac-scalp",type:"info",module:6,title:"Scalp Lacerations",body:`**Galea check:** palpate base of wound. Galea is fibrous layer — if disrupted, must close separately with absorbable (4-0 Vicryl) to prevent expanding hematoma.

**Hemostasis:** scalp bleeds dramatically. Direct pressure × 10 min. Raney clips if available. Lido + epi infiltration helps both anesthesia and hemostasis.

**Closure options:**
• Hair apposition (HAT) — if hair ≥3 cm
• Staples — fast, equivalent cosmesis
• Sutures — 4-0 nylon if cosmesis priority

**Removal:** 7-14 d.

**Red flags:** depressed skull, CSF leak, mechanism with possible TBI → head injury pathway.`,citation:[1,8],next:"lac-aftercare",summary:"Galea check + close if open; staples or HAT fast; rule out depressed skull/TBI"},{id:"lac-aftercare",type:"info",module:7,title:"Aftercare, Tetanus, Disposition",body:`**Wound care:**
• Keep clean and dry × 24 hr (48 hr if glue)
• Then gentle wash with soap and water daily
• Petrolatum or bacitracin (NOT on glue) — keeps scar moist, improves cosmesis
• Avoid hydrogen peroxide and antiseptics after closure
• Sunblock × 6 mo to prevent hyperpigmentation

**Tetanus (CDC):**
| Status | Clean wound | Dirty wound |
|--|--|--|
| Uncertain or <3 doses | Tdap | Tdap + TIG |
| ≥3 doses, last ≥10 yr | Tdap | Tdap |
| ≥3 doses, last ≥5 yr | none | Tdap |
| ≥3 doses, last <5 yr | none | none |

**Suture/staple removal:**
• Face: 5 d (then steri-strips × 5 d)
• Scalp: 7-14 d
• Trunk/extremity: 7-10 d
• Hand/foot/over joint: 10-14 d

**Prophylactic antibiotics — NOT routine.** Consider for:
• Bite wounds (see [bite pathway](#/node/lac-bite-wounds))
• Heavy contamination, delayed presentation
• Immunocompromised (DM, HIV, transplant)
• Open fracture, joint involvement

**Follow-up:**
• Wound check 48-72 hr if concerned
• Suture removal at appropriate interval
• Return if redness extending >1 cm, drainage, fever, increasing pain`,citation:[1,6,8],next:"lac-discharge",safetyLevel:"critical",summary:"Petrolatum + sunblock; tetanus per CDC; antibiotics not routine; removal table by site"},{id:"lac-discharge",type:"result",module:7,title:"Discharge — Laceration Repaired",body:"> Document everything. Photo before and after if able (with consent).",recommendation:`**Documentation checklist:**
• Mechanism, time, contamination
• Pre-block neurovascular exam
• Irrigation volume + solution
• Anesthetic type + dose
• Closure method + materials
• Tetanus status + given
• Aftercare instructions given
• Follow-up plan + suture removal date

**Return precautions:**
• Increasing redness, warmth, swelling beyond 24 hr
• Drainage, pus, fever
• Increasing pain after 48 hr
• Wound dehiscence
• Numbness or motor weakness new

**Sunblock × 6 mo for cosmesis.**`,citation:[1,6,8]}],e=a.length;export{e as LACERATION_REPAIR_NODE_COUNT,a as LACERATION_REPAIR_NODES,b as LACERATION_REPAIR_MODULE_LABELS,d as LACERATION_REPAIR_CRITICAL_ACTIONS,c as LACERATION_REPAIR_CITATIONS};
