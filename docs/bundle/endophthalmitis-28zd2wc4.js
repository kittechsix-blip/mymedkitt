import"./shared-qab3xfew.js";var b=[{text:"Call ophthalmology (retina) now: intraocular sampling and intravitreal antibiotics cannot wait for morning",nodeId:"endo-start"},{text:"Possible open globe: rigid shield, no pressure, no tonometry, no ultrasound",nodeId:"endo-globe"},{text:"No eye surgery or injury: treat as bloodstream seeding with blood cultures, IV antibiotics and a source search",nodeId:"endo-endogenous"},{text:"A missing hypopyon, pain or fever does not exclude endophthalmitis",nodeId:"endo-exam"}],a=[{id:"endo-start",type:"info",module:1,title:"Endophthalmitis: Protect the Eye",body:`[Endophthalmitis Steps Summary](#/info/endophthalmitis-steps)

**Infection inside the eye. Call ophthalmology now, before the workup is finished.** [1, 2]

**Suspect it with worse vision and any of:**
• Eye pain, photophobia or a red eye
• Hypopyon, hazy view or poor red reflex
• Recent eye surgery, eye injection, filtering bleb, corneal ulcer or penetrating injury
• Bacteremia, fungemia, injection drug use or an indwelling line with new eye symptoms

Nearly all patients have decreased vision. Pain and hypopyon can both be absent. [2]`,summary:"Suspected endophthalmitis: call ophthalmology now for intravitreal antibiotics.",safetyLevel:"critical",citation:[1,2],next:"endo-globe"},{id:"endo-globe",type:"question",module:1,title:"Possible Open Globe or Intraocular Foreign Body?",body:`Ask about hammering, grinding, a blade, wire or plant material. Look for a laceration, peaked pupil, prolapsed tissue or a flat anterior chamber.

**If an open globe is possible, do not press on the eye:** no tonometry, no ocular ultrasound, no lid retraction against the globe.`,summary:"Decide this before touching the eye.",citation:[2],options:[{label:"Yes, or a recent penetrating injury",description:"Shield and use the trauma pathway",next:"endo-trauma",urgency:"critical"},{label:"No",description:"Examine the eye",next:"endo-exam"}]},{id:"endo-exam",type:"info",module:2,title:"Bedside Eye Exam",body:`| Check | What matters |
|---|---|
| Acuity, each eye | Record hand motion versus light perception only |
| Pupils | Relative afferent defect |
| Slit lamp | Cells, fibrin, hypopyon, corneal ulcer, wound or bleb leak |
| Red reflex and fundus | Vitreous haze; no view of the retina |
| Pressure | Only if the globe is intact |
| Both eyes | Bloodstream seeding can be bilateral |

**Obscured view, intact globe:** B-scan ultrasound can show vitreous debris or retinal detachment. It must not delay the call. [2]

**Do not rely on:** fever, pain or hypopyon to rule it out. In endogenous bacterial cases, hypopyon was reported in 35%, fever or other systemic features in 74%, and the fundus could not be seen in 40%. [3]`,summary:"Document acuity and slit-lamp findings; no single finding rules it out.",citation:[2,3],next:"endo-route"},{id:"endo-route",type:"question",module:2,title:"How Did the Infection Get In?",body:`The route predicts the organisms, the timing and whether systemic treatment is needed. [2]

| Route | Usual timing | Usual organisms |
|---|---|---|
| Cataract surgery | About 75% within 1 week | Coagulase-negative staphylococci, S. aureus, streptococci |
| Eye injection | Typically within 5 days | Coagulase-negative staphylococci, viridans streptococci |
| Filtering bleb | Months to years later | Streptococci, enterococci, H. influenzae |
| Penetrating injury | After the injury | Staphylococci, Bacillus, streptococci, gram-negatives, fungi |
| Corneal ulcer | With keratitis | Molds, S. aureus, streptococci, Pseudomonas |
| Bloodstream | Any time | Klebsiella, Candida, streptococci, S. aureus, E. coli |`,summary:"Ask about surgery, injections, blebs, ulcers and bloodstream infection.",citation:[2],options:[{label:"Cataract or other intraocular surgery",next:"endo-postop",urgency:"critical"},{label:"Intravitreal injection",description:"Anti-VEGF or steroid injection",next:"endo-injection",urgency:"critical"},{label:"Glaucoma filtering surgery (bleb)",next:"endo-bleb",urgency:"critical"},{label:"Corneal ulcer or contact lens infection",next:"endo-keratitis",urgency:"critical"},{label:"No eye procedure or injury",description:"Seeding from the bloodstream",next:"endo-endogenous",urgency:"critical"}]},{id:"endo-postop",type:"result",module:3,title:"After Cataract or Intraocular Surgery",body:`**Acute:** worsening vision after early improvement, pain (about 75%), hypopyon (about 80%). [2]

**Delayed, low-grade:** weeks to months of smouldering inflammation. Think Cutibacterium acnes, coagulase-negative staphylococci, diphtheroids or fungi. [4]

**Mimic:** toxic anterior segment syndrome is sterile, but timing alone cannot separate them. Let ophthalmology decide.

**What the Endophthalmitis Vitrectomy Study showed (acute, within 6 weeks of cataract or secondary lens surgery only):** [1]
• IV ceftazidime plus amikacin did not improve vision
• Immediate vitrectomy helped patients who had light perception only; with hand motion or better, tap and inject did as well

The European cataract surgeons’ guideline still advises systemic antibiotics for severe purulent cases, and treatment within 1 hour of presentation. [4]

More on [post-operative eye complications](#/tree/surgical-complications).`,recommendation:"Ophthalmology (retina) now for vitreous or aqueous sampling and intravitreal antibiotics; the surgeon decides on vitrectomy. Drops alone are not treatment. Do not start steroids in the ED. Intravitreal drugs and doses are ophthalmology’s, not an ED order.",confidence:"definitive",safetyLevel:"critical",summary:"Retina now for tap and intravitreal antibiotics; light perception only favours vitrectomy.",citation:[1,2,4]},{id:"endo-injection",type:"result",module:3,title:"After Intravitreal Injection",body:`Typically presents within 5 days of the injection, with pain or photophobia in about 73%. [2]

Streptococci are much more frequent here than after surgery and do worse. [2]

Sterile inflammation can look the same. It is a diagnosis for the retina specialist, not one to assume in the ED.`,recommendation:"Call the treating retina specialist or on-call ophthalmologist now for tap and intravitreal antibiotics. Do not send home on drops to be seen in clinic later. Do not start steroids in the ED.",confidence:"definitive",safetyLevel:"critical",summary:"Pain or blur days after an injection: retina now.",citation:[2]},{id:"endo-bleb",type:"result",module:3,title:"Filtering Bleb Infection",body:`Sudden red, painful eye with worse vision, months to years after glaucoma surgery. Look for a white or cloudy bleb. [2]

Streptococci, enterococci and H. influenzae are typical, and vision can be lost quickly. [2]

See [post-operative eye complications](#/tree/surgical-complications) for blebitis without spread into the eye.`,recommendation:"Ophthalmology now. Spread into the vitreous needs sampling and intravitreal antibiotics; blebitis alone still needs intensive drops directed by ophthalmology and close review.",confidence:"recommended",safetyLevel:"critical",summary:"White bleb with a red painful eye: ophthalmology now.",citation:[2]},{id:"endo-keratitis",type:"result",module:3,title:"Spread From a Corneal Ulcer",body:`A deep or perforating ulcer can seed the eye. About half of reported cases are molds (Fusarium, Aspergillus); S. aureus, streptococci and Pseudomonas also occur. [2]

See [Acute Keratitis](#/tree/acute-keratitis) for corneal sampling and topical treatment.`,recommendation:"Ophthalmology now for corneal and intraocular cultures, intravitreal therapy and intensive topical treatment. Shield if the cornea may be perforated. No steroid drops.",confidence:"recommended",safetyLevel:"critical",summary:"Ulcer with vitritis or a deep hypopyon: ophthalmology now.",citation:[2]},{id:"endo-trauma",type:"result",module:3,title:"Open Globe or Post-Traumatic Infection",body:`**Protect first:** rigid shield taped to bone, nothing to eat or drink, analgesia and antiemetic, CT of the orbits for a foreign body. [2]

**Antibiotics:** prompt surgical repair with 48 hours of broad-spectrum IV antibiotics, such as [vancomycin](#/drug/vancomycin/sepsis) plus [ceftazidime](#/drug/ceftazidime/nosocomial meningitis), is associated with very low infection rates. [2]

**Tetanus:** update if the last dose was 5 or more years ago. [2]

Full pathway and dosing: [Globe Rupture](#/tree/globe-rupture) and [Ocular Trauma](#/tree/ocular-trauma). Bacillus infection can destroy the eye within a short time, especially after soil or vegetable contamination.`,recommendation:"Shield, IV antibiotics and tetanus, then emergency ophthalmology for repair. No tonometry, ultrasound, drops or pressure on the globe.",confidence:"definitive",safetyLevel:"critical",summary:"Shield, IV antibiotics, tetanus, emergency repair. Never press on the eye.",citation:[2]},{id:"endo-endogenous",type:"question",module:4,title:"Endogenous Endophthalmitis: Which Organism Is More Likely?",body:`**Often misdiagnosed at first** as uveitis or conjunctivitis. [5]

**Hosts:** diabetes, injection drug use and malignancy are the most common. **Sources:** liver, lung, heart valve, urinary tract and meninges. [3]

**Before the first dose if it causes no real delay:** 2 sets of blood cultures (positive in 56% of reported bacterial cases), urine culture, CBC, metabolic panel and liver tests. [3]

**Then find the source:** echocardiogram for [endocarditis](#/tree/infectious-endocarditis), abdominal imaging for liver abscess, chest imaging, lumbar puncture if [meningitis](#/tree/meningitis) is suspected. [3]

Klebsiella liver abscess: endophthalmitis occurs in about 4.5%, so ask every such patient about vision. [6]`,summary:"Blood cultures, then find the source. Intravitreal and systemic therapy.",safetyLevel:"critical",citation:[3,5,6],options:[{label:"Bacterial or not yet known",description:"Sepsis, liver abscess, endocarditis, injection drug use",next:"endo-bacterial",urgency:"critical"},{label:"Candida or mold likely",description:"Candidemia, central line, TPN, injection drug use, neutropenia, steroids",next:"endo-fungal",urgency:"urgent"}]},{id:"endo-bacterial",type:"result",module:4,title:"Endogenous Bacterial Endophthalmitis",body:`Most patients need both systemic and intravitreal antibiotics. [3]

**Empiric IV choice:** cover MRSA and streptococci with [vancomycin](#/drug/vancomycin/sepsis) and add gram-negative coverage that reaches the eye and fits the source, such as [ceftazidime](#/drug/ceftazidime/nosocomial meningitis). Narrow once cultures return. [2, 3]

**Reported outcomes are serious:** 24% lost the eye to evisceration or enucleation and 4% died. [3]

See [Sepsis](#/tree/sepsis) if unstable.`,recommendation:"Admit. IV broad-spectrum antibiotics after blood cultures, ophthalmology now for intravitreal antibiotics (with or without vitrectomy), and infectious disease consult. IV antibiotics alone are not enough.",confidence:"recommended",safetyLevel:"critical",summary:"Admit: cultures, IV antibiotics, intravitreal antibiotics, source control.",citation:[2,3]},{id:"endo-fungal",type:"result",module:4,title:"Candida or Mold in the Eye",body:`**Who to examine:** IDSA 2016 advises a dilated exam in the first week of candidemia treatment (after neutrophil recovery if neutropenic). The American Academy of Ophthalmology 2022 advises consultation for eye symptoms or signs rather than routine screening. [7, 8]

A patient with symptoms, or one who cannot report them, needs the exam.

**The regimens below are IDSA’s for adult Candida chorioretinitis.** They use an azole or liposomal amphotericin B, not an echinocandin. Macular involvement or vitritis adds an intravitreal antifungal given by ophthalmology; consider vitrectomy for vitritis. [7]

**Suspected mold:** infectious disease and ophthalmology choose therapy; do not rely on these Candida regimens.`,recommendation:"Admit. Ophthalmology and infectious disease together choose the antifungal, intravitreal injection and surgery. Draw blood cultures and remove an infected line.",treatment:{firstLine:{drug:"Fluconazole (susceptible isolate)",dose:"800 mg (12 mg/kg) load, then 400–800 mg (6–12 mg/kg) daily",route:"Per ID (IV or PO)",frequency:"Daily",duration:"At least 4–6 weeks",notes:"Adult. Check renal function and QT."},alternative:{drug:"Voriconazole (susceptible isolate)",dose:"400 mg (6 mg/kg) twice daily for 2 doses, then 300 mg (4 mg/kg) twice daily",route:"Load IV; then IV or PO",frequency:"Every 12 hours",duration:"At least 4–6 weeks",notes:"Adult. Check drug interactions and QT."},otherOption:{drug:"Liposomal amphotericin B (azole-resistant isolate)",dose:"3–5 mg/kg daily, with or without flucytosine 25 mg/kg 4 times daily",route:"IV (flucytosine PO)",frequency:"Daily",duration:"At least 4–6 weeks",notes:"Adult. Watch renal function, potassium and magnesium."},monitoring:"Repeated dilated eye exams until lesions resolve. Follow blood cultures to clearance."},confidence:"recommended",safetyLevel:"warning",summary:"Azole or liposomal amphotericin, plus intravitreal therapy for macula or vitritis.",citation:[7,8]}],c=a.length,f=["Recognize","Examine & Sort","After Surgery or Injury","From the Bloodstream"],h=[{num:1,text:"Endophthalmitis Vitrectomy Study Group. Results of the Endophthalmitis Vitrectomy Study. A randomized trial of immediate vitrectomy and of intravenous antibiotics for the treatment of postoperative bacterial endophthalmitis. Arch Ophthalmol. 1995;113(12):1479-1496. PMID: 7487614. https://pubmed.ncbi.nlm.nih.gov/7487614/"},{num:2,text:"Durand ML. Bacterial and Fungal Endophthalmitis. Clin Microbiol Rev. 2017;30(3):597-613. PMID: 28356323. https://pmc.ncbi.nlm.nih.gov/articles/PMC5475221/"},{num:3,text:"Jackson TL, Paraskevopoulos T, Georgalas I. Systematic review of 342 cases of endogenous bacterial endophthalmitis. Surv Ophthalmol. 2014;59(6):627-635. PMID: 25113611."},{num:4,text:"Barry P, Cordovés L, Gardner S. ESCRS Guidelines for Prevention and Treatment of Endophthalmitis Following Cataract Surgery. European Society of Cataract and Refractive Surgeons. https://www.escrs.org/media/uljgvpn1/english_2018_updated.pdf"},{num:5,text:"Jackson TL, Eykyn SJ, Graham EM, Stanford MR. Endogenous bacterial endophthalmitis: a 17-year prospective series and review of 267 reported cases. Surv Ophthalmol. 2003;48(4):403-423. PMID: 12850229."},{num:6,text:"Hussain I, Ishrat S, Ho DCW, et al. Endogenous endophthalmitis in Klebsiella pneumoniae pyogenic liver abscess: systematic review and meta-analysis. Int J Infect Dis. 2020;101:259-268. PMID: 33035676."},{num:7,text:"Pappas PG, Kauffman CA, Andes DR, et al. Clinical Practice Guideline for the Management of Candidiasis: 2016 Update by the Infectious Diseases Society of America. Clin Infect Dis. 2016;62(4):e1-e50. https://academic.oup.com/cid/article/62/4/e1/2462830"},{num:8,text:"Breazzano MP, Bond JB, Bearelly S, et al. American Academy of Ophthalmology Recommendations on Screening for Endogenous Candida Endophthalmitis. Ophthalmology. 2022;129(1):73-76. PMID: 34293405."}];export{c as ENDOPHTHALMITIS_NODE_COUNT,a as ENDOPHTHALMITIS_NODES,f as ENDOPHTHALMITIS_MODULE_LABELS,b as ENDOPHTHALMITIS_CRITICAL_ACTIONS,h as ENDOPHTHALMITIS_CITATIONS};
