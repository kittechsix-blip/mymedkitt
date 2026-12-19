import"./shared-qbsgwmgy.js";var a=["Triage & Emergencies","Assessment & Classification","Technique by Object Type","Removal & Outcomes"],b=[{num:1,text:"Heim SW, Maughan KL. Foreign Bodies in the Ear, Nose, and Throat. Am Fam Physician. 2007;76(8):1185-1189."},{num:2,text:"DiMuzio J, Deschler DG. Emergency department management of foreign bodies of the external ear canal in children. Otol Neurotol. 2002;23(4):473-475."},{num:3,text:"Thompson SK, Wein RO, Dutcher PO. External auditory canal foreign body removal: management practices and outcomes. Laryngoscope. 2003;113(11):1912-1915."},{num:4,text:"Schulze SL, Kerschner J, Beste D. Pediatric external auditory canal foreign bodies: a review of 698 cases. Otolaryngol Head Neck Surg. 2002;127(1):73-78."},{num:5,text:"Ansley JF, Cunningham MJ. Treatment of aural foreign bodies in children. Pediatrics. 1998;101(4 Pt 1):638-641."},{num:6,text:"Balbani APS, Sanchez TG, Butugan O, et al. Ear and nose foreign body removal in children. Int J Pediatr Otorhinolaryngol. 1998;46(1-2):37-42."},{num:7,text:"Leffler S, Cheney P, Tandberg D. Chemical immobilization and killing of intra-aural roaches: an in vitro comparative study. Ann Emerg Med. 1993;22(12):1795-1798."},{num:8,text:"Olajuyin O, Olatunya OS, Olajide TG. Aural foreign body extraction in children: A double-edged sword. Pan Afr Med J. 2015;20:186."}],c=[{text:"Button battery = EMERGENCY - remove immediately, do NOT irrigate",nodeId:"earfb-battery"},{text:"Kill live insect with mineral oil before extraction",nodeId:"earfb-insect-kill"},{text:"Do NOT irrigate soft/organic material (cotton, foam, seeds) - they swell",nodeId:"earfb-tech-soft"},{text:"Limit to 1-2 attempts - each attempt causes more edema and bleeding",nodeId:"earfb-failed"},{text:"First attempt has highest success rate (65-78%) - plan technique carefully",nodeId:"earfb-start"},{text:"Suspected TM perforation - do NOT attempt removal, refer to ENT",nodeId:"earfb-tm-perf"},{text:"Object pushed deeper or against TM - STOP, refer to ENT",nodeId:"earfb-comp-deeper"}],d=[{id:"earfb-start",type:"info",module:1,title:"Ear Foreign Body Removal",body:`External auditory canal (EAC) foreign bodies are common ED presentations, especially in children. Success rates are highest on the first attempt — plan your technique carefully before starting.

KEY PRINCIPLES
• First attempt is most successful (65-78%)
• Match technique to object type
• Know when to stop and refer
• Button battery = EMERGENCY

COMMON OBJECTS
• Children: beads, toys, food, insects, paper
• Adults: cotton swabs, hearing aid parts, insects

SUCCESS FACTORS
• Adequate visualization
• Cooperative patient (or appropriate restraint/sedation)
• Correct technique for object type
• Limit to 1-2 attempts before ENT referral`,images:[{src:"images/ear-fb/ear-foreign-body.jpg",alt:"Otoscopic or clinical photo showing a foreign body in the external auditory canal",caption:"Foreign body in the external auditory canal (EAC). Most objects lodge in the outer third. First removal attempt has the highest success rate (65–78%) — choose technique carefully. CC BY-SA 2.5, Lars Chittka et al. Wikimedia Commons."}],citation:[1,3,4],next:"earfb-triage",summary:"First removal attempt has highest success (65-78%) — plan technique before starting"},{id:"earfb-triage",type:"question",module:1,title:"Emergent Findings?",body:"Screen for emergencies before attempting removal.",options:[{label:"Button battery suspected",description:"Metallic disc, hearing aid component — EMERGENT",next:"earfb-battery",urgency:"critical"},{label:"Live insect with distress",description:"Patient in pain, insect buzzing/moving",next:"earfb-insect-kill",urgency:"urgent"},{label:"Suspected TM perforation",description:"Vertigo, hearing loss, bleeding, pain with object insertion",next:"earfb-tm-perf",urgency:"urgent"},{label:"None of the above",description:"Stable patient, no emergent findings",next:"earfb-assess"}],summary:"Screen for button battery, live insect, or TM perforation before attempting removal"},{id:"earfb-battery",type:"result",module:1,title:"Button Battery — EMERGENCY",body:"Button batteries cause liquefaction necrosis within 1-2 hours. This is a time-critical emergency.",recommendation:`IMMEDIATE ACTIONS:
• Do NOT irrigate (water accelerates damage)
• Keep ear dry
• Emergent ENT consultation
• If ENT unavailable, attempt gentle removal with alligator forceps or magnetic tool
• Do NOT delay for imaging if diagnosis is clear

DAMAGE MECHANISM:
• Electrical current generation between poles
• Hydroxide production → tissue necrosis
• Can erode through EAC within hours

COMPLICATIONS:
• Canal stenosis
• TM perforation
• Ossicular damage
• Facial nerve injury

DISPOSITION: ENT follow-up within 24 hours even after successful removal.`,confidence:"definitive",citation:[1,8],summary:"Button battery causes necrosis in 1-2h — do NOT irrigate, emergent ENT removal",safetyLevel:"critical"},{id:"earfb-insect-kill",type:"info",module:1,title:"Live Insect — Kill First",body:`Kill the insect before attempting extraction. This reduces patient distress and prevents further injury from insect movement.

PREFERRED AGENT: Mineral Oil
• Fill canal with mineral oil drops
• Insect dies quietly (no thrashing)
• Wait 1-2 minutes before extraction

ALTERNATIVE AGENTS:
• 2% lidocaine (may cause initial thrashing)
• Alcohol (effective but can cause discomfort)
• Warm vegetable oil

AVOID:
• Water alone (insects may survive longer)
• Hot liquids (risk of burns)

After the insect is dead, proceed to extraction using irrigation, forceps, or suction.`,citation:[7],next:"earfb-classify",summary:"Fill canal with mineral oil to kill insect quietly before extraction attempt",skippable:!0},{id:"earfb-tm-perf",type:"result",module:1,title:"Suspected TM Perforation",body:"If tympanic membrane perforation is suspected, do NOT attempt removal in the ED.",recommendation:`REFER TO ENT — do not attempt removal.

SIGNS OF TM PERFORATION:
• Vertigo or nystagmus
• Sudden hearing loss
• Bleeding from canal
• Severe pain at time of FB insertion
• Object appears to be touching/impacting TM
• Poor visualization of depth

WHY REFER:
• Risk of ossicular chain damage
• Risk of middle ear contamination
• Operative microscope provides better visualization
• May need formal tympanoplasty

IF OTOTOXIC DROPS NEEDED:
• Avoid aminoglycosides (neomycin, tobramycin)
• Avoid polymyxin B
• Safe: ofloxacin, ciprofloxacin/dexamethasone`,confidence:"definitive",citation:[1,3],summary:"Suspected TM perforation — do NOT attempt removal, refer to ENT",safetyLevel:"critical"},{id:"earfb-assess",type:"info",module:2,title:"Assessment Before Removal",body:`Proper assessment is critical for first-attempt success.

VISUALIZATION:
• Use otoscope with largest speculum that fits
• Ensure adequate lighting
• Pull pinna up and back (adults) or down and back (children)
• Document object type, size, location, TM status

CONTRAINDICATION CHECK:
• TM perforation or suspected damage
• Object touching/impacting TM
• Sharp object adjacent to TM
• Multiple prior failed attempts
• Uncooperative patient without sedation option

PATIENT PREPARATION:
• Position: supine or sitting with head turned
• Consider papoose board for young children
• Procedural sedation if needed (ketamine preferred)
• Ensure suction and backup equipment ready`,citation:[2,4,5],next:"earfb-classify",summary:"Visualize with otoscope, check for TM damage, prepare patient and backup equipment",skippable:!0},{id:"earfb-classify",type:"question",module:2,title:"Foreign Body Type",body:"Classification determines optimal removal technique. What type of object is present?",options:[{label:"Insect (dead or alive)",description:"Cockroach, fly, tick, moth, ant",next:"earfb-tech-insect"},{label:"Hard sphere / bead",description:"Plastic bead, BB pellet, ball bearing",next:"earfb-tech-sphere"},{label:"Soft/compressible object",description:"Cotton, foam, paper, sponge, eraser",next:"earfb-tech-soft"},{label:"Organic material",description:"Seeds, beans, popcorn, food, plant material",next:"earfb-tech-organic"},{label:"Small particles",description:"Sand, dirt, small debris",next:"earfb-tech-particles"},{label:"Other / complex",description:"Hearing aid parts, earbuds, irregular objects",next:"earfb-tech-other"}],summary:"Classify FB type to determine optimal removal technique"},{id:"earfb-tech-insect",type:"info",module:3,title:"Insect Removal Technique",body:`STEP 1: KILL THE INSECT (if alive)
• Mineral oil drops — fill canal, wait 1-2 minutes
• Insect dies quietly, reducing trauma

STEP 2: EXTRACTION OPTIONS

Irrigation (after killing):
• Insect may float out with gentle irrigation
• Use body-temp water, low pressure

Alligator Forceps:
• Grasp leg, wing, or body segment
• Slow, gentle withdrawal
• May need to remove in pieces

Suction:
• Soft-tipped catheter
• Good for fragmented insects
• Avoid traumatizing canal

Right-Angle Hook:
• If body intact, scoop gently behind
• Rotate to position behind FB
• Withdraw slowly

TIPS:
• Have suction ready for fragments
• Expect partial removal — may need multiple passes
• Document species if possible (rarely clinically relevant)`,citation:[6,7],next:"earfb-attempt",summary:"Kill insect first with mineral oil, then irrigate or use forceps to extract",skippable:!0},{id:"earfb-tech-sphere",type:"info",module:3,title:"Hard Sphere / Bead Removal",body:`Hard, round objects are challenging because forceps slip. Use curette or hook techniques.

PRIMARY TECHNIQUE: Right-Angle Hook or Curette
• Advance hook/curette BEHIND the object
• Rotate to position tip posterior to FB
• Apply gentle posterior-to-anterior traction
• Scoop slowly and withdraw

ALTERNATIVE: Suction
• If object is small, smooth, and loose
• Soft-tipped catheter may adhere
• Works best for <3 mm objects

CYANOACRYLATE (GLUE) METHOD:
• Apply small amount to blunt end of cotton swab
• Insert into canal, contact FB
• Hold steady 60 seconds (patient cooperation critical)
• Withdraw swab + FB together
• Avoid contact with canal skin
• Success rate lower (~19%) but useful for stuck objects

AVOID: Alligator forceps (slippage risk pushes object deeper)`,citation:[3,5],next:"earfb-attempt",summary:"Use curette or hook behind sphere — avoid forceps which push round objects deeper",skippable:!0},{id:"earfb-tech-soft",type:"info",module:3,title:"Soft Object Removal",body:`Soft, compressible objects (cotton, foam, paper) are best removed with grasping instruments.

PRIMARY TECHNIQUE: Alligator Forceps
• Grasp edge or protruding surface
• Gentle traction — avoid crushing
• May need multiple passes if object fragments

ALTERNATIVE: Suction
• Soft-tipped catheter
• Good for loose, fluffy material
• May need to use with forceps for adherent material

RIGHT-ANGLE HOOK:
• Can work if you can get behind the object
• Risk of pushing deeper if object compresses

CONTRAINDICATED: Irrigation
• Spongy materials absorb water and SWELL
• Can convert easy removal to impaction
• Never irrigate cotton, foam, sponge, or paper

TIPS:
• Work slowly — these objects fragment easily
• Have multiple instruments ready
• Suction standing by for loose pieces`,citation:[1,4],next:"earfb-attempt",summary:"Grasp with alligator forceps — do NOT irrigate soft materials (they swell)",safetyLevel:"warning"},{id:"earfb-tech-organic",type:"info",module:3,title:"Organic Material Removal",body:`Seeds, beans, food particles, and plant material require DRY extraction — they swell with moisture.

CONTRAINDICATED: Irrigation
• Organic material absorbs water
• Swelling impairs removal
• Can convert simple FB to impaction

PRIMARY TECHNIQUE: Alligator Forceps
• Grasp firmly but avoid crushing
• Seeds may be slippery — may need multiple attempts
• If object crushes, remove pieces

ALTERNATIVE: Right-Angle Hook
• Get behind the object
• Scoop anteriorly
• Works well for smooth seeds

SUCTION:
• Useful for small particles or fragments
• May need in combination with forceps

SPECIAL CONSIDERATIONS:
• Beans can swell 2-3x original size if wet
• Popcorn kernels may fragment
• Seeds may have sharp edges
• If organic FB has been in place >24 hours, may have significant swelling already`,citation:[1,6],next:"earfb-attempt",summary:"Organic material swells with water — use DRY extraction only, never irrigate",safetyLevel:"warning"},{id:"earfb-tech-particles",type:"info",module:3,title:"Small Particle Removal",body:`Sand, dirt, small debris — irrigation is usually the best approach.

PRIMARY TECHNIQUE: Irrigation
• 20-50 mL syringe with 14-16 gauge plastic catheter
• Body-temperature water or saline
• Patient head tilted, affected ear up
• Direct stream along superior canal wall
• Catch effluent in basin

TECHNIQUE TIPS:
• Lukewarm water only (cold causes vertigo)
• Low pressure — avoid Waterpik (too forceful)
• Multiple passes may be needed
• 65% first-pass success rate

CONTRAINDICATIONS TO IRRIGATION:
• TM perforation (known or suspected)
• Soft/organic material (will swell)
• Button battery (water accelerates damage)
• Prior ear surgery with tympanostomy tubes

ALTERNATIVE:
• Suction catheter for visible particles
• Curette for adherent debris`,citation:[1,3],next:"earfb-attempt",summary:"Irrigate with body-temp water for small particles — contraindicated if TM perforation",skippable:!0},{id:"earfb-tech-other",type:"info",module:3,title:"Complex / Irregular Objects",body:`Hearing aid components, earbud tips, and irregular objects require individualized approach.

ASSESSMENT:
• Does it contain a battery? → Treat as button battery emergency
• Is it soft or hard?
• Can you grasp an edge?
• How deep is it?

HEARING AID COMPONENTS:
• May have battery inside — check carefully
• Usually plastic — alligator forceps appropriate
• May be custom-molded to canal shape

EARBUD TIPS:
• Soft silicone — alligator forceps
• May tear — be prepared for fragments
• Suction as backup

IRREGULAR HARD OBJECTS:
• Assess for graspable edge
• Forceps if edge present
• Hook/curette if need to get behind
• Cyanoacrylate for flat, smooth surfaces

IF UNABLE TO REMOVE:
• Low threshold for ENT referral
• Complex objects often need operative microscope`,citation:[1,4],next:"earfb-attempt",summary:"Check hearing aid parts for batteries — low threshold for ENT referral on complex objects",skippable:!0},{id:"earfb-attempt",type:"question",module:4,title:"Removal Attempt",body:`Attempt removal using the appropriate technique. Limit to 1-2 attempts — each subsequent attempt has lower success rate due to edema, bleeding, and patient distress.

BEFORE EACH ATTEMPT:
• Confirm visualization
• Confirm patient cooperation/sedation
• Have backup instruments ready
• Know your bail-out plan`,options:[{label:"Successful removal",description:"Object removed completely",next:"earfb-post-removal"},{label:"Partial removal / fragments remain",description:"Some material removed, residual FB present",next:"earfb-partial"},{label:"Failed — object still in place",description:"Unable to remove after 1-2 attempts",next:"earfb-failed"},{label:"Complication during attempt",description:"Bleeding, patient distress, suspected TM injury",next:"earfb-complication"}],summary:"Limit to 1-2 attempts — each subsequent try has lower success due to edema and bleeding",safetyLevel:"warning"},{id:"earfb-post-removal",type:"info",module:4,title:"Post-Removal Care",body:`Successful removal — document and provide aftercare instructions.

POST-PROCEDURE EXAM:
• Inspect canal for laceration or abrasion
• Visualize TM — document integrity
• Test hearing (finger rub or whisper test)

AFTERCARE:
• Keep ear dry for 24-48 hours
• Otic antibiotic drops if canal trauma present (ofloxacin or ciprodex)
• Pain control: acetaminophen or ibuprofen PRN

RETURN PRECAUTIONS:
• Increasing pain
• Drainage from ear
• Hearing loss
• Dizziness or vertigo

FOLLOW-UP:
• Not routinely needed if uncomplicated
• ENT referral if: canal laceration, TM concern, hearing change

PREVENTION COUNSELING:
• Do not insert objects in ear
• Cotton swabs should not enter canal
• Ear candles are ineffective and dangerous`,citation:[1,2],next:"earfb-dispo",summary:"Inspect canal and TM post-removal, prescribe otic drops if canal trauma present",skippable:!0},{id:"earfb-partial",type:"question",module:4,title:"Partial Removal",body:"Some material removed but fragments remain. Assess the situation.",options:[{label:"Small fragments, not concerning",description:"Minimal residual, likely to work out naturally",next:"earfb-partial-observe"},{label:"Significant residual material",description:"Substantial FB remains, needs further removal",next:"earfb-ent-referral"},{label:"Attempt another pass",description:"Good visualization, patient tolerating, likely success",next:"earfb-attempt"}],summary:"Assess residual material — small fragments may self-clear, significant residual needs ENT"},{id:"earfb-partial-observe",type:"result",module:4,title:"Observation for Residual Fragments",body:"Minimal residual material that may clear spontaneously.",recommendation:`MANAGEMENT:
• Document residual material
• Otic antibiotic drops x 5-7 days
• Keep ear dry
• Return if symptoms develop

FOLLOW-UP:
• ENT follow-up in 1-2 weeks
• May need cerumen removal to assess

RETURN PRECAUTIONS:
• Pain, drainage, or hearing change

Most small organic fragments will exfoliate with cerumen over 1-2 weeks.`,confidence:"recommended",citation:[1],summary:"Minimal residual fragments — otic antibiotic drops, ENT follow-up in 1-2 weeks"},{id:"earfb-failed",type:"info",module:4,title:"Failed Removal",body:`Unable to remove after 1-2 attempts. Do NOT continue — ENT referral is indicated.

WHY STOP:
• Each attempt causes more edema and bleeding
• Patient cooperation deteriorates
• Risk of pushing object deeper
• Risk of TM or canal injury increases
• First attempt success: 65-78%
• After 2+ failed attempts: <20%

DOCUMENT:
• Object type and location
• Techniques attempted
• Reason for failure
• Canal and TM status post-attempt

75% of EAC foreign bodies are removable in ED.
23% require operative removal under microscopy.`,citation:[3,4],next:"earfb-ent-referral",summary:"Stop after 1-2 failed attempts — success drops below 20%, refer to ENT",safetyLevel:"warning"},{id:"earfb-complication",type:"question",module:4,title:"Complication Assessment",body:"What complication occurred?",options:[{label:"Canal laceration / bleeding",description:"Visible trauma to canal skin",next:"earfb-comp-bleeding"},{label:"Suspected TM perforation",description:"Pain, hearing change, vertigo during procedure",next:"earfb-comp-tm"},{label:"Object pushed deeper",description:"FB now against or beyond TM",next:"earfb-comp-deeper"},{label:"Patient unable to tolerate",description:"Severe anxiety, pain, uncooperative",next:"earfb-comp-intolerance"}],summary:"Identify complication type — canal bleeding, TM perforation, deeper impaction, or intolerance"},{id:"earfb-comp-bleeding",type:"result",module:4,title:"Canal Laceration Management",body:"Canal skin trauma with bleeding.",recommendation:`IMMEDIATE MANAGEMENT:
• Apply gentle pressure with cotton ball
• Assess depth and extent of laceration
• Visualize TM if possible

IF MINOR LACERATION:
• Otic antibiotic drops (ofloxacin or ciprodex) x 7 days
• Keep ear dry x 1 week
• Pain control PRN
• ENT follow-up if not healing at 1 week

IF SIGNIFICANT LACERATION:
• Stop removal attempt
• ENT referral — may need operative removal
• Antibiotic drops until seen by ENT

FOREIGN BODY STILL PRESENT?
• If FB still in place, refer to ENT
• Do not continue attempts through active bleeding`,confidence:"recommended",citation:[3,8],summary:"Canal laceration — apply pressure, otic antibiotic drops, stop if significant bleeding"},{id:"earfb-comp-tm",type:"result",module:4,title:"Suspected TM Perforation",body:"Signs of tympanic membrane injury during procedure.",recommendation:`STOP REMOVAL IMMEDIATELY.

ASSESSMENT:
• Document symptoms: vertigo, tinnitus, hearing loss
• Attempt visualization of TM (may be obscured)
• Note time of suspected injury

MANAGEMENT:
• Keep ear DRY — no drops unless ENT-directed
• No ototoxic drops (aminoglycosides, polymyxin)
• If drops needed: ofloxacin or ciprofloxacin/dex only
• Pain control as needed

DISPOSITION:
• Urgent ENT referral (within 24-48 hours)
• Audiometry will be needed
• Small perforations often heal spontaneously
• Large perforations may need tympanoplasty

FOREIGN BODY:
• ENT will remove under controlled conditions
• Do NOT continue attempts`,confidence:"definitive",citation:[1,3],summary:"Stop removal immediately if TM injury suspected — urgent ENT within 24-48h",safetyLevel:"critical"},{id:"earfb-comp-deeper",type:"result",module:4,title:"Object Pushed Deeper",body:"Foreign body now in medial canal or against TM.",recommendation:`STOP — DO NOT ATTEMPT FURTHER REMOVAL.

RISKS OF CONTINUED ATTEMPTS:
• TM perforation
• Ossicular chain injury
• Hearing loss
• Object entry into middle ear

MANAGEMENT:
• Document new position
• Keep ear dry
• Urgent ENT referral

ENT WILL:
• Use operative microscope for visualization
• Have controlled environment for extraction
• May use tympanomeatal flap approach
• Can manage complications immediately

The deeper the object, the higher the complication risk. Do not attempt removal of objects at or near the TM.`,confidence:"definitive",citation:[3,4],summary:"Object pushed deeper against TM — STOP all attempts, urgent ENT referral",safetyLevel:"critical"},{id:"earfb-comp-intolerance",type:"info",module:4,title:"Patient Intolerance",body:`Patient unable to cooperate for safe removal.

OPTIONS:

1. PROCEDURAL SEDATION (if appropriate setting)
• Ketamine preferred — maintains airway reflexes
• Allows controlled removal attempt
• Consider if object is easily accessible

2. GENERAL ANESTHESIA (ENT referral)
• For pediatric patients
• For anxious/uncooperative adults
• For complex or deep objects
• For failed sedation attempt

3. DELAY AND RETRY (select cases)
• If object is stable and non-urgent
• Can attempt again with better preparation
• Not appropriate for batteries or sharp objects

PEDIATRIC CONSIDERATIONS:
• Papoose board alone often insufficient
• Parental assistance limited value
• Sedation preferred if >1 attempt needed
• Low threshold for ENT referral`,citation:[2,5],next:"earfb-ent-referral",summary:"Consider procedural sedation (ketamine) or ENT referral for uncooperative patients",skippable:!0},{id:"earfb-ent-referral",type:"result",module:4,title:"ENT Referral",body:"Referral to Otolaryngology indicated.",recommendation:`TIMING:
• EMERGENT: Button battery
• URGENT (same day): TM perforation, deep impaction, failed removal with complications
• ROUTINE (1-3 days): Failed removal without complications, patient intolerance

WHAT TO COMMUNICATE:
• Object type and location
• Techniques attempted
• Complications encountered
• Current canal and TM status
• Patient cooperation level

WHILE AWAITING ENT:
• Keep ear dry
• Antibiotic drops if canal trauma
• Pain control PRN
• Return precautions for worsening symptoms

DOCUMENTATION:
• Object description and visualized location
• Techniques attempted (including anesthesia used)
• Complications or concerns
• Post-procedure canal/TM exam
• Reason for referral`,confidence:"definitive",citation:[1,3,4],summary:"ENT referral: emergent for battery, urgent for complications, routine for failed removal"},{id:"earfb-dispo",type:"question",module:4,title:"Disposition",body:"Final disposition after successful removal.",options:[{label:"Discharge home",description:"Uncomplicated removal, no canal injury, TM intact",next:"earfb-discharge"},{label:"Discharge with ENT follow-up",description:"Minor complication, canal trauma, or concern for residual",next:"earfb-discharge-followup"}],summary:"Determine discharge with or without ENT follow-up based on complications"},{id:"earfb-discharge",type:"result",module:4,title:"Discharge — Uncomplicated",body:"Uncomplicated foreign body removal.",recommendation:`DISCHARGE INSTRUCTIONS:

EAR CARE:
• Keep ear dry for 24-48 hours
• No swimming or submerging ear
• Avoid inserting anything in ear (including Q-tips)

MEDICATIONS:
• Acetaminophen or ibuprofen for discomfort PRN
• No routine antibiotic drops needed if canal intact

RETURN IF:
• Increasing pain
• Drainage from ear (pus, blood)
• Hearing change
• Dizziness or ringing
• Fever

FOLLOW-UP:
• None routinely needed
• See PCP if concerns at 1 week

PREVENTION:
• Do not insert objects in ear
• Q-tips for outer ear only
• Hearing protection when appropriate`,confidence:"recommended",citation:[1],summary:"Keep ear dry 24-48h, no Q-tips in canal, return for pain or drainage"},{id:"earfb-discharge-followup",type:"result",module:4,title:"Discharge with ENT Follow-up",body:"Successful removal with minor complication or concern.",recommendation:`DISCHARGE WITH ENT APPOINTMENT:

INDICATIONS:
• Canal laceration or significant trauma
• Concern for residual material
• Hearing complaint post-procedure
• TM appearance abnormal

MEDICATIONS:
• Otic antibiotic drops (ofloxacin 0.3% or ciprofloxacin/dex) BID x 7 days
• Pain control PRN

PRECAUTIONS:
• Keep ear dry
• No swimming until cleared by ENT
• Return for worsening symptoms

TIMING:
• ENT appointment within 1-2 weeks
• Sooner if symptoms worsen

DOCUMENT:
• Reason for specialty follow-up
• Current status of canal and TM
• What ENT should re-evaluate`,confidence:"recommended",citation:[1,3],summary:"Otic antibiotic drops BID x 7 days, ENT follow-up in 1-2 weeks for canal trauma"}];export{d as EAR_FB_NODES,a as EAR_FB_MODULE_LABELS,c as EAR_FB_CRITICAL_ACTIONS,b as EAR_FB_CITATIONS};
