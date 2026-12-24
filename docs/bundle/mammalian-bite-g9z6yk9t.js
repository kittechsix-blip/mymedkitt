import"./shared-qab3xfew.js";var a=[{id:"mb-start",type:"question",module:1,title:"Mammalian Bite — ED Evaluation",body:`[Steps Summary](#/info/mb-steps)

**Initial Assessment:**
1. Animal type and circumstances
2. Time since bite
3. Location and depth of wound
4. Tetanus and rabies risk
5. Patient immunocompromised?

**High-risk features:**
• Cat bites (deep punctures, high infection rate)
• Human bites (hand "fight bites")
• Crush injuries
• Delayed presentation (>8-12 hours)
• Immunocompromise
• Involvement of hand, face, joint, tendon

**What type of bite?** [1][2]`,options:[{label:"Dog bite",description:"Most common, crush + laceration",next:"mb-dog"},{label:"Cat bite",description:"Deep puncture, high infection rate",next:"mb-cat"},{label:"Human bite",description:"Including fight bites",next:"mb-human"},{label:"Other mammal",description:"Rodent, bat, wildlife, exotic",next:"mb-other"}],citation:[1,2],calculatorLinks:[{id:"weight-dose",label:"Weight Calculator"}]},{id:"mb-dog",type:"info",module:2,title:"Dog Bite",body:`**Dog Bites — Most Common:**

**Epidemiology:**
• 4.5 million dog bites/year in US
• 20% become infected
• Children most commonly bitten
• Face/head common in children; extremities in adults

**Microbiology:**
• Pasteurella spp. (50%)
• Staphylococcus, Streptococcus
• Capnocytophaga canimorsus (asplenic patients)
• Anaerobes (Bacteroides, Fusobacterium)

**High-risk dog bites:**
• Hand involvement
• Crush injury (large dog)
• Puncture wounds
• Presentation >12 hours
• Immunocompromise
• Asplenia (Capnocytophaga risk)

**Rabies risk:**
• Low in domestic vaccinated dogs
• Contact local health department
• 10-day quarantine observation if known dog [1][2]`,next:"mb-wound-assessment",citation:[1,2]},{id:"mb-cat",type:"info",module:2,title:"Cat Bite",body:`**Cat Bites — Highest Infection Risk:**

**Why more dangerous than dog bites:**
• Sharp teeth cause deep puncture wounds
• Inoculate bacteria deep into tissue
• Cannot adequately irrigate puncture wounds
• Infection rate: 30-50% (vs 5-20% dog)

**Microbiology:**
• Pasteurella multocida (75%) — rapid onset cellulitis
• Staphylococcus, Streptococcus
• Bartonella henselae ([cat scratch disease](#/tree/acute-lymphadenitis))
• Anaerobes

**Clinical pearls:**
• Pasteurella causes rapid infection (<24h)
• Cat bites to hand very high risk
• Tenosynovitis, septic arthritis common
• Consider admission for hand bites

**ALL cat bites should receive prophylactic antibiotics.** [1][2][3]`,next:"mb-wound-assessment",citation:[1,2,3],safetyLevel:"warning"},{id:"mb-human",type:"info",module:2,title:"Human Bite",body:`**Human Bites — High Infection Risk:**

**Two types:**
1. **Occlusal bite** — direct bite
2. **Fight bite** — tooth strikes clenched fist (MCP joint)

**Fight bite is a surgical emergency:**
• Tooth penetrates MCP joint capsule
• Patient often delayed presentation
• May deny mechanism
• High rate of septic arthritis, osteomyelitis
• Examine at full extension AND flexion

**Microbiology:**
• Streptococcus (alpha and beta hemolytic)
• Staphylococcus aureus
• Eikenella corrodens (unique to human)
• Anaerobes (Bacteroides, Prevotella)

**Workup for fight bite:**
• X-ray (tooth fragment, fracture, joint involvement)
• Explore wound in extension and flexion
• Hand surgery consult if any concern for joint penetration

**Bloodborne pathogen risk:** Hep B, Hep C, HIV — see exposure protocols. [1][4]`,next:"mb-wound-assessment",citation:[1,4],safetyLevel:"warning"},{id:"mb-other",type:"question",module:2,title:"Other Mammalian Bites",body:`**Other Animals:**

**Rodents (rat, mouse, squirrel, hamster):**
• Low infection rate
• Rabies risk very low (nearly zero)
• Antibiotics usually not needed unless high-risk
• Rat-bite fever possible (Streptobacillus)

**Bats:**
• HIGH rabies risk — assume exposure
• PEP indicated even without visible bite
• Any contact = potential exposure

**Wild carnivores (raccoon, skunk, fox, coyote):**
• HIGH rabies risk
• PEP indicated unless animal tested negative
• Report to health department

**Primates (monkey bites):**
• Herpes B virus risk (cercopithecine herpesvirus)
• Can be fatal — ID consult

**What type of animal?** [5][6]`,options:[{label:"Rodent (rat, mouse, squirrel)",description:"Low risk",next:"mb-wound-assessment"},{label:"Bat",description:"High rabies risk",next:"mb-bat",urgency:"urgent"},{label:"Wild carnivore (raccoon, skunk, fox)",description:"High rabies risk",next:"mb-rabies-assessment",urgency:"urgent"},{label:"Primate",description:"Herpes B risk",next:"mb-primate",urgency:"urgent"}],citation:[5,6]},{id:"mb-bat",type:"info",module:2,title:"Bat Exposure",body:`**Bat Exposure — Rabies Risk:**

**When to give PEP:**
• Any bite or scratch from bat
• Bat found in room with sleeping person
• Bat found in room with unattended child
• Bat found in room with intoxicated/impaired person
• Direct contact with bat cannot be excluded

**Why so cautious:**
• Bat bites may be unnoticed (small teeth)
• ~6% of tested bats are rabid
• Rabies is 100% fatal once symptomatic

**If bat available:**
• Submit for rabies testing
• If negative: discontinue PEP
• If positive or untestable: complete PEP

**PEP regimen:** See rabies module.

**Report to local health department.** [5][6]`,next:"mb-rabies-assessment",citation:[5,6],safetyLevel:"critical"},{id:"mb-primate",type:"info",module:2,title:"Primate Bite — Herpes B Risk",body:`**Primate (Monkey) Bites:**

**Herpes B Virus (Cercopithecine herpesvirus 1):**
• Found in macaque monkeys
• ~70% of adult macaques are seropositive
• Can be transmitted via bite, scratch, or mucosal exposure
• Mortality 70-80% if untreated

**Clinical presentation:**
• Vesicles at bite site (1-5 weeks)
• Lymphadenopathy
• Ascending encephalomyelitis
• Can be rapidly fatal

**Immediate management:**
1. Copious wound irrigation (15 min)
2. Povidone-iodine or chlorhexidine scrub
3. **ID consult IMMEDIATELY**
4. Consider prophylactic valacyclovir or acyclovir
5. Baseline serology (patient and animal if possible)

**This is a medical emergency.** Prophylaxis must start within hours. [7]`,next:"mb-wound-care",citation:[7],safetyLevel:"critical"},{id:"mb-wound-assessment",type:"question",module:3,title:"Wound Assessment",body:`**Assess wound characteristics:**

**Location:**
• Hand — highest infection risk
• Face — cosmetic concern, close follow-up
• Over joint — septic arthritis risk
• Near tendon — tenosynovitis risk

**Type:**
• Laceration — can irrigate, lower infection risk
• Puncture — cannot irrigate, higher infection risk
• Crush — devitalized tissue, higher infection risk
• Avulsion — may need surgery

**Depth:**
• Superficial (dermis only)
• Deep (subcutaneous, muscle)
• Involving joint, tendon, or bone

**Time since injury:**
• <8-12 hours — lower risk
• >12-24 hours — higher infection risk

**What type of wound?** [1][2]`,options:[{label:"Superficial laceration",description:"Can irrigate and close",next:"mb-wound-care"},{label:"Deep puncture wound",description:"Cannot irrigate, high risk",next:"mb-wound-care-puncture"},{label:"Hand involvement",description:"High risk, may need surgery",next:"mb-hand-bite"},{label:"Signs of infection present",description:"Cellulitis, purulence, fever",next:"mb-infected",urgency:"urgent"}],citation:[1,2]},{id:"mb-wound-care",type:"info",module:3,title:"Wound Care — Lacerations",body:`**Standard Bite Wound Care:**

**1. Copious irrigation:**
• High-pressure irrigation (syringe + 18g catheter)
• Normal saline or tap water
• At least 150-200mL for small wounds
• More for larger/contaminated wounds
• Single most important infection prevention

**2. Debridement:**
• Remove devitalized tissue
• Remove foreign material
• Sharp debridement if needed

**3. Wound closure:**
• **Face wounds:** Primary closure (cosmesis, low infection rate)
• **Hand wounds:** Often leave open or delayed closure
• **Puncture wounds:** Do NOT close
• **>12-24 hours old:** Generally leave open
• **Infected wounds:** Leave open

**4. Immobilization/elevation:**
• Splint hand wounds
• Elevate above heart

**5. Tetanus prophylaxis:** See tetanus module. [1][2]`,next:"mb-antibiotics",citation:[1,2]},{id:"mb-wound-care-puncture",type:"info",module:3,title:"Puncture Wounds",body:`**Puncture Wound Management:**

**Challenge:** Cannot adequately irrigate

**Approach:**
1. Do NOT probe or try to irrigate forcefully
2. Express any blood/exudate
3. Soak in antiseptic (povidone-iodine or chlorhexidine)
4. Leave wound OPEN
5. **Prophylactic antibiotics indicated**

**High-risk punctures:**
• Cat bites (always)
• Through-and-through wounds
• Over joints or tendons
• Delayed presentation

**Follow-up:**
• Recheck in 24-48 hours
• Strict return precautions for infection signs
• Low threshold for admission if hand involved

**Cat bite to hand + puncture = high-risk**
Consider admission for IV antibiotics. [1][3]`,next:"mb-antibiotics",citation:[1,3],safetyLevel:"warning"},{id:"mb-hand-bite",type:"info",module:3,title:"Hand Bite — High Risk",body:`**Hand Bites — Special Considerations:**

**Why hand bites are dangerous:**
• Complex anatomy (tendons, joints, sheaths)
• Poor blood supply
• Rapid spread of infection
• High morbidity from complications

**Workup:**
• X-ray (fracture, foreign body, joint involvement)
• Examine in extension AND flexion (fight bites)
• Test tendon function
• Assess for joint involvement

**Management:**
• Copious irrigation
• Debridement in ED or OR
• Leave wounds open
• Splint in position of function
• Elevate
• **Prophylactic antibiotics always**

**Consult hand surgery if:**
• Fight bite with possible joint penetration
• Tendon involvement
• Significant tissue loss
• Infection already present

**Consider admission for:**
• All fight bites to MCP
• Cat bites to hand
• Immunocompromised patients [1][4]`,next:"mb-antibiotics",citation:[1,4],safetyLevel:"warning"},{id:"mb-infected",type:"info",module:3,title:"Infected Bite Wound",body:`**Infected Bite — Already Infected:**

**Signs of infection:**
• Erythema, warmth, swelling
• Purulent drainage
• Lymphangitis
• Fever
• Rapid onset (<24h) suggests Pasteurella

**Workup:**
• Wound culture (aerobic + anaerobic)
• Blood cultures if systemic signs
• X-ray (osteomyelitis, foreign body, gas)
• CBC, CRP if systemic

**Management:**
• Open wound, drain any abscess
• Debride necrotic tissue
• Leave wound open
• Antibiotics — often IV initially

**Admit for:**
• Sepsis/systemic signs
• Rapidly progressive cellulitis
• Hand involvement
• Deep space infection
• Immunocompromised
• Failed outpatient treatment

**Antibiotics:** See next section. [1][2]`,next:"mb-antibiotics",citation:[1,2],safetyLevel:"warning"},{id:"mb-antibiotics",type:"question",module:4,title:"Antibiotics — Prophylaxis vs Treatment",body:`**Antibiotic Indications:**

**PROPHYLAXIS indicated for:**
• All cat bites
• All human bites
• Dog bites to hand, face, or genital area
• Puncture wounds
• Wounds involving joints, tendons, bone
• Crush injuries
• Presentation >8-12 hours
• Immunocompromised patients
• Asplenic patients

**PROPHYLAXIS NOT routinely needed:**
• Minor dog bite lacerations
• Superficial wounds, easily irrigated
• <8 hours old, low-risk location

**TREATMENT (full course):**
• Already infected wounds
• Abscess present
• Systemic signs

**What is the clinical scenario?** [1][2][3]`,options:[{label:"Prophylaxis indicated",description:"High-risk wound, not yet infected",next:"mb-abx-prophylaxis"},{label:"Treatment needed",description:"Already infected",next:"mb-abx-treatment"},{label:"No antibiotics needed",description:"Low-risk, clean wound",next:"mb-rabies-assessment"}],citation:[1,2,3]},{id:"mb-abx-prophylaxis",type:"info",module:4,title:"Antibiotic Prophylaxis",body:`**Prophylactic Antibiotics (3-5 days):**

**First-line:**
• **Amoxicillin-clavulanate** 875/125mg PO BID
  - Covers Pasteurella, Staph, Strep, Eikenella, anaerobes
  - Drug of choice for ALL bite wounds

**Penicillin allergy:**
• Doxycycline 100mg PO BID (covers Pasteurella)
  - PLUS metronidazole 500mg PO TID (anaerobes)
  - OR TMP-SMX DS + metronidazole
• Moxifloxacin 400mg PO daily (monotherapy option)

**Pediatric dosing:**
• Amoxicillin-clavulanate 25-45 mg/kg/day divided BID

**Duration:**
• 3-5 days for prophylaxis
• Extend if wound concerning at follow-up

**Key point:** Amoxicillin-clavulanate is preferred because it covers the unique pathogens in bite wounds. [1][2][3]`,next:"mb-rabies-assessment",citation:[1,2,3]},{id:"mb-abx-treatment",type:"info",module:4,title:"Antibiotic Treatment — Infected",body:`**Treatment of Infected Bite Wounds:**

**Outpatient (mild cellulitis):**
• Amoxicillin-clavulanate 875/125mg PO BID x 7-14 days

**Inpatient IV therapy:**
• **Ampicillin-sulbactam** 3g IV q6h
• OR Piperacillin-tazobactam 4.5g IV q8h
• OR Ceftriaxone 1g IV daily + metronidazole 500mg IV q8h

**MRSA coverage (add if concern):**
• Vancomycin, daptomycin, or linezolid
• Consider if: prior MRSA, healthcare exposure, not improving

**Penicillin allergy (inpatient):**
• Ciprofloxacin + metronidazole + vancomycin
• Or carbapenem (severe allergy)

**Duration:**
• 7-14 days depending on severity
• May need longer for osteomyelitis, septic arthritis

**Transition to oral when:**
• Afebrile 24-48h
• Cellulitis improving
• Tolerating PO [1][2]`,next:"mb-rabies-assessment",citation:[1,2]},{id:"mb-rabies-assessment",type:"question",module:5,title:"Rabies Risk Assessment",body:`**Rabies PEP Decision:**

**High-risk animals (PEP indicated):**
• Bats (any contact)
• Raccoons, skunks, foxes, coyotes
• Stray/feral dogs/cats (unknown vaccination)
• Wild carnivores

**Low-risk animals (PEP usually NOT needed):**
• Domestic dogs/cats with current vaccination
• Rabbits, hares
• Rodents (rats, mice, squirrels, hamsters)
• Livestock

**Can observe (10 days) rather than treat:**
• Healthy domestic dog, cat, or ferret
• Owner available, animal can be observed
• If animal develops signs → begin PEP

**What is the animal status?** [5][6]`,options:[{label:"High-risk wild animal",description:"Bat, raccoon, skunk, fox",next:"mb-rabies-pep",urgency:"urgent"},{label:"Unknown dog/cat, cannot observe",description:"Stray, escaped, unknown status",next:"mb-rabies-pep"},{label:"Known domestic animal, can observe",description:"10-day observation period",next:"mb-rabies-observe"},{label:"Low-risk animal (rodent, rabbit)",description:"PEP not indicated",next:"mb-tetanus"}],citation:[5,6]},{id:"mb-rabies-pep",type:"info",module:5,title:"Rabies Post-Exposure Prophylaxis",body:`**Rabies PEP Protocol:**

**Components:**
1. **Wound care** — immediate, thorough irrigation
2. **Rabies immune globulin (RIG)** — passive immunity
3. **Rabies vaccine** — active immunity

**RIG (Human Rabies Immune Globulin - HRIG):**
• Dose: 20 IU/kg
• Infiltrate as much as possible into wound
• Remainder IM at site distant from vaccine
• Give on Day 0 ONLY (not after Day 7)

**Rabies vaccine (HDCV or PCECV):**
• Day 0, 3, 7, 14 (4 doses for immunocompetent)
• Day 0, 3, 7, 14, 28 (5 doses if immunocompromised)
• IM deltoid (NOT gluteal)

**Previously vaccinated:**
• Vaccine Day 0 and 3 only
• NO RIG needed

**Contact local/state health department** for guidance. [5][6]`,next:"mb-tetanus",citation:[5,6],safetyLevel:"critical"},{id:"mb-rabies-observe",type:"info",module:5,title:"Rabies — 10-Day Observation",body:`**10-Day Observation Period:**

**Applies to:**
• Healthy-appearing domestic dogs, cats, ferrets
• Owner/animal available for observation
• Animal can be confined

**Protocol:**
• Animal observed for 10 days by owner or animal control
• If animal remains healthy: no rabies risk, no PEP needed
• If animal develops symptoms: euthanize, test, begin PEP
• If animal dies: test brain tissue

**When to start PEP anyway:**
• Animal showing neurologic signs at time of bite
• Wild-caught animal
• Animal cannot be observed
• High suspicion despite healthy appearance

**Contact local health department** for observation requirements.

**Document:** Animal description, owner contact, health department notification. [5][6]`,next:"mb-tetanus",citation:[5,6]},{id:"mb-tetanus",type:"info",module:6,title:"Tetanus Prophylaxis",body:`**Tetanus Prophylaxis for Bite Wounds:**

**All bite wounds are tetanus-prone.**

| Vaccination History | Clean Minor | Tetanus-Prone |
|---------------------|-------------|---------------|
| Unknown or <3 doses | Tdap | Tdap + TIG |
| ≥3 doses, <5 years | None | None |
| ≥3 doses, 5-10 years | None | Tdap |
| ≥3 doses, >10 years | Tdap | Tdap |

**Tdap preferred over Td** (pertussis protection)

**TIG (Tetanus Immune Globulin):**
• 250 units IM
• Give at different site from Tdap
• For tetanus-prone wounds with inadequate vaccination

**All bites are tetanus-prone** — contaminated, crush, puncture characteristics. [8]`,next:"mb-disposition",citation:[8]},{id:"mb-disposition",type:"question",module:6,title:"Disposition",body:`**Disposition:**

**Admit for:**
• Infected bite requiring IV antibiotics
• Fight bite to MCP joint
• Sepsis or systemic signs
• Immunocompromised with high-risk wound
• Need for operative debridement
• Failed outpatient therapy

**Discharge with close follow-up:**
• Most bite wounds
• Prophylactic antibiotics started
• Wound care instructions
• Recheck in 24-48 hours

**What is the plan?**`,options:[{label:"Admit",description:"Infection, IV antibiotics, surgery",next:"mb-admit"},{label:"Discharge with follow-up",description:"Standard wound care, oral antibiotics",next:"mb-discharge"}],citation:[1]},{id:"mb-admit",type:"result",module:6,title:"Admit",body:`**Admission for Bite Wound:**

**Orders:**
• IV antibiotics (ampicillin-sulbactam or pip-tazo)
• Wound care, debridement PRN
• Splint and elevate if extremity
• Serial wound checks
• Hand surgery consult if hand involved
• Rabies PEP if indicated (coordinate with pharmacy)

**Consults:**
• Hand surgery (fight bites, tendon involvement)
• ID (complex infections, immunocompromised)
• Plastic surgery (facial wounds, tissue loss)

**Disposition criteria:**
• Afebrile 24-48h
• Cellulitis improving
• Tolerating PO antibiotics
• Wound care manageable outpatient

**Follow-up:** Hand clinic or wound clinic within 1 week.`,recommendation:"Admit for IV antibiotics. Hand surgery consult if hand bite. Continue rabies PEP if indicated.",citation:[1]},{id:"mb-discharge",type:"result",module:6,title:"Discharge",body:`**Discharge Instructions:**

**Wound care:**
• Keep clean and dry
• Change dressing daily
• Elevate affected area
• Watch for signs of infection

**Medications:**
• Complete antibiotic course (3-5 days prophylaxis, 7-14 days treatment)
• Pain control (acetaminophen, ibuprofen)

**Rabies PEP (if indicated):**
• Arrange Day 3, 7, 14 vaccine appointments
• Provide schedule to patient

**Return IMMEDIATELY for:**
• Increasing redness, swelling, or pain
• Purulent drainage
• Fever >100.4°F
• Red streaks up arm/leg
• Numbness or difficulty moving fingers

**Follow-up:**
• Wound check in 24-48 hours (in person preferred)
• Sooner if any concerns
• Suture removal if closed (5-7 days face, 10-14 days extremities)`,recommendation:"Discharge with antibiotics. Wound check 24-48h. Written return precautions. Rabies vaccine schedule if PEP indicated.",citation:[1,2]}],b=["Assessment","Animal Type","Wound Care","Antibiotics","Rabies","Disposition"],c=[{num:1,text:"Stevens DL, et al. IDSA Practice Guidelines for the Diagnosis and Management of Skin and Soft Tissue Infections: 2014 Update. Clin Infect Dis. 2014;59(2):e10-52."},{num:2,text:"Baddour LM, et al. Skin Wound Infections: Management and Microbiology. UpToDate. 2024."},{num:3,text:"Abrahamian FM, Goldstein EJ. Microbiology of animal bite wound infections. Clin Microbiol Rev. 2011;24(2):231-246."},{num:4,text:"Kennedy SA, et al. Human and other mammalian bite injuries of the hand: evaluation and management. J Am Acad Orthop Surg. 2015;23(1):47-57."},{num:5,text:"Manning SE, et al. Human Rabies Prevention — United States, 2008: ACIP Recommendations. MMWR Recomm Rep. 2008;57(RR-3):1-28."},{num:6,text:"Rupprecht CE, et al. Can rabies be eradicated? Dev Biol (Basel). 2008;131:95-121."},{num:7,text:"Cohen JI, et al. Recommendations for prevention of and therapy for exposure to B virus. Clin Infect Dis. 2002;35(10):1191-1203."},{num:8,text:"Havers FP, et al. Use of Tetanus Toxoid, Reduced Diphtheria Toxoid, and Acellular Pertussis Vaccines: ACIP Recommendations — United States, 2020. MMWR Recomm Rep. 2020;69(3):77-83."}];export{a as MAMMALIAN_BITE_NODES,b as MAMMALIAN_BITE_MODULE_LABELS,c as MAMMALIAN_BITE_CITATIONS};
