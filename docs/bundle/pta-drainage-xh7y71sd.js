import"./shared-32s9f491.js";var a=[{text:"Use intraoral ultrasound to confirm abscess vs cellulitis - sensitivity 91%",nodeId:"pta-pocus"},{text:"NEEDLE DEPTH LIMIT: 8-10mm maximum to avoid carotid injury - mark syringe",nodeId:"pta-aspiration-technique"},{text:"Target SUPERIOR POLE of tonsil - 70% of abscesses located here",nodeId:"pta-aspiration-technique"},{text:"Use Color Doppler to identify carotid artery before any drainage procedure",nodeId:"pta-pocus-technique"},{text:"Dexamethasone 10mg single dose reduces pain, trismus, and speeds recovery",nodeId:"pta-steroids"},{text:"If no pus obtained despite confirmed position, likely peritonsillar cellulitis - antibiotics only",nodeId:"pta-no-pus"},{text:"Amoxicillin-clavulanate 875mg BID x 10 days for polymicrobial coverage",nodeId:"pta-antibiotics"},{text:"ENT follow-up in 24-36 hours mandatory - assess for reaccumulation",nodeId:"pta-discharge"}],b=[{id:"pta-start",type:"info",module:1,title:"Peritonsillar Abscess — Diagnosis",body:`[PTA Drainage Steps Summary](#/info/pta-steps)

**Peritonsillar abscess (PTA)** is a collection of pus between the tonsillar capsule and pharyngeal muscles. [1][2]

**Classic presentation:**
• Severe sore throat (odynophagia)
• "Hot potato" voice (muffled, wet)
• Trismus (difficulty opening mouth) — 30-60%
• Uvular deviation (pushed to opposite side)
• Unilateral tonsillar swelling and exudate
• Fever
• Drooling

**Symptom duration:** Typically 4+ days before abscess forms [2]

**Key distinction:** Abscess vs peritonsillar cellulitis
• Cellulitis: No drainable pus, antibiotics alone
• Abscess: Requires drainage + antibiotics`,citation:[1,2],next:"pta-clinical-exam",summary:"Pus between tonsillar capsule and pharyngeal muscles — hot potato voice, trismus, uvular deviation",skippable:!0},{id:"pta-clinical-exam",type:"question",module:1,title:"Clinical Examination",body:`**Physical exam findings:** [1][2]

**Inspect oropharynx:**
• Asymmetric tonsillar swelling
• Soft palate bulging
• Uvula deviated AWAY from affected side
• Tonsillar exudate

**Assess trismus:**
• Limited mouth opening (<3 cm)
• May limit examination and procedure access

**Palpate (if tolerated):**
• Fluctuance over anterior tonsillar pillar
• Tenderness

**Clinical exam alone has sensitivity ~75%, specificity ~50%** [3]

**Ultrasound improves diagnosis significantly — proceed to POCUS**`,citation:[1,2,3],options:[{label:"Classic PTA Findings",description:"Uvular deviation, unilateral swelling, trismus",next:"pta-pocus"},{label:"Uncertain — Needs Imaging",description:"Equivocal exam or bilateral findings",next:"pta-pocus"},{label:"Severe Trismus Limiting Exam",description:"Cannot adequately visualize oropharynx",next:"pta-trismus-management"}],summary:"Exam alone 75% sensitive — assess asymmetric swelling, uvular deviation, fluctuance, then US to confirm"},{id:"pta-trismus-management",type:"info",module:1,title:"Managing Severe Trismus",body:`**Severe trismus limits examination and procedure access:** [1][2]

**Strategies:**

1. **Dexamethasone 10 mg IV/IM** — give first
   • Reduces edema and trismus within 30-60 min
   • Improves mouth opening significantly

2. **Topical anesthesia spray**
   • Benzocaine 20% or lidocaine 10%
   • Reduces reflex guarding

3. **Analgesics**
   • Morphine 0.1 mg/kg IV or hydromorphone 1-2 mg IV
   • Reduces pain-induced guarding

4. **Procedural sedation** (if still inadequate)
   • Propofol or ketamine
   • Reserve for uncooperative patients or children

**After trismus improves, proceed to ultrasound and drainage.**`,citation:[1,2],next:"pta-pocus",summary:"Dexamethasone 10mg first to reduce trismus, then topical anesthesia, analgesics, sedation if needed"},{id:"pta-pocus",type:"info",module:2,title:"Intraoral Ultrasound for PTA",body:`**Intraoral POCUS is gold standard for ED diagnosis:** [3][4]

**Test characteristics:**
• Sensitivity: 91%
• Specificity: 75%
• Eliminates need for CT in most cases

**Advantages:**
• Confirms abscess vs cellulitis
• Measures abscess size and depth
• Identifies carotid artery location
• Guides needle aspiration in real-time

**Indications for CT instead:**
• Deep space infection concern (parapharyngeal, retropharyngeal)
• Airway compromise
• Failed ultrasound visualization
• Atypical presentation

[IMAGE: PTA Ultrasound Appearance](#/image/pta-drainage/pta-ultrasound.gif)`,citation:[3,4],next:"pta-pocus-technique",summary:"Intraoral US sensitivity 91% — confirms abscess vs cellulitis, identifies carotid, guides aspiration"},{id:"pta-pocus-technique",type:"info",module:2,title:"POCUS Technique",body:`**Equipment:** [3][4][5]
• Endocavitary probe (preferred) with sterile sheath
• Alternative: Linear hockey-stick probe
• Sterile gel

**Patient preparation:**
• Upright position, head extended
• Topical anesthetic spray to oropharynx
• Wait 1-2 minutes for effect

**Scanning technique:**
1. Insert sheathed probe intraorally
2. Direct toward suspected abscess
3. Scan systematically: superior pole (70%), mid-tonsil, inferior pole
4. Look for **hypoechoic/anechoic collection** = pus

**Critical safety step:**
• **Use Color Doppler to identify carotid artery**
• Appears as pulsatile vessel posterior/lateral to abscess
• Typically 2.5-4 cm deep to mucosal surface

[IMAGE: Peritonsillar Abscess — Clinical Appearance](#/image/pta-drainage/pta-clinical-appearance.jpg)

**Measurements to document:**
• Abscess size (cm)
• Depth from mucosal surface
• Distance to carotid artery`,citation:[3,4,5],next:"pta-us-findings",summary:"Endocavitary probe, scan superior pole first (70% of abscesses), use Color Doppler to locate carotid",safetyLevel:"warning"},{id:"pta-us-findings",type:"question",module:2,title:"Ultrasound Findings",body:`**Interpret the ultrasound:** [3][4]

**Abscess (drainable):**
• Hypoechoic or anechoic fluid collection
• Well-defined borders
• May have debris/loculations

**Cellulitis (no drainage):**
• Diffuse edema, no discrete collection
• Hyperechoic "dirty" appearance
• No anechoic pocket

**What did ultrasound show?**`,citation:[3,4],summary:"Hypoechoic collection with defined borders = abscess (drain); diffuse edema without pocket = cellulitis",images:[{src:"images/pta-drainage/pta-ultrasound.gif",alt:"Endocavitary probe ultrasound showing hypoechoic circumscribed area consistent with peritonsillar abscess",caption:"PTA on intraoral US: hypoechoic collection with defined borders = drainable abscess. Source: WikEM (CC)."}],options:[{label:"Abscess Confirmed",description:"Discrete hypoechoic collection identified",next:"pta-drainage-decision"},{label:"Cellulitis — No Abscess",description:"Diffuse edema, no drainable collection",next:"pta-cellulitis"},{label:"Equivocal / Unclear",description:"Cannot definitively confirm collection",next:"pta-equivocal"}]},{id:"pta-cellulitis",type:"result",module:2,title:"Peritonsillar Cellulitis — No Drainage",body:`**No drainable abscess identified — treat with antibiotics alone:** [1][2]

**Management:**
• IV antibiotics if unable to tolerate PO
• Dexamethasone 10 mg IV/IM single dose
• Observation 4-6 hours for improvement
• IV fluids if dehydrated

**Antibiotics:**
• [Amoxicillin-clavulanate](#/drug/amoxicillin-clavulanate/pta) 875/125 mg PO BID × 10 days
• Or [Clindamycin](#/drug/clindamycin/pta) 300-450 mg PO Q8h × 10 days

**Consider admission if:**
• Unable to tolerate oral intake
• Severe dehydration
• Immunocompromised
• No improvement after 4-6h observation

**Follow-up:**
• ENT/PCP within 24-48 hours
• If worsening → repeat ultrasound (abscess may develop)`,recommendation:"Peritonsillar cellulitis — antibiotics + steroids, no drainage. Close follow-up.",confidence:"definitive",citation:[1,2],treatment:{firstLine:{drug:"Amoxicillin-clavulanate",dose:"875/125 mg",route:"PO",frequency:"BID",duration:"10 days",notes:"Good anaerobic + aerobic coverage"},monitoring:"ENT/PCP follow-up within 24-48h. Repeat US if worsening."}},{id:"pta-equivocal",type:"info",module:2,title:"Equivocal Ultrasound",body:`**If ultrasound findings are unclear:** [1][4]

**Options:**

1. **Diagnostic needle aspiration**
   • Even if US equivocal, aspiration attempt is reasonable
   • No pus obtained = cellulitis (treat medically)
   • Pus obtained = abscess (continue drainage)

2. **CT scan with contrast**
   • More definitive if diagnosis uncertain
   • Especially if concern for deep space extension
   • Consider if: atypical presentation, failed aspiration, airway concern

3. **Trial of antibiotics + steroids with close follow-up**
   • If low clinical suspicion
   • Repeat exam/US in 24 hours

**Recommended approach:** Proceed to diagnostic aspiration unless CT clearly indicated.`,citation:[1,4],next:"pta-drainage-decision",summary:"Equivocal US — diagnostic aspiration reasonable, CT if deep space concern, or trial antibiotics + follow-up"},{id:"pta-drainage-decision",type:"question",module:2,title:"Choose Drainage Method",body:`**Needle aspiration vs Incision & Drainage:** [1][2][6]

**Needle Aspiration:**
• First-line for most patients
• Less painful, faster
• Success rate 85-95%
• Can be US-guided

**Incision & Drainage:**
• For large abscesses (>2 cm)
• Recurrent drainage needed
• Failed needle aspiration (2 attempts)
• Multiple loculations
• Patient preference

**Which approach?**`,citation:[1,2,6],options:[{label:"Needle Aspiration",description:"First-line, US-guided preferred",next:"pta-aspiration-prep"},{label:"Incision & Drainage",description:"Large abscess, recurrent, or aspiration failed",next:"pta-id-prep"}],summary:"Needle aspiration first-line (85-95% success); I&D for large >2cm, recurrent, or failed aspiration"},{id:"pta-aspiration-prep",type:"info",module:3,title:"Aspiration — Preparation",body:`**Equipment:** [1][5][6]
• 18-gauge needle on 10 mL syringe
• Needle guard or **depth limiter** (CRITICAL)
• Headlamp for visualization
• Yankauer suction
• Topical anesthetic spray (benzocaine 20% or lidocaine 10%)
• Local anesthetic: Lidocaine 1% with epinephrine (optional)

**Set up depth limiter:**
• Mark syringe at **10 mm** from needle tip
• Or use commercial needle guard
• **Maximum insertion depth: 8-10 mm**

**Patient positioning:**
• Upright, seated
• Head extended slightly backward
• Mouth open maximally
• Basin available to spit (not swallow)`,citation:[1,5,6],next:"pta-anesthesia",summary:"18g needle with depth limiter at 10mm, headlamp, Yankauer suction — patient upright with head extended"},{id:"pta-anesthesia",type:"info",module:3,title:"Anesthesia",body:`**Topical anesthesia (always):** [1][6]
• Spray benzocaine 20% (Cetacaine) or lidocaine 10% generously
• Cover tonsil, soft palate, base of tongue
• Wait 1-2 minutes for effect
• Reduces gag reflex and provides mucosal anesthesia

**Local infiltration (optional, for I&D or difficult aspiration):**
• Lidocaine 1% with epinephrine
• 27-gauge needle, 6-10 mL total
• Inject around fluctuant area
• Inject at base of uvula
• Inject along anterior tonsillar pillar
• **Aspirate before each injection** (avoid intravascular)
• Wait 2-3 minutes for effect

**Dexamethasone 10 mg IV/IM** — give before or during procedure
• Reduces edema, pain, trismus
• Improves outcomes`,citation:[1,6],next:"pta-aspiration-technique",summary:"Topical benzocaine/lidocaine spray first, optional local infiltration — dexamethasone 10mg at procedure time"},{id:"pta-aspiration-technique",type:"info",module:3,title:"Needle Aspiration Technique",body:`**CRITICAL SAFETY: Limit needle depth to 8-10 mm** [1][5][6]

Carotid artery is 2.5-4 cm posterior/lateral to tonsil.

**Target:** Superior pole of tonsil (70% of abscesses)

**Technique:**
1. Visualize with headlamp and tongue depressor
2. Insert 18g needle at 45° angle toward tonsillar fossa
3. Advance **MAXIMUM 8-10 mm** (use depth limiter!)
4. Aspirate while slowly withdrawing
5. If no pus, redirect slightly and repeat
6. Maximum 2-3 passes in superior pole area

[IMAGE: PTA Anatomy — Abscess Location](#/image/pta-drainage/pta-anatomy-diagram.svg)

**Ultrasound-guided (preferred):**
• Attach needle guide to US probe
• Visualize needle tip entering collection in real-time
• Maintain needle visualization throughout
• Color Doppler confirms vessel location

**Volume expectations:**
• Small abscess: 1-5 mL
• Moderate: 5-15 mL
• Large: >15 mL`,citation:[1,5,6],next:"pta-aspiration-result",summary:"DEPTH LIMIT 8-10mm maximum — target superior pole at 45 degrees, max 2-3 passes, US-guided preferred",safetyLevel:"critical"},{id:"pta-aspiration-result",type:"question",module:3,title:"Aspiration Result",body:`**Assess what was aspirated:** [1][6]

**Successful aspiration:**
• Purulent material obtained
• Patient often feels immediate relief
• Swelling/bulge may decrease

**Unsuccessful:**
• No pus despite 2-3 attempts in correct location
• Only blood obtained`,options:[{label:"Pus Obtained",description:"Successful drainage of abscess",next:"pta-post-aspiration"},{label:"No Pus — Position Confirmed",description:"Needle in correct location but no purulent material",next:"pta-no-pus"},{label:"Aspiration Failed — Need I&D",description:"Unable to drain adequately, proceed to incision",next:"pta-id-prep"}],summary:"Pus = successful drainage; no pus despite correct position = likely cellulitis; failed = proceed to I&D"},{id:"pta-no-pus",type:"result",module:3,title:"No Pus Obtained — Likely Cellulitis",body:`**If needle position confirmed but no pus:** [1][2]

**This is likely peritonsillar cellulitis, not abscess.**

**Management:**
• Treat as cellulitis (antibiotics alone)
• Dexamethasone 10 mg if not already given
• Observe 4-6 hours for improvement

**Antibiotics:**
• [Amoxicillin-clavulanate](#/drug/amoxicillin-clavulanate/pta) 875/125 mg PO BID × 10 days
• PCN allergy: [Clindamycin](#/drug/clindamycin/pta) 300-450 mg Q8h × 10 days

**Consider CT if:**
• Clinical suspicion very high despite negative aspiration
• Concern for deep space infection
• No clinical improvement despite antibiotics

**Follow-up:**
• ENT 24-48 hours
• May develop abscess requiring drainage later`,recommendation:"Likely cellulitis. Treat with antibiotics + steroids. Close follow-up mandatory.",confidence:"recommended",citation:[1,2]},{id:"pta-post-aspiration",type:"info",module:3,title:"Post-Aspiration Care",body:`**After successful needle aspiration:** [1][6]

**Immediate care:**
• Withdraw needle slowly while observing for bleeding
• Have patient spit (not swallow) any blood/drainage
• Ice water gargles × 2-3 minutes — reduces bleeding, promotes drainage
• Observe 30-45 minutes

**Assess adequacy:**
• Patient reports pain relief
• Swelling decreased
• Voice improved
• Trismus improved

**If significant residual collection:**
• May repeat aspiration once
• Consider I&D if large remaining pocket

**Next steps:**
• Medications (antibiotics + steroids)
• Disposition planning`,citation:[1,6],next:"pta-antibiotics",summary:"Assess pain relief, swelling decrease, voice improvement — ice water gargles, observe 30-45 min"},{id:"pta-id-prep",type:"info",module:4,title:"Incision & Drainage — Preparation",body:`**Indications for I&D over aspiration:** [1][6][7]
• Large abscess (>2 cm diameter)
• Recurrent abscess or prior failed aspiration
• Multiple loculations suspected
• Uncooperative patient (with sedation)
• Patient or provider preference

**Equipment:**
• #11 or #15 scalpel blade
• Curved hemostat (Kelly or Mosquito)
• Headlamp
• Yankauer suction
• Local anesthetic (1% lidocaine with epi, 27g needle)
• Topical anesthetic spray

**Anesthesia:**
• Topical spray first (benzocaine 20%)
• Local infiltration: 6-10 mL lidocaine 1% with epi
  - Around fluctuant area
  - Base of uvula
  - Anterior tonsillar pillar
• Wait 2-3 minutes for effect`,citation:[1,6,7],next:"pta-id-technique",summary:"#11 or #15 blade, curved hemostat, local anesthesia 6-10mL — for large >2cm, recurrent, or failed aspiration"},{id:"pta-id-technique",type:"info",module:4,title:"I&D Technique",body:`**Incision & Drainage technique:** [1][6][7]

**Incision location:**
• Anterior tonsillar pillar (mucosa only)
• Curvilinear or vertical incision
• From base of uvula toward last mandibular molar
• Length: 1.0-1.5 cm
• Stay on ANTERIOR pillar — avoid lateral (carotid) direction

**Depth:**
• Superficial incision through mucosa only
• Penetrate just enough to enter abscess cavity
• Limit depth to **5-8 mm**
• Scalpel angle: 45°, directed medially

[IMAGE: PTA Anatomy — Incision Site](#/image/pta-drainage/pta-anatomy-diagram.svg)

**Blunt dissection:**
1. After incision, insert closed hemostat into cavity
2. Spread gently in 2-3 directions
3. Opens cavity and breaks loculations
4. One large deliberate spread usually sufficient
5. Evacuate pus with suction

**Do NOT suture** — leave open for continued drainage (heals in 3-5 days)`,citation:[1,6,7],next:"pta-post-id",summary:"Incise anterior pillar 1-1.5cm, depth 5-8mm, blunt dissect with hemostat — stay anterior, do NOT suture",safetyLevel:"warning"},{id:"pta-post-id",type:"info",module:4,title:"Post-I&D Care",body:`**After incision and drainage:** [1][6]

**Immediate:**
• Suction any remaining pus/blood
• Have patient spit (not swallow)
• Ice water gargles × 2-3 minutes
• Observe for 30-45 minutes

**Complications to watch for:**
• Bleeding (usually minor, self-limited)
• Aspiration of pus
• Inadequate drainage (may need revision)

**If brisk bleeding:**
• Direct pressure with gauze
• Consider topical epinephrine (1:1000)
• Usually resolves with 10-15 min pressure
• Persistent bleeding → ENT consultation

**Next steps:**
• Medications (antibiotics + steroids)
• Disposition planning`,citation:[1,6],next:"pta-antibiotics",summary:"Suction remaining pus, ice water gargles, observe 30-45 min — direct pressure for brisk bleeding"},{id:"pta-antibiotics",type:"info",module:5,title:"Antibiotic Selection",body:`**PTA is polymicrobial — need anaerobic + aerobic coverage:** [1][2][8]

**First-line oral:**
• [Amoxicillin-clavulanate](#/drug/amoxicillin-clavulanate/pta) 875/125 mg PO BID × 10-14 days

**Penicillin allergy:**
• [Clindamycin](#/drug/clindamycin/pta) 300-450 mg PO Q6-8h × 10-14 days

**IV options (if admission):**
• Ampicillin-sulbactam 3 g IV Q6h
• OR Clindamycin 600-900 mg IV Q6-8h

**Severe/immunocompromised:**
• Clindamycin 600 mg IV Q6h + Ceftriaxone 1-2 g IV Q12h
• Add Vancomycin if MRSA concern

**Pediatric dosing:**
• Amoxicillin-clavulanate: 45 mg/kg/day divided Q12h (max 875 mg/dose)
• Clindamycin: 10 mg/kg Q8h (max 600 mg/dose)`,citation:[1,2,8],next:"pta-steroids",summary:"Amoxicillin-clavulanate 875mg BID x10-14d first-line; clindamycin for PCN allergy — polymicrobial coverage"},{id:"pta-steroids",type:"info",module:5,title:"Corticosteroids",body:`**Single-dose steroids improve outcomes:** [1][2][9]

**Adult dose:**
• [Dexamethasone](#/drug/dexamethasone/pta) 10 mg IV/IM/PO × 1
• OR Methylprednisolone 2-3 mg/kg IV/IM

**Pediatric dose:**
• Dexamethasone 0.6 mg/kg PO × 1 (max 10 mg)

**Benefits:**
• Reduces pain and trismus
• Decreases edema
• Shortens hospital stay
• Speeds recovery

**Timing:** Give at or before drainage for maximum benefit

**Safety:** Single dose is safe — no increased infection risk`,citation:[1,2,9],next:"pta-pain-management",summary:"Dexamethasone 10mg single dose — reduces pain, trismus, edema, speeds recovery, safe with no infection risk"},{id:"pta-pain-management",type:"info",module:5,title:"Pain Management",body:`**Adequate analgesia improves oral intake:** [1]

**Oral options:**
• Acetaminophen 650-1000 mg Q6h
• Ibuprofen 400-600 mg Q6h
• Combination: Alternate acetaminophen/ibuprofen Q3h

**Topical:**
• Benzocaine spray Q2-3h PRN for throat comfort
• Viscous lidocaine 2% swish and spit

**Opioids (for severe pain):**
• Hydrocodone/acetaminophen 5/325 mg Q4-6h PRN
• Limited course (3-5 days)

**Other comfort measures:**
• Ice chips, cold liquids
• Soft, bland diet
• Avoid acidic foods`,citation:[1],next:"pta-disposition-decision",summary:"Alternate acetaminophen/ibuprofen q3h, viscous lidocaine for throat — opioids limited 3-5 days if severe",skippable:!0},{id:"pta-disposition-decision",type:"question",module:6,title:"Disposition Decision",body:`**Assess for safe discharge:** [1][2][10]

**Discharge criteria:**
• Post-drainage observation 30-45 min without complication
• Patient tolerates oral fluids
• Pain controlled
• Minimal bleeding
• Reliable follow-up
• Able to take oral antibiotics

**Admission criteria:**
• Unable to tolerate oral intake/medications
• Severe dehydration
• Airway compromise (stridor, drooling)
• Deep neck space infection concern
• Signs of sepsis
• Immunocompromised or age >40
• Complications (hemorrhage, aspiration)
• Failed outpatient management`,citation:[1,2,10],options:[{label:"Safe for Discharge",description:"Meets all discharge criteria",next:"pta-discharge"},{label:"Requires Admission",description:"Cannot tolerate PO, airway concern, or other admission criteria",next:"pta-admission"}],summary:"Discharge if tolerates PO, pain controlled, minimal bleeding; admit if airway concern or septic"},{id:"pta-discharge",type:"result",module:6,title:"PTA — Discharge",body:`**Discharge planning:** [1][2][10]

**Prescriptions:**
• Antibiotics × 10-14 days (see antibiotic section)
• Dexamethasone 10 mg PO × 1 if not given IV
• Analgesics PRN

**Follow-up:**
• **ENT or PCP within 24-36 hours** — MANDATORY
• Check for reaccumulation, assess healing
• Earlier if symptoms worsen

**Return precautions:**
• Difficulty breathing or swallowing
• Worsening pain or swelling
• Fever >24h after drainage
• Significant bleeding
• Unable to tolerate fluids

**Instructions:**
• Soft, bland diet
• Stay hydrated
• Complete entire antibiotic course
• Chlorhexidine mouthwash BID optional

**Tonsillectomy referral:**
• Discuss if recurrent PTA (>1 episode in 12 months)`,recommendation:"Discharge with antibiotics 10-14 days. ENT follow-up within 24-36 hours mandatory.",confidence:"definitive",citation:[1,2,10]},{id:"pta-admission",type:"result",module:6,title:"PTA — Admission",body:`**Admission orders:** [1][2]

**Nursing:**
• NPO if surgical intervention anticipated
• IV fluids (NS or LR)
• Head of bed elevated 30°
• Strict I&Os

**Medications:**
• IV antibiotics: Ampicillin-sulbactam 3 g Q6h
  OR Clindamycin 600-900 mg Q6-8h
• Dexamethasone 10 mg IV × 1 if not given
• IV analgesics PRN
• IV fluids for hydration

**Consultations:**
• ENT (all admissions)
• Anesthesia consult if airway concern

**Monitoring:**
• Airway assessment Q4h
• Pain score
• Ability to tolerate oral intake
• Fever curve

**CT scan if:**
• Concern for deep space spread
• No improvement within 24h
• Atypical presentation`,recommendation:"Admit for IV antibiotics, hydration, ENT consultation. Monitor airway closely.",confidence:"definitive",citation:[1,2],treatment:{firstLine:{drug:"Ampicillin-sulbactam",dose:"3 g",route:"IV",frequency:"Q6h",duration:"Until tolerating PO",notes:"Then complete with oral amoxicillin-clavulanate"},alternative:{drug:"Clindamycin",dose:"600-900 mg",route:"IV",frequency:"Q6-8h",duration:"Until tolerating PO",notes:"For penicillin allergy"},monitoring:"Airway assessment Q4h, ability to tolerate PO, fever curve. CT if no improvement 24h."}},{id:"pta-complications",type:"info",module:4,title:"Complications & Prevention",body:`**Procedure complications:** [1][6][11]

**Carotid artery injury** (most feared)
• Prevention: Depth limit 8-10mm, Color Doppler, medial needle direction
• If hemorrhage: Direct pressure ± topical epi
• Uncontrolled: ENT/vascular surgery emergently

**Post-aspiration hemorrhage**
• Usually minor, self-limited
• Ice water gargles, direct pressure
• Delayed hemorrhage (>24h) → rule out pseudoaneurysm

**Aspiration**
• Keep patient upright
• Spit, not swallow
• Suction available

**Recurrence**
• Rate: 2-15%
• Risk factors: incomplete drainage, large abscess, inadequate antibiotics
• Prevention: Complete evacuation, full antibiotic course, close follow-up

**If recurrent (>1 episode/12 months):**
• Tonsillectomy referral`,citation:[1,6,11],summary:"Carotid injury (most feared) — depth limit prevents it; recurrence 2-15%, tonsillectomy if >1 episode/12mo",safetyLevel:"warning"}],c=["Diagnosis","POCUS","Needle Aspiration","Incision & Drainage","Medications","Disposition"],d=[{num:1,text:"Roberts JR, Hedges JR. Clinical Procedures in Emergency Medicine and Acute Care, 8th ed. Elsevier, 2023."},{num:2,text:"Galioto NJ. Peritonsillar Abscess. Am Fam Physician. 2017;95(8):501-506."},{num:3,text:"Costantino TG, et al. Test characteristics of ultrasound for peritonsillar abscess: Systematic review and meta-analysis. Acad Emerg Med. 2023;30(3):261-269."},{num:4,text:"Secko M, et al. A Novel Technique for Intraoral Ultrasound-Guided Aspiration of Peritonsillar Abscess. West J Emerg Med. 2018;19(5):823-826."},{num:5,text:"ALiEM. Tricks: Peritonsillar Abscess Drainage 3.0 — All Steps and Variations. aliem.com."},{num:6,text:"StatPearls. Peritonsillar Abscess. NCBI Bookshelf, 2024."},{num:7,text:"Children's Minnesota. Incision and Drainage of a Peritonsillar Abscess. childrensmn.org."},{num:8,text:"Emergency Care BC. Clinical Summary: Peritonsillar Abscess. emergencycarebc.ca."},{num:9,text:"Ozbek C, et al. Use of steroids in the treatment of peritonsillar abscess. J Laryngol Otol. 2004;118(6):439-42."},{num:10,text:"Management Protocol for Uncomplicated Peritonsillar Abscess. PMC. 2024."},{num:11,text:"Carotid Hemorrhage: Complication of Peritonsillar Abscess. Laryngoscope. 1985."}];export{b as PTA_DRAINAGE_NODES,c as PTA_DRAINAGE_MODULE_LABELS,a as PTA_DRAINAGE_CRITICAL_ACTIONS,d as PTA_DRAINAGE_CITATIONS};
