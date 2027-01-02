import"./shared-5v15kf1h.js";var a=[{id:"bot-start",type:"info",module:1,title:"Botulism",body:`**Botulism Summary** - descending symmetric paralysis from Clostridium botulinum neurotoxin.

**Botulism** is a rare but life-threatening neuroparalytic illness caused by botulinum toxin, the most potent biological toxin known.

**CLASSIC PRESENTATION - The "4 Ds":**
- **D**iplopia (double vision)
- **D**ysarthria (slurred speech)
- **D**ysphagia (difficulty swallowing)
- **D**escending paralysis (cranial nerves first, then descending)

**KEY DISTINGUISHING FEATURES:**
- **Afebrile** (unlike infectious causes)
- **Clear sensorium** (unlike stroke)
- **Symmetric** (unlike stroke)
- Normal reflexes early, then hyporeflexia

**Autonomic features:**
- Constipation, urinary retention
- Dry mouth (decreased secretions)
- Fixed, dilated pupils`,images:[{src:"images/botulism/botulism-infant-patient.jpg",alt:"Infant with botulism showing hypotonia and descending paralysis",caption:'Infant botulism: classic hypotonia ("floppy infant") from descending neuromuscular blockade. Cranial nerve palsies (ptosis, diplopia, dysphagia) precede limb weakness. CC BY-SA 3.0 Wikimedia Commons.'}],citation:[1,2,3],calculatorLinks:[{id:"bot-types",label:"Botulism Types"},{id:"bot-timeline",label:"Symptom Timeline"}],next:"bot-presentation",summary:"The 4 Ds: Diplopia, Dysarthria, Dysphagia, Descending paralysis — afebrile, clear sensorium, symmetric, dilated pupils"},{id:"bot-presentation",type:"question",module:1,title:"Clinical Presentation Assessment",body:`**Assess for classic botulism features:**

**Bulbar symptoms (earliest):**
- Diplopia, blurred vision, ptosis
- Dysarthria, dysphonia
- Dysphagia
- Facial weakness (symmetric)

**Descending motor weakness:**
- Proximal > distal
- Upper extremities before lower
- Progresses to respiratory muscles

**Autonomic dysfunction:**
- Dilated, fixed or sluggish pupils
- Dry mouth, decreased secretions
- Constipation, ileus
- Urinary retention
- Orthostatic hypotension

**Sensory:** NORMAL (this helps differentiate from GBS)

**Mental status:** NORMAL/CLEAR (helps differentiate from stroke/AMS)`,citation:[1,2],options:[{label:"Descending paralysis with bulbar symptoms",description:"Diplopia, dysarthria, dysphagia with descending weakness",next:"bot-type-assessment",urgency:"critical"},{label:"Infant with hypotonia",description:"Floppy baby, weak cry, poor feeding, constipation",next:"bot-infant",urgency:"critical"},{label:"Uncertain - consider differential",description:"Features overlap with GBS, MG, or other causes",next:"bot-ddx"}],summary:"Assess for bulbar symptoms, descending motor weakness, autonomic dysfunction — sensory and mental status NORMAL"},{id:"bot-type-assessment",type:"question",module:1,title:"Determine Botulism Type",body:`[Botulism Types Comparison](#/calculator/bot-types) - foodborne vs wound vs infant.

**THREE MAIN TYPES - Identify the source:**

**1. FOODBORNE BOTULISM**
- Ingestion of PREFORMED toxin
- Home-canned foods (low acid vegetables), fermented fish
- Onset: 12-36 hours (range 6 hours to 10 days)
- GI symptoms often precede neuro (nausea, vomiting, cramping)
- Consider if >1 person affected from same meal

**2. WOUND BOTULISM**
- Toxin produced in INFECTED WOUND
- Key population: IVDU (black tar heroin, skin-popping)
- Sinusitis in cocaine users
- Longer incubation: 4-14 days
- NO GI symptoms
- Fever may be present (from wound infection)
- Wound may appear benign

**3. INFANT BOTULISM**
- Ingestion of SPORES that germinate in immature GI tract
- <1 year old (peak 2-4 months)
- Honey exposure classic (but often no clear source)
- Most common form in US`,citation:[1,2,4],calculatorLinks:[{id:"bot-types",label:"Botulism Types"}],options:[{label:"Foodborne - recent suspicious food exposure",description:"Home-canned food, GI symptoms preceded neuro symptoms",next:"bot-foodborne"},{label:"Wound - IVDU or recent wound",description:"Black tar heroin use, skin popping, infected wound",next:"bot-wound",urgency:"urgent"},{label:"Type unclear - proceed with workup",description:"No clear source identified",next:"bot-ddx"}],summary:"Identify source: foodborne (preformed toxin, 12-36h onset), wound (IVDU, 4-14d), infant (spores, <1yr)"},{id:"bot-foodborne",type:"info",module:1,title:"Foodborne Botulism",body:`**Foodborne botulism** results from ingestion of preformed botulinum toxin in contaminated food.

**High-risk foods:**
- Home-canned vegetables (especially low-acid: green beans, corn, beets)
- Fermented fish (Alaska Native communities)
- Improperly stored foods (garlic in oil, baked potatoes in foil)
- Home-cured meats, sausages
- Honey (spores, not preformed toxin - relevant for infants)

**Timeline:**
- Onset: 12-36 hours after ingestion (range 6 hours to 10 days)
- Shorter incubation = higher toxin load = more severe disease

**GI prodrome:**
- Nausea, vomiting, abdominal cramping, diarrhea
- May occur BEFORE neurological symptoms
- Not always present

**Epidemiologic clues:**
- Multiple people sick from same meal
- Recent potluck, family gathering with homemade foods
- Ask about ALL foods consumed in past 10 days`,citation:[1,2],calculatorLinks:[{id:"bot-types",label:"Botulism Types"}],next:"bot-ddx",summary:"Home-canned vegetables, fermented fish — GI prodrome before neuro; multiple cases from same meal is pathognomonic",skippable:!0},{id:"bot-wound",type:"info",module:1,title:"Wound Botulism",body:`[Wound Botulism in IVDU Checklist](#/calculator/bot-ivdu) - high-risk assessment.

**Wound botulism** occurs when C. botulinum spores germinate in a wound and produce toxin locally.

**KEY POPULATION: IV Drug Users**
- Black tar heroin (contaminated with spores from soil/tar)
- Skin-popping (subcutaneous injection)
- Muscling (intramuscular injection)
- Sinusitis in cocaine users (intranasal route)

**Clinical differences from foodborne:**
- **NO GI symptoms** (toxin produced locally, not ingested)
- **Longer incubation: 4-14 days** (spores must germinate)
- **Fever may be present** (from wound infection itself)
- **Wound may appear benign** or already healing

**Examination:**
- Inspect ALL injection sites (skin-popping sites may be hidden)
- Abscesses, cellulitis, wounds with necrotic tissue
- Check sinuses if cocaine user
- Wound may NOT look infected

**Treatment differences:**
- Requires wound debridement
- Requires antibiotics (metronidazole or penicillin)
- Still needs antitoxin`,citation:[1,2],calculatorLinks:[{id:"bot-ivdu",label:"IVDU Checklist"}],next:"bot-ddx",summary:"IVDU wound botulism: black tar heroin/skin-popping — NO GI symptoms, longer incubation 4-14d, wound may look benign"},{id:"bot-infant",type:"info",module:1,title:"Infant Botulism",body:`[Infant Botulism & BabyBIG Guide](#/calculator/bot-infant) - diagnosis and treatment specifics.

**Infant botulism** is the most common form of botulism in the US.

**Mechanism:**
- Ingestion of C. botulinum SPORES (not preformed toxin)
- Spores germinate in immature GI tract (lacks protective flora)
- Toxin produced in vivo

**Age:** <1 year (peak 2-4 months)

**Classic presentation - "Floppy Baby":**
- Constipation (often first symptom, may precede by weeks)
- Weak cry, poor feeding
- Decreased gag reflex
- Ptosis, facial weakness
- Generalized hypotonia
- Loss of head control

**Risk factors:**
- Honey exposure (classic but often no clear source identified)
- Corn syrup (some sources)
- Environmental: soil exposure, construction dust, agricultural areas

**CRITICAL DIFFERENCES IN TREATMENT:**
- **BabyBIG (Botulism Immune Globulin Intravenous, Human)**
- California Infant Botulism Treatment Program: **510-231-7600**
- Human-derived (less reaction risk than equine antitoxin)
- Dramatically reduces hospital stay and need for mechanical ventilation
- **Do NOT give antibiotics** (may lyse bacteria and release more toxin)`,citation:[2,4],calculatorLinks:[{id:"bot-infant",label:"BabyBIG Guide"}],next:"bot-antitoxin-infant",summary:"Infant <1yr: floppy baby, constipation first — BabyBIG (510-231-7600), do NOT give antibiotics (releases more toxin)",safetyLevel:"critical"},{id:"bot-ddx",type:"info",module:2,title:"Differential Diagnosis - Descending Paralysis",body:`[Descending Paralysis DDx](#/calculator/bot-ddx) - Botulism vs GBS vs MG vs Stroke.

**KEY DIFFERENTIATOR TABLE:**

| Feature | Botulism | GBS | MG |
|---------|----------|-----|----|
| Direction | DESCENDING | ASCENDING | Variable/fatigable |
| Pupils | May be dilated or unreactive (unreactive in only ~25%); normal pupils do NOT exclude botulism | Normal | Normal |
| Reflexes | Normal->absent | Absent early | Normal |
| Sensory | Normal | Abnormal | Normal |
| Autonomic | Prominent | Variable | Minimal |
| Fever | No (unless wound) | No | No |
| CSF | Normal | Elevated protein | Normal |
| Speed | Hours to days | Days to weeks | Variable |
| History | Food/wound/honey | Post-infectious | Chronic/episodic |

**BOTULISM vs STROKE:**
- Botulism: SYMMETRIC, clear sensorium, no sensory loss
- Stroke: Usually asymmetric, may have altered consciousness, sensory deficits

**BOTULISM vs MYASTHENIA GRAVIS:**
- Both have ptosis, diplopia, bulbar symptoms
- MG: Fatigable weakness, improves with rest, responds to edrophonium
- Botulism: Fixed weakness, autonomic involvement, no fatigability`,citation:[1,2,3],calculatorLinks:[{id:"bot-ddx",label:"DDx Comparison"}],next:"bot-ddx-key-features",summary:"Botulism vs GBS vs MG: descending vs ascending, dilated pupils (unique), normal sensory, prominent autonomic, normal CSF"},{id:"bot-ddx-key-features",type:"info",module:2,title:"Key Differentiating Features",body:`**Botulism RED FLAGS (strongly suggests botulism over mimics):**

1. **Dilated, fixed or sluggish pupils** - GBS and MG have normal pupils

2. **Clear sensorium** - Patient is alert despite profound weakness

3. **Descending pattern** - Starts cranial, moves caudally (GBS is ASCENDING)

4. **Symmetric** - Asymmetry suggests stroke

5. **Normal sensory exam** - Sensory abnormalities suggest GBS

6. **Autonomic features** - Constipation, urinary retention, dry mouth

7. **Afebrile** - Unless wound botulism with secondary infection

8. **Multiple cases from same meal** - Pathognomonic for foodborne

**EMG/NCS findings (if available):**
- Brief, small amplitude motor potentials
- **Incremental response to rapid repetitive stimulation** (>50 Hz)
- This is the OPPOSITE of myasthenia gravis (which shows decremental response)

**If still uncertain:** Treat empirically for botulism while pursuing workup - antitoxin is time-sensitive.`,citation:[1,3],next:"bot-workup",summary:"Red flags: fixed dilated pupils, clear sensorium, descending symmetric pattern, afebrile — treat empirically if uncertain"},{id:"bot-workup",type:"info",module:3,title:"Diagnostic Workup",body:`**CRITICAL: Botulism is a CLINICAL DIAGNOSIS.**
**Do NOT wait for laboratory confirmation to treat - antitoxin is time-sensitive.**

**Laboratory confirmation (takes days):**

**Mouse bioassay** - Gold standard
- Inject patient serum into mice, observe for paralysis
- Takes 1-4 days
- Send: serum, stool, gastric contents, wound culture

**Samples to collect:**
- Serum (before antitoxin if possible, but do not delay treatment)
- Stool or rectal swab
- Gastric contents/vomitus
- Suspected food samples
- Wound culture/tissue (wound botulism)

**Standard labs:**
- CBC, BMP, LFTs - typically NORMAL
- No elevation in inflammatory markers
- Helps rule out infection

**CSF (lumbar puncture):**
- NORMAL protein and cell count
- Helps rule out GBS (which has elevated protein)`,citation:[1,2],next:"bot-workup-imaging",summary:"CLINICAL DIAGNOSIS — do NOT wait for labs to treat; mouse bioassay takes 1-4 days; normal CSF helps rule out GBS",safetyLevel:"critical"},{id:"bot-workup-imaging",type:"info",module:3,title:"Imaging & Electrodiagnostics",body:`**Imaging:**

**CT/MRI brain:**
- NORMAL in botulism
- Rules out stroke, brainstem lesion
- Important given bulbar symptoms

**MRI spine:**
- NORMAL in botulism
- Rules out cord compression, transverse myelitis

**EMG/Nerve Conduction Studies:**
- May support diagnosis but do not delay treatment
- Classic findings:
  - Low-amplitude compound muscle action potentials (CMAPs)
  - **Incremental response** to rapid repetitive stimulation (>50 Hz)
  - This is OPPOSITE of myasthenia gravis (decremental response)
- Normal sensory nerve conduction

**Tensilon (Edrophonium) Test:**
- May show minimal/no improvement (vs robust response in MG)
- Helps differentiate from myasthenia gravis
- NOT recommended as primary diagnostic tool

**EKG:**
- Baseline for autonomic monitoring
- Usually normal but arrhythmias possible`,citation:[1,3],next:"bot-antitoxin",summary:"CT/MRI brain normal (rules out stroke), EMG incremental response at >50Hz (OPPOSITE of MG which is decremental)",skippable:!0},{id:"bot-antitoxin",type:"info",module:4,title:"Antitoxin Treatment - Time Critical",body:`[Antitoxin Dosing & CDC Contact](#/calculator/bot-antitoxin) - critical treatment information.

**ANTITOXIN IS TIME-SENSITIVE - DO NOT DELAY**

**Mechanism:**
- Neutralizes CIRCULATING toxin only
- Does NOT reverse toxin already bound to nerve terminals
- Earlier administration = better outcomes, less ventilator time

**How to obtain (adults):**
- **CDC Emergency Operations Center: 770-488-7100 (24/7)**
- State health department can also facilitate
- Antitoxin is held at CDC quarantine stations and released emergently

**HEPTAVALENT BOTULISM ANTITOXIN (HBAT):**
- Covers toxin types A through G
- **Adult dose: 1 vial IV**
- Equine-derived (horse serum)
- Adverse reactions of any kind in ~10% (fever, rash, chills, nausea, edema); anaphylaxis <2%

**Pre-treatment:**
- Have epinephrine at bedside (anaphylaxis risk)
- Skin testing no longer routinely recommended (delays treatment)
- Watch for: urticaria, pruritus, hypotension, bronchospasm

**Administer even if diagnosis uncertain** - benefit of early treatment outweighs risks.`,citation:[1,2,3,5],calculatorLinks:[{id:"bot-antitoxin",label:"Antitoxin Guide"}],treatment:{firstLine:{drug:"Heptavalent Botulism Antitoxin (HBAT)",dose:"1 vial IV",route:"IV infusion",frequency:"Single dose",duration:"One-time treatment",notes:"Obtain through CDC: 770-488-7100. Have epinephrine ready. Do not delay for confirmatory testing."},monitoring:"Monitor for anaphylaxis during and 30 min after infusion. ~10% hypersensitivity rate (equine-derived)."},next:"bot-antitoxin-admin",summary:"Call CDC 770-488-7100 NOW — HBAT 1 vial IV neutralizes circulating toxin only; earlier = better outcomes, 10% hypersensitivity",safetyLevel:"critical"},{id:"bot-antitoxin-admin",type:"info",module:4,title:"Antitoxin Administration",body:`**Administration protocol:**

1. Call CDC Emergency Operations: **770-488-7100**
2. State health department facilitates release
3. Antitoxin shipped emergently from nearest depot
4. Pre-medicate with diphenhydramine + corticosteroid (optional)
5. Have epinephrine at bedside
6. Infuse HBAT per package insert (slow initial rate, increase as tolerated)

**Reactions (10% incidence):**
- Urticaria, pruritus (most common)
- Anaphylaxis (rare but serious)
- Serum sickness (delayed, typically 10-21 days post-infusion)

**Management of reactions:**
- Mild: slow/stop infusion, diphenhydramine, resume when resolved
- Anaphylaxis: stop infusion, epinephrine, supportive care
- Serum sickness: corticosteroids

**When to give:**
- As soon as botulism is clinically suspected
- Before laboratory confirmation
- Effective up to several days after symptom onset (but earlier = better)
- No time point is proven to be too late. If symptoms are still progressing, give antitoxin regardless of time since onset
- Benefit is less likely if symptoms are not progressing and no voluntary muscle function remains, especially >7 days after onset`,citation:[2,3,5],treatment:{firstLine:{drug:"Diphenhydramine (pre-medication)",dose:"25-50 mg IV",route:"IV",frequency:"Once before antitoxin",duration:"Pre-treatment",notes:"Optional pre-medication. Have epinephrine ready for anaphylaxis."},monitoring:"Slow initial infusion rate. Monitor vitals continuously. Watch for urticaria, bronchospasm, hypotension."},next:"bot-antitoxin-infant",summary:"Administer even if diagnosis uncertain — epinephrine at bedside for anaphylaxis; effective up to days after onset"},{id:"bot-antitoxin-infant",type:"info",module:4,title:"Infant Botulism - BabyBIG",body:`[Infant Botulism Guide](#/calculator/bot-infant) - BabyBIG administration.

**INFANT BOTULISM (toxin type A or B) is treated with BabyBIG, not equine antitoxin. Infant botulism from other toxin types may be treated with BAT at 10% of the adult dose regardless of weight (CDC 2021); call CDC 770-488-7100.**

**BabyBIG (Botulism Immune Globulin Intravenous, Human):**
- Human-derived (lower reaction risk than equine)
- Single dose: **50 mg/kg (1 mL/kg)**
- Infusion over 1-2 hours

**How to obtain:**
- **California Infant Botulism Treatment Program: 510-231-7600**
- Available 24/7
- Shipped emergently nationwide

**Benefits:**
- Dramatically reduces hospital stay (~3.6 weeks average reduction per IBTPP cumulative data, n>2180)
- Reduces ICU stay
- Reduces need for mechanical ventilation
- Reduces need for tube feeding
- Cost-effective despite high upfront cost (~$45,000/dose)

**CRITICAL - DO NOT GIVE ANTIBIOTICS:**
- Antibiotics (especially aminoglycosides) may:
  - Lyse bacteria, releasing more toxin
  - Potentiate neuromuscular blockade
- Clostridium is in the GUT, not causing systemic infection
- Supportive care only`,citation:[2,4],calculatorLinks:[{id:"bot-infant",label:"BabyBIG Guide"}],treatment:{firstLine:{drug:"BabyBIG (Botulism Immune Globulin)",dose:"Lot 8 (current): 20 mg/kg (0.4 mL/kg). Earlier lots: 50 mg/kg (1 mL/kg). Confirm lot and dose with the program at 510-231-7600",route:"IV infusion",frequency:"Single dose",duration:"Infuse over 1-2 hours",notes:"Contact California Infant Botulism Program: 510-231-7600. Human-derived, lower reaction risk. Do NOT give antibiotics to infants with botulism."},monitoring:"Monitor for infusion reactions. Reduces hospital stay from 5.5 to 2.5 weeks."},next:"bot-supportive",summary:"BabyBIG 50mg/kg IV for infants (510-231-7600) — human-derived, reduces hospital stay from 5.5 to 2.5 weeks; NO antibiotics",safetyLevel:"critical"},{id:"bot-supportive",type:"info",module:5,title:"Supportive Care - Airway Management",body:`**AIRWAY IS THE PRIORITY**

**Respiratory failure is the primary cause of death in botulism.**

**Early intubation criteria:**
- Bulbar symptoms with aspiration risk
- FVC declining or 20 mL/kg or less (CDC 2021 borrows GBS/MG values; no botulism-specific threshold [6])
- Hypoxia, hypercapnia
- Weak cough, inability to clear secretions
- Progressive weakness despite antitoxin

**Anticipate prolonged ventilation:**
- Weeks to months until nerve terminals regenerate
- Early tracheostomy consideration (day 7-14 if no improvement)
- Lung-protective ventilation strategies

**Serial monitoring:**
- FVC every 4 hours (minimum)
- Single breath count (<20 concerning, <10 critical)
- Cough strength, secretion management
- Oxygen saturation (continuous)

[Intubation Decision Tool](#/calculator/nm-intubation) — tiers for GBS, myasthenic crisis and botulism.

**Nutrition:**
- NG tube for feeding (gastroparesis common)
- Aspiration precautions
- Adequate calories for recovery`,citation:[1,2,6],next:"bot-supportive-wound",summary:"Airway is priority — intubate early if FVC 20 mL/kg or less; anticipate weeks of ventilation until nerve regeneration",safetyLevel:"critical"},{id:"bot-supportive-wound",type:"info",module:5,title:"Wound Botulism - Additional Treatment",body:`**Wound botulism requires additional interventions:**

**1. WOUND DEBRIDEMENT:**
- Surgical consultation
- Thorough debridement of infected/necrotic tissue
- May need multiple debridements
- Send wound tissue for culture

**2. ANTIBIOTICS:**
- Not a treatment for botulism itself: CDC 2021 states antimicrobials give no benefit in treating botulism and that wound botulism care centres on debridement [6]. Reserve antibiotics for a co-existing wound infection, and observe for clinical deterioration if they are given
- Targets C. botulinum and prevents further toxin production

**Antibiotic options:**
- [Metronidazole](#/drug/metronidazole/wound botulism) 500 mg IV q8h - Preferred
- [Penicillin G](#/drug/penicillin-g-iv/wound botulism) 3-4 million units IV q4h - Alternative

**AVOID AMINOGLYCOSIDES:**
- Clindamycin, aminoglycosides potentiate neuromuscular blockade
- Can worsen respiratory failure

**For IVDU patients:**
- Social work consultation
- Addiction medicine consultation
- Harm reduction education
- Consider MOUD (medications for opioid use disorder) upon recovery`,citation:[1,2],treatment:{firstLine:{drug:"Metronidazole",dose:"500 mg IV",route:"IV",frequency:"Every 8 hours",duration:"7-10 days",notes:"For wound botulism only. Also requires surgical debridement. AVOID aminoglycosides."},alternative:{drug:"Penicillin G",dose:"3-4 million units IV",route:"IV",frequency:"Every 4 hours",duration:"7-10 days",notes:"Alternative to metronidazole for wound botulism."},monitoring:"Wound healing, signs of ongoing infection. Serial wound debridement may be needed."},next:"bot-supportive-general",summary:"Wound botulism: surgical debridement + metronidazole 500mg IV q8h; AVOID aminoglycosides (worsen NM blockade)",safetyLevel:"warning"},{id:"bot-supportive-general",type:"info",module:5,title:"General Supportive Care",body:`**DVT Prophylaxis:**
- Paralyzed patients are HIGH risk for VTE
- Pharmacologic: enoxaparin or heparin
- Mechanical: SCDs, compression stockings
- Continue until ambulatory

**Autonomic management:**
- Constipation/ileus: bowel regimen, prokinetics if needed
- Urinary retention: Foley catheter
- Orthostatic hypotension: volume, position changes
- Cardiac monitoring (rare arrhythmias)

**Communication (for intubated patients):**
- Patients are typically ALERT with intact cognition
- Profound paralysis with intact awareness is psychologically traumatic
- Communication boards, eye-gaze devices
- Explain everything, reassure about recovery
- Early psych/social work involvement

**Rehabilitation:**
- PT/OT early involvement
- Passive range of motion
- Rehabilitation facility planning for recovery phase

**NO ROLE FOR:**
- Steroids (not effective)
- Guanidine (historical, not recommended)
- Additional antitoxin doses (single dose sufficient)`,citation:[1,2],next:"bot-public-health",summary:"DVT prophylaxis (paralyzed = high risk), communication boards for alert-but-paralyzed patients, no role for steroids"},{id:"bot-public-health",type:"info",module:6,title:"Public Health Notification",body:`**BOTULISM IS A REPORTABLE DISEASE**

**Notify health department IMMEDIATELY:**
- State/local health department
- CDC (they will be involved for antitoxin anyway)
- Do not wait for laboratory confirmation

**Why urgent reporting matters:**

**1. Foodborne outbreak investigation:**
- Identify contaminated food source
- Prevent additional cases
- Food recall if commercial product
- May be multiple unreported cases

**2. Bioterrorism consideration:**
- Botulinum toxin is a Category A bioterrorism agent
- Multiple simultaneous cases without common food source
- Aerosolized toxin would present as respiratory syndrome
- Public health must rule out intentional release

**3. Contact evaluation:**
- Household contacts who shared food source need medical evaluation
- Even asymptomatic contacts may have been exposed
- Monitor for 10 days post-exposure

**Food sample collection:**
- Save any remaining suspected food
- Refrigerate (do not freeze)
- Health department will arrange testing`,citation:[1,2,3],next:"bot-disposition",summary:"REPORTABLE DISEASE — notify health department immediately; Category A bioterrorism agent; save food samples"},{id:"bot-disposition",type:"info",module:7,title:"Disposition",body:`**ALL SUSPECTED BOTULISM: ICU ADMISSION**

There is no outpatient management of suspected botulism.

**ICU requirements:**
- Continuous pulse oximetry
- Serial FVC monitoring (q4h minimum)
- Cardiac monitoring (autonomic instability)
- Rapid access to intubation
- Antitoxin administration and monitoring

**Consultation:**
- Infectious disease
- Pulmonology/Critical care
- Neurology (confirm diagnosis, exclude mimics)
- Toxicology (if needed)
- Surgery (wound botulism)

**Communication:**
- CDC/State health department (already involved for antitoxin)
- Family (explain prolonged recovery course)
- Palliative care (for goals of care if severe)

**Transfer considerations:**
- If at facility without ICU, transfer emergently
- Antitoxin can be administered at any facility
- Do not delay antitoxin for transfer
- Intubate before transport if any airway concerns`,citation:[1,2],next:"bot-monitoring",summary:"ALL suspected botulism = ICU admission — serial FVC q4h, rapid intubation access, do not delay antitoxin for transfer"},{id:"bot-monitoring",type:"info",module:7,title:"Monitoring Parameters",body:`**Respiratory monitoring:**
- FVC every 4 hours (more frequently if declining)
- NIF (negative inspiratory force)
- Single breath count
- Cough strength assessment
- Continuous pulse oximetry
- ABG if clinical concern

**Intubation thresholds:**
- FVC 20 mL/kg or less (CDC 2021 borrows GBS/MG values; no botulism-specific threshold [6])
- NIF (maximum inspiratory pressure) weaker than -30 cmH2O, or maximum expiratory pressure below 40 cmH2O = high risk, ICU level (GBS-derived values: Lawn 2001 [8], cited by CDC 2021 [6])
- Any bulbar symptoms with aspiration risk
- Rapid decline in respiratory parameters
- Hypoxia or hypercapnia

[Intubation Decision Tool](#/calculator/nm-intubation)

**Neurological monitoring:**
- Serial cranial nerve exams
- Motor strength assessment
- Document progression/plateau/improvement

**Autonomic monitoring:**
- Continuous telemetry
- Blood pressure (may have lability)
- Bowel function (ileus common)
- Urinary output (retention)

**Lab monitoring:**
- BMP (electrolytes with prolonged ICU stay)
- Daily labs as clinically indicated
- No specific "botulism labs" to follow`,citation:[1,2,6,7,8],next:"bot-prognosis",summary:"FVC q4h (intubate at 20 mL/kg or less), continuous SpO2, telemetry for autonomic instability, serial neuro/motor exams"},{id:"bot-prognosis",type:"result",module:8,title:"Prognosis",body:`**PROGNOSIS IS GOOD WITH MODERN ICU CARE**

**Mortality:**
- <5% with modern ICU care and antitoxin
- Was 60% in pre-antitoxin era
- Death usually from respiratory failure, aspiration, or delayed diagnosis

**Recovery:**
- **Weeks to months** - nerve terminals must regenerate
- Full recovery expected in most cases
- Earlier antitoxin = shorter ventilator course

**Recovery timeline:**
- Improvement begins when new nerve terminals sprout
- Cranial nerve function recovers first
- Proximal strength before distal
- Full recovery may take 3-12 months

**Factors affecting prognosis:**
- Time to antitoxin (earlier = better)
- Severity at presentation
- Toxin type (Type A may be more severe)
- Age and comorbidities
- Quality of supportive care

**Long-term:**
- Most patients recover fully
- Some report persistent fatigue, dyspnea with exertion
- Rare: prolonged weakness, autonomic symptoms
- No evidence of chronic neurological sequelae`,recommendation:"Admit ALL suspected botulism to ICU. Call CDC (770-488-7100) immediately for antitoxin. Do NOT wait for confirmatory testing. Monitor FVC q4h. Early intubation is safer than emergent intubation. Report to public health. Full recovery expected in most cases with modern care.",confidence:"recommended",citation:[1,2,5]}],b=a.length,c=["Recognition & Types","Differentiation","Diagnostic Workup","Antitoxin Treatment","Supportive Care","Public Health","Disposition","Prognosis"],d=[{text:'Classic "4 Ds": Diplopia, Dysarthria, Dysphagia, Descending paralysis (afebrile, clear sensorium)',nodeId:"bot-start"},{text:"Contact State Health Department and CDC IMMEDIATELY for antitoxin (1-770-488-7100)",nodeId:"bot-public-health"},{text:"Heptavalent equine antitoxin for adults (BabyBIG for infant botulism)",nodeId:"bot-antitoxin-admin"},{text:"Give antitoxin ASAP - halts progression but does NOT reverse paralysis",nodeId:"bot-antitoxin"},{text:"Intubate early for FVC 20 mL/kg or less, hypoxemia/hypercapnia or cannot protect airway; declining trend = ICU (CDC 2021 borrows GBS/MG values) (prolonged mechanical ventilation common)",nodeId:"bot-supportive"},{text:"Do NOT give aminoglycosides (potentiate neuromuscular blockade)",nodeId:"bot-supportive-wound"},{text:"Food history critical: home-canned foods, fermented fish, honey in infants",nodeId:"bot-foodborne"},{text:"EMG showing incremental response to high-frequency stimulation (not always present)",nodeId:"bot-workup"},{text:"Differentiate from Guillain-Barré (ascending, CSF protein ↑) and myasthenia gravis (fluctuating, Tensilon test +)",nodeId:"bot-ddx-key-features"},{text:"Median recovery time 2-3 months; some require ventilation for months",nodeId:"bot-prognosis"}],e=[{num:1,text:"Sobel J. Botulism. Clin Infect Dis. 2005;41(8):1167-1173."},{num:2,text:"CDC. Botulism: Epidemiology and Prevention. CDC Yellow Book. 2024."},{num:3,text:"Arnon SS, Schechter R, Inglesby TV, et al. Botulinum Toxin as a Biological Weapon: Medical and Public Health Management. JAMA. 2001;285(8):1059-1070."},{num:4,text:"Khouri JM, Payne JR, Arnon SS. More Clinical Mimics of Infant Botulism. J Pediatr. 2018;193:178-182."},{num:5,text:"Chalk CH, Benstead TJ, Pound JD, Keezer MR. Medical Treatment for Botulism. Cochrane Database Syst Rev. 2019;4:CD008123."},{num:6,text:"Rao AK, Sobel J, Chatham-Stephens K, Luquez C. Clinical Guidelines for Diagnosis and Treatment of Botulism, 2021. MMWR Recomm Rep. 2021;70(RR-2):1-30. doi:10.15585/mmwr.rr7002a1. PMID: 33956777."},{num:7,text:"van Doorn PA, Van den Bergh PYK, Hadden RDM, et al. European Academy of Neurology/Peripheral Nerve Society Guideline on diagnosis and treatment of Guillain-Barre syndrome. Eur J Neurol. 2023;30(12):3646-3674. doi:10.1111/ene.16073. PMID: 37814552."},{num:8,text:"Lawn ND, Fletcher DD, Henderson RD, Wolter TD, Wijdicks EFM. Anticipating mechanical ventilation in Guillain-Barre syndrome. Arch Neurol. 2001;58(6):893-898. doi:10.1001/archneur.58.6.893. PMID: 11405803."}];export{b as BOTULISM_NODE_COUNT,a as BOTULISM_NODES,c as BOTULISM_MODULE_LABELS,d as BOTULISM_CRITICAL_ACTIONS,e as BOTULISM_CITATIONS};
