import"./shared-qab3xfew.js";var i=[{text:"Dental pain plus airway, floor-of-mouth, trismus, dysphagia, or systemic toxicity is deep-space infection until proven otherwise",nodeId:"dp-deep-space"},{text:"Uncomplicated toothache/pulpitis usually needs analgesia and dental care, not automatic antibiotics",nodeId:"dp-pulpitis"},{text:"NSAID plus acetaminophen is first-line analgesia for most acute dental pain when safe",nodeId:"dp-analgesia"}],e=[{id:"dp-start",type:"info",module:1,title:"Dental Pain — Sick or Not Sick",body:`[Hub Steps Summary](#/info/dp-steps)

[Hub Stop / Pitfalls](#/info/dp-stop)

[Skip to the diagnosis list](#/node/dp-triage)

**First 60 seconds:**
- Airway: voice, drooling, stridor, tongue or floor-of-mouth elevation, neck swelling.
- Infection: fever, rigors, facial cellulitis, trismus, dysphagia, immunocompromise, diabetes, toxicity.
- Trauma: avulsion, fracture, luxation, alveolar injury, missing tooth fragments.
- Treat pain early: NSAID plus acetaminophen when safe; consider a [dental block](#/tree/dental-nerve-blocks).

Dental pain usually needs a dentist for the definitive treatment. In the ED, find airway or deep infection, control pain, avoid unnecessary antibiotics and opioids, and arrange follow-up.

**⚠️ DO NOT MISS**
1. **Ludwig angina or deep neck infection** — Clue: floor-of-mouth swelling, drooling, muffled voice, trismus, dysphagia · Rule out: airway assessment first, then CT neck with contrast when safe · [Consult](#/tree/deep-neck-infection/node/dni-ludwig)
2. **Acute coronary syndrome felt in the jaw** — Clue: jaw or tooth pain with no dental source, exertional, with dyspnea, sweating or nausea · Rule out: ECG and troponin · [STEMI](#/tree/stemi) · [NSTEMI](#/tree/nstemi)
3. **Necrotizing fasciitis of the face or neck** — Clue: pain out of proportion, crepitus, toxic appearance, rapid spread · Rule out: surgical consultation; do not wait for imaging · [Consult](#/tree/necrotizing-fasciitis/node/nf-head-neck)
4. **Cavernous sinus thrombosis** — Clue: spreading facial or orbital infection with eye movement or other cranial nerve signs · Rule out: CT or MR venography · [Consult](#/tree/sinusitis-complications/node/sinus-cst)
5. **Giant cell arteritis** — Clue: age 50 or older with jaw claudication, new headache or vision change · Rule out: ESR and CRP; treat at once if vision is threatened [10] · [Consult](#/tree/giant-cell-arteritis-pmr)
6. **Bleeding or infection after extraction** — Clue: bleeding that does not stop, anticoagulant use, fever or swelling after a procedure · Rule out: direct pressure and inspect the socket; vital signs and examination for spread · [Consult](#/tree/dental-extraction-complications/node/dec-bleeding)`,citation:[2,7,10,11],next:"dp-ask",calculatorLinks:[{kind:"tree",id:"dental-pain-hub",node:"dp-triage",label:"Skip to the diagnosis list"}],safetyLevel:"critical"},{id:"dp-ask",type:"info",module:2,title:"Dental Pain — Five Questions",body:`1. **Trouble breathing, swallowing or opening the mouth, or a hard floor of mouth?**
- Yes → **Spreading infection**

2. **Any swelling or pus at the tooth or gum?**
- Yes, and it is local → **Tooth and gum infection**
- Swelling spreading to the face, eye or neck → **Spreading infection**

3. **Recent injury or extraction?**
- Yes → **Injury or after a procedure**

4. **Does heat, cold or tapping one tooth cause the pain?**
- Yes, with no swelling → **Tooth pain without swelling**

5. **Is there no tooth that explains it?**
- Correct → **Pain from somewhere else**`,citation:[1,7],next:"dp-ddx"},{id:"dp-ddx",type:"info",module:2,title:"Dental Pain — Differential",body:`Grouped by what you find. Alphabetical within each group, not ranked. A patient can belong to more than one group.

## Spreading infection
- **Cavernous sinus thrombosis** — Clue: headache, fever, painful or restricted eye movement, proptosis · Rule out: CT or MR venography · [Consult](#/tree/sinusitis-complications/node/sinus-cst)
- **Deep space infection from a tooth** — Clue: facial or neck swelling, trismus, dysphagia, fever · Rule out: airway assessment, CT with contrast · [Consult](#/tree/odontogenic-infection/node/odi-severe)
- **Ludwig angina** — Clue: firm floor of mouth, raised tongue, drooling, muffled voice · Rule out: airway assessment before any scan · [Consult](#/tree/deep-neck-infection/node/dni-ludwig)
- **Necrotizing fasciitis** — Clue: pain out of proportion, crepitus, bullae, toxicity · Rule out: surgical consultation; do not wait for imaging · [Consult](#/tree/necrotizing-fasciitis/node/nf-head-neck)

## Tooth and gum infection
- **Local abscess** — Clue: periapical or periodontal: localized fluctuance or vestibular swelling · Rule out: exam for spread; tooth percussion · [Consult](#/tree/odontogenic-infection/node/odi-local)
- **Necrotizing gingivitis** — Clue: painful bleeding gums, punched-out papillae, foul breath · Rule out: gum exam; ask about immunocompromise · No consult yet — first steps: gentle cleaning, chlorhexidine rinse, analgesia and prompt dental care; add antibiotics for fever or spreading infection
- **Pericoronitis** — Clue: painful gum flap over a partly erupted molar, bad taste, mild trismus · Rule out: examine for trismus, dysphagia and floor-of-mouth signs · [Work it up](#/node/dp-pericoronitis)

## Tooth pain without swelling
- **Acetaminophen overuse** — Clue: repeated doses for days, several products · Rule out: add up every dose; acetaminophen level, AST, ALT, INR · [Consult](#/tree/acetaminophen)
- **Cracked tooth or exposed root** — Clue: sharp pain on biting or with cold, gum recession · Rule out: tap and inspect each tooth · No consult yet — first steps: cover exposed surfaces if possible, analgesia, dental follow-up
- **Pulpitis** — Clue: pain with heat, cold or sweets, caries or broken filling · Rule out: no swelling, fever or trismus · [Consult](#/tree/odontogenic-infection/node/odi-toothache)

## Injury or after a procedure
- **Avulsed tooth** — Clue: empty socket after a blow · Rule out: account for the tooth; chest film if aspiration is possible · [Consult](#/tree/dental-avulsion)
- **Bleeding after extraction** — Clue: oozing socket, anticoagulant or antiplatelet use · Rule out: inspect the socket after direct pressure · [Consult](#/tree/dental-extraction-complications/node/dec-bleeding)
- **Broken or loosened tooth** — Clue: fracture, mobility or displacement after trauma · Rule out: exam of every tooth and the alveolar ridge · [Consult](#/tree/dental-trauma)
- **Dry socket** — Clue: severe pain days after extraction, empty socket, foul taste · Rule out: exam for fever and spreading swelling · [Consult](#/tree/dental-extraction-complications/node/dec-dry-socket)
- **Jaw fracture** — Clue: trauma with malocclusion, trismus or numb lip · Rule out: jaw imaging · [Consult](#/tree/facial-fractures)

## Pain from somewhere else
- **Acute coronary syndrome** — Clue: exertional jaw pain, dyspnea, sweating, risk factors · Rule out: ECG and troponin · [STEMI](#/tree/stemi) · [NSTEMI](#/tree/nstemi)
- **Ear infection** — Clue: ear pain, discharge, mastoid tenderness · Rule out: otoscopy and mastoid exam · [Consult](#/tree/ear-infection)
- **Giant cell arteritis** — Clue: age 50 or older, jaw claudication, headache, vision change · Rule out: ESR and CRP · [Consult](#/tree/giant-cell-arteritis-pmr)
- **Herpes zoster** — Clue: burning pain in one nerve territory, may come before the rash · Rule out: look in the mouth and on the face for vesicles · [Consult](#/tree/herpes-zoster)
- **Salivary stone or parotitis** — Clue: swelling and pain with meals · Rule out: palpate the ducts and glands · [Consult](#/tree/sialolithiasis)
- **Sinusitis** — Clue: upper tooth pain with nasal symptoms · Rule out: exam; upper teeth normal · [Consult](#/tree/sinusitis-complications)
- **TMJ disorder or jaw dislocation** — Clue: pain at the joint, clicking, or a jaw locked open · Rule out: palpate the joint, watch the bite · [Consult](#/tree/tmj-disorder)
- **Trigeminal neuralgia** — Clue: brief electric pain set off by touch or chewing · Rule out: normal dental and neurologic exam · [Consult](#/tree/trigeminal-neuralgia)`,citation:[1,5,7,8,10,11],next:"dp-workup"},{id:"dp-workup",type:"info",module:2,title:"Dental Pain — Workup",body:`**For everyone**
- Vital signs and immune risk (diabetes, immunosuppression).
- Look at all four quadrants, gums, floor of mouth, uvula, tonsils, neck and facial symmetry.
- Tap the suspect tooth, check mobility, feel for fluctuance, look for a draining sinus, caries or fracture.
- Add up all pain and cold medicines taken. More than 4 g of acetaminophen a day, or 100 mg/kg a day if that is less: acetaminophen level, AST, ALT, INR. [16,17]
- Well adult with a simple toothache: no blood tests or CT are needed.

**By group**

| Finding | Add |
|---|---|
| Spreading infection or toxic appearance | CBC, CRP, chemistry, blood cultures, CT neck and face with contrast when the airway is safe |
| Trauma | Dental films or CT face; chest film for a missing tooth or fragment |
| Pain on biting without swelling | Periapical film |
| Bleeding after extraction | Medication list, CBC, coagulation tests when on anticoagulants or bleeding does not stop |
| Swelling and pain with meals | Ultrasound of the salivary gland; CT if ultrasound is negative and a stone is still suspected [14,15] |
| No tooth explains the pain | ECG and troponin, ESR and CRP, ear, sinus, joint and salivary gland exam |

**What results mean**
- Fever, neck swelling, dyspnea, dysphagia, trismus, leukocytosis or raised CRP favor admission [7].
- A normal white count does not exclude a deep infection.
- A normal dental exam with jaw pain means look elsewhere, starting with the heart.
- Nothing dangerous found and the patient is well: [negative workup](#/node/dp-negative).`,citation:[1,7,14,15,16,17],next:"dp-triage"},{id:"dp-negative",type:"result",module:2,title:"Negative Workup — Observe or Discharge",body:`**Observe or admit**
- Any airway sign, trismus, dysphagia, spreading swelling, fever or abnormal vital sign.
- Cannot drink, pain not controlled, or immunocompromised with infection.
- Jaw pain without a dental source until the heart has been assessed.

**Discharge only when**
- No airway, deep-space or systemic signs, and pain is controlled enough to drink.
- None of the diagnoses on the DO NOT MISS list fits.
- A dentist is arranged, ideally within a few days.

**Return precautions**
Return now for fever, worse or neck swelling, trouble swallowing or breathing, drooling, voice change, trouble opening the mouth, eye swelling or vision change, chest pain, or bleeding that does not stop.`,citation:[1,2,7],recommendation:"Discharge only with no airway, deep-space or systemic signs, pain controlled enough to drink, and dental follow-up arranged.",safetyLevel:"warning",confidence:"recommended"},{id:"dp-triage",type:"question",module:3,title:"Dental Pain — What Fits Best?",body:"Start with the most dangerous diagnosis that fits. Examine or image to rule it out, keep testing, or confirm and treat. If ruled out, come back and work the next one.",citation:[1,7],options:[{label:"Drooling, muffled voice, firm floor of mouth",description:"Ludwig angina or deep neck infection",next:"dp-deep-space",urgency:"critical"},{label:"Fever, facial cellulitis, trismus or dysphagia",description:"Spreading tooth infection",next:"dp-systemic-infection",urgency:"critical"},{label:"Tooth knocked out, broken or loose",description:"Dental trauma",next:"dp-trauma",urgency:"urgent"},{label:"Local fluctuant swelling, no airway signs",description:"Local abscess",next:"dp-local-abscess",urgency:"urgent"},{label:"Toothache with hot or cold, no swelling",description:"Pulpitis",next:"dp-pulpitis"},{label:"Gum flap over a back molar",description:"Pericoronitis",next:"dp-pericoronitis"},{label:"Severe socket pain after extraction",description:"Dry socket",next:"dp-dry-socket"},{label:"No tooth explains the pain",description:"Heart, artery, nerve, ear, sinus, joint or gland",next:"dp-mimics",urgency:"urgent"},{label:"Bleeding after extraction or another cause",description:"Differential by findings, with consult links",next:"dp-ddx"},{label:"Not sure which emergency fits",description:"Screen the time-critical features",next:"dp-exclusions",urgency:"critical"},{label:"Stable, needs pain treatment and reassessment",description:"Exam, analgesia, block, then reassess",next:"dp-rescue"},{label:"None of these fit, stable: well-appearing, no red flags",description:"Observe or discharge criteria",next:"dp-negative"}],safetyLevel:"critical"},{id:"dp-exclusions",type:"question",module:3,title:"Time-Critical Exclusions - Pick the Best Fit",body:"Choose the most dangerous finding first. You can return after the immediate action.",options:[{label:"Drooling, muffled voice, stridor, floor-of-mouth firmness/elevation, tongue elevation, severe neck swelling",description:"Ludwig angina / airway-threat odontogenic infection",next:"dp-deep-space",urgency:"critical"},{label:"Fever, facial cellulitis, trismus, dysphagia, systemic toxicity, immunocompromised/diabetes",description:"Spreading odontogenic infection",next:"dp-systemic-infection",urgency:"critical"},{label:"Tooth avulsion, fracture, luxation, missing fragment, alveolar injury",description:"Dental trauma pathway",next:"dp-trauma",urgency:"urgent"},{label:"Localized fluctuance or vestibular swelling without airway signs",description:"Localized abscess needing drainage/dental source control",next:"dp-local-abscess",urgency:"urgent"},{label:"Severe toothache to hot/cold/sweet, caries, no swelling/systemic signs",description:"Pulpitis / periapical pain",next:"dp-pulpitis"},{label:"Posterior molar gum flap, pericoronal swelling, bad taste, mild trismus",description:"Pericoronitis / periodontal infection",next:"dp-pericoronitis"},{label:"Post-extraction severe socket pain, exposed bone, foul taste, no systemic toxicity",description:"Alveolar osteitis / dry socket",next:"dp-dry-socket"},{label:"No dental source or facial pain mimic suspected",description:"Reassess for sinus/ear/TMJ/cardiac/neuralgia mimics",next:"dp-mimics",urgency:"urgent"}],citation:[1,2,5,7],summary:"Airway/deep space, systemic infection, trauma, abscess, pulpitis, pericoronitis, dry socket, and mimics are the first split.",safetyLevel:"critical"},{id:"dp-deep-space",type:"result",module:3,title:"Airway-Threat / Deep-Space Odontogenic Infection",body:`Open [Deep Neck Infection](#/tree/deep-neck-infection).

**Next 5 minutes:** sit upright, airway equipment and experienced help early, ENT/OMFS/anesthesia as local resources allow, IV access, broad IV antibiotics, CT neck/face with contrast only when stable enough and after airway risk is addressed. Ludwig angina and deep neck infection can deteriorate quickly.

**Danger signs:** drooling, stridor, muffled voice, dysphagia, tongue elevation, firm floor of mouth, marked trismus, toxic appearance, rapidly progressive swelling.`,recommendation:"Airway plan comes before scanner plan when odontogenic infection threatens the floor of mouth or neck.",citation:[7,9],safetyLevel:"critical",confidence:"definitive"},{id:"dp-systemic-infection",type:"result",module:3,title:"Spreading Infection / Systemic Involvement",body:`**Treat as infection with source-control needs.**

Find the source tooth, assess spread, give analgesia, start antibiotics when systemic involvement or spreading cellulitis is present, and arrange urgent dental/OMFS follow-up or admission. Immunocompromised, diabetic, toxic, trismus/dysphagia, or rapidly progressive swelling patients need lower threshold for imaging, IV antibiotics, and admission.

**ED pitfall:** antibiotics alone do not fix the source. The patient needs drainage, extraction, root canal, or dental procedure when indicated.`,recommendation:"Systemic or spreading odontogenic infection gets antibiotics plus source-control planning.",citation:[1,7],safetyLevel:"critical",confidence:"recommended"},{id:"dp-trauma",type:"result",module:3,title:"Dental Trauma / Missing Tooth Fragment",body:`Open [Dental Trauma](#/tree/dental-trauma) or [Dental Avulsion](#/tree/dental-avulsion).

**Next steps:** account for all teeth/fragments, protect avulsed permanent tooth, do not reimplant primary teeth, assess alveolar fracture, tetanus when indicated, control bleeding, splint/refer per injury type.

If a tooth or fragment is missing and aspiration is plausible, obtain chest imaging.`,recommendation:"Trauma follows time-sensitive tooth-preservation rules, especially permanent avulsion.",citation:[5],safetyLevel:"critical",confidence:"definitive"},{id:"dp-local-abscess",type:"result",module:3,title:"Localized Dental Abscess",body:`**Localized swelling without systemic toxicity or airway/deep-space signs.**

Priorities: analgesia, consider drainage if fluctuant and within ED skill/resources, dental source-control referral, and antibiotics only when guideline-supported: systemic involvement, spreading cellulitis, immunocompromise, or when definitive dental care is not immediately available for selected abscess scenarios.

Common adult options when antibiotics are indicated include amoxicillin or penicillin VK; broaden/adjust for allergy, severe infection, recent antibiotics, or local protocol.

Doses and facial spaces: [Odontogenic Infection](#/tree/odontogenic-infection).`,recommendation:"Drain/source control and dental follow-up matter more than reflex antibiotics.",citation:[1,2],safetyLevel:"warning",confidence:"recommended"},{id:"dp-pulpitis",type:"result",module:3,title:"Pulpitis / Uncomplicated Toothache",body:`**Typical pattern:** severe tooth pain with hot/cold/sweet, caries or broken filling, no facial swelling, no fever, no trismus, no systemic signs.

ADA guidance recommends against routine systemic antibiotics for symptomatic irreversible pulpitis or symptomatic apical periodontitis in immunocompetent adults when there is no systemic involvement. Treat pain and arrange definitive dental care.

Open [Dental Trauma](#/tree/dental-trauma) only if fracture/trauma is part of the story.`,recommendation:"Analgesia plus dental care, not automatic antibiotics, for uncomplicated pulpitis.",citation:[1,2],safetyLevel:"warning",confidence:"definitive"},{id:"dp-pericoronitis",type:"result",module:3,title:"Pericoronitis / Periodontal Infection",body:`Posterior molar pain with inflamed operculum, food trapping, bad taste, and local swelling often needs irrigation, analgesia, oral hygiene instructions, and dental follow-up. Antibiotics are reserved for systemic involvement, spreading cellulitis, immunocompromise, or significant trismus/deep-space concern.

Escalate if trismus, dysphagia, floor-of-mouth findings, fever, or mandibular swelling suggests spread beyond a local process.`,recommendation:"Local care and dental follow-up first; escalate for spread or systemic illness.",citation:[1],safetyLevel:"warning",confidence:"recommended"},{id:"dp-dry-socket",type:"result",module:3,title:"Alveolar Osteitis / Dry Socket",body:`Severe pain 2-3 days after extraction, empty socket/exposed bone, foul taste, and minimal swelling usually suggests dry socket rather than spreading infection.

ED care is analgesia, gentle irrigation if debris, avoid aggressive curettage, and dental/oral surgery follow-up for medicated dressing. Antibiotics are not routine unless cellulitis, fever, immunocompromise, or deep infection signs are present.`,recommendation:"Treat pain and arrange dental dressing/source care; do not use antibiotics for dry socket alone.",citation:[2,8],safetyLevel:"warning",confidence:"recommended"},{id:"dp-mimics",type:"info",module:3,title:"Dental Pain Mimics",body:`**If the teeth do not explain the pain, widen the search:**
- Maxillary sinusitis: upper tooth pain with sinus symptoms.
- Otitis media/externa, mastoiditis.
- TMJ dysfunction.
- Trigeminal neuralgia: electric, brief, triggerable pain.
- Herpes zoster before rash.
- Acute coronary syndrome: exertional jaw or tooth pain with dyspnea, sweating, nausea or risk factors. ECG and troponin. [STEMI](#/tree/stemi) · [NSTEMI](#/tree/nstemi) [11]
- Giant cell arteritis: age 50 or older with jaw claudication, new headache, scalp tenderness or vision change. ESR and CRP now; treat at once if vision is threatened. [Giant Cell Arteritis](#/tree/giant-cell-arteritis-pmr) [10,13]

**Read the ECG:**
- ST elevation: treat as STEMI. [STEMI](#/tree/stemi)
- Inferior ST elevation: also record right-sided leads V3R and V4R. [12]
- No ST elevation does not exclude acute coronary syndrome: repeat the ECG and troponin. [NSTEMI](#/tree/nstemi) [11]

Open [Chest Pain Hub](#/tree/chest-pain-hub), [Trigeminal Neuralgia](#/tree/trigeminal-neuralgia), or [Ear Infection](#/tree/ear-infection) when the findings fit.`,citation:[10,11,12,13],next:"dp-rescue",summary:"No tooth explains it: exclude heart and artery causes, then sinus, ear, joint, nerve and zoster.",safetyLevel:"critical"},{id:"dp-rescue",type:"info",module:4,title:"Rescue / Initial Bundle + Reassess",body:`**Default ED dental pain bundle:**
- Visualize all quadrants, gingiva, floor of mouth, uvula, tonsils, neck, and facial symmetry.
- Percuss culprit tooth, check mobility, look for vestibular fluctuance, draining sinus, caries/fracture.
- Vitals and immune risk.
- Analgesia: NSAID plus acetaminophen when safe; consider local dental block.
- Avoid opioid-first strategy.
- Antibiotics only when indicated by systemic/spreading infection or selected abscess scenario without timely dental care.
- Give a concrete dental follow-up plan.

Reassess pain, oral intake, swelling trajectory, and airway/deep-space signs before discharge.`,citation:[1,2],next:"dp-analgesia",summary:"Exam, analgesia, block, selective antibiotics, and concrete dental follow-up.",safetyLevel:"warning"},{id:"dp-analgesia",type:"info",module:4,title:"Analgesia / Dental Block Strategy",body:`For most adolescents/adults, ADA guidance supports NSAIDs, alone or with acetaminophen, as first-line acute dental pain therapy when there are no contraindications. Consider renal disease, GI bleed risk, anticoagulation, pregnancy, liver disease, heavy alcohol use, total acetaminophen dose, and age/frailty.

**ED tools:** inferior alveolar, mental, infraorbital, posterior superior alveolar, or local infiltration blocks can be high-yield. Use local anesthetic dose limits and aspirate before injection.

**Opioids:** reserve for narrow rescue situations after nonopioid and block strategy, with short duration and risk review.`,citation:[2],next:"dp-reassess",summary:"NSAID/APAP first-line when safe; dental blocks are high-yield; opioids are rescue only.",safetyLevel:"warning"},{id:"dp-reassess",type:"question",module:4,title:"Reassess After Analgesia / Initial Care",body:"Recheck airway, oral intake, swelling, fever, and pain control.",options:[{label:"Airway signs, systemic toxicity, rapid spread, severe trismus/dysphagia",description:"Return to time-critical exclusions",next:"dp-exclusions",urgency:"critical"},{label:"Stable but abscess/spread/trauma requires imaging or specialist plan",description:"Use imaging/consult strategy",next:"dp-imaging"},{label:"Pain controlled, no red flags, dental plan secured",description:"Disposition checklist",next:"dp-disposition"}],citation:[1,2,7],summary:"Disposition depends on airway, infection spread, pain control, and dental follow-up."},{id:"dp-imaging",type:"info",module:5,title:"Imaging / Consult Strategy",body:`**Image selectively:**
- **CT neck/face with contrast:** deep-space infection, trismus/dysphagia, toxic/systemic patient, orbital involvement, rapidly progressive swelling, unclear extent.
- **Panorex/dental films:** dental service dependent, fracture/root/periapical planning when available.
- **CT face:** significant trauma, alveolar/maxillofacial fracture, embedded tooth fragment.
- **CXR:** missing tooth/tooth fragment with aspiration concern.

**Consults:** OMFS/dentistry for source control, ENT/anesthesia for airway-risk infections, ophthalmology if orbital spread.`,citation:[5,7],next:"dp-disposition",summary:"CT for deep infection/trauma extent, CXR for missing fragment aspiration, consult for source control.",safetyLevel:"warning"},{id:"dp-disposition",type:"question",module:6,title:"Disposition",body:"Disposition depends on airway, spread, systemic illness, immune risk, pain control, and dental access.",options:[{label:"Airway risk, deep-space infection, sepsis, orbital spread, toxic/immunocompromised, uncontrolled pain or intake failure",description:"Admit/transfer/specialty pathway",next:"dp-dispo-admit",urgency:"critical"},{label:"Localized abscess/cellulitis needing urgent dental source control",description:"Urgent dental/OMFS follow-up",next:"dp-dispo-urgent"},{label:"Uncomplicated pulpitis/toothache, pain controlled, no red flags",description:"Discharge checklist",next:"dp-dispo-discharge"}],citation:[1,2,7],summary:"Admit danger signs. Urgent dental follow-up for source control. Discharge only low-risk, controlled pain."},{id:"dp-dispo-admit",type:"result",module:6,title:"Admit / Transfer / Specialty",body:"Admit, transfer, or emergently consult for airway-risk findings, Ludwig/deep neck infection, sepsis, orbital spread, rapidly progressive swelling, immunocompromise/diabetes with significant infection, inability to tolerate PO, failed outpatient therapy, or need for operative drainage/source control.",recommendation:"Dangerous odontogenic infection needs airway-aware admission and source control.",citation:[7,9],safetyLevel:"critical",confidence:"definitive"},{id:"dp-dispo-urgent",type:"result",module:6,title:"Urgent Dental / OMFS Follow-Up",body:"Use urgent follow-up for localized abscess/cellulitis without airway/systemic toxicity, fracture without emergent features, or pain requiring definitive dental procedure. Give specific follow-up timing, antibiotic rationale if prescribed, analgesic schedule, and return precautions for spread or airway symptoms.",recommendation:"Every dental pain discharge needs a definitive dental-care destination, not just medication.",citation:[1,2],safetyLevel:"warning",confidence:"recommended"},{id:"dp-dispo-discharge",type:"result",module:6,title:"Discharge Checklist",body:`Discharge only when no airway/deep-space/systemic red flags, pain is controlled enough for PO, diagnosis is low-risk, and dental follow-up is realistic.

**Return now for:** fever, worse swelling, neck swelling, trouble swallowing, drooling, voice change, breathing difficulty, trismus, eye swelling/vision change, inability to drink, uncontrolled pain, or rapidly worsening symptoms.`,recommendation:"Document no deep-space signs, analgesia plan, antibiotic indication if used, and dental follow-up instructions.",citation:[1,2],safetyLevel:"warning",confidence:"recommended",next:"dp-negative"}],n=e.length,t=["Sick Check","Ask and Work Up","Rule In or Out","Rescue and Reassess","Imaging","Disposition"],a=[{num:1,text:"Lockhart PB, Tampi MP, Abt E, et al. Evidence-based clinical practice guideline on antibiotic use for the urgent management of pulpal- and periapical-related dental pain and intraoral swelling: a report from the American Dental Association. J Am Dent Assoc. 2019;150(11):906-921. PMID 31668170. https://pmc.ncbi.nlm.nih.gov/articles/PMC8270006/"},{num:2,text:"Carrasco-Labra A, Polk DE, Urquhart O, et al. Evidence-based clinical practice guideline for the pharmacologic management of acute dental pain in adolescents, adults, and older adults. J Am Dent Assoc. 2024;155(2). PMID 38325969. https://pmc.ncbi.nlm.nih.gov/articles/PMC10919895/"},{num:5,text:"Bourguignon C, Cohenca N, Lauridsen E, et al. International Association of Dental Traumatology guidelines for the management of traumatic dental injuries: 1. Fractures and luxations. Dent Traumatol. 2020;36(4):314-330. PMID 32475015."},{num:7,text:"Alotaibi N, Cloutier L, Khaldoun E, Bois E, Chirat M, Salvan D. Criteria for admission of odontogenic infections at high risk of deep neck space infection. Eur Ann Otorhinolaryngol Head Neck Dis. 2015;132(5):261-264. PMID 26347337."},{num:8,text:"Daly BJ, Sharif MO, Jones K, Worthington HV, Beattie A. Local interventions for the management of alveolar osteitis (dry socket). Cochrane Database Syst Rev. 2022;9(9):CD006968. PMID 36156769."},{num:9,text:"Sakkas A, Weiss C, Zink W, et al. Airway management of orofacial infections originating in the mandible. J Pers Med. 2023;13(6):950. PMID 37373939. https://pmc.ncbi.nlm.nih.gov/articles/PMC10304000/"},{num:10,text:"Ponte C, Grayson PC, Robson JC, et al. 2022 American College of Rheumatology/EULAR classification criteria for giant cell arteritis. Ann Rheum Dis. 2022;81(12):1647-1653. PMID 36351706."},{num:11,text:"Gulati M, Levy PD, Mukherjee D, et al. 2021 AHA/ACC/ASE/CHEST/SAEM/SCCT/SCMR Guideline for the Evaluation and Diagnosis of Chest Pain. Circulation. 2021;144(22):e368-e454. PMID: 34709879."},{num:12,text:"Thygesen K, Alpert JS, Jaffe AS, et al. Fourth Universal Definition of Myocardial Infarction (2018). Circulation. 2018;138(20):e618-e651. PMID: 30571511."},{num:13,text:"Maz M, Chung SA, Abril A, et al. 2021 American College of Rheumatology/Vasculitis Foundation Guideline for the Management of Giant Cell Arteritis and Takayasu Arteritis. Arthritis Rheumatol. 2021;73(8):1349-1365. PMID: 34235884."},{num:14,text:"Kim DH, Kang JM, Kim SW, et al. Utility of ultrasonography for diagnosis of salivary gland sialolithiasis: a meta-analysis. Laryngoscope. 2022;132(9):1785-1791. PMID: 35043982."},{num:15,text:"Thomas WW, Douglas JE, Rassekh CH. Accuracy of ultrasonography and computed tomography in the evaluation of patients undergoing sialendoscopy for sialolithiasis. Otolaryngol Head Neck Surg. 2017;156(5):834-839. PMID: 28457224."},{num:16,text:"Fox EJ, Dalton AM, Mullins ME, et al. Out-of-hospital assessment and triage of paracetamol (acetaminophen) exposure in the United States and Canada: a consensus guideline. Clin Toxicol (Phila). 2025;63(5):348-352. PMID: 40047505."},{num:17,text:"Dart RC, Mullins ME, Matoushek T, et al. Management of acetaminophen poisoning in the US and Canada: a consensus statement. JAMA Netw Open. 2023;6(8):e2327739. PMID: 37552484."}];export{n as DENTAL_PAIN_HUB_NODE_COUNT,e as DENTAL_PAIN_HUB_NODES,t as DENTAL_PAIN_HUB_MODULE_LABELS,i as DENTAL_PAIN_HUB_CRITICAL_ACTIONS,a as DENTAL_PAIN_HUB_CITATIONS};
