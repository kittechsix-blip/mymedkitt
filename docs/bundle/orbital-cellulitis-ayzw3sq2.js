import"./shared-dwph60jr.js";var a=[{text:"Distinguish preseptal (anterior) from orbital (posterior to septum)",nodeId:"orbital-start"},{text:"Test for signs of orbital involvement: proptosis, EOM restriction, vision loss",nodeId:"orbital-exam"},{text:"Obtain CT orbits with contrast if orbital cellulitis suspected",nodeId:"orbital-ct-findings"},{text:"Give IV antibiotics immediately (ampicillin-sulbactam or ceftriaxone + vancomycin)",nodeId:"orbital-treatment"},{text:"Immediate ophthalmology and ENT consult for orbital cellulitis",nodeId:"orbital-admit"},{text:"Admit all orbital cellulitis for IV antibiotics and monitoring",nodeId:"orbital-dispo"},{text:"Recognize cavernous sinus thrombosis (bilateral, severe, cranial nerve palsies)",nodeId:"orbital-start"}],b=[{id:"orbital-start",type:"info",module:1,title:"Orbital vs Preseptal Cellulitis",body:`**Critical Distinction: Orbital Septum is the Key Boundary**

| Type | Location | Severity |
|------|----------|----------|
| **Preseptal** | ANTERIOR to septum (eyelid/periorbital) | Lower risk |
| **Orbital** | POSTERIOR to septum (orbit contents) | **Vision-threatening** |

**The orbital septum** is a thin fibrous membrane that acts as a barrier preventing superficial infections from spreading to deeper orbital structures.

**Chandler Classification (Stages I-V):**

| Stage | Name |
|-------|------|
| I | Preseptal cellulitis |
| II | Orbital cellulitis |
| III | Subperiosteal abscess |
| IV | Orbital abscess |
| V | **Cavernous sinus thrombosis** |

**Primary Etiology:** Sinusitis (86-98% of orbital cases)
- Ethmoid sinusitis most common (especially pediatrics)

[Chandler Classification Tool](#/calculator/orbital-chandler) [1][2]`,citation:[1,2],calculatorLinks:[{id:"orbital-chandler",label:"Chandler Classification"}],next:"orbital-exam",summary:"Orbital septum is the key boundary — preseptal (anterior, lower risk) vs orbital (posterior, vision-threatening); sinusitis causes 86-98% of orbital cases",skippable:!0},{id:"orbital-exam",type:"info",module:1,title:"Clinical Examination",body:`**Key Exam Components:**

**1. Visual Acuity:**
- Document in each eye (Snellen or near card)
- Decreased acuity = orbital involvement

**2. Pupil Exam:**
- Check for APD (afferent pupillary defect)
- APD = optic nerve compromise = **emergent**

**3. Extraocular Movements:**
- Pain with movement = orbital involvement
- Restricted movement (ophthalmoplegia) = orbital
- Diplopia = orbital

**4. Globe Position:**
- Proptosis = orbital involvement
- Measure with Hertel exophthalmometer if available
- >2mm asymmetry is significant

**5. Lids/Periorbital:**
- Erythema, edema, warmth
- Present in both preseptal AND orbital

**6. Conjunctiva:**
- Chemosis (conjunctival edema) = orbital

**7. Fundoscopy:**
- Papilledema = concern for CST or elevated IOP

[Chandler Classification Tool](#/calculator/orbital-chandler) [1][2][3]`,citation:[1,2,3],calculatorLinks:[{id:"orbital-chandler",label:"Chandler Classification"}],images:[{src:"images/orbital-cellulitis/orbital-cellulitis.jpg",alt:"Orbital cellulitis — proptosis and periorbital swelling",caption:"Orbital cellulitis: proptosis, chemosis, and restricted EOM distinguish it from preseptal cellulitis — CT orbits required (Wikimedia Commons, CC BY 3.0)"}],next:"orbital-differentiate",summary:"Key exam: visual acuity, APD (optic nerve compromise = emergent), EOM restriction, proptosis >2mm, chemosis, fundoscopy for papilledema"},{id:"orbital-differentiate",type:"info",module:2,title:"Preseptal vs Orbital: Key Findings",body:`**Clinical Features Comparison:**

| Finding | Preseptal | Orbital |
|---------|-----------|----------|
| Lid erythema/edema | ✓ | ✓ |
| **Vision changes** | ✗ | **✓** |
| **Pain with EOM** | ✗/minimal | **✓** |
| **Ophthalmoplegia** | ✗ | **✓** |
| **Proptosis** | ✗ | **✓** |
| **Chemosis** | ✗ | **✓** |
| Fever | Uncommon | Common |
| Pupil abnormality | ✗ | Possible (APD) |

**Clinical Pearl:**

If **ANY** orbital sign present:
- Proptosis
- Ophthalmoplegia
- Vision change
- Pain with EOM

→ **Treat as orbital cellulitis until proven otherwise.**

**DO NOT delay imaging or antibiotics.** [1][2][3]`,citation:[1,2,3],next:"orbital-findings-decision",summary:"ANY orbital sign (proptosis, ophthalmoplegia, vision change, pain with EOM, chemosis) = treat as orbital until proven otherwise, do NOT delay",safetyLevel:"critical"},{id:"orbital-findings-decision",type:"question",module:2,title:"Clinical Assessment",body:`**Does the patient have ANY orbital signs?**

- Decreased visual acuity
- Proptosis
- Pain with eye movement
- Ophthalmoplegia (restricted EOM)
- Diplopia
- Chemosis
- APD`,citation:[1,2],summary:"Assess for ANY orbital signs — if present treat as orbital, if only lid findings = preseptal, bilateral signs = concern for cavernous sinus thrombosis",options:[{label:"Yes - Orbital Signs Present",description:"Any of the above findings",next:"orbital-suspected",urgency:"critical"},{label:"No - Only Lid Findings",description:"Erythema/edema but normal vision, EOM, no proptosis",next:"preseptal-pathway"},{label:"Bilateral Signs",description:"Concerning for cavernous sinus thrombosis",next:"orbital-cst",urgency:"critical"}]},{id:"preseptal-pathway",type:"info",module:2,title:"Preseptal Cellulitis (Chandler I)",body:`**Preseptal Cellulitis — Lower Risk**

**Typical Presentation:**
- Eyelid erythema and edema
- Warmth, tenderness
- May have low-grade fever
- **Normal vision, normal EOM, no proptosis**

**Common Causes:**
- Local skin trauma (laceration, insect bite, abrasion)
- Upper respiratory infection
- Chalazion/hordeolum
- Impetigo, dacryocystitis

**Microbiology:**
- *Staphylococcus aureus* (including MRSA)
- *Streptococcus* species
- *Haemophilus influenzae* (declining with vaccination)

**Key Point:** Preseptal cellulitis does NOT progress to orbital cellulitis due to the protective orbital septum barrier.

**However:** If uncertain, image to rule out orbital involvement. [1][3]`,citation:[1,3],next:"preseptal-age-decision",summary:"Preseptal: eyelid erythema/edema with normal vision/EOM/no proptosis — from skin trauma, URI, chalazion; does NOT progress to orbital",skippable:!0},{id:"preseptal-age-decision",type:"question",module:2,title:"Preseptal: Age & Risk Factors",body:"**Assess age and risk factors:**",citation:[1,2],summary:"Age and risk stratification: <1yr mandatory admission, 1-5yr consider admission, >5yr/adult may be outpatient if well, systemic symptoms = admit",options:[{label:"Age <1 Year",description:"Mandatory admission",next:"preseptal-admit",urgency:"critical"},{label:"Age 1-5 Years",description:"Higher risk, consider admission",next:"preseptal-peds"},{label:"Age >5 Years or Adult, Well-Appearing",description:"May consider outpatient if reliable",next:"preseptal-outpatient"},{label:"Any Age with Systemic Symptoms",description:"Toxic-appearing, high fever, vomiting",next:"preseptal-admit"}]},{id:"preseptal-peds",type:"info",module:2,title:"Pediatric Preseptal",body:`**Age 1-5 Years — Borderline for Admission:**

**Consider Admission if:**
- Significant edema (unable to examine eye)
- Fever >38.5°C
- Immunocompromised
- Concern for orbital involvement (can't rule out)
- Unable to tolerate PO
- Unreliable follow-up
- Failed outpatient antibiotics

**May Discharge if ALL met:**
- Mild edema (can examine eye)
- Afebrile or low-grade fever
- Tolerating PO
- No systemic toxicity
- Reliable caregiver
- 24-hour follow-up confirmed

**Outpatient Antibiotics:**
- Amoxicillin-clavulanate 45 mg/kg/day divided BID × 10 days
- If MRSA concern: Add TMP-SMX or clindamycin [1][3]`,citation:[1,3],treatment:{firstLine:{drug:"Amoxicillin-clavulanate",dose:"45 mg/kg/day",route:"PO",frequency:"divided BID",duration:"10 days",notes:"Pediatric dosing for age 1-5 years"},alternative:{drug:"Augmentin ES",dose:"90 mg/kg/day",route:"PO",frequency:"divided BID",duration:"10 days",notes:"For resistant strains or treatment failure"},pcnAllergy:{drug:"Clindamycin",dose:"10-13 mg/kg/dose",route:"PO",frequency:"TID",duration:"10 days",notes:"Good MRSA coverage; max 40 mg/kg/day"},monitoring:"Return precautions for worsening swelling, vision changes, pain with eye movement. Follow-up in 24-48 hours."},next:"preseptal-dispo",summary:"Age 1-5: admit if significant edema, fever >38.5, immunocompromised, can't tolerate PO; discharge if mild, afebrile, reliable 24h follow-up"},{id:"preseptal-outpatient",type:"info",module:2,title:"Preseptal: Outpatient Management",body:`**Outpatient Treatment — Older Child/Adult:**

**Inclusion Criteria:**
- Age >1 year (some say >5 years)
- No orbital signs
- Able to tolerate PO
- Not toxic-appearing
- Reliable follow-up in 24-48 hours

**Antibiotic Options:**

| Drug | Dose | Duration |
|------|------|----------|
| [Amoxicillin-clavulanate](#/drug/amoxicillin-clavulanate/pediatric uti) | 875/125 mg PO BID (adults) | 10 days |
| **Augmentin ES** (peds) | 90 mg/kg/day div BID | 10 days |

**If MRSA Concern:**
- TMP-SMX DS 1 tab PO BID + Amoxicillin-clavulanate
- OR Clindamycin 300mg PO TID (adults)

**Warm Compresses** — QID for comfort

**Return Precautions:**
- Worsening swelling
- New vision changes
- Pain with eye movement
- Fever not improving
- Unable to tolerate PO [1][3]`,citation:[1,3],treatment:{firstLine:{drug:"Amoxicillin-clavulanate",dose:"875/125 mg (adult) or 90 mg/kg/day (peds)",route:"PO",frequency:"BID",duration:"10 days",notes:"Covers S. aureus, Streptococcus, and anaerobes"},alternative:{drug:"TMP-SMX DS + Amoxicillin-clavulanate",dose:"1 tab TMP-SMX DS + standard Augmentin",route:"PO",frequency:"BID for both",duration:"10 days",notes:"Add TMP-SMX if MRSA concern"},pcnAllergy:{drug:"Clindamycin",dose:"300 mg (adult) or 10-13 mg/kg/dose (peds)",route:"PO",frequency:"TID",duration:"10 days",notes:"Good MRSA and streptococcal coverage"},monitoring:"Return if worsening swelling, new vision changes, pain with eye movement, fever not improving, or unable to tolerate PO. Follow-up in 24-48 hours."},next:"preseptal-dispo",summary:"Outpatient: amoxicillin-clavulanate BID x 10 days, add TMP-SMX if MRSA concern; return precautions for vision changes or pain with eye movement"},{id:"preseptal-admit",type:"info",module:2,title:"Preseptal: Admission Criteria",summary:"Admit preseptal if <1yr, can't exclude orbital, failed outpatient, immunocompromised, toxic — ampicillin-sulbactam or ceftriaxone ± vancomycin IV",body:`**Admit for IV Antibiotics:**

**Absolute Indications:**
- Age <1 year
- Unable to exclude orbital involvement
- Failed outpatient therapy (24-48h)
- Immunocompromised
- Toxic-appearing

**Relative Indications:**
- Age 1-5 with significant findings
- Unable to tolerate PO
- Unreliable follow-up
- Extensive periorbital cellulitis

**IV Antibiotics:**
- Ampicillin-sulbactam 75 mg/kg/dose IV q6h (peds ≥1 year; combined product = 50 mg/kg ampicillin + 25 mg/kg sulbactam; 300 mg/kg/day; max 3 g/dose)
- Ampicillin-sulbactam 3g IV q6h (adults)

**OR:**
- Ceftriaxone 50-100 mg/kg IV q24h
- + Vancomycin 15 mg/kg IV q6-8h (if MRSA concern)

**Get CT if unable to adequately examine eye.** [1][2][3]`,citation:[1,2,3],treatment:{firstLine:{drug:"Ampicillin-sulbactam",dose:"50 mg/kg (peds) or 3g (adult)",route:"IV",frequency:"q6h",duration:"Until afebrile 24-48h, then step down to PO",notes:"Max pediatric dose 3g/dose; covers S. aureus, Streptococcus, H. influenzae, anaerobes"},alternative:{drug:"Ceftriaxone",dose:"50-100 mg/kg (peds) or 2g (adult)",route:"IV",frequency:"q24h",duration:"Until afebrile 24-48h, then step down to PO",notes:"Add Vancomycin 15 mg/kg IV q6-8h if MRSA concern"},pcnAllergy:{drug:"Vancomycin + Ceftriaxone",dose:"Vanc 15 mg/kg + Ceftriaxone 50-100 mg/kg",route:"IV",frequency:"Vanc q6-8h, Ceftriaxone q24h",duration:"Until afebrile 24-48h, then step down to PO",notes:"For severe PCN allergy use Vanc + Levofloxacin or Aztreonam"},monitoring:"Serial eye exams, daily CBC/CRP, CT if unable to examine eye or no improvement in 24-48h. Step down to PO when afebrile and improving."},next:"preseptal-dispo"},{id:"orbital-suspected",type:"info",module:3,title:"Orbital Cellulitis Suspected",body:`**Orbital signs present → CT imaging indicated.**

**CT Orbits with IV Contrast:**

**Indications:**
- Proptosis, ophthalmoplegia, diplopia, vision loss
- Pain with eye movement
- ANC >10,000/μL
- Age <1 year with any periorbital infection
- No improvement 24-48h on antibiotics
- CNS signs
- Unable to adequately examine eye

**CT Protocol:**
- Thin-cut (2-3mm) axial and coronal
- IV contrast essential
- Include sinuses

**While awaiting CT:**
1. Start IV antibiotics
2. Ophthalmology consult
3. ENT consult (sinus source likely)

[Antibiotic Calculator](#/calculator/orbital-abx) [1][2][4]`,citation:[1,2,4],calculatorLinks:[{id:"orbital-abx",label:"Antibiotic Calculator"}],next:"orbital-ct-findings",summary:"CT orbits with IV contrast for orbital signs — thin-cut axial/coronal including sinuses; start IV abx and consult ophtho/ENT while awaiting CT"},{id:"orbital-ct-findings",type:"question",module:3,title:"CT Findings",body:"**What does CT show?**",citation:[1,2],summary:"CT classifies Chandler stage: preseptal only, orbital cellulitis (II), subperiosteal abscess (III), orbital abscess (IV), cavernous sinus (V)",options:[{label:"Preseptal Only",description:"Soft tissue swelling anterior to septum",next:"preseptal-pathway"},{label:"Orbital Cellulitis (Chandler II)",description:"Post-septal fat stranding, muscle edema, no abscess",next:"orbital-chandler2"},{label:"Subperiosteal Abscess (Chandler III)",description:"Rim-enhancing collection along medial wall",next:"orbital-spa",urgency:"critical"},{label:"Orbital Abscess (Chandler IV)",description:"Intraconal ring-enhancing collection",next:"orbital-abscess",urgency:"critical"},{label:"Cavernous Sinus Filling Defect",description:"Suggestive of Chandler V (CST)",next:"orbital-cst",urgency:"critical"}]},{id:"orbital-chandler2",type:"info",module:3,title:"Chandler II: Orbital Cellulitis",body:`**Orbital Cellulitis (No Abscess):**

**CT Findings:**
- Fat stranding posterior to orbital septum
- Extraocular muscle edema/enhancement
- Axial proptosis
- ± Sinus opacification
- **NO discrete fluid collection**

**Management:**
1. Admit to hospital
2. IV antibiotics
3. Ophthalmology consult
4. ENT consult
5. Serial exams q4-6h

**Monitor for:**
- Vision deterioration
- Worsening proptosis
- New ophthalmoplegia
- Abscess formation

**Repeat CT if no improvement in 24-48 hours.**

[Antibiotic Calculator](#/calculator/orbital-abx) [1][2]`,citation:[1,2],calculatorLinks:[{id:"orbital-abx",label:"Antibiotic Calculator"}],next:"orbital-treatment",summary:"Chandler II: post-septal fat stranding, muscle edema, no abscess — admit for IV abx, serial exams q4-6h, repeat CT if no improvement 24-48h"},{id:"orbital-spa",type:"info",module:3,title:"Chandler III: Subperiosteal Abscess",body:`**Subperiosteal Abscess (SPA):**

**CT Findings:**
- Lenticular rim-enhancing collection
- Located along medial orbital wall (lamina papyracea)
- May contain gas
- Non-axial globe displacement

**Key Decision: Medical vs Surgical?**

**May Trial Medical Management if ALL:**
- Age <9 years
- Small abscess (<0.5-1.0 mL or <10mm)
- Medial location
- No vision compromise
- No frontal sinusitis source
- Not dental origin

**Surgical Drainage Indicated if ANY:**
- Vision deterioration or APD
- Abscess >1.0-1.2 mL (some say >0.5 mL)
- Non-medial location
- No improvement 24-48h on IV abx
- CT size not reducing at 48-72h
- Age >9 with large abscess
- Frontal sinusitis or dental origin

[Surgical Decision Tool](#/calculator/orbital-surgery) [1][2][4]

**Related:** frontal swelling or brain spread, [Sinusitis and Complications](#/tree/sinusitis-complications). Diabetes, immunocompromise or black tissue, [Mucormycosis](#/tree/mucormycosis).`,citation:[1,2,4],calculatorLinks:[{id:"orbital-surgery",label:"Surgical Decision Tool"}],next:"orbital-treatment",summary:"SPA: may trial medical if <9yr, small medial abscess, no vision loss; surgery if vision deterioration, large abscess, non-medial, or no improvement 48h"},{id:"orbital-abscess",type:"info",module:3,title:"Chandler IV: Orbital Abscess",body:`**Orbital (Intraconal) Abscess — Surgical Emergency:**

**CT Findings:**
- Ring-enhancing intraconal collection
- Marked proptosis
- May have air-fluid level
- Severe mass effect

**Management:**
1. **Emergent ophthalmology + ENT consultation**
2. IV antibiotics (broad-spectrum)
3. **Surgical drainage indicated**
4. Consider neurosurgery if intracranial extension

**Surgical Approach:**
- Medial abscess: Endoscopic drainage
- Lateral/intraconal: Open orbitotomy

**Complications:**
- Vision loss (optic nerve compression)
- Cavernous sinus thrombosis
- Intracranial extension
- Sepsis

**This is a surgical emergency.** [1][2][4]`,citation:[1,2,4],next:"orbital-treatment",summary:"Chandler IV intraconal abscess = surgical emergency — emergent ophthalmology + ENT, IV abx, surgical drainage indicated",safetyLevel:"critical"},{id:"orbital-cst",type:"info",module:3,title:"Chandler V: Cavernous Sinus Thrombosis",body:`**⚠️ LIFE-THREATENING EMERGENCY ⚠️**

**Pathognomonic Finding:**
- Unilateral signs → **BILATERAL within 24-48 hours**

**Clinical Red Flags:**
- Bilateral proptosis/chemosis
- **CN VI palsy** (earliest, most common) — limited abduction
- Complete ophthalmoplegia (CN III, IV, VI)
- V1/V2 sensory loss (periorbital numbness)
- Decreased corneal reflex
- Severe retro-orbital/frontal headache
- High fever, sepsis
- Altered mental status, meningismus
- Papilledema

**Imaging:**
- **MRI with MR venography** = gold standard
- CT may show cavernous sinus filling defect

**Mortality: 20-30%** even with treatment

**Management:**
1. ICU admission
2. IV antibiotics + anticoagulation consideration
3. Neurosurgery consultation
4. Ophthalmology + ENT

[Antibiotic Calculator](#/calculator/orbital-abx) [1][2][5]`,citation:[1,2,5],calculatorLinks:[{id:"orbital-abx",label:"Antibiotic Calculator"}],next:"orbital-cst-treatment",summary:"Chandler V: bilateral signs within 24-48h, CN VI palsy earliest, complete ophthalmoplegia, 20-30% mortality — MRI/MRV gold standard, ICU admission",safetyLevel:"critical"},{id:"orbital-cst-treatment",type:"info",module:3,title:"CST Treatment",body:`**Cavernous Sinus Thrombosis Management:**

**Antibiotics (High-Dose, Broad-Spectrum):**
- Vancomycin 15-20 mg/kg IV q8-12h
- Ceftriaxone 2g IV q12h
- Metronidazole 500mg IV q8h

**Consider:**
- Amphotericin B if fungal suspected (immunocompromised)
- Higher doses for CNS penetration

**Anticoagulation:**
- Controversial
- May reduce thrombus propagation
- Consider heparin if no contraindication
- Risk of hemorrhagic complications

**Steroids:**
- Consider dexamethasone for cerebral edema
- Controversial — may worsen infection

**Surgical:**
- Drainage of primary source (sinuses)
- Orbital decompression if needed

**Duration:**
- Prolonged IV therapy (4-6+ weeks)
- Guided by infectious disease [1][2][5]`,citation:[1,2,5],treatment:{firstLine:{drug:"Vancomycin + Ceftriaxone + Metronidazole",dose:"Vanc 15-20 mg/kg, Ceftriaxone 2g, Metronidazole 500mg",route:"IV",frequency:"Vanc q8-12h, Ceftriaxone q12h (high-dose CNS penetration), Metronidazole q8h",duration:"4-6+ weeks IV, guided by infectious disease",notes:"Life-threatening emergency; use high-dose regimen for CNS penetration. Mortality 20-30%."},alternative:{drug:"Meropenem + Vancomycin",dose:"Meropenem 2g + Vanc 15-20 mg/kg",route:"IV",frequency:"Meropenem q8h, Vanc q8-12h",duration:"4-6+ weeks IV",notes:"Broad-spectrum alternative with excellent CNS penetration"},pcnAllergy:{drug:"Vancomycin + Aztreonam + Metronidazole",dose:"Vanc 15-20 mg/kg, Aztreonam 2g, Metronidazole 500mg",route:"IV",frequency:"Vanc q8-12h, Aztreonam q6-8h, Metronidazole q8h",duration:"4-6+ weeks IV",notes:"Aztreonam safe in PCN allergy; add Amphotericin B if fungal suspected in immunocompromised"},monitoring:"ICU admission, continuous cardiac monitoring, serial neuro exams, repeat imaging as indicated. Consider anticoagulation (controversial). ID consult mandatory."},next:"orbital-dispo",summary:"CST treatment: vancomycin + ceftriaxone + metronidazole high-dose 4-6+ weeks IV; consider heparin anticoag and dexamethasone; drain primary sinus source",safetyLevel:"critical"},{id:"orbital-treatment",type:"info",module:4,title:"IV Antibiotic Regimen",body:`**Empiric IV Antibiotics for Orbital Cellulitis:**

**Standard Regimen:**

| Drug | Pediatric Dose | Adult Dose |
|------|----------------|------------|
| [Vancomycin](#/drug/vancomycin/mrsa) | 40-60 mg/kg/day IV div q6-8h | 15-20 mg/kg IV q8-12h |
| [Ceftriaxone](#/drug/ceftriaxone/community sepsis) | 50-100 mg/kg/day IV q12-24h (max 2 g/dose, 4 g/day) | 2g IV q24h |
| **+ Metronidazole*** | 30 mg/kg/day IV div q6-8h | 500mg IV q8h |

*Add metronidazole if dental source, sinusitis, or intracranial extension.

**Alternative Monotherapy:**
- Ampicillin-sulbactam: Peds 300 mg/kg/day IV div q6h; Adult 3g IV q6h
- Piperacillin-tazobactam: Peds 240 mg/kg/day IV div q6-8h; Adult 4.5g IV q6h

**PCN Allergy:**
- Vancomycin + Ciprofloxacin 750mg PO q12h (or levofloxacin)

[Antibiotic Calculator](#/calculator/orbital-abx) [1][2][4]`,citation:[1,2,4],calculatorLinks:[{id:"orbital-abx",label:"Antibiotic Calculator"}],treatment:{firstLine:{drug:"Vancomycin + Ceftriaxone",dose:"Vanc 40-60 mg/kg/day (peds) or 15-20 mg/kg (adult); Ceftriaxone 50-100 mg/kg/day (peds) or 2g (adult)",route:"IV",frequency:"Vanc div q6-8h; Ceftriaxone q12-24h",duration:"1-2 weeks IV, then step down to PO for total 3-4 weeks",notes:"Add Metronidazole 30 mg/kg/day (peds) or 500mg (adult) q8h if dental source, sinusitis, or intracranial extension"},alternative:{drug:"Ampicillin-sulbactam OR Piperacillin-tazobactam",dose:"Amp-sulbactam 300 mg/kg/day (peds) or 3g (adult); Pip-tazo 240 mg/kg/day (peds) or 4.5g (adult)",route:"IV",frequency:"q6h (Amp-sulbactam) or q6-8h (Pip-tazo)",duration:"1-2 weeks IV, then step down to PO for total 3-4 weeks",notes:"Monotherapy options with broader coverage; add Vancomycin if MRSA concern"},pcnAllergy:{drug:"Vancomycin + Ciprofloxacin",dose:"Vanc 15-20 mg/kg (adult); Ciprofloxacin 750mg (adult)",route:"IV/PO",frequency:"Vanc q8-12h IV; Cipro q12h PO",duration:"1-2 weeks IV, then step down to PO for total 3-4 weeks",notes:"Alternative: Levofloxacin 750mg IV/PO q24h. Add Metronidazole for anaerobic coverage."},monitoring:"Serial exams q4-6h initially (vision, EOM, proptosis). Daily CBC, CRP. Repeat CT if no improvement in 48h. Ophthalmology and ENT consults."},next:"orbital-duration",summary:"Empiric IV: vancomycin + ceftriaxone ± metronidazole (if sinus/dental source); alternatives: ampicillin-sulbactam or pip-tazo monotherapy"},{id:"orbital-duration",type:"info",module:4,title:"Treatment Duration",body:`**Antibiotic Duration:**

**IV Therapy:**
- Continue until afebrile 48 hours AND improving
- Typically 1-2 weeks IV

**Oral Step-Down:**
- When: afebrile, improving, tolerating PO
- Additional 2-3 weeks oral
- **Total: 3-4 weeks minimum**

**Oral Options:**
- Amoxicillin-clavulanate 875/125mg PO BID
- Clindamycin 300-450mg PO TID (if MRSA)
- Fluoroquinolone if culture-guided

**Severe Ethmoid Sinusitis with Bone Destruction:**
- 4+ weeks total

**Monitoring:**
- Serial exams q4-6h initially
- Daily CBC, CRP
- Repeat CT if no improvement 48h
- Ophthalmology follow-up [1][2][4]`,citation:[1,2,4],treatment:{firstLine:{drug:"Amoxicillin-clavulanate (step-down)",dose:"875/125 mg (adult) or 45-90 mg/kg/day (peds)",route:"PO",frequency:"BID",duration:"2-3 weeks (after 1-2 weeks IV); Total 3-4 weeks minimum",notes:"Step down when afebrile 48h, clinically improving, and tolerating PO"},alternative:{drug:"Fluoroquinolone (culture-guided)",dose:"Levofloxacin 750mg (adult)",route:"PO",frequency:"q24h",duration:"2-3 weeks (after IV therapy)",notes:"Use if cultures guide therapy; avoid in pediatrics unless no alternative"},pcnAllergy:{drug:"Clindamycin",dose:"300-450 mg (adult) or 10-13 mg/kg/dose (peds)",route:"PO",frequency:"TID",duration:"2-3 weeks (after IV therapy)",notes:"Good for MRSA coverage; extend to 4+ weeks if severe ethmoid sinusitis with bone destruction"},monitoring:"Serial exams q4-6h initially, daily CBC/CRP, repeat CT if no improvement in 48h. Ophthalmology follow-up after discharge."},next:"orbital-adjuncts",summary:"IV until afebrile 48h (typically 1-2 weeks), then PO step-down 2-3 weeks for total 3-4 weeks minimum; serial exams and imaging if not improving"},{id:"orbital-adjuncts",type:"info",module:4,title:"Adjunctive Management",body:`**Additional Management:**

**Nasal Decongestants:**
- Oxymetazoline 0.05% spray BID × 3 days
- Promotes sinus drainage

**Nasal Saline:**
- Normal saline irrigation
- Helps clear sinuses

**Head Elevation:**
- 30-45 degrees
- Reduces orbital edema

**Pain Control:**
- Acetaminophen/ibuprofen
- Consider opioids for severe pain

**Warm Compresses:**
- May provide comfort
- Avoid if abscess (may promote spread)

**ENT Consultation:**
- Sinus source in >90% of cases
- May need endoscopic sinus surgery
- Especially if frontal sinusitis

**Ophthalmology:**
- Serial vision and IOP checks
- Surgical drainage if abscess [1][2]`,citation:[1,2],next:"orbital-dispo",summary:"Adjuncts: nasal decongestant (oxymetazoline x3d), saline irrigation, head elevation 30-45, ENT consult for sinus source (>90% of cases)",skippable:!0},{id:"orbital-dispo",type:"question",module:5,title:"Disposition",body:"**Determine appropriate disposition:**",citation:[1,2],summary:"Disposition: orbital cellulitis/abscess = admit, CST = ICU, preseptal admit if <1yr/toxic/failed outpatient, preseptal discharge if well with reliable f/u",options:[{label:"Orbital Cellulitis/Abscess",description:"Chandler II-IV — admit",next:"orbital-admit",urgency:"critical"},{label:"Cavernous Sinus Thrombosis",description:"Chandler V — ICU",next:"orbital-icu",urgency:"critical"},{label:"Preseptal - Admit",description:"Age <1, toxic, failed outpatient",next:"preseptal-admit"},{label:"Preseptal - Discharge",description:"Well-appearing, reliable follow-up",next:"preseptal-dispo"}]},{id:"orbital-admit",type:"info",module:5,title:"Orbital Cellulitis: Admission",summary:"Admit: IV abx, ophthalmology + ENT consults, serial exams q4-6h, daily CBC/CRP; low threshold for drainage if SPA, urgent drainage if orbital abscess",body:`**Admit to Hospital:**

**Orders:**
1. IV antibiotics (vanc + ceftriaxone ± metronidazole)
2. Ophthalmology consult
3. ENT consult
4. Serial exams q4-6h (vision, EOM, proptosis)
5. CBC, CRP q24h
6. Head elevation 30-45°
7. Nasal saline, decongestant

**Watch for deterioration:**
- Vision loss
- New APD
- Increasing proptosis
- New ophthalmoplegia
- Bilateral signs (CST)

**If Subperiosteal Abscess (Chandler III):**
- Apply surgical criteria
- Repeat CT if no improvement 48h
- Low threshold for drainage

**If Orbital Abscess (Chandler IV):**
- Urgent surgical drainage [1][2][4]`,citation:[1,2,4],options:[{label:"Complete — Return to Start",next:"orbital-start"}]},{id:"orbital-icu",type:"info",module:5,title:"ICU Admission",summary:"ICU for CST (20-30% mortality), sepsis, AMS, intracranial extension, orbital compartment syndrome — neurosurgery/ophtho/ENT/ID consults",safetyLevel:"critical",body:`**ICU Admission for:**

**Cavernous Sinus Thrombosis (Chandler V):**
- High mortality (20-30%)
- Aggressive antibiotic therapy
- Consider anticoagulation
- Neurosurgery involvement

**Other ICU Indications:**
- Sepsis
- Altered mental status
- Intracranial extension (meningitis, brain abscess)
- Orbital compartment syndrome
- Hemodynamic instability

**Consults:**
- Neurosurgery
- Ophthalmology
- ENT
- Infectious disease

**Monitoring:**
- Continuous cardiac monitor
- Serial neuro exams
- Repeat imaging as indicated [1][2][5]`,citation:[1,2,5],options:[{label:"Complete — Return to Start",next:"orbital-start"}]},{id:"preseptal-dispo",type:"info",module:5,title:"Preseptal: Discharge",summary:"Preseptal discharge: amoxicillin-clavulanate BID x10d, mandatory 24-48h follow-up, return for worsening swelling/vision changes/pain with EOM",body:`**Discharge Criteria:**
- No orbital signs
- Able to tolerate PO
- Age >1 year (some say >5)
- Not toxic-appearing
- Reliable follow-up in 24-48 hours

**Discharge Medications:**

| Drug | Dose | Duration |
|------|------|----------|
| [Amoxicillin-clavulanate](#/drug/amoxicillin-clavulanate/pediatric uti) | 875/125mg PO BID | 10 days |
| If MRSA: **TMP-SMX DS** | 1 tab PO BID | Add to above |
| Alt: [Clindamycin](#/drug/clindamycin/skin soft tissue) | 300mg PO TID | 10 days |

**Pediatric:**
- Augmentin 45 mg/kg/day div BID
- Augmentin ES 90 mg/kg/day div BID (resistant strains)

**Return Precautions:**
- Worsening swelling despite antibiotics
- New vision changes
- Pain with eye movement
- Increasing fever
- Unable to open eye
- Nausea/vomiting

**Follow-up:** 24-48 hours mandatory [1][3]`,citation:[1,3],treatment:{firstLine:{drug:"Amoxicillin-clavulanate",dose:"875/125 mg (adult) or 45 mg/kg/day (peds)",route:"PO",frequency:"BID",duration:"10 days",notes:"Covers S. aureus, Streptococcus, H. influenzae"},alternative:{drug:"Augmentin ES (peds) or TMP-SMX DS add-on",dose:"90 mg/kg/day (Augmentin ES) or 1 tab TMP-SMX DS",route:"PO",frequency:"BID",duration:"10 days",notes:"Use Augmentin ES for resistant strains; add TMP-SMX if MRSA concern"},pcnAllergy:{drug:"Clindamycin",dose:"300 mg (adult) or 10-13 mg/kg/dose (peds)",route:"PO",frequency:"TID",duration:"10 days",notes:"Good MRSA and streptococcal coverage"},monitoring:"Mandatory follow-up in 24-48 hours. Return precautions: worsening swelling, new vision changes, pain with eye movement, increasing fever, unable to open eye, nausea/vomiting."},options:[{label:"Complete — Return to Start",next:"orbital-start"}]}],c=["Recognition","Differentiation","Imaging","Treatment","Disposition"],d=[{num:1,text:"EB Medicine. Pediatric Ophthalmologic Emergencies. 2024."},{num:2,text:"StatPearls. Orbital Cellulitis. 2024."},{num:3,text:"StatPearls. Periorbital Cellulitis. 2024."},{num:4,text:"OpenEvidence. Orbital Cellulitis ED Management. 2024."},{num:5,text:"StatPearls. Cavernous Sinus Thrombosis. 2024."}];export{b as ORBITAL_CELLULITIS_NODES,c as ORBITAL_CELLULITIS_MODULE_LABELS,a as ORBITAL_CELLULITIS_CRITICAL_ACTIONS,d as ORBITAL_CELLULITIS_CITATIONS};
