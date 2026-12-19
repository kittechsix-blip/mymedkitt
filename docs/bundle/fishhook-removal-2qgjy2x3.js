import"./shared-6bmb288d.js";var a=["Anatomy & Triage","Assessment","Technique Selection","Removal Procedure","Wound Care & Disposition"],b=[{num:1,text:"Gammons MG, Jackson E. Fishhook Removal. Am Fam Physician. 2001;63(11):2231-2236."},{num:2,text:"Ahmad Khan H, Kamal Y, Rashid A. Advance Without Cut and Retrograde Removal of Embedded Fishhook. Adv J Emerg Med. 2021;5(1):e12."},{num:3,text:"ACEP Now. Emergency Medicine Techniques for Removing Fishhooks. 2016."},{num:4,text:"Doser C, et al. The Simplest Method for Fishhook Removal: The String-Yank Technique. Cureus. 2024;16(12):e75273."},{num:5,text:"Reichman EF. Emergency Medicine Procedures. 2nd ed. McGraw-Hill; 2013. Ch 100."},{num:6,text:"Buttaravoli P, Leffler SM. Minor Emergencies. 3rd ed. Elsevier; 2012."},{num:7,text:"Prats M. Trick of the Trade: Fishhook Removal Techniques. ALiEM. 2014."},{num:8,text:"Thommasen HV, Thomson MJ. The occasional fishhook removal. Can J Rural Med. 2005;10(4):254-259."}],c=[{text:"Eye involvement = STOP — emergent ophthalmology consult, do not attempt removal",nodeId:"fh-eye-injury"},{text:"Assess neurovascular status before and after removal",nodeId:"fh-assessment"},{text:"X-ray if deep penetration, large hook, or uncertain hook type",nodeId:"fh-imaging"},{text:"String-yank requires FIXED body part — never on earlobe or free skin",nodeId:"fh-string-yank"},{text:"Advance-and-cut is almost always successful even for large hooks",nodeId:"fh-advance-cut"},{text:"Tetanus prophylaxis if >5 years since last booster",nodeId:"fh-wound-care"},{text:"Antibiotics NOT routine — consider only for deep wounds, immunocompromised, or joints/tendons",nodeId:"fh-antibiotics"}],d=[{id:"fh-start",type:"info",module:1,title:"Fishhook Removal — Overview",body:`Fishhook injuries are common presentations. Most can be managed in the ED with proper technique selection. **The barb is the key challenge** — it prevents simple retrograde removal.

**HOOK ANATOMY:**
• **Eye:** Loop for line attachment
• **Shank:** Straight portion from eye to bend
• **Bend:** Curved portion
• **Point:** Sharp penetrating tip
• **Barb:** Angled projection preventing easy removal
• **Gap/Gape:** Distance from point to shank

**HOOK TYPES:**
• **Single-barbed:** Most common recreational hook
• **Treble hook:** Three hooks joined at eye (lures)
• **Multiple barbs:** Commercial fishing hooks
• **Barbless:** Catch-and-release hooks (easy removal)

**KEY PRINCIPLE:** Match technique to hook type, location, and depth.`,citation:[1,5],next:"fh-triage",summary:"Barb prevents simple removal; four techniques available; match technique to hook type and location"},{id:"fh-triage",type:"question",module:1,title:"Emergent Findings?",body:"Screen for conditions requiring immediate specialty consultation.",options:[{label:"Eye or eyelid involvement",description:"Hook in globe, cornea, or eyelid",next:"fh-eye-injury",urgency:"critical"},{label:"Vital structure involvement",description:"Near carotid, radial artery, testicle, peritoneum",next:"fh-vital-structure",urgency:"critical"},{label:"Deep penetration near joint/tendon",description:"Large hook, suspected joint space or tendon involvement",next:"fh-deep-injury",urgency:"urgent"},{label:"Superficial soft tissue only",description:"Hand, finger, extremity, scalp, trunk — no vital structures",next:"fh-assessment"}],summary:"Screen for eye, vital structure, or deep joint/tendon involvement before attempting removal"},{id:"fh-eye-injury",type:"result",module:1,title:"Eye Involvement — STOP",body:"Fishhook in the eye, eyelid, or orbit requires immediate ophthalmology consultation.",recommendation:`**IMMEDIATE ACTIONS:**
• Do NOT attempt removal
• Cover eye with rigid shield (metal cup/patch)
• Do NOT apply pressure
• Keep patient calm, minimize eye movement
• Emergent ophthalmology consult
• Consider CT orbit if deep penetration suspected

**DISPOSITION:**
• Operating room for removal under controlled conditions
• Never attempt ED removal for ocular fishhook injuries

**RATIONALE:**
Uncontrolled removal risks:
• Globe perforation
• Lens damage
• Vitreous loss
• Retinal detachment`,citation:[1,3],safetyLevel:"critical",summary:"Ocular fishhook = emergent ophthalmology; cover with rigid shield; do NOT attempt removal"},{id:"fh-vital-structure",type:"result",module:1,title:"Vital Structure Involvement",body:"Hooks embedded near or in vital structures require specialist consultation.",recommendation:`**STRUCTURES REQUIRING CONSULTATION:**
• Carotid artery or jugular vein
• Radial/ulnar artery
• Femoral vessels
• Peritoneum/abdominal wall
• Testicle or urethra
• Trachea or larynx

**MANAGEMENT:**
• Do not attempt removal
• Obtain imaging (CT or ultrasound) to assess depth
• Appropriate surgical consultation
• Stabilize hook to prevent further injury

**DISPOSITION:**
• Operating room or procedural suite with surgical backup`,citation:[1,5],safetyLevel:"critical",summary:"Vital structure involvement = surgical consultation; imaging to assess depth; OR removal"},{id:"fh-deep-injury",type:"info",module:1,title:"Deep Penetration Assessment",body:`**Large hooks or deep penetration near joints/tendons require careful evaluation.** [1,5]

**CONCERNING FEATURES:**
• Large commercial hooks (>2cm gap)
• Pain with passive ROM of adjacent joint
• Hook near flexor tendon sheath
• Penetration depth >1.5-2cm
• Unable to assess depth clinically

**NEXT STEPS:**
• X-ray to assess hook position and size
• Consider ultrasound for soft tissue assessment
• If joint space or tendon involvement suspected → hand surgery or orthopedic consult

**IF SUPERFICIAL ON IMAGING:**
Proceed to technique selection — advance-and-cut technique is usually successful for large hooks.`,citation:[1,5],next:"fh-imaging",summary:"Deep penetration near joints/tendons needs imaging; consider specialty consult if joint space involved"},{id:"fh-assessment",type:"info",module:2,title:"Pre-Procedure Assessment",body:`**Systematic evaluation before removal:** [1,3,5]

**HISTORY:**
• Hook type (single, treble, barbed, barbless)
• Time of injury
• How it occurred (casting accident, handling fish)
• Water exposure (fresh, salt, contaminated)
• Tetanus status

**PHYSICAL EXAM:**
• Entry point location
• Direction of barb (critical for technique selection)
• Depth of penetration
• Proximity to vital structures
• Neurovascular status distal to injury
• Associated injuries (other hooks, lacerations)

**HAVE PATIENT DRAW/DESCRIBE THE HOOK** if not visible — helps plan technique.

**TIP:** Remove all attached fishing line, bait, and lure components first. Tape/cut uninvolved hooks on treble hooks.`,citation:[1,3,5],next:"fh-imaging",summary:"Determine hook type, barb direction, depth, NV status; have patient describe hook; remove line/bait first"},{id:"fh-imaging",type:"info",module:2,title:"Imaging",body:`**X-ray is not required for all fishhook injuries but helpful in specific situations.** [1,5]

**INDICATIONS FOR X-RAY:**
• Deep penetration with uncertain depth
• Large hook size
• Near bone or joint
• Multiple hooks (treble) with unclear positions
• Unknown hook type
• Failed removal attempt

**X-RAY FINDINGS:**
• Hook type (single vs treble)
• Hook size and orientation
• Proximity to bone/joint
• Depth of penetration
• Barb direction

**ULTRASOUND:**
• May help visualize hook in soft tissue
• Can assess proximity to tendons/vessels
• Useful if X-ray findings unclear

**NOTE:** Do not delay removal for imaging if hook type is known and location is superficial.`,citation:[1,5],next:"fh-prep",summary:"X-ray for deep, large, or uncertain hooks; shows type, size, orientation, proximity to structures"},{id:"fh-prep",type:"info",module:2,title:"Preparation & Equipment",body:`**EQUIPMENT CHECKLIST:** [1,3,5,7]

**Required:**
• Needle driver or hemostat
• Wire cutters (must cut through hook metal)
• 18-gauge needle
• Antiseptic (povidone-iodine or chlorhexidine)
• String/suture material (0-silk or fishing line)
• Local anesthetic (lidocaine without epinephrine)
• 25-27 gauge needle for infiltration
• Eye protection for patient AND provider

**PREPARATION:**
1. Remove all attached line, bait, lures
2. Clean area with antiseptic
3. Tape or cut uninvolved hooks on treble hooks
4. Position patient comfortably with good lighting
5. Put on eye protection (hook can fly during string-yank)

**ANESTHESIA:**
• String-yank: Often no anesthesia needed (fastest, least painful)
• All other techniques: Local infiltration around hook
• Digital block for finger/toe involvement`,citation:[1,3,5,7],next:"fh-technique-branch",summary:"Wire cutters, hemostat, 18G needle, string, local anesthetic, eye protection; clean area; tape treble hooks"},{id:"fh-technique-branch",type:"question",module:3,title:"Select Removal Technique",body:"Choose technique based on hook characteristics and location. **Start with least traumatic option.**",options:[{label:"Barbless or very superficial",description:"Hook backing out easily, no barb resistance",next:"fh-retrograde"},{label:"Small-medium hook, fixed body part",description:"Finger, hand, arm, back, scalp — NOT earlobe",next:"fh-string-yank"},{label:"Large hook or barb near skin surface",description:"Point almost through skin, or large gap hook",next:"fh-advance-cut"},{label:"Deeply embedded or sensitive area",description:"Face, ear, nose, joint area",next:"fh-needle-cover"}],summary:"Retrograde for barbless; string-yank for small hooks on fixed parts; advance-cut for large hooks; needle-cover for sensitive areas"},{id:"fh-retrograde",type:"info",module:3,title:"Retrograde Technique",body:`**The simplest technique but lowest success rate. Best for barbless or minimally embedded hooks.** [1,4]

**INDICATIONS:**
• Barbless hooks
• Very superficially embedded hooks
• Barb not yet engaged in tissue

**TECHNIQUE:**
1. Apply downward pressure on hook shank to disengage barb
2. While maintaining pressure, back hook out along entry path
3. Use smooth, steady motion

**SUCCESS RATE:** ~30-40%

**IF RESISTANCE FELT:**
• Stop immediately
• Barb is engaged — switch to another technique
• Do not force

**ADVANTAGE:** No additional tissue trauma if successful
**DISADVANTAGE:** Rarely successful for barbed hooks`,citation:[1,4],next:"fh-post-removal",summary:"Simplest technique; press shank down to disengage barb; back out along entry path; stop if resistance"},{id:"fh-string-yank",type:"info",module:3,title:"String-Yank Technique",body:`**Highly effective, minimally traumatic, often requires no anesthesia.** [1,4,7]

**CONTRAINDICATION:**
• **Free-floating body parts** (earlobe, nose, lip)
• Must have stable surface to press against

**EQUIPMENT:**
• 0-silk suture, fishing line, or umbilical tape (~18 inches)
• Eye protection for all personnel

**TECHNIQUE:**
1. Wrap string around bend of hook at midpoint
2. Wind string around index finger for secure grip
3. Stabilize skin surface (press against table/flat surface)
4. **Apply firm downward pressure on hook shank** (to disengage barb)
5. While maintaining shank pressure, **jerk string parallel to shank** in one quick motion
6. **WARNING:** Hook will fly — ensure clear trajectory

**SUCCESS RATE:** 65-90%

**ADVANTAGES:**
• Often no anesthesia needed
• No new wound created
• Can be done in field
• Least painful technique`,citation:[1,4,7],next:"fh-post-removal",summary:"Wrap string at bend; press shank down; jerk parallel to shank; NOT for earlobes; 65-90% success"},{id:"fh-advance-cut",type:"info",module:3,title:"Advance-and-Cut Technique",body:`**Almost always successful, even for large hooks. Best when barb is near skin surface.** [1,5,6]

**INDICATIONS:**
• Large hooks
• Barb visible near skin surface
• String-yank failed or contraindicated
• Multiple-barbed hooks

**ANESTHESIA:** Always required — local infiltration at exit point

**TECHNIQUE FOR SINGLE-BARBED HOOKS:**
1. Anesthetize skin where barb will exit
2. Grasp shank with needle driver/hemostat
3. Advance hook forward through tissue until barb exits skin
4. Cut barb off with wire cutters
5. Back remaining hook out through entry wound

**TECHNIQUE FOR TREBLE/MULTIPLE HOOKS:**
1. Advance hook until barb exits
2. Cut shank at entry point (not the barb)
3. Pull entire hook through in direction of advancement
4. Avoids backing barb through tissue

**SUCCESS RATE:** >95%

**DISADVANTAGE:** Creates second wound (exit point)`,citation:[1,5,6],next:"fh-post-removal",summary:"Push through until barb exits; cut barb; back out remainder; >95% success; creates second wound"},{id:"fh-needle-cover",type:"info",module:3,title:"Needle-Cover Technique",body:`**More technically difficult but useful for sensitive areas where advance-and-cut is undesirable.** [1,5,7]

**INDICATIONS:**
• Face, ear, nose (where new wound undesirable)
• Large hooks with prominent barbs
• Single-barbed hooks only

**EQUIPMENT:**
• 18-gauge needle (or larger for big hooks)
• Local anesthesia required

**TECHNIQUE:**
1. Anesthetize thoroughly around hook
2. Insert 18G needle along entry tract, **bevel facing hook curve**
3. Advance needle to cover the barb
4. Once barb is sheathed, advance hook slightly to engage barb in needle lumen
5. Back out hook and needle together as a unit
6. Rotate/twist to help engage barb in needle

**SUCCESS RATE:** 60-70%

**CHALLENGES:**
• Requires dexterity
• Difficult to engage barb blind
• Works best with superficially embedded hooks

**MODIFICATION:**
Some authors use #11 scalpel blade to create small nick for needle entry`,citation:[1,5,7],next:"fh-post-removal",summary:"Insert 18G needle to cover barb; back out together; technically difficult; 60-70% success"},{id:"fh-post-removal",type:"question",module:4,title:"Removal Outcome",body:"What was the result of the removal attempt?",options:[{label:"Successful removal",description:"Hook removed completely",next:"fh-wound-care"},{label:"Failed — hook still embedded",description:"Technique unsuccessful, hook still in place",next:"fh-failed-removal"},{label:"Complication during removal",description:"Bleeding, suspected deeper injury, broken hook",next:"fh-complications"}]},{id:"fh-failed-removal",type:"info",module:4,title:"Failed Removal — Next Steps",body:`**If initial technique fails, reassess before trying again.** [1,3]

**AFTER FAILED ATTEMPT:**
1. **Limit attempts to 2 maximum** — each attempt causes more edema and bleeding
2. Reassess hook position and depth
3. Consider imaging if not already done
4. Switch to different technique

**ESCALATION OPTIONS:**
• String-yank failed → Try advance-and-cut
• Needle-cover failed → Try advance-and-cut
• Advance-and-cut failed → Rarely fails; if it does, consult surgery

**WHEN TO REFER:**
• Two failed attempts
• Significant bleeding or edema
• Patient intolerance/distress
• Hook in technically difficult location
• Concern for deeper structure involvement

**DISPOSITION:**
Hand surgery or plastic surgery consultation for difficult cases`,citation:[1,3],next:"fh-technique-branch",summary:"Limit to 2 attempts; switch technique if first fails; advance-and-cut rarely fails; refer after 2 failed attempts"},{id:"fh-complications",type:"info",module:4,title:"Complications During Removal",body:`**Potential complications and management:** [1,5]

**BROKEN HOOK:**
• May occur with corroded or old hooks
• X-ray to confirm fragment location
• Remove if accessible; may require surgical extraction
• Document retained foreign body

**SIGNIFICANT BLEEDING:**
• Apply direct pressure
• Usually venous — responds to pressure
• If arterial (pulsatile), consider vascular consultation
• Tourniquet rarely needed

**SUSPECTED TENDON/NERVE INJURY:**
• Reassess motor and sensory function
• Compare to pre-procedure exam
• New deficit = consultation
• May have been present pre-removal

**EMBEDDED HOOK FRAGMENT:**
• Small fragments without symptoms may be observed
• Tetanus prophylaxis
• Antibiotics if deep or contaminated
• Close follow-up`,citation:[1,5],next:"fh-wound-care",summary:"Broken hook needs X-ray; bleeding usually responds to pressure; new neuromotor deficit = consult"},{id:"fh-wound-care",type:"info",module:5,title:"Wound Care",body:`**Post-removal wound management:** [1,3,6]

**IMMEDIATE CARE:**
1. Explore wound for retained foreign body (bait, debris)
2. Irrigate thoroughly with saline or tap water
3. **Leave wound open** — do not suture
4. Apply triple antibiotic ointment
5. Simple dressing

**TETANUS PROPHYLAXIS:**
• Administer Td/Tdap if >5 years since last booster
• If never immunized or unknown: Td + TIG

**WOUND CARE INSTRUCTIONS:**
• Keep clean and dry for 24 hours
• Then wash gently with soap and water daily
• Change dressing daily or if wet/dirty
• Watch for signs of infection:
  - Increasing redness, warmth, swelling
  - Purulent drainage
  - Fever
  - Red streaking (lymphangitis)`,citation:[1,3,6],next:"fh-antibiotics",summary:"Explore for FB, irrigate, leave open, triple antibiotic ointment, tetanus if >5 years"},{id:"fh-antibiotics",type:"info",module:5,title:"Antibiotic Prophylaxis",body:`**Antibiotics are NOT routinely indicated.** [1,3,6]

**NO ANTIBIOTICS NEEDED FOR:**
• Superficial embeddings
• Clean wounds
• Immunocompetent patients
• Freshwater exposure

**CONSIDER PROPHYLACTIC ANTIBIOTICS FOR:**
• Immunocompromised patients
• Diabetes or peripheral vascular disease
• Deep wounds involving tendon, cartilage, or bone
• Saltwater or brackish water exposure
• Heavily contaminated wounds
• Delayed presentation (>24 hours)

**IF ANTIBIOTICS INDICATED:**

*Freshwater exposure:*
• Amoxicillin-clavulanate 875/125mg PO BID x 5-7 days
• OR Doxycycline 100mg PO BID + Ciprofloxacin 500mg PO BID

*Saltwater exposure (Vibrio coverage):*
• Doxycycline 100mg PO BID x 5-7 days
• OR Ciprofloxacin 500mg PO BID x 5-7 days
• OR TMP-SMX DS BID + Fluoroquinolone`,citation:[1,3,6],next:"fh-disposition",summary:"Antibiotics NOT routine; consider for immunocompromised, deep wounds, saltwater exposure; doxycycline for Vibrio"},{id:"fh-disposition",type:"result",module:5,title:"Disposition & Follow-Up",body:"Most fishhook injuries can be discharged home after successful removal.",recommendation:`**DISCHARGE CRITERIA:**
• Successful hook removal
• Wound cleaned and dressed
• Tetanus status addressed
• Patient understands wound care

**DISCHARGE INSTRUCTIONS:**
• Wound care as described
• Return precautions for infection signs
• Activity as tolerated
• Follow up with PCP in 3-5 days OR sooner if concerns

**REASONS TO RETURN:**
• Increasing pain, redness, swelling after 48h
• Purulent drainage
• Fever >101°F (38.3°C)
• Red streaking from wound
• Opening of wound

**SPECIALTY FOLLOW-UP:**
• Hand surgery if tendon or nerve injury suspected
• Ophthalmology if any eye involvement
• Plastic surgery for complex facial wounds`,citation:[1,3],summary:"Discharge home after successful removal; return for infection signs; PCP follow-up 3-5 days"}];export{d as FISHHOOK_REMOVAL_NODES,a as FISHHOOK_REMOVAL_MODULE_LABELS,c as FISHHOOK_REMOVAL_CRITICAL_ACTIONS,b as FISHHOOK_REMOVAL_CITATIONS};
