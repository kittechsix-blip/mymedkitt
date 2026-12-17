import"./shared-wxh6z97e.js";var b=[{text:"Assess airway immediately for stridor, trismus, dysphagia, drooling",nodeId:"dni-start"},{text:"Secure airway BEFORE detailed workup if any signs of compromise",nodeId:"dni-emergent-airway"},{text:"Obtain CT neck with IV contrast to define abscess and complications",nodeId:"dni-imaging"},{text:"Give broad-spectrum IV antibiotics (ampicillin-sulbactam or clindamycin + ceftriaxone)",nodeId:"dni-antibiotics"},{text:"Add vancomycin if MRSA risk (IVDU, recent hospitalization)",nodeId:"dni-antibiotics"},{text:"Immediate ENT/oral surgery consult for drainage planning",nodeId:"dni-consultants"},{text:"Assess for descending mediastinitis (chest CT if concern)",nodeId:"dni-complications"},{text:"Admit all deep neck infections for IV antibiotics and monitoring",nodeId:"dni-dispo-branch"}],a=[{id:"dni-start",type:"info",module:1,title:"Deep Neck Space Infections",body:`Deep neck infections (DNIs) are potentially life-threatening infections affecting the cervical fascial spaces. They can progress rapidly to **airway obstruction, sepsis, mediastinitis**, and death. [1,2]

Mortality without treatment approaches **40-60%** when complicated by descending necrotizing mediastinitis. With aggressive management, mortality has decreased to **8-16%**. [2,3]

**Most common etiologies:**
- **Odontogenic** (dental infections): 40-60% of cases [1,4]
- **Tonsillar/pharyngeal**: 20-30% [1]
- **Salivary gland infections**
- **Iatrogenic** (post-instrumentation)
- **Trauma/foreign body**

**Key principle:** Airway management takes absolute priority. Secure the airway BEFORE detailed workup if any signs of compromise.`,images:[{src:"images/deep-neck-infection/peritonsillar-abscess-ct.png",alt:"CT neck showing right peritonsillar abscess",caption:"Peritonsillar abscess on CT: hypodense fluid collection with rim enhancement displacing the airway. CT is essential for identifying abscess vs cellulitis and guiding surgical planning. CC BY-SA 4.0 Wikimedia Commons."}],citation:[1,2,3,4],next:"dni-presentation",summary:"Deep neck infections can obstruct airway within hours — assess airway stability immediately"},{id:"dni-presentation",type:"info",module:1,title:"Clinical Presentation",body:`**Common presenting symptoms:** [1,5]
- Neck pain and swelling (unilateral or bilateral)
- Odynophagia and dysphagia
- Fever and malaise
- Trismus (inability to open mouth)
- Voice changes (hot potato voice)
- Drooling

**RED FLAGS indicating severe disease:** [2,5]
- **Stridor** or respiratory distress
- **Tripod positioning**
- **Crepitus** (subcutaneous emphysema)
- Bilateral neck swelling ("bull neck")
- Floor of mouth elevation
- Rapidly progressing symptoms

**Physical exam findings:**
- Neck erythema, induration, tenderness
- Fluctuance (suggests abscess)
- Dental caries or periapical abscess
- Tonsillar asymmetry or bulging
- Limited neck mobility (torticollis)`,citation:[1,2,5],next:"dni-airway-assess",summary:"Clinical Presentation — review key clinical information before proceeding"},{id:"dni-airway-assess",type:"question",module:1,title:"Airway Assessment",body:`**Assess for signs of airway compromise IMMEDIATELY.** [5,6]

Stridor and cyanosis are **late, ominous signs** of impending respiratory failure.

Earlier signs include:
- Drooling or inability to handle secretions
- Muffled "hot potato" voice
- Tripod positioning
- Difficulty lying flat
- Floor of mouth elevation
- Tongue protrusion`,citation:[5,6],calculatorLinks:[{id:"dni-airway-decision",label:"Airway Decision Tool"}],options:[{label:"Airway compromise present",description:"Stridor, respiratory distress, inability to lie flat, drooling",next:"dni-emergent-airway",urgency:"critical"},{label:"Stable airway",description:"No respiratory distress, can handle secretions",next:"dni-anatomic-spaces"}],summary:"Airway Assessment — assess clinical status to guide next management decision"},{id:"dni-anatomic-spaces",type:"info",module:2,title:"Neck Fascial Spaces",body:`**The neck contains interconnected fascial compartments that facilitate infection spread.** [1,7]

**Superficial space:**
- Between skin and investing fascia
- Limited clinical significance

**Deep cervical spaces:**
- **Submandibular** (includes sublingual & submental)
- **Parapharyngeal** (lateral to pharynx)
- **Retropharyngeal** (posterior to pharynx, anterior to prevertebral fascia)
- **Danger space** (between alar and prevertebral fascia)
- **Prevertebral** (covers vertebral column)

**"Danger space"** extends from skull base to diaphragm - permits rapid spread of infection into mediastinum. [1,7]

**Clinical significance:** The anatomic space involved determines clinical presentation, complications, and management approach.`,citation:[1,7],next:"dni-syndrome-branch",summary:"Neck Fascial Spaces — review key clinical information before proceeding"},{id:"dni-syndrome-branch",type:"question",module:2,title:"Clinical Syndrome",body:"Based on presentation and suspected anatomic involvement, select the most likely clinical syndrome. [1,5,8]",citation:[1,5,8],options:[{label:"Ludwig angina",description:'Bilateral submandibular swelling, floor of mouth elevation, "bull neck"',next:"dni-ludwig",urgency:"critical"},{label:"Retropharyngeal abscess",description:"Neck stiffness, torticollis, dysphagia; pediatric or adult with trauma/foreign body",next:"dni-retropharyngeal",urgency:"urgent"},{label:"Parapharyngeal infection",description:"Unilateral neck swelling, trismus, medial displacement of tonsil",next:"dni-parapharyngeal",urgency:"urgent"},{label:"Lemierre syndrome suspected",description:"Recent pharyngitis, persistent fever, pulmonary symptoms, lateral neck tenderness",next:"dni-lemierre",urgency:"critical"},{label:"Peritonsillar abscess",description:"Unilateral peritonsillar swelling, uvular deviation, trismus",next:"dni-pta"}],summary:"Clinical Syndrome — assess clinical status to guide next management decision"},{id:"dni-ludwig",type:"info",module:2,title:"Ludwig Angina",body:`**Ludwig angina is a rapidly progressive, life-threatening cellulitis of the floor of the mouth.** [5,9]

**Classic triad:**
1. Bilateral submandibular space involvement
2. Gangrenous cellulitis (not abscess formation)
3. No lymphatic involvement

**Clinical features:**
- "Bull neck" appearance with bilateral swelling
- Firm, board-like induration of floor of mouth
- Tongue elevation and posterior displacement
- Drooling, dysphagia, dysphonia
- Trismus

**Etiology:** Typically odontogenic (2nd/3rd mandibular molars). Molar roots extend below the mylohyoid line, allowing direct spread into submandibular space. [9]

**Key point:** This is primarily cellulitis, NOT an abscess. Surgery is for drainage only when fluctuance or abscess develops.

**Mortality:** ~8% with modern aggressive management (historically up to 50%). [5]`,citation:[5,9],calculatorLinks:[{id:"dni-ludwig-criteria",label:"Ludwig Angina Criteria"},{id:"dni-empiric-abx",label:"Empiric Antibiotics"}],treatment:{firstLine:{drug:"Ampicillin-sulbactam",dose:"3g",route:"IV",frequency:"q6h",duration:"2-3 weeks",notes:"Covers oral flora including anaerobes"},alternative:{drug:"Clindamycin",dose:"900 mg",route:"IV",frequency:"q8h",duration:"2-3 weeks",notes:"If penicillin allergy; add ceftriaxone 2g daily for GNR coverage"},monitoring:"Serial airway exams; WBC/CRP trending; repeat imaging if no improvement at 48-72 hours"},next:"dni-ludwig-airway",summary:"Ludwig angina: bilateral submandibular cellulitis — tongue elevation can cause airway obstruction within hours",safetyLevel:"critical"},{id:"dni-ludwig-airway",type:"info",module:2,title:"Ludwig Angina: Airway Priority",body:`**Airway management is the #1 priority in Ludwig angina.** [5,6,9]

**Direct laryngoscopy will often fail** due to:
- Tongue elevation and posterior displacement
- Board-like induration of floor of mouth
- Trismus limiting mouth opening
- Distorted anatomy

**Preferred approach: Awake fiberoptic intubation** [6]
- Maintain spontaneous respiration
- Patient upright or semi-recumbent
- Topical anesthesia (avoid nerve blocks due to distorted anatomy)
- Nasal approach often preferred

**Backup preparations BEFORE any airway attempt:**
- Surgical airway tray at bedside (cricothyrotomy/tracheostomy)
- ENT/Anesthesia on standby
- Mark neck landmarks before attempt
- Awake tracheostomy may be primary approach in severe cases

**Warning:** Sedation/paralysis can cause complete airway collapse and make both intubation AND surgical airway extremely difficult.`,citation:[5,6,9],next:"dni-antibiotics",summary:"Ludwig Angina: Airway Priority — review key clinical information before proceeding"},{id:"dni-retropharyngeal",type:"info",module:2,title:"Retropharyngeal Abscess",body:`**Retropharyngeal abscess is a potentially life-threatening infection between the pharynx and prevertebral fascia.** [8,10]

**Pediatric (6 months - 6 years):**
- 50% of cases occur in children 6-12 months
- Typically follows URI with suppurative lymphadenitis
- Retropharyngeal lymph nodes drain nasopharynx, sinuses, middle ear
- These nodes atrophy by age 5-6

**Adult:**
- Usually from foreign body ingestion or instrumentation
- Penetrating trauma
- Extension from vertebral osteomyelitis

**Clinical presentation:** [8,10]
- Fever, neck pain/stiffness, torticollis
- Dysphagia, odynophagia, drooling
- Muffled voice
- Refusal to extend neck
- Posterior pharyngeal wall bulging (may be subtle)

**CT findings:**
- Hypodense collection with rim enhancement
- **Scalloping** of abscess wall strongly predicts drainable purulence
- Size >2 cm typically requires surgical drainage`,citation:[8,10],treatment:{firstLine:{drug:"Ampicillin-sulbactam",dose:"Adults: 3g IV q6h; Peds: 200 mg/kg/day div q6h",route:"IV",frequency:"q6h",duration:"10-14 days",notes:"Broad-spectrum; covers streptococci, staphylococci, anaerobes"},alternative:{drug:"Clindamycin + Ceftriaxone",dose:"Clindamycin 40 mg/kg/day; Ceftriaxone 50-75 mg/kg/day",route:"IV",frequency:"Clindamycin TID; Ceftriaxone daily",duration:"10-14 days",notes:"Alternative regimen; adjust for adult dosing"},monitoring:"Airway assessment; fever curve; WBC/CRP; repeat CT if no improvement 48-72h"},next:"dni-retro-management",summary:"Retropharyngeal abscess: posterior pharyngeal bulge — CT with contrast, ENT consultation for drainage"},{id:"dni-retro-management",type:"info",module:2,title:"Retropharyngeal Abscess Management",body:`**Imaging:** [8,10,11]
- **CT neck with IV contrast** is gold standard
- Sensitivity ~100%, specificity ~45% (often overcalls abscess)
- Ultrasound in peds: 89% sensitivity, 100% specificity

**Medical vs Surgical:** [8]
- **Medical management** successful in many children with small collections (<2 cm)
- **Surgical drainage** required if:
  - Large abscess (>2 cm hypodense focus)
  - Failure to improve on IV antibiotics (48-72 hours)
  - Airway compromise
  - Extensive involvement

**Drainage approach:**
- Transcervical (external) approach for most adults and large abscesses
- Transoral approach in select cases

**Complications:** [10]
- Airway obstruction
- Aspiration (if rupture occurs)
- Mediastinal extension
- Atlantoaxial subluxation (Grisel syndrome)
- Jugular vein thrombosis`,citation:[8,10,11],next:"dni-antibiotics",summary:"Retropharyngeal Abscess Management — review key clinical information before proceeding"},{id:"dni-parapharyngeal",type:"info",module:2,title:"Parapharyngeal Space Infection",body:`**The parapharyngeal space is a critical lateral neck compartment.** [1,7]

Also called the "pharyngomaxillary" or "lateral pharyngeal" space.

**Anatomy:**
- Inverted pyramid from skull base to hyoid bone
- Medial: pharyngeal constrictors
- Lateral: mandible, parotid, pterygoid muscles
- Contains carotid artery, IJV, CN IX-XII, sympathetic chain

**Clinical presentation:**
- High fever with toxic appearance
- Unilateral neck swelling below angle of mandible
- Trismus (pterygoid muscle involvement)
- Medial bulging of lateral pharyngeal wall
- Torticollis toward affected side

**Etiologies:**
- Extension from peritonsillar abscess
- Odontogenic infection
- Parotitis
- Mastoiditis (Bezold abscess)

**CT with contrast** is essential for diagnosis and surgical planning. [7]`,citation:[1,7],treatment:{firstLine:{drug:"Ampicillin-sulbactam",dose:"3g",route:"IV",frequency:"q6h",duration:"2-3 weeks",notes:"Surgical drainage typically required for abscesses"},monitoring:"Serial neck exams; drain output; WBC/CRP trending; vascular imaging if concern for vessel involvement"},next:"dni-antibiotics",summary:"Parapharyngeal abscess can erode into carotid — CT with contrast mandatory, ENT for drainage"},{id:"dni-lemierre",type:"info",module:2,title:"Lemierre Syndrome",body:`**Lemierre syndrome: septic thrombophlebitis of the internal jugular vein.** [12,13]

Also called "postanginal sepsis" or "the forgotten disease."

**Classic tetrad:**
1. Recent oropharyngeal infection (pharyngitis/tonsillitis)
2. Bacteremia (typically *Fusobacterium necrophorum*)
3. Internal jugular vein thrombophlebitis
4. Septic emboli (lung most common)

**Clinical course:** [12]
- Pharyngitis 4-7 days before systemic illness
- Persistent/recurrent high fever
- Lateral neck pain/swelling (IJV region)
- "Cord sign": palpable tender cord at mandibular angle (25-45%)
- Pulmonary symptoms (cough, pleuritic pain, hemoptysis)

**Organism:** *Fusobacterium necrophorum* in >90% of cases. [13]

**Imaging:** [12]
- CT neck with contrast: IJV thrombosis, perivenous enhancement
- MRI/MRV: highest sensitivity (97%)
- Chest CT: septic pulmonary emboli, cavitary lesions`,citation:[12,13],next:"dni-lemierre-tx",summary:"Lemierre Syndrome — review key clinical information before proceeding"},{id:"dni-lemierre-tx",type:"info",module:2,title:"Lemierre Syndrome Treatment",body:`**Antibiotic therapy is the cornerstone of treatment.** [12,13]

**First-line:** Beta-lactam/beta-lactamase inhibitor
- [Ampicillin-sulbactam](#/drug/ampicillin/lemierre) 3g IV q6h, OR
- [Piperacillin-tazobactam](#/drug/piperacillin-tazobactam/dni) 4.5g IV q6h

**Alternative (penicillin allergy):**
- [Metronidazole](#/drug/metronidazole/lemierre) 500 mg IV q8h (*F. necrophorum* almost always sensitive)
- Plus coverage for other pharyngeal flora

**Duration:** 4-6 weeks to penetrate fibrin clot. [12]

**Anticoagulation (controversial):** [12,13]
- NO consensus guidelines
- Consider if:
  - Thrombus extends to cavernous sinus
  - Large or bilateral clot burden
  - No improvement at 72 hours with antibiotics
  - Progressive thrombosis
- NOT routinely recommended for uncomplicated cases

**Prognosis:** Mortality 2-4% with modern treatment (90% pre-antibiotics). [13]`,citation:[12,13],treatment:{firstLine:{drug:"Piperacillin-tazobactam OR Ampicillin-sulbactam",dose:"Pip-tazo 4.5g; Amp-sulbactam 3g",route:"IV",frequency:"Pip-tazo q6h; Amp-sulbactam q6h",duration:"4-6 weeks",notes:"Prolonged course for fibrin penetration"},alternative:{drug:"Metronidazole + Ceftriaxone",dose:"Metro 500 mg; Ceftriaxone 2g",route:"IV",frequency:"Metro q8h; Ceftriaxone q24h",duration:"4-6 weeks",notes:"For penicillin allergy"},monitoring:"Serial CT neck/chest for clot progression; blood cultures; pulmonary imaging for emboli; consider anticoagulation if progression"},next:"dni-complications",summary:"Lemierre Syndrome Treatment — review key clinical information before proceeding"},{id:"dni-pta",type:"info",module:2,title:"Peritonsillar Abscess",body:`**Peritonsillar abscess (PTA) is the most common deep space infection of the head and neck.** [14]

**Clinical presentation:**
- Severe sore throat (usually unilateral)
- "Hot potato" muffled voice
- Trismus
- Uvular deviation away from affected side
- Soft palate bulging
- Cervical lymphadenopathy

**Diagnosis:** Clinical. CT only if atypical presentation or concern for extension.

**Management:** [14]
- Needle aspiration (85-90% success) OR incision & drainage
- Antibiotics: [Ampicillin-sulbactam](#/drug/ampicillin/pta) 3g IV q6h or [Clindamycin](#/drug/clindamycin/pta) 900 mg IV q8h
- Oral step-down: Amoxicillin-clavulanate 875/125 mg BID x 10 days
- IV dexamethasone may reduce pain and recovery time

**Watch for extension to parapharyngeal/retropharyngeal space!**

**Recurrence rate:** 10-15%; consider tonsillectomy if recurrent.`,citation:[14],treatment:{firstLine:{drug:"Ampicillin-sulbactam",dose:"3g",route:"IV",frequency:"q6h",duration:"Until PO tolerated, then oral step-down x 10 days total",notes:"Needle aspiration or I&D also required"},alternative:{drug:"Clindamycin",dose:"900 mg",route:"IV",frequency:"q8h",duration:"Until PO tolerated, then 300 mg PO QID x 10 days",notes:"For penicillin allergy"},monitoring:"Symptom resolution; ability to tolerate PO; watch for extension to deeper spaces"},next:"dni-imaging",summary:"Peritonsillar abscess: unilateral swelling, uvula deviation, trismus — needle aspiration or I&D"},{id:"dni-emergent-airway",type:"info",module:3,title:"Emergent Airway Management",body:`**AIRWAY IS THE ABSOLUTE PRIORITY.** [5,6]

Deep neck infections create a "cannot intubate, cannot oxygenate" scenario risk.

**General principles:**
1. Maintain spontaneous ventilation as long as possible
2. Avoid sedation/paralysis (can cause complete collapse)
3. Have surgical airway immediately available
4. Expert help (ENT, Anesthesia) if time permits
5. Mark cricothyroid membrane BEFORE any attempt

**Preferred: Awake fiberoptic intubation** [6]
- Patient sitting upright if tolerated
- Topical anesthesia (atomized lidocaine)
- Nasal approach often preferred
- Maintain eye contact and communication

**Alternative: Awake tracheostomy**
- May be primary approach in severe Ludwig angina
- Performed under local anesthesia
- ENT/Trauma surgery team

**Last resort: Surgical airway (cricothyrotomy)**
- Landmarks may be obscured by swelling
- Prepare and mark before other attempts`,citation:[5,6],next:"dni-airway-algorithm",summary:"Emergent Airway Management — review key clinical information before proceeding"},{id:"dni-airway-algorithm",type:"info",module:3,title:"Airway Decision Algorithm",body:`**STEP 1: Assess stability**
- Can patient maintain airway currently?
- Rapidly progressive or stable?

**STEP 2: Prepare (regardless of stability)**
- Call ENT/Anesthesia early
- Surgical airway tray at bedside
- Mark cricothyroid membrane
- Suction ready

**STEP 3: Choose approach** [6]

**If time permits (stable but at risk):**
- Awake fiberoptic intubation in OR with ENT/Anesthesia
- Double setup: FOI with tracheostomy ready

**If imminent collapse:**
- Awake tracheostomy under local, OR
- Cricothyrotomy if cannot delay

**AVOID unless absolutely necessary:**
- RSI (risk of complete collapse)
- Direct laryngoscopy (poor visualization)
- Blind nasal intubation (risk of abscess rupture)

**Post-intubation:** Do NOT remove until swelling resolves (may be several days).`,citation:[6],next:"dni-imaging",summary:"Airway Decision Algorithm — review key clinical information before proceeding"},{id:"dni-imaging",type:"info",module:3,title:"Imaging in Deep Neck Infections",body:`**CT neck with IV contrast is the gold standard.** [1,7,11]

**Indications for emergent CT:**
- Clinical suspicion of deep neck infection
- Delineate extent of disease
- Identify drainable collections
- Evaluate for complications (vascular, mediastinal)

**CT findings:** [11]
- Rim-enhancing hypodense collection (abscess)
- **Scalloping** of abscess wall = purulence at surgery
- Soft tissue swelling and fat stranding
- Obliteration of fat planes
- Gas within soft tissues (necrotizing infection)
- Airway narrowing or deviation

**CT limitations:**
- Sensitivity 100%, specificity 45% for abscess vs phlegmon [10]
- May overestimate abscess; clinical correlation essential

**Lateral neck X-ray (screening):**
- Prevertebral soft tissue width >7 mm at C2 or >22 mm at C6
- Limited utility; CT preferred

**MRI:** Superior soft tissue detail but impractical in acute setting.`,citation:[1,7,10,11],next:"dni-antibiotics",summary:"CT neck with IV contrast is imaging of choice — assess extent, identify drainable collections"},{id:"dni-antibiotics",type:"info",module:4,title:"Empiric Antibiotic Therapy",body:`**Deep neck infections are polymicrobial.** [1,4]

**Common organisms:**
- **Streptococci** (Group A, viridans group)
- **Staphylococci** (including MRSA in some populations)
- **Anaerobes** (Bacteroides, Fusobacterium, Peptostreptococcus)
- **Eikenella corrodens** (oral flora)

**Empiric coverage must include:**
- Gram-positive organisms
- Gram-negative organisms
- Anaerobic coverage

**First-line regimens:** [1,4,5]
- [Ampicillin-sulbactam](#/drug/ampicillin/dni) 3g IV q6h, OR
- [Clindamycin](#/drug/clindamycin/dni) 900 mg IV q8h (if PCN allergy)

**Add MRSA coverage if:** [1]
- Healthcare-associated infection
- MRSA colonization/history
- Immunocompromised
- Injection drug use
- Failure to improve on initial therapy

**MRSA coverage:** [Vancomycin](#/drug/vancomycin/dni) 15-20 mg/kg IV q8-12h`,citation:[1,4,5],next:"dni-abx-severe",summary:"Unasyn 3g IV q6h or clindamycin + ceftriaxone — cover oral flora including anaerobes"},{id:"dni-abx-severe",type:"info",module:4,title:"Severe/Necrotizing Infections",body:`**Broadened coverage for severe infections or necrotizing fasciitis:** [2,3]

**Regimen:**
- [Piperacillin-tazobactam](#/drug/piperacillin-tazobactam/dni) 4.5g IV q6h, OR
- [Meropenem](#/drug/meropenem/dni) 1g IV q8h
- PLUS [Vancomycin](#/drug/vancomycin/dni) 15-20 mg/kg IV q8-12h
- PLUS [Clindamycin](#/drug/clindamycin/dni) 900 mg IV q8h (toxin suppression)

**Clindamycin rationale:** Suppresses bacterial toxin production in necrotizing infections.

**Duration:** [1]
- Uncomplicated: 2-3 weeks
- Mediastinal involvement: 4-6 weeks
- Lemierre syndrome: 4-6 weeks
- Tailor based on source control, clinical response, cultures

**Cultures:**
- Blood cultures before antibiotics (positive in 10-20%)
- Surgical specimens (aerobic AND anaerobic)`,citation:[1,2,3],treatment:{firstLine:{drug:"Piperacillin-tazobactam + Vancomycin + Clindamycin",dose:"Pip-tazo 4.5g; Vanc 15-20 mg/kg; Clinda 900 mg",route:"IV",frequency:"Pip-tazo q6h; Vanc q8-12h; Clinda q8h",duration:"2-6 weeks based on extent",notes:"For severe/necrotizing infections; clindamycin for toxin suppression"},alternative:{drug:"Meropenem + Vancomycin + Clindamycin",dose:"Meropenem 1g; Vanc 15-20 mg/kg; Clinda 900 mg",route:"IV",frequency:"Meropenem q8h; Vanc q8-12h; Clinda q8h",duration:"2-6 weeks based on extent",notes:"Alternative carbapenem-based regimen"},monitoring:"Vancomycin troughs 15-20; lactate; procalcitonin; daily surgical assessment; CT for progression"},next:"dni-surgical",summary:"Severe/Necrotizing Infections — review key clinical information before proceeding"},{id:"dni-surgical",type:"info",module:4,title:"Surgical Management",body:`**Surgery is required for most deep neck abscesses.** [1,2,3]

**Indications for surgical drainage:**
- Frank abscess on imaging (rim-enhancing collection)
- Clinical fluctuance
- Failure to improve after 48-72 hours of IV antibiotics
- Airway compromise
- Necrotizing infection
- Mediastinal extension

**Surgical approach:** [1]
- External transcervical incision and drainage most common
- Wide debridement for necrotizing infections
- Multiple drain placement
- May require repeat operations

**Cases potentially managed medically:** [10]
- Small phlegmon without abscess
- Small pediatric retropharyngeal abscess (<2 cm)
- Early presentation with rapid response to antibiotics

**Key principle:** Low threshold for surgery. Antibiotics alone are often inadequate for established abscesses.`,citation:[1,2,3,10],next:"dni-complications",summary:"ENT consultation for all deep neck infections — I&D if drainable collection on CT"},{id:"dni-complications",type:"info",module:5,title:"Life-Threatening Complications",body:`**Deep neck infections can rapidly progress to fatal complications.** [2,3]

**Descending necrotizing mediastinitis:**
- Extension via danger space or carotid sheath
- Mortality 40-60% even with aggressive treatment
- Requires thoracic surgery consultation
- CT chest to evaluate extent

**Airway obstruction:**
- Most common cause of death in Ludwig angina
- Can occur rapidly with minimal warning

**Sepsis/Septic shock:**
- Multi-organ failure
- DIC

**Vascular complications:** [12]
- Internal jugular vein thrombosis (Lemierre)
- Carotid artery erosion/pseudoaneurysm
- Septic emboli (pulmonary, systemic)

**Other:** [2]
- Aspiration (from abscess rupture)
- Pericarditis, empyema
- Osteomyelitis (vertebral, mandibular)`,citation:[2,3,12],next:"dni-mediastinitis",summary:"Watch for mediastinitis, Lemierre syndrome, carotid erosion, airway compromise"},{id:"dni-mediastinitis",type:"info",module:5,title:"Descending Necrotizing Mediastinitis",body:`**The most feared complication of deep neck infection.** [2,3]

Infection spreads from cervical spaces into the mediastinum via:
- Danger space (alar to prevertebral fascia)
- Carotid sheath
- Pretracheal space

**Clinical predictors of DNM:** [3]
- Age >=55 years
- Neutrophil-to-lymphocyte ratio >=13
- CRP >=30 mg/dL
- Diabetes mellitus

**Clinical findings:**
- Chest pain and dyspnea
- Subcutaneous emphysema extending to chest
- Rapidly deteriorating sepsis
- Pericardial/pleural effusions

**Diagnosis:** CT chest with contrast

**Management:** [2,3]
- Aggressive surgical debridement (often thoracotomy/sternotomy)
- Broad-spectrum antibiotics
- ICU admission
- Cardiothoracic surgery involvement
- May require multiple operations

**Mortality:** 16-41% with aggressive modern management. [3]`,citation:[2,3],next:"dni-consultants",summary:"Descending Necrotizing Mediastinitis — review key clinical information before proceeding"},{id:"dni-consultants",type:"info",module:5,title:"Multidisciplinary Consultation",body:`**Deep neck infections require a multidisciplinary team.** [1,2]

**Essential consultations:**

**ENT (Otolaryngology):**
- All deep neck infections
- Surgical drainage planning
- Airway management assistance

**Anesthesia:**
- Difficult airway planning
- Awake fiberoptic intubation

**Infectious Disease:**
- Complex antibiotic regimens
- Prolonged therapy planning
- Culture guidance

**Additional consultations as needed:**
- **Oral/Maxillofacial Surgery:** Odontogenic source, Ludwig angina
- **Cardiothoracic Surgery:** Mediastinal extension
- **Interventional Radiology:** CT-guided drainage, vascular complications
- **Critical Care:** Severe sepsis, post-operative management

**Early consultation improves outcomes.**`,citation:[1,2],next:"dni-dispo-branch",summary:"Multidisciplinary Consultation — review key clinical information before proceeding"},{id:"dni-dispo-branch",type:"question",module:6,title:"Disposition",body:"Determine appropriate disposition based on clinical severity and airway status. [1,2]",citation:[1,2],options:[{label:"ICU admission",description:"Airway compromise, severe sepsis, necrotizing infection, post-operative",next:"dni-dispo-icu",urgency:"critical"},{label:"Surgical ward/floor admission",description:"Stable airway, awaiting or post-drainage, IV antibiotics",next:"dni-dispo-floor",urgency:"urgent"},{label:"Simple peritonsillar abscess",description:"PTA successfully drained, tolerating PO, reliable follow-up",next:"dni-dispo-discharge"}],summary:"Disposition — assess clinical status to guide next management decision"},{id:"dni-dispo-icu",type:"result",module:6,title:"ICU Admission",body:`**ICU admission is required for:** [2]

- Any airway compromise or recent advanced airway
- Post-operative monitoring after surgical drainage
- Severe sepsis or septic shock
- Necrotizing infection
- Mediastinal involvement
- Multi-organ dysfunction
- Need for vasopressors

**ICU management:**
- Airway monitoring (may need days before extubation safe)
- Broad-spectrum IV antibiotics
- Repeat imaging to assess for progression
- Serial surgical debridement as needed
- Nutritional support (may need feeding tube)

**DO NOT extubate until swelling resolves and cuff leak test positive.**`,recommendation:"ICU admission for airway monitoring, IV antibiotics, and close observation. ENT/surgical team involvement for source control.",confidence:"definitive",citation:[2],summary:"ICU Admission — determine disposition and follow-up plan based on clinical findings"},{id:"dni-dispo-floor",type:"result",module:6,title:"Surgical Ward Admission",body:`**Floor admission criteria:**
- Stable airway without imminent compromise
- Post-drainage with drains in place
- IV antibiotic therapy
- No signs of necrotizing infection or mediastinitis

**Ward management:**
- IV antibiotics per culture/sensitivity
- Drain management and output monitoring
- Serial clinical assessment for progression
- Pain control
- NPO or soft diet as tolerated
- Dental extraction once acute infection controlled (if odontogenic)

**Step-down criteria:**
- Afebrile 48-72 hours
- Improving swelling and clinical exam
- Tolerating oral intake
- Drains removed
- Transition to oral antibiotics

**Follow-up:** ENT, ID, and dental as indicated.`,recommendation:"Admit to surgical ward for IV antibiotics, drain management, and serial monitoring. Involve ENT/oral surgery for source control.",confidence:"recommended",citation:[1],summary:"Surgical Ward Admission — determine disposition and follow-up plan based on clinical findings"},{id:"dni-dispo-discharge",type:"result",module:6,title:"Discharge Criteria (PTA only)",body:`**Discharge may be considered for SIMPLE peritonsillar abscess ONLY if:** [14]

- Abscess successfully drained (aspiration or I&D)
- Pain controlled with oral medications
- Tolerating oral intake (fluids/soft diet)
- No signs of extension to deeper spaces
- Reliable patient with follow-up access
- No immunocompromise
- Able to return immediately if worsening

**Discharge medications:**
- Amoxicillin-clavulanate 875/125 mg PO BID x 10 days, OR
- Clindamycin 300 mg PO QID x 10 days (if PCN allergy)
- Analgesics (acetaminophen/NSAIDs, consider short opioid course)
- Magic mouthwash or viscous lidocaine PRN

**Follow-up:**
- ENT follow-up within 1-2 weeks
- Consider elective tonsillectomy for recurrent PTA

**Return precautions:** Fever, worsening pain, difficulty breathing/swallowing, neck swelling.`,recommendation:"Discharge with oral antibiotics and close ENT follow-up. Return precautions for any signs of progression or airway concerns.",confidence:"consider",citation:[14],summary:"Discharge Criteria (PTA only) — determine disposition and follow-up plan based on clinical findings"}],c=a.length,d=["Recognition","Anatomic Spaces","Airway","Antibiotics","Complications","Disposition"],e=[{num:1,text:"Vieira F, Allen SM, Stocks RM, Thompson JW. Deep neck infections. Otolaryngol Clin North Am. 2008;41(3):459-483."},{num:2,text:"Velhonoja J, Lahtinen O, Irjala H, et al. Deep neck space infections: an upward trend and changing characteristics. Eur Arch Otorhinolaryngol. 2020;277(3):863-872."},{num:3,text:"Boscolo-Rizzo P, Stellin M, Muzzi E, et al. Deep neck infections: a study of 365 cases highlighting recommendations for management and treatment. Eur Arch Otorhinolaryngol. 2012;269(4):1241-1249."},{num:4,text:"Reynolds SC, Chow AW. Life-threatening infections of the peripharyngeal and deep fascial spaces of the head and neck. Infect Dis Clin North Am. 2007;21(2):557-576."},{num:5,text:"Candamourty R, Venkatachalam S, Babu MR, Kumar GS. Ludwig's angina - an emergency: A case report with literature review. J Nat Sci Biol Med. 2012;3(2):206-208."},{num:6,text:"Kulkarni AH, Pai SD, Bhattarai B, Rao ST, Ambareesha M. Ludwig's angina and airway considerations: a case report. Cases J. 2008;1(1):19."},{num:7,text:"Smoker WR. The oral cavity and related spaces: normal and pathologic anatomy. Semin Ultrasound CT MR. 2002;23(5):377-402."},{num:8,text:"Page NC, Bauer EM, Lieu JE. Clinical features and treatment of retropharyngeal abscess in children. Otolaryngol Head Neck Surg. 2008;138(3):300-306."},{num:9,text:"Bansal A, Miskoff J, Lis RJ. Otolaryngologic critical care. Crit Care Clin. 2003;19(1):55-72."},{num:10,text:"Craig FW, Schunk JE. Retropharyngeal abscess in children: clinical presentation, utility of imaging, and current management. Pediatrics. 2003;111(6):1394-1398."},{num:11,text:"Miller WD, Furst IM, Sandor GK, Keller MA. A prospective, blinded comparison of clinical examination and computed tomography in deep neck infections. Laryngoscope. 1999;109(11):1873-1879."},{num:12,text:"Karkos PD, Asrani S, Karkos CD, et al. Lemierre's syndrome: A systematic review. Laryngoscope. 2009;119(8):1552-1559."},{num:13,text:"Riordan T. Human infection with Fusobacterium necrophorum (Necrobacillosis), with a focus on Lemierre's syndrome. Clin Microbiol Rev. 2007;20(4):622-659."},{num:14,text:"Galioto NJ. Peritonsillar abscess. Am Fam Physician. 2017;95(8):501-506."}];export{c as DEEP_NECK_INFECTION_NODE_COUNT,a as DEEP_NECK_INFECTION_NODES,d as DEEP_NECK_INFECTION_MODULE_LABELS,b as DEEP_NECK_INFECTION_CRITICAL_ACTIONS,e as DEEP_NECK_INFECTION_CITATIONS};
