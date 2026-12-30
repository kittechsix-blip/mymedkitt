import"./shared-ak41wf4b.js";var b=[{text:"Suspected tension PTX: finger thoracostomy, 4th/5th ICS mid-axillary line, by trained clinician; needle fallback if delayed",nodeId:"ctube-tension"},{text:"NEVER use trocars for chest tube insertion - unacceptable visceral injury rate",nodeId:"ctube-tube-insert"},{text:"Traumatic PTX <35mm on CT - observation safe in stable patients not on PPV",nodeId:"ctube-traumatic-observe"},{text:"Insert over SUPERIOR rib edge to avoid neurovascular bundle (though it runs variably)",nodeId:"ctube-anatomy"},{text:"DO NOT strip chest tubes - generates -300 to -400 cmH2O (dangerous) with no evidence of benefit",nodeId:"ctube-air-leak"},{text:"Massive hemothorax: >1500 mL initial OR >200 mL/hr x 2-4 hours = emergent thoracotomy",nodeId:"ctube-massive-hemothorax"},{text:"Pigtail catheters (10-14 Fr) equivalent to large-bore for simple PTX - less pain, fewer complications",nodeId:"ctube-pigtail"},{text:"Primary spontaneous PTX: conservative management non-inferior (Brown NEJM 2020 - 98.5% resolution at 8 weeks)",nodeId:"ctube-psp-conservative"},{text:"MAC spin test for kinking - rotate tube 180° clockwise and release (spins back = kinked)",nodeId:"ctube-confirm"},{text:"DO NOT clamp a functioning chest tube without explicit instruction from the responsible attending — tension pneumothorax risk with ongoing air leak.",nodeId:"ctube-air-leak"}],a=[{id:"ctube-start",type:"info",module:1,title:"Pneumothorax Management & Chest Tube",body:`This consult covers pneumothorax management and chest tube thoracostomy — from indications through insertion technique and post-procedure care.

Chest tubes were once a bedrock procedure for EM, resuscitation, and critical care. They are becoming increasingly unnecessary as evidence supports conservative management in many scenarios previously considered automatic indications.

KEY EVIDENCE SHIFTING PRACTICE
• Traumatic PTX: observation safe for <35 mm on CT in stable patients not on positive pressure ventilation [3]
• Spontaneous PTX: conservative management non-inferior to intervention for moderate PSP (Brown et al, NEJM 2020) [1]
• Occult PTX on ventilator: selective observation supported (OPTICC trial) [4]
• Hemothorax: pigtail catheters comparable to large-bore in select cases (PCAT trial) [5]
• Empyema: small-bore tubes have similar outcomes to large-bore [7]

For ultrasound diagnosis of pneumothorax, see [Pneumothorax POCUS](#/tree/pneumothorax).

Related: [ATLS: who needs a chest tube, and what size](#/tree/atls/node/atls-chest-tube).`,citation:[1,3,4,5,7,22],next:"ctube-indication",summary:"Evidence shifting practice — conservative management safe for many previously automatic indications"},{id:"ctube-indication",type:"question",module:1,title:"Primary Indication",body:"What is the primary indication?",options:[{label:"Pneumothorax",next:"ctube-ptx-type"},{label:"Hemothorax",next:"ctube-hemothorax",urgency:"urgent"},{label:"Empyema / Pleural infection",next:"ctube-empyema"}],summary:"Classify indication: pneumothorax, hemothorax, or empyema — determines management pathway"},{id:"ctube-ptx-type",type:"question",module:1,title:"Pneumothorax — Classification",body:"Classify the pneumothorax. This determines the management pathway.",options:[{label:"Tension pneumothorax",description:"Hemodynamic compromise with signs of mediastinal shift",next:"ctube-tension",urgency:"critical"},{label:"Traumatic",description:"Blunt or penetrating chest trauma, iatrogenic",next:"ctube-traumatic"},{label:"Primary spontaneous (PSP)",description:"No known lung disease, typically young, tall, thin, smoker",next:"ctube-psp"},{label:"Secondary spontaneous (SSP)",description:"Underlying lung disease: COPD, CF, ILD, malignancy",next:"ctube-ssp",urgency:"urgent"}],summary:"Classify PTX type — tension is clinical diagnosis, do NOT delay for imaging"},{id:"ctube-tension",type:"info",module:1,title:"Tension Pneumothorax — Emergent Decompression",body:`Suspected tension pneumothorax with hemodynamic instability, severe respiratory compromise or arrest requires immediate decompression.
Do NOT wait for CXR or CT. Do not delay decompression for intubation; manage airway and circulation in parallel.
Absent lung sliding alone is not diagnostic of tension pneumothorax; interpret POCUS with the clinical findings.

FINGER THORACOSTOMY
A trained clinician with immediately available equipment should perform finger thoracostomy.
Site: 4th or 5th intercostal space, mid-axillary line, within the triangle of safety.
Enter over the superior rib edge, bluntly open the pleura and confirm entry with a finger sweep.
Follow promptly with a chest drain, especially in a spontaneously breathing patient; do not leave an open thoracostomy as definitive treatment.

NEEDLE: FALLBACK IF FINGER THORACOSTOMY WOULD BE DELAYED
Do not delay decompression while waiting for expertise or equipment. Use an appropriate large-bore decompression catheter, at the 4th or 5th intercostal space in the anterior mid-axillary line (ATLS; 5 cm, or 8 cm in larger adults) or at the 2nd intercostal space in the midclavicular line (ETC; 14-16 G extra-long) [24]. A 2025 meta-analysis found a 7 cm needle may suit either site on the right, and the 2nd space is safer on the left (cardiac injury risk) [24]. Then proceed to thoracostomy and chest drain.
Reassess immediately; persistent tension requires prompt open decompression by a trained clinician.

[Chest Tube procedure](#/tree/chest-tube)`,citation:[21,22,23,24],next:"ctube-anatomy",summary:"Tension pneumothorax: finger thoracostomy by trained clinician, lateral 4th/5th ICS, then chest drain; needle fallback if delayed",safetyLevel:"critical"},{id:"ctube-traumatic",type:"question",module:1,title:"Traumatic Pneumothorax — Assessment",body:`Evidence supports observation for small traumatic pneumothoraces in stable patients. Can observe <35 mm on CT scan in patients not requiring positive pressure ventilation [3].

For occult pneumothorax (visible on CT but not CXR) in mechanically ventilated patients, the OPTICC trial found no significant difference in respiratory distress between observation and drainage (38% vs 25%, p = 0.14) but was underpowered. About 25% of observed patients needed a drain, rising to 40% when ventilated 5 days or longer. Observe only stable patients expected to need short-term ventilation, with rescue drainage immediately available [4].`,citation:[2,3,4,21],options:[{label:"<35 mm on CT, stable, no PPV",description:"Asymptomatic or minimal symptoms, not mechanically ventilated",next:"ctube-traumatic-observe"},{label:"≥35 mm, symptomatic, or hemopneumothorax",description:"Large pneumothorax, significant symptoms, or associated hemothorax",next:"ctube-anatomy",urgency:"urgent"},{label:"On positive pressure ventilation",description:"Mechanically ventilated or planned PPV",next:"ctube-ventilator",urgency:"urgent"}],summary:"Small traumatic PTX <35mm on CT: observation safe in stable patients not on PPV"},{id:"ctube-traumatic-observe",type:"result",module:1,title:"Traumatic PTX — Observation",body:"Small traumatic pneumothorax (<35 mm on CT) in a stable, non-ventilated patient. Observation is appropriate per current evidence.",recommendation:"Admit for at least 24 hours of observation. Repeat chest imaging within the first 6 hours and prior to discharge. Supplemental O2 may accelerate reabsorption. Convert to chest tube if: progression on imaging, worsening symptoms, or new requirement for positive pressure ventilation.",confidence:"recommended",citation:[3,21],summary:"Admit for observation — repeat imaging at 6h and before discharge, convert if progresses"},{id:"ctube-ventilator",type:"question",module:1,title:"Pneumothorax on Mechanical Ventilation",body:`Positive pressure ventilation increases risk of tension physiology. The OPTICC trial supports selective observation of small occult pneumothoraces even on ventilator, but close monitoring is essential.

Consider: size of pneumothorax, ventilator settings (high PEEP increases risk), clinical trajectory, ability to monitor closely.`,citation:[4,21],options:[{label:"Small occult, stable, close monitoring available",description:"CT-only finding, low ventilator pressures, ICU monitoring",next:"ctube-ventilator-observe"},{label:"Large, progressing, or high ventilator pressures",description:"Clinical concern for expansion or tension",next:"ctube-anatomy",urgency:"critical"}],summary:"OPTICC trial: selective observation of occult PTX on ventilator is safe with close monitoring"},{id:"ctube-ventilator-observe",type:"result",module:1,title:"Occult PTX on Ventilator — Observation",body:"Selective observation of occult pneumothorax on ventilator, supported by OPTICC trial evidence.",recommendation:"Close ICU monitoring. Serial imaging. Low threshold for chest tube if any progression. Communicate with respiratory therapy. Avoid increases in PEEP if possible. Immediate intervention if signs of tension.",confidence:"consider",citation:[4],summary:"Close ICU monitoring — low threshold for chest tube if any progression, avoid PEEP increases"},{id:"ctube-psp",type:"question",module:1,title:"Primary Spontaneous Pneumothorax",body:`Conservative management is increasingly favored for PSP.

KEY EVIDENCE
• Brown et al (NEJM 2020): in moderate-to-large primary spontaneous pneumothorax, re-expansion at 8 weeks was 94.4% with conservative management vs 98.5% with intervention. This met the non-inferiority margin in complete cases, but not when missing data were counted as treatment failure. 15.4% of the conservative group needed an intervention. Serious adverse events were less likely with conservative care [1].
• BTS/ERS guidelines support aspiration as first-line for symptomatic PSP before chest tube [20].
• Ambulatory management with Heimlich valve feasible for selected patients [20].`,citation:[1,20,22],options:[{label:"Small, minimal symptoms",description:"Clinically stable, mild or no dyspnea",next:"ctube-psp-conservative"},{label:"Moderate or symptomatic",description:"Significant dyspnea, moderate size",next:"ctube-aspiration"},{label:"Large, recurrent, or failed aspiration",description:"≥2 cm, second episode, or aspiration already failed",next:"ctube-anatomy",urgency:"urgent"}],summary:"Brown NEJM 2020: conservative management non-inferior — 98.5% resolution at 8 weeks"},{id:"ctube-psp-conservative",type:"result",module:1,title:"PSP — Conservative Management",body:"Small primary spontaneous pneumothorax with minimal symptoms. Conservative approach supported by Brown et al (NEJM 2020).",recommendation:"Observe 3-6 hours with repeat CXR. Supplemental O2 accelerates reabsorption (rate increases from ~1.25%/day to ~4%/day with high-flow O2). If stable or improving: discharge with outpatient follow-up in 2-4 weeks. No air travel or diving until confirmed resolution. Smoking cessation counseling (strongest modifiable risk factor). Return immediately for worsening dyspnea. Recurrence rate: ~30% at 1 year.",confidence:"recommended",citation:[1,20],summary:"PSP — Conservative Management — determine disposition and follow-up plan based on clinical findings"},{id:"ctube-aspiration",type:"info",module:1,title:"Needle Aspiration",body:`NEEDLE ASPIRATION — first-line for symptomatic PSP per BTS/ERS guidelines.

PROCEDURE
1. Position: sitting upright or supine with head elevated 45°
2. Site: 2nd intercostal space, midclavicular line (preferred) or safe triangle
3. Prep, drape, local anesthesia with 1% lidocaine
4. Insert 16-18 gauge IV catheter over superior rib edge
5. Connect to 3-way stopcock + 60 mL syringe
6. Aspirate until resistance (lung re-expansion) or 2.5 L aspirated
7. Post-aspiration CXR

Success = lung re-expansion + symptom improvement.

New cough or falling SpO2 during or after aspiration: [Re-expansion pulmonary edema](#/info/reexpansion-pulmonary-edema)`,citation:[1,20],treatment:{firstLine:{drug:"Lidocaine 1%",dose:"5-10 mL (max 4.5 mg/kg without epinephrine)",route:"Local infiltration",frequency:"Once",duration:"Procedure",notes:"Infiltrate skin, subcutaneous tissue, and intercostal muscles at the insertion site. Use 2nd ICS midclavicular line or safe triangle."},monitoring:"Monitor for local anesthetic systemic toxicity (LAST): perioral numbness, tinnitus, altered mental status, seizures."},next:"ctube-aspiration-result",summary:"Needle Aspiration — review key clinical information before proceeding"},{id:"ctube-aspiration-result",type:"question",module:1,title:"Aspiration Response",body:"Did needle aspiration result in lung re-expansion on post-aspiration CXR?",options:[{label:"Yes — lung re-expanded",description:"Successful aspiration, symptoms improved",next:"ctube-aspiration-success"},{label:"No — failed aspiration",description:"Persistent pneumothorax or >2.5 L aspirated without resolution",next:"ctube-anatomy",urgency:"urgent"}],summary:"Aspiration Response — assess clinical status to guide next management decision"},{id:"ctube-aspiration-success",type:"result",module:1,title:"Aspiration Successful",body:"Needle aspiration successful with lung re-expansion on CXR.",recommendation:"Observe 4-6 hours post-aspiration. Repeat CXR before discharge. If stable: discharge with 2-4 week follow-up. No air travel or diving until confirmed resolution. Smoking cessation (strongest modifiable risk factor). Recurrence: ~30% at 1 year. After 2nd ipsilateral episode, strongly recommend surgical pleurodesis (VATS).",confidence:"definitive",citation:[1,20],summary:"Aspiration Successful — determine disposition and follow-up plan based on clinical findings"},{id:"ctube-ssp",type:"question",module:1,title:"Secondary Spontaneous Pneumothorax",body:"SSP in patients with underlying lung disease (COPD, CF, ILD, malignancy, TB). Managed more aggressively than PSP due to limited pulmonary reserve. BTS: chest tube recommended for all SSP >1 cm or symptomatic. Even small SSP can be clinically significant with underlying disease.",citation:[8,22],options:[{label:"Very small (<1 cm), minimal symptoms",description:"Tiny SSP in patient with adequate reserve",next:"ctube-ssp-observe"},{label:"≥1 cm or symptomatic",description:"Symptomatic or significant size with underlying disease",next:"ctube-anatomy",urgency:"urgent"}],summary:"Secondary Spontaneous Pneumothorax — assess clinical status to guide next management decision"},{id:"ctube-ssp-observe",type:"result",module:1,title:"SSP — Observation with Caution",body:"Very small (<1 cm) SSP with minimal symptoms. Observation may be appropriate but requires close inpatient monitoring due to limited pulmonary reserve.",recommendation:"Admit for observation with supplemental O2. Serial CXR at 6 and 24 hours. Low threshold for chest tube if any worsening. Pulmonology consult for underlying disease management. Consider pleurodesis discussion for recurrence prevention.",confidence:"consider",citation:[8,22],summary:"SSP — Observation with Caution — determine disposition and follow-up plan based on clinical findings"},{id:"ctube-hemothorax",type:"info",module:1,title:"Hemothorax",body:`Chest tube indicated for hemothorax. The PCAT trial demonstrated pigtail catheters may be comparable to large-bore tubes in select cases, but large-bore (28-36 Fr) remains standard for traumatic hemothorax to ensure adequate drainage of blood and clot.

Tube size: 28 Fr minimum for hemothorax. 28-36 Fr recommended.`,citation:[5,21,22],next:"ctube-anatomy",summary:"Hemothorax — review key clinical information before proceeding"},{id:"ctube-empyema",type:"info",module:1,title:"Empyema / Pleural Infection",body:`Chest tube indicated for empyema/parapneumonic effusion requiring drainage. Small-bore tubes (10-14 Fr) have similar clinical outcomes to large-bore for pleural infection drainage (Rahman et al). BTS Pleural Disease Guideline 2010 supports image-guided small-bore catheter as first-line.

If loculated: consider intrapleural fibrinolytics (tPA + DNase) or VATS.`,citation:[6,7,8],next:"ctube-anatomy",summary:"Empyema / Pleural Infection — review key clinical information before proceeding"},{id:"ctube-anatomy",type:"info",module:2,title:"Insertion Site — Triangle of Safety",body:`THE TRIANGLE OF SAFETY
The safe zone for chest tube insertion is bounded by:
• Anterior: lateral edge of pectoralis major
• Posterior: anterior border of latissimus dorsi
• Inferior: line of the 5th intercostal space (nipple level in males)
• Superior: base of the axilla

INSERTION SITE
4th or 5th intercostal space, mid-axillary line (within the safe triangle).

MID-ARM POINT (MAP) TECHNIQUE
An alternative landmark: the point on the chest wall at the level of the mid-arm when the arm is adducted identifies a safe insertion site within the triangle of safety [9].

NEUROVASCULAR BUNDLE
The intercostal neurovascular bundle classically runs along the inferior rib edge — but anatomic studies show it can run aberrantly within the interspace. Always insert over the SUPERIOR edge of the rib to minimize risk, but be aware the bundle position is variable.

AVOID
• Below 6th ICS (risk of intra-abdominal placement — liver on right, spleen on left)
• Posterior to mid-axillary line (latissimus dorsi makes dissection difficult)
• Too medial (internal mammary artery)

ANTICOAGULATION
Chest tube insertion is probably safe in anticoagulated patients [10].`,citation:[9,10,21,22],images:[{src:"images/chest-tube/triangle-of-safety.png",alt:"Triangle of safety on the lateral chest wall: lateral edge of pectoralis major anteriorly, lateral edge of latissimus dorsi posteriorly, line of the 5th intercostal space inferiorly, base of the axilla superiorly",caption:"Triangle of safety (lateral chest, arm raised): pectoralis major anteriorly, latissimus dorsi posteriorly, 5th ICS (nipple level) inferiorly, axilla superiorly."},{src:"images/chest-tube/needle-over-rib.png",alt:"Two panels: a torso with crossed red guide lines on the right chest, and a dissection of an intercostal space with the vein, artery and nerve under the upper rib and a needle entering the space above the lower rib",caption:"Insert over the superior edge of the lower rib. The vein, artery and nerve run in the costal groove under the inferior edge of the rib above. The red lines on the left panel do not mark the tube site: insert in the 4th or 5th intercostal space at the mid-axillary line."}],next:"ctube-tube-size",summary:"Insertion Site — Triangle of Safety — review key clinical information before proceeding"},{id:"ctube-tube-size",type:"question",module:2,title:"Tube Size Selection",body:`Select tube size based on indication.

PNEUMOTHORAX (air only):
• Small-bore pigtail catheter: 10-14 Fr (Seldinger technique)
• Standard: 20-24 Fr

HEMOTHORAX / HEMOPNEUMOTHORAX:
• Large-bore: 28-36 Fr (28 Fr minimum for blood drainage)

EMPYEMA:
• Small-bore (10-14 Fr) with image guidance — similar outcomes to large-bore [7]

Small-bore pigtail catheters have equivalent outcomes to large-bore for simple pneumothorax with less pain and fewer complications.`,citation:[5,7,22],options:[{label:"Small-bore pigtail (10-14 Fr)",description:"Simple pneumothorax — Seldinger technique",next:"ctube-pigtail"},{label:"Standard (20-24 Fr)",description:"Pneumothorax with uncertain hemothorax or provider preference",next:"ctube-equipment"},{label:"Large-bore (28-36 Fr)",description:"Hemothorax, hemopneumothorax, or empyema with thick fluid",next:"ctube-equipment",urgency:"urgent"}],summary:"Tube Size Selection — assess clinical status to guide next management decision"},{id:"ctube-pigtail",type:"info",module:2,title:"Pigtail Catheter — Seldinger Technique",body:`Small-bore pigtail catheters (10-14 Fr) placed via modified Seldinger technique (e.g., Thal-Quik).

ADVANTAGES
• Less pain on insertion and while indwelling
• Equivalent efficacy for simple pneumothorax
• Faster insertion
• Lower complication rate

PROCEDURE
1. Position, prep, drape (same landmarks as standard)
2. Local anesthesia to skin, subcutaneous tissue, periosteum, parietal pleura
3. Small skin incision (just enough for catheter)
4. Insert introducing needle with syringe attached
5. Aspirate as you advance — rush of air confirms pleural space entry
6. Advance guidewire through needle, remove needle
7. Dilate tract over guidewire
8. Thread pigtail catheter over guidewire into pleural space
9. Remove guidewire, confirm pigtail is curled
10. Connect to drainage system (water seal or Heimlich valve)
11. Secure with suture and occlusive dressing
12. Confirm placement with CXR

NOT appropriate for: hemothorax in a hemodynamically unstable patient, empyema with thick fluid, or bronchopleural fistula. For traumatic hemothorax in a hemodynamically stable patient, a 14 Fr pigtail is an acceptable option (EAST 2021, conditional recommendation).`,citation:[22],next:"ctube-post-cxr",summary:"Pigtail Catheter — Seldinger Technique — review key clinical information before proceeding"},{id:"ctube-equipment",type:"info",module:2,title:"Equipment",body:`EQUIPMENT FOR TUBE THORACOSTOMY

Set up on a large surface — not a mayo stand.

STERILE SUPPLIES
• Chest tube (selected size)
• Scalpel (#10 blade)
• Large curved Kelly clamp
• Needle driver and pickups with teeth
• Size 2 Ethibond suture or 0-silk
• Sterile chlorhexidine prep and drapes
• Sterile gloves + gown

ANESTHESIA
• 30 mL bottle of 2% lidocaine with epinephrine
• 20 mL syringe with draw needle
• 22-gauge 1.5" needle for injection

DRAINAGE
• Pleur-Evac or equivalent closed drainage system (prepared and ready)

OTHER
• Soft restraint (for arm positioning)
• Roll of 2-3" cloth or silk tape
• 2 medium Tegaderms
• Multiple 4x4 gauze pads`,citation:[22],next:"ctube-positioning",summary:"Equipment — review key clinical information before proceeding"},{id:"ctube-positioning",type:"info",module:2,title:"Patient Positioning",body:`POSITIONING
• Bring patient to the edge of the bed (ipsilateral side)
• Incision site near the level of the xiphoid process
• Ipsilateral arm up: restrain or have patient place hand behind head (exposes axilla and triangle of safety)
• Sit up to 45° if possible (supine acceptable for unstable patients)

PREP AND DRAPE
• Wide prep with chlorhexidine
• Drape to maintain visibility of landmarks after sterile field is established — confirm you can still see your landmarks after draping
• Account for breast tissue in female patients — it may shift the apparent landmarks`,citation:[22],next:"ctube-anesthesia",summary:"Patient Positioning — review key clinical information before proceeding"},{id:"ctube-anesthesia",type:"info",module:2,title:"Anesthesia",body:`LOCAL ANESTHESIA — FIELD BLOCK
Inadequate anesthesia is the most common reason for procedural difficulty.

TECHNIQUE
1. Skin wheal: 22-gauge needle, raise a wheal at the incision site with 2% lidocaine with epinephrine
2. Subcutaneous tissue: infiltrate generously along the planned dissection tract
3. Intercostal muscles: fan lidocaine through the muscle layers
4. Periosteum: anesthetize the rib periosteum above AND below — this is extremely painful if missed
5. Parietal pleura: advance needle over the superior rib edge while aspirating. When air is aspirated (confirming pleural space), inject 5-10 mL along the parietal pleura — this is the most sensitive layer

Total: 2% [Lidocaine](#/drug/lidocaine/chest tube) with epinephrine, max 7 mg/kg and not more than 500 mg total (2% = 20 mg/mL, so absolute ceiling 25 mL; 17.5 mL at 50 kg, 24.5 mL at 70 kg). Use 1% (10 mg/mL) if more volume is needed.

PROCEDURAL SEDATION
Consider sedation ([Ketamine](#/drug/ketamine/procedural sedation), propofol, etomidate) for awake patients if clinical situation allows.`,citation:[22],treatment:{firstLine:{drug:"Lidocaine 2% with Epinephrine",dose:"Up to 30 mL (max 7 mg/kg with epinephrine)",route:"Local infiltration",frequency:"Once",duration:"Procedure",notes:"Field block technique: skin wheal, subcutaneous tissue, intercostal muscles, rib periosteum (above AND below), parietal pleura. Parietal pleura is the most sensitive layer."},alternative:{drug:"Ketamine",dose:"1-2 mg/kg IV or 4-5 mg/kg IM",route:"IV or IM",frequency:"Once, may repeat 0.5-1 mg/kg IV PRN",duration:"Procedure",notes:"For procedural sedation in awake patients when clinical situation allows. Dissociative dose provides analgesia and sedation."},monitoring:"Monitor for local anesthetic systemic toxicity (LAST): perioral numbness, tinnitus, altered mental status, seizures. Have lipid emulsion available. For procedural sedation: continuous pulse oximetry, ETCO2, and BP monitoring."},next:"ctube-ppe",summary:"Anesthesia — review key clinical information before proceeding"},{id:"ctube-ppe",type:"info",module:3,title:"PPE & Mental Preparation",body:`PPE
• Double glove
• Face and eye protection
• Hat and gown if available (always for non-emergent cases)

MENTAL PREPARATION
• Pause. Breathe.
• Visualize each step before beginning. If you cannot visualize it, review the steps before proceeding.
• This is a controlled procedure — deliberate technique prevents complications.`,next:"ctube-cut",summary:"PPE & Mental Preparation — review key clinical information before proceeding"},{id:"ctube-cut",type:"info",module:3,title:"The Incision",body:`SCALPEL TECHNIQUE
• Hold scalpel like a pencil for control
• Make a 3-4 cm transverse incision through the skin

KEY POINTS
• Make the skin incision ONE intercostal space BELOW the intended pleural entry point. This creates a subcutaneous tunnel that reduces air leak after tube removal.
• In female patients, account for breast tissue — it may shift the apparent intercostal space.
• In obese patients, a longer incision may be needed to reach the chest wall. Anticipate a deeper dissection tract.`,citation:[18,22],next:"ctube-dissection",summary:"The Incision — review key clinical information before proceeding"},{id:"ctube-dissection",type:"info",module:3,title:"Blunt Dissection",body:`TECHNIQUE: PUSH IN, SPREAD, CHECK

Using the curved Kelly clamp:
1. Dissect through subcutaneous tissue toward the superior edge of the rib ONE space above the skin incision
2. Advance the CLOSED clamp through the intercostal muscles directly over the top of the rib
3. Stay ABOVE the rib to avoid the neurovascular bundle (though it runs variably)
4. Push through the parietal pleura with controlled force — you will feel a distinct pop
5. Open the clamp widely to create the tract
6. Rush of air or fluid confirms entry into the pleural space`,citation:[22],next:"ctube-finger-sweep",summary:"Blunt Dissection — review key clinical information before proceeding"},{id:"ctube-finger-sweep",type:"info",module:3,title:"Finger Sweep & Safety Check",body:`FINGER SWEEP
Insert a gloved finger through the tract into the pleural space. Sweep gently to confirm:
1. You are in the pleural space (not subcutaneous, not subdiaphragmatic)
2. No adhesions that would impede tube passage
3. No organs palpable (lung, diaphragm, liver/spleen)

RIB FRACTURES = DANGER
In trauma patients with rib fractures at the insertion site, fractured rib edges can lacerate the finger or impede safe dissection. Exercise extreme caution. Consider an adjacent interspace if needed.`,citation:[22],next:"ctube-tube-insert",summary:"Finger Sweep & Safety Check — review key clinical information before proceeding"},{id:"ctube-tube-insert",type:"info",module:3,title:"Tube Insertion",body:`DO NOT USE TROCARS — EVER.
Trocar insertion has an unacceptable rate of visceral injury. All chest tubes should be placed by blunt dissection.

TUBE PREPARATION
1. Place two clamps on the tube
2. Cut the distal end at a slant (if not pre-cut)

INSERTION
• Clamp the tube tip with Kelly clamp OR guide with finger (with or without finger guidance — both are acceptable)
• Direct the tube POSTERIORLY and APICALLY for pneumothorax (air rises anteriorly)
• Direct POSTERIORLY and INFERIORLY for hemothorax (fluid layers dependently)
• Advance until the last hole (proximal/sentinel hole) is well inside the chest wall
• Chest tube depth is marked from the proximal hole — note insertion depth at the skin

ANGLE MATTERS
Increased angle of insertion (perpendicular to chest wall rather than tangential) is associated with higher complication rates [18]. Aim for a tangential trajectory along the chest wall.

BOUGIE OR TUBE EXCHANGER
Can be used to guide tube insertion through a difficult tract.`,citation:[18,22],next:"ctube-confirm",summary:"Tube Insertion — review key clinical information before proceeding"},{id:"ctube-confirm",type:"info",module:3,title:"Confirm Placement & Check for Kinking",body:`CHECK PLEURAL ENTRY
• Re-insert finger alongside tube to confirm the tube is in the pleural space

MAC SPIN TEST FOR KINKING
Grasp the external portion of the tube and rotate clockwise 180°, then release [19]:
• If the tube spins back to its previous position → the tube is kinked (reposition)
• If it stays in the new position → the tube is NOT kinked (proceed)

INITIAL SIGNS OF FUNCTION
• Respiratory swing (tidaling) in the tubing
• Fogging of the tube with respiration
• Air or fluid drainage`,citation:[19],images:[{src:"images/chest-tube/proper-placement-cxr.png",alt:"Side-by-side chest radiographs showing properly placed chest tube with tube tip, chest drain path, and lung edge annotated",caption:"Properly placed chest tube: tube tip directed apically, all drainage holes within the pleural space, lung edge visible."}],next:"ctube-secure",summary:"Confirm Placement & Check for Kinking — review key clinical information before proceeding"},{id:"ctube-secure",type:"info",module:3,title:"Securing & Connecting Drainage",body:`SUTURE
• Use a large horizontal mattress suture (size 2 Ethibond or 0-silk) through the skin adjacent to the tube
• Tie securely, leaving long tails
• Wrap the tails around the tube and tie again (Roman sandal / mesentery technique)
• Place a separate drain stitch (stay suture) for wound closure after tube removal

DRESSING
• Petroleum gauze around the tube at the skin entry (air-tight seal)
• Cover with 4x4 gauze pads
• Secure with 2-3" silk/cloth tape
• Apply Tegaderms over the dressing edges
• Write date, time, and insertion depth on the dressing with marker

CONNECT DRAINAGE
• Connect to Pleur-Evac or equivalent closed drainage system
• Ensure all connections are tight
• Verify air and/or fluid drainage
• Never clamp a functioning chest tube without explicit attending instruction`,citation:[22],next:"ctube-post-cxr",summary:"Securing & Connecting Drainage — review key clinical information before proceeding"},{id:"ctube-post-cxr",type:"question",module:4,title:"Post-Insertion Chest Radiograph",body:`Obtain a STAT portable CXR after chest tube placement to confirm:
• Tube position (all holes intrathoracic, tip directed appropriately)
• Lung re-expansion
• No malposition, kinking, or new complication

Tube resting location (anteroapical vs posterolateral) does NOT matter — function, not trajectory, dictates need for reintervention [11, 13]. AIS (injury severity) is the only significant independent factor in chest tube complications [12].

New cough or falling SpO2, even with a normal film: [Re-expansion pulmonary edema](#/info/reexpansion-pulmonary-edema)`,citation:[11,12,13,22],options:[{label:"Good position, lung re-expanding",description:"Tube appropriately positioned, drainage functioning",next:"ctube-drainage"},{label:"Malposition or persistent pneumothorax",description:"Tube kinked, sentinel hole outside chest, or lung not expanding",next:"ctube-malposition"},{label:"Massive hemothorax output",description:">1500 mL initial or >200 mL/hr ongoing",next:"ctube-massive-hemothorax",urgency:"critical"}],summary:"Post-Insertion Chest Radiograph — assess clinical status to guide next management decision"},{id:"ctube-malposition",type:"result",module:4,title:"Tube Malposition",body:`Chest tube malposition on CXR.

Common issues:
• Tube advanced too far (tip in mediastinum or kinked)
• Sentinel hole outside chest wall (subcutaneous air leak)
• Tube in the fissure (may still function)
• Too shallow insertion

IMPORTANT: Never advance a tube that has already been placed — risk of introducing infection. A tube that is too deep can be pulled back under sterile technique. If the tube is too shallow, place a new tube rather than pushing the existing one in.`,recommendation:"Options: (1) Pull back under sterile technique if too deep, (2) Place a second tube, (3) Consult thoracic surgery. Repeat CXR after any adjustment.",confidence:"consider",citation:[11,13,22],summary:"Tube Malposition — determine disposition and follow-up plan based on clinical findings"},{id:"ctube-massive-hemothorax",type:"result",module:4,title:"Massive Hemothorax — Surgical Indication",body:`MASSIVE HEMOTHORAX

Criteria for emergent thoracotomy:
• Initial drainage >1500 mL, OR
• >200 mL/hr for 2-4 consecutive hours

AUTOTRANSFUSION
Blood from the chest cavity lacks clotting factors and has a slightly lower hematocrit than venous blood, but autotransfusion of hemothorax blood is safe and effective in trauma [14].`,recommendation:"Activate massive transfusion protocol. Emergent thoracic surgery consultation. Continue chest tube drainage. Autotransfuse via autotransfusion system if available. This is a surgical emergency.",confidence:"definitive",citation:[14,21],summary:"Massive Hemothorax — Surgical Indication — determine disposition and follow-up plan based on clinical findings"},{id:"ctube-drainage",type:"info",module:4,title:"Drainage System Management",body:`CHEST TUBE DRAINAGE SYSTEMS — 3-BOTTLE CONCEPT

All modern drainage units (Pleur-Evac, Atrium) are based on the classic 3-bottle system:
1. Collection chamber: measures fluid output
2. Water seal chamber: one-way valve — allows air out, prevents re-entry. Fluid level at 2 cm.
3. Suction regulation chamber: controls negative pressure (typically -20 cmH2O when used)

RECOMMENDED SYSTEM
Getinge Atrium Express — features negative pressure relief valve, no evaporation of water seal/suction fluid, and is safe and functional if knocked over.

MONITORING
Mark the collection chamber with date, time, and output level using a marker directly on the device at each assessment.

Cough, frothy sputum or falling SpO2 after drainage: [Re-expansion pulmonary edema](#/info/reexpansion-pulmonary-edema)`,citation:[22],images:[{src:"images/chest-tube/three-bottle-system.png",alt:"Three-bottle chest drainage system: collection bottle, water seal bottle (2 cm underwater tube) and suction control bottle (20 cm) with flow from the patient to wall suction",caption:"3-bottle drainage system: collection → water seal (2 cm) → suction control (20 cm)."}],next:"ctube-suction",summary:"Drainage System Management — review key clinical information before proceeding"},{id:"ctube-suction",type:"info",module:4,title:"Suction vs Water Seal",body:`SUCTION IS NOT ROUTINELY NECESSARY

• You do not need suction for initial management, CT transport, or patient transfer
• Suction should be reserved for: failure of lung re-expansion on water seal, persistent large air leak, or specific clinical situations
• When used: low-pressure suction, typically -20 cmH2O

BY INDICATION
• Primary spontaneous PTX: water seal or Heimlich valve first. Suction only if lung fails to re-expand [1, 20]
• Traumatic PTX: low-pressure suction may reduce hospital stay and tube duration. Especially important if patient is on positive pressure ventilation [21]
• Secondary spontaneous PTX: evidence limited, clinical judgment

SWITCHING OUT SYSTEMS
Should be able to swap to a new Pleur-Evac at the level of the drainage system connection without losing the tube.

Why not to apply suction at first drainage: [Re-expansion pulmonary edema](#/info/reexpansion-pulmonary-edema)`,citation:[1,20,21,22],next:"ctube-air-leak",summary:"Suction vs Water Seal — review key clinical information before proceeding"},{id:"ctube-air-leak",type:"info",module:4,title:"Air Leak Assessment & Troubleshooting",body:`AIR LEAK QUANTIFICATION
The water seal chamber has graded markings to quantify the size of an air leak.

CHECK FOR TIDALING
Turn off suction and observe if the water column (or ball indicator) moves up and down with respiration. Tidaling = patent tube with communication to the pleural space. Absent tidaling = tube may be blocked, kinked, or lung fully expanded.

TESTING FOR AIR LEAK
1. Clamp the suction tubing (disconnect from vacuum)
2. Ask the patient to cough (raises intrathoracic pressure and forces air out through any leak)
3. Release and observe the water seal chamber
4. Bubbles = active air leak

TROUBLESHOOTING
• If air leak is at the system rather than the lung: clamp or kink tube at the chest wall — if bubbling stops, the leak is in the external system; if it continues, the leak is pulmonary
• Check all connections for loose fittings

DO NOT STRIP THE CHEST TUBE
Stripping (milking) generates excessive negative pressure (-300 to -400 cmH2O) and can cause lung injury. There is no evidence it improves drainage.

DO NOT CLAMP the chest tube without explicit instruction from the primary team. Clamping a tube with an ongoing air leak risks tension pneumothorax.`,citation:[16,22],next:"ctube-antibiotics",summary:"Air Leak Assessment & Troubleshooting — review key clinical information before proceeding"},{id:"ctube-antibiotics",type:"info",module:4,title:"Antibiotics & Ongoing Care",body:`PROPHYLACTIC ANTIBIOTICS
Probably beneficial for trauma thoracostomies. The EAST 2022 practice management guideline conditionally recommends antibiotic prophylaxis for tube thoracostomy placed for trauma [17].

Not routinely indicated for non-traumatic chest tubes.

ONGOING MANAGEMENT
• Record output (volume, color, character) each nursing shift
• Monitor for signs of infection at insertion site
• Chest tube site care: keep dressing clean and dry, change if soiled
• Daily reassessment: air leak, tidaling, output trend, CXR as indicated`,citation:[17,22],treatment:{firstLine:{drug:"Cefazolin",dose:"2 g IV (3 g if >120 kg)",route:"IV",frequency:"Once pre-procedure, then q8h",duration:"24 hours (single dose may be sufficient)",notes:"For trauma thoracostomies only. EAST 2022 guideline conditionally recommends prophylaxis. Not routinely indicated for non-traumatic chest tubes."},pcnAllergy:{drug:"Clindamycin",dose:"900 mg IV",route:"IV",frequency:"Once pre-procedure, then q8h",duration:"24 hours",notes:"Use for PCN/cephalosporin allergy. Alternative: vancomycin 15 mg/kg IV."},monitoring:"Monitor for signs of surgical site infection: erythema, purulent drainage, fever. Daily reassessment of tube site."},next:"ctube-removal-criteria",summary:"Antibiotics & Ongoing Care — review key clinical information before proceeding"},{id:"ctube-removal-criteria",type:"info",module:4,title:"Removal Criteria",body:`CRITERIA FOR CHEST TUBE REMOVAL — all must be met:
1. Lung fully re-expanded on CXR
2. No air leak (no bubbling in water seal)
3. Fluid output <100 mL/day
4. Patient clinically stable

WATER SEAL TRIAL
• Place tube to water seal (disconnect suction) for a trial period
• A normal CXR obtained 3 hours after placing on water seal effectively excludes development of a clinically significant pneumothorax [16]
• If lung remains expanded and no air leak recurs: proceed to removal

TIMING
No significant difference in recurrence of pneumothorax based on respiratory cycle timing of removal (end-expiration vs end-inspiration) [15]. One small study showed no difference.`,citation:[15,16],next:"ctube-removal",summary:"Removal Criteria — review key clinical information before proceeding"},{id:"ctube-removal",type:"info",module:4,title:"Removal Technique",body:`REMOVAL PROCEDURE
1. Pre-medicate with analgesia
2. Remove dressing and cut securing suture (leave stay suture intact)
3. Have petroleum gauze ready at bedside
4. Instruct patient: take a deep breath and bear down (Valsalva) — creates positive intrathoracic pressure, preventing air entry
5. Pull tube out in one smooth, swift motion
6. IMMEDIATELY apply petroleum gauze + occlusive dressing
7. Close the stay suture
8. Obtain CXR 1-2 hours post-removal`,citation:[15,22],treatment:{firstLine:{drug:"Morphine",dose:"0.1 mg/kg IV (typical adult: 4-8 mg)",route:"IV",frequency:"Once, 10-15 min prior to removal",duration:"Single dose",notes:"Administer 10-15 minutes before tube removal for adequate analgesia."},alternative:{drug:"Fentanyl",dose:"1-2 mcg/kg IV (typical adult: 50-100 mcg)",route:"IV",frequency:"Once, 5-10 min prior to removal",duration:"Single dose",notes:"Faster onset than morphine. May repeat half dose if needed."},monitoring:"Monitor respiratory status and sedation level. Have naloxone available."},next:"ctube-disposition",summary:"Removal Technique — review key clinical information before proceeding"},{id:"ctube-disposition",type:"result",module:4,title:"Disposition & Follow-Up",body:`AFTER SUCCESSFUL TUBE REMOVAL
• Confirm lung remains expanded on post-removal CXR
• If recurrent pneumothorax on post-removal film: small and asymptomatic may observe; large or symptomatic requires new tube

DISCHARGE PLANNING
• Wound care: keep dressing clean and dry, remove in 48 hours
• Activity: avoid heavy lifting or straining for 1-2 weeks
• No air travel until confirmed resolution (minimum 2 weeks post)
• No scuba diving until pulmonology clearance
• Smoking cessation counseling

RECURRENCE
• PSP: ~30% at 1 year, ~50% lifetime
• SSP: ~40-50% recurrence
• After 2nd ipsilateral episode: strongly recommend pleurodesis (VATS with mechanical pleurodesis or stapled bullectomy)

FOLLOW-UP
• Outpatient CXR in 2-4 weeks
• Pulmonology referral for: SSP, recurrent PSP, pleurodesis discussion

[Discharge Instructions](#/info/chest-tube-discharge) — shareable patient handout`,recommendation:"Discharge with follow-up CXR in 2-4 weeks. Smoking cessation and activity restrictions. Pulmonology referral if recurrent or SSP. Review [Discharge Instructions](#/info/chest-tube-discharge) with patient.",confidence:"definitive",citation:[1,22],summary:"Disposition & Follow-Up — determine disposition and follow-up plan based on clinical findings"}],c=a.length,d=["Indications","Preparation","Insertion","Management"],e=[{num:1,text:"Brown SGA, Ball EL, Perrin K, et al. Conservative Versus Interventional Treatment for Spontaneous Pneumothorax. N Engl J Med. 2020;382(5):405-415. PMID: 31995686."},{num:2,text:"Inaba K, Lustenberger T, Recinos G, et al. Does Size Matter? A Prospective Analysis of 28-32 Versus 36-40 French Chest Tube Size in Trauma. J Trauma Acute Care Surg. 2012;72(2):422-427. doi:10.1097/TA.0b013e3182452444. PMID 22327984."},{num:3,text:"Skarda DE, Chipman JG, Goss SL, et al. Observation of Traumatic Pneumothorax <35 mm on CT Scan. PMID: 35125448."},{num:4,text:"Kirkpatrick AW, Rizoli S, Ouellet JF, et al. OPTICC: Occult Pneumothoraces in Critical Care. Ann Surg. 2013. PMID: 33641940."},{num:5,text:"PCAT Trial. Prospective Comparison of Pigtail Catheter Versus Large-Bore Chest Tube for Traumatic Hemothorax. Injury 2015;46:1743."},{num:6,text:"Scarci M, et al. Chest Tube Management. J Thorac Cardiovasc Surg. 2017;153(6):e129."},{num:7,text:"Rahman NM, Maskell NA, Davies CW, et al. The Relationship Between Chest Tube Size and Clinical Outcome in Pleural Infection. Chest. 2010. doi: 10.1378/chest.09-1044."},{num:8,text:"Davies HE, Davies RJ, Davies CW; BTS Pleural Disease Guideline Group. Management of Pleural Infection in Adults. Thorax. 2010;65(suppl 2):ii41-i53."},{num:9,text:"Bing F, Fitzgerald M, Olaussen A, et al. Identifying a Safe Site for Intercostal Catheter Insertion Using the Mid-Arm Point (MAP). 10.5339/jemtac.2017.3."},{num:10,text:"Baumann MH, Patel PB, Englen T, et al. Chest Tube Insertion and Anticoagulation. Chest. 2021. doi: 10.1016/j.chest.2021.04.036."},{num:11,text:"Inaba K, et al. Chest Tube Resting Location and Outcomes. J Trauma. 2015;78(2):386."},{num:12,text:"Menger R, et al. AIS as the Only Significant Factor in Chest Tube Complications. Injury. 2012;43(1):46."},{num:13,text:"Benns MV, et al. Thoracostomy Tube Function Not Trajectory Dictates Reintervention. PMID: 27884332."},{num:14,text:"Eren S, et al. Autotransfusion of Hemothorax Blood in Trauma. Am J Surg. 2011;202(6):817-822."},{num:15,text:"Martino K, Merritt S, Boyakye K, et al. Prospective Randomized Trial of Thoracostomy Removal at End-Expiration vs Inspiration. J Am Coll Surg. 2001. (J Trauma. 2001;50:674-677.)"},{num:16,text:"Pacanowski JP, et al. Chest Tube Water Seal CXR 3-Hour Rule. J Trauma. 2005;59(1):92-95."},{num:17,text:"Freeman JJ, Asfaw SH, Vatsaas CJ, et al. Antibiotic Prophylaxis for Tube Thoracostomy Placement in Trauma: EAST Practice Management Guideline. Trauma Surg Acute Care Open. 2022;7."},{num:18,text:"Laan DV, et al. Chest Tube Angle of Insertion Associated with Complications. J Trauma. 2016;81(2):366."},{num:19,text:"Ernst A, et al. MAC Technique for Chest Tube Kinking. Acad Emerg Med. 2006;13(1):114."},{num:20,text:"Hallifax RJ, McKeown E, Sivakumar P, et al. Ambulatory Management of Primary Spontaneous Pneumothorax. Lancet. 2020;396(10243):39-49."},{num:21,text:"Coccolini F, Cremonini C, Moore EE, et al. Thoracic Trauma WSES-AAST Guidelines. World J Emerg Surg. 2025;20(1):78."},{num:22,text:"Anderson D, Chen SA, Godoy LA, Brown LM, Cooke DT. Comprehensive Review of Chest Tube Management. JAMA Surg. 2022;157(3):269-274."},{num:23,text:"NICE NG39. Major trauma: assessment and initial management. Recommendations 1.3.4–1.3.6 and 1.4.1–1.4.2. https://www.nice.org.uk/guidance/ng39/chapter/recommendations ; Merck Manual Professional. Tension Pneumothorax. Updated October 2026. https://www.merckmanuals.com/professional/injuries-poisoning/thoracic-trauma/tension-pneumothorax"},{num:24,text:"Ahmad SJS, Degiannis JR, Head M, et al. Meta-analysis of the optimal needle length and decompression site for tension pneumothorax and consensus recommendations on current ATLS and ETC guidelines. World J Emerg Surg. 2025;20(1):39. doi:10.1186/s13017-025-00613-7. PMID 40383767"}],f=["Chest tubes are becoming increasingly unnecessary — evidence supports conservative management for small traumatic PTX (<35 mm on CT), primary spontaneous PTX (Brown NEJM 2020), and select occult PTX on ventilator (OPTICC trial).","Small-bore pigtail catheters (10-14 Fr) have equivalent outcomes to large-bore for simple pneumothorax with less pain and fewer complications.","Small-bore tubes have similar clinical outcomes to large-bore for empyema/pleural infection (Rahman et al).","Triangle of safety: pectoralis major anteriorly, latissimus dorsi posteriorly, 5th ICS inferiorly, axilla superiorly. MAP technique provides an alternative landmark.","The neurovascular bundle runs variably within the interspace — always insert over the superior rib edge but recognize the anatomy is not fixed.","Chest tube insertion is probably safe in anticoagulated patients (Chest 2021).","Tube resting location does NOT matter — function, not trajectory, dictates reintervention. AIS is the only significant independent factor for complications.","Do NOT use trocars — unacceptable rate of visceral injury. All tubes should be placed by blunt dissection.","Increased angle of insertion (perpendicular) is associated with more complications — aim for tangential trajectory.","MAC spin test: rotate tube 180° clockwise and release. If it spins back, it is kinked.","Suction is NOT routinely needed. Water seal is sufficient for most cases. Reserve suction for failure to re-expand or persistent air leak.","Do NOT strip chest tubes — generates dangerous negative pressure with no evidence of benefit.","Do NOT clamp without primary team instruction — risk of tension pneumothorax with ongoing air leak.","Autotransfusion of hemothorax blood is safe in trauma — blood lacks clotting factors but is otherwise usable.","Antibiotics are probably beneficial for trauma thoracostomies (EAST 2022 guideline).","Removal criteria: lung expanded, no air leak, output <100 mL/day, 3-hour CXR after water seal trial excludes significant recurrence."];export{c as CHEST_TUBE_NODE_COUNT,a as CHEST_TUBE_NODES,d as CHEST_TUBE_MODULE_LABELS,b as CHEST_TUBE_CRITICAL_ACTIONS,f as CHEST_TUBE_CLINICAL_NOTES,e as CHEST_TUBE_CITATIONS};
