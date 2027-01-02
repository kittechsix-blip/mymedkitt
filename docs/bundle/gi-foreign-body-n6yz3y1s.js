import"./shared-5v15kf1h.js";var a=[{id:"gifb-start",type:"question",module:1,title:"GI Foreign Body — Object Identification",body:`**Object type determines urgency and management.**

**High-risk objects (emergent/urgent):**
• **Button batteries** — esophageal = emergent (<2h)
• **Magnets** — multiple = urgent (can cause fistula)
• **Sharp objects** — pins, bones, glass
• **Superabsorbent polymers** — water beads

**Lower-risk objects:**
• Coins, small blunt objects
• Small objects <2cm width, <5cm length

**History:**
• Time of ingestion
• Object description (size, shape, material)
• Symptoms: dysphagia, drooling, pain, respiratory distress`,citation:[1,2],calculatorLinks:[{id:"gifb-object-risk",label:"Object Risk Classification"}],options:[{label:"Button Battery",description:"Disc/coin battery — EMERGENT if esophageal",next:"gifb-button-battery",urgency:"critical"},{label:"Sharp Object",description:"Pin, needle, bone, glass, razor",next:"gifb-sharp",urgency:"urgent"},{label:"Multiple Magnets",description:"≥2 magnets or magnet + metal — risk of fistula",next:"gifb-magnets",urgency:"urgent"},{label:"Blunt Object / Food Bolus",description:"Coin, toy, meat impaction",next:"gifb-blunt"}],summary:"Object type determines urgency: button battery (emergent), sharp/magnets (urgent), blunt (often conservative)",safetyLevel:"warning"},{id:"gifb-location",type:"question",module:2,title:"Location Assessment",body:`**Imaging to determine location:**

**X-ray (AP + lateral):**
• First-line for radiopaque objects
• Include neck through pelvis
• Lateral view distinguishes esophageal from tracheal

**Button battery on X-ray:**
• "Double-ring" or "halo" sign on AP view
• Step-off on lateral view

**CT if:**
• Suspected perforation
• Object not visible on X-ray
• Need precise localization

**Where is the object?**`,citation:[1,2],options:[{label:"Esophagus",description:"Lodged in esophagus — highest risk",next:"gifb-esophageal",urgency:"critical"},{label:"Stomach",description:"Passed into stomach",next:"gifb-gastric"},{label:"Small Bowel / Beyond",description:"Distal to stomach",next:"gifb-distal"},{label:"Not Visualized",description:"Radiolucent or already passed",next:"gifb-not-seen"}],summary:"X-ray neck-to-pelvis first; CT if perforation suspected; esophageal location = highest risk"},{id:"gifb-esophageal",type:"info",module:2,title:"Esophageal Foreign Body",body:`**Esophageal impaction is an emergency** — risk of perforation, mediastinitis, aspiration.

**Common impaction sites:**
• Cricopharyngeus (C6) — most common in children
• Aortic arch (T4)
• GE junction (T10-11)

**Symptoms:**
• Dysphagia, drooling, inability to swallow
• Chest/neck pain
• Respiratory distress (if tracheal compression)
• Stridor (concerning for airway compromise)

**Urgency by object:**
• **Button battery:** <2 hours to endoscopy
• **Sharp object:** <6 hours
• **Food bolus:** <6-12 hours (complete obstruction) or <24h (partial)
• **Blunt object:** <24 hours`,citation:[1,2,3],next:"gifb-eso-object",summary:"Esophageal = emergency; button battery <2h, sharp <6h, food <6-24h depending on obstruction",safetyLevel:"critical"},{id:"gifb-eso-object",type:"question",module:2,title:"Esophageal Object Type",body:"What type of object is lodged in the esophagus?",citation:[1,2],options:[{label:"Button Battery",description:"EMERGENT — severe mucosal injury in <2 hours",next:"gifb-button-battery",urgency:"critical"},{label:"Sharp Object",description:"Urgent — high perforation risk",next:"gifb-sharp-eso",urgency:"urgent"},{label:"Food Bolus",description:"Common in adults — assess for complete vs partial obstruction",next:"gifb-food-bolus",urgency:"urgent"},{label:"Blunt Object (Coin, Toy)",description:"Endoscopy within 24 hours",next:"gifb-blunt-eso"}],summary:"Battery = emergent (<2h); sharp = urgent (<6h); food bolus = urgent (<6-24h); blunt = <24h"},{id:"gifb-button-battery",type:"info",module:3,title:"Button Battery — EMERGENT",images:[{src:"images/button-battery/esophageal-battery-double-ring.jpg",alt:"Two X-ray close-ups of a button battery in the esophagus: a bright disc with a second ring just inside its edge from the front, and a stepped edge from the side",caption:"Button battery in the esophagus. Front view: double ring (halo) just inside the edge. Side view: step-off at the edge. A coin looks uniform. Image: Marchiori E et al., Respir Res Clin Pract 2026, CC BY 4.0, cropped, enlarged, labels added.",note:"Thin batteries may show no step-off. No step-off does not rule out a battery.",sourceUrl:"https://pmc.ncbi.nlm.nih.gov/articles/PMC13618726/",licenseUrl:"https://creativecommons.org/licenses/by/4.0/"},{src:"images/button-battery/esophageal-battery-full-film.jpg",alt:"Front and side chest X-rays of a toddler with a round metal disc in the upper esophagus, arrows on its edges",caption:"The full films. An 18-month-old with 3 days of cough and fever. The battery sits in the upper esophagus (arrows). Image: Marchiori E et al., Respir Res Clin Pract 2026, CC BY 4.0, resized.",sourceUrl:"https://pmc.ncbi.nlm.nih.gov/articles/PMC13618726/",licenseUrl:"https://creativecommons.org/licenses/by/4.0/",belowDetails:!0}],body:`**Esophageal button battery is a surgical emergency.**

**Mechanism of injury:**
• Generates electric current → liquefactive necrosis
• Severe mucosal injury in <2 hours
• Perforation risk increases after 2-4 hours
• Can cause fistula to trachea, aorta (fatal)

**IMMEDIATE ACTIONS:**

**1. NPO** — no food or water

**2. Give [honey](#/drug/honey/battery) or [sucralfate](#/drug/sucralfate/battery):**
• Honey 10 mL q10 min (up to 6 doses) — viscous coating delays injury
• Sucralfate 10 mL q10 min (up to 3 doses) if honey unavailable
• **Only if <12h since ingestion AND esophageal**
• Do NOT delay endoscopy for additional doses

**3. EMERGENT ENDOSCOPY** — target <2 hours from ED arrival

**4. If endoscopy delayed:**
• Transfer to center with pediatric GI/surgery
• Continue honey/sucralfate during transport

[Image credits](#/info/battery-xray-credits)`,citation:[1,3,4],treatment:{firstLine:{drug:"Honey",dose:"10 mL",route:"PO",frequency:"Every 10 minutes",duration:"Up to 6 doses while awaiting endoscopy",notes:"Only if <12h since ingestion AND esophageal. Do NOT delay endoscopy. Contraindicated <1 year old (botulism risk)."},alternative:{drug:"Sucralfate",dose:"10 mL (1 g)",route:"PO",frequency:"Every 10 minutes",duration:"Up to 3 doses while awaiting endoscopy",notes:"Alternative if honey unavailable."},monitoring:"Emergent GI/surgery consultation. Time to endoscopy. Signs of perforation."},next:"gifb-battery-gastric",summary:"EMERGENT endoscopy <2h; give honey/sucralfate 10mL q10min while awaiting; severe injury in <2h",safetyLevel:"critical"},{id:"gifb-battery-gastric",type:"question",module:3,title:"Button Battery — Gastric Location",body:`**If button battery has passed to stomach:**

Management depends on:
• Battery size (≥20mm higher risk)
• Patient age (<5 years higher risk)
• Symptoms present
• Time since ingestion

**≥20mm battery or symptomatic → endoscopic removal**
**<20mm, asymptomatic → may observe with serial X-rays**`,citation:[1,3],options:[{label:"Still in Esophagus",description:"Emergent removal required",next:"gifb-dispo-emergent",urgency:"critical"},{label:"Gastric — High Risk",description:"≥20mm, age <5, symptomatic",next:"gifb-dispo-urgent",urgency:"urgent"},{label:"Gastric — Low Risk",description:"<20mm, asymptomatic, age ≥5",next:"gifb-battery-observe"},{label:"Beyond Stomach",description:"Has passed into small bowel",next:"gifb-distal"}],summary:"Esophageal = emergent; gastric ≥20mm or symptomatic = urgent; gastric <20mm asymptomatic = may observe"},{id:"gifb-battery-observe",type:"info",module:3,title:"Button Battery — Observation",body:`**Low-risk gastric button battery may be observed:**

**Criteria for observation:**
• Battery <20mm diameter
• Patient asymptomatic
• Age ≥5 years
• No prior GI surgery or strictures

**Observation protocol:**
• Repeat X-ray in 48 hours
• If still in stomach at 48h → endoscopic removal
• If passed to small bowel → continue observation
• Daily X-rays until passed

**Return precautions:**
• Abdominal pain, vomiting, bloody stools
• Fever
• Decreased oral intake`,citation:[1,3],next:"gifb-disposition",summary:"Low-risk gastric battery: repeat X-ray 48h; remove if still in stomach; daily X-rays until passed"},{id:"gifb-sharp",type:"question",module:4,title:"Sharp Object",body:`**Sharp objects have 15-35% perforation risk** if allowed to pass spontaneously.

**Examples:**
• Needles, pins, toothpicks
• Fish/chicken bones
• Glass fragments
• Razor blades, dental hardware

**Management depends on location:**
• Esophageal → emergent/urgent endoscopy
• Gastric → endoscopy recommended
• Small bowel → surgical consultation, observation vs surgery`,citation:[1,2],options:[{label:"Esophageal",description:"Emergent endoscopy <6 hours",next:"gifb-sharp-eso",urgency:"urgent"},{label:"Gastric",description:"Urgent endoscopy recommended",next:"gifb-sharp-gastric",urgency:"urgent"},{label:"Small Bowel / Distal",description:"Surgical consultation",next:"gifb-sharp-distal"}],summary:"Sharp objects: 15-35% perforation risk; esophageal <6h, gastric = urgent removal, distal = surgery consult",safetyLevel:"warning"},{id:"gifb-sharp-eso",type:"info",module:4,title:"Esophageal Sharp Object",body:`**Urgent endoscopy within 6 hours.**

**Endoscopic removal considerations:**
• Use overtube or hood to protect mucosa during extraction
• Grasp object so sharp end trails during removal
• May require operative endoscopy or surgery if embedded

**Signs of perforation:**
• Severe chest/neck pain
• Subcutaneous emphysema
• Fever, tachycardia
• Pneumomediastinum on imaging

**If perforation suspected → CT neck/chest/abdomen, surgical consultation**`,citation:[1,2],next:"gifb-dispo-urgent",summary:"Esophageal sharp: endoscopy <6h with overtube; watch for perforation (emphysema, pneumomediastinum)",safetyLevel:"critical"},{id:"gifb-sharp-gastric",type:"info",module:4,title:"Gastric Sharp Object",body:`**Endoscopic removal recommended for gastric sharp objects.**

**Rationale:**
• 15-35% perforation risk if allowed to pass
• Gastric location allows safe endoscopic retrieval
• Once past pylorus, intervention becomes more complex

**Observation may be considered if:**
• Object is small and has passed to small bowel
• Patient asymptomatic
• Daily X-rays show progression
• Surgical backup available

**Urgent endoscopy recommended within 24 hours for most gastric sharp objects.**`,citation:[1,2],next:"gifb-dispo-urgent",summary:"Gastric sharp: endoscopy recommended within 24h; 15-35% perforation risk if allowed to pass"},{id:"gifb-sharp-distal",type:"info",module:4,title:"Distal Sharp Object",body:`**Sharp object beyond reach of endoscopy — surgical consultation required.**

**Management options:**
• Conservative observation with daily X-rays if asymptomatic
• 80-90% will pass spontaneously without complication
• Surgical intervention if fails to progress in 3 days or symptoms develop

**Surgical indications:**
• Signs of perforation (fever, peritonitis, free air)
• Failure to progress on serial X-rays (same location >3 days)
• Development of obstruction
• Persistent abdominal pain`,citation:[1,2],next:"gifb-disposition",summary:"Distal sharp: daily X-rays, surgery consult; 80-90% pass spontaneously; operate if no progress in 3 days or symptoms",safetyLevel:"warning"},{id:"gifb-magnets",type:"info",module:4,title:"Multiple Magnets / Magnet + Metal",body:`**Multiple magnets or magnet + metal object = surgical emergency.**

**Mechanism:**
• Magnets attract through bowel walls → pressure necrosis → fistula, perforation, obstruction
• Single magnet without metal is low risk

**Management:**

**If all objects in stomach:**
• Urgent endoscopic removal

**If beyond stomach or different locations:**
• Surgical consultation
• Likely requires operative removal
• High risk of bowel necrosis if left in place

**If single magnet alone:**
• Observation similar to blunt object
• Ensure no other magnets or metal ingested`,citation:[1,2],next:"gifb-dispo-urgent",summary:"Multiple magnets = emergency; can cause fistula/necrosis; urgent endoscopy if gastric, surgery if distal",safetyLevel:"critical"},{id:"gifb-blunt",type:"question",module:5,title:"Blunt Object",body:`**Most blunt objects pass spontaneously.**

**Objects that typically pass:**
• <2 cm width (adult pylorus ~2-2.5 cm)
• <5-6 cm length (duodenal sweep)
• Coins, small toys, marbles

**Objects at risk of retention:**
• >2 cm width or >5 cm length
• Lodged in esophagus
• Prior GI surgery or strictures

**Location determines management:**`,citation:[1,2],options:[{label:"Esophageal",description:"Remove within 24 hours",next:"gifb-blunt-eso"},{label:"Gastric",description:"Observe if small; remove if large or retained",next:"gifb-gastric"},{label:"Distal (Small Bowel/Colon)",description:"Expectant management",next:"gifb-distal"}],summary:"Blunt <2cm width, <5cm length usually pass; esophageal remove <24h; gastric observe vs remove"},{id:"gifb-blunt-eso",type:"info",module:5,title:"Esophageal Blunt Object",body:`**Blunt esophageal foreign body — removal within 24 hours.**

**Coins:**
• Most common pediatric esophageal FB
• Usually lodge at cricopharyngeus
• Endoscopic or Foley catheter removal options

**Foley technique (for coins):**
• Fluoroscopy guidance
• Airway protection equipment ready
• Only for objects <24h, coin-like, cooperative patient

**Endoscopy preferred if:**
• Object irregular shape
• Ingestion >24 hours
• Prior esophageal pathology
• Failed Foley attempt`,citation:[1,2],next:"gifb-disposition",summary:"Esophageal blunt: endoscopy within 24h; Foley technique option for coins <24h in cooperative patient"},{id:"gifb-food-bolus",type:"info",module:5,title:"Esophageal Food Bolus",body:`**Food bolus impaction — common in adults with underlying pathology.**

**Assess for complete vs partial obstruction:**
• **Complete:** Cannot swallow secretions, drooling → endoscopy <6h
• **Partial:** Can swallow liquids → endoscopy <24h

**Pharmacologic options (limited efficacy):**
• [Glucagon](#/drug/glucagon/food-bolus) 1 mg IV — relaxes LES; may help distal impactions
• Effervescent agents — not recommended (aspiration risk)
• Meat tenderizer — contraindicated (mucosal injury)

**Underlying pathology:**
• Eosinophilic esophagitis (most common in young adults)
• Peptic stricture
• Schatzki ring
• Esophageal cancer
• → Biopsies during endoscopy`,citation:[1,2],treatment:{firstLine:{drug:"Glucagon",dose:"1 mg",route:"IV",frequency:"May repeat once in 20 min",duration:"Single or two doses",notes:"Limited efficacy; may help distal impactions. Causes nausea/vomiting. Do NOT delay endoscopy."},monitoring:"Monitor for aspiration. Endoscopy <6h if complete obstruction, <24h if partial."},next:"gifb-dispo-urgent",summary:"Complete obstruction (drooling) = <6h endoscopy; partial = <24h; glucagon has limited efficacy",safetyLevel:"warning"},{id:"gifb-gastric",type:"info",module:5,title:"Gastric Foreign Body",body:`**Gastric objects — management by type and size:**

**Remove endoscopically if:**
• Sharp objects (any size)
• Button batteries ≥20mm or symptomatic
• Multiple magnets
• Objects >2 cm width or >5 cm length
• Fails to pass in 3-4 weeks

**May observe if:**
• Blunt object <2 cm width and <5 cm length
• Single small magnet (no metal co-ingestion)
• Asymptomatic patient

**Observation protocol:**
• Weekly X-rays
• If in stomach >3-4 weeks → endoscopic removal
• Return if symptoms develop`,citation:[1,2],next:"gifb-disposition",summary:"Remove gastric objects if sharp, large (>2cm wide, >5cm long), battery, magnets; small blunt may observe"},{id:"gifb-distal",type:"info",module:5,title:"Distal Foreign Body",body:`**Object beyond stomach — expectant management for most.**

**95% of objects that reach small bowel will pass spontaneously.**

**Observation protocol:**
• Regular diet (high fiber may help)
• Strain stools to confirm passage
• Weekly X-rays for concerning objects (sharp, large)
• Most pass within 1 week

**Return/surgical intervention if:**
• Object fails to progress >3 days (same location)
• Abdominal pain, vomiting, distension (obstruction)
• Fever, peritoneal signs (perforation)
• Bloody stools`,citation:[1,2],next:"gifb-disposition",summary:"95% of objects past stomach pass spontaneously; strain stools; surgery if no progress >3 days or symptoms"},{id:"gifb-not-seen",type:"info",module:5,title:"Object Not Visualized",body:`**If object not visible on X-ray:**

**Possibilities:**
• Radiolucent object (plastic, wood, glass)
• Already passed
• Not actually ingested (false history)

**Management:**
• CT if high concern and radiolucent object suspected
• Metal detector (for metallic objects)
• Observation if low-risk history and asymptomatic
• Endoscopy if symptomatic with negative imaging

**High-risk radiolucent objects:**
• Fish bones (may need CT neck/chest)
• Wooden toothpicks
• Plastic toy parts`,citation:[1,2],next:"gifb-disposition",summary:"Not seen: consider CT if radiolucent object suspected (fish bone, plastic); may have passed already"},{id:"gifb-disposition",type:"question",module:6,title:"Disposition",body:"Final disposition based on object type and intervention status.",citation:[1],options:[{label:"Emergent Endoscopy/Surgery",description:"Esophageal battery, perforation, airway compromise",next:"gifb-dispo-emergent",urgency:"critical"},{label:"Urgent Intervention (<24h)",description:"Esophageal FB, gastric sharp/battery, magnets",next:"gifb-dispo-urgent",urgency:"urgent"},{label:"Observation/Discharge",description:"Low-risk object, passed to distal GI, asymptomatic",next:"gifb-dispo-discharge"}],summary:"Emergent if battery/perforation; urgent if esophageal/sharp; discharge if low-risk distal object"},{id:"gifb-dispo-emergent",type:"result",module:6,title:"Emergent Intervention",body:`**Emergent endoscopy/surgery required:**

**Indications:**
• Esophageal button battery
• Airway compromise
• Signs of perforation
• Complete esophageal obstruction with aspiration risk

**Actions:**
• NPO
• IV access
• GI and/or surgical consultation STAT
• Transfer if endoscopy not available
• For battery: honey/sucralfate while awaiting

**Target time to intervention:**
• Esophageal battery: <2 hours
• Sharp esophageal object: <6 hours
• Complete obstruction: <6 hours`,recommendation:"Emergent GI/surgical consultation. NPO. Endoscopy within 2-6 hours depending on object. Transfer if capability unavailable.",citation:[1,3]},{id:"gifb-dispo-urgent",type:"result",module:6,title:"Urgent Intervention",body:`**Urgent endoscopy within 24 hours:**

**Indications:**
• Esophageal blunt object
• Esophageal food bolus (partial obstruction)
• Gastric sharp object
• Gastric button battery (high-risk features)
• Multiple magnets in stomach

**Admission criteria:**
• Await endoscopy
• Unable to tolerate PO
• Anticoagulation requiring reversal
• High-risk comorbidities

**May observe overnight and scope in AM if:**
• Stable, low-risk object
• Asymptomatic
• Endoscopy not immediately available`,recommendation:"GI consultation. Admit for endoscopy within 24 hours. NPO. IV fluids.",citation:[1,2]},{id:"gifb-dispo-discharge",type:"result",module:6,title:"Discharge with Observation",body:`**Safe for outpatient observation:**

**Criteria:**
• Object has passed to small bowel/colon
• Blunt, small (<2cm wide, <5cm long)
• Asymptomatic
• No high-risk features

**Discharge instructions:**
• Strain all stools until object recovered
• Normal diet (high fiber may help)
• Return immediately for: abdominal pain, vomiting, bloody stools, fever

**Follow-up:**
• If not passed in 1 week → X-ray
• If sharp object → weekly X-rays until passed
• PCP or GI follow-up as needed`,recommendation:"Discharge with stool straining instructions. Return precautions for obstruction/perforation signs. X-ray if not passed in 1 week.",citation:[1,2]}],b=["Object Identification","Location Assessment","Emergent Intervention","Urgent Intervention","Conservative Management","Disposition"],c=[{text:"Esophageal button battery = emergent endoscopy <2 hours",nodeId:"gifb-button-battery"},{text:"Give honey 10 mL q10min (up to 6 doses) for esophageal battery while awaiting endoscopy",nodeId:"gifb-button-battery"},{text:"Sharp objects have 15-35% perforation risk — remove from esophagus <6h, stomach <24h",nodeId:"gifb-sharp"},{text:"Multiple magnets = surgical emergency (fistula/necrosis risk)",nodeId:"gifb-magnets"},{text:"Complete esophageal food impaction (cannot swallow secretions) = endoscopy <6 hours",nodeId:"gifb-food-bolus"}],d=[{num:1,text:"Kramer RE, Lerner DG, Lin T, et al. Management of Ingested Foreign Bodies in Children: A Clinical Report of the NASPGHAN Endoscopy Committee. J Pediatr Gastroenterol Nutr. 2015;60(4):562-574."},{num:2,text:"ASGE Standards of Practice Committee. Management of Ingested Foreign Bodies and Food Impactions. Gastrointest Endosc. 2011;73(6):1085-1091."},{num:3,text:"Anfang RR, Jatana KR, Engelen P, et al. pH-Neutralizing Esophageal Irrigations as a Novel Mitigation Strategy for Button Battery Injury. Laryngoscope. 2019;129(1):49-57."},{num:4,text:"National Capital Poison Center. Button Battery Ingestion Guidelines. 2023."}];export{a as GI_FOREIGN_BODY_NODES,b as GI_FOREIGN_BODY_MODULE_LABELS,c as GI_FOREIGN_BODY_CRITICAL_ACTIONS,d as GI_FOREIGN_BODY_CITATIONS};
