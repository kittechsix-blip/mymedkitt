import"./shared-5v15kf1h.js";var a=[{text:"Apply high-flow O2 to BOTH face AND stoma",nodeId:"trach-start"},{text:"Remove inner cannula FIRST for obstruction",nodeId:"trach-obstruction-start"},{text:"Deflate cuff if unable to ventilate",nodeId:"trach-obstruction-start"},{text:"Do NOT blind replace fresh trach (<7 days)",nodeId:"trach-fresh-emergency"},{text:"Oral intubation for fresh trach dislodgement",nodeId:"trach-oral-intubation"},{text:"Hyperinflate cuff (50 mL) for TIF hemorrhage",nodeId:"trach-bleeding-massive"},{text:"Call ENT/surgery for fresh trach or TIF",nodeId:"trach-disposition-ent"},{text:"Confirm placement with capnography after replacement",nodeId:"trach-confirm-placement"}],b=[{id:"trach-start",type:"info",module:1,title:"Tracheostomy Emergency",body:`**NTSP Emergency Algorithm: Tracheostomy patient in distress**

**FIRST ACTIONS (simultaneous):**
1. Call for expert airway help
2. Apply high-flow O2 to BOTH face AND stoma
3. Assess: Is this a tracheostomy or laryngectomy?

**Critical distinction:**
- **Tracheostomy:** Upper airway may be patent - can oxygenate from above
- **Laryngectomy:** NO connection between mouth and lungs - stoma is ONLY airway

**Look for:**
- Red bedside sign = Laryngectomy (stoma only)
- Green bedside sign = Tracheostomy (dual airway)

Check bedhead sign or ask patient/family. [1][2][3]`,citation:[1,2,3],calculatorLinks:[{id:"trach-algorithm",label:"NTSP Algorithm"}],next:"trach-vs-laryngectomy",summary:"Apply O2 to BOTH face AND stoma — tracheostomy has dual airway, laryngectomy stoma is ONLY airway",safetyLevel:"critical"},{id:"trach-vs-laryngectomy",type:"question",module:1,title:"Tracheostomy or Laryngectomy?",images:[{src:"images/trach-emergency/airway-routes-atlas.jpg",alt:"Sagittal comparison of a tracheostomy and a total laryngectomy with an end stoma.",caption:"A tracheostomy may retain upper airway continuity. After total laryngectomy the stoma is the only airway. Original myMedKitt atlas illustration."}],body:`**Laryngectomy = Total surgical removal of larynx**
- NO connection between oropharynx and airway
- CANNOT be intubated from above
- Stoma is the ONLY airway

**Tracheostomy = Tube through trachea, larynx intact**
- Upper airway may be patent
- Can potentially oxygenate/intubate from above
- Dual oxygenation strategy possible

**If uncertain:** Treat as a possible tracheostomy and keep high-flow O2 on BOTH face AND stoma. Absent airflow at the mouth does NOT prove laryngectomy (an inflated cuff or an obstructed upper airway gives the same finding). Remove face oxygen only once laryngectomy is confirmed (bedhead sign, records, patient or family). [1][2]`,citation:[1,2],options:[{label:"Tracheostomy (upper airway intact)",next:"trach-assessment"},{label:"Laryngectomy (stoma only airway)",next:"laryngectomy-emergency",urgency:"critical"},{label:"Unknown - proceed with caution",next:"trach-assessment",urgency:"urgent"}],summary:"Laryngectomy = NO oral airway possible; tracheostomy = dual airway — check bedside sign"},{id:"laryngectomy-emergency",type:"info",module:1,title:"Laryngectomy Emergency",body:`**CRITICAL: Stoma is ONLY airway - cannot oxygenate from above**

**Emergency management:**
1. Apply O2 directly to stoma (pediatric face mask or trach collar)
2. If not breathing: BVM over stoma with pediatric face mask
3. Remove stoma cover, button, HME or dressing from stoma. Do NOT remove a tracheoesophageal puncture (TEP) voice prosthesis
4. Suction stoma gently
5. If tube present: deflate cuff, remove inner cannula, attempt suction

**If tube removal needed:**
- Replace with tracheostomy tube or ETT through stoma
- Size 6.0 cuffed ETT fits most adult stomas
- Do NOT attempt oral/nasal intubation

**Call ENT/surgeon immediately.** [1][2][3]`,citation:[1,2,3],next:"trach-disposition-ent",summary:"Stoma is ONLY airway — BVM over stoma, suction, replace with ETT 6.0 through stoma, no oral intubation",safetyLevel:"critical"},{id:"trach-assessment",type:"question",module:1,title:"Initial Assessment: Problem Type?",body:`**Look, listen, feel at both mouth AND stoma**

**Signs of OBSTRUCTION:**
- Unable to pass suction catheter
- Absent or flat capnography trace, or high airway pressures in a patient already on a ventilator. Do NOT bag through the tube to test patency (surgical emphysema, deaths reported); gentle hand ventilation only after a suction catheter passes
- Visible secretions/blood in tube

**Signs of DISLODGEMENT:**
- Tube appears malpositioned or loose
- Subcutaneous emphysema
- Unable to ventilate through tube despite clear lumen

**Signs of BLEEDING:**
- Blood from stoma or tube
- Sentinel bleed (small bleed preceding massive hemorrhage)
- Recent trach placement (<3 weeks)

**Apply waveform capnography** to assess ventilation. [1][2][4]`,citation:[1,2,4],options:[{label:"Suspected obstruction",next:"trach-obstruction-start",urgency:"critical"},{label:"Suspected dislodgement",next:"trach-dislodge-assess",urgency:"critical"},{label:"Significant bleeding",next:"trach-bleeding-start",urgency:"critical"},{label:"Patient stable - equipment check",next:"trach-equipment"}],summary:"Classify problem: obstruction, dislodgement, or bleeding — apply capnography to assess"},{id:"trach-equipment",type:"info",module:2,title:"Tracheostomy Equipment Checklist",body:`**Bedside equipment for EVERY trach patient:**

**Immediate access:**
- Spare tracheostomy tube (same size + one size smaller)
- Spare inner cannula (if applicable)
- Suction equipment with appropriate catheters
- 10 mL syringe for cuff deflation
- Stitch cutters/scissors
- Water-soluble lubricant
- Tracheal dilators (for mature stomas)

**Nearby access:**
- Bag-valve-mask with pediatric face mask (for stoma ventilation)
- Flexible bronchoscope
- Size 6.0 cuffed ETT (fits most adult stomas)
- Standard airway cart/difficult airway equipment
- Capnography

**Know your tube:** Inner cannula? Cuffed? Fenestrated? [2][4][5]`,citation:[2,4,5],calculatorLinks:[{id:"trach-tube-size",label:"Tube Sizing Guide"}],next:"trach-tube-types",summary:"Bedside equipment: spare tube (same + smaller), suction, syringe, stitch cutters, lubricant, BVM",skippable:!0},{id:"trach-tube-types",type:"info",module:2,title:"Tracheostomy Tube Types",body:`**CUFFED vs UNCUFFED:**
- **Cuffed:** Inflatable balloon creates seal for mechanical ventilation
- **Uncuffed:** For spontaneous breathers, allows speech with finger occlusion

**INNER CANNULA:**
- Removable inner tube for easy cleaning
- **ALWAYS remove inner cannula first** when troubleshooting obstruction
- Not all tubes have inner cannulas

**FENESTRATED:**
- Holes in outer cannula allow airflow through vocal cords
- Used for speech and weaning
- **Must use non-fenestrated inner cannula for suctioning**
- Fenestrations can cause granulation tissue formation

**SPEAKING VALVES (Passy-Muir):**
- One-way valve allows air through cords on exhalation
- **MUST deflate cuff** before placing speaking valve
- Remove immediately if respiratory distress [2][4][5]`,citation:[2,4,5],images:[{src:"images/trach-emergency/trach-tube-anatomy.png",alt:"Diagram of fenestrated and non-fenestrated tracheostomy tubes",caption:"Trach tube anatomy: fenestrated (speaking valve compatible) vs non-fenestrated — inner cannula removal is first step in obstruction management (Cancer Research UK / Wikimedia Commons, CC BY-SA 4.0, PNG rendering)"}],next:"trach-sizing",summary:"Cuffed vs uncuffed, inner cannula removal first for obstruction, deflate cuff before speaking valve",skippable:!0},{id:"trach-sizing",type:"info",module:2,title:"Tracheostomy Sizing & Replacement",body:`**Tracheostomy tube sizing:**
- **ID (inner diameter):** Corresponds roughly to ETT size (7.0, 8.0, etc.)
- **OD (outer diameter):** Critical for stoma fit
- **Length:** Standard vs extended length for obese patients

**Common adult sizes:**
- Female: 6.0-7.0 ID
- Male: 7.0-8.0 ID
- Shiley, Portex, Bivona are common brands (not interchangeable)

**Replacement strategy:**
- Use same brand/model if possible
- If unavailable: use one size smaller trach or appropriate ETT
- **ETT through stoma:** Size ~6.0 cuffed for most adults
- Do NOT advance ETT too far (risk of right mainstem)

**Lubrication:** Water-soluble only. [2][4][5]`,citation:[2,4,5],next:"trach-assessment",summary:"Size by ID/OD, ETT 6.0 fits most adult stomas, water-soluble lubricant only",skippable:!0},{id:"trach-obstruction-start",type:"info",module:3,title:"Obstruction: Sequential Algorithm",body:`**NTSP Obstruction Algorithm - work through sequentially:**

**Step 1: Remove any external devices**
- Speaking valve, cap, HME filter
- Trach collar or humidity device

**Step 2: Remove inner cannula**
- Pull out and inspect
- Reassess ventilation immediately

**Step 3: Pass suction catheter**
- If passes easily: suction and reassess
- If cannot pass: tube is blocked or displaced. Do not ventilate through the tube

**Step 4: Deflate cuff (if present)**
- EXCEPT if the tracheostomy is bleeding: leave the cuff inflated until expert help is present (it may be tamponading the vessel)
- Allows air to bypass around tube
- May relieve false passage obstruction

**Step 5: Remove entire tracheostomy tube**
- If all above fails, remove tube entirely
- Oxygenate via face or stoma as appropriate

**Use capnography to assess each intervention.** [1][2][3][4]`,citation:[1,2,3,4],next:"trach-obstruction-decision",summary:"Sequential: remove devices, remove inner cannula, pass suction, deflate cuff, remove tube — use capnography"},{id:"trach-obstruction-decision",type:"question",module:3,title:"Obstruction: Response to Algorithm?",body:`**Reassess after working through algorithm:**

**Improved:**
- Can now pass suction catheter
- Capnography shows waveform
- Patient oxygenating

**Not improved:**
- Still cannot ventilate
- No capnography waveform
- Patient deteriorating

**Common obstruction causes:**
- Mucus plug (most common)
- Blood clot
- Granulation tissue
- False passage/displacement
- Tracheal stenosis [1][2][4]`,citation:[1,2,4],options:[{label:"Obstruction cleared - patient improved",next:"trach-post-obstruction"},{label:"Still obstructed after tube removal",next:"trach-obstruction-refractory",urgency:"critical"},{label:"Need to replace tube",next:"trach-fresh-vs-mature",urgency:"urgent"}],summary:"Reassess after algorithm — capnography waveform present means improving"},{id:"trach-post-obstruction",type:"info",module:3,title:"Post-Obstruction Care",body:`**Obstruction cleared - next steps:**

**Immediate:**
- Replace inner cannula (cleaned or new)
- Confirm ventilation with capnography
- Humidification to prevent recurrence
- Document intervention

**Prevention of recurrence:**
- Regular inner cannula cleaning/replacement
- Adequate humidification
- Regular suctioning PRN
- Hydration

**If recurrent obstructions:**
- Consider bronchoscopy to evaluate for granulation tissue
- ENT/pulmonology consult
- May need tube downsizing or change [2][4][5]`,citation:[2,4,5],next:"trach-disposition-stable",summary:"Replace inner cannula, confirm with capnography, humidify to prevent recurrence",skippable:!0},{id:"trach-obstruction-refractory",type:"info",module:3,title:"Refractory Obstruction: Rescue Airway",body:`**Tube removed but still cannot ventilate - RESCUE AIRWAY**

**If mature stoma (>7 days):**
1. Oxygenate FIRST (NTSP primary emergency oxygenation): via the face with the stoma covered (BVM, oral/nasal adjunct, supraglottic airway), or via the stoma with a pediatric face mask or LMA applied over it. Do not delay oxygenation to instrument the stoma; tracheal dilators are not a step in the NTSP algorithm
2. Replace with smaller trach tube or ETT through stoma
3. Consider fiberoptic guidance
4. If failure: oral intubation (advance cuff past stoma)

**If fresh stoma (<7 days) - HIGH RISK:**
1. Do NOT attempt blind reinsertion
2. Oxygenate via face (BVM, oral intubation)
3. Occlude stoma during oral ventilation
4. Call surgeon immediately

**Cannot intubate/cannot oxygenate:**
- Consider LMA over stoma
- Emergency front-of-neck access (new cricothyrotomy) [1][2][3]`,citation:[1,2,3],next:"trach-disposition-ent",summary:"Mature: dilators + smaller tube; fresh: oral intubation ONLY — do NOT blind replace fresh trach",safetyLevel:"critical"},{id:"trach-dislodge-assess",type:"question",module:4,title:"Dislodgement: Fresh or Mature Trach?",body:`**CRITICAL DISTINCTION: Age of tracheostomy**

**Fresh tracheostomy (<7 days):**
- Tract NOT fully epithelialized
- HIGH RISK of false passage with blind reinsertion
- Stoma may close rapidly
- DO NOT attempt blind replacement

**Mature tracheostomy (>7 days):**
- Established epithelialized tract
- Generally safe for bedside replacement
- May still close over hours if left open

**Risk factors for difficult reinsertion:**
- Obesity
- Short/thick neck
- High ventilatory requirements
- Agitation
- Percutaneous (vs surgical) technique [3][4][5]`,citation:[3,4,5],options:[{label:"Fresh trach (<7 days) - HIGH RISK",next:"trach-fresh-emergency",urgency:"critical"},{label:"Mature trach (>7 days)",next:"trach-mature-replace",urgency:"urgent"},{label:"Uncertain age - assume fresh",next:"trach-fresh-emergency",urgency:"critical"}],summary:"Fresh = surgical under 7 days, percutaneous under 10 days, or age unknown: high risk for false passage, do NOT blind replace; mature = surgical 7 days or more, percutaneous 10 days or more: bedside replacement usually safe",safetyLevel:"critical"},{id:"trach-fresh-emergency",type:"info",module:4,title:"Fresh Trach (<7 days): DO NOT REPLACE",body:`**CRITICAL: Blind reinsertion contraindicated in fresh trach**

**Risks of blind reinsertion:**
- False passage into pretracheal space
- Subcutaneous emphysema
- Pneumomediastinum
- Complete loss of airway
- Death

**Immediate management:**
1. Call for help (anesthesia, ENT, surgery)
2. Oxygenate via FACE (BVM, supraglottic airway or oral intubation) UNLESS the trach was placed for an obstructed or un-intubatable upper airway: check the indication. If the upper airway is not usable, ventilate over the STOMA with a pediatric face mask or LMA applied to the neck (close nose and mouth if there is a leak)
3. Occlude stoma with gauze/finger during face ventilation
4. Advance ETT cuff PAST stoma level
5. Keep patient calm, positioned upright if possible

**Definitive management:**
- Surgeon replacement under direct visualization
- Fiberoptic guidance through stoma
- OR for difficult cases [1][2][3][4]`,citation:[1,2,3,4,11],next:"trach-disposition-ent",summary:"Blind reinsertion contraindicated — oxygenate via face, occlude stoma, oral intubate past stoma, call surgeon",safetyLevel:"critical"},{id:"trach-mature-replace",type:"info",module:4,title:"Mature Trach (>7 days): Replacement",body:`**Mature stoma replacement - generally safe bedside procedure:**

**Preparation:**
1. Gather equipment: same size tube + one size smaller, lubricant, suction
2. Oxygenate patient well before attempt
3. Position: slight neck extension, shoulder roll
4. Deflate cuff completely

**Replacement technique:**
1. Remove old tube gently along curve
2. Inspect stoma briefly
3. Lubricate new tube
4. Insert along natural tract angle (posterior then inferior)
5. Inflate cuff, confirm placement with capnography
6. Secure with ties

**If difficulty:**
- Use tracheal dilators to open stoma
- Try one size smaller tube
- Consider bougie or fiberoptic guidance
- DO NOT force - may create false passage [2][4][5]`,citation:[2,4,5],next:"trach-confirm-placement",summary:"Deflate cuff, lubricate, insert along tract, inflate, confirm with capnography — do NOT force"},{id:"trach-confirm-placement",type:"info",module:4,title:"Confirm Trach Placement",body:`**ALWAYS confirm proper placement after replacement:**

**Clinical confirmation:**
- Capnography waveform (GOLD STANDARD)
- Suction catheter passes easily past tube tip
- Bilateral chest rise with ventilation
- Bilateral breath sounds

**DO NOT rely solely on:**
- Misting in tube (can occur with false passage)
- Patient phonation
- Oxygen saturation (delayed indicator)

**If uncertain placement:**
- Do NOT inflate cuff
- Oxygenate via face while reassessing
- Consider fiberoptic through tube to visualize tracheal rings
- Low threshold for oral intubation if any doubt

**False passage signs:**
- Increasing resistance to ventilation
- Subcutaneous emphysema
- No capnography waveform [1][2][4]`,citation:[1,2,4],next:"trach-disposition-stable",summary:"Capnography is gold standard — do NOT rely on misting or SpO2 alone, fiberoptic if uncertain"},{id:"trach-bleeding-start",type:"question",module:5,title:"Bleeding: Timing & Severity",body:`[Open Tracheo-Innominate Fistula and RAPID](#/tree/tracheo-innominate-fistula) for suspected arterial hemorrhage.

**Tracheostomy bleeding - assess timing and severity:**

**Early bleeding (<48 hours post-op):**
- Usually minor: skin edges, granulation
- Related to suctioning, manipulation
- Rarely life-threatening

**Late bleeding (>72 hours, especially 7-14 days):**
- **HIGH RISK for tracheo-innominate fistula (TIF)**
- Innominate artery erosion - overall mortality about 65% in reported cases, higher if untreated
- Any late bleeding may be "sentinel bleed" before massive hemorrhage

**Sentinel bleed:**
- Small self-limited bleed preceding massive hemorrhage (up to 50% of TIF cases)
- **TREAT ANY LATE BLEEDING AS POTENTIAL TIF** [4][6][7][8]`,citation:[4,6,7,8],calculatorLinks:[{id:"trach-bleeding",label:"Bleeding Risk Assessment"}],options:[{label:"Minor oozing, stable patient",next:"trach-bleeding-minor"},{label:"Any bleeding more than 72 hours post-trach (sentinel or moderate)",next:"trach-bleeding-tif-concern",urgency:"critical"},{label:"Massive hemorrhage",next:"trach-bleeding-massive",urgency:"critical"}],summary:"Late bleeding >72h = sentinel bleed for tracheo-innominate fistula until proven otherwise",safetyLevel:"critical"},{id:"trach-bleeding-minor",type:"info",module:5,title:"Minor Bleeding Management",body:`**Minor trach site bleeding:**

**Immediate actions:**
- Suction to clear blood from airway
- Direct pressure to stoma site
- Inspect for obvious source (granulation, skin edge)

**Local hemostasis:**
- Topical epinephrine (1:1000 on gauze)
- Hemostatic agents (Surgicel, gelfoam)
- Silver nitrate cautery for granulation tissue
- Tranexamic acid-soaked gauze

**Systemic considerations:**
- Check coagulation (PT/INR, platelets)
- Hold/reverse anticoagulation if safe
- Correct coagulopathy

**Escalate now, do not wait for bleeding to persist:**
- All tracheostomy bleeding is potentially serious: contact the surgeon or intensivist who placed the tracheostomy immediately
- Active bleeding or more than 10 mL of bright blood: activate the emergency response and manage as possible fistula
- Less than 10 mL: urgent clinician review

**If bleeding persists:**
- ENT consultation
- May need stoma exploration
- Consider bronchoscopy to evaluate internal source [4][6][7]`,citation:[4,6,7],next:"trach-disposition-stable",summary:"Suction, direct pressure, topical epi, silver nitrate, TXA gauze — check coags",skippable:!0},{id:"trach-bleeding-tif-concern",type:"info",module:5,title:"Tracheo-Innominate Fistula Concern",body:`**Tracheo-innominate fistula (TIF) - LIFE-THREATENING**

**Risk factors:**
- Trach placement 7-21 days ago (peak incidence)
- Low stoma site (below 4th tracheal ring)
- High cuff pressure
- Excessive tube movement
- Prior radiation

**ANY bleeding more than 72 hours (3 days) post-trach = sentinel bleed until proven otherwise**

**Immediate actions:**
1. Call for HELP (vascular surgery, ENT, OR team)
2. Type and crossmatch, prepare for massive transfusion
3. Large bore IV access x2
4. Prepare for cuff hyperinflation
5. DO NOT remove tracheostomy tube

**Prepare for hemorrhage control** - escalate if bleeding worsens. [4][6][7][8]`,citation:[4,6,7,8],next:"trach-bleeding-massive",summary:"Any bleeding 7+ days post-trach = potential TIF sentinel bleed — call vascular/ENT, do NOT remove tube",safetyLevel:"critical"},{id:"trach-bleeding-massive",type:"info",module:5,title:"Massive Trach Hemorrhage",body:`**MASSIVE HEMORRHAGE - TIF protocol:**

**Step 1:** [Hyperinflate the cuff](#/tree/tracheo-innominate-fistula/node/tif-hyperinflate)
- Inject 50 mL air into cuff (adult)
- Creates tamponade against innominate artery
- If uncuffed tube: replace with cuffed ETT

**Step 2: If cuff hyperinflation fails -** [UTLEY MANEUVER](#/tree/tracheo-innominate-fistula/node/tif-finger-tamponade)
- Secure the airway FIRST: deflate the trach cuff, pass a cuffed oral ETT with its cuff beyond the stoma (above the carina), withdraw the trach tube as the ETT advances, then insert a finger through the stoma into the pretracheal space
- Apply digital compression of innominate artery against posterior sternum
- Maintain pressure until OR

**Step 3: Resuscitate**
- Activate massive transfusion protocol
- Reverse anticoagulation
- Aggressive suctioning of blood

**Definitive treatment:**
- Emergency OR for median sternotomy
- Innominate artery ligation and resection
- Cardiothoracic surgery consultation STAT

**Endovascular stent grafting (interventional radiology or hybrid OR) is an accepted alternative to open repair when immediately available. The surgeon chooses the destination. Keep tamponade on during transfer and do not delay hemorrhage control.** [4][6][7][8]`,citation:[4,6,7,8],next:"trach-disposition-ent",summary:"Hyperinflate cuff 50mL, Utley maneuver if fails (finger compression against sternum), emergency sternotomy",safetyLevel:"critical"},{id:"trach-fresh-vs-mature",type:"question",module:6,title:"Fresh vs Mature: Management Path",body:`**Determining stoma maturity:**

**Fresh (<7 days):**
- Recently placed
- May have stay sutures
- Tract not epithelialized
- Document in chart: "FRESH TRACH - NO BLIND REINSERTION"

**Mature (>7 days):**
- Established tract
- Healed stoma edges
- Generally safe for bedside exchange

**Special cases:**
- 7-14 days: "Intermediate" - use caution, consider fiberoptic
- Difficult anatomy: treat as fresh regardless of timing
- Percutaneous trach: may take longer to mature [3][4][5]`,citation:[3,4,5],options:[{label:"Fresh trach - need specialist",next:"trach-fresh-emergency",urgency:"critical"},{label:"Mature trach - can replace",next:"trach-mature-replace"}],summary:"Fresh <7d: stay sutures, not epithelialized; 7-14d: intermediate caution; percutaneous may take longer"},{id:"trach-disposition-stable",type:"result",module:6,title:"Stable After Intervention",body:`**Patient stable after tracheostomy emergency:**

**Documentation:**
- Detailed description of event and interventions
- Current tube type, size, brand
- Stoma age and maturity
- Confirmation of placement (capnography)

**Orders:**
- Bedside emergency equipment check
- Appropriate monitoring (SpO2, capnography if indicated)
- Humidification
- Suction PRN

**Consults:**
- ENT/surgery if any concerns
- Respiratory therapy for trach care education
- Speech therapy if appropriate

**Disposition:**
- Most can remain at current level of care
- Consider ICU if recurrent events or high-risk features [2][4][5]`,recommendation:"Stable after tracheostomy emergency. Ensure bedside equipment, appropriate monitoring, and document intervention thoroughly.",confidence:"recommended",citation:[2,4,5]},{id:"trach-disposition-ent",type:"result",module:6,title:"ENT/Surgical Consultation Required",body:`**Indications for urgent ENT/surgical consultation:**

**Absolute:**
- Fresh trach dislodgement
- Bleeding concerning for TIF
- Failed bedside replacement
- Suspected false passage
- Laryngectomy emergency

**Relative:**
- Recurrent obstruction
- Difficult anatomy
- Need for trach change to different type/size
- Granulation tissue causing symptoms

**Information for consultant:**
- Original indication for tracheostomy
- Placement date and technique (surgical vs percutaneous)
- Current tube type, size, brand
- Description of emergency and interventions
- Current airway status and ventilator settings [1][2][3][4]`,recommendation:"ENT/surgical consultation required for specialist management. Stabilize airway while awaiting consultation.",confidence:"recommended",citation:[1,2,3,4,12]},{id:"trach-oxygenation-strategies",type:"info",module:1,title:"Dual Oxygenation Strategy",body:`**EMCrit "Double-bagging" approach:**

**Apply oxygen to BOTH sites simultaneously:**
1. Non-rebreather or BVM to face
2. Tracheostomy collar or pediatric face mask to stoma

**When ventilating via face:**
- Occlude stoma with gauze or finger
- Prevents air leak through stoma
- May need to deflate trach cuff

**When ventilating via stoma:**
- Occlude nose and mouth
- Or use tracheostomy BVM adapter
- Pediatric face mask works well over stoma

**LMA options:**
- Standard LMA over face for upper airway
- LMA over stoma can provide rescue ventilation

**CAUTION:** If trach in false passage, BVM through tube may insufflate mediastinum. [1][2][3]`,citation:[1,2,3],next:"trach-assessment",summary:"Apply O2 to both sites, occlude stoma for face ventilation, pediatric mask over stoma for stoma ventilation",skippable:!0},{id:"trach-oral-intubation",type:"info",module:4,title:"Oral Intubation with Tracheostomy",body:`**When to intubate orally:**
- Fresh trach dislodgement (< 7 days)
- Failed stoma replacement
- Cannot ventilate through stoma
- Upper airway confirmed patent

**Technique:**
1. Standard oral intubation approach
2. Use UNCUT endotracheal tube
3. Advance cuff PAST the tracheostomy stoma level
4. Confirm placement with capnography
5. Occlude stoma to prevent air leak

**Considerations:**
- May need to deflate trach cuff if still in place
- Stoma may continue to leak air
- Apply occlusive dressing to stoma
- Do NOT remove trach tube unless causing obstruction

**After stabilization:** Surgeon should evaluate stoma and replace trach under controlled conditions. [1][2][3][4]`,citation:[1,2,3,4],next:"trach-disposition-ent",summary:"Uncut ETT, advance cuff past stoma level, occlude stoma, confirm with capnography"},{id:"trach-granulation",type:"info",module:3,title:"Granulation Tissue",body:`**Granulation tissue formation:**

**Causes:**
- Tube friction against tracheal wall
- Fenestrated tubes (tissue grows through holes)
- Chronic irritation
- Infection
- High cuff pressure

**Presentation:**
- Recurrent obstruction
- Bleeding with suctioning
- Difficulty passing suction catheter
- Stridor after tube removal

**Management:**
- Bronchoscopy for diagnosis and treatment
- Silver nitrate cautery
- Laser ablation
- Consider tube change (non-fenestrated, different size)
- May require surgical resection

**Prevention:**
- Proper tube fit
- Low cuff pressure (<25 cmH2O)
- Minimize tube manipulation [4][5][9]`,citation:[4,5,9],next:"trach-disposition-ent",summary:"Fenestrated tubes and chronic irritation cause granulation — bronchoscopy for diagnosis and treatment",skippable:!0},{id:"trach-stenosis",type:"info",module:3,title:"Tracheal Stenosis",body:`**Post-tracheostomy tracheal stenosis (PTTS):**

**Incidence:** 3-12% develop clinically significant stenosis

**Causes:**
- High cuff pressure (most common)
- Infection
- Excessive tube movement
- Prolonged intubation before trach
- Low trach placement

**Presentation:**
- Failure to wean from ventilator
- High peak airway pressures
- Difficulty passing suction catheter
- Stridor after decannulation
- Dyspnea on exertion

**Diagnosis:**
- Bronchoscopy (gold standard)
- CT neck/chest with 3D reconstruction

**Management:**
- Dilation (balloon or rigid)
- Stenting
- Surgical resection and anastomosis
- T-tube placement [4][5][9][10]`,citation:[4,5,9,10],next:"trach-disposition-ent",summary:"3-12% develop stenosis — high cuff pressure most common cause, bronchoscopy is gold standard diagnosis",skippable:!0}],c=["Emergency Algorithm","Tracheostomy Types","Obstruction Management","Dislodgement","Bleeding","Disposition"],d=[{num:1,text:"McGrath BA, Bates L, Atkinson D, Moore JA. Multidisciplinary guidelines for the management of tracheostomy and laryngectomy airway emergencies. Anaesthesia. 2012;67(9):1025-1041. doi:10.1111/j.1365-2044.2012.07217.x"},{num:2,text:"National Tracheostomy Safety Project. Emergency Tracheostomy Management Algorithm. tracheostomy.org.uk. Accessed 2026."},{num:3,text:"Weingart SD. EMCrit 195 - Management of Tracheostomy and Laryngectomy Emergencies. EMCrit. 2017 (Updated 2025)."},{num:4,text:"Mitchell RB, et al. Critical Care Device Series: Tracheostomy Complications and Troubleshooting in the ED. EMRA. 2023."},{num:5,text:"Cheung NH, Napolitano LM. Tracheostomy: Epidemiology, Indications, Timing, Technique, and Outcomes. Respir Care. 2014;59(6):895-919."},{num:6,text:"Nickson C. Bleeding Tracheostomy. Life in the Fast Lane (LITFL). 2020."},{num:7,text:"Allan JS, Wright CD. Tracheoinnominate fistula: diagnosis and management. Chest Surg Clin N Am. 2003;13(2):331-341."},{num:8,text:"Ailawadi G. Technique for managing tracheo-innominate artery fistula. Oper Tech Thorac Cardiovasc Surg. 2009;14(1):66-72."},{num:9,text:"Epstein SK. Late complications of tracheostomy. Respir Care. 2005;50(4):542-549."},{num:10,text:"Fraga JC, Souza JC, Kruel J. Pediatric tracheostomy. J Pediatr (Rio J). 2009;85(2):97-103."},{num:11,text:"Difficult Airway Society. Tracheostomy Emergency Guidelines. das.uk.com. 2025."},{num:12,text:"ACEP Now. Tracheostomy Complications and the Emergency Setting. acepnow.com. 2024."}];export{b as TRACH_EMERGENCY_NODES,c as TRACH_EMERGENCY_MODULE_LABELS,a as TRACH_EMERGENCY_CRITICAL_ACTIONS,d as TRACH_EMERGENCY_CITATIONS};
