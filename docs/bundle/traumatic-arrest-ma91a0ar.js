import"./shared-qab3xfew.js";var e=[{id:"ta-start",type:"info",module:1,title:"Traumatic Arrest",body:`Traumatic arrest is managed by rapidly correcting reversible trauma physiology rather than defaulting to a medical arrest algorithm.

Immediate priorities:
- Announce traumatic arrest and assign task leads
- Treat HOTT causes: hypovolemia, oxygenation, tension pneumothorax, tamponade
- Activate trauma surgery, MTP, airway, ultrasound, and OR/IR pathways
- Decide early whether resuscitative thoracotomy is indicated

[Traumatic Arrest Steps](#/info/ta-steps)
[Thoracotomy Procedure](#/tree/thoracotomy-procedure)

Related: [ATLS: who gets a thoracotomy](#/tree/atls/node/atls-thoracotomy).`,citation:[1,2],images:[{src:"images/thoracotomy/chest-heart-cross-section.svg",alt:"Cross-sectional diagram of the thorax and heart",caption:"Thoracic anatomy reference for tamponade, lung injury, and thoracotomy planning. (Patrick J. Lynch, CC BY 2.5, Wikimedia Commons)"}],next:"ta-recognize",summary:"Treat traumatic arrest by correcting reversible trauma physiology immediately.",safetyLevel:"critical"},{id:"ta-recognize",type:"question",module:1,title:"Confirm Scenario",body:"Which scenario best describes the patient right now?",citation:[1,2],options:[{label:"Pulseless traumatic arrest",description:"No central pulse or organized perfusion after trauma",next:"ta-hott",urgency:"critical"},{label:"Peri-arrest traumatic shock",description:"Profound hypotension, impending arrest, or transient pulses",next:"ta-periarrest",urgency:"critical"},{label:"Arrest may be primary medical",description:"Low-energy trauma after collapse, medical prodrome, no major injury pattern",next:"ta-medical-arrest",urgency:"urgent"}],summary:"Separate true traumatic arrest from peri-arrest shock or primary medical arrest."},{id:"ta-periarrest",type:"info",module:1,title:"Peri-Arrest Traumatic Shock",body:`Treat as imminent traumatic arrest.

Do now:
- Activate trauma team, MTP, OR/IR, and massive hemorrhage resources
- Place pelvic binder if pelvic injury possible
- Control external hemorrhage with tourniquet/pressure/hemostatic packing
- Bilateral chest decompression if severe chest trauma or obstructive physiology
- Intubate only if it will not delay hemorrhage control, thoracostomy, or thoracotomy
- Use balanced blood-product resuscitation early

Avoid prolonged diagnostic workup before source control.`,citation:[1,4],next:"ta-hott",summary:"Peri-arrest shock needs the same source-control urgency as pulseless arrest.",safetyLevel:"critical"},{id:"ta-medical-arrest",type:"result",module:1,title:"Consider Primary Medical Arrest",body:`If trauma appears secondary to a medical collapse, use the standard cardiac arrest pathway while still screening for occult traumatic causes.

Minimum trauma screen:
- Bilateral breath sounds and chest exam
- eFAST if available
- Hemorrhage check, pelvis assessment, long-bone deformity
- Temperature and tox/metabolic clues when relevant

If major injury, hemorrhage, tension pneumothorax, or tamponade is identified, return to the traumatic arrest pathway.`,recommendation:"Run medical ACLS when arrest is likely primary medical, but do not miss reversible traumatic causes.",confidence:"recommended",citation:[1],summary:"Use medical ACLS if trauma is secondary, while actively excluding traumatic causes."},{id:"ta-hott",type:"info",module:2,title:"Immediate HOTT Bundle",body:`Assign simultaneous tasks. Do not wait for serial completion.

H - Hypovolemia / hemorrhage
- Direct pressure, tourniquets, pelvic binder, MTP, rapid source control

O - Oxygenation / airway
- High-flow oxygen, airway control as needed, confirm ventilation with waveform ETCO2

T - Tension pneumothorax
- Bilateral finger thoracostomies or chest tubes in traumatic arrest with chest trauma or suspected obstructive physiology

T - Tamponade
- eFAST/subxiphoid cardiac view if it does not delay intervention
- Resuscitative thoracotomy for selected penetrating arrest or selected blunt arrest with signs of life`,citation:[1,2],next:"ta-mechanism",summary:"Correct hemorrhage, oxygenation, tension pneumothorax, and tamponade in parallel.",safetyLevel:"critical"},{id:"ta-mechanism",type:"question",module:2,title:"Mechanism Drives Thoracotomy Threshold",body:"What is the arrest mechanism?",citation:[2,3],options:[{label:"Penetrating thoracic trauma",description:"Chest/cardiac box wound, suspected cardiac or great-vessel injury",next:"ta-penetrating-sol",urgency:"critical"},{label:"Penetrating non-thoracic trauma",description:"Neck, abdomen, pelvis, groin, or extremity exsanguination",next:"ta-penetrating-sol",urgency:"critical"},{label:"Blunt trauma",description:"MVC, fall, crush, pedestrian struck, major blunt mechanism",next:"ta-blunt-sol",urgency:"critical"},{label:"Pregnancy >20 weeks",description:"Maternal traumatic arrest with gravid uterus above umbilicus",next:"ta-pregnancy",urgency:"critical"}],summary:"Penetrating thoracic arrest has the strongest thoracotomy indication."},{id:"ta-pregnancy",type:"info",module:2,title:"Pregnant Traumatic Arrest",body:`Use standard traumatic arrest priorities plus pregnancy-specific actions.

Do now:
- Manual left uterine displacement
- Resuscitate mother first
- Activate OB, trauma, anesthesia, neonatology
- If uterus is at/above umbilicus and no ROSC by 4 minutes, proceed to resuscitative hysterotomy pathway

Continue HOTT treatment simultaneously. Thoracic indications do not disappear because the patient is pregnant.

[Resuscitative Hysterotomy](#/tree/resuscitative-hysterotomy)`,citation:[1],next:"ta-hott",summary:"Maternal resuscitation first; perform resuscitative hysterotomy when indicated.",safetyLevel:"critical"},{id:"ta-penetrating-sol",type:"question",module:3,title:"Penetrating Trauma: Signs of Life / CPR Time",body:`Assess signs of life and downtime immediately.

Signs of life include pupillary response, spontaneous ventilation, palpable pulse/BP, organized cardiac electrical activity, cardiac motion on ultrasound, or extremity movement.`,options:[{label:"Signs of life, or no signs of life with short CPR",description:"Penetrating thorax generally <15 min CPR; neck/extremity generally <5 min CPR",next:"ta-edt-indicated",urgency:"critical"},{label:"No signs of life AND prolonged CPR",description:"No cardiac motion/organized activity after reversible causes addressed",next:"ta-tor",urgency:"urgent"}],citation:[2,3],summary:"Penetrating arrest with signs of life and short CPR favors thoracotomy."},{id:"ta-blunt-sol",type:"question",module:3,title:"Blunt Trauma: Very Selective Thoracotomy",body:"Survival after blunt traumatic arrest is low. Consider thoracotomy only for a highly selected patient with witnessed arrest, signs of life, short CPR interval, and a team capable of immediate definitive care.",options:[{label:"Witnessed arrest + signs of life + short CPR",description:"Especially isolated thoracic injury or tamponade physiology",next:"ta-blunt-consider",urgency:"critical"},{label:"No signs of life or prolonged downtime",description:"Asystole/no cardiac motion after HOTT treatment, devastating injury pattern",next:"ta-tor",urgency:"urgent"}],citation:[2,3],summary:"Blunt arrest thoracotomy is exceptional and requires strict selection."},{id:"ta-edt-indicated",type:"result",module:3,title:"Resuscitative Thoracotomy: Indicated / Strongly Consider",body:`Proceed if local skill, staffing, and surgical backup are available.

Primary goals:
- Relieve tamponade
- Control cardiac or hilar hemorrhage
- Perform open cardiac massage
- Cross-clamp descending thoracic aorta when appropriate
- Bridge to OR for definitive repair

Open the dedicated 2-minute procedure review before or during setup if time allows.

[Thoracotomy Procedure](#/tree/thoracotomy-procedure)`,recommendation:"Proceed with resuscitative thoracotomy for appropriate penetrating traumatic arrest while continuing blood resuscitation and source control.",confidence:"recommended",citation:[2,3,5],summary:"Appropriate penetrating arrest should trigger rapid thoracotomy and OR mobilization.",safetyLevel:"critical"},{id:"ta-blunt-consider",type:"result",module:3,title:"Blunt Arrest: Consider Thoracotomy Only If Selected",body:`Thoracotomy after blunt trauma is a narrow decision.

Reasonable to consider when all are present:
- Witnessed arrest or arrest immediately before ED arrival
- Signs of life or cardiac motion
- Short CPR interval, generally <10 minutes
- Potentially correctable thoracic cause
- Trauma surgeon/proceduralist and OR pathway immediately available

Avoid thoracotomy for blunt arrest without signs of life after HOTT interventions.`,recommendation:"Discuss immediately with trauma surgery. Proceed only for selected blunt arrest with signs of life and short CPR interval.",confidence:"consider",citation:[2,3],summary:"Blunt thoracotomy is selective; no signs of life generally argues against it."},{id:"ta-airway",type:"info",module:4,title:"Airway / Oxygenation Priorities",body:`Oxygenation is a reversible cause, but airway procedures should not delay hemorrhage control, bilateral thoracostomy, or thoracotomy.

Practical sequence:
- BVM with high-flow oxygen while other tasks start
- Intubate when it can be done rapidly with minimal interruption
- Confirm with waveform capnography
- Avoid hyperventilation unless herniation is suspected
- Reassess chest rise after decompression and after tube placement

Low ETCO2 may reflect low-flow exsanguination rather than tube malposition; confirm clinically and with waveform.`,citation:[1],next:"ta-bilateral-thoracostomy",summary:"Airway matters, but source control should not wait for a prolonged airway attempt."},{id:"ta-bilateral-thoracostomy",type:"info",module:4,title:"Bilateral Finger Thoracostomies / Chest Tubes",body:`In traumatic arrest with chest trauma, positive pressure ventilation, or suspected obstructive physiology, decompress both chests early.

Approach:
- 4th/5th intercostal space, anterior-to-mid axillary line
- Incise, blunt dissect over superior rib, enter pleura, finger sweep
- Convert to chest tubes after immediate decompression when feasible
- Large hemothorax or massive air leak should trigger operative planning

[Tube Thoracostomy](#/tree/chest-tube)`,citation:[1,6],next:"ta-hemorrhage",summary:"Bilateral decompression rapidly treats occult tension physiology.",safetyLevel:"critical"},{id:"ta-hemorrhage",type:"info",module:4,title:"Hemorrhage Control / MTP",body:`Exsanguination is the most common reversible cause of traumatic arrest.

Do now:
- Direct pressure, tourniquet, wound packing, junctional pressure device when available
- Pelvic binder if pelvic injury is possible
- Activate MTP with balanced RBC/plasma/platelets per local protocol
- Calcium replacement during high-volume transfusion
- TXA if major hemorrhage and within 3 hours of injury per local protocol
- Early OR/IR/REBOA discussion for noncompressible torso hemorrhage

[Massive Transfusion Protocol](#/tree/massive-transfusion)`,citation:[1,4],next:"ta-pelvis-reboa",summary:"Control external bleeding and move rapidly to definitive hemorrhage control.",safetyLevel:"critical"},{id:"ta-pelvis-reboa",type:"info",module:4,title:"Pelvis / Noncompressible Hemorrhage",body:`If pelvic or junctional hemorrhage is possible, treat during arrest rather than after ROSC.

Actions:
- Pelvic binder at greater trochanters
- Pack open pelvic/perineal wounds
- Activate OR/IR early
- Consider REBOA only where trained team, equipment, and definitive hemorrhage control are immediately available
- Avoid crystalloid-heavy resuscitation

[Pelvic Fracture Management](#/tree/pelvic-fracture)`,citation:[1,4],next:"ta-ultrasound",summary:"Binder, blood, and source control are time-critical for pelvic exsanguination."},{id:"ta-ultrasound",type:"info",module:4,title:"POCUS During Traumatic Arrest",body:`Use ultrasound only when it answers an immediate resuscitation question and does not delay procedures.

Useful targets:
- Cardiac motion vs standstill
- Pericardial effusion/tamponade
- Massive intraperitoneal fluid
- Pneumothorax if thoracostomy has not already been performed

Do not let ultrasound replace empiric bilateral decompression or indicated thoracotomy in an arresting trauma patient.`,citation:[1,2],next:"ta-rosc",summary:"Use POCUS for immediate decisions, not as a delay before life-saving interventions."},{id:"ta-rosc",type:"result",module:5,title:"ROSC / Transient Response",body:`ROSC after traumatic arrest is a bridge to definitive source control, not the endpoint.

Immediate post-ROSC priorities:
- Maintain oxygenation and normocapnia
- Continue balanced blood-product resuscitation
- Correct calcium, temperature, acidosis, and coagulopathy
- Repeat eFAST/CXR/pelvic assessment as needed
- Move to OR/IR/CT only when hemodynamically appropriate
- If thoracotomy performed, transport open chest only with surgical team and definitive OR plan`,recommendation:"Treat ROSC as temporary until hemorrhage, tamponade, tension physiology, and contamination are definitively controlled.",confidence:"definitive",citation:[1,4],summary:"ROSC is a bridge to OR/IR/source control."},{id:"ta-tor",type:"result",module:5,title:"Termination / Withholding Considerations",body:`Consider withholding or terminating resuscitation when survival is not physiologically plausible after reversible causes have been addressed.

Factors supporting termination:
- Injuries incompatible with life
- No signs of life and prolonged downtime
- Asystole with no cardiac motion after HOTT interventions
- Blunt traumatic arrest that still has no signs of life after HOTT interventions (mechanism alone is not a reason to stop)
- No response after hemorrhage control, oxygenation, bilateral decompression, and tamponade assessment/intervention

Follow local policy, involve trauma leadership when available, and document mechanism, signs of life, rhythm, ultrasound findings, procedures performed, and response.`,recommendation:"Terminate when reversible traumatic causes have been addressed and ongoing resuscitation is futile by mechanism, downtime, rhythm, and cardiac activity.",confidence:"recommended",citation:[2,3,7],summary:"Document reversible causes treated and objective futility markers."}],t=[{text:"Run HOTT priorities in parallel: hypovolemia, oxygenation, tension pneumothorax, tamponade.",nodeId:"ta-hott"},{text:"Do not delay hemorrhage control, bilateral thoracostomy, or thoracotomy for prolonged ACLS tasks.",nodeId:"ta-hott"},{text:"Penetrating thoracic arrest with signs of life and short CPR should trigger resuscitative thoracotomy consideration.",nodeId:"ta-edt-indicated"},{text:"Blunt arrest without signs of life after HOTT correction is generally not a thoracotomy candidate.",nodeId:"ta-blunt-sol"},{text:"ROSC after traumatic arrest is a bridge to OR/IR/source control, not definitive stabilization.",nodeId:"ta-rosc"}],a=[{num:1,text:"Lott C, Truhlar A, Alfonzo A, et al. European Resuscitation Council Guidelines 2021: Cardiac arrest in special circumstances. Resuscitation. 2021;161:152-219."},{num:2,text:"Seamon MJ, Haut ER, Van Arendonk K, et al. An evidence-based approach to patient selection for emergency department thoracotomy: EAST practice management guideline. J Trauma Acute Care Surg. 2015;79(1):159-173. PMID: 26091330"},{num:3,text:"Burlew CC, Moore EE, Moore FA, et al. Western Trauma Association Critical Decisions in Trauma: Resuscitative thoracotomy. J Trauma Acute Care Surg. 2012;73(6):1359-1363."},{num:4,text:"American College of Surgeons Committee on Trauma. ATLS: Advanced Trauma Life Support Student Course Manual. 10th ed. Chicago, IL: American College of Surgeons; 2018."},{num:5,text:"Aseni P, Rizzetto F, Grande AM, Bini R, Sammartano F, Vezzulli F, Vertemati M. Emergency department resuscitative thoracotomy: Indications, surgical procedure and outcome. A narrative review. Am J Surg. 2021;221(5):1082-1092."},{num:6,text:"Coccolini F, Cremonini C, Moore EE, et al. Thoracic trauma WSES-AAST guidelines. World J Emerg Surg. 2025;20:78."},{num:7,text:"Breyre AM, et al. Prehospital Management of Adults With Traumatic Out-of-Hospital Circulatory Arrest: A Joint Position Statement and Resource Document of NAEMSP, ACS-COT, and ACEP. Prehosp Emerg Care. 2025. PMID: 40068140"}],r=e.length,i=["Recognize","HOTT","Thoracotomy","Source Control","ROSC/TOR"];export{r as TRAUMATIC_ARREST_NODE_COUNT,e as TRAUMATIC_ARREST_NODES,i as TRAUMATIC_ARREST_MODULE_LABELS,t as TRAUMATIC_ARREST_CRITICAL_ACTIONS,a as TRAUMATIC_ARREST_CITATIONS};
