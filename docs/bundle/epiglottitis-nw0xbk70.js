import"./shared-5v15kf1h.js";var t=[{text:"A normal-looking oropharynx does not exclude epiglottitis",nodeId:"epg-start"},{text:"Keep the patient sitting up and call ENT and anesthesia early",nodeId:"epg-unstable"},{text:"Child: no tongue blade, no forced throat exam, no separation from the parent",nodeId:"epg-child"},{text:"Secure the airway first, then give ceftriaxone plus MRSA coverage",nodeId:"epg-antibiotics"}],e=[{id:"epg-start",type:"info",module:1,title:"Epiglottitis: Protect the Airway",body:`[Epiglottitis Steps Summary](#/info/epiglottitis-steps)

**When to think of it** [1][3]

• Severe sore throat or painful swallowing out of proportion to the throat exam
• Muffled voice, drooling, sitting forward to breathe
• Tenderness over the hyoid or larynx
• Stridor is a late sign

**A normal oropharynx does not exclude it.** The swelling is below what a tongue blade shows. [1]

Adults often present with painful swallowing over a day or more. Children more often present with fever and respiratory distress. [3]`,citation:[1,3],next:"epg-airway",summary:"Keep them sitting up; a normal throat exam does not exclude epiglottitis",safetyLevel:"critical"},{id:"epg-airway",type:"question",module:1,title:"What does the airway look like now?",body:`Look before you touch. Watch work of breathing, voice, handling of secretions and position. [1]

Progression to complete obstruction can be sudden, even after antibiotics have started. [1]`,citation:[1],options:[{label:"Adult in distress",description:"Stridor, hypoxemia, tiring, cannot handle secretions",next:"epg-unstable",urgency:"critical"},{label:"Child with suspected epiglottitis",description:"Any severity",next:"epg-child",urgency:"critical"},{label:"Stable adult",description:"Speaking, no stridor, breathing comfortably",next:"epg-evaluate"}],summary:"Distress or a child: airway team first. Stable adult: look with a flexible scope",safetyLevel:"critical"},{id:"epg-unstable",type:"info",module:1,title:"Adult Airway in Distress",body:`**Call now**

• Most experienced airway operator, anesthesia and ENT [1]
• Front-of-neck access set up and the neck marked: [Cricothyrotomy](#/tree/cricothyrotomy)

**Until the airway is secured** [1]

• Keep the patient upright; never lay them flat
• Offer oxygen without forcing it
• Avoid sedation and anything that agitates

**Choosing the approach** [2]

• Awake flexible endoscopic intubation had the best success, mostly in less severe cases: [Awake Intubation](#/tree/awake-intubation/node/awake-epiglottitis)
• Intubation failed in about 1 in 25 adults with epiglottitis
• In the most severe cases be ready to go straight to a surgical airway [1]

An induction or paralytic can remove the airway tone that is keeping it open. [1]`,citation:[1,2],next:"epg-antibiotics",summary:"Upright, awake technique when possible, surgical airway ready before the first attempt",safetyLevel:"critical"},{id:"epg-child",type:"info",module:1,title:"Child: Do Not Disturb",body:`**Keep the child calm, sitting up, with the parent** [1]

• No tongue blade and no forced throat exam
• No lying flat
• Hold the IV, blood work and imaging until the airway is secured
• Blow-by oxygen
• Never leave the child unattended or send them for a neck film

**Airway** [1]

• Anesthesia and ENT now; controlled intubation, ideally in the operating room
• If the child cannot be intubated: surgical airway

After the airway is secured: blood cultures, epiglottic culture, antibiotics and PICU. [1]

Barky cough without drooling points toward [Croup](#/tree/croup). Sudden choking points toward [Foreign Body](#/tree/peds-foreign-body).`,citation:[1],next:"epg-antibiotics",summary:"Calm child on the parent, no throat exam, airway secured in the operating room",safetyLevel:"critical"},{id:"epg-evaluate",type:"question",module:2,title:"Stable adult: what does the flexible scope show?",body:`Flexible nasopharyngoscopy by ENT, with anesthesia available, is the preferred way to make the diagnosis. Seeing the supraglottis is the key step. [1][3]

Keep monitoring and keep the patient sitting up.`,citation:[1,3],options:[{label:"Swollen epiglottis or supraglottis",description:"Diagnosis confirmed",next:"epg-antibiotics",urgency:"critical"},{label:"Scope not available yet",description:"Stable enough for imaging with a physician watching",next:"epg-imaging"},{label:"Supraglottis normal",description:"Look for another cause",next:"epg-other"}],summary:"Flexible scope by ENT is the test; do not send an unwatched patient to imaging"},{id:"epg-imaging",type:"question",module:2,title:"What does neck imaging show?",body:`**Lateral neck film** [1][3]

• Thumb sign: thickened, rounded epiglottis
• In adults an epiglottic width over 7 mm supports the diagnosis
• A normal film does not exclude it; up to about 1 in 3 films miss it

**CT neck** [1]

• For a stable patient when abscess or another deep neck infection is possible
• Lying flat may not be tolerated`,citation:[1,3],options:[{label:"Supports epiglottitis",next:"epg-antibiotics",urgency:"critical"},{label:"Normal film, suspicion remains",description:"Get the flexible scope",next:"epg-evaluate",urgency:"urgent"},{label:"Another cause found",next:"epg-other"}],summary:"A normal neck film does not exclude it; get the scope if the story fits"},{id:"epg-other",type:"result",module:2,title:"Another Cause",body:`**Match the finding**

• Uvular deviation, trismus: [Peritonsillar Abscess](#/tree/peritonsillar-abscess)
• Neck stiffness, submandibular or floor-of-mouth swelling: [Deep Neck Infection](#/tree/deep-neck-infection)
• Lip or tongue swelling without fever: [Angioedema](#/tree/angioedema)
• Barky cough in a young child: [Croup](#/tree/croup)
• Ingested caustic: [Caustic Ingestion](#/tree/caustic-ingestion)
• Pharyngitis: [Adult Pharyngitis](#/tree/adult-pharyngitis)
• Still unsorted: [Sore Throat Hub](#/tree/sore-throat-hub)`,recommendation:"Treat the cause found. If painful swallowing stays out of proportion to the exam, repeat the airway evaluation before discharge.",citation:[1],confidence:"recommended"},{id:"epg-antibiotics",type:"question",module:3,title:"Which antibiotic dosing?",body:`Give antibiotics as soon as the airway is safe. In a stable adult, start them now. [1][3]

Draw blood cultures first when this will not upset the airway. Never draw them from a distressed child before the airway is secured. [1]`,citation:[1,3],options:[{label:"Adult",next:"epg-adult"},{label:"Child",next:"epg-peds"}],summary:"Airway first, then ceftriaxone plus MRSA coverage"},{id:"epg-adult",type:"result",module:4,title:"Adult: Antibiotics and ICU",body:`**Adjuncts** [1][3]

• Corticosteroids are commonly given but unproven
• Nebulized epinephrine is unproven and can agitate
• Neither replaces an airway plan

**If not intubated** [1]

• ICU with a tracheostomy tray at the bedside
• ENT and anesthesia aware of the patient
• Watch for epiglottic abscess, which may need drainage

Links: [Ceftriaxone](#/drug/ceftriaxone/community sepsis), [Vancomycin](#/drug/vancomycin/sepsis MRSA coverage)`,recommendation:"Admit to the ICU for airway observation on ceftriaxone plus vancomycin.",treatment:{firstLine:{drug:"Ceftriaxone + Vancomycin",dose:"Ceftriaxone 2 g; vancomycin 15-20 mg/kg (actual body weight)",route:"IV",frequency:"Ceftriaxone every 24 hours; vancomycin every 8-12 hours",duration:"About 7 days",notes:"Adjust vancomycin for kidney function with pharmacy. Narrow to culture results."},monitoring:"Continuous pulse oximetry and bedside reassessment of voice, secretions and work of breathing."},citation:[1,3,4,5],confidence:"recommended",safetyLevel:"critical"},{id:"epg-peds",type:"result",module:4,title:"Child: Antibiotics and PICU",body:`**After the airway is secured** [1]

• Third-generation cephalosporin plus MRSA coverage (vancomycin), adjusted to local resistance patterns
• Vancomycin: weight-based with pharmacy
• Narrow to culture results
• PICU

**Contacts** [1]

• If H. influenzae type b grows, involve public health
• Rifampin for household contacts when CDC criteria are met (a household member under 4 years who is not fully vaccinated, or an immunocompromised member under 18), as public health directs: 20 mg/kg once daily for 4 days, maximum 600 mg per day; under 1 month of age, 10 mg/kg once daily for 4 days`,recommendation:"Admit to the PICU on IV ceftriaxone once the airway is secured.",treatment:{firstLine:{drug:"Ceftriaxone",dose:"50-75 mg/kg/day, maximum 2 g per day",route:"IV",frequency:"Divided every 12 hours",duration:"About 7 days",notes:"Give with vancomycin (weight-based, with pharmacy) for MRSA coverage; adjust to local resistance patterns."},monitoring:"PICU monitoring. Extubation when a leak is heard around the deflated cuff."},citation:[1,4],confidence:"recommended",safetyLevel:"critical"}],i=e.length,n=["Airway","Confirm","Antibiotics","Admission"],o=[{num:1,text:"Sutton AE, Waseem M. Epiglottitis. StatPearls [Internet]. Treasure Island (FL): StatPearls Publishing. https://www.ncbi.nlm.nih.gov/books/NBK430960/"},{num:2,text:"Booth AWG, Pungsornruk K, Llewellyn S, Sturgess D, Vidhani K. Airway management of adult epiglottitis: a systematic review and meta-analysis. BJA Open. 2024;9:100250. https://pmc.ncbi.nlm.nih.gov/articles/PMC10789606/"},{num:3,text:"Bridwell RE, Koyfman A, Long B. High risk and low prevalence diseases: Adult epiglottitis. Am J Emerg Med. 2022;57:14-20. https://pubmed.ncbi.nlm.nih.gov/35489220/"},{num:4,text:"Ceftriaxone for injection, prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=86ec0a92-a552-4a6d-9125-a54f95e43392"},{num:5,text:"Rybak MJ, Le J, Lodise TP, et al. Therapeutic monitoring of vancomycin for serious MRSA infections: a revised consensus guideline (ASHP/IDSA/PIDS/SIDP). Am J Health Syst Pharm. 2020;77(11):835-864. https://pubmed.ncbi.nlm.nih.gov/32191793/"}];export{i as EPIGLOTTITIS_NODE_COUNT,e as EPIGLOTTITIS_NODES,n as EPIGLOTTITIS_MODULE_LABELS,t as EPIGLOTTITIS_CRITICAL_ACTIONS,o as EPIGLOTTITIS_CITATIONS};
