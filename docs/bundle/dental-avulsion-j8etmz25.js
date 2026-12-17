import"./shared-wxh6z97e.js";var a=[{text:"TIME IS TOOTH - reimplantation success drops dramatically with extraoral dry time >30 min",nodeId:"avulsion-start"},{text:"NEVER reimplant primary (baby) teeth - risk of damaging permanent tooth bud",nodeId:"avulsion-primary"},{text:"Handle tooth by CROWN only - never touch the root",nodeId:"avulsion-storage"},{text:"Best storage: HBSS (up to 24h) or cold milk (up to 6h) - NOT water (hypotonic)",nodeId:"avulsion-storage"},{text:"Reimplant in ED if dentist not available within 15-30 minutes",nodeId:"avulsion-reimplant-decision"},{text:"Tooth missing - obtain CXR to rule out aspiration",nodeId:"avulsion-missing"},{text:"Flexible splint for 2 weeks - rigid splints cause ankylosis",nodeId:"avulsion-splint"},{text:"Doxycycline 100mg BID x7 days first-line antibiotic (adults/children >12y)",nodeId:"avulsion-meds"},{text:"Urgent dental follow-up within 24-48 hours mandatory",nodeId:"avulsion-followup"}],b=[{id:"avulsion-start",type:"info",module:1,title:"Dental Avulsion",body:`**Complete displacement of tooth from alveolar socket** — a true dental emergency.

**TIME IS TOOTH:**
> Reimplantation success drops dramatically with extraoral dry time:
> • <5 min: ~95% survival
> • 15 min: ~80% survival
> • 30 min: ~50% survival
> • >60 min dry: Poor prognosis

**Key Question:** Is this a PRIMARY (baby) or PERMANENT tooth?

**Primary teeth are NEVER reimplanted** — risk of damaging permanent tooth bud. [1][2]`,images:[{src:"images/dental-avulsion/tooth-avulsion.jpg",alt:"Diagram of a tooth completely displaced from its alveolar socket (dental avulsion)",caption:"Dental avulsion — complete displacement from the socket. Reimplantation success: ~95% at <5 min, ~50% at 30 min, poor prognosis after 60 min dry time. CC BY-SA 3.0, Endsurg. Wikimedia Commons."}],citation:[1,2],calculatorLinks:[{id:"tooth-id",label:"Tooth Identification",kind:"info"},{id:"extraoral-time",label:"Extraoral Time Calculator"},{id:"dental-avulsion",label:"Splinting Guide",kind:"tree",node:"avulsion-splint"},{id:"tetanus",label:"Tetanus Prophylaxis",kind:"tree"}],next:"avulsion-tooth-type",summary:"Dental Avulsion — review key clinical information before proceeding"},{id:"avulsion-tooth-type",type:"question",module:1,title:"Primary or Permanent Tooth?",body:`**How to differentiate:**

| Feature | Primary (Baby) | Permanent |
|---------|---------------|----------|
| **Age** | <6 years typically | >6 years |
| **Size** | Smaller, whiter | Larger, more yellow |
| **Root** | Short, tapered | Long, blunted |
| **Crown shape** | Bulbous, rounded | More angular |
| **Number** | 20 total | 32 total |

**If uncertain:** Assume permanent and proceed with reimplantation. A dental X-ray can confirm. [1][2]`,citation:[1,2],options:[{label:"Primary (baby) tooth",next:"avulsion-primary"},{label:"Permanent tooth",next:"avulsion-assess",urgency:"critical"},{label:"Uncertain",next:"avulsion-assess",urgency:"urgent"}],summary:"Primary or Permanent Tooth? — assess clinical status to guide next management decision"},{id:"avulsion-primary",type:"result",module:1,title:"Primary Tooth — Do NOT Reimplant",body:`**Primary teeth should NEVER be reimplanted:**

**Reasons:**
• Risk of damage to underlying permanent tooth bud
• Risk of ankylosis affecting eruption
• Risk of infection

**Management:**
• Reassure parents
• Control bleeding with gauze pressure
• Soft diet for 2-3 days
• Dental follow-up within 1-2 weeks
• Monitor for infection

**If tooth fragment present:** X-ray to rule out embedded fragments. [1][2]`,recommendation:"Do NOT reimplant primary teeth. Control bleeding, reassure family, arrange dental follow-up.",confidence:"definitive",citation:[1,2],summary:"Primary Tooth — Do NOT Reimplant — determine disposition and follow-up plan based on clinical findings"},{id:"avulsion-assess",type:"info",module:1,title:"Assess the Situation",body:`**Critical Assessment:**

1. **Time since avulsion:**
   • <60 min: Good prognosis
   • >60 min dry: Poor prognosis but still attempt

2. **Storage medium:**
   • HBSS (Hank's Balanced Salt Solution): Best, up to 24h
   • Milk: Good, up to 6h
   • Saliva (in mouth): Acceptable, up to 2h
   • Saline: Acceptable, up to 2h
   • Water: Poor (hypotonic, damages cells)
   • Dry: Worst

3. **Tooth condition:**
   • Clean root vs. contaminated
   • Root fracture present?
   • Crown damage?

4. **Socket condition:**
   • Intact vs. fractured
   • Clot present? [1][2][3]`,citation:[1,2,3],next:"avulsion-has-tooth",summary:"Assess the Situation — review key clinical information before proceeding"},{id:"avulsion-has-tooth",type:"question",module:1,title:"Is the Tooth Present?",body:`**Locate the avulsed tooth:**

• Check the scene (ground, sports equipment)
• Check patient's mouth (aspiration risk!)
• Check clothing, hands

**If tooth not found:**
• CXR to rule out aspiration
• Consider tooth embedded in soft tissue
• X-ray of lips/face if swelling

**WARNING:** If tooth cannot be located and patient has respiratory symptoms → CXR immediately. [1][2]`,citation:[1,2],options:[{label:"Tooth present and available",next:"avulsion-storage",urgency:"critical"},{label:"Tooth not found — search ongoing",next:"avulsion-missing",urgency:"urgent"},{label:"Already reimplanted (by patient/bystander)",next:"avulsion-already-reimplanted"}],summary:"Is the Tooth Present? — assess clinical status to guide next management decision"},{id:"avulsion-missing",type:"info",module:1,title:"Missing Tooth",body:`**If tooth cannot be located:**

1. **Rule out aspiration:**
   • CXR (PA and lateral)
   • Tooth in bronchus requires urgent removal

2. **Rule out embedded tooth:**
   • Palpate lips, cheeks
   • X-ray soft tissue if suspicious
   • CT face if significant swelling

3. **Rule out ingestion:**
   • Usually benign, will pass
   • Inform patient

4. **Document:**
   • Tooth not found
   • Imaging obtained
   • Dental referral for prosthetic options [1][2]`,citation:[1,2],next:"avulsion-followup",summary:"Missing Tooth — review key clinical information before proceeding"},{id:"avulsion-storage",type:"info",module:2,title:"Proper Tooth Handling",body:`**CRITICAL: Protect the periodontal ligament (PDL) cells**

**DO:**
• Handle by CROWN only (white part)
• Keep tooth moist at all times
• Rinse gently with saline if contaminated
• Place in storage medium immediately

**DO NOT:**
• Touch the root
• Scrub or scrape the root
• Let tooth dry out
• Wrap in tissue/gauze (dries it out)
• Use water (hypotonic, kills cells)

**Best Storage Media (in order):**
1. HBSS (Save-A-Tooth kit) — up to 24h
2. Cold milk — up to 6h
3. Saliva (patient's mouth) — up to 2h
4. Saline — up to 2h [1][2][3]`,citation:[1,2,3],next:"avulsion-reimplant-decision",summary:"Proper Tooth Handling — review key clinical information before proceeding"},{id:"avulsion-reimplant-decision",type:"question",module:2,title:"Reimplantation Decision",body:`**Who should reimplant?**

**Reimplant in ED if:**
• Dentist not immediately available
• Tooth has been extraoral >15-30 min
• Every minute counts!

**Wait for dentist if:**
• Dentist available within 15-30 min
• Tooth properly stored
• Open apex (immature root) — needs specialist

**Contraindications to reimplantation:**
• Severe caries (decayed tooth)
• Advanced periodontal disease
• Uncooperative patient
• Primary tooth [1][2]`,citation:[1,2],options:[{label:"Reimplant now in ED",next:"avulsion-reimplant",urgency:"critical"},{label:"Store and transport to dentist",next:"avulsion-transport",urgency:"urgent"},{label:"Poor prognosis but attempt reimplant",next:"avulsion-poor-prognosis"}],summary:"Reimplantation Decision — assess clinical status to guide next management decision"},{id:"avulsion-transport",type:"info",module:2,title:"Transport to Dentist",body:`**If dentist available quickly:**

1. **Store tooth properly:**
   • HBSS (if available)
   • Cold whole milk (most accessible)
   • Patient's saliva (in cheek — if cooperative)

2. **Call ahead** to dentist/oral surgeon

3. **Transport immediately** — time is critical

4. **Give patient:**
   • Pain control
   • Gauze for socket bleeding
   • Written instructions

**If no dentist available within 1 hour → Reimplant in ED.** [1][2]`,citation:[1,2],next:"avulsion-followup",summary:"Transport to Dentist — review key clinical information before proceeding"},{id:"avulsion-reimplant",type:"info",module:3,title:"ED Reimplantation Technique",body:`**Step-by-Step Reimplantation:**

**1. Prepare the socket:**
• Gently irrigate with saline to remove clot
• Do NOT curette the socket
• Local anesthesia (lidocaine with epi — dental block or infiltration)

**2. Prepare the tooth:**
• Handle by crown only
• Rinse gently with saline if contaminated
• Do NOT scrub the root
• If dry >60 min: soak in HBSS or saline x 30 min

**3. Insert the tooth:**
• Orient correctly (curve faces lip)
• Insert with gentle steady pressure
• Seat fully into socket
• Have patient bite on gauze to maintain position

**4. Confirm position:**
• X-ray to confirm seating
• Check occlusion (bite) [1][2][3]`,citation:[1,2,3],next:"avulsion-splint",summary:"ED Reimplantation Technique — review key clinical information before proceeding"},{id:"avulsion-poor-prognosis",type:"info",module:3,title:"Poor Prognosis — Still Attempt",body:`**Even with prolonged extraoral time, attempt reimplantation:**

**Rationale:**
• May maintain space for future implant
• May allow bone preservation
• Better than no tooth aesthetically
• Root resorption likely but buys time

**Expected outcomes >60 min dry:**
• High risk of root resorption
• May need extraction in 2-5 years
• Serves as space maintainer

**Pre-soak protocol:**
• Soak tooth in HBSS or saline for 30 min before reimplanting
• Consider fluoride treatment per dental protocols

Proceed with reimplantation technique. [1][2]`,citation:[1,2],next:"avulsion-reimplant",summary:"Poor Prognosis — Still Attempt — review key clinical information before proceeding",skippable:!0},{id:"avulsion-already-reimplanted",type:"info",module:3,title:"Already Reimplanted",body:`**If tooth was reimplanted at scene:**

**This is ideal! Fastest reimplantation = best outcomes.**

**ED management:**
1. Do NOT remove and re-reimplant
2. Confirm proper positioning (X-ray)
3. Check occlusion
4. Splint if loose
5. Give medications (antibiotics, tetanus)
6. Arrange urgent dental follow-up

**Assess position:**
• Tooth should be at same level as adjacent teeth
• Crown should face correct direction
• If grossly malpositioned → reposition with gentle pressure [1][2]`,citation:[1,2],next:"avulsion-splint",summary:"Already Reimplanted — review key clinical information before proceeding"},{id:"avulsion-splint",type:"info",module:4,title:"Splinting Technique",body:`**Flexible splint is standard of care:**

**Goal:** Stabilize tooth while allowing physiologic movement.

---

**ED SPLINTING: STEP-BY-STEP**

**Materials (pick one method):**
• 2-octyl cyanoacrylate (Dermabond) + N95 nasal bridge strip
• COE-PAK periodontal dressing
• Suture foil from suture pack + skin glue

---

**METHOD 1: Dermabond + N95 Strip (Preferred)**

**Step 1 — Prepare:**
• Cut metal nasal bridge from N95 mask
• Round any sharp edges
• Dry the tooth and adjacent teeth with gauze

**Step 2 — Initial adhesion:**
• Apply Dermabond to mesial and distal edges of reimplanted tooth
• Adhere to adjacent teeth on each side
• Hold firm pressure x 30 seconds

**Step 3 — Splint placement:**
• Apply Dermabond to inner aspect of nasal bridge strip
• Apply Dermabond to buccal (front) surface of target tooth + 1-2 teeth on each side
• Press strip firmly against teeth
• Hold under pressure x 1 minute

**Step 4 — Verify:**
• Confirm stability
• Check occlusion (bite alignment)

---

**METHOD 2: COE-PAK (periodontal dressing):**
• Mix catalyst and base paste until uniform color
• Roll into a rope shape
• Apply across labial (front) and lingual (back) surfaces
• Mold to cover 2-3 teeth on each side of avulsed tooth
• Hardens in ~10 minutes

---

**METHOD 3: Suture foil + Dermabond:**
• Cut foil from suture packaging to span 3-5 teeth
• Apply Dermabond to foil and buccal tooth surfaces
• Press and hold x 1 minute

---

**Duration:**
• 2 weeks: Standard (extraoral dry time <60 min)
• 4 weeks: If extraoral dry time >60 min or alveolar fracture (IADT 2020)

**⚠️ Rigid splints are NOT recommended** — cause ankylosis. [1][2][3][5]`,citation:[1,2,3,5],next:"avulsion-xray",summary:"Splinting Technique — review key clinical information before proceeding"},{id:"avulsion-xray",type:"info",module:4,title:"Post-Reimplantation Imaging",body:`**Obtain X-ray after reimplantation:**

**Confirm:**
• Tooth fully seated in socket
• Correct orientation
• No root fracture
• No alveolar fracture
• No foreign body

**Additional imaging if:**
• Multiple teeth involved
• Alveolar fracture suspected
• Mandible/maxilla fracture suspected → CT face
• Tooth fragments missing → soft tissue X-ray

**Document tooth number and position.** [1][2]`,citation:[1,2],next:"avulsion-meds",summary:"Post-Reimplantation Imaging — review key clinical information before proceeding"},{id:"avulsion-meds",type:"info",module:5,title:"Medications",body:`**Standard medications after avulsion reimplantation:**

**1. Antibiotics (evidence-based):**
• [Doxycycline](#/drug/doxycycline/dental) 100 mg BID x 7 days (adults/children >12y)
• Or [Amoxicillin](#/drug/amoxicillin/dental) if <12y or doxycycline contraindicated
• Penicillin allergy: Clindamycin

**2. Tetanus prophylaxis:**
• Per standard wound guidelines
• Td/Tdap if >5 years since last booster
• TIG if unvaccinated/unknown

**3. Pain control:**
• NSAIDs (ibuprofen) first-line
• Avoid aspirin (bleeding)
• Opioids rarely needed

**4. Chlorhexidine rinse:**
• 0.12% BID x 2 weeks
• Start day after reimplantation [1][2][4]`,citation:[1,2,4],treatment:{firstLine:{drug:"Doxycycline",dose:"100 mg",route:"PO",frequency:"BID",duration:"7 days",notes:"First-line for adults and children >12y"},alternative:{drug:"Amoxicillin",dose:"500 mg (adults) or 25 mg/kg (peds)",route:"PO",frequency:"TID",duration:"7 days",notes:"For children <12y or doxycycline contraindicated"},monitoring:"Watch for signs of infection, root resorption at follow-up"},next:"avulsion-instructions",summary:"Medications — review key clinical information before proceeding",skippable:!0},{id:"avulsion-instructions",type:"info",module:5,title:"Patient Instructions",body:`**Discharge Instructions:**

**Diet:**
• Soft diet x 2 weeks
• Avoid biting on affected tooth
• No hard, crunchy, or sticky foods

**Oral hygiene:**
• Gentle brushing with soft brush
• Chlorhexidine rinse BID
• No flossing around affected tooth x 2 weeks

**Activity:**
• No contact sports x 4 weeks
• Mouthguard when cleared for sports

**Warning signs — return if:**
• Increasing pain
• Swelling
• Fever
• Tooth becomes very loose
• Abscess formation
• Tooth changes color (darkens) [1][2]`,citation:[1,2],next:"avulsion-followup",summary:"Patient Instructions — review key clinical information before proceeding"},{id:"avulsion-followup",type:"info",module:6,title:"Dental Follow-up",body:`**URGENT dental follow-up is essential:**

**Timeline:**
• 24-48 hours: Dental evaluation, permanent splint if needed
• 2 weeks: Splint removal, assess healing
• 4 weeks: Clinical and radiographic evaluation
• 3 months: Pulp vitality testing
• 6 months: Repeat evaluation
• Annually x 5 years: Monitor for resorption

**Expected Complications:**
• **Root resorption** (most common, especially if dry >30 min)
• **Pulp necrosis** (may need root canal)
• **Ankylosis** (fusion to bone)
• **Infection**

**Communicate prognosis honestly** — even optimal care may result in eventual tooth loss. [1][2]`,citation:[1,2],next:"avulsion-disposition",summary:"Dental Follow-up — review key clinical information before proceeding"},{id:"avulsion-disposition",type:"question",module:6,title:"Disposition",body:`**Most dental avulsions can be discharged:**

**Admission considerations:**
• Associated maxillofacial fractures
• Airway compromise
• Severe bleeding not controlled
• Multiple dental injuries requiring OR
• Unable to tolerate PO (IV antibiotics needed)

**Before discharge:**
• Reimplantation complete (or tooth properly stored with patient)
• Splint in place
• Medications prescribed
• Dental follow-up arranged within 24-48h
• Written instructions given [1][2]`,citation:[1,2],options:[{label:"Discharge with dental follow-up",next:"avulsion-discharge"},{label:"Admit — associated injuries",next:"avulsion-admit",urgency:"urgent"},{label:"Transfer — needs oral surgery",next:"avulsion-transfer"}],summary:"Disposition — assess clinical status to guide next management decision"},{id:"avulsion-discharge",type:"result",module:6,title:"Discharge",body:`**Discharge Checklist:**

✓ Tooth reimplanted or stored properly
✓ Splint applied if reimplanted
✓ Post-procedure X-ray obtained
✓ Antibiotics prescribed (doxycycline or amoxicillin)
✓ Tetanus updated if needed
✓ Pain control prescribed
✓ Chlorhexidine rinse prescribed
✓ Soft diet instructions
✓ Warning signs reviewed
✓ **Dental follow-up in 24-48 hours**

**Give written instructions** — families are often in shock. [1][2]`,recommendation:"Discharge with antibiotics, pain control, and urgent dental follow-up within 24-48 hours.",confidence:"recommended",citation:[1,2],summary:"Discharge — determine disposition and follow-up plan based on clinical findings"},{id:"avulsion-admit",type:"result",module:6,title:"Admission",body:`**Admit if:**

• **Maxillofacial fractures** requiring observation/surgery
• **Airway compromise**
• **Uncontrolled bleeding**
• **Multiple injuries** requiring staged repair
• **Unable to tolerate PO** (IV antibiotics)

**Consultations:**
• Oral and maxillofacial surgery
• ENT if airway involvement
• Trauma surgery if polytrauma

**Continue dental care:**
• Splinting if not already done
• IV antibiotics if indicated
• Pain control [1][2]`,recommendation:"Admit for associated maxillofacial injuries or airway concerns. OMFS consultation.",confidence:"recommended",citation:[1,2],summary:"Admission — determine disposition and follow-up plan based on clinical findings"},{id:"avulsion-transfer",type:"result",module:6,title:"Transfer",body:`**Transfer if:**

• Complex maxillofacial fractures beyond local capability
• Need for emergent oral surgery not available
• Pediatric dental specialist needed

**Before transfer:**
• Stabilize airway
• Control bleeding
• Reimplant tooth if possible (or store properly)
• Apply temporary splint
• Start antibiotics
• Document time of avulsion

**Communicate:**
• Time of injury
• Storage medium used
• Interventions performed
• X-ray findings [1][2]`,recommendation:"Transfer to facility with OMFS coverage. Stabilize and reimplant before transport if possible.",confidence:"recommended",citation:[1,2],summary:"Transfer — determine disposition and follow-up plan based on clinical findings"}],c=["Recognition","Storage/Transport","Reimplantation","Splinting","Medications","Follow-up"],d=[{num:1,text:"UpToDate - Evaluation and management of dental injuries in children. 2024."},{num:2,text:"International Association of Dental Traumatology (IADT) Guidelines. Dental Traumatology. 2020;36(4):331-342."},{num:3,text:"EB Medicine - Dental Emergencies in the Emergency Department. Emergency Medicine Practice. 2021."},{num:4,text:"American Academy of Pediatric Dentistry. Management of Acute Dental Trauma. Pediatr Dent. 2022;44(5):413-421."},{num:5,text:"Roberts JR, Hedges JR. Roberts and Hedges' Clinical Procedures in Emergency Medicine and Acute Care. 7th ed. Chapter 64: Emergency Dental Procedures. Elsevier; 2019."}];export{b as DENTAL_AVULSION_NODES,c as DENTAL_AVULSION_MODULE_LABELS,a as DENTAL_AVULSION_CRITICAL_ACTIONS,d as DENTAL_AVULSION_CITATIONS};
