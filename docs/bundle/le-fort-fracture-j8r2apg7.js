import"./shared-x43f9v0e.js";var a=[{text:"All Le Fort fractures involve pterygoid plates — if pterygoids intact, NOT a Le Fort",nodeId:"lefort-start"},{text:"NEVER nasally intubate or place NG tube in Le Fort II/III — risk of intracranial passage",nodeId:"lefort-airway-decision"},{text:"Double setup: Have cricothyrotomy kit OPEN when intubating — CICO risk is high",nodeId:"lefort-airway-approach"},{text:"C-spine injury until proven otherwise — maintain inline stabilization",nodeId:"lefort-cspine"},{text:"Raccoon eyes may be delayed 1-3 days — absence does not rule out injury",nodeId:"lefort-type2"},{text:"Halo sign is nonspecific — confirm CSF with beta-2 transferrin",nodeId:"lefort-csf"},{text:"Le Fort II has increased mortality compared to isolated facial fractures",nodeId:"lefort-type2"}],b=[{id:"lefort-start",type:"info",module:1,title:"Le Fort Fracture — Overview",body:`[Le Fort Steps Summary](#/info/lefort-summary)

**Definition:** Midface fractures involving separation of maxilla from skull base. [1][2]

**Key Anatomical Rule:**
⚠️ ALL Le Fort fractures require disruption of the **pterygoid plates**. If pterygoids are intact, it is NOT a Le Fort fracture.

**Mechanism:** High-energy blunt trauma to midface:
• Motor vehicle collisions (most common)
• Assault/interpersonal violence
• Falls from height
• Sports injuries

**Mixed patterns are common** — patients often have different Le Fort levels on each side (56.5% of cases).`,images:[{src:"images/le-fort-fracture/lefort-classification.png",alt:"Le Fort fracture classification — I, II, III fracture lines on facial skeleton",caption:"Le Fort classification: I = horizontal (maxilla), II = pyramidal (nose + orbit), III = craniofacial disjunction. CC BY 3.0."}],citation:[1,2],next:"lefort-exam",summary:"Le Fort fractures: airway and hemorrhage are the immediate threats — secure airway first",safetyLevel:"critical"},{id:"lefort-exam",type:"info",module:1,title:"Physical Examination Technique",body:`**Mobility Testing:** [1][2]

Place fingers on nasal bridge while mobilizing maxillary central incisors with other hand:

| Finding | Fracture Type |
|---------|---------------|
| Only maxilla moves | **Le Fort I** |
| Maxilla + nose move together | **Le Fort II** |
| Entire midface + zygoma move | **Le Fort III** |

**Memory Aid:**
• Le Fort I = "Speak no evil" (involves mouth)
• Le Fort II = "See no evil" (involves orbits)
• Le Fort III = "Hear no evil" (involves zygoma near ears)

**Which Le Fort pattern is present?**`,citation:[1,2],next:"lefort-type-question",summary:"Exam: midface mobility test — grasp anterior maxilla and check for movement at each level"},{id:"lefort-type-question",type:"question",module:1,title:"Le Fort Type",body:"**Select the fracture pattern identified:**",options:[{label:"Le Fort I (Floating Palate)",description:"Alveolar process separates from upper face",next:"lefort-type1"},{label:"Le Fort II (Pyramidal)",description:"Entire nasal complex mobile with central incisors",next:"lefort-type2"},{label:"Le Fort III (Craniofacial Disjunction)",description:"Complete craniofacial separation",next:"lefort-type3",urgency:"critical"},{label:"Mixed / Bilateral Different",description:"Different levels on each side",next:"lefort-mixed"}],summary:"Classify Le Fort level: I (floating palate), II (pyramidal), III (craniofacial disjunction)"},{id:"lefort-type1",type:"info",module:1,title:"Le Fort I — Horizontal Fracture",body:`**Also called:** Guerin Fracture, Floating Palate [1][2]

**Fracture Line:**
Transverse through maxilla above tooth roots, crossing:
• Lateral nasal walls
• Inferior maxillary sinus walls
• Pterygoid plates

**Unique Identifier:** Fracture of anterolateral margin of nasal fossa

**Clinical Signs:**
• Swollen upper lip
• Anterior open bite malocclusion
• Ecchymosis of maxillary buccal vestibule and palate
• Mobile dental arch
• Epistaxis

**Mechanism:** Downward force applied below the nose`,citation:[1,2],next:"lefort-airway-check",summary:"Le Fort I: transverse maxillary fracture — floating palate, mobile alveolar ridge",skippable:!0},{id:"lefort-type2",type:"info",module:1,title:"Le Fort II — Pyramidal Fracture",body:`**Also called:** Pyramidal Fracture [1][2][3]

**Fracture Line:**
Pyramid-shaped with base at teeth, apex at nasofrontal suture:
• Nasal bones
• Medial orbital walls
• Orbital floor
• Infraorbital rims
• Lateral maxillary walls
• Pterygoid plates

**Unique Identifier:** Fracture of inferior orbital rim

**Clinical Signs:**
• Significant facial deformity and swelling
• Bilateral periorbital edema and ecchymosis ("raccoon eyes")
• Step-off at infraorbital rim (palpable)
• Infraorbital nerve paresthesia (upper lip, nose)
• Epistaxis
• Possible CSF rhinorrhea
• Diplopia (orbital floor involvement)

⚠️ **Le Fort II is associated with increased mortality** compared to isolated facial fractures.`,citation:[1,2,3],next:"lefort-airway-check",summary:"Le Fort II: pyramidal fracture through nasal bridge and orbital floor — CSF leak risk",safetyLevel:"warning"},{id:"lefort-type3",type:"info",module:1,title:"Le Fort III — Craniofacial Disjunction",body:`**Also called:** Floating Face [1][2][3]

**Fracture Line:**
Transverse through:
• Nasofrontal suture
• Medial and lateral orbital walls
• Zygomaticofrontal suture
• Zygomatic arches
• Pterygoid plates

**Unique Identifier:** Zygomatic arch fracture

**Clinical Signs:**
• Complete craniofacial disjunction
• "Dish-face deformity" — facial elongation and flattening
• Bilateral periorbital edema and severe ecchymosis
• Traumatic telecanthus (increased intercanthal distance)
• Orbital hooding, enophthalmos
• Mastoid ecchymosis (Battle sign) if basilar skull involved
• CSF rhinorrhea/otorrhea (highest leak rate)
• Hemotympanum
• Anosmia
• Severe epistaxis

⚠️ **43.5% eventually require tracheostomy**`,citation:[1,2,3],next:"lefort-airway-check",summary:"Le Fort III: craniofacial disjunction — entire face separates from skull, highest CSF leak risk",safetyLevel:"critical"},{id:"lefort-mixed",type:"info",module:1,title:"Mixed Le Fort Patterns",body:`**Mixed patterns occur in 56.5% of cases** [1]

Patients often have:
• Different Le Fort levels on each side
• Combinations of fracture types
• Asymmetric involvement

**Management Principle:**
Treat to the HIGHEST level present.

Example: Le Fort II on left + Le Fort III on right → Manage as Le Fort III

**CT with 3D reconstruction** is essential for accurate classification and surgical planning.`,citation:[1],next:"lefort-airway-check",summary:"Mixed patterns common — different Le Fort levels on each side, complicating surgical planning",skippable:!0},{id:"lefort-airway-check",type:"question",module:2,title:"Airway Assessment",body:`**Mechanisms of Airway Compromise:** [4][5]
• Posterior-inferior displacement of fractured midface into oropharynx
• Hemorrhage flooding upper airway
• Soft tissue edema (may be delayed)
• Foreign bodies (teeth, bone fragments, blood, vomitus)

**Airway Statistics:** [4]
• 80% secured by oro/nasotracheal intubation
• 8% require urgent cricothyrotomy
• 6% require tracheostomy
• Le Fort III: 43.5% eventually require tracheostomy

**Is there airway compromise or anticipated deterioration?**`,citation:[4,5],options:[{label:"Airway Compromised / High Risk",description:"Stridor, respiratory distress, inability to handle secretions, active hemorrhage",next:"lefort-airway-decision",urgency:"critical"},{label:"Airway Currently Stable",description:"Speaking clearly, no respiratory distress",next:"lefort-hemorrhage-check"}],summary:"Assess airway: blood, edema, displaced fragments can rapidly obstruct — plan for difficult airway",safetyLevel:"critical"},{id:"lefort-airway-decision",type:"info",module:2,title:"Airway Management — Approach",body:`⚠️ **CRITICAL CONTRAINDICATION:**
**NEVER nasally intubate or place NG tube** in suspected Le Fort II/III — risk of intracranial passage through fractured cribriform plate. [4][5]

**Preferred Approaches:** [4]
1. **Video laryngoscopy with copious suction** — first-line in most cases
2. **Awake intubation with ketamine** — for anticipated difficult airway
3. **Retromolar intubation** — useful alternative when standard routes contraindicated
4. **Surgical airway (cricothyrotomy)** — CICO scenario

**Double Setup Approach:**
Prepare for BOTH orotracheal intubation AND cricothyrotomy simultaneously. Allows rapid conversion if 1-2 laryngoscopy attempts fail.

**Manual Reduction:**
In extremis, manually reducing the displaced maxilla forward can temporize airway obstruction and reduce bleeding.`,citation:[4,5],calculatorLinks:[{id:"lemon-score",label:"LEMON Score"}],next:"lefort-airway-approach",summary:"Oral intubation preferred — do NOT nasally intubate Le Fort II/III (cribriform plate disruption risk)",safetyLevel:"critical"},{id:"lefort-airway-approach",type:"info",module:2,title:"Intubation Technique",body:`**Positioning:** [4][5]
• Maintain C-spine precautions (inline stabilization)
• Slight reverse Trendelenburg if possible (reduces bleeding)
• Suction IMMEDIATELY available

**Technique:**
1. Preoxygenation — maximize before attempt
2. Video laryngoscopy with large-bore suction
3. Have assistant apply manual reduction of midface if needed
4. Limit to 1-2 attempts before surgical airway

**Double Setup:**
✓ Cricothyrotomy kit OPEN on table
✓ Scalpel in hand of assistant
✓ Bougie ready
✓ 6.0 cuffed ETT ready for cric

**RSI Medications:**
• Ketamine 1-2 mg/kg (maintains respiratory drive if needed for awake)
• Rocuronium 1.2 mg/kg (full dose for rapid onset)
• Avoid succinylcholine if concern for hyperkalemia (crush injury)`,citation:[4,5],next:"lefort-hemorrhage-check",summary:"If oral intubation fails: surgical airway — avoid nasotracheal, avoid blind nasal passage in all Le Forts",safetyLevel:"critical"},{id:"lefort-hemorrhage-check",type:"question",module:3,title:"Hemorrhage Assessment",body:`**Bleeding Risk by Type:** [3][6]
Le Fort II and III have higher hemorrhage risk than other facial injuries.

**Common Sources:**
• Internal maxillary artery
• Sphenopalatine artery branches
• Can be life-threatening and obscure airway

**Is there significant hemorrhage?**`,citation:[3,6],options:[{label:"Significant Active Bleeding",description:"Ongoing hemorrhage, hemodynamic impact",next:"lefort-hemorrhage-control",urgency:"critical"},{label:"Minimal / Controlled Bleeding",description:"Self-limited or easily controlled with pressure",next:"lefort-csf"}],summary:"Massive midface hemorrhage common — posterior nasal packing, Foley balloon, prepare for intervention",safetyLevel:"critical"},{id:"lefort-hemorrhage-control",type:"info",module:3,title:"Hemorrhage Control — Stepwise",body:`**Stepwise Approach:** [6][7]

**1. Direct Pressure & Hemostatic Sutures**
• Control lacerations
• Pack oral cavity if needed

**2. Anterior Nasal Packing**
• Gauze soaked in 1:10,000 epinephrine
• Commercial devices (Rapid Rhino, Merocel)
• Can leave up to 48 hours

**3. Posterior Nasal Packing / Balloon Tamponade**
• ⚠️ Do NOT pass a Foley or balloon catheter blindly through the nose in suspected Le Fort II/III, possible skull base fracture, or CSF rhinorrhea: it can enter the cranial vault. Check for CSF leak first, get specialist help (ENT/OMFS/trauma surgery), and call interventional radiology early. If a specialist judges posterior balloon tamponade necessary, place it under direct or endoscopic vision
• Double-balloon catheters: 70% success rate
• Overall success: 48-83%
• ⚠️ **Caution:** Risk of malposition intracranially if skull base fractured
• **Requires:** Admission, telemetry (nasal-cardiac reflex), sometimes intubation`,citation:[6,7],next:"lefort-hemorrhage-refractory",summary:"Anterior + posterior nasal packing — Foley catheter inflated in nasopharynx for posterior bleeding"},{id:"lefort-hemorrhage-refractory",type:"info",module:3,title:"Refractory Hemorrhage",body:`**If Packing Fails:** [6][7]

**Interventional Radiology Embolization:**
• Superselective embolization of maxillary artery branches
• ~90% success rate
• Less invasive than open ligation
• Complications: Monocular blindness, stroke (rare but serious ~2%)

**Surgical Ligation:**
• Endoscopic sphenopalatine artery ligation: >85% success
• Lower complication risk than embolization
• Requires OR, general anesthesia

**Manual Reduction:**
• In extremis, manually reducing displaced maxilla forward can temporize bleeding
• Grasp maxilla through mouth, pull anteriorly

**Tranexamic Acid:**
If significant hemorrhage and within 3 h of injury, consider TXA 1 g IV over 10 min, then 1 g IV over 8 h (CRASH-2 regimen; off-label in trauma). Give as early as possible. Do not start >3 h after injury: bleeding deaths increased.`,citation:[6,7],next:"lefort-csf",summary:"Refractory hemorrhage: interventional radiology for embolization — call early, do not wait",safetyLevel:"critical"},{id:"lefort-csf",type:"info",module:4,title:"CSF Leak Assessment",body:`**CSF Rhinorrhea/Otorrhea:** [2][3]
Indicates skull base/cribriform plate fracture.

**Detection:**
• **Halo test:** Clear fluid diffusing around blood drop on filter paper
• ⚠️ **Nonspecific** — mucus and tears can also create halos
• **Confirmatory:** Beta-2 transferrin or beta-trace protein in fluid

**Associated with:**
• 40.7% have concurrent skull fracture
• Highest leak rate in Le Fort III

**Management if CSF Leak:**
• Neurosurgery consult
• Head of bed elevation
• Avoid nose blowing, straining
• Prophylactic antibiotics controversial — discuss with neurosurgery`,citation:[2,3],next:"lefort-cspine",summary:"Test for CSF leak: halo sign on gauze, beta-2 transferrin — do NOT pack nose if CSF rhinorrhea",safetyLevel:"critical"},{id:"lefort-cspine",type:"info",module:4,title:"C-Spine & Associated Injuries",body:`**C-Spine Injury:** [3]
• **Incidence:** 1.4-5.4% have cervical spine injuries
• C5-C7 commonly involved
• Maintain inline stabilization until cleared
• Le Fort III has highest association with C-spine injury

**Associated Injuries:** [3]

| Injury | Incidence |
|--------|-----------|
| Skull fracture | 40.7% |
| Traumatic brain injury | 5.4-10% |
| Cervical spine injury | 1.4-5.4% |
| Ocular injury | 24-28% |
| Mandibular fracture | Common |
| Dental avulsion | Common |

⚠️ Le Fort III has highest association with cervical spine, intracranial, and neck vascular injuries.`,citation:[3],next:"lefort-imaging",summary:"C-spine injury in up to 10% of Le Fort fractures — immobilize until cleared",safetyLevel:"warning"},{id:"lefort-imaging",type:"info",module:4,title:"Imaging Protocol",body:`**CT Face (Gold Standard):** [2][8]
• Fine-cut CT (2-3mm slices)
• Axial, coronal, and sagittal planes
• Both bone and soft tissue windows

**Key Findings to Identify:**
• Pterygoid plate fractures (mandatory for diagnosis)
• Anterolateral nasal fossa (Le Fort I)
• Inferior orbital rim (Le Fort II)
• Zygomatic arch (Le Fort III)

**3D Reconstruction:**
• Best method for classifying Le Fort fractures
• Essential for surgical planning
• Helps communicate injury extent

**Additional Required Imaging:**
• **CT Head:** Required — 40.7% have skull fractures, 5.4% TBI
• **CT C-spine:** Required — maintain immobilization until cleared
• **CT Angiography:** Consider if penetrating trauma or suspicion of major vascular injury`,citation:[2,8],next:"lefort-ocular",summary:"CT face with 3D reconstruction — defines fracture pattern for surgical planning"},{id:"lefort-ocular",type:"info",module:4,title:"Ocular Assessment",body:`**Ocular Injury:** [3]
• Present in 24-28% of facial fractures
• Higher risk with Le Fort II and III (orbital involvement)

**Examine For:**
• Pupil irregularity
• Hyphema
• Restricted extraocular movements
• Proptosis vs enophthalmos
• Visual acuity changes
• Afferent pupillary defect

**Orbital Compartment Syndrome:**
⚠️ **EMERGENCY** — Requires emergent lateral canthotomy if:
• Tense globe with proptosis
• Decreased visual acuity
• Afferent pupillary defect
• IOP >40 mmHg

Do not delay decompression for imaging — see the [Lateral Canthotomy & Cantholysis](#/tree/lateral-canthotomy) consult.

**Ophthalmology consult** for all Le Fort II/III fractures.`,citation:[3],calculatorLinks:[{id:"lcc-iop",label:"OCS — IOP Action Tier"}],next:"lefort-antibiotics",summary:"Ophthalmology consult for orbital floor involvement — check VA, pupil reactivity, EOM",safetyLevel:"warning"},{id:"lefort-antibiotics",type:"info",module:4,title:"Antibiotics",body:`**Indications:** [9]
• Fractures communicating with sinuses or oral cavity (most Le Fort fractures)
• CSF leak
• Open wounds

**Regimen:**
• No evidence supports continuation beyond 24 hours post-operatively
• Consider patient risk factors (elderly, diabetic, immunocompromised, smoker)

**Typical Choices:**

**Ampicillin-sulbactam (Unasyn)**
• 3g IV q6h

**OR if penicillin allergic:**

**Ceftriaxone + Metronidazole**
• Ceftriaxone 1-2g IV daily
• Metronidazole 500mg IV q8h

**Additional Medications:**
• **Tetanus:** Update if indicated
• **Steroids:** Reduce postoperative edema (per surgery)
• **Analgesia:** Titrate IV opioids as needed`,citation:[9],next:"lefort-disposition",summary:"Antibiotics if CSF leak or open fracture — avoid nasal instrumentation with CSF rhinorrhea",skippable:!0},{id:"lefort-disposition",type:"info",module:5,title:"Disposition",body:`**Most Le Fort fractures require admission.** [3][9]

**ICU Admission Indications:**
• Airway compromise or high risk of deterioration
• Intubated patient
• Active hemorrhage requiring ongoing management
• Significant TBI
• Hemodynamic instability
• CSF leak with skull base fracture

**Floor Admission:**
• Stable Le Fort I or II without airway concerns
• No active bleeding
• No significant associated injuries
• IV antibiotics for open/sinus fractures

**Surgical Timing:** [9]
• **Ideal:** 7-14 days post-injury (allows edema to subside)
• **Earlier if:** Airway compromise, persistent hemorrhage, globe injury
• **Emergent:** Airway obstruction, uncontrolled hemorrhage, orbital compartment syndrome`,citation:[3,9],next:"lefort-consults",summary:"Admit all Le Fort fractures — OR for reduction and fixation, monitor for complications"},{id:"lefort-consults",type:"info",module:5,title:"Specialty Consults",body:`**Required Consults:**

| Specialty | When |
|-----------|------|
| **OMFS / Facial Trauma Surgery** | All Le Fort fractures |
| **Neurosurgery** | CSF leak, skull base fracture, intracranial hemorrhage |
| **Ophthalmology** | Orbital involvement, visual complaints, periocular injury |
| **Trauma Surgery** | Polytrauma, associated injuries |
| **ENT** | Complex nasal/sinus involvement |
| **Interventional Radiology** | Refractory hemorrhage |

**Discharge Considerations (Rare):**
• Stable, minimally displaced Le Fort I
• Full dentition (natural MMF possible)
• No airway concerns
• Reliable follow-up within 24-48 hours with OMFS
• Return precautions for airway deterioration`,citation:[3,9],next:"lefort-summary-end",summary:"OMFS or plastic surgery for fixation, ENT for nasal packing, ophthalmology for orbital involvement"},{id:"lefort-summary-end",type:"result",module:5,title:"Le Fort Fracture — Summary",body:`**Key Takeaways:**

✓ All Le Fort fractures involve pterygoid plates
✓ NEVER nasally intubate Le Fort II/III
✓ Double setup: Cric kit OPEN when intubating
✓ C-spine injury until proven otherwise
✓ 40.7% have associated skull fractures
✓ Le Fort II has increased mortality
✓ OMFS consult for all Le Fort fractures
✓ Surgery typically 7-14 days post-injury

**Disposition:**
• Most require admission
• ICU if airway concern, active hemorrhage, or TBI
• Discharge rare — only stable Le Fort I with close follow-up`,recommendation:"Admit for observation. OMFS consult. CT face with 3D reconstruction. CT head and C-spine. Ophthalmology if orbital involvement.",summary:"Priorities: secure airway (no nasal), control hemorrhage, check for CSF leak, admit for OR repair"}],c=["Classification","Airway Management","Hemorrhage Control","Workup","Disposition"],d=[{num:1,text:"Le Fort R. Étude expérimentale sur les fractures de la mâchoire supérieure. Rev Chir Paris. 1901;23:208-227, 360-379, 479-507."},{num:2,text:"Nguyen M, Koshy JC, Hollier LH Jr. Pearls of nasoorbitoethmoid trauma management. Semin Plast Surg. 2010;24(4):383-388."},{num:3,text:"Mundinger GS, et al. Le Fort Fractures: Current Classification, Evaluation, and Management. JAMA Facial Plast Surg. 2013;15(2):108-113."},{num:4,text:"Kovács AF, Ghahremani M. Minimization of ischemic tissue necrosis by careful dissection and early revascularization. Br J Oral Maxillofac Surg. 2001;39:429-435."},{num:5,text:"Krausz AA, El-Naaj IA, Bhavi M. Maxillofacial and neck trauma: A damage control approach. World J Emerg Surg. 2009;4:31."},{num:6,text:"Cogbill TH, et al. Management of maxillofacial injuries with severe oronasal hemorrhage: A multicenter perspective. J Trauma. 2008;65(5):994-999."},{num:7,text:"Shimoyama T, et al. Control of massive hemorrhage in maxillofacial injuries. J Oral Maxillofac Surg. 2003;61(7):766-770."},{num:8,text:"Hopper RA, Salemy S, Sze RW. Diagnosis of midface fractures with CT: what the surgeon needs to know. Radiographics. 2006;26(3):783-793."},{num:9,text:"Ellis E III, Zide MF. Surgical Approaches to the Facial Skeleton. 3rd ed. Philadelphia: Wolters Kluwer; 2019."}];export{b as LE_FORT_FRACTURE_NODES,c as LE_FORT_FRACTURE_MODULE_LABELS,a as LE_FORT_FRACTURE_CRITICAL_ACTIONS,d as LE_FORT_FRACTURE_CITATIONS};
