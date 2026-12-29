import"./shared-x43f9v0e.js";var a=[{text:"Do NOT paralyze - RSI is contraindicated",nodeId:"larynx-start"},{text:"Awake tracheostomy preferred over intubation",nodeId:"larynx-unstable-airway"},{text:"ENT/surgery consult immediately for hard signs",nodeId:"larynx-unstable-airway"},{text:"CT neck with contrast for stable patients",nodeId:"larynx-imaging"},{text:"Flexible laryngoscopy by ENT for all suspected injuries",nodeId:"larynx-flex-laryngoscopy"},{text:"Schaefer-Fuhrman grading guides surgical timing",nodeId:"larynx-classification"}],b=[{id:"larynx-start",type:"info",module:1,title:"Laryngeal Trauma",body:`**Rare but lethal** — second most common cause of death in head/neck trauma after intracranial injury [1]

**Incidence:** 1:5,000 to 1:137,000 trauma patients

**CRITICAL WARNING:**
> **RSI is CONTRAINDICATED** in suspected laryngeal trauma.
> Paralysis removes spontaneous ventilation. If intubation fails → CICO catastrophe.
> **Awake tracheostomy is preferred.** [1][2]`,citation:[1,2],calculatorLinks:[{id:"schaefer-fuhrman",label:"Schaefer-Fuhrman Grading"},{id:"laryngeal-trauma-airway",label:"Airway Decision Tool",kind:"info"}],next:"larynx-mechanism",summary:"Laryngeal trauma: airway loss can be rapid and unpredictable — prepare for surgical airway immediately",safetyLevel:"critical"},{id:"larynx-mechanism",type:"info",module:1,title:"Mechanism of Injury",body:`**Blunt Trauma:**
• Motor vehicle accidents (historically most common, reduced with seatbelts/airbags)
• **Clothesline injuries** — rider strikes horizontal object; high-velocity crush against C-spine; often cricotracheal separation + bilateral RLN injury
• Direct blows — assault, sports, steering wheel impact
• **Strangulation/hanging** — compression of all neck structures [1][3]

**Penetrating Trauma:**
• Knife wounds, gunshot wounds
• Higher risk of vascular injury
• Often requires emergent surgical exploration [1]`,citation:[1,3],next:"larynx-signs",summary:"Blunt (clothesline, MVC, strangulation) vs penetrating — both can rapidly compromise airway"},{id:"larynx-signs",type:"question",module:1,title:"Clinical Signs Assessment",body:`**HARD SIGNS (immediate concern):**
| Sign | Significance |
|------|-------------|
| Stridor | Active airway compromise |
| Respiratory distress | Impending obstruction |
| Subcutaneous emphysema | Mucosal disruption |
| Loss of thyroid prominence | Cartilage fracture |
| Hemoptysis | Mucosal laceration |
| Expanding hematoma | Vascular injury |

**SOFT SIGNS:**
• Dysphonia/hoarseness (most common — 85%)
• Dysphagia, odynophagia
• Anterior neck tenderness/ecchymosis
• Bony crepitus on palpation
• Aphonia (complete vocal cord dysfunction) [1][2]`,citation:[1,2],options:[{label:"Hard signs present — unstable airway",next:"larynx-unstable-airway",urgency:"critical"},{label:"Soft signs only — stable airway",next:"larynx-flex-laryngoscopy",urgency:"urgent"},{label:"Asymptomatic with mechanism",next:"larynx-observation"}],summary:"Hoarseness, subcutaneous emphysema, stridor, dysphagia, anterior neck tenderness = laryngeal injury",safetyLevel:"warning"},{id:"larynx-unstable-airway",type:"info",module:2,title:"Unstable Airway — Immediate Action",body:`**CRITICAL: DO NOT PARALYZE**

**RSI is contraindicated:**
• Paralysis removes spontaneous ventilation
• If intubation fails → no backup (can't mask, can't wake)
• Laryngeal manipulation can create false passage or complete obstruction
• Risk of "can't intubate, can't oxygenate" (CICO) [1][2]

**Preferred approach:**
1. **Awake tracheostomy** (surgical airway of choice)
2. Call anesthesia, ENT, trauma surgery NOW
3. Prepare surgical airway kit at bedside`,citation:[1,2],next:"larynx-airway-options",summary:"Airway distress: prepare for surgical airway — intubation may worsen injury or create false passage",safetyLevel:"critical"},{id:"larynx-airway-options",type:"question",module:2,title:"Airway Options",body:`| Option | When to Use | Cautions |
|--------|-------------|----------|
| **Awake tracheostomy** | PREFERRED for significant laryngeal trauma | Requires time, OR access |
| **Awake fiberoptic** | Stable airway, need to assess before trach | Blood/secretions obscure; slow |
| **Cricothyrotomy** | Emergent CICO, cannot wait | CONTRAINDICATED if laryngeal fracture or cricotracheal separation |
| **RSI/DL** | AVOID in laryngeal trauma | Risk of false passage, worsening injury |

What resources are available?`,citation:[1,2],options:[{label:"ENT/anesthesia available → awake trach",next:"larynx-awake-trach"},{label:"Emergent CICO — no time for trach",next:"larynx-crico-decision",urgency:"critical"},{label:"Stabilize with awake fiberoptic first",next:"larynx-awake-foi",urgency:"urgent"}],summary:"Airway approach depends on stability: awake FOI, awake trach, or emergent surgical airway",safetyLevel:"critical"},{id:"larynx-awake-trach",type:"info",module:2,title:"Awake Tracheostomy",body:`**Procedure:**
1. Local anesthesia to anterior neck
2. Patient maintains spontaneous ventilation
3. Vertical incision, identify trachea below injury
4. Confirm placement with ETCO₂, breath sounds

**Double setup:**
Have both ENT and anesthesia present. Prepare simultaneously for:
• Awake fiberoptic intubation
• Awake tracheostomy

**Post-trach:** Continue resuscitation, CT imaging when stable [1][2]`,citation:[1,2],next:"larynx-imaging",summary:"Awake tracheostomy is gold standard for laryngeal trauma airway — avoids passing through injury site",safetyLevel:"critical"},{id:"larynx-crico-decision",type:"question",module:2,title:"Cricothyrotomy Decision",body:`**CRICOTHYROTOMY CONTRAINDICATIONS:**
• Laryngeal fracture
• Laryngotracheal disruption
• Tracheal transection

In these cases → proceed directly to **tracheostomy BELOW the injury** [1][2]

Is there suspected laryngeal fracture or tracheal disruption?`,citation:[1,2],options:[{label:"Yes — fracture/disruption suspected",next:"larynx-emergent-trach",urgency:"critical"},{label:"No — cric may be appropriate",next:"larynx-cric-proceed",urgency:"critical"}],summary:"Cricothyrotomy risks further laryngeal damage — tracheostomy preferred if any time available",safetyLevel:"critical"},{id:"larynx-emergent-trach",type:"info",module:2,title:"Emergent Tracheostomy",body:`**When cricothyrotomy is contraindicated:**

Proceed directly to tracheostomy **below the level of injury**.

**Technique (emergent):**
1. Vertical midline incision from cricoid to sternal notch
2. Blunt dissection to trachea
3. Identify intact trachea below injury
4. Incision between tracheal rings
5. Insert trach tube, confirm with ETCO₂

**If tracheal transection:** May need to retrieve distal trachea from mediastinum [1]`,citation:[1],next:"larynx-imaging",summary:"Emergent tracheostomy by ENT/surgery when airway is failing — cricothyrotomy as absolute last resort",safetyLevel:"critical"},{id:"larynx-cric-proceed",type:"info",module:2,title:"Cricothyrotomy Technique",body:`**Standard surgical cricothyrotomy:**
1. Identify cricothyroid membrane
2. Vertical skin incision
3. Horizontal stab through membrane
4. Bougie insertion
5. 6.0 ETT or trach tube over bougie
6. Confirm with ETCO₂

**Post-procedure:**
• Secure airway
• Continue trauma evaluation
• CT imaging when stable
• ENT consult for definitive management [1]`,citation:[1],next:"larynx-imaging",summary:"Cricothyrotomy only if cannot ventilate and trach not immediately available — may worsen injury",safetyLevel:"critical"},{id:"larynx-awake-foi",type:"info",module:2,title:"Awake Fiberoptic Intubation",body:`**Indications:**
• Stable airway but concern for laryngeal injury
• Need to assess before tracheostomy decision

**Technique:**
1. Topicalize airway (lidocaine nebulizer, atomizer)
2. Maintain spontaneous ventilation
3. Advance fiberoptic scope through nose or mouth
4. Assess laryngeal injury
5. If passable → advance ETT
6. If not passable → proceed to tracheostomy

**Have surgical airway kit ready** — prepared to convert if needed [2]`,citation:[2],next:"larynx-imaging",summary:"Awake fiberoptic intubation: visualize injury, pass tube under direct vision — if anatomy allows"},{id:"larynx-flex-laryngoscopy",type:"info",module:2,title:"Flexible Laryngoscopy",body:`**Performed early in stable patients:**
• Assesses mucosal integrity, hematoma, vocal cord mobility
• Can miss injuries masked by edema (repeat after swelling resolves)

**Findings that suggest significant injury:**
• Mucosal lacerations
• Vocal cord immobility
• Arytenoid dislocation
• Epiglottic hematoma
• Exposed cartilage

**If normal:** Proceed to CT imaging [1][2]`,citation:[1,2],next:"larynx-imaging",summary:"Bedside flexible laryngoscopy by ENT to assess injury severity and guide airway management"},{id:"larynx-classification",type:"info",module:3,title:"Schaefer-Fuhrman Classification",body:`| Grade | Findings | Airway |
|-------|----------|--------|
| **I** | Minor hematoma/laceration, no fracture | Stable |
| **II** | Edema, hematoma, nondisplaced fracture, minor mucosal disruption | Variable |
| **III** | Massive edema, displaced fractures, exposed cartilage, vocal cord immobility | Compromised |
| **IV** | Severe disruption, unstable fractures, extensive mucosal injury, anterior commissure involvement | Severely compromised |
| **V** | Complete laryngotracheal separation | Critical |

**Epidemiology:**
• Grade I: 52% of cases
• Grade II: 37-45%
• Grades III-V: Minority but highest morbidity/mortality [1][2]`,citation:[1,2],next:"larynx-management-by-grade",summary:"Schaefer-Fuhrman classification grades I-V guides management: observation vs OR vs emergent airway"},{id:"larynx-imaging",type:"info",module:4,title:"Imaging Studies",body:`**CT Neck with IV Contrast (Gold Standard):**
• Only perform if airway is stable or secured
• Identifies: soft tissue edema, hematoma, cartilage fractures, cricoarytenoid dislocation
• Low threshold for imaging — subtle CT findings may indicate significant injury [1]

**CT Angiography:**
• Add for penetrating trauma or suspected vascular injury
• Assess carotid/vertebral dissection

**Direct Laryngoscopy + Esophagoscopy:**
• Performed in OR after airway secured
• Complete assessment of endolaryngeal and esophageal injuries [1][2]`,citation:[1,2],next:"larynx-classification",summary:"CT neck with contrast for stable patients — assess cartilage fractures, soft tissue injury, vascular"},{id:"larynx-management-by-grade",type:"question",module:5,title:"Management by Grade",body:`**Key principle:** Early repair (24-48h) yields better outcomes:
• Early: 58% good voice, 87% good airway
• Delayed (>48h): 22% good voice, 55% good airway [1][2]

What is the injury grade?`,citation:[1,2],options:[{label:"Grade I — minor injury",next:"larynx-grade1"},{label:"Grade II — moderate injury",next:"larynx-grade2",urgency:"urgent"},{label:"Grade III-IV — severe injury",next:"larynx-grade34",urgency:"critical"},{label:"Grade V — laryngotracheal separation",next:"larynx-grade5",urgency:"critical"}],summary:"Grade I-II: conservative care, observe at least 24h (ICU 24-48h). Grade III-IV: OR repair ideally within 24h, no later than 48h. Grade V: emergent surgical airway"},{id:"larynx-grade1",type:"result",module:5,title:"Grade I — Conservative Management",body:`**Treatment:**
• Humidified air
• Voice rest
• Head of bed elevation
• [Dexamethasone](#/drug/dexamethasone/laryngeal) 10 mg IV + nebulized steroids
• Anti-reflux medications (PPI or H2 blocker)
• Antibiotics if mucosal disruption

**Monitoring:**
• ICU observation 24-48 hours
• Serial flexible laryngoscopy
• Watch for delayed edema/hematoma expansion [1]`,recommendation:"Conservative management with steroids, voice rest, humidified air. ICU observation 24-48h.",confidence:"recommended",citation:[1],treatment:{firstLine:{drug:"Dexamethasone",dose:"10 mg IV",route:"IV",frequency:"Q8 hours",duration:"24-48 hours",notes:"Add nebulized steroids. Voice rest, humidified air."},monitoring:"Serial laryngoscopy, watch for progression"},summary:"Grade I: minor edema, no fracture — observe 24h with humidified air, HOB elevated, voice rest",skippable:!0},{id:"larynx-grade2",type:"result",module:5,title:"Grade II — Conservative or Surgical",body:`**Usually conservative (same as Grade I):**
• Humidified air, voice rest, HOB elevation
• IV dexamethasone + nebulized steroids
• Anti-reflux, antibiotics if mucosal disruption

**May require tracheostomy if:**
• Significant airway compromise develops
• Edema progression despite steroids

**Close monitoring:**
• ICU observation
• Serial exams for progression
• Some may need surgical exploration [1][2]`,recommendation:"Conservative management. May require tracheostomy if airway compromises. ICU observation.",confidence:"recommended",citation:[1,2],treatment:{firstLine:{drug:"Dexamethasone",dose:"10 mg IV",route:"IV",frequency:"Q8 hours",duration:"24-48 hours",notes:"Tracheostomy if airway compromises"},monitoring:"Serial exams, ICU observation, watch for progression"},summary:"Grade II: edema with non-displaced fracture — admit, observe, ENT follow-up within 24h",skippable:!0},{id:"larynx-grade34",type:"result",module:5,title:"Grade III-IV — Surgical Management",body:`**Surgical approach:**
1. **Secure airway** (tracheostomy preferred)
2. CT imaging if not already done
3. Direct laryngoscopy + esophagoscopy in OR
4. **Open repair:** ORIF of displaced fractures, mucosal repair
5. Thyrotomy approach for endolaryngeal access
6. Laryngeal stent if anterior commissure involvement

**Timing:** Ideally within **24-48 hours** [1][2]

**Consults:**
• ENT (primary)
• Trauma surgery
• Anesthesia (airway management)`,recommendation:"Surgical management within 24-48 hours. Tracheostomy, ORIF of fractures, mucosal repair.",confidence:"definitive",citation:[1,2],summary:"Grade III-IV: displaced fractures, exposed cartilage — OR exploration and repair within 24h",safetyLevel:"warning"},{id:"larynx-grade5",type:"result",module:5,title:"Grade V — Laryngotracheal Separation",body:`**EMERGENT SURGICAL MANAGEMENT:**

1. **Immediate tracheostomy** below level of injury
2. Emergent surgical repair in OR
3. Primary anastomosis if possible
4. Highest mortality category

**Special considerations:**
• May need to retrieve distal trachea from mediastinum
• Risk of bilateral RLN injury
• Associated c-spine injury common [1][2]`,recommendation:"Emergent tracheostomy below injury, immediate surgical repair. Highest mortality category.",confidence:"definitive",citation:[1,2],summary:"Grade V: complete laryngeal disruption — emergent surgical airway and OR reconstruction",safetyLevel:"critical"},{id:"larynx-observation",type:"info",module:6,title:"Asymptomatic Patient Observation",body:`**Delayed presentation warning:**
• Initially mild symptoms may accompany severe injury
• Edema and hematoma can progress over hours to days

**For asymptomatic patients with mechanism:**
• Flexible laryngoscopy
• CT neck if any suspicion
• Observation 6-12 hours minimum

**Discharge only if:**
• Normal flexible laryngoscopy
• No airway symptoms
• Reliable patient with close follow-up [1][2]`,citation:[1,2],next:"larynx-associated",summary:"Observation protocol: HOB 30 degrees, humidified air, voice rest, serial airway assessments",skippable:!0},{id:"larynx-associated",type:"info",module:6,title:"Associated Injuries — Check For",body:`| Injury | Incidence | Workup |
|--------|-----------|--------|
| Intracranial | 13-15% | CT head |
| Skull base/facial fractures | 21% | CT face |
| C-spine fractures | **8%** | CT c-spine, maintain precautions |
| Esophageal/pharyngeal | 3% | Esophagoscopy, contrast swallow |
| Vascular | Variable | CT angiography |

**Maintain c-spine precautions** until cleared — 8% have associated cervical spine injuries [1][2]`,citation:[1,2],next:"larynx-consults",summary:"Check for associated injuries: C-spine, vascular (carotid/vertebral), esophageal, recurrent laryngeal nerve",safetyLevel:"warning"},{id:"larynx-consults",type:"result",module:6,title:"Consults & Disposition",body:`| Specialty | When to Consult |
|-----------|----------------|
| **ENT** | ALL suspected laryngeal injuries |
| **Trauma Surgery** | Penetrating trauma, polytrauma, vascular injury |
| **Anesthesia** | Difficult airway, awake intubation planned |
| **Thoracic Surgery** | Tracheal injury, mediastinal involvement |
| **IR** | Vascular injury on CTA |

**Disposition:**
• Grade I-II: ICU observation 24-48h
• Grade III-V: OR, then ICU
• All significant injuries: ENT follow-up mandatory`,recommendation:"ENT consult for all suspected laryngeal injuries. ICU admission for significant injuries.",confidence:"definitive",citation:[1,2],summary:"ENT and/or trauma surgery consultation for all confirmed laryngeal injuries — early involvement critical"}],c=["Recognition","Airway Decision","Classification","Imaging","Management","Disposition"],d=[{num:1,text:"StatPearls. Laryngeal Injury. National Library of Medicine. 2024."},{num:2,text:"StatPearls. Laryngeal Fracture. National Library of Medicine. 2024."},{num:3,text:"ACEP Now. Laryngeal Injuries: An Introduction. American College of Emergency Physicians. 2023."},{num:4,text:"Brown EM Blog. Imaging and Management of Blunt Laryngeal Trauma. 2019."},{num:5,text:"AAO-HNS. Trauma Chapter 8: Laryngeal Trauma. Resident Manual. 2023."},{num:6,text:"Medscape. Laryngeal Fractures Overview. 2024."}];export{b as LARYNGEAL_TRAUMA_NODES,c as LARYNGEAL_TRAUMA_MODULE_LABELS,a as LARYNGEAL_TRAUMA_CRITICAL_ACTIONS,d as LARYNGEAL_TRAUMA_CITATIONS};
