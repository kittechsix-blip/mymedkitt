import"./shared-5v15kf1h.js";var b=[{text:"ABCs and anaphylaxis screen on every bite/sting — IM epinephrine if systemic signs",nodeId:"te-triage"},{text:"Identify organism class: spider vs scorpion vs hymenoptera vs other",nodeId:"te-identify"},{text:"Black widow: opioids + benzos first; antivenom (Merck) only for severe refractory cases",nodeId:"te-widow"},{text:"Brown recluse: wound care + observation; NO FDA antivenom in US; check CBC/UA for systemic loxoscelism",nodeId:"te-recluse"},{text:"Bark scorpion (peds, grade III-IV): Anascorp antivenom 3 vials IV over 10 min (Boyer 2009 NEJM)",nodeId:"te-scorpion-tx"},{text:"Anaphylaxis from hymenoptera: epi 0.3-0.5mg IM (adult) or 0.01 mg/kg (peds), repeat q5-15min",nodeId:"te-hymenoptera-anaphylaxis"},{text:"Massive envenomation (>50 stings): admit, check CK/BMP/UA/LFTs for rhabdo, AKI, hemolysis",nodeId:"te-massive"},{text:"Discharge with epinephrine auto-injector + allergist referral for any systemic hymenoptera reaction",nodeId:"te-dispo-discharge"}],a=[{id:"te-start",type:"info",module:1,title:"Terrestrial Envenomations Overview",body:`See [Steps Summary](#/node/te-steps-summary) for rapid-action checklist.

**Scope:** Non-snake, non-marine envenomations seen in the US ED. [1,2]
- **Spiders:** Black widow (*Latrodectus*), brown recluse (*Loxosceles*), hobo, tarantula
- **Scorpions:** Bark scorpion (*Centruroides sculpturatus*, AZ/NM/southern CA)
- **Hymenoptera:** Bees, wasps, hornets, fire ants — leading cause of envenomation deaths in US (anaphylaxis)
- **Other:** Centipedes, millipedes, kissing bugs, blister beetles

**Why it matters:** [1,3]
- ~50 hymenoptera anaphylaxis deaths/year in US — most preventable with rapid IM epi
- *Centruroides* envenomation in peds can cause respiratory failure; Anascorp dramatically reduces ICU time (Boyer 2009 NEJM)
- *Loxosceles* systemic loxoscelism (hemolysis, DIC) occurs in <10% but carries high mortality if missed
- Black widow envenomation mimics acute abdomen and is commonly misdiagnosed

**Initial priorities:**
1. **ABCs + anaphylaxis screen** — most deaths are from hymenoptera anaphylaxis, not direct venom toxicity
2. **Identify the organism** by geography, exposure, and lesion pattern
3. **Risk-stratify** for systemic effects (vital signs, neuro exam, CBC/CMP/CK as indicated)
4. **Targeted antivenom** if appropriate (*Centruroides* grade III-IV, severe widow)`,citation:[1,2,3],next:"te-triage",summary:"Spider, scorpion, hymenoptera envenomations. Hymenoptera anaphylaxis kills most. Anascorp dramatically reduces peds scorpion ICU time. Loxoscelism <10% but deadly."},{id:"te-steps-summary",type:"info",module:1,title:"Steps Summary",body:`**Rapid-action checklist for terrestrial envenomations:** [1,2,3]

1. **ABCs + anaphylaxis screen** — if systemic urticaria, hypotension, respiratory distress → IM epi 0.3-0.5 mg adult / 0.01 mg/kg peds
2. **Identify organism** — spider vs scorpion vs hymenoptera vs other (geography, exposure, lesion)
3. **Local vs systemic** — most are local, but ~10-15% develop systemic signs
4. **Targeted workup:**
   - **Severe widow:** consider antivenom if refractory to opioids/benzos
   - **Suspected loxoscelism:** CBC, BMP, UA, LDH, haptoglobin, coags
   - **Peds scorpion grade III-IV:** Anascorp 3 vials IV over 10 min
   - **Massive stings (>50):** CK, BMP, LFTs, UA — admit for rhabdo/AKI monitoring
5. **Wound care + tetanus** for any break in skin
6. **Disposition** — most discharge with PO analgesia; admit for systemic effects, antivenom, refractory pain
7. **Discharge with epi-pen + allergist referral** for any systemic hymenoptera reaction`,citation:[1,2,3],next:"te-triage",skippable:!0},{id:"te-triage",type:"question",module:1,title:"Initial Triage — Systemic Reaction?",body:`**Screen every patient for anaphylaxis and severe systemic envenomation before drilling down on the organism.** [1,3]

**Anaphylaxis criteria (any of):**
- Skin/mucosa + respiratory compromise (wheezing, stridor, hypoxia)
- Skin/mucosa + hypotension or end-organ dysfunction
- Known exposure + 2 of: skin, GI, respiratory, cardiovascular

**Severe systemic envenomation (non-anaphylactic):**
- Hypertension >180/110 with diaphoresis, agitation (black widow, scorpion)
- Cranial nerve dysfunction, opsoclonus, fasciculations (peds bark scorpion grade III-IV)
- Massive stings >50 (rhabdo, AKI, hepatic injury)

Select the patient's presentation:`,citation:[1,3],options:[{label:"Anaphylaxis — give IM epi NOW",description:"Urticaria + respiratory or hypotension, or 2-system involvement. Most often hymenoptera.",next:"te-hymenoptera-anaphylaxis",urgency:"critical"},{label:"Severe systemic envenomation",description:"HTN crisis, neuro dysfunction, cranial nerve signs, or >50 stings",next:"te-identify",urgency:"critical"},{label:"Local reaction only — stable vitals",description:"Localized pain, erythema, swelling at bite/sting site; no systemic signs",next:"te-identify"}]},{id:"te-identify",type:"question",module:2,title:"Identify the Organism",body:`**Geography, exposure, and lesion pattern usually pin the organism even if the patient never saw it.** [1,2]

**Clues:**
- **Black widow (*Latrodectus*):** dark spider with red hourglass; pain + abdominal rigidity + HTN + diaphoresis; bite mark may be invisible
- **Brown recluse (*Loxosceles*):** South/Central US; "violin" marking; painless bite → necrotic ulcer over days; rare systemic loxoscelism (peds, hemolysis)
- **Bark scorpion (*Centruroides sculpturatus*):** AZ/NM/southern CA; severe local pain + paresthesias → roving eye movements, cranial nerves in peds
- **Hymenoptera:** stinger left behind = honeybee (scrape, don't squeeze); wasps/hornets sting repeatedly; fire ant stings = clustered pustules on lower extremities
- **Centipede/millipede:** large arthropod exposure; centipede = sharp pain; millipede = chemical burn-like irritation

Select the suspected organism:`,citation:[1,2],options:[{label:"Spider — black widow, brown recluse, other",description:"Spider bite or characteristic lesion",next:"te-spider-which",urgency:"urgent"},{label:"Scorpion — bark scorpion (AZ/NM)",description:"Severe local pain + paresthesias; cranial nerve signs in peds",next:"te-scorpion-grade",urgency:"urgent"},{label:"Hymenoptera — bee, wasp, hornet, fire ant",description:"Sting(s); local vs systemic vs massive",next:"te-hymenoptera-assess",urgency:"urgent"},{label:"Centipede, millipede, or other arthropod",description:"Less venomous; mostly supportive care",next:"te-other"}]},{id:"te-spider-which",type:"question",module:3,title:"Which Spider?",body:`**Match the lesion and symptoms to the species.** [2,4,5]

| Feature | Black Widow | Brown Recluse | Hobo/Tarantula |
|---------|-------------|---------------|----------------|
| Geography | US-wide | South/Central US | NW US (hobo); SW US (tarantula) |
| Bite pain | Sharp, then dull | Painless, late necrosis | Mild |
| Systemic | HTN, abd rigidity, sweating, tremor | Rare loxoscelism (hemolysis, DIC) | Minimal |
| Lesion | Pinprick, target | "Red, white, blue" → necrotic ulcer over days | Local |
| Antivenom | Merck (rare use) | None FDA-approved in US | None |

Select the spider:`,citation:[2,4,5],options:[{label:"Black widow (*Latrodectus*)",description:"Latrodectism: abdominal rigidity, HTN, diaphoresis, painful muscle cramps",next:"te-widow",urgency:"urgent"},{label:"Brown recluse (*Loxosceles*)",description:"Necrotic ulcer; assess for systemic loxoscelism (peds, hemolysis)",next:"te-recluse",urgency:"urgent"},{label:"Hobo, tarantula, or other non-medically-significant spider",description:"Mostly supportive care; treat as wound",next:"te-spider-supportive"}]},{id:"te-widow",type:"info",module:3,title:"Black Widow (Latrodectism)",body:`**Mechanism:** alpha-latrotoxin → massive presynaptic neurotransmitter release (ACh, NE) → autonomic storm + muscle cramping. [2,4]

**Clinical features:** [2,4]
- Onset 30 min - 2 h post-bite
- Severe muscle cramps (abdomen, back, thighs) — mimics acute abdomen
- HTN, tachycardia, diaphoresis, tremor, hyperreflexia
- "Facies latrodectismica" — sweating, grimacing, periorbital edema
- Peaks at 12-24h, resolves over 2-3 days

**Treatment (stepwise):** [2,4]

| Step | Therapy |
|------|---------|
| 1 | **Opioids** — morphine 0.1 mg/kg IV or hydromorphone 0.015 mg/kg IV, titrate |
| 2 | **Benzodiazepines** — lorazepam 1-2 mg IV or diazepam 5-10 mg IV for muscle spasm |
| 3 | **Calcium gluconate** — historically used; evidence weak, **routine use NOT recommended** [4] |
| 4 | **Antivenom (Merck Antivenin *Latrodectus mactans*, equine)** — reserved for severe refractory cases: pregnant patients with preterm labor risk, refractory HTN, severe pain unresponsive to opioids+benzos. **Dose (label):** 1 vial (2.5 mL reconstituted) IV in 10-50 mL normal saline over 15 minutes; 1 vial is usually enough, a second is occasionally needed. **Anaphylaxis risk (horse serum)** — label calls for a skin or conjunctival sensitivity test first, and a negative test does not exclude anaphylaxis; premedication is not in the label; have epi ready |

**Disposition:** [2]
- Discharge after 4-6 h of observation if symptoms controlled and stable
- Admit for: refractory pain, antivenom administration, pregnancy with concern for preterm labor, comorbid HTN/CAD
- Outpatient: oral opioid + benzo for 24-48 h with PCP follow-up`,citation:[2,4],next:"te-dispo",summary:"Black widow: opioids + benzos first-line; calcium gluconate NOT recommended; antivenom for refractory severe cases only (anaphylaxis risk).",safetyLevel:"warning"},{id:"te-recluse",type:"info",module:3,title:"Brown Recluse (Loxoscelism)",body:`**Mechanism:** sphingomyelinase D → dermonecrosis + complement activation. [2,5]

**Local (cutaneous loxoscelism):** [2,5]
- Initial painless bite → 2-8 h erythema, blanching ("red-white-blue" sign), then central necrosis over 3-7 days
- Final lesion: necrotic eschar with surrounding violaceous halo
- Resolves over weeks to months; rarely requires surgery (avoid early debridement — delineate the lesion first)

**Systemic loxoscelism (<10%, more common in children):** [2,5]
- 24-72 h after bite
- Fever, malaise, intravascular hemolysis (positive direct Coombs), thrombocytopenia, DIC, AKI, rhabdomyolysis
- High mortality if missed

**Workup:** [2,5]
- **Local only:** wound care, no labs needed
- **Systemic suspicion (peds, fever, jaundice, hemoglobinuria):** CBC, BMP, LDH, haptoglobin, peripheral smear, UA, coags, CK, fibrinogen, D-dimer

**Treatment:** [2,5]

| Modality | Comment |
|----------|---------|
| **Wound care** | Cleaning, dressing, elevation, immobilization. **Avoid early debridement** — wait for lesion to demarcate (3-6 weeks) |
| **Tetanus** | Update if indicated |
| **Antibiotics** | Only if secondary cellulitis — most ulcers are sterile |
| **Dapsone** | **NOT recommended routinely** — no clear benefit, risk of hemolysis (especially G6PD), methemoglobinemia [5] |
| **Antivenom** | **NO FDA-approved antivenom in the US**. Available in South America (Brazil) but not US standard of care |
| **Systemic loxoscelism** | Supportive: IVF, transfusion for severe hemolysis, dialysis for AKI, ICU admission |

**Disposition:** [2]
- Local only: discharge with wound care instructions, recheck in 48-72 h
- Suspected systemic: admit for monitoring, serial CBC/UA`,citation:[2,5],next:"te-dispo",summary:"Loxoscelism: wound care + observation; NO FDA antivenom in US; dapsone NOT recommended; systemic loxoscelism (<10%) in peds needs admission for hemolysis/DIC monitoring.",safetyLevel:"warning"},{id:"te-spider-supportive",type:"info",module:3,title:"Hobo, Tarantula, Other Spiders",body:`**Most non-medically-significant spider bites cause only local reactions.** [2]

**Hobo spider (*Eratigena agrestis*, NW US):** [2]
- Historically blamed for necrotic lesions, but CDC removed from list of medically significant spiders in 2017
- Treat as routine wound — soap and water, ice, NSAIDs, tetanus

**Tarantulas:** [2]
- Local pain, mild erythema; rarely systemic
- Some species shed urticating hairs — ocular exposure can cause severe keratitis (consult ophthalmology)
- Treatment: wound care, antihistamines, topical steroid for skin irritation

**Common house spiders, wolf spiders, jumping spiders:** [2]
- Almost never cause significant symptoms; reassurance

**Treatment:**
- Soap and water cleansing
- Ice pack, NSAIDs for pain
- Tetanus update if indicated
- Antibiotics only for secondary infection
- Return precautions: spreading erythema, fever, necrosis, systemic symptoms`,citation:[2],next:"te-dispo-discharge",summary:"Hobo/tarantula/other spiders: mostly local; treat as routine wound; tarantula urticating hairs can cause keratitis if eye exposure."},{id:"te-scorpion-grade",type:"question",module:4,title:"Bark Scorpion — Severity Grading",body:`**Centruroides Severity Grading (used to guide Anascorp antivenom use):** [3,6]

| Grade | Findings |
|-------|----------|
| **I** | Local pain, paresthesias at sting site only |
| **II** | Pain + paresthesias remote from sting site |
| **III** | Either: (a) cranial nerve dysfunction (roving eye movements, blurred vision, dysphagia, slurred speech, tongue fasciculations) OR (b) somatic skeletal neuromuscular dysfunction (restless agitation, opsoclonus, fasciculations) |
| **IV** | BOTH cranial nerve AND somatic neuromuscular dysfunction |

**Key facts:** [3,6]
- Grade I-II almost always adults — supportive care only
- Grade III-IV almost always children (<10 yo) — Anascorp dramatically shortens duration of symptoms and reduces ICU admission (Boyer 2009 NEJM RCT)
- Tachycardia + hypersalivation common; respiratory failure can occur in grade IV peds

Select the grade:`,citation:[3,6],options:[{label:"Grade I-II — Local or remote paresthesias only",description:"Supportive: analgesia, benzos for spasm",next:"te-scorpion-supportive"},{label:"Grade III-IV — Neuromuscular or cranial nerve dysfunction",description:"Anascorp antivenom indicated (especially in children)",next:"te-scorpion-tx",urgency:"critical"}]},{id:"te-scorpion-supportive",type:"info",module:4,title:"Grade I-II — Supportive Care",body:`**Grade I-II envenomation (local pain or remote paresthesias only):** [3,6]

**Treatment:**
- **Analgesia** — opioids (morphine 0.1 mg/kg IV or hydromorphone 0.015 mg/kg IV) titrated; NSAIDs adjunct
- **Benzodiazepines**: lorazepam for muscle spasm or anxiety. Adults: 0.044 mg/kg IV, max 2 mg for the initial dose (labelled sedation dose; no scorpion-specific dose is established). Children: dose with poison center or pediatric guidance. Monitor breathing closely, especially when given with opioids
- **Cold compresses** to sting site
- **Tetanus update** if indicated
- **NO antivenom** — Anascorp reserved for grade III-IV

**Observation:**
- Monitor 4-6 h for progression to grade III
- Children especially: serial neuro exams (cranial nerves, fasciculations)
- Discharge when symptoms improving, tolerating PO, no progression

**Discharge instructions:**
- Return for: respiratory difficulty, drooling, abnormal eye movements, severe agitation, inability to control limbs
- Most resolve within 24-48 h
- PCP follow-up in 1-2 days`,citation:[3,6],next:"te-dispo",summary:"Grade I-II scorpion: opioids + benzos + observation 4-6 h; no antivenom; watch for progression to grade III in peds."},{id:"te-scorpion-tx",type:"info",module:4,title:"Grade III-IV — Centruroides Antivenom (F(ab')₂)",body:`**Anascorp (Centruroides immune F(ab')₂) — Level A evidence per ACMT, FDA-approved 2011.** Dramatically reduces duration of symptoms and need for sedation/ICU in children with grade III-IV envenomation (Boyer 2009 NEJM RCT). [3,6]

**Indications:**
- Grade III or IV envenomation (any age, but especially children <10 yo)
- Particularly indicated if respiratory compromise, severe agitation, or anticipated need for intubation

**Dosing:** [3,6]

| Step | Action |
|------|--------|
| 1 | Reconstitute **3 vials** of Anascorp in 50 mL normal saline |
| 2 | Infuse IV over **10 minutes** |
| 3 | Reassess at 60 minutes — if symptoms persist, give **1 additional vial** q30-60 min PRN |
| 4 | Most children require only the initial 3 vials |

**Pre-medication:**
- Diphenhydramine 1 mg/kg IV (max 50 mg) is reasonable but not mandatory
- Have epinephrine drawn up for anaphylaxis (severe hypersensitivity reactions are possible; the label gives no anaphylaxis rate)

**Expected response:** [3,6]
- Cranial nerve and somatic findings resolve within 1-4 h (vs 10-15 h without antivenom)
- Marked reduction in midazolam/sedation requirements
- Reduces ICU admissions and length of stay

**Adjunctive care:**
- Cardiorespiratory monitoring (PICU if grade IV or peds)
- Benzodiazepines for residual agitation
- Analgesia (opioids titrated)
- Anticholinergic atropine for severe hypersalivation only (rare)

**Disposition:**
- Grade III responding to antivenom: observation 4-6 h, then discharge or admit floor
- Grade IV: admit, often PICU initially even after antivenom`,citation:[3,6],next:"te-dispo",summary:"Anascorp 3 vials IV over 10 min for grade III-IV scorpion envenomation (especially peds). Resolution 1-4 h vs 10-15 h without (Boyer 2009 NEJM). Anaphylaxis rate <2.4%.",safetyLevel:"critical"},{id:"te-hymenoptera-assess",type:"question",module:5,title:"Hymenoptera — Local vs Systemic vs Massive",body:`**Hymenoptera (bees, wasps, hornets, fire ants) — most common envenomation; leading cause of envenomation deaths in US via anaphylaxis.** [1,7]

**Categories:**
- **Local reaction:** pain, erythema, swelling at sting site; large local reactions can be >10 cm but limited to one extremity
- **Systemic / anaphylaxis:** urticaria distant from sting, respiratory compromise, hypotension, GI symptoms
- **Massive envenomation (>50 stings, or Africanized "killer bee" attacks):** direct venom toxicity → rhabdo, hemolysis, AKI, hepatic injury, DIC
- **Delayed serum sickness:** 7-14 days post-sting — fever, urticaria, arthralgias

Select the presentation:`,citation:[1,7],options:[{label:"Anaphylaxis — give epi NOW",description:"Urticaria + respiratory or hypotension, or 2-system involvement",next:"te-hymenoptera-anaphylaxis",urgency:"critical"},{label:"Massive envenomation (>50 stings) or Africanized bees",description:"Direct venom toxicity: rhabdo, AKI, hemolysis, hepatic injury",next:"te-massive",urgency:"critical"},{label:"Local or large local reaction",description:"Pain, swelling, erythema limited to sting area",next:"te-hymenoptera-local"}]},{id:"te-hymenoptera-anaphylaxis",type:"info",module:5,title:"Anaphylaxis Pathway",body:`**IM epinephrine is the only intervention proven to reduce mortality.** Give it BEFORE labs, IV access, or imaging. [7,8]

**Epinephrine IM (anterolateral thigh):** [7,8]

| Patient | Dose |
|---------|------|
| **Adult** | **0.3-0.5 mg IM** (0.3-0.5 mL of 1 mg/mL) — repeat q5-15 min PRN |
| **Peds** | **0.01 mg/kg IM** (max 0.3 mg) — repeat q5-15 min PRN |
| EpiPen | Adult 0.3 mg; Junior (15-30 kg) 0.15 mg |

**Refractory anaphylaxis (no response to 2-3 IM doses):** [7,8]
- **Epinephrine infusion:** start 0.1 mcg/kg/min, titrate (push-dose epi 5-20 mcg IV bolus while drip is mixed)
- **IV fluids:** 1-2 L NS bolus (20 mL/kg peds), repeat
- **Add vasopressor:** norepinephrine for persistent hypotension
- **Glucagon 1-5 mg IV** if on beta-blockers (resistant to epi)

**Adjunctive (do NOT delay epi for these):**
- **H1 blocker** — diphenhydramine 25-50 mg IV (1 mg/kg peds)
- **H2 blocker** — famotidine 20 mg IV
- **Steroid** — methylprednisolone 1-2 mg/kg IV (may reduce biphasic reactions, evidence weak)
- **Bronchodilator** — albuterol nebulized for bronchospasm

**Local care for sting:**
- Remove stinger by scraping (if honeybee) — do NOT squeeze
- Ice, elevation, NSAIDs

**Observation:**
- Minimum 4-6 h after symptom resolution; consider 12-24 h if severe or biphasic risk factors
- Biphasic reactions occur in 5-20%, usually within 6-12 h

**Discharge:**
- Two epinephrine auto-injectors
- Allergist referral (venom immunotherapy reduces future reaction risk by >95%)
- 3-day course of antihistamines ± oral steroid
- Return precautions: any recurrent symptoms
- Medical alert bracelet`,citation:[7,8],next:"te-dispo",summary:"IM epi 0.3-0.5 mg adult / 0.01 mg/kg peds q5-15 min — DO NOT delay for antihistamines/steroids. Observe 4-6 h, d/c with 2 epi-pens + allergist referral.",safetyLevel:"critical"},{id:"te-hymenoptera-local",type:"info",module:5,title:"Local & Large Local Reactions",body:`**Local reaction:** [1,7]
- Pain, erythema, swelling at sting site
- Peaks at 24-48 h, resolves over 3-7 days

**Large local reaction:** [1,7]
- Contiguous swelling >10 cm, lasting >24 h
- Can involve entire extremity
- NOT anaphylaxis, NOT cellulitis
- ~10% lifetime risk of progression to anaphylaxis on future stings (lower than systemic reaction history)

**Treatment:**
- **Stinger removal** — scrape with credit card edge if honeybee (do NOT squeeze with tweezers — may inject more venom)
- **Ice pack, elevation** — reduces swelling
- **NSAIDs** — ibuprofen 400-600 mg PO q6h (10 mg/kg peds)
- **H1 antihistamine** — cetirizine 10 mg PO daily (5 mg peds 6-12 yo)
- **Topical corticosteroid** — hydrocortisone 1% for itch
- **Oral steroid** for severe large local reactions — prednisone 40-60 mg x 3-5 days (1 mg/kg peds)
- **Tetanus update** if indicated
- **Antibiotics** — only for secondary cellulitis; most "infections" early on are just inflammation

**Disposition:**
- Discharge home
- Return precautions: signs of systemic reaction (urticaria away from sting, respiratory, GI)
- PCP follow-up in 24-48 h if not improving
- Allergist referral NOT routinely needed for large local reactions (low future anaphylaxis risk vs systemic reaction history)`,citation:[1,7],next:"te-dispo-discharge",summary:"Local/large local: scrape stinger, ice, NSAIDs, antihistamine, topical steroid; oral steroid for severe large local. NOT cellulitis early on. Discharge home."},{id:"te-massive",type:"info",module:5,title:"Massive Envenomation Syndrome",body:`**>50 stings or Africanized ("killer bee") attacks → direct venom toxicity overwhelms.** [7,9]

**Clinical features:** [7,9]
- **Rhabdomyolysis** — CK can exceed 100,000
- **Hemolysis** — anemia, jaundice, hemoglobinuria
- **AKI** — multifactorial (rhabdo, hemoglobinuria, direct nephrotoxicity)
- **Hepatic injury** — transaminitis
- **DIC** — coagulopathy, thrombocytopenia
- **Cardiac toxicity** — direct myocardial venom effects, MI in elderly
- Can progress over 24-48 h after the event

**Workup (mandatory):** [7,9]
- CBC with smear (schistocytes)
- BMP — K, Cr, urea
- LFTs
- **CK** (trend q6-8 h)
- UA + urine myoglobin
- LDH, haptoglobin, fibrinogen, D-dimer, PT/PTT
- Type and screen
- ECG, troponin

**Treatment:**
- **Aggressive IV crystalloid** — maintain urine output 1-2 mL/kg/h (rhabdo prophylaxis)
- **Urinary alkalinization** — sodium bicarbonate 100-150 mEq in 1 L D5W at 200 mL/h if pH <6.5 and CK rising (evidence mixed but standard of care)
- **Transfusion** for symptomatic anemia or active bleeding
- **Hemodialysis** for AKI with refractory hyperkalemia, acidosis, or uremia
- **Stinger removal** — many stingers; quickly with credit card scrape
- **Anaphylaxis** can co-occur — give epi if systemic allergic features

**Disposition:**
- **Admit ALL** patients with >50 stings or any laboratory evidence of toxicity
- ICU if any organ dysfunction (rhabdo, AKI, hemolysis, coagulopathy)
- Serial labs q6-8 h x 24-48 h until trending down`,citation:[7,9],next:"te-dispo-admit",summary:"Massive stings (>50): rhabdo + AKI + hemolysis + hepatic injury + DIC. Aggressive IVF, monitor q6-8h labs, admit all, ICU for organ dysfunction.",safetyLevel:"critical"},{id:"te-other",type:"info",module:6,title:"Centipedes, Millipedes, Kissing Bugs, Blister Beetles",body:`**Less venomous arthropods rarely cause systemic toxicity.** [1,2,10]

**Centipede bite:** [1]
- Severe, sharp local pain (worse than wasp)
- Erythema, swelling, occasional lymphangitis
- Treatment: hot water immersion (40-45°C), NSAIDs, opioids if needed, wound care, tetanus
- Resolves over hours-days; rarely systemic

**Millipede contact:** [1]
- Defensive secretion = chemical irritant (benzoquinones)
- Brown-black skin staining, burning sensation, blistering
- Treatment: copious irrigation with soap and water, topical steroid, supportive
- Eye exposure → ophthalmology consult (potential conjunctivitis, keratitis)

**Kissing bug (*Triatoma*, vector of Chagas):** [1]
- Painless nocturnal bite, often clusters on face/extremities
- Local urticarial or papular reaction
- Risk: **Chagas disease (*Trypanosoma cruzi*)** in endemic areas (Central/South America, southern US) — usually asymptomatic acutely but can cause cardiomyopathy decades later
- Test serology if endemic exposure, consider in transplant/immunocompromised patients

**Blister beetle (*Meloidae*):** [1]
- Contact with crushed beetle → cantharidin → painful blistering 24-48 h later
- Treatment: cool compresses, topical steroid, NSAIDs; do NOT unroof blisters

**Treatment principles:**
- Wound care, tetanus, NSAIDs
- No antivenoms exist for these
- Discharge with return precautions for spreading infection or systemic symptoms`,citation:[1,2,10],next:"te-dispo-discharge",summary:"Centipede: hot water + analgesia; millipede: irrigate, watch eyes; kissing bug: consider Chagas if endemic; blister beetle: cool compress, no unroofing."},{id:"te-dispo",type:"question",module:6,title:"Disposition",body:"Select disposition based on severity, response to treatment, and need for ongoing monitoring: [1,3,7]",citation:[1,3,7],options:[{label:"Admit / ICU",description:"Antivenom given, refractory symptoms, massive envenomation, systemic loxoscelism, severe anaphylaxis",next:"te-dispo-admit",urgency:"critical"},{label:"Observe in ED 4-6 h then discharge",description:"Anaphylaxis post-epi (asymptomatic), grade III scorpion responding to Anascorp, controlled latrodectism",next:"te-dispo-observe",urgency:"urgent"},{label:"Discharge home",description:"Local reaction only, mild scorpion grade I-II, mild widow, recluse local lesion only",next:"te-dispo-discharge"}]},{id:"te-dispo-admit",type:"result",module:6,title:"Admit",body:`**Admission criteria:** [3,7,9]
- Severe systemic envenomation requiring ongoing treatment
- Antivenom administered with incomplete response, repeat dosing, or an infusion reaction; or Merck widow antivenom given (see black widow screen). Grade III scorpion with full resolution after Anascorp: monitor at least 60 minutes after the infusion, observe 4-6 h, then may discharge. Serum sickness is delayed (days to 2 weeks): give return precautions, not a reason to admit
- Massive envenomation (>50 stings) — serial labs q6-8 h x 24-48 h
- Suspected systemic loxoscelism (hemolysis, DIC, AKI)
- Severe anaphylaxis with refractory symptoms or biphasic risk
- Grade IV scorpion or grade III peds requiring monitoring

**Admission management:**
- Cardiorespiratory monitoring (ICU if grade IV scorpion, refractory anaphylaxis, massive envenomation, AKI)
- Serial labs as indicated
- Continue analgesia, benzodiazepines, antihistamines, steroids per pathway
- Wound care, tetanus, antibiotics if secondary infection
- Allergist consult before discharge if hymenoptera anaphylaxis`,recommendation:"Admit to monitored bed (ICU if organ dysfunction, grade IV scorpion, or refractory anaphylaxis). Continue targeted antivenom/supportive therapy. Serial labs as indicated.",confidence:"definitive",citation:[3,7,9]},{id:"te-dispo-observe",type:"result",module:6,title:"Observe 4-6 h Then Discharge",body:`**Observation criteria:** [7,8]
- Anaphylaxis treated with epi, asymptomatic, no biphasic risk factors
- Scorpion grade III adult responding to Anascorp
- Black widow with controlled symptoms after opioids/benzos
- Large local reaction with severe pain controlled

**Observation period:**
- Minimum 4-6 h after symptom resolution
- Monitor for biphasic anaphylaxis (occurs in 5-20% within 6-12 h)
- Reassess vitals, ABCs, neuro exam q1-2 h

**Discharge criteria:**
- Tolerating PO
- Pain controlled on oral meds
- No new or recurrent systemic symptoms
- Reliable caregiver, return access

**Discharge plan:**
- 2 epinephrine auto-injectors (if anaphylaxis) + teach use
- Allergist referral (hymenoptera anaphylaxis — venom immunotherapy >95% effective)
- Anaphylaxis: no routine antihistamine or oral steroid course to prevent a biphasic reaction (2020 practice parameter: not reliable); antihistamine as needed for residual hives or itch
- PO opioids + benzos x 24-48 h for latrodectism
- PCP recheck 24-48 h
- Strict return precautions`,recommendation:"Observe 4-6 h after symptom resolution. Discharge with 2 epi-pens (if anaphylaxis), allergist referral, antihistamine + steroid course, return precautions, PCP follow-up.",confidence:"recommended",citation:[7,8]},{id:"te-dispo-discharge",type:"result",module:6,title:"Discharge Home",body:`**Discharge criteria:** [1,2,7]
- Local reaction only, no systemic signs
- Mild scorpion grade I-II with symptoms controlled
- Mild latrodectism with controlled pain on PO regimen
- Brown recluse lesion without systemic signs
- Centipede, millipede, blister beetle exposure with local symptoms only

**Discharge instructions:**
- **Wound care:** soap and water cleansing, dry dressing, elevation
- **Pain:** ibuprofen 400-600 mg PO q6h ± acetaminophen 1 g q6h; short opioid course if severe
- **Itch:** cetirizine 10 mg PO daily, topical hydrocortisone 1%
- **Tetanus:** vaccinate (Tdap/Td) if last dose ≥5 yrs ago with a dirty/major wound, or ≥10 yrs ago with a clean minor wound. Unknown history or incomplete primary series: vaccinate for any wound and add tetanus immune globulin (TIG) if the wound is dirty/major
- **Steroid:** consider oral prednisone 40-60 mg x 3-5 days for severe large local hymenoptera reactions
- **Antibiotics:** only if signs of secondary cellulitis

**Strict return precautions:**
- Systemic urticaria, throat tightness, wheezing, lightheadedness, vomiting
- Spreading erythema, fever, purulent drainage (infection)
- Black urine, jaundice, decreased urine output (systemic loxoscelism, rhabdo)
- Increasing pain, abdominal rigidity, sweating (worsening latrodectism)
- Roving eye movements, slurred speech, inability to control limbs (worsening scorpion)
- New or evolving necrotic lesion (loxoscelism progression)

**Follow-up:**
- PCP in 24-48 h for any envenomation
- Allergist referral if any systemic hymenoptera reaction
- Wound check in 48-72 h for recluse bites
- Specific recheck plan documented`,recommendation:"Discharge home with wound care, NSAIDs, antihistamines as appropriate, tetanus update, PCP recheck 24-48 h, strict return precautions documented. Allergist referral for any systemic hymenoptera reaction.",confidence:"consider",citation:[1,2,7]}],c=a.length,d=["Triage","Identify Organism","Spider","Scorpion","Hymenoptera","Disposition"],e=[{num:1,text:"EB Medicine. Terrestrial Envenomations: Evaluation and Management in the Emergency Department. Emerg Med Pract. Updated 2024. https://www.ebmedicine.net/topics/toxicology-environmental/terrestrial-envenomations"},{num:2,text:"Vetter RS, Isbister GK. Medical aspects of spider bites. Annu Rev Entomol. 2008;53:409-429. doi:10.1146/annurev.ento.53.103106.093503"},{num:3,text:"Boyer LV, Theodorou AA, Berg RA, et al. Antivenom for critically ill children with neurotoxicity from scorpion stings. N Engl J Med. 2009;360(20):2090-2098. doi:10.1056/NEJMoa0808455"},{num:4,text:"Monte AA. Black widow spider (Latrodectus mactans) antivenom in clinical practice. Curr Pharm Biotechnol. 2012;13(10):1935-1939."},{num:5,text:"Swanson DL, Vetter RS. Loxoscelism. Clin Dermatol. 2006;24(3):213-221. doi:10.1016/j.clindermatol.2005.11.006"},{num:6,text:"Anascorp (Centruroides (Scorpion) Immune F(ab')2 (Equine) Injection) prescribing information. Rare Disease Therapeutics. https://dailymed.nlm.nih.gov/dailymed/search.cfm?labeltype=all&query=Anascorp"},{num:7,text:"Golden DBK. Insect sting anaphylaxis. Immunol Allergy Clin North Am. 2007;27(2):261-272."},{num:8,text:"Shaker MS, Wallace DV, Golden DBK, et al. Anaphylaxis - a 2020 practice parameter update, systematic review, and Grading of Recommendations, Assessment, Development and Evaluation (GRADE) analysis. J Allergy Clin Immunol. 2020;145(4):1082-1123. doi:10.1016/j.jaci.2020.01.017"},{num:9,text:"Vetter RS, Visscher PK, Camazine S. Mass envenomations by honey bees and wasps. West J Med. 1999;170(4):223-227."},{num:10,text:"Auerbach PS, ed. Wilderness Medicine. 7th ed. Philadelphia: Elsevier; 2017. Chapters on arthropod envenomations."}];export{c as TERRESTRIAL_ENVENOMATION_NODE_COUNT,a as TERRESTRIAL_ENVENOMATION_NODES,d as TERRESTRIAL_ENVENOMATION_MODULE_LABELS,b as TERRESTRIAL_ENVENOMATION_CRITICAL_ACTIONS,e as TERRESTRIAL_ENVENOMATION_CITATIONS};
