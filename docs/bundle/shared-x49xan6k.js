var b=[{text:"Voice change, drooling, stridor or a raised tongue: secure the airway plan before imaging or a supine scan",nodeId:"fs-airway-entry"},{text:"Diabetes, ketoacidosis or immunocompromise with facial swelling: look at the turbinates and palate, and test cheek sensation",nodeId:"fs-mucor-entry"},{text:"Suspected mucormycosis: start liposomal amphotericin B and call ENT now. Do not wait for biopsy",nodeId:"fs-mucor-verdict"},{text:"Swollen eye: lift the lid and test vision, pupils, eye movement and proptosis every time",nodeId:"fs-eye-entry"},{text:"Doughy forehead swelling with headache or fever: image for frontal bone infection and intracranial spread",nodeId:"fs-pott-verdict"}],a=[{id:"fs-start",type:"info",module:1,title:"Facial Swelling: Sick Check First",body:`[Steps Summary](#/info/fs-steps) | [Stop / Pitfalls](#/info/facial-swelling-hub-stop) | [Differential by location](#/info/fs-ddx) | [Skip to the location list](#/node/fs-triage)

**Four threats before the differential:**
1. **Airway.** Voice change, drooling, stridor, raised tongue, trismus. Keep them upright. [1,2]
2. **Anaphylaxis.** Swelling with hives, wheeze, vomiting or low blood pressure: epinephrine IM now. [3]
3. **Mucormycosis.** Diabetes, ketoacidosis or immunocompromise with facial pain, swelling, numbness or eye signs. [4,5]
4. **Sight.** Painful or limited eye movement, proptosis, falling vision. [6]

**Every patient, 60 seconds:** lift the lids (no pressure on the eye after an injury), look in the nose and at the palate, feel the floor of the mouth, tap the teeth, press the forehead, test cheek sensation.

**Glucose on everyone** with a facial infection.`,citation:[1,2,3,4,5,6],next:"fs-cantmiss",summary:"Airway, anaphylaxis, mucor, sight. Then sort by where the face is swollen.",safetyLevel:"critical"},{id:"fs-cantmiss",type:"info",module:1,title:"Can't Miss: Clue and Test",body:`[Skip to the location list](#/node/fs-triage)

- **[Deep neck infection](#/node/fs-deepneck-verdict):** raised tongue, voice change, trismus. Airway first, then contrast CT. [1]
- **[Anaphylaxis](#/node/fs-anaphylaxis-verdict):** hives, wheeze, vomiting, shock. Bedside diagnosis: no test rules it out in time. [3]
- **[Mucormycosis](#/node/fs-mucor-entry):** high-risk host, numb cheek, pale or black tissue. Nasal endoscopy and contrast MRI. One clean CT does not clear it. [4,8]
- **[Orbital cellulitis](#/node/fs-orbital-verdict):** pain or limits with eye movement, proptosis. Full eye exam, then contrast CT. [6,12]
- **[Cavernous sinus thrombosis](#/node/fs-cst-verdict):** cranial nerve palsy, both eyes, severe headache. MRI with MR venography. [13]
- **[Orbital compartment syndrome](#/node/fs-ocs-verdict):** tense orbit after injury. Vision, pupil and eye pressure (no pressure check if an open globe is possible), not a scan. [14]
- **[Pott puffy tumor](#/node/fs-pott-verdict):** doughy forehead. Contrast CT. [12,17]
- **[Necrotizing infection](#/node/fs-nf-verdict):** pain beyond the redness, crepitus. Surgical look, not a scan. [19]
- **[Septal hematoma](#/node/fs-septal-verdict):** boggy septum after a blow. Look and press. [18]
- **[SVC syndrome](#/node/fs-svc-verdict):** neck veins, worse lying flat. Contrast CT chest. [31]
- **[Preeclampsia](#/node/fs-preeclampsia-verdict):** pregnant or recently delivered. Blood pressure, then labs. [32]`,citation:[1,3,4,6,8,12,13,14,17,18,19,31,32],next:"fs-history",summary:"Eleven dangerous causes, the clue for each and how to rule it out.",safetyLevel:"critical"},{id:"fs-history",type:"info",module:1,title:"Five Questions That Sort It",body:`[Skip to the location list](#/node/fs-triage)

**1. How fast?**
- Minutes to hours: anaphylaxis, angioedema, bleeding.
- Days: infection.
- Weeks: tumor, SVC syndrome, kidney, thyroid.

**2. Hot, itchy or neither?**
- Hot and tender: infection.
- Itchy: allergy or contact dermatitis.
- Neither: angioedema, SVC syndrome, kidney, thyroid. [2] No heat or fever does not clear mucormycosis or a neutropenic patient.

**3. Who is the patient?**
- Diabetes, ketoacidosis, neutropenia, transplant, steroids: mucormycosis. [4,5]
- ACE inhibitor or family history: bradykinin angioedema. [2]
- Pregnant or recently delivered: preeclampsia.
- Cancer or a central line: SVC syndrome. [31]
- New drug with fever and rash: DRESS. [34]

**4. What came first?**
- Toothache, a cold or sinusitis, a blow, a nostril pustule, or swelling with meals.

**5. What does the exam show?**
- **Cheek:** numb means nerve: mucor or fracture.
- **Mouth:** opening, floor, each tooth, palate.
- **Eye:** vision, pupils, movement, proptosis.
- **Jaw angle:** hidden means parotid. Still felt means node or jaw. [23]
- **Forehead:** doughy means Pott puffy tumor. [17]`,citation:[2,4,5,17,23,31,34],next:"fs-triage",summary:"Speed, heat or itch, host, what came first, exam.",safetyLevel:"warning"},{id:"fs-triage",type:"question",module:2,title:"Where Is the Swelling?",body:`Check the first row for **every** patient, then pick the place. Open **Face Map** to tap the spot and see its differential.

No validated score exists for facial swelling. These branches use location, host and bedside findings.`,options:[{label:"High-risk host: diabetes, ketoacidosis, neutropenia, transplant or steroids",description:"Any facial pain, swelling, numbness or eye sign. Mucor check first",next:"fs-mucor-entry",urgency:"critical"},{label:"Lips, tongue or floor of mouth",description:"Anaphylaxis, angioedema, Ludwig angina",next:"fs-airway-entry",urgency:"critical"},{label:"Around the eye",description:"Orbital vs preseptal cellulitis, cavernous sinus, tear sac",next:"fs-eye-entry",urgency:"critical"},{label:"Forehead",description:"Pott puffy tumor, frontal sinus",next:"fs-forehead-entry",urgency:"critical"},{label:"Nose or central face",description:"Septal hematoma or abscess, furuncle, mucor",next:"fs-nose-entry",urgency:"urgent"},{label:"Cheek or upper lip",description:"Dental space, cellulitis, sinus, necrotizing infection",next:"fs-cheek-entry",urgency:"urgent"},{label:"In front of the ear or jaw angle",description:"Parotitis, mumps, stone, tumor",next:"fs-parotid-entry",urgency:"urgent"},{label:"Lower jaw or under the chin",description:"Dental and deep neck infection, gland, node",next:"fs-jaw-entry",urgency:"urgent"},{label:"Ear or behind it",description:"Mastoiditis, necrotizing otitis externa, hematoma",next:"fs-ear-entry",urgency:"urgent"},{label:"Whole face or both sides",description:"Allergy, angioedema, SVC, kidney, pregnancy, drug reaction",next:"fs-diffuse-entry",urgency:"urgent"},{label:"After an injury",description:"Fracture, orbital pressure, septal or ear hematoma",next:"fs-trauma-entry",urgency:"urgent"},{label:"Nothing fits yet",description:"Support, reassess, image, decide",next:"fs-rescue",urgency:"routine"}],citation:[1,4],summary:"High-risk host first, then location.",safetyLevel:"critical"},{id:"fs-mucor-entry",type:"question",module:2,title:"High-Risk Host: Mucor Check",body:`**Look and touch now:**
- **Nose:** pale, dusky or black turbinate. Early mucosa can be pale or swollen before it turns black. [7]
- **Palate:** ulcer, discoloration or eschar.
- **Cheek:** numb or tingling below the eye. [7]
- **Eye:** ptosis, limited movement, proptosis, vision loss. [4]
- **Mind:** headache, confusion.

**A missing eschar does not clear the patient.** It can come late. Open **Mucor Screen** for the checklist.

Check glucose, ketones, pH and neutrophils.`,options:[{label:"Any numbness, pale or black tissue, or eye sign",description:"Treat as mucormycosis until ruled out",next:"fs-mucor-verdict",urgency:"critical"},{label:"Pain or swelling only, exam clean",description:"ENT endoscopy and imaging before you clear it",next:"fs-mucor-watch",urgency:"urgent"},{label:"Clear other cause and normal nose, palate, sensation and eye",description:"Go back and sort by location",next:"fs-triage",urgency:"routine"}],citation:[4,5,7],summary:"At-risk host plus numbness, discolored tissue or an eye sign means treat as mucor.",safetyLevel:"critical"},{id:"fs-mucor-verdict",type:"result",module:2,title:"Suspected Mucormycosis: Act Now",body:`Open [Mucormycosis (Mucor Sinusitis)](#/tree/mucormycosis).

**In parallel, in the next hour:**
- [Liposomal amphotericin B](#/drug/amphotericin-b/mucormycosis). Check the product name: conventional amphotericin at this dose can kill.
- **Broad IV antibiotics as well until bacterial infection is excluded.** Amphotericin does not treat bacterial orbital cellulitis: [orbital doses](#/tree/orbital-cellulitis/node/orbital-treatment).
- **Any eye sign:** ophthalmology now.
- **ENT now** for endoscopy, biopsy and debridement.
- Correct ketoacidosis: [DKA](#/tree/dka).
- MRI with contrast if it does not delay treatment; CT if that is what you have.

The guideline strongly recommends immediate treatment, early complete surgery and transfer to the highest level of care. [4]

**Voriconazole [5] and echinocandins [4] do not cover it.**`,recommendation:"Start liposomal amphotericin B and broad IV antibiotics, call ENT for debridement tonight, correct the acidosis. Do not wait for biopsy.",citation:[4,5,39],treatment:{firstLine:{drug:"Liposomal amphotericin B",dose:"5 to 10 mg/kg (10 mg/kg if the brain is involved)",route:"IV",frequency:"Every 24 hours",duration:"Per infectious disease",notes:"ECMM 2019 guideline dose. Off-label for mucormycosis in the US. Liposomal product only."},monitoring:"Creatinine, potassium and magnesium every day."},safetyLevel:"critical",confidence:"recommended"},{id:"fs-mucor-watch",type:"result",module:2,title:"High-Risk Host, Clean Exam: Not Cleared Yet",body:`Open [Mucormycosis](#/tree/mucormycosis) for the suspicious-but-no-eschar branch.

- **ENT endoscopy today.** The guideline strongly recommends imaging, then endoscopy if sinusitis is present, in a diabetic with facial pain. [4]
- **Contrast MRI** is the better test for early soft-tissue invasion. CT can look like ordinary sinusitis. [7,8]
- Repeat the nose, palate, sensation and eye exam in the department.
- Do not send home on oral antibiotics for "sinusitis" while mucor is still open.`,recommendation:"ENT endoscopy and imaging today. Keep mucor on the list until both are clean.",citation:[4,7,8],next:"fs-reassess",safetyLevel:"critical",confidence:"recommended"},{id:"fs-airway-entry",type:"question",module:2,title:"Lips, Tongue or Floor of Mouth",body:`**Upright, oxygen, airway team and difficult-airway plan first** if there is voice change, stridor, drooling or fast progression.

**Then separate three:**
- **Histamine:** hives, itch, wheeze, vomiting, low blood pressure. [3]
- **Bradykinin:** no itch or hives. ACE inhibitor, recent tPA, or family history. Epinephrine, steroids and antihistamines often fail. [2]
- **Infection:** fever, pain, hard floor of mouth, tongue pushed up. [1]

If you cannot tell histamine from bradykinin and the patient is sick, **treat as anaphylaxis first.**`,options:[{label:"Hives, wheeze, vomiting or shock",description:"Anaphylaxis",next:"fs-anaphylaxis-verdict",urgency:"critical"},{label:"Swelling without itch or hives",description:"Bradykinin angioedema",next:"fs-angioedema-verdict",urgency:"critical"},{label:"Fever, pain, firm floor of mouth or trismus",description:"Ludwig angina or deep neck infection",next:"fs-deepneck-verdict",urgency:"critical"},{label:"One-sided, tender, from a tooth or the skin",description:"Dental or skin infection",next:"fs-cheek-entry",urgency:"urgent"}],citation:[1,2,3],summary:"Hives: anaphylaxis. No hives: bradykinin. Hard floor of mouth: Ludwig.",safetyLevel:"critical"},{id:"fs-anaphylaxis-verdict",type:"result",module:2,title:"Anaphylaxis: Epinephrine Now",body:`Open [Anaphylaxis](#/tree/anaphylaxis).

- [Epinephrine](#/drug/epinephrine/anaphylaxis) **IM, outer mid-thigh**, now. Adult 0.5 mg; child 0.01 mg/kg, maximum 0.5 mg. Repeat every 5 minutes if there is no response.
- Supine if tolerated, oxygen, IV fluid for hypotension.
- Antihistamines and steroids never replace or delay epinephrine. [3]
- No response and no hives: think [bradykinin angioedema](#/node/fs-angioedema-verdict).`,recommendation:"IM epinephrine first. Everything else second.",citation:[3],safetyLevel:"critical",confidence:"definitive"},{id:"fs-angioedema-verdict",type:"result",module:2,title:"Bradykinin Angioedema: Airway Drives It",body:`Open [Angioedema](#/tree/angioedema) for the airway score and the targeted drugs.

- **Stop the ACE inhibitor for good.** [2]
- Tongue, palate, voice or larynx involved: airway team and nasal scope early.
- Both [anaphylaxis](#/tree/anaphylaxis) and angioedema still possible: give epinephrine.
- Lips and face alone carry the lowest airway risk. Watch for progression before any discharge. [2]`,recommendation:"Look at the larynx early, stop the trigger, use the Angioedema consult for targeted therapy.",citation:[2],safetyLevel:"critical",confidence:"recommended"},{id:"fs-deepneck-verdict",type:"result",module:2,title:"Ludwig Angina or Deep Neck Infection",body:`Open [Deep Neck Infection](#/tree/deep-neck-infection), [Ludwig angina](#/tree/deep-neck-infection/node/dni-ludwig) or the [airway algorithm](#/tree/deep-neck-infection/node/dni-airway-algorithm).

- **Airway before CT.** Do not lay a drooling patient flat for a scan.
- Anesthesia and ENT or oral surgery at the bedside. Plan for an awake technique and a surgical airway.
- IV antibiotics early, then source control.
- A dental source is common: [Odontogenic Infection](#/tree/odontogenic-infection). [1]`,recommendation:"Protect the airway, give IV antibiotics, then image and drain.",citation:[1,9],safetyLevel:"critical",confidence:"recommended"},{id:"fs-eye-entry",type:"question",module:2,title:"Around the Eye: Lift the Lid",body:`**Test all six:** acuity, pupils (afferent defect), color vision, eye movements and pain with movement, proptosis, cheek sensation.

- **Lid only, eye normal:** preseptal.
- **Pain with movement, limited movement or proptosis:** orbital until imaged. [6]
- **Both eyes, sixth nerve palsy, severe headache:** cavernous sinus. [10]
- **Diabetes or immunocompromise:** look in the nose and at the palate. [4]
- **Lump below the inner corner:** tear sac.

Cannot open the lid or examine the eye? Treat that as a danger sign and image.`,options:[{label:"Pain with movement, limited movement, proptosis or vision change",description:"Orbital cellulitis or abscess",next:"fs-orbital-verdict",urgency:"critical"},{label:"Both eyes, cranial nerve palsy or severe headache",description:"Cavernous sinus thrombosis",next:"fs-cst-verdict",urgency:"critical"},{label:"Diabetes, ketoacidosis or immunocompromise",description:"Mucor check",next:"fs-mucor-entry",urgency:"critical"},{label:"Injury with a tense, bulging eye",description:"Orbital compartment syndrome",next:"fs-ocs-verdict",urgency:"critical"},{label:"Red, warm lid with a normal eye",description:"Preseptal cellulitis",next:"fs-preseptal-verdict",urgency:"urgent"},{label:"Tender lump below the inner corner",description:"Dacryocystitis",next:"fs-dacryo-verdict",urgency:"urgent"},{label:"Itchy or painless, both lids, normal eye",description:"Allergy or a whole-body cause",next:"fs-diffuse-entry",urgency:"routine"}],citation:[4,6,10],summary:"Movement, vision and proptosis separate orbital from preseptal.",safetyLevel:"critical"},{id:"fs-orbital-verdict",type:"result",module:2,title:"Orbital Cellulitis or Abscess",body:`Open [Orbital Cellulitis](#/tree/orbital-cellulitis).

- **Contrast CT of the orbits and sinuses.** MRI if brain or cavernous sinus spread is a concern. [6,11,12]
- IV antibiotics now. Ophthalmology and ENT today.
- Repeat acuity and pupils on a schedule. Falling vision is a surgical emergency.
- **Diabetes, ketoacidosis or immune suppression:** treat as possible [mucormycosis](#/tree/mucormycosis) at the same time. Look at the nose and palate and test cheek sensation now.
- Sinusitis is a usual source: [Sinusitis and Complications](#/tree/sinusitis-complications).`,recommendation:"IV antibiotics, contrast CT, ophthalmology and ENT. Recheck vision on a schedule.",citation:[6,11,12],safetyLevel:"critical",confidence:"recommended"},{id:"fs-cst-verdict",type:"result",module:2,title:"Septic Cavernous Sinus Thrombosis",body:`Open [Cavernous sinus syndrome](#/tree/diplopia/node/diplopia-cavernous) and [Septic cavernous sinus thrombosis](#/tree/orbital-cellulitis/node/orbital-cst).

- **IV antibiotics before imaging** if it is suspected. Cover staphylococci, streptococci and anaerobes.
- **MRI and MR venography**, or contrast CT venography if faster.
- Find the source: sinuses, teeth, mid-face skin. In one review of 35 cases, 80% followed infection of the medial third of the face. [10]
- Anticoagulation is a specialist decision. Support comes from retrospective data only. [13]
- At-risk host: cover [mucor](#/tree/mucormycosis) too.`,recommendation:"Antibiotics now, venous imaging, source control, ICU-level care with neurology and ENT.",citation:[10,13],safetyLevel:"critical",confidence:"recommended"},{id:"fs-globe-verdict",type:"result",module:2,title:"Possible Open Globe",body:`Open [Ocular Trauma](#/tree/ocular-trauma).

- **No pressure on the eye.** No eye pressure check, no ultrasound probe, no forced duction.
- Rigid shield over the eye, not a patch.
- Treat pain and vomiting.
- Call ophthalmology now.
- Nothing by mouth. IV antibiotics. Check tetanus status.
- Tense orbit with vision failing: [decompress without globe pressure](#/node/fs-ocs-verdict).`,recommendation:"Shield the eye, no pressure, ophthalmology now.",safetyLevel:"critical",confidence:"recommended"},{id:"fs-trapped-verdict",type:"result",module:2,title:"Trapped Eye Muscle",body:`Open [White-Eyed Blowout](#/tree/facial-fractures/node/ffx-webof).

- The eye can look quiet. Vomiting, slow pulse or fainting with eye movement is the clue.
- Do not call it a concussion until eye movement is tested.
- **Call the orbital surgeon now**, before CT. A CT can look normal and does not clear a trapped muscle.
- Vomiting, slow pulse or fainting: immediate surgery is usually advised. Do not discharge.`,recommendation:"Test eye movement, call the orbital surgeon now, then CT. A normal CT does not clear it.",safetyLevel:"critical",confidence:"recommended"},{id:"fs-ocs-verdict",type:"result",module:2,title:"Orbital Compartment Syndrome",body:`Open [Lateral Canthotomy](#/tree/lateral-canthotomy).

- Injury or recent eyelid surgery, tense orbit, proptosis, falling vision, afferent pupil defect.
- **Look for a ruptured globe first.** Soft orbit: shield, do not cut. Tense orbit with vision failing: still decompress, with no pressure on the globe ([how](#/tree/lateral-canthotomy/node/lcc-rupture-caution)).
- **Decompress now if** vision or light reflex is failing, or eye pressure is over 40 mm Hg, or over 30 with symptoms. No pressure check if an open globe is possible.
- **Tense orbit, vision intact:** ophthalmology now, check pressure, re-test vision and pupils repeatedly.
- **This is a bedside diagnosis. Do not wait for CT.**
- Sooner is better, but decompress **whatever the time since injury**. In 15 patients, all 5 treated within 3 hours and 6 of 10 treated later regained some vision. [14]
- Then image and call ophthalmology.`,recommendation:"Vision or light reflex failing, or pressure over the trigger: lateral canthotomy and cantholysis at the bedside, before CT. Otherwise ophthalmology now and repeat checks.",citation:[14],safetyLevel:"critical",confidence:"recommended"},{id:"fs-preseptal-verdict",type:"result",module:2,title:"Preseptal Cellulitis",body:`Open the [preseptal pathway](#/tree/orbital-cellulitis/node/preseptal-pathway).

**Only if all are true:** normal vision, full painless eye movement, no proptosis, normal pupils, and you could examine the eye.

- Look for the source: skin, tear sac, sinus, tooth.
- Recheck in 24 to 48 hours.
- Any eye sign later means orbital disease until imaged.`,recommendation:"Outpatient treatment only with a fully normal eye exam and a firm recheck.",citation:[6],safetyLevel:"warning",confidence:"recommended"},{id:"fs-dacryo-verdict",type:"result",module:2,title:"Dacryocystitis (Infected Tear Sac)",body:`Tender, red lump **below** the inner corner of the eye, often with tearing.

- **Examine the eye as for orbital cellulitis.** Untreated or failed cases have spread to the orbit with permanent vision loss. [15]
- Systemic antibiotics covering gram-positive and gram-negative organisms. Oral for well adults, IV for children. [16]
- **No trial sets the drug, dose or duration for this infection.** Agree the choice with ophthalmology and follow your local eyelid-infection protocol.
- Ophthalmology within a day. Pointing abscess: they drain it.
- A **newborn** needs same-day ophthalmology and pediatric care.`,recommendation:"Check the orbit, start systemic antibiotics, ophthalmology within a day.",citation:[15,16],safetyLevel:"warning",confidence:"consider"},{id:"fs-forehead-entry",type:"question",module:2,title:"Forehead Swelling",body:`**Press it.** Doughy, tender swelling over the frontal sinus is frontal bone infection (Pott puffy tumor) until imaged.

Ask about sinusitis in recent weeks, headache, fever, vomiting, and injury or sinus surgery. Teenagers get this. In pooled pediatric cases, 131 of 184 (71%) already had intracranial extension. [17]`,options:[{label:"Doughy or fluctuant, with fever, headache or recent sinusitis",description:"Pott puffy tumor",next:"fs-pott-verdict",urgency:"critical"},{label:"After a blow",description:"Fracture or hematoma",next:"fs-trauma-entry",urgency:"urgent"},{label:"Hot, red skin with an entry point",description:"Cellulitis or abscess",next:"fs-skin-verdict",urgency:"urgent"}],citation:[17],summary:"A doughy forehead with headache or fever needs contrast imaging tonight.",safetyLevel:"critical"},{id:"fs-pott-verdict",type:"result",module:2,title:"Pott Puffy Tumor",body:`Open [Pott Puffy Tumor](#/tree/sinusitis-complications/node/sinus-pott).

- **Contrast CT of the head and sinuses now.** MRI with contrast shows epidural, subdural and brain spread better. [11,12]
- IV antibiotics early, with intracranial cover.
- **ENT and neurosurgery tonight.** A normal neurologic exam does not exclude spread.
- Do not drain it in the emergency department as a simple abscess.`,recommendation:"Contrast imaging, IV antibiotics, ENT and neurosurgery. Admit.",citation:[11,12,17],safetyLevel:"critical",confidence:"recommended"},{id:"fs-nose-entry",type:"question",module:2,title:"Nose or Central Face",body:`**Look inside with a light and press the septum on both sides.**

- Boggy, bulging septum: hematoma or abscess. Cartilage is at risk and it needs drainage. [18]
- Pustule at the nostril or upper lip: furuncle. **Do not squeeze it.**
- Pale, dusky or black turbinate: mucor. [7]
- Any eye sign or severe headache: cavernous sinus. [10]`,options:[{label:"Boggy or bulging septum",description:"Septal hematoma or abscess",next:"fs-septal-verdict",urgency:"critical"},{label:"Discolored or numb tissue, or a high-risk host",description:"Mucor check",next:"fs-mucor-entry",urgency:"critical"},{label:"Eye signs, cranial nerve palsy or severe headache",description:"Cavernous sinus thrombosis",next:"fs-cst-verdict",urgency:"critical"},{label:"Nostril or lip pustule, or spreading redness",description:"Furuncle or cellulitis",next:"fs-skin-verdict",urgency:"urgent"},{label:"After an injury",description:"Nasal or midface fracture",next:"fs-trauma-entry",urgency:"urgent"}],citation:[7,10,18],summary:"Press the septum, look at the turbinates, do not squeeze a furuncle.",safetyLevel:"critical"},{id:"fs-septal-verdict",type:"result",module:2,title:"Septal Hematoma or Abscess: Drain It",body:`Open [Septal hematoma](#/tree/facial-fractures/node/ffx-septal).

- **Drain it today.** Delay costs cartilage and leaves a saddle nose. [18]
- Check **both** sides.
- Fever, worsening pain or pus: abscess. Add IV antibiotics and call ENT. It can spread to the cavernous sinus and brain. [18]
- ENT recheck after drainage, because it can refill.`,recommendation:"Same-day drainage and ENT follow-up. Abscess: IV antibiotics and ENT now.",citation:[18],safetyLevel:"critical",confidence:"recommended"},{id:"fs-cheek-entry",type:"question",module:2,title:"Cheek or Upper Lip",body:`**Tap the upper teeth, feel the gum line inside the lip, test cheek sensation.**

- Tender tooth or full gum fold: dental space infection, the first thing to look for. [9]
- Hot, spreading, sharp edge, no tooth: cellulitis or erysipelas.
- Pain beyond the redness, bullae, crepitus, shock: necrotizing infection.
- Numb cheek: mucor, fracture or tumor.
- Purulent nasal discharge with facial pressure: sinusitis. Cheek **swelling** is not routine sinusitis. Look again.`,options:[{label:"Pain beyond the redness, bullae, crepitus or shock",description:"Necrotizing infection",next:"fs-nf-verdict",urgency:"critical"},{label:"Numb cheek, or a high-risk host",description:"Mucor check",next:"fs-mucor-entry",urgency:"critical"},{label:"Tender tooth or full gum fold",description:"Odontogenic infection",next:"fs-dental-verdict",urgency:"urgent"},{label:"Hot, red, spreading skin with no dental source",description:"Cellulitis or erysipelas",next:"fs-skin-verdict",urgency:"urgent"},{label:"Purulent discharge and facial pressure",description:"Sinusitis",next:"fs-sinus-verdict",urgency:"routine"},{label:"After an injury",description:"Midface fracture",next:"fs-trauma-entry",urgency:"urgent"}],citation:[6,7,9],summary:"Teeth first. A numb cheek is never just sinusitis.",safetyLevel:"warning"},{id:"fs-nf-verdict",type:"result",module:2,title:"Necrotizing Infection of the Face",body:`Open [Necrotizing fasciitis, head and neck](#/tree/necrotizing-fasciitis/node/nf-head-neck).

- **Surgeon now.** Imaging must not delay the operating room.
- Vancomycin plus piperacillin-tazobactam is a reasonable empiric start in severe infection. [19]
- High-risk host with black tissue: this may be [mucor](#/tree/mucormycosis), and antibiotics will not treat it.`,recommendation:"Surgical debridement and broad IV antibiotics now.",citation:[19],safetyLevel:"critical",confidence:"recommended"},{id:"fs-dental-verdict",type:"result",module:2,title:"Odontogenic Infection",body:`Open [Odontogenic Infection](#/tree/odontogenic-infection).

- **Source control is the treatment:** drain it, fix or pull the tooth.
- Antibiotics are for spreading or systemic infection, not for tooth pain alone. [20]
- Trismus, raised floor of mouth, trouble swallowing or voice change: go to [deep neck infection](#/node/fs-deepneck-verdict).
- Swelling that closes the eye: examine the orbit.`,recommendation:"Find the tooth, drain the pus, arrange urgent dental care. Escalate for airway signs.",citation:[9,20],safetyLevel:"warning",confidence:"recommended"},{id:"fs-sinus-verdict",type:"result",module:2,title:"Acute Sinusitis",body:`Open [Sinusitis and Complications](#/tree/sinusitis-complications).

**Bacterial if any one** (IDSA 2012): [11]
- 10 days or more without improvement
- Severe onset: fever of 39 °C or higher with purulent discharge or facial pain for 3 to 4 days
- Worse again after a viral cold was improving

**No imaging** for uncomplicated disease. Eye signs, forehead swelling, neurologic change or a high-risk host is **not** uncomplicated.`,recommendation:"Treat by criteria, image only for complications, recheck the red flags before discharge.",citation:[11,21],safetyLevel:"warning",confidence:"recommended"},{id:"fs-skin-verdict",type:"result",module:2,title:"Facial Cellulitis or Furuncle",body:`**Rule out first:** tooth, orbit, sinus, parotid, mucor.

**Well adult, no systemic signs:** [Cephalexin](#/drug/cephalexin/cellulitis) 500 mg PO four times daily for 5 days, longer if it has not improved. [19]

**Pus or MRSA risk:** drain it and add [TMP-SMX](#/drug/tmp-smx/mrsa) 1 to 2 double-strength tablets PO twice daily. [19]

**Fever, fast spread, failed oral treatment, or a complicated nasal or upper-lip furuncle:** admit. [Cefazolin](#/drug/cefazolin/facial) 1 g IV every 8 hours, or [vancomycin](#/drug/vancomycin/mrsa) for MRSA risk. [19,22]

**Do not squeeze or cut a nostril or upper-lip furuncle casually.** These veins drain toward the cavernous sinus. Headache, eye signs or fever after one: [cavernous sinus](#/node/fs-cst-verdict). [10]

**These are adult doses.** Child: dose by weight with pharmacy, and look hard for a tooth, sinus or orbital source.

Mark the edge. Recheck in 24 to 48 hours.`,recommendation:"Exclude the deeper sources, cover streptococci and staphylococci, recheck in 24 to 48 hours.",citation:[10,19,22],treatment:{firstLine:{drug:"Cephalexin",dose:"500 mg",route:"PO",frequency:"Four times daily",duration:"5 days; extend if not improved",notes:"Nonpurulent cellulitis in a well adult. Add MRSA cover for pus or MRSA risk."},pcnAllergy:{drug:"Clindamycin",dose:"300 to 450 mg",route:"PO",frequency:"Four times daily",duration:"5 days; extend if not improved",notes:"For severe penicillin allergy. Check local resistance."},monitoring:"Mark the edge. Recheck in 24 to 48 hours. Any eye sign, headache or rigors: return at once."},safetyLevel:"warning",confidence:"recommended"},{id:"fs-parotid-entry",type:"question",module:2,title:"In Front of the Ear or Jaw Angle",body:`**Is it the parotid?** Parotid swelling pushes the earlobe up and out and hides the jaw angle. A lymph node does neither. [23]

**Put on a mask** if this could be mumps.

**Massage the gland and watch the duct** inside the cheek beside the upper second molar. Pus means bacterial. [24]

Test the facial nerve. Weakness with a lump means tumor until proven otherwise.`,options:[{label:"Pus from the duct, fever, or a frail, dehydrated or newborn patient",description:"Suppurative parotitis",next:"fs-parotid-verdict",urgency:"critical"},{label:"Viral illness, both sides, or a mumps exposure",description:"Mumps or other viral parotitis",next:"fs-parotid-verdict",urgency:"urgent"},{label:"Firm lump for weeks, or facial weakness",description:"Parotid tumor",next:"fs-parotid-verdict",urgency:"urgent"},{label:"Cannot open the mouth, lower molar pain",description:"Deep space infection",next:"fs-deepneck-verdict",urgency:"critical"},{label:"Swells with meals, then settles",description:"Salivary stone",next:"fs-gland-verdict",urgency:"routine"},{label:"After an injury",description:"Mandible fracture or duct injury",next:"fs-trauma-entry",urgency:"urgent"}],citation:[23,24],summary:"Earlobe up and jaw angle hidden: parotid. Milk the duct.",safetyLevel:"warning"},{id:"fs-parotid-verdict",type:"result",module:2,title:"Parotitis, Mumps or Parotid Mass",body:`Open [Parotitis and Mumps](#/tree/parotitis-mumps).

- **Pus or sepsis:** IV antibiotics, fluids, culture the pus, image for abscess, admit. [22,24]
- **Mumps possible:** mask and droplet precautions, buccal swab for PCR, report it, isolate until 5 days after swelling began. Add serum IgM if swelling began more than 3 days ago. [23,25]
- **Mass or facial weakness:** urgent ENT. Do not call it infection and send it home.`,recommendation:"Pus: admit and treat. Mumps: isolate, swab, report. Mass: ENT.",citation:[22,23,24,25],safetyLevel:"warning",confidence:"recommended"},{id:"fs-gland-verdict",type:"result",module:2,title:"Salivary Stone or Lymph Node",body:`- **Swells with meals, tender gland:** [Salivary stone](#/tree/sialolithiasis). Fever or pus at the duct means infection behind the stone.
- **Mobile, tender node:** treat the source in its drainage area. See [Lymphadenopathy](#/tree/lymphadenopathy-hub).
- **Hard, fixed, or still there after several weeks:** it needs a biopsy pathway, not another antibiotic course.`,recommendation:"Stone care or a node workup. Give a date for the recheck.",citation:[24,26],next:"fs-disposition",confidence:"recommended"},{id:"fs-jaw-entry",type:"question",module:2,title:"Lower Jaw or Under the Chin",body:`**Airway first.** Look at mouth opening, feel the floor of the mouth, listen to the voice, watch a swallow.

- Both sides, woody, tongue raised: Ludwig angina. [1]
- Trismus: the infection has reached the chewing muscles or deeper.
- Tender lower tooth: dental. [9]
- One tender gland that swells with meals: stone.`,options:[{label:"Raised tongue, drooling, voice change, trismus or stiff neck",description:"Ludwig angina or deep neck infection",next:"fs-deepneck-verdict",urgency:"critical"},{label:"Tender lower tooth or gum, airway clear",description:"Odontogenic infection",next:"fs-dental-verdict",urgency:"urgent"},{label:"Gland that swells with meals, or a mobile node",description:"Stone or lymph node",next:"fs-gland-verdict",urgency:"routine"},{label:"After an injury",description:"Mandible fracture",next:"fs-trauma-entry",urgency:"urgent"}],citation:[1,9],summary:"Floor of mouth, trismus and voice decide how sick this is.",safetyLevel:"critical"},{id:"fs-ear-entry",type:"question",module:2,title:"Ear or Behind It",body:`**Look from behind.** Is the ear pushed forward and out? Press the mastoid. Look in the canal. Check the facial nerve.

- Ear pushed forward, tender mastoid: mastoiditis. [27]
- Diabetes or immunocompromise, deep night pain, granulation in the canal: necrotizing otitis externa. [28]
- Smooth swelling that hides the folds after a blow: hematoma.
- Red, hot ear that spares the lobe: perichondritis. [29]`,options:[{label:"Ear pushed forward or mastoid tender",description:"Mastoiditis",next:"fs-mastoid-verdict",urgency:"critical"},{label:"High-risk host with deep ear pain",description:"Necrotizing otitis externa",next:"fs-mastoid-verdict",urgency:"critical"},{label:"Smooth swelling after a blow, or a hot red ear",description:"Hematoma or perichondritis",next:"fs-auricle-verdict",urgency:"urgent"}],citation:[27,28,29],summary:"Ear pushed forward: mastoid. Deep pain in a diabetic: skull base.",safetyLevel:"warning"},{id:"fs-mastoid-verdict",type:"result",module:2,title:"Mastoiditis or Skull Base Infection",body:`- **Mastoiditis:** open [Mastoiditis](#/tree/ear-infection/node/ear-mastoid-assess). Contrast CT, IV antibiotics, ENT. Headache, confusion or a focal deficit means intracranial spread. [27]
- **Necrotizing otitis externa:** open [Necrotizing otitis externa](#/tree/ear-infection/node/ear-moe-workup). ENT, imaging, antipseudomonal treatment. A facial nerve palsy is a late sign. [28]`,recommendation:"Contrast imaging, IV antibiotics, ENT. Admit.",citation:[27,28],safetyLevel:"critical",confidence:"recommended"},{id:"fs-auricle-verdict",type:"result",module:2,title:"Auricular Hematoma or Perichondritis",body:`- **Hematoma:** open [Auricular Hematoma Drainage](#/tree/auricular-hematoma-drainage). Drain it and bolster it, or the cartilage scars.
- **Hot, red ear sparing the lobe:** open [Perichondritis](#/tree/auricular-hematoma-drainage/node/ahd-perichondritis). Cover *Pseudomonas*. [29]
- **Lobe involved too:** the lobe has no cartilage, so think skin infection.`,recommendation:"Drain and bolster a hematoma. Cover Pseudomonas for perichondritis.",citation:[29,30],next:"fs-disposition",safetyLevel:"warning",confidence:"recommended"},{id:"fs-diffuse-entry",type:"question",module:2,title:"Whole Face or Both Sides",body:`**Five quick checks:** skin for hives or scale, neck veins, blood pressure, urine protein, drug list (last 2 months).

- Minutes to hours: allergy or angioedema.
- Worse lying flat or bending, full neck veins: superior vena cava. [31]
- Pregnant, or delivered in the last 6 weeks: blood pressure now. [32]
- Puffy eyes in the morning, leg swelling: kidney. [33]
- Fever and rash weeks after a new drug: DRESS. [34]
- Slow, cold, low heart rate: myxedema.
- Itch, scale or weeping after a new product: contact dermatitis. [35]`,options:[{label:"Hives, wheeze, vomiting or shock",description:"Anaphylaxis",next:"fs-anaphylaxis-verdict",urgency:"critical"},{label:"No itch, ACE inhibitor or family history",description:"Bradykinin angioedema",next:"fs-angioedema-verdict",urgency:"critical"},{label:"Full neck veins, arm swelling, worse lying flat",description:"Superior vena cava syndrome",next:"fs-svc-verdict",urgency:"critical"},{label:"Pregnant or recently delivered",description:"Preeclampsia",next:"fs-preeclampsia-verdict",urgency:"critical"},{label:"Fever and rash after a new drug, or slow and cold",description:"DRESS or myxedema",next:"fs-systemic-verdict",urgency:"critical"},{label:"Leg swelling, foamy urine or high blood pressure",description:"Kidney cause",next:"fs-renal-verdict",urgency:"urgent"},{label:"Itch, scale or a new product on the skin",description:"Contact dermatitis",next:"fs-contact-verdict",urgency:"routine"}],citation:[31,32,33,34,35],summary:"Hives, neck veins, blood pressure, urine, drug list.",safetyLevel:"critical"},{id:"fs-svc-verdict",type:"result",module:2,title:"Superior Vena Cava Syndrome",body:`Open [SVC Syndrome](#/tree/oncological-emergencies/node/onc-svc-recognize).

- **Stridor, confusion or syncope is an emergency.** Head up, airway plan, vascular and oncology now.
- Contrast CT of the chest, venous phase.
- Cancer is the usual cause. Ask about central lines, ports and pacemaker leads. [31]
- Symptoms severe or getting worse: do not wait for a tissue diagnosis to call.`,recommendation:"Head up, contrast CT chest, urgent stent or oncology discussion for severe symptoms.",citation:[31],safetyLevel:"critical",confidence:"recommended"},{id:"fs-preeclampsia-verdict",type:"result",module:2,title:"Preeclampsia",body:`Open [Hypertension in Pregnancy](#/tree/htn-pregnancy).

- **160 systolic or 110 diastolic:** treat within 30 to 60 minutes. [32]
- Headache, visual change, right upper quadrant pain: severe features. Magnesium and obstetrics now.
- It can start **after** delivery.
- Swelling alone does not make the diagnosis. Blood pressure and labs do. [32]`,recommendation:"Check blood pressure, protein, platelets, creatinine and liver tests. Call obstetrics.",citation:[32],safetyLevel:"critical",confidence:"recommended"},{id:"fs-systemic-verdict",type:"result",module:2,title:"DRESS or Myxedema",body:`- **DRESS:** open [DRESS Syndrome](#/tree/dress-syndrome). New drug weeks ago, fever, spreading rash, facial swelling, nodes. Stop the drug. Check eosinophils, liver and kidney tests. [34]
- **Myxedema:** open [Thyroid Emergencies](#/tree/thyroid). Puffy face, cold, slow, drowsy. Check temperature, glucose, sodium, TSH and free T4.
- Blisters, skin pain or mouth erosions: not DRESS. Think SJS/TEN.`,recommendation:"DRESS: stop the drug and admit. Myxedema with altered mental status: ICU.",citation:[34,36],safetyLevel:"critical",confidence:"recommended"},{id:"fs-renal-verdict",type:"result",module:2,title:"Kidney Cause of a Puffy Face",body:`**Send:** urinalysis, urine protein-to-creatinine ratio, creatinine, potassium, albumin, lipids.

- Heavy proteinuria, low albumin and edema is **nephrotic syndrome**. It raises the risk of venous thrombosis. New dyspnea or leg pain: look for a clot. [33]
- Blood, red cell casts, high blood pressure or rising creatinine is **glomerulonephritis**. Same-day nephrology.
- Child with morning eye puffiness: this is often mistaken for allergy. Dip the urine.`,recommendation:"Dip the urine. Admit for kidney failure, severe hypertension, infection, clot or respiratory symptoms.",citation:[33],next:"fs-disposition",safetyLevel:"warning",confidence:"recommended"},{id:"fs-contact-verdict",type:"result",module:2,title:"Contact Dermatitis",body:`**Itch leads.** Scale, weeping or sharp edges where the product touched. Ask about hair dye, cosmetics, eye drops, plants and topical antibiotics.

- No fever, no tenderness, normal eye, normal airway.
- Wash it off and stop the product.
- More than 20% of the skin: systemic steroids are often needed. Severe poison ivy: taper over 2 to 3 weeks, because a short course rebounds. [35]
- Pain or fever instead of itch: go back and look for infection.`,recommendation:"Remove the trigger and treat the skin. Return for pain, fever, eye or breathing symptoms.",citation:[35],next:"fs-disposition",confidence:"recommended"},{id:"fs-trauma-entry",type:"question",module:2,title:"After an Injury",body:`**Airway, bleeding, cervical spine, brain. Then the face.**

**Five you must not leave behind:**
- Teardrop pupil, flat eye, or leaking or dark tissue: possible open globe. Do not press on the eye. Shield it and open [Ocular Trauma](#/tree/ocular-trauma).
- Tense, bulging eye with falling vision: decompress now. [14]
- Boggy septum: drain today. [18]
- Child with an eye that will not look up, vomiting or a slow pulse: trapped muscle, even if the eye looks quiet.
- Teeth that do not meet, or a numb lip: mandible or midface fracture.

CT of the face without contrast is the test for suspected frontal, midface or jaw fractures. [37]`,options:[{label:"Tense, bulging eye, with or without falling vision",description:"Orbital compartment syndrome",next:"fs-ocs-verdict",urgency:"critical"},{label:"Possible open globe, or vision loss with a soft orbit",description:"Shield the eye, no pressure, call ophthalmology",next:"fs-globe-verdict",urgency:"critical"},{label:"Child: eye will not look up, vomiting or slow pulse",description:"Trapped muscle (white-eyed blowout)",next:"fs-trapped-verdict",urgency:"critical"},{label:"Boggy septum",description:"Septal hematoma",next:"fs-septal-verdict",urgency:"critical"},{label:"Bony tenderness, bad bite, numbness or double vision",description:"Facial fracture",next:"fs-fracture-verdict",urgency:"urgent"},{label:"Swollen outer ear",description:"Auricular hematoma",next:"fs-auricle-verdict",urgency:"urgent"},{label:"Bruise only: full exam normal",description:"Soft tissue injury",next:"fs-disposition",urgency:"routine"}],citation:[14,18,37],summary:"Orbit, septum, trapped muscle, bite.",safetyLevel:"critical"},{id:"fs-fracture-verdict",type:"result",module:2,title:"Facial Fracture",body:`Open [Facial Fractures](#/tree/facial-fractures).

- Moving midface or facial lengthening: [Le Fort Fracture](#/tree/le-fort-fracture).
- Teeth knocked out or loose: [Dental Trauma](#/tree/dental-trauma).
- Eye injury: [Ocular Trauma](#/tree/ocular-trauma).
- Head injury: [Head Trauma](#/tree/head-trauma).

**No nasal tubes** with a midface or skull base fracture.`,recommendation:"CT face, check the eye and the bite, then route by fracture.",citation:[37],safetyLevel:"warning",confidence:"recommended"},{id:"fs-rescue",type:"info",module:3,title:"Nothing Fits Yet: Default Bundle",body:`**Do these while you think:**
- Head up 30 degrees. Monitor if the swelling is moving.
- **Glucose, ketones if high, CBC with differential, creatinine, urinalysis.** Pregnancy test when relevant.
- **What they mean:** high glucose or ketones, or a low neutrophil count: [mucor check](#/node/fs-mucor-entry). High eosinophils: [DRESS](#/node/fs-systemic-verdict). Protein in the urine: [kidney cause](#/node/fs-renal-verdict), or preeclampsia if pregnant. Normal labs clear nothing.
- Draw the edge of the swelling on the skin and write the time.
- Photograph it with consent, using the hospital device.
- Stop any ACE inhibitor until this is explained. [2]
- Pain control, then examine again: nose, palate, teeth, floor of mouth, eye, cheek sensation.

**Unsure whether it is allergy and the patient is getting worse: give IM [epinephrine](#/drug/epinephrine/anaphylaxis).** [3]`,citation:[2,3],next:"fs-reassess",summary:"Glucose, differential, urine. Mark the edge. Re-examine.",safetyLevel:"warning"},{id:"fs-reassess",type:"question",module:3,title:"Recheck: What Changed?",body:`Repeat the same exam. Compare with the line you drew.

**New since arrival?** Voice, drooling, eye movement, vision, numbness, discolored tissue, headache, confusion.`,options:[{label:"New airway sign",description:"Airway plan now",next:"fs-airway-entry",urgency:"critical"},{label:"New eye, nerve or tissue sign",description:"Mucor and orbital check",next:"fs-mucor-entry",urgency:"critical"},{label:"Spreading or still unexplained",description:"Image it",next:"fs-imaging",urgency:"urgent"},{label:"Now fits a location or cause",description:"Back to the location list",next:"fs-triage",urgency:"routine"},{label:"Stable or better",description:"Decide disposition",next:"fs-disposition",urgency:"routine"}],citation:[4,6],summary:"Same exam, compare with the mark.",safetyLevel:"warning"},{id:"fs-imaging",type:"info",module:4,title:"Which Picture?",body:`Full table: [Imaging by question](#/info/fs-imaging-guide).

- **Deep infection or abscess:** contrast CT of face and neck. Airway safe first.
- **Orbit or forehead with infection:** contrast CT of orbits, sinuses and head. Add MRI for brain spread. [11,12]
- **Mucor:** contrast MRI preferred. A CT that looks like plain sinusitis does not clear it. [7,8]
- **Cavernous sinus:** MRI with MR venography.
- **Parotid or gland:** ultrasound or contrast CT.
- **Injury:** CT face without contrast. [37]
- **SVC:** contrast CT chest.

Contrast CT is right about abscess in roughly 83 of 100 positive scans, so a call of "abscess" can still be cellulitis. [38]`,citation:[7,8,11,12,37,38],next:"fs-disposition",summary:"Contrast CT for deep infection. MRI for mucor and brain spread.",safetyLevel:"warning"},{id:"fs-disposition",type:"question",module:5,title:"Where Do They Go?",body:"Before anyone goes home, confirm: **voice, swallow, vision, eye movement, cheek sensation, palate and turbinates, mouth opening.**",options:[{label:"Airway, orbit, brain, necrosis or sepsis",description:"ICU or operating room",next:"fs-dispo-icu",urgency:"critical"},{label:"IV treatment, high-risk host, or cannot be cleared",description:"Admit",next:"fs-dispo-admit",urgency:"urgent"},{label:"Clear diagnosis, safe exam, recheck arranged",description:"Home",next:"fs-dispo-home",urgency:"routine"}],citation:[4,6,19],summary:"Seven checks before discharge.",safetyLevel:"warning"},{id:"fs-dispo-icu",type:"result",module:5,title:"ICU or Operating Room",body:`- Threatened or secured airway
- Suspected mucormycosis or necrotizing infection
- Orbital compartment syndrome, or infection with falling vision
- Intracranial spread or cavernous sinus thrombosis
- Septic shock

**No ENT, ophthalmology or neurosurgery here?** Start treatment and transfer now. Do not hold the transfer for imaging that will be repeated. For mucor, the guideline says refer at once to the highest level of care and start treatment if there is any delay. [4]`,recommendation:"Treat first, then move to the team that can operate.",citation:[4],safetyLevel:"critical",confidence:"recommended"},{id:"fs-dispo-admit",type:"result",module:5,title:"Admit",body:`- Facial infection that needs IV treatment or has failed oral treatment [19]
- Systemic signs, poor adherence or severe immunocompromise [19]
- High-risk host with unexplained facial pain or swelling
- Trismus or trouble swallowing
- Mastoiditis, suppurative parotitis, septal abscess
- Tongue or palate angioedema under observation
- Newborn with parotid, tear sac or facial infection

Write down who rechecks the eye, nose and airway, and when.`,recommendation:"Admit with a written recheck schedule for airway, eye and nose.",citation:[19],safetyLevel:"warning",confidence:"recommended"},{id:"fs-dispo-home",type:"result",module:5,title:"Home With a Firm Recheck",body:`**Only with** a clear diagnosis, normal airway and eye exam, safe oral intake, and a recheck in 24 to 48 hours for any infection.

**Return at once for:**
- Trouble breathing, swallowing or opening the mouth, or a voice change
- Vision change, double vision, pain moving the eye
- Numbness of the face, or dark tissue in the nose or mouth
- Severe headache, vomiting, confusion
- Fever, or spread past the drawn line

**Diabetes:** check glucose at home. High readings with facial pain mean come back the same day.`,recommendation:"Name the diagnosis, book the recheck, give the return list in writing.",citation:[4,6,19],confidence:"recommended"}],c=a.length,d=["Sick Check","Rule In / Rule Out","Rescue / Reassess","Imaging","Disposition"],e=[{num:1,text:"Reynolds SC, Chow AW. Life-threatening infections of the peripharyngeal and deep fascial spaces of the head and neck. Infect Dis Clin North Am. 2007;21(2):557-576. doi:10.1016/j.idc.2007.03.002"},{num:2,text:"Bernstein JA, Cremonesi P, Hoffmann TK, Hollingsworth J. Angioedema in the emergency department: a practical guide to differential diagnosis and management. Int J Emerg Med. 2017;10(1):15. doi:10.1186/s12245-017-0141-z"},{num:3,text:"Golden DBK, Wang J, Waserman S, et al. Anaphylaxis: a 2023 practice parameter update. Ann Allergy Asthma Immunol. 2024;132(2):124-176. doi:10.1016/j.anai.2023.09.015"},{num:4,text:"Cornely OA, Alastruey-Izquierdo A, Arenz D, et al. Global guideline for the diagnosis and management of mucormycosis (ECMM with MSG-ERC). Lancet Infect Dis. 2019;19(12):e405-e421. doi:10.1016/S1473-3099(19)30312-3"},{num:5,text:"Centers for Disease Control and Prevention. Clinical Overview of Mucormycosis. https://www.cdc.gov/mucormycosis/hcp/clinical-overview/index.html"},{num:6,text:"Tsirouki T, Dastiridou AI, Ibanez Flores N, et al. Orbital cellulitis. Surv Ophthalmol. 2018;63(4):534-553. doi:10.1016/j.survophthal.2017.12.001"},{num:7,text:"Voruz F, Neofytos D, Van Delden C, et al. The importance of MRI in the early diagnosis of acute invasive fungal rhinosinusitis. Diagnostics (Basel). 2025;15(3):311. doi:10.3390/diagnostics15030311"},{num:8,text:"Groppo ER, El-Sayed IH, Aiken AH, Glastonbury CM. Computed tomography and magnetic resonance imaging characteristics of acute invasive fungal sinusitis. Arch Otolaryngol Head Neck Surg. 2011;137(10):1005-1010. doi:10.1001/archoto.2011.170"},{num:9,text:"Neal TW, Schlieve T. Complications of severe odontogenic infections: a review. Biology (Basel). 2022;11(12):1784. doi:10.3390/biology11121784"},{num:10,text:"Thatai D, Chandy L, Dhar KL. Septic cavernous sinus thrombophlebitis: a review of 35 cases. J Indian Med Assoc. 1992;90(11):290-292. PMID 1287096."},{num:11,text:"Chow AW, Benninger MS, Brook I, et al. IDSA clinical practice guideline for acute bacterial rhinosinusitis in children and adults. Clin Infect Dis. 2012;54(8):e72-e112. doi:10.1093/cid/cir1043"},{num:12,text:"Expert Panel on Neurological Imaging; Hagiwara M, Policeni B, Juliano AF, et al. ACR Appropriateness Criteria Sinonasal Disease: 2021 Update. J Am Coll Radiol. 2022;19(5S):S175-S193. doi:10.1016/j.jacr.2022.02.011"},{num:13,text:"van der Poel NA, Mourits MP, de Win MML, Coutinho JM, Dikkers FG. Prognosis of septic cavernous sinus thrombosis remarkably improved: a case series of 12 patients and literature review. Eur Arch Otorhinolaryngol. 2018. doi:10.1007/s00405-018-5062-9"},{num:14,text:"Bailey LA, van Brummen AJ, Ghergherehchi LM, et al. Visual outcomes of patients with retrobulbar hemorrhage undergoing lateral canthotomy and cantholysis. Ophthalmic Plast Reconstr Surg. 2019;35(6):586-589. doi:10.1097/IOP.0000000000001401"},{num:15,text:"Pfeiffer ML, Hacopian A, Merritt H, Phillips ME, Richani K. Complete vision loss following orbital cellulitis secondary to acute dacryocystitis. Case Rep Ophthalmol Med. 2016. doi:10.1155/2016/9630698"},{num:16,text:"Pinar-Sueiro S, Sota M, Lerchundi TX, et al. Dacryocystitis: systematic approach to diagnosis and therapy. Curr Infect Dis Rep. 2012. doi:10.1007/s11908-012-0238-8"},{num:17,text:"Daloiso A, Mondello T, Boaria F, et al. Pott's puffy tumor in young age: a systematic review and our experience. J Clin Med. 2024;13(21):6428. doi:10.3390/jcm13216428"},{num:18,text:"Nanu DP, Adelsberg D, Nguyen SA, et al. Unmasking nasal septal hematoma/abscess: a systematic review and meta-analysis. OTO Open. 2024. doi:10.1002/oto2.174"},{num:19,text:"Stevens DL, Bisno AL, Chambers HF, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America. Clin Infect Dis. 2014;59(2):e10-e52. doi:10.1093/cid/ciu296"},{num:20,text:"Lockhart PB, Tampi MP, Abt E, et al. Evidence-based clinical practice guideline on antibiotic use for the urgent management of pulpal- and periapical-related dental pain and intraoral swelling. J Am Dent Assoc. 2019;150(11):906-921. doi:10.1016/j.adaj.2019.08.020"},{num:21,text:"Wald ER, Applegate KE, Bordley C, et al. Clinical practice guideline for the diagnosis and management of acute bacterial sinusitis in children aged 1 to 18 years. Pediatrics. 2013;132(1):e262-e280. doi:10.1542/peds.2013-1071"},{num:22,text:"Olzowy B, Al-Nawas B, Havel M, Karbach J, Muller R. Calculated parenteral initial treatment of bacterial infections: infections in the ear, nose, throat and mouth and jaw area. GMS Infect Dis. 2020;8:Doc14. doi:10.3205/id000058"},{num:23,text:"Centers for Disease Control and Prevention. Clinical Signs of Mumps. https://www.cdc.gov/mumps/hcp/clinical-signs/index.html"},{num:24,text:"Koch MR, Cohen SA, Shah N. A parotid abscess with otorrhea, drainage via the fissure of Santorini. Ear Nose Throat J. 2025. doi:10.1177/01455613231186052"},{num:25,text:"Centers for Disease Control and Prevention. Mumps Specimen Collection. https://www.cdc.gov/mumps/php/laboratories/specimen-collection.html"},{num:26,text:"Gaddey HL, Riegel AM. Unexplained lymphadenopathy: evaluation and differential diagnosis. Am Fam Physician. 2016;94(11):896-903."},{num:27,text:"Saat R, Kurdo G, Laulajainen-Hongisto A, Markkola A, Jero J. Detection of coalescent acute mastoiditis on MRI in comparison with CT. Clin Neuroradiol. 2021;31(3):589-597. doi:10.1007/s00062-020-00931-0"},{num:28,text:"Carfrae MJ, Kesser BW. Malignant otitis externa. Otolaryngol Clin North Am. 2008;41(3):537-549. doi:10.1016/j.otc.2008.01.004"},{num:29,text:"Klug TE, Holm N, Greve T, Ovesen T. Perichondritis of the auricle: bacterial findings and clinical evaluation of different antibiotic regimens. Eur Arch Otorhinolaryngol. 2019;276(8):2199-2203. doi:10.1007/s00405-019-05463-z"},{num:30,text:"Long B, Mason J, Bridwell RE, Gottlieb M. Managing auricular hematoma: an emergency medicine narrative review. J Emerg Med. 2025;69:62-75. doi:10.1016/j.jemermed.2024.08.021"},{num:31,text:"Wilson LD, Detterbeck FC, Yahalom J. Superior vena cava syndrome with malignant causes. N Engl J Med. 2007;356(18):1862-1869. doi:10.1056/NEJMcp067190"},{num:32,text:"American College of Obstetricians and Gynecologists. Committee Opinion No. 767: Emergent therapy for acute-onset, severe hypertension during pregnancy and the postpartum period. Obstet Gynecol. 2019;133(2):e174-e180. doi:10.1097/AOG.0000000000003075"},{num:33,text:"Kodner C. Diagnosis and management of nephrotic syndrome in adults. Am Fam Physician. 2016;93(6):479-485. PMID 26977832."},{num:34,text:"Kardaun SH, Sekula P, Valeyrie-Allanore L, et al. Drug reaction with eosinophilia and systemic symptoms (DRESS): an original multisystem adverse drug reaction. Results from the prospective RegiSCAR study. Br J Dermatol. 2013;169(5):1071-1080. doi:10.1111/bjd.12501"},{num:35,text:"Usatine RP, Riojas M. Diagnosis and management of contact dermatitis. Am Fam Physician. 2010;82(3):249-255. PMID 20672788."},{num:36,text:"Ono Y, Ono S, Yasunaga H, et al. Clinical characteristics and outcomes of myxedema coma: analysis of a national inpatient database in Japan. J Epidemiol. 2017;27(3):117-122. doi:10.1016/j.je.2016.04.002"},{num:37,text:"Expert Panel on Neurological Imaging; Parsons MS, Policeni B, Juliano AF, et al. ACR Appropriateness Criteria Imaging of Facial Trauma Following Primary Survey. J Am Coll Radiol. 2022;19(5S):S67-S86. doi:10.1016/j.jacr.2022.02.013"},{num:38,text:"Hagelberg J, Pape B, Heikkinen J, Nurminen J, Mattila K, Hirvonen J. Diagnostic accuracy of contrast-enhanced CT for neck abscesses: a systematic review and meta-analysis of positive predictive value. PLoS One. 2022;17(10):e0276544. doi:10.1371/journal.pone.0276544"},{num:39,text:"Pourghasem M, Tabatabaii SA, Modarresi SZ, et al. Fungal infections in pediatric patients with hematologic malignancies and stem cell transplantation. Can J Infect Dis Med Microbiol. 2026. doi:10.1155/cjid/8766717"}];
export{b as Vd,a as Wd,c as Xd,d as Yd,e as Zd};
