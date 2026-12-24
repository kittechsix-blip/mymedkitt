import"./shared-qab3xfew.js";var b=[{text:"Post-extraction bleeding is managed with direct socket pressure first, then local hemostatic packing/suture before systemic reversal unless bleeding is life-threatening",nodeId:"dec-local-hemostasis"},{text:"Dry socket is severe delayed socket pain with exposed bone/minimal swelling; antibiotics are not routine unless infection signs are present",nodeId:"dec-dry-socket"},{text:"Floor-of-mouth elevation, dysphagia, drooling, voice change, trismus, neck swelling, or toxicity after extraction is deep odontogenic infection until proven otherwise",nodeId:"dec-deep-infection"},{text:"For anticoagulated patients, avoid reflex anticoagulant interruption/reversal for controlled oral bleeding; use local control and involve prescribing service only for major or persistent bleeding",nodeId:"dec-anticoag"},{text:"Suspected oroantral communication needs sinus precautions and urgent dental/OMFS follow-up; do not aggressively probe or irrigate through the socket",nodeId:"dec-oroantral"}],a=[{id:"dec-start",type:"info",module:1,title:"Dental Extraction Complications - Sick Check",body:`**First job: decide if this is bleeding, dry socket, infection, sinus communication, or expected recovery.**

Open quick tools:
- [Steps](#/info/dental-extraction-steps)
- [Dental Box](#/info/dental-extraction-box)
- [TXA / Hemostasis](#/info/dental-extraction-txa)
- [Photos](#/info/dental-extraction-photos)
- [Tricks of the Trade](#/info/dental-extraction-tricks)

**Do not miss:**
1. Airway-risk odontogenic infection.
2. Persistent socket hemorrhage in anticoagulated or coagulopathic patient.
3. Secondary hemorrhage from infection 5-10 days after extraction.
4. Dry socket masquerading as infection.
5. Oroantral communication after maxillary posterior extraction.

This consult is for complications after a tooth extraction. For undifferentiated dental pain, open [Dental Pain Hub](#/tree/dental-pain-hub). For trauma/avulsion, open [Dental Trauma](#/tree/dental-trauma) or [Dental Avulsion](#/tree/dental-avulsion).`,citation:[1,2,3,4,5],next:"dec-first-split",summary:"Sort post-extraction complications into bleeding, dry socket, infection, sinus communication, or expected recovery.",safetyLevel:"critical"},{id:"dec-first-split",type:"question",module:1,title:"Primary Problem Right Now",body:"Pick the lane that best matches the current risk. Treat the most dangerous branch first.",options:[{label:"Drooling, stridor, voice change, dysphagia, floor-of-mouth/tongue elevation, severe trismus, neck swelling, toxicity",description:"Airway-risk / deep-space odontogenic infection",next:"dec-deep-infection",urgency:"critical"},{label:"Active socket bleeding, recurrent large clots, brisk oozing, anticoagulant/antiplatelet use, bleeding disorder",description:"Post-extraction hemorrhage",next:"dec-bleeding",urgency:"urgent"},{label:"Severe socket pain day 2-5, exposed bone or empty socket, foul taste, little swelling, afebrile",description:"Alveolar osteitis / dry socket",next:"dec-dry-socket",urgency:"urgent"},{label:"Facial cellulitis, fever, purulence, worsening swelling, malaise, trismus but no immediate airway signs",description:"Localized or spreading infection",next:"dec-infection",urgency:"urgent"},{label:"Upper molar extraction with fluid/air through nose, bubbling, sinus symptoms, new oral-antral opening concern",description:"Oroantral communication",next:"dec-oroantral",urgency:"urgent"},{label:"Expected soreness/swelling/oozing, pain controlled, no red flags",description:"Normal post-extraction recovery support",next:"dec-normal-course"}],citation:[3,4,5,8],summary:"Bleeding, dry socket, infection, sinus communication, and expected course are the major branches.",safetyLevel:"critical"},{id:"dec-bleeding",type:"info",module:2,title:"Post-Extraction Bleeding - Reset the Field",body:`**First steps:**
- Sit upright, suction, good light, remove loose clot only if it prevents seeing the socket.
- Identify whether blood is from socket, gingival tear, laceration, or multiple sites.
- Roll damp gauze small enough to sit directly in the socket. The gauze is a pressure plug, not a sponge.
- Have patient bite continuously for 30-60 minutes. Do not keep checking every few minutes.
- If available, use lidocaine with epinephrine by local infiltration or block for anesthesia and vasoconstriction.

If pressure fails, move to local hemostatic packing. Open [TXA / Hemostasis](#/info/dental-extraction-txa) and [Dental Box](#/info/dental-extraction-box).`,citation:[4,5,6],next:"dec-bleeding-response",summary:"Direct socket pressure with small damp gauze is the first intervention.",safetyLevel:"warning"},{id:"dec-bleeding-response",type:"question",module:2,title:"Bleeding After Direct Pressure",body:"After sustained pressure, decide whether this is controlled, persistent local bleeding, or major hemorrhage.",options:[{label:"Airway issue, hemodynamic instability, brisk uncontrolled bleeding, multiple bleeding sites, profound anemia concern",description:"Major bleed / resuscitation pathway",next:"dec-major-bleed",urgency:"critical"},{label:"Persistent socket bleeding or recurrent clot despite correct pressure",description:"Local hemostatic escalation",next:"dec-local-hemostasis",urgency:"urgent"},{label:"Bleeding now controlled",description:"Discharge safety and medication review",next:"dec-anticoag-check"}],citation:[4,5,6],summary:"Major bleeding gets resuscitation; most socket bleeding gets local escalation.",safetyLevel:"warning"},{id:"dec-local-hemostasis",type:"result",module:2,title:"Local Hemostatic Escalation",body:`**Local control sequence:**
1. Anesthetize with lidocaine plus epinephrine if safe and available.
2. Irrigate lightly enough to see the site; avoid blasting out fresh clot.
3. Pack the socket with Gelfoam, Surgicel/oxidized cellulose, collagen sponge, or topical thrombin on gelatin sponge if available.
4. Add TXA-soaked gauze/dental roll held under firm bite pressure.
5. Figure-of-8 suture over the socket if trained/equipped.
6. Recheck after another 20-30 minutes of uninterrupted pressure.

**Dental box practical setup:** gauze/dental rolls, suction, mirror, headlamp, local anesthetic with epi, needle/syringe, Surgicel or Gelfoam, topical thrombin if stocked, suture, scissors, forceps, TXA, discharge instructions.

Do not reflexively reverse anticoagulation for a controllable socket bleed.`,recommendation:"Use staged local hemostasis before systemic reversal unless bleeding is life-threatening.",citation:[2,4,5,6],confidence:"recommended",safetyLevel:"warning"},{id:"dec-anticoag-check",type:"question",module:2,title:"Anticoagulant / Antiplatelet / Bleeding Risk?",body:"Check anticoagulants, antiplatelets, liver disease, thrombocytopenia, uremia, hemophilia/vWD, and recent chemotherapy.",options:[{label:"Warfarin, DOAC, DAPT, antiplatelet, bleeding disorder, thrombocytopenia, liver/renal failure",description:"Local-first medication-specific approach",next:"dec-anticoag",urgency:"urgent"},{label:"No major bleeding-risk medication or condition",description:"Proceed to disposition",next:"dec-disposition"}],citation:[1,2],summary:"Bleeding-risk medications increase monitoring needs but do not automatically require reversal."},{id:"dec-anticoag",type:"result",module:2,title:"Anticoagulated / Antiplatelet Patient",body:`**Principle:** most dental extraction bleeding is controlled locally. Stopping anticoagulation can create stroke/VTE/stent risk, so avoid casual reversal or medication interruption.

**ED approach:**
- If controlled: document hemostasis, reinforce pressure instructions, arrange dental follow-up.
- Warfarin: check INR if bleeding is persistent, excessive, or INR status unknown.
- DOAC: note last dose, renal function, and interacting drugs; consult prescribing team/hematology for major or persistent bleeding.
- DAPT/recent stent: do not stop without cardiology/prescribing-team discussion.
- Known hemophilia/vWD or severe thrombocytopenia: involve hematology early; antifibrinolytics are often useful for oral mucosal bleeding, but avoid with hematuria.

**Reverse only for life-threatening, uncontrolled bleeding after local measures or if another major bleeding source exists.**`,recommendation:"Use local measures first; involve prescribing service/hematology for major, persistent, or high-risk bleeding.",citation:[1,2,6],confidence:"recommended",safetyLevel:"warning"},{id:"dec-major-bleed",type:"result",module:2,title:"Major Oral Bleeding / Resuscitation Pathway",body:`**Treat as a real hemorrhage until controlled.**

Immediate actions:
- Suction and airway plan. Blood in the mouth can become an airway problem.
- Two IVs, CBC, PT/INR, PTT, fibrinogen if severe, type/screen or crossmatch.
- Direct socket pressure while preparing local control.
- OMFS/dentistry consult. ENT/anesthesia if airway concern.
- Consider reversal only for life-threatening bleeding or failed local control, based on the medication and thrombotic risk.

If the bleeding seems out of proportion or from multiple mucosal sites, widen to platelet disorder, liver failure, DIC, leukemia, severe uremia, inherited bleeding disorder, or medication effect.`,recommendation:"Major uncontrolled oral bleeding needs resuscitation, airway awareness, local control, and specialty help.",citation:[1,2,4,6],confidence:"definitive",safetyLevel:"critical"},{id:"dec-dry-socket",type:"result",module:3,title:"Alveolar Osteitis / Dry Socket",body:`**Typical pattern:** severe throbbing pain 2-5 days after extraction, radiating to ear/temple, bad taste/odor, empty socket or exposed bone, minimal swelling, usually afebrile.

**ED management:**
- Analgesia: NSAID plus acetaminophen when safe; dental block can help.
- Gently irrigate loose debris with saline. Do not aggressively curette the socket.
- Dental/OMFS follow-up for medicated dressing if available.
- Antibiotics are not routine unless there is cellulitis, fever, purulence with spread, immunocompromise, or deep infection concern.

Dry socket is painful but is not the same as a spreading odontogenic infection.`,recommendation:"Treat pain, gently irrigate if needed, and arrange dental dressing/source care. Avoid routine antibiotics for dry socket alone.",citation:[3,7,8],confidence:"recommended",safetyLevel:"warning"},{id:"dec-infection",type:"question",module:4,title:"Post-Extraction Infection Pattern",body:"Separate localized socket/vestibular infection from deep-space infection.",options:[{label:"Floor-of-mouth/tongue elevation, drooling, voice change, dysphagia, stridor, severe trismus, neck swelling, toxicity",description:"Deep-space / airway-risk infection",next:"dec-deep-infection",urgency:"critical"},{label:"Localized gum swelling, purulence, mild facial cellulitis, fever but stable airway and no neck/floor signs",description:"Localized or early spreading infection",next:"dec-local-infection",urgency:"urgent"},{label:"Pain only, exposed bone/empty socket, no fever/cellulitis/swelling",description:"Dry socket phenotype",next:"dec-dry-socket"}],citation:[3,5],summary:"Deep-space infection is an airway problem; dry socket is pain without spread.",safetyLevel:"critical"},{id:"dec-deep-infection",type:"result",module:4,title:"Deep Odontogenic Infection / Airway Risk",body:`**Red flags:** floor-of-mouth firmness/elevation, tongue elevation, drooling, muffled voice, dysphagia, odynophagia, stridor, severe trismus, submandibular swelling, toxic appearance, rapidly progressive swelling.

**Actions:**
- Sit upright, continuous reassessment, airway-capable team early.
- ENT/OMFS/anesthesia depending on local workflow.
- IV antibiotics with anaerobic and oral flora coverage per local protocol.
- CT face/neck with IV contrast only if stable enough and after airway risk is addressed.
- Admit or transfer for airway/source control.

Open [Deep Neck Infection](#/tree/deep-neck-infection) when the phenotype fits.`,recommendation:"Airway plan comes before CT when post-extraction infection threatens the floor of mouth or neck.",citation:[3,5],confidence:"definitive",safetyLevel:"critical"},{id:"dec-local-infection",type:"result",module:4,title:"Localized / Early Spreading Infection",body:`**Manage as a source-control problem.**

- Analgesia and oral intake assessment.
- Look for fluctuance or retained debris; drainage/source control is definitive.
- Antibiotics are appropriate when systemic involvement, fever/malaise, spreading cellulitis, immunocompromise, or lack of timely dental source care creates risk.
- Common outpatient adult choices when indicated: amoxicillin or penicillin VK; broader coverage or clindamycin alternatives depend on allergy profile, severity, and local policy.
- Urgent dental/OMFS follow-up is still required.

Avoid antibiotics for pain alone, uncomplicated dry socket, or expected post-op soreness.`,recommendation:"Use antibiotics selectively and pair them with a dental source-control plan.",citation:[3,5],confidence:"recommended",safetyLevel:"warning"},{id:"dec-oroantral",type:"result",module:5,title:"Oroantral Communication / Sinus Connection",body:`**Suspect after maxillary premolar/molar extraction** when the patient reports fluid from mouth to nose, air/bubbling through socket, whistling, unilateral sinus symptoms, or visible opening into the sinus.

**ED handling:**
- Do not aggressively probe the socket.
- Avoid forceful irrigation through the opening.
- Sinus precautions: no nose blowing, no straw, sneeze with mouth open, avoid smoking, avoid vigorous rinsing.
- Analgesia and infection assessment.
- Urgent dental/OMFS follow-up for closure decision.
- Antibiotics/decongestants are local-specialist dependent and are more compelling if sinusitis, contamination, delayed presentation, or large communication is suspected.

Small fresh communications may close, but the ED should not miss the referral and precautions.`,recommendation:"Give sinus precautions and urgent dental/OMFS follow-up; avoid probing or aggressive irrigation.",citation:[10],confidence:"recommended",safetyLevel:"warning"},{id:"dec-normal-course",type:"result",module:5,title:"Expected Post-Extraction Course",body:`**Reassuring pattern:** mild oozing, soreness, swelling that is not rapidly progressive, no fever, no trismus/dysphagia, no deep-space signs, pain improving or controlled with nonopioid therapy.

**Supportive care:**
- Bite pressure for recurrent mild oozing.
- Avoid smoking, straws, vigorous rinsing, spitting, and heavy exertion for the early clot-stabilization window.
- Soft foods, hydration, head elevation.
- NSAID plus acetaminophen when safe.
- Clear dental follow-up if pain worsens after day 2-3 or function declines.

Give return precautions for infection, airway symptoms, uncontrolled bleeding, or inability to drink.`,recommendation:"Reinforce clot protection, nonopioid analgesia, and return precautions.",citation:[4,5],confidence:"recommended"},{id:"dec-medications",type:"info",module:6,title:"Medication Strategy",body:`**Pain:** NSAID alone or NSAID plus acetaminophen is first-line for acute dental pain after extraction when safe. Avoid NSAIDs when contraindicated: major renal disease, active GI bleed/high-risk anticoagulation, late pregnancy, severe allergy, or clinician-specific concern.

**Antibiotics:** do not use for dry socket or pain alone. Use for systemic involvement, spreading cellulitis, immunocompromise, or selected abscess/infection cases when timely dental source care is not available.

**Antifibrinolytics:** TXA topical/oral rinse strategies are useful local adjuncts for oral bleeding in anticoagulated or mucosal bleeding contexts. Avoid swallowing large amounts; avoid antifibrinolytics with active hematuria in bleeding-disorder patients.

**Opioids:** reserve for narrow rescue situations after nonopioid and block/local care strategy.`,citation:[3,5,6],next:"dec-disposition",summary:"NSAID/APAP first-line, antibiotics only for infection criteria, TXA as local bleeding adjunct.",safetyLevel:"warning"},{id:"dec-disposition",type:"question",module:7,title:"Disposition",body:"Disposition depends on airway risk, bleeding control, systemic infection, pain control, oral intake, and follow-up reliability.",options:[{label:"Airway/deep infection, uncontrolled bleeding, unstable vitals, orbital/neck spread, inability to tolerate PO, immunocompromised with significant infection",description:"Admit, transfer, or emergent specialty pathway",next:"dec-urgent-dispo",urgency:"critical"},{label:"Bleeding controlled, localized infection/dry socket/OAC concern, stable but needs dental source care",description:"Urgent dental/OMFS follow-up",next:"dec-discharge-urgent",urgency:"urgent"},{label:"Expected recovery, controlled symptoms, no red flags, follow-up available",description:"Routine discharge",next:"dec-routine-discharge"}],citation:[3,4,5],summary:"Admit airway, deep infection, uncontrolled bleeding, unstable, or intake failure.",safetyLevel:"warning"},{id:"dec-urgent-dispo",type:"result",module:7,title:"Admit / Transfer / Emergent Specialty",body:`**Escalate now for:** airway concern, Ludwig/deep neck infection, sepsis, rapidly progressive facial/neck swelling, orbital involvement, uncontrolled hemorrhage, severe coagulopathy, inability to tolerate PO, failed outpatient therapy, or need for operative source control.

**Document:** airway findings, bleeding control steps, anticoagulant status, infection extent, imaging/labs, and consultant plan.`,recommendation:"High-risk extraction complications require airway-aware specialty management and often admission or transfer.",citation:[1,2,3,4],confidence:"definitive",safetyLevel:"critical"},{id:"dec-discharge-urgent",type:"result",module:7,title:"Urgent Dental / OMFS Follow-Up",body:`**Use for:** controlled bleeding with high rebleed risk, dry socket requiring dressing, localized infection needing source control, suspected oroantral communication, persistent pain beyond expected course, or unreliable access to dental care.

**Discharge language:**
- What was treated today.
- Exact dental follow-up destination and timing.
- Medication schedule and why antibiotics were or were not used.
- Bleeding plan: bite on damp gauze for 30-60 minutes without checking; return if repeated pressure fails.
- Return precautions: fever, worse swelling, neck/floor-of-mouth swelling, trouble swallowing, drooling, voice change, breathing issue, uncontrolled bleeding, eye swelling/vision change, inability to drink.`,recommendation:"Urgent follow-up is part of the treatment, especially for dry socket dressing, sinus communication, or source control.",citation:[3,4,5,10],confidence:"recommended",safetyLevel:"warning"},{id:"dec-routine-discharge",type:"result",module:7,title:"Routine Discharge / Expected Course",body:`Discharge is reasonable when bleeding is controlled, no deep infection signs, no systemic toxicity, pain is controlled enough for oral intake, and the patient understands return precautions.

**Simple patient instructions:** protect the clot, use scheduled nonopioid analgesia if safe, avoid smoking/straws/vigorous rinsing/spitting early, return for uncontrolled bleeding or spreading infection symptoms, and contact dental/oral surgery if pain worsens after day 2-3.`,recommendation:"Routine discharge requires controlled bleeding, controlled pain, no red flags, and clear follow-up.",citation:[4,5],confidence:"recommended"}],c=a.length,d=["Sick Check","Bleeding","Dry Socket","Infection","Sinus","Meds","Dispo"],e=[{num:1,text:"American Dental Association. Oral Anticoagulant and Antiplatelet Medications and Dental Procedures. https://www.ada.org/resources/ada-library/oral-health-topics/oral-anticoagulant-and-antiplatelet-medications-and-dental-procedures"},{num:2,text:"Scottish Dental Clinical Effectiveness Programme. Management of Dental Patients Taking Anticoagulants or Antiplatelet Drugs. 2nd ed. 2022. https://www.sdcep.org.uk/published-guidance/anticoagulants-and-antiplatelets/"},{num:3,text:"American Dental Association. Antibiotics for Dental Pain and Swelling Guideline. 2019. https://www.ada.org/resources/research/science/evidence-based-dental-research/antibiotics-for-dental-pain-and-swelling/"},{num:4,text:"Merck Manual Professional Edition. Postextraction Problems. https://www.merckmanuals.com/professional/dental-disorders/dental-emergencies/postextraction-problems"},{num:5,text:"American Dental Association. Oral Analgesics for Acute Dental Pain. 2024 guideline summary. https://www.ada.org/resources/ada-library/oral-health-topics/oral-analgesics-for-acute-dental-pain"},{num:6,text:"Cochrane Oral Health. Interventions for treating post-extraction bleeding. Cochrane Database Syst Rev. 2018. https://pmc.ncbi.nlm.nih.gov/articles/PMC6494262/"},{num:7,text:"Cochrane Oral Health. Local interventions for the management of alveolar osteitis (dry socket). Cochrane Database Syst Rev. 2022; CD006968. https://pmc.ncbi.nlm.nih.gov/articles/PMC9511819/"},{num:8,text:"Mamoun JS. Dry Socket Etiology, Diagnosis, and Clinical Treatment Techniques. J Korean Assoc Oral Maxillofac Surg. 2018;44(2):52-58. https://pmc.ncbi.nlm.nih.gov/articles/PMC5932271/"},{num:9,text:"Wikimedia Commons. U.S. Navy dentist extracts wisdom teeth. Public domain / U.S. Government work. https://commons.wikimedia.org/wiki/File:Flickr_-_Official_U.S._Navy_Imagery_-_Dentist_extracts_wisdom_teeth.jpg"},{num:10,text:"Parvini P, et al. Decision-making in closure of oroantral communication and fistula. Int J Implant Dent. 2019. https://pmc.ncbi.nlm.nih.gov/articles/PMC6441669/"}];export{c as DENTAL_EXTRACTION_COMPLICATIONS_NODE_COUNT,a as DENTAL_EXTRACTION_COMPLICATIONS_NODES,d as DENTAL_EXTRACTION_COMPLICATIONS_MODULE_LABELS,b as DENTAL_EXTRACTION_COMPLICATIONS_CRITICAL_ACTIONS,e as DENTAL_EXTRACTION_COMPLICATIONS_CITATIONS};
