import"./shared-qab3xfew.js";var a=[{text:"Ellis III = EMERGENCY - exposed pulp viable only 3-6 hours, apply calcium hydroxide + same-day dental",nodeId:"dental-ellis3"},{text:"Permanent tooth avulsion: TIME IS TOOTH - reimplant within 60 min, store in milk or HBSS",nodeId:"dental-avulsion-permanent"},{text:"NEVER reimplant primary (baby) teeth - risk of damaging permanent tooth bud",nodeId:"dental-avulsion-primary"},{text:"Handle avulsed tooth by CROWN only - never touch or scrub the root",nodeId:"dental-avulsion-reimplant"},{text:"Intrusion >3mm needs surgical repositioning - do not force eruption",nodeId:"dental-intrusion"},{text:"Alveolar fracture = open fracture - requires antibiotics and rigid splinting 4 weeks",nodeId:"dental-alveolar"},{text:"Flexible splint 7-14 days for most luxations - rigid splints cause ankylosis",nodeId:"dental-splinting"},{text:"Account for all tooth fragments - CXR if aspiration suspected",nodeId:"dental-ellis-assess"}],b=[{id:"dental-trauma-start",type:"info",module:1,title:"Dental Trauma — Assessment",body:`[Dental Trauma Steps Summary](#/info/dental-trauma-steps)

**Dental trauma classification:** [1][2]

**Crown Fractures (Ellis Classification):**
• Ellis I — Enamel only
• Ellis II — Enamel + Dentin
• Ellis III — Enamel + Dentin + Pulp exposure

**Luxation Injuries:**
• Concussion, Subluxation
• Extrusive, Lateral, Intrusive luxation

**Other:**
• Root fractures
• Alveolar fractures
• Avulsion (complete displacement)

**First priority:** Locate ALL tooth fragments. If not found, CXR to rule out aspiration. [1]`,citation:[1,2],images:[{src:"images/dental-trauma/ellis-classes.svg",alt:"Longitudinal section of a single-rooted tooth showing enamel (outer cap), dentin (middle) and pulp (central chamber and canal), with three arrows marking how deep each Ellis class reaches: Ellis I enamel only, Ellis II into dentin, Ellis III into the pulp",caption:"Tooth layers and Ellis fracture depth: I = enamel only, II = enamel + dentin, III = pulp exposed (original diagram).",uncapped:!0}],next:"dental-primary-or-permanent",summary:"Dental Trauma — Assessment — review key clinical information before proceeding"},{id:"dental-primary-or-permanent",type:"question",module:1,title:"Primary or Permanent Dentition?",body:`**Critical distinction affects management:** [1][2]

| Feature | Primary (Baby) | Permanent |
|---------|---------------|----------|
| **Age** | Typically <6 years | >6 years |
| **Size** | Smaller, whiter | Larger, yellowish |
| **Shape** | Bulbous, rounded | More angular |
| **Root** | Short, tapered | Long, blunted |
| **Count** | 20 total | 32 total |

**Mixed dentition (ages 6-12):** Both present

**Key differences in management:**
• Primary avulsion: NEVER reimplant
• Primary intrusion: Allow spontaneous eruption
• Permanent teeth: More aggressive intervention`,citation:[1,2],options:[{label:"Primary (Baby) Teeth",description:"Typically age <6, smaller whiter teeth",next:"dental-primary-management"},{label:"Permanent Teeth",description:"Age >6, larger more angular teeth",next:"dental-injury-type"},{label:"Mixed Dentition",description:"Both primary and permanent affected",next:"dental-injury-type"}],summary:"Primary or Permanent Dentition? — assess clinical status to guide next management decision"},{id:"dental-primary-management",type:"info",module:1,title:"Primary Tooth Trauma — Key Principles",body:`**Primary teeth management is CONSERVATIVE:** [1][3]

**Avulsion:**
• NEVER reimplant — risk of damaging permanent tooth bud
• Control bleeding with pressure
• Soft diet 2-3 days
• Dental follow-up 1-2 weeks

**Luxation:**
• Observation usually sufficient
• Extract only if severely mobile and aspiration risk
• Monitor for infection, color change

**Intrusion:**
• Allow spontaneous re-eruption (5-8 weeks)
• Do NOT attempt to pull out
• Refer to a pediatric dental team within a couple of days (IADT 2020); do not wait for re-eruption

**Fractures:**
• Ellis I-II: Smooth edges, dental follow-up
• Ellis III: Calcium hydroxide if accessible, dental referral

**Main concern:** Damage to underlying permanent tooth bud (20-30% risk with severe trauma) [3]`,citation:[1,3],next:"dental-injury-type",summary:"Primary Tooth Trauma — Key Principles — review key clinical information before proceeding"},{id:"dental-injury-type",type:"question",module:1,title:"Type of Dental Injury?",body:`**Identify the primary injury pattern:** [1][2]

**Examine for:**
• Crown damage (fracture line, exposed dentin/pulp)
• Tooth mobility (compared to adjacent teeth)
• Tooth position (displaced, intruded, extruded)
• Gingival bleeding
• Occlusion changes (bite feels "off")
• Empty socket (avulsion)`,citation:[1,2],options:[{label:"Crown Fracture (Ellis)",description:"Chipped or broken tooth surface",next:"dental-ellis-assess"},{label:"Luxation Injury",description:"Tooth loose, displaced, or pushed into bone",next:"dental-luxation-type"},{label:"Alveolar Fracture",description:"Segment of teeth + bone moves together",next:"dental-alveolar"},{label:"Avulsion",description:"Tooth completely out of socket",next:"dental-avulsion-assess"},{label:"Multiple/Combined",description:"More than one injury type",next:"dental-ellis-assess"}],summary:"Type of Dental Injury? — assess clinical status to guide next management decision"},{id:"dental-ellis-assess",type:"question",module:2,title:"Ellis Classification",body:`**Identify fracture depth:** [1][4]

**Ellis I — Enamel only:**
• Smooth, whitish chip
• No sensitivity to air/cold
• Routine dental follow-up

**Ellis II — Enamel + Dentin:**
• Yellow/ivory dentin exposed
• Sensitive to air, touch, temperature
• May have slight bleeding

**Ellis III — Enamel + Dentin + PULP:**
• Pink pulp tissue visible or bleeding
• Severe pain
• **DENTAL EMERGENCY**`,citation:[1,4],options:[{label:"Ellis I — Enamel Only",description:"White chip, no sensitivity",next:"dental-ellis1"},{label:"Ellis II — Dentin Exposed",description:"Yellow layer visible, temperature sensitive",next:"dental-ellis2"},{label:"Ellis III — Pulp Exposed",description:"Pink tissue or active bleeding from tooth",next:"dental-ellis3",urgency:"critical"}],summary:"Ellis Classification — assess clinical status to guide next management decision"},{id:"dental-ellis1",type:"result",module:2,title:"Ellis I — Enamel Fracture",body:`**Enamel-only fracture — lowest urgency:** [1][4]

**Exam findings:**
• White, chalky chip
• Smooth or rough edges
• No temperature sensitivity
• No bleeding

**ED Management:**
• File/smooth rough edges if causing lip irritation
• Can use emery board or fine file
• Reassure patient

**No urgency for dental referral.**

**Discharge instructions:**
• Routine dental follow-up (days to weeks)
• Cosmetic repair if desired
• Return if pain develops (may indicate deeper injury)`,recommendation:"Smooth rough edges if needed. Routine dental follow-up. No urgent intervention required.",confidence:"definitive",citation:[1,4],summary:"Ellis I: enamel only (white chip) — smooth sharp edges with emery board, dental follow-up 1-2 weeks"},{id:"dental-ellis2",type:"result",module:2,title:"Ellis II — Dentin Exposure",body:`**Dentin exposed — protect from sensitivity and infection:** [1][4]

**Exam findings:**
• Yellow/ivory dentin visible
• Sensitive to air, cold, touch
• May have slight bleeding from dentinal tubules

**ED Management:**
1. Irrigate with saline
2. Apply **calcium hydroxide paste** to exposed dentin
3. Cover with **glass ionomer cement** or dental wax
4. Alternative: Aluminum foil barrier

**Medications:**
• Ibuprofen 400-600 mg Q6h PRN
• Acetaminophen 1000 mg Q6-8h PRN

**Disposition:**
• Urgent dental follow-up within **24 hours**
• Soft diet
• Avoid extreme temperatures`,recommendation:"Cover exposed dentin with calcium hydroxide + temporary seal. Dental follow-up within 24 hours.",confidence:"definitive",citation:[1,4],treatment:{firstLine:{drug:"Calcium hydroxide paste",dose:"Apply thin layer over exposed dentin",route:"Topical",frequency:"Once",duration:"Until dental follow-up",notes:"Cover with glass ionomer, zinc oxide, or foil barrier"},monitoring:"Dental follow-up within 24 hours for definitive treatment"},summary:"Ellis II: dentin exposed (yellow layer) — cover with CaOH or GIC, dental follow-up within 24h"},{id:"dental-ellis3",type:"result",module:2,title:"Ellis III — PULP EXPOSURE",body:`**DENTAL EMERGENCY: cover the exposed pulp now. A delay of hours to days does not mean the pulp is lost:** [1][4][5]

**Exam findings:**
• Pink pulp tissue visible
• Active bleeding from tooth center
• Severe pain

**ED Management — Time Critical:**
1. **Control bleeding:** Gentle pressure with saline gauze × 3-5 min
2. **Apply calcium hydroxide paste** directly over exposed pulp
3. **Cover/seal:** Glass ionomer cement, zinc oxide, or foil
4. **SAME-DAY dental referral** — ideally within 3 hours

[IMAGE: Tooth Fracture with Pulp Exposure](#/image/dental-trauma/fractured-tooth-pulp.jpg)

**Antibiotics:**
• [Amoxicillin](#/drug/amoxicillin/dental) 500 mg TID × 5 days
• PCN allergy: [Clindamycin](#/drug/clindamycin/dental) 300 mg TID × 5 days

**Prognosis:**
• <3 hours: 60-70% pulp survival
• 3-6 hours: 30-40%
• >6 hours: <20% (root canal likely needed)`,recommendation:"EMERGENCY: Apply calcium hydroxide, seal, antibiotics. Same-day dental referral required.",confidence:"definitive",citation:[1,4,5],treatment:{firstLine:{drug:"Amoxicillin",dose:"500 mg",route:"PO",frequency:"TID",duration:"5 days",notes:"Start immediately for pulp exposure"},alternative:{drug:"Clindamycin",dose:"300 mg",route:"PO",frequency:"TID",duration:"5 days",notes:"Penicillin allergy"},monitoring:"Same-day dental referral for definitive pulp capping or root canal"},summary:"Ellis III: pulp exposed (pink/bleeding center) — dental emergency, CaOH cover, urgent dental within hours"},{id:"dental-luxation-type",type:"question",module:3,title:"Luxation Type",body:`**Classify the luxation injury:** [1][2][6]

**Concussion:** Tender to percussion, no mobility, no displacement

**Subluxation:** Loose but in normal position

**Extrusive:** Tooth pushed partially OUT of socket (appears longer)

**Lateral:** Tooth displaced forward/backward/sideways

**Intrusive:** Tooth pushed INTO the bone (appears shorter)

`,citation:[1,2,6],options:[{label:"Concussion",description:"Tender but not loose, normal position",next:"dental-concussion"},{label:"Subluxation",description:"Loose but in normal position",next:"dental-subluxation"},{label:"Extrusive Luxation",description:"Tooth pushed outward, appears longer",next:"dental-extrusive"},{label:"Lateral Luxation",description:"Tooth displaced forward/backward",next:"dental-lateral"},{label:"Intrusive Luxation",description:"Tooth pushed into bone, appears shorter",next:"dental-intrusion",urgency:"urgent"}],summary:"Luxation Type — assess clinical status to guide next management decision"},{id:"dental-concussion",type:"result",module:3,title:"Concussion — Minimal Injury",body:`**Tooth tender but stable:** [1][6]

**Exam findings:**
• Pain to percussion (tapping tooth)
• NO mobility
• NO displacement
• Normal X-ray

**Management:**
• Observation only
• Soft diet × 2 weeks
• Monitor for color change (sign of necrosis)

**No splinting required.**

**Follow-up:**
• Dental check if symptoms persist
• Return if tooth darkens or pain worsens

**Prognosis:** Excellent — pulp necrosis rare (~3%)`,recommendation:"Observation only. Soft diet. Follow up if pain persists or tooth discolors.",confidence:"definitive",citation:[1,6],summary:"Concussion — Minimal Injury — determine disposition and follow-up plan based on clinical findings"},{id:"dental-subluxation",type:"result",module:3,title:"Subluxation — Loose Tooth",body:`**Tooth loose but not displaced:** [1][6]

**Exam findings:**
• Increased mobility (wiggles)
• Normal position
• May have gingival bleeding
• Tender to percussion

**Management:**
• **Flexible splint × 2 weeks** (if significantly mobile)
• Soft diet
• Chlorhexidine rinse 0.12% BID × 1 week

**Splinting technique:**
• Wire-composite or resin-bonded
• Do NOT use rigid splints (causes ankylosis)

**Antibiotics:** Not routinely indicated

**Follow-up:**
• Dental within 1 week
• Monitor for pulp necrosis (color change)`,recommendation:"Flexible splint if significantly loose. Soft diet. Dental follow-up within 1 week.",confidence:"definitive",citation:[1,6],summary:"Subluxation: tooth mobile but not displaced — soft diet, dental follow-up within 1 week"},{id:"dental-extrusive",type:"result",module:3,title:"Extrusive Luxation",body:`**Tooth pushed outward — reposition and splint:** [1][6]

**Exam findings:**
• Tooth appears longer than adjacent teeth
• Very loose
• Elevated from socket

**ED Management:**
1. **Reposition:** Gentle finger pressure back into socket
2. **Verify occlusion:** Should meet normally with bite
3. **Flexible splint × 2 weeks**

**Anesthesia:** Local infiltration if needed for repositioning

**Medications:**
• Chlorhexidine rinse 0.12% BID
• Analgesics PRN
• Antibiotics not routinely needed

**Follow-up:**
• Dental within 24-48 hours
• Monitor for pulp necrosis — may need root canal

**Prognosis:** Moderate — higher necrosis risk than subluxation`,recommendation:"Reposition gently into socket, flexible splint × 2 weeks. Dental follow-up 24-48h.",confidence:"definitive",citation:[1,6],summary:"Extrusive Luxation — determine disposition and follow-up plan based on clinical findings"},{id:"dental-lateral",type:"result",module:3,title:"Lateral Luxation",body:`**Tooth displaced forward or backward — reposition carefully:** [1][6]

**Exam findings:**
• Tooth angled forward (labially) or backward (palatally/lingually)
• Usually locked in position due to alveolar bone impaction
• Occlusion disturbed
• High-pitched percussion sound

**ED Management:**
1. **Reposition first** (before bone reduction if fractured)
2. Firm digital pressure to unlock and guide back
3. May need to disengage from bony lock
4. **Flexible splint × 4 weeks** (additional 4 weeks if marginal bone or socket wall is fractured)

**Imaging:** Periapical + occlusal X-rays to rule out root/alveolar fracture

**High risk for pulp necrosis (~77%)** — prepare patient for likely root canal

**Consider antibiotics** if alveolar fracture suspected

**Follow-up:** Dental within 24 hours`,recommendation:"Reposition and flexible splint × 4 weeks. High necrosis risk. Dental follow-up within 24h.",confidence:"definitive",citation:[1,6],summary:"Lateral Luxation — determine disposition and follow-up plan based on clinical findings"},{id:"dental-intrusion",type:"result",module:3,title:"Intrusive Luxation",body:`**Tooth pushed INTO bone — management depends on depth:** [1][6][7]

**Exam findings:**
• Tooth appears shorter than neighbors
• May be partially covered by gum
• Minimal mobility (locked in bone)
• High-pitched percussion sound

**Management by depth:**

| Depth | Permanent Teeth | Primary Teeth |
|-------|-----------------|---------------|
| **<3 mm** | Allow spontaneous eruption (4-6 weeks) | Allow eruption |
| **3-7 mm** | Orthodontic traction OR surgical repositioning | Refer pediatric dentist |
| **>7 mm** | Surgical repositioning, splint × 4 weeks | May need extraction |

**DO NOT attempt to pull out intruded tooth manually.**

**Pulp prognosis:** Near 100% necrosis in mature teeth. Root canal typically needed within 2 weeks.

**Follow-up:** Same-day dental/oral surgery referral for >3mm intrusion`,recommendation:"Management depends on root maturity and depth (IADT 2020). Mature permanent tooth: under 3 mm, allow re-eruption; 3-7 mm, surgical or orthodontic repositioning; over 7 mm, surgical repositioning. Immature permanent tooth or primary tooth: allow spontaneous re-eruption at any depth. Do not reposition in the ED. Same-day referral.",confidence:"definitive",citation:[1,6,7],summary:"Intrusion: tooth pushed into socket — do NOT attempt to reposition, dental/OMFS referral promptly"},{id:"dental-alveolar",type:"result",module:4,title:"Alveolar Fracture",body:`**Fracture of bone housing teeth — ORAL SURGERY REFERRAL:** [1][8]

**Exam findings:**
• Multiple teeth move TOGETHER as a segment
• Palpable bone step deformity
• Malocclusion (bite feels "off")
• Gingival bleeding

**Imaging:** Periapical, occlusal, panorex, ± CBCT

**ED Management:**
1. **Closed reduction** under local anesthesia (before swelling)
2. **Reposition teeth FIRST** if luxated (then reduce bone)
3. **Splinting:** Rigid or semi-rigid × **3-4 weeks**
4. **Antibiotics** (open fracture):
   • [Amoxicillin](#/drug/amoxicillin/dental) 500 mg TID × 5-7 days
   • Or [Cephalexin](#/drug/cephalexin/dental) 500 mg QID
5. **Tetanus** update if indicated

**Referral:** Oral surgery same day for definitive splinting

**Complex fractures may need ORIF.**`,recommendation:"Alveolar fracture = open fracture. Reduce, splint 3-4 weeks, antibiotics. Oral surgery referral.",confidence:"definitive",citation:[1,8],treatment:{firstLine:{drug:"Amoxicillin",dose:"500 mg",route:"PO",frequency:"TID",duration:"5-7 days",notes:"Alveolar fracture = open fracture, antibiotics indicated"},monitoring:"Oral surgery same-day for definitive splinting, 3-4 week healing"},summary:"Alveolar Fracture — determine disposition and follow-up plan based on clinical findings"},{id:"dental-avulsion-assess",type:"question",module:5,title:"Tooth Avulsion",body:`**Complete displacement from socket — TIME CRITICAL:** [1][2][9]

**Reimplantation success drops rapidly:**
• <5 min dry: ~95% survival
• 15 min dry: ~80%
• 30 min dry: ~50%
• >60 min dry: Poor prognosis

**First:** Confirm primary vs. permanent tooth

**NEVER reimplant primary teeth** — damages permanent bud`,citation:[1,2,9],options:[{label:"Primary Tooth Avulsion",description:"Baby tooth out of socket",next:"dental-avulsion-primary"},{label:"Permanent Tooth Avulsion",description:"Adult tooth out of socket",next:"dental-avulsion-permanent",urgency:"critical"}],summary:"Tooth Avulsion — assess clinical status to guide next management decision"},{id:"dental-avulsion-primary",type:"result",module:5,title:"Primary Tooth Avulsion",body:`**DO NOT REIMPLANT primary teeth:** [1][3]

**Risks of reimplanting primary teeth:**
• Damage to underlying permanent tooth bud
• Ankylosis interfering with eruption
• Infection

**Management:**
• Reassure parents — this is the correct approach
• Control bleeding with gauze pressure
• Soft diet × 2-3 days
• Ice for swelling

**Assess for associated injuries:**
• Check for alveolar fracture
• X-ray if fragment may be embedded

**Follow-up:**
• Dental within 1-2 weeks
• Monitor for damage to permanent successor (20-30% risk)

**Counsel family:** Space maintainer may be needed if tooth lost early`,recommendation:"DO NOT reimplant. Control bleeding, reassure family, dental follow-up 1-2 weeks.",confidence:"definitive",citation:[1,3],summary:"Primary Tooth Avulsion — determine disposition and follow-up plan based on clinical findings"},{id:"dental-avulsion-permanent",type:"info",module:5,title:"Permanent Tooth Avulsion — EMERGENCY",body:`**TIME IS TOOTH — Act immediately:** [1][2][9]

**Step 1: Locate the tooth**
If not found → CXR to rule out aspiration

**Step 2: Handle by CROWN only**
NEVER touch, scrub, or dry the root

**Step 3: If dirty, rinse briefly**
• <10 seconds under cold running water
• Do NOT scrub or use chemicals

**Step 4: Optimal storage (if not reimplanting immediately)**

| Medium | Duration | Notes |
|--------|----------|-------|
| **HBSS** | Up to 24h | GOLD standard |
| **Cold milk** | Up to 6h | Excellent, accessible |
| **Saliva** | <30 min | Place in buccal vestibule |
| **Saline** | <1h | Acceptable |
| **Water** | <5 min | AVOID — hypotonic |

[IMAGE: Avulsed Tooth — Handle by Crown Only](#/image/dental-trauma/avulsion-diagram.jpg)`,citation:[1,2,9],next:"dental-avulsion-reimplant",summary:"Permanent Tooth Avulsion — EMERGENCY — review key clinical information before proceeding"},{id:"dental-avulsion-reimplant",type:"info",module:5,title:"Reimplantation Technique",body:`**Reimplant immediately in the ED. Do not wait for a dentist: most PDL cells are non-viable after 30 min of dry time:** [1][9]

**Technique:**
1. Rinse socket with saline (remove clot gently)
2. Rinse tooth root briefly (<10 sec cold water)
3. Insert tooth into socket with gentle pressure
4. Have patient bite on gauze to stabilize
5. Verify correct orientation (facial surface forward)
6. Check occlusion

**If resistance encountered:**
• Do not force
• Clot may be blocking — suction gently
• If still difficult, refer to dentist

**Splinting (IADT 2020):**
• **Flexible splint × 2 weeks** for avulsion — applies regardless of dry time
• **Flexible splint × 4 weeks** if there is an associated alveolar / marginal bone fracture

**Temporizing:** If splinting materials unavailable, patient bites on gauze, dental referral ASAP`,citation:[1,9],next:"dental-avulsion-meds",summary:"Reimplantation Technique — review key clinical information before proceeding"},{id:"dental-avulsion-meds",type:"result",module:5,title:"Avulsion — Medications & Follow-up",body:`**Post-reimplantation care:** [1][2][9]

**Antibiotics (strongly recommended) — IADT 2020:**
• **First-line (all ages): [Amoxicillin](#/drug/amoxicillin/dental) 500 mg TID × 7 days** (peds: 25 mg/kg/day divided TID). Amoxicillin/penicillin are the IADT first choice — effective against oral flora, low side-effect profile. [1]
• **PCN allergy: [Clindamycin](#/drug/clindamycin/dental) 300 mg TID × 7 days** (peds: 10 mg/kg/day divided TID)
• **Doxycycline** (anti-resorptive option): 100 mg BID × 7 days — **only for age ≥12 years**. IADT 2020 does NOT recommend tetracyclines under 12 due to risk of permanent tooth discoloration. [1]

**Tetanus:** Update if >5 years since last dose or dirty wound

**Mouth care:**
• Chlorhexidine 0.12% rinse BID × 1 week
• Soft foods only
• No chewing on reimplanted tooth

**Follow-up:**
• **Dental within 24-48 hours** — MANDATORY
• Root canal typically needed within 2-4 weeks (mature/closed-apex teeth)
• Long-term: ~50% survive 5+ years even with optimal care

**Return precautions:** Increased looseness, fever, worsening pain`,recommendation:"Amoxicillin 500 mg TID × 7 days first-line (IADT 2020); doxycycline only if age ≥12. Tetanus update, mandatory dental follow-up 24-48h.",confidence:"definitive",citation:[1,2,9],treatment:{firstLine:{drug:"Amoxicillin",dose:"500 mg (adult) or 25 mg/kg/day divided (peds)",route:"PO",frequency:"TID",duration:"7 days",notes:"IADT 2020 first-line (all ages). Penicillin/amoxicillin preferred over tetracyclines."},alternative:{drug:"Doxycycline (age ≥12 only)",dose:"100 mg",route:"PO",frequency:"BID",duration:"7 days",notes:"Anti-resorptive option. NOT for age <12 — risk of permanent tooth discoloration. Clindamycin 300 mg TID if PCN-allergic."},monitoring:"Mandatory dental follow-up 24-48h. Root canal typically needed within 2-4 weeks."},summary:"Avulsion: amoxicillin 500 mg TID × 7d first-line (IADT 2020); doxycycline only if ≥12yo; tetanus; dental follow-up 24-48h"},{id:"dental-splinting",type:"info",module:6,title:"Splinting Techniques",body:`**Splinting principles:** [1][6]

**FLEXIBLE splints preferred** (allow physiologic motion)
• Wire-composite
• Resin-bonded
• Soft wire + adhesive

**RIGID splints increase ankylosis risk** — avoid if possible

**Duration by injury:**

| Injury | Splint Type | Duration |
|--------|-------------|----------|
| Subluxation | Flexible | 2 weeks |
| Extrusive | Flexible | 2 weeks |
| Lateral | Flexible | 2 weeks |
| Intrusion | Flexible | 4 weeks |
| Avulsion (any dry time) | Flexible | 2 weeks |
| Avulsion + alveolar fx | Flexible | 4 weeks |
| Alveolar fx | Semi-rigid | 4 weeks |
| Root fx (cervical) | Flexible | 4 weeks |

[IMAGE: Flexible Dental Splint](#/image/dental-trauma/dental-splinting.jpg)

**ED Temporizing:**
• Aluminum foil molded to teeth
• Dental wax
• Patient bites gauze until dental follow-up`,citation:[1,6],next:"dental-disposition",summary:"Splinting Techniques — review key clinical information before proceeding"},{id:"dental-disposition",type:"result",module:7,title:"Dental Trauma — Disposition Summary",body:`**Follow-up timing by injury:** [1][2]

| Injury | Urgency | Follow-up |
|--------|---------|----------|
| Ellis I | Routine | Days to weeks |
| Ellis II | Urgent | 24 hours |
| **Ellis III** | **EMERGENCY** | **Same day (<3h ideal)** |
| Concussion | Routine | PRN |
| Subluxation | Urgent | 1 week |
| Extrusive | Urgent | 24-48 hours |
| Lateral | Urgent | 24 hours |
| **Intrusion >3mm** | **EMERGENCY** | **Same day** |
| **Avulsion** | **EMERGENCY** | **24-48 hours** |
| **Alveolar fx** | **EMERGENCY** | **Same day (oral surgery)** |

**All patients:**
• Soft diet
• Chlorhexidine rinse if any splinting/wound
• Return precautions: fever, increased pain/swelling, loosening
• Tetanus update if indicated

**Document:** Time of injury, storage medium, interventions performed`,recommendation:"Disposition based on injury severity. All splinted teeth need dental follow-up. Ellis III/avulsion/alveolar fx = same-day.",confidence:"definitive",citation:[1,2],summary:"Dental Trauma — Disposition Summary — determine disposition and follow-up plan based on clinical findings"}],c=["Assessment","Ellis Fractures","Luxations","Alveolar Fractures","Avulsion","Splinting","Disposition"],d=[{num:1,text:"International Association of Dental Traumatology (IADT). 2020 Guidelines for Management of Traumatic Dental Injuries."},{num:2,text:"Roberts JR, Hedges JR. Clinical Procedures in Emergency Medicine and Acute Care, 8th ed. Elsevier, 2023."},{num:3,text:"AAP Committee on Pediatrics. Management of Dental Trauma in a Primary Care Setting. Pediatrics. 2014;133(2):e466."},{num:4,text:"EB Medicine. Dental Emergencies. Emergency Medicine Practice. 2021."},{num:5,text:"Cvek M. A clinical report on partial pulpotomy and capping with calcium hydroxide in permanent incisors with complicated crown fracture. J Endod. 1978;4(8):232-7."},{num:6,text:"Dental Trauma Guide (IADT & Copenhagen University). dentaltraumaguide.org."},{num:7,text:"Tsilingaridis G, et al. Intrusive luxation of permanent teeth. Int J Paediatr Dent. 2017;27(5):391-399."},{num:8,text:"PMC. Evidence-Based Management of Dentoalveolar Fractures. 2024."},{num:9,text:"Core EM. Dental Trauma — Avulsion. coreem.net/core/dental-trauma."}];export{b as DENTAL_TRAUMA_NODES,c as DENTAL_TRAUMA_MODULE_LABELS,a as DENTAL_TRAUMA_CRITICAL_ACTIONS,d as DENTAL_TRAUMA_CITATIONS};
