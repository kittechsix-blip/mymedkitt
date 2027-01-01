import"./shared-ak41wf4b.js";var a=[{id:"nt-start",type:"question",module:1,title:"Neck Trauma — ED Evaluation",body:`[Steps Summary](#/info/nt-steps)

**Immediate Assessment:**
1. Airway status — stridor, voice change, dysphagia?
2. Breathing — expanding hematoma, tracheal deviation?
3. Circulation — active bleeding, pulse deficit?
4. Neurologic — lateralizing signs, altered mental status?

**Mechanism:**
• Penetrating (stab, GSW, impalement)
• Blunt (MVC, strangulation, sports)

**Critical Question:** Is the patient hemodynamically stable? [1][2]`,options:[{label:"Unstable — active hemorrhage or airway compromise",description:"Expanding hematoma, airway obstruction",next:"nt-unstable",urgency:"critical"},{label:"Stable — penetrating mechanism",description:"Stab wound, GSW, impalement",next:"nt-penetrating"},{label:"Stable — blunt mechanism",description:"MVC, assault, strangulation",next:"nt-blunt"}],citation:[1,2],calculatorLinks:[{id:"weight-dose",label:"Weight Calculator"}]},{id:"nt-unstable",type:"info",module:1,title:"Unstable Neck Trauma — Immediate Action",body:`**HARD SIGNS Present — OR Now:**

**Airway:**
• Secure airway BEFORE CT
• Awake intubation if possible
• Prepare for surgical airway
• Avoid blind nasal attempts

**Hemorrhage Control:**
• Direct pressure (careful with hematoma)
• Foley balloon tamponade if wound accessible
• DO NOT probe wound or remove impaled objects

**Activate:**
• Trauma surgery STAT
• Blood bank — consider MTP
• OR team on standby

**Proceed to OR for:**
• Uncontrolled hemorrhage
• Expanding hematoma
• Airway compromise not controlled
• Shock despite resuscitation [1][2]`,next:"nt-hard-signs",citation:[1,2],safetyLevel:"critical"},{id:"nt-penetrating",type:"question",module:2,title:"Penetrating Neck Trauma — Zone Assessment",body:`**Anatomic Zones of the Neck:**

| Zone | Boundaries | Key Structures |
|------|------------|----------------|
| **I** | Clavicles to cricoid | Subclavian vessels, thoracic duct, lung apex, esophagus |
| **II** | Cricoid to angle of mandible | Carotid, jugular, trachea, esophagus, larynx |
| **III** | Angle of mandible to skull base | Distal carotid, vertebral arteries, pharynx |

**Zone II:** Most exposed, easiest surgical access
**Zone I & III:** More difficult exposure, often need angiography

**Modern approach ("no-zone"):** hard signs go to the OR; soft signs or any suspicion of injury get CTA regardless of zone; patients with no hard or soft signs can be observed with serial exams without imaging (keep a low threshold for CTA in Zone I and transcervical gunshot wounds)

**What zone is the injury?** [1][3]`,options:[{label:"Zone I (below cricoid)",description:"Near clavicle/thoracic outlet",next:"nt-zone1"},{label:"Zone II (cricoid to mandible)",description:"Mid-neck, most common",next:"nt-zone2"},{label:"Zone III (above mandible angle)",description:"High neck near skull base",next:"nt-zone3"},{label:"Transcervical (crosses midline)",description:"Highest risk injury",next:"nt-transcervical",urgency:"critical"}],citation:[1,3]},{id:"nt-zone1",type:"info",module:2,title:"Zone I — Thoracic Outlet Injuries",body:`**Zone I Concerns:**
• Subclavian artery/vein injury
• Thoracic duct (left side)
• Lung apex — pneumothorax
• Proximal trachea
• Proximal esophagus
• Vertebral artery origin

**Imaging:**
• CTA neck AND chest (include aortic arch)
• CXR for pneumothorax/hemothorax

**High index of suspicion for:**
• Hemothorax (blood in chest, not neck)
• Brachial plexus injury
• Venous air embolism

**Surgical access:** Sternotomy or thoracotomy may be needed [3][4]`,next:"nt-hard-signs",citation:[3,4]},{id:"nt-zone2",type:"info",module:2,title:"Zone II — Mid-Neck Injuries",body:`**Zone II — Most Common Location:**
• 50-80% of penetrating neck injuries
• Most accessible surgically

**Structures at risk:**
• Carotid artery (common and internal)
• Internal jugular vein
• Trachea and larynx
• Esophagus
• Vagus nerve
• Recurrent laryngeal nerve

**Modern Management:**
• CTA for ALL stable Zone II injuries
• Replaced mandatory exploration
• Sensitivity >95% for vascular injury

**Continue to assess for hard signs.** [3][4]`,next:"nt-hard-signs",citation:[3,4]},{id:"nt-zone3",type:"info",module:2,title:"Zone III — High Neck Injuries",body:`**Zone III Challenges:**
• Difficult surgical exposure
• Proximity to skull base
• Often requires IR or ENT involvement

**Structures at risk:**
• Distal internal carotid
• External carotid branches
• Vertebral artery (V3 segment)
• Pharynx
• CN IX, X, XI, XII

**Imaging:**
• CTA neck with intracranial runoff
• Consider 4-vessel angiography

**Management:**
• Endovascular repair often preferred
• Open surgery difficult
• High stroke risk with carotid injuries [3][4]`,next:"nt-hard-signs",citation:[3,4]},{id:"nt-transcervical",type:"info",module:2,title:"Transcervical Injury — Highest Risk",body:`**Transcervical (Crosses Midline):**
• Most dangerous trajectory
• Bilateral structure injury
• High mortality

**At risk:**
• Both carotid arteries
• Trachea + esophagus combined
• Spinal cord
• Both vertebral arteries

**Management:**
• CTA neck + chest
• Esophagoscopy/bronchoscopy often needed
• Early surgical consultation
• Very low threshold for OR

**Prognosis:** Worse with combined aerodigestive tract injuries. [3][4]`,next:"nt-hard-signs",citation:[3,4],safetyLevel:"critical"},{id:"nt-hard-signs",type:"question",module:3,title:"Hard Signs vs Soft Signs",body:`**HARD SIGNS (Immediate OR):**
\uD83D\uDD34 Active arterial bleeding
\uD83D\uDD34 Expanding or pulsatile hematoma
\uD83D\uDD34 Bruit or thrill
\uD83D\uDD34 Hemoptysis or hematemesis
\uD83D\uDD34 Air bubbling through wound
\uD83D\uDD34 Massive subcutaneous emphysema
\uD83D\uDD34 Shock unresponsive to fluids
\uD83D\uDD34 Stroke/lateralizing neuro signs

**SOFT SIGNS (Need imaging workup):**
\uD83D\uDFE1 Stable hematoma (non-expanding)
\uD83D\uDFE1 Dysphagia or odynophagia
\uD83D\uDFE1 Dysphonia or hoarseness
\uD83D\uDFE1 Subcutaneous emphysema (minor)
\uD83D\uDFE1 Hemoptysis (minor)
\uD83D\uDFE1 Nerve injury (except stroke)

**Does patient have hard signs?** [2][5]`,options:[{label:"Hard signs present",description:"Active bleeding, expanding hematoma, shock",next:"nt-or-now",urgency:"critical"},{label:"Soft signs only",description:"Stable hematoma, voice change, dysphagia",next:"nt-cta"},{label:"No hard or soft signs",description:"Asymptomatic penetrating injury: observe with serial exams, CTA if any sign develops",next:"nt-observation"}],citation:[2,5]},{id:"nt-or-now",type:"result",module:3,title:"Hard Signs — OR Now",body:`**Immediate Surgical Exploration:**

**While preparing:**
• Secure airway (awake intubation preferred)
• Two large-bore IVs
• Type & crossmatch 4+ units
• Activate MTP if hemorrhaging

**Direct pressure for hemorrhage:**
• Manual compression
• Foley catheter balloon tamponade
• DO NOT clamp blindly
• DO NOT remove impaled objects

**Notify:**
• Trauma surgery
• Vascular surgery
• ENT if airway involvement
• Anesthesia for difficult airway

**No CT if hard signs present — will delay definitive care.** [1][2]`,recommendation:"Hard signs of neck trauma. Secure airway, hemorrhage control, direct to OR. No CT. MTP if shock.",citation:[1,2],safetyLevel:"critical"},{id:"nt-cta",type:"info",module:4,title:"CTA Neck — Primary Imaging",body:`**CTA Protocol:**
• Neck AND chest (especially Zone I)
• Include circle of Willis for Zone III
• Arterial phase timing

**Evaluates:**
• Vascular injury (pseudoaneurysm, dissection, occlusion)
• Active extravasation
• Trajectory assessment
• Associated fractures

**Sensitivity:**
• >95% for significant vascular injury
• May miss small intimal injuries

**If CTA positive or indeterminate:**
• Consider conventional angiography
• Endovascular treatment option

**Aerodigestive tract:**
• CTA less sensitive for esophageal injury
• Consider esophagoscopy/esophagram if high suspicion [4][5]`,next:"nt-cta-results",citation:[4,5]},{id:"nt-cta-results",type:"question",module:4,title:"CTA Results",body:`**Review CTA for:**

**Vascular Injury:**
• Active extravasation
• Pseudoaneurysm
• Intimal flap/dissection
• Occlusion or stenosis
• A-V fistula

**Aerodigestive:**
• Air outside trachea
• Tracheal wall injury
• Esophageal thickening (indirect sign)

**Other:**
• Fractures (laryngeal, cervical spine)
• Trajectory through critical structures

**What does CTA show?** [4][5]`,options:[{label:"Vascular injury identified",description:"Extravasation, pseudoaneurysm, dissection",next:"nt-vascular-injury",urgency:"urgent"},{label:"Aerodigestive injury suspected",description:"Extraluminal air, esophageal involvement",next:"nt-aerodigestive"},{label:"Negative CTA",description:"No significant injury",next:"nt-observation"},{label:"Indeterminate",description:"Need further workup",next:"nt-further-workup"}],citation:[4,5]},{id:"nt-vascular-injury",type:"info",module:4,title:"Vascular Injury — Management",body:`**Vascular injury on CTA:**

**Options based on injury type:**

**Operative repair:**
• Active hemorrhage
• Expanding pseudoaneurysm
• Major vessel transection

**Endovascular:**
• Zone I or III (difficult access)
• Pseudoaneurysm (covered stent)
• A-V fistula

**Observation with anticoagulation:**
• Small intimal flaps
• Minor dissections
• Non-flow-limiting injuries

**Consult:**
• Vascular surgery
• Interventional radiology
• Trauma surgery

**Stroke risk:** High with carotid injuries — neuro checks q1h [5][6]`,next:"nt-disposition",citation:[5,6],safetyLevel:"warning"},{id:"nt-aerodigestive",type:"info",module:4,title:"Aerodigestive Tract Injury",body:`**Laryngotracheal Injury:**
• Hoarseness, stridor, subcutaneous emphysema
• Laryngoscopy/bronchoscopy for evaluation
• Small tears: observation + antibiotics
• Large tears: surgical repair

**Esophageal Injury:**
• Most commonly missed neck injury
• High morbidity if delayed diagnosis
• Water-soluble contrast swallow first
• Follow with thin barium if negative
• Esophagoscopy (rigid or flexible)

**Combined injuries:**
• Worse prognosis
• Requires operative repair
• Tissue flap between repairs

**Antibiotics:**
• Broad coverage (anaerobes + GNR)
• Unasyn or Zosyn [5][6]`,next:"nt-disposition",citation:[5,6]},{id:"nt-further-workup",type:"info",module:4,title:"Further Workup",body:`**Indeterminate CTA — Additional studies:**

**Vascular:**
• Conventional angiography (gold standard)
• MRA if no contraindication
• Repeat CTA in 24-48h

**Esophagus:**
• Water-soluble contrast swallow
• Esophagoscopy
• Sensitivity higher when combined

**Larynx/Trachea:**
• Direct laryngoscopy
• Bronchoscopy
• Fiberoptic if difficult airway

**Spine:**
• CT c-spine if not included
• MRI for ligamentous injury

**When in doubt:**
• Observe with serial exams
• Repeat imaging in 24h
• Low threshold for endoscopy [5]`,next:"nt-disposition",citation:[5]},{id:"nt-observation",type:"info",module:4,title:"Negative CTA — Observation",body:`**Negative CTA + No Signs:**

**Can consider discharge if ALL:**
• No hard or soft signs
• Normal CTA
• Normal swallow
• No voice changes
• Reliable patient

**However, most recommend:**
• 24-hour observation
• Serial neck exams
• Monitor for delayed signs

**Return immediately for:**
• Voice changes
• Difficulty swallowing
• Increasing neck swelling
• Fever
• Coughing blood

**Wound care:**
• Primary closure if clean, <6h
• Delayed closure if contaminated
• Antibiotics not routine [5]`,next:"nt-disposition",citation:[5]},{id:"nt-blunt",type:"question",module:5,title:"Blunt Neck Trauma — Assessment",body:`**Blunt Mechanisms:**
• MVC (seatbelt, steering wheel)
• Strangulation/hanging
• Direct blow (assault, sports)
• Clothesline injury

**Key Concerns:**
• Blunt cerebrovascular injury (BCVI)
• Laryngotracheal injury
• Cervical spine injury
• Esophageal injury (rare)

**Signs of Laryngeal Injury:**
• Hoarseness or aphonia
• Stridor
• Subcutaneous emphysema
• Anterior neck tenderness
• Loss of laryngeal landmarks

**What is the primary concern?** [6][7]`,options:[{label:"Airway compromise",description:"Stridor, voice change, swelling",next:"nt-airway",urgency:"critical"},{label:"Strangulation",description:"Hanging, choking, assault",next:"nt-strangulation"},{label:"Concern for BCVI",description:"High-risk mechanism, neuro signs",next:"nt-bcvi"},{label:"Stable, minimal symptoms",description:"Low-energy, no signs",next:"nt-cta"}],citation:[6,7]},{id:"nt-strangulation",type:"info",module:5,title:"Strangulation — Special Considerations",body:`**Strangulation Types:**
• Manual (hands)
• Ligature (cord, belt)
• Hanging (suicidal, accidental)

**Immediate Concerns:**
• Airway edema (delayed up to 24-36h)
• BCVI (carotid/vertebral)
• Laryngeal fracture
• Aspiration

**Exam Findings:**
• Petechiae (conjunctival, facial, oral)
• Ligature marks
• Neck tenderness
• Voice changes
• Neurologic deficits

**Workup:**
• CTA neck (BCVI screening)
• Laryngoscopy if voice change/stridor
• CT c-spine if appropriate mechanism

**Admit for:**
• Any airway symptoms
• Altered mental status
• Positive imaging
• High-risk mechanism
• Forensic/safety concerns [7]`,next:"nt-cta",citation:[7]},{id:"nt-bcvi",type:"info",module:5,title:"Blunt Cerebrovascular Injury (BCVI)",body:`**BCVI Screening — Denver/Memphis Criteria:**

**Screen with CTA if ANY:**
• Cervical spine fracture (especially C1-C3)
• Basilar skull fracture with carotid canal involvement
• Le Fort II or III fracture
• Diffuse axonal injury with GCS <6
• Hanging/strangulation
• Seat belt sign with altered mental status
• Unexplained neuro deficit not explained by CT head

**Grading:**
• I: Intimal irregularity (<25% narrowing)
• II: Dissection/intramural hematoma (≥25% narrowing)
• III: Pseudoaneurysm
• IV: Complete occlusion
• V: Transection with extravasation

**Treatment:**
• Antiplatelet (ASA 325mg) or anticoagulation
• Balance bleed risk (ICH, solid organ injury)
• Neuro/vascular surgery consult [7]`,next:"nt-disposition",citation:[7],safetyLevel:"warning"},{id:"nt-airway",type:"info",module:6,title:"Airway Management — Neck Trauma",body:`**Principles:**
• Anticipate difficult airway
• Awake technique preferred if time allows
• Prepare for surgical airway
• Avoid paralysis if possible

**Options (in order of preference):**
1. Awake fiberoptic intubation
2. Video laryngoscopy (awake or sedated)
3. DSI then intubation
4. Surgical airway (cricothyrotomy)

**Avoid:**
• Blind nasotracheal (risk false passage)
• Multiple attempts (worsens edema)
• Paralysis without backup plan

**Surgical airway indications:**
• Failed oral attempts
• Expanding hematoma
• Complete obstruction
• Laryngeal fracture with instability

**Tracheostomy preferred over cric if:**
• Laryngeal fracture or laryngotracheal disruption (airway placed below the injury)
• Time and expertise available [1][8]`,next:"nt-disposition",citation:[1,8],safetyLevel:"critical"},{id:"nt-disposition",type:"question",module:6,title:"Disposition",body:`**Admit to ICU:**
• Operative repair needed
• Endovascular intervention
• Airway compromise (intubated)
• Vascular injury on anticoagulation
• Neurologic deficit

**Admit to floor:**
• Observation after negative workup
• Minor injury managed non-operatively
• Serial exams needed

**Discharge (rare):**
• Superficial wound only
• Completely negative workup
• No hard or soft signs
• Reliable patient with follow-up

**What is the disposition?**`,options:[{label:"Admit ICU",description:"OR, intervention, airway, or vascular injury",next:"nt-admit-icu"},{label:"Admit floor",description:"Observation, serial exams",next:"nt-admit-floor"},{label:"Discharge",description:"Superficial, negative workup",next:"nt-discharge"}],citation:[5]},{id:"nt-admit-icu",type:"result",module:6,title:"Admit ICU",body:`**ICU Admission Orders:**

• Airway precautions (intubation/cric at bedside)
• Neuro checks q1h (if vascular injury)
• Serial neck exams q4h
• NPO (potential OR)
• Blood products available

**If vascular injury:**
• Antiplatelet or anticoagulation per consult
• SBP goal <140 if pseudoaneurysm
• Stroke protocol if deficit

**If aerodigestive injury:**
• NPO, IV antibiotics
• Speech therapy eval
• Surgical planning

**Consults:**
• Trauma surgery
• Vascular surgery (if vascular injury)
• ENT (if laryngeal injury)
• Interventional radiology PRN`,recommendation:"Neck trauma with significant injury. Admit ICU. Neuro checks q1h. Airway precautions. Consult trauma/vascular/ENT as indicated.",citation:[1,5]},{id:"nt-admit-floor",type:"result",module:6,title:"Admit Floor — Observation",body:`**Floor Admission:**

**Indications:**
• Negative CTA but mechanism concerning
• Soft signs present
• Need serial exams
• Social/safety concerns

**Monitoring:**
• Serial neck exams q4-6h
• Neuro checks if any concern for BCVI
• Swallow eval before PO

**Antibiotics:**
• Not routine for clean wounds
• If contaminated: Augmentin or Unasyn

**Disposition criteria:**
• No new symptoms x 24h
• Normal swallow
• No expanding hematoma
• Follow-up arranged

**Follow-up:**
• Trauma clinic 1-2 weeks
• Earlier if any new symptoms`,recommendation:"Neck trauma, stable. Admit for 24h observation. Serial neck exams q4-6h. Swallow eval before PO.",citation:[5]},{id:"nt-discharge",type:"result",module:6,title:"Discharge — Superficial Injury",body:`**Discharge Criteria (ALL must be met):**
• Superficial wound only (not through platysma)
• No hard or soft signs
• Negative CTA (if obtained)
• Normal voice and swallow
• Reliable patient
• Clear follow-up

**Wound Care:**
• Clean, irrigate
• Primary closure if <6h, clean
• Tetanus update if needed

**Return Precautions:**
• Any voice change
• Difficulty swallowing
• Neck swelling
• Increasing pain
• Fever
• Coughing or spitting blood
• Weakness or numbness

**Follow-up:**
• PCP or trauma clinic in 3-5 days
• Wound check
• Suture removal 5-7 days`,recommendation:"Superficial neck wound. Clean, primary closure. Tetanus PRN. Written return precautions. PCP follow-up 3-5 days.",citation:[5]}],b=["Primary Survey","Zone Assessment","Hard Signs","Imaging","Blunt Trauma","Airway/Disposition"],c=[{num:1,text:"Sperry JL, Moore EE, Coimbra R, et al. Western Trauma Association Critical Decisions in Trauma: Penetrating neck trauma. J Trauma Acute Care Surg. 2013;75(6):936-940."},{num:2,text:"Tisherman SA, Bokhari F, Collier B, et al. Clinical Practice Guideline: Penetrating Zone II Neck Trauma. J Trauma. 2008;64(5):1392-1405. doi:10.1097/TA.0b013e3181692116. PMID 18469667."},{num:3,text:"Roon AJ, Christensen N. Evaluation and treatment of penetrating cervical injuries. J Trauma. 1979;19(6):391-397."},{num:4,text:"Inaba K, Branco BC, Menaker J, et al. Evaluation of multidetector computed tomography for penetrating neck injury: a prospective multicenter study. J Trauma Acute Care Surg. 2012;72(3):576-584."},{num:5,text:"EAST Practice Management Guidelines: Penetrating Neck Trauma. 2020."},{num:6,text:"Verschueren DS, et al. Role of angiography in penetrating neck trauma. J Trauma. 1992;32(4):396-403."},{num:7,text:"Kim DY, Biffl W, Bokhari F, et al. Evaluation and management of blunt cerebrovascular injury: a practice management guideline from EAST. J Trauma Acute Care Surg. 2020;88(6):875-887. Geddes AE, Burlew CC, Wagenaar AE, et al. Expanded screening criteria for blunt cerebrovascular injury: a bigger impact than anticipated. Am J Surg. 2016;212(6):1167-1174."},{num:8,text:"Mandavia DP, et al. Emergency airway management in penetrating neck injury. Ann Emerg Med. 2000;35(3):221-225."}];export{a as NECK_TRAUMA_NODES,b as NECK_TRAUMA_MODULE_LABELS,c as NECK_TRAUMA_CITATIONS};
