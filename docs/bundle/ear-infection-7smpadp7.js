import"./shared-x43f9v0e.js";var a=[{id:"ear-start",type:"question",module:1,title:"Ear Infection — Initial Assessment",body:`[Ear Infection Overview](#/info/ear-overview)

**Key Differentiating Features:**

• **Tragal tenderness** → Otitis Externa
• **Bulging TM** → Acute Otitis Media
• **Granulation tissue at bony-cartilaginous junction** → Malignant OE
• **Postauricular swelling/tenderness** → Mastoiditis
• **Fluffy debris, failed topical Abx** → Fungal (Otomycosis)

**Red Flags — Immediate Concern:**
• Facial nerve palsy (CN VII)
• Postauricular swelling with pinna protrusion
• Cranial nerve involvement
• Immunocompromised with severe pain
• Diabetes with OE not responding to treatment

What is the primary presentation?`,citation:[1,2,3],options:[{label:"Middle Ear Pain / TM Findings",description:"Bulging TM, effusion, ear pain without tragal tenderness",next:"ear-aom-assess"},{label:"Canal Inflammation / Tragal Tenderness",description:"Ear canal edema, debris, pain with pinna manipulation",next:"ear-oe-assess"},{label:"Postauricular Swelling",description:"Swelling behind ear, pinna displaced forward",next:"ear-mastoid-assess",urgency:"urgent"},{label:"Perforated TM / Drainage",description:"Visible perforation, otorrhea, recent trauma or AOM",next:"ear-perf-assess"}],summary:"Key differentiators: tragal tenderness=OE, bulging TM=AOM, postauricular swelling=mastoiditis, granulation tissue=malignant OE"},{id:"ear-aom-assess",type:"info",module:2,title:"Acute Otitis Media — Diagnosis",body:`**AOM Diagnostic Criteria**

**AAP 2013 Diagnostic Criteria — Diagnose AOM when:** [1][2]

• **Moderate-severe bulging of TM**, OR
• **New onset otorrhea** (not from OE), OR
• **Mild bulging** with recent (<48h) ear pain OR intense TM erythema

**Must have middle ear effusion (MEE)** confirmed by:
• Pneumatic otoscopy (decreased TM mobility)
• Tympanometry

**Key Point:** Bulging TM is the best discriminator — 92% of children with AOM have bulging vs 0% with OME (effusion only). [1]

**Cannot diagnose AOM without MEE** — TM erythema alone is insufficient (can be from crying, fever).`,citation:[1,2],next:"ear-aom-severity",summary:"AOM diagnosis: bulging TM (92% sensitive) + middle ear effusion; TM erythema alone is insufficient"},{id:"ear-aom-severity",type:"question",module:2,title:"AOM — Severity Assessment",body:`**Assess severity to guide treatment decision:** [1][2]

**Severe Symptoms (ANY of the following):**
• Moderate-severe otalgia
• Otalgia ≥48 hours duration
• Temperature ≥39°C (102.2°F)

**Mild Symptoms:**
• Otalgia <48 hours
• Fever <39°C
• Pain controlled with OTC analgesics

**Age considerations:**
• <6 months → Always treat
• 6-23 months → Treat bilateral AOM or severe symptoms
• ≥24 months → May observe mild unilateral or bilateral`,citation:[1,2],options:[{label:"Severe Symptoms",description:"Moderate-severe pain, otalgia ≥48h, or temp ≥39°C",next:"ear-aom-treat"},{label:"Mild Symptoms, Age <24 months, Bilateral",description:"Bilateral AOM in infant/toddler",next:"ear-aom-treat"},{label:"Mild Symptoms, Age ≥24 months",description:"Unilateral or bilateral, mild pain, tolerating PO",next:"ear-aom-observe"},{label:"Otorrhea with AOM",description:"Spontaneous TM perforation with drainage",next:"ear-aom-treat"}],summary:"Severe AOM: otalgia >=48h, temp >=39C, or moderate-severe pain → treat; mild symptoms age >=24mo → may observe"},{id:"ear-aom-observe",type:"info",module:2,title:"Watchful Waiting Option",body:`**AOM Watchful Waiting Protocol**

**Watchful Waiting Criteria (ALL must be met):** [1][2]

• Age ≥6 months
• Mild symptoms (pain <48h, temp <39°C)
• Unilateral OR bilateral with mild symptoms in child ≥24 months
• Reliable follow-up available within 48-72 hours
• Parent/caregiver understands when to fill prescription

**Safety-Net Antibiotic Prescription (SNAP):**
Give prescription with instructions NOT to fill unless:
• Persistent ear pain beyond 48 hours
• Severe pain not relieved with OTC meds
• Development of ear drainage
• Fever >39°C

**Evidence:** 80% of parents do NOT fill the prescription. [2]

**Exclusions from Watchful Waiting:**
• Age <6 months
• Tympanostomy tubes
• Immune deficiencies
• Craniofacial abnormalities
• Recurrent/chronic OM`,citation:[1,2],next:"ear-aom-analgesia",summary:"Watchful waiting: age >=6mo, mild symptoms, reliable follow-up 48-72h; give safety-net prescription — 80% never fill"},{id:"ear-aom-treat",type:"info",module:2,title:"AOM — Antibiotic Treatment",body:`[AOM Antibiotic Dosing](#/info/ear-aom-abx)

**First-Line: High-Dose Amoxicillin** [1][2][3]

| Population | Dose | Frequency | Duration |
|------------|------|-----------|----------|
| Children | 80-90 mg/kg/day | Divided BID | See below |
| Adults | 500-875 mg | TID or BID | 5-7 days |

**Duration by Age/Severity:**
• Children <2 years: **10 days**
• Children 2-5 years, mild-moderate: **7 days**
• Children ≥6 years, mild-moderate: **5-7 days**
• Children ≥2 years, severe: **10 days**
• Perforated TM: **10 days**

**Use Amoxicillin-Clavulanate if:** [3]
• Amoxicillin use within past 30 days
• Concurrent purulent conjunctivitis
• History of AOM refractory to amoxicillin
• Treatment failure after 48-72 hours

**Amox-Clav Dosing:**
• Children: 90 mg/kg/day (amox component) divided BID
• Adults: 875/125 mg BID × 5-10 days`,citation:[1,2,3],next:"ear-aom-allergy",summary:"First-line: high-dose amoxicillin 80-90mg/kg/day BID; use amox-clav if recent abx, purulent conjunctivitis, or failure"},{id:"ear-aom-allergy",type:"question",module:2,title:"Penicillin Allergy Status",body:`**Select penicillin allergy history:**

**Type I (Severe/Anaphylactic):**
• Anaphylaxis, angioedema, urticaria
• Immediate reaction within 1 hour
• Avoid penicillins. A cephalosporin with a dissimilar side chain (cefdinir, cefpodoxime, cefuroxime, ceftriaxone) can be given; reserve azithromycin for when no beta-lactam can be used. Avoid ALL beta-lactams only after a severe delayed reaction (SJS/TEN, DRESS)

**Non-Type I (Non-Severe):**
• Delayed rash (>24 hours)
• GI upset
• Cephalosporins usually safe (cross-reactivity <2%)`,citation:[3],options:[{label:"No Penicillin Allergy",description:"Proceed with amoxicillin or amox-clav",next:"ear-aom-analgesia"},{label:"Non-Type I Allergy",description:"Mild delayed rash only (no blistering, mucosal or organ involvement), GI upset: cephalosporins OK",next:"ear-aom-ceph"},{label:"Type I / Severe Allergy",description:"Anaphylaxis, urticaria, angioedema",next:"ear-aom-macro"}],summary:"PCN allergy: Type I (anaphylaxis) → avoid beta-lactams; Non-Type I → cephalosporins safe (<2% cross-react)"},{id:"ear-aom-ceph",type:"info",module:2,title:"Cephalosporin Alternatives",body:`**Non-Type I PCN Allergy — Cephalosporin Options:** [3]

| Drug | Pediatric Dose | Adult Dose | Duration |
|------|----------------|------------|----------|
| Cefdinir | 14 mg/kg/day ÷ q12-24h (max 600 mg/day) | 300 mg BID | 5-7 days |
| Cefuroxime | 30 mg/kg/day ÷ BID (max 500 mg/dose) | 500 mg BID | Children: 10 days if <2 y or severe; 7 days if 2-5 y; 5-7 days if ≥6 y. Adults: 5-7 days |
| Cefpodoxime | 10 mg/kg/day ÷ BID (max 200 mg/dose) | 200 mg BID | 5-7 days |

**Treatment Failure on First-Line:**
• [Ceftriaxone](#/drug/ceftriaxone/pediatric fever) 50 mg/kg IM daily × 3 days (max 1g/dose)

**Cross-Reactivity Note:**
Cephalosporin cross-reactivity with penicillin is <2% for non-Type I allergies. Safe to use.`,citation:[3],next:"ear-aom-analgesia",summary:"Non-Type I PCN allergy: cefdinir 14mg/kg/day, cefuroxime 30mg/kg/day, or cefpodoxime 10mg/kg/day; ceftriaxone IM x3 for failures"},{id:"ear-aom-macro",type:"info",module:2,title:"Macrolide Alternatives",body:`**Type I (Severe) PCN Allergy — Avoid ALL Beta-Lactams:** [3]

| Drug | Pediatric Dose | Adult Dose | Duration |
|------|----------------|------------|----------|
| Azithromycin | Day 1: 10 mg/kg (max 500 mg) | 500 mg | Day 1 |
| | Days 2-5: 5 mg/kg (max 250 mg) | 250 mg | Days 2-5 |

**Alternative 3-Day Course:**
• Azithromycin 10 mg/kg/day × 3 days (max 500 mg)

**⚠️ Important Limitation:**
Macrolides have LIMITED efficacy against:
• H. influenzae (many strains resistant)
• Many S. pneumoniae strains

Use ONLY when beta-lactams are truly contraindicated.`,citation:[3],next:"ear-aom-analgesia",summary:"Type I PCN allergy: azithromycin 10mg/kg day 1 then 5mg/kg days 2-5; limited efficacy vs H. flu and S. pneumo"},{id:"ear-aom-analgesia",type:"info",module:2,title:"Pain Management",body:`**Adequate analgesia is essential** — pain may persist 24-48 hours after antibiotics started. [1]

**Oral Analgesics (First-Line):**

| Drug | Pediatric Dose | Adult Dose | Frequency |
|------|----------------|------------|----------|
| Acetaminophen | 15 mg/kg/dose (max 5 doses/24 h) | 650 mg q4-6h or 1000 mg q6h (max 3 g/24 h OTC; never above 4 g/24 h) | q4-6h PRN (q6h for 1000 mg) |
| Ibuprofen | 10 mg/kg/dose | 400-600 mg | q6-8h PRN |

**Topical Anesthetic Drops:**
• Antipyrine/benzocaine otic drops (formerly Auralgan): do NOT prescribe. Unapproved product; FDA ordered these off the US market in 2015 (allergic reactions; fatal infant methemoglobinemia reported with a benzocaine otic product)
• 1% lidocaine drops may provide additional relief
• **Contraindicated if TM perforated**
• Limited evidence; not FDA-approved for AOM

**NOT Recommended:**
• Decongestants — no benefit, side effects
• Antihistamines — no benefit for AOM`,citation:[1,4],next:"ear-aom-followup",summary:"Pain management: acetaminophen 15mg/kg or ibuprofen 10mg/kg; topical drops (contraindicated if TM perforated)"},{id:"ear-aom-followup",type:"info",module:2,title:"Follow-Up & Referral",body:`**Follow-Up Instructions:**
• Return if no improvement in 48-72 hours
• Return immediately if worsening (fever, severe pain, swelling behind ear)
• Hearing should return to normal within 2-3 months

**Treatment Failure (No improvement at 48-72h):**
• Switch to amox-clav if on amoxicillin
• Consider ceftriaxone IM × 3 days
• ENT referral if multiple failures

**ENT Referral Indications:**
• **Recurrent AOM:** 3 episodes in 6 months OR 4 in 12 months
• Treatment failures despite escalated therapy
• Chronic OME (>3 months with hearing loss)
• Suspected cholesteatoma
• Tympanostomy tube consideration

**Tympanostomy Tubes (AAO-HNSF 2022):**
• Recurrent AOM with MEE at time of evaluation
• Reduces recurrence frequency significantly`,citation:[1,5],next:"ear-dispo",summary:"Follow-up 48-72h if no improvement; ENT referral for recurrent AOM (3 in 6mo or 4 in 12mo) or treatment failures"},{id:"ear-oe-assess",type:"question",module:3,title:"Otitis Externa — Risk Assessment",body:`**Otitis Externa Overview**

**Classic OE Features:** [6]
• Rapid onset (<48 hours)
• **Tragal tenderness** (classic finding)
• Pain with pinna manipulation
• Ear canal edema, erythema, debris
• ± Otorrhea

**Distinguish from AOM:**
• OE: Tragal tenderness, visible canal inflammation
• AOM: TM findings, no tragal tenderness

**Assess for Malignant OE Risk Factors:**`,citation:[6,7],options:[{label:"Low Risk — Typical OE",description:"Immunocompetent, no diabetes, first episode",next:"ear-oe-treat"},{label:"Diabetes or Immunocompromised",description:"DM, HIV, chemo, transplant, elderly",next:"ear-oe-risk",urgency:"urgent"},{label:"Failed Topical Treatment",description:"No improvement after 7-10 days of topical therapy",next:"ear-oe-failed",urgency:"urgent"},{label:"Suspect Fungal (Otomycosis)",description:"Fluffy debris, itching > pain, failed antibacterials",next:"ear-fungal-assess"}],summary:"OE: tragal tenderness (classic), pain with pinna manipulation, canal edema; distinguish from AOM by location"},{id:"ear-oe-risk",type:"question",module:3,title:"Malignant OE Red Flags",body:`[Malignant OE Red Flags](#/info/ear-moe-flags)

**Assess for Necrotizing (Malignant) Otitis Externa:** [7][8]

**High-Risk Red Flags:**
• **Granulation tissue** at bony-cartilaginous junction of EAC
• **Cranial nerve palsy** (CN VII most common, also IX, X, XI, XII)
• **Severe, deep, unrelenting pain** disproportionate to exam
• **Trismus**
• OE not responding to topical treatment after 7-10 days
• Fever in setting of OE

**Malignant OE is an EMERGENCY** — osteomyelitis of skull base, mortality up to 20% if untreated.

Are ANY red flags present?`,citation:[7,8],options:[{label:"Red Flags Present",description:"Granulation tissue, CN palsy, severe pain, trismus, fever",next:"ear-moe-workup",urgency:"critical"},{label:"No Red Flags — High-Risk Patient",description:"Diabetic/immunocompromised but no red flags yet",next:"ear-oe-treat-escalate"}],summary:"Malignant OE red flags: granulation tissue, CN VII palsy, severe disproportionate pain, trismus, failed topical Rx"},{id:"ear-oe-treat",type:"info",module:3,title:"OE — Topical Treatment",body:`[OE Treatment Guide](#/info/ear-oe-treatment)

**First-Line Topical Antibiotics:** [6][9]

| Medication | Dose | Frequency | Duration |
|------------|------|-----------|----------|
| Cipro/dex (Ciprodex) | 4 drops | BID | 7 days |
| Ofloxacin 0.3% | 5-10 drops | Daily | 7 days |
| Ciprofloxacin 0.2% | Contents of 1 single-use container (0.25 mL) | BID | 7 days |

**Acidifying Agents (Mild OE/Prevention; intact TM only):**
• **Do NOT use if TM perforation or a tympanostomy tube is known or suspected** (label contraindication). Use a non-ototoxic fluoroquinolone drop (ofloxacin or ciprofloxacin/dexamethasone) instead
• Acetic acid 2%: 5 drops TID × 7 days
• Acetic acid/hydrocortisone: 5 drops TID-QID × 7 days

**Administration Technique:**
1. Warm drops in hands 1-2 minutes
2. Lie with affected ear up
3. Instill drops
4. Maintain position 60 seconds
5. Keep ear DRY between treatments

**Severe Swelling — Place Ear Wick:**
If canal too swollen for drops to penetrate, insert wick (Merocel, Pope Oto-Wick) and apply drops to external end.`,citation:[6,9],next:"ear-oe-wick",summary:"Topical fluoroquinolone drops: Ciprodex 4 drops BID or ofloxacin daily × 7 days; keep ear dry"},{id:"ear-oe-wick",type:"info",module:3,title:"Ear Wick Placement",body:`**When to Place Ear Wick:** [9]
• Severe ear canal edema preventing drop penetration
• Canal too swollen to visualize TM
• Drops not reaching deep canal

**Wick Options:**
• Commercial expandable wicks (Merocel, Pope Oto-Wick)
• 0.25-inch gauze packing

**Technique:**
1. Clean canal of debris if possible (suction or curette)
2. Insert wick gently into canal
3. Apply antibiotic drops to external end of wick
4. Drops will wick into canal
5. Apply drops 2-4 times daily per medication frequency

**Follow-Up:**
• Wick typically falls out as swelling decreases (2-3 days)
• Remove manually if not out by 48-72 hours
• Re-evaluate if no improvement in 48-72 hours`,citation:[9],next:"ear-oe-oral",summary:"Ear wick for severe swelling: insert wick, apply drops to external end; wick falls out in 2-3 days as swelling resolves"},{id:"ear-oe-oral",type:"info",module:3,title:"When Oral Antibiotics Needed",body:`**Indications for Oral Antibiotics:** [6][9]

• Infection extending beyond ear canal (cellulitis of face/neck)
• Fever
• Immunocompromised patients
• Diabetes mellitus
• Severe edema preventing topical penetration even with wick
• Failed topical therapy after 7-10 days

**Oral Antibiotic Options:**

| Medication | Dose | Frequency | Duration |
|------------|------|-----------|----------|
| Ciprofloxacin | 500 mg | BID | 10 days |
| Cephalexin | 500 mg | QID | 10 days |

**Choose based on:**
• Cipro if Pseudomonas suspected (water exposure, diabetic)
• Cephalexin if Staph more likely

**Note:** 20-40% of OE patients receive oral antibiotics inappropriately. Reserve for above indications only.`,citation:[6,9],next:"ear-dispo",summary:"Oral abx for OE: only if extension beyond canal, fever, immunocompromised, DM, or failed topical; cipro 500mg BID × 10d"},{id:"ear-oe-treat-escalate",type:"info",module:3,title:"High-Risk OE — Escalated Treatment",body:`**High-Risk Patient (DM/Immunocompromised) WITHOUT Red Flags:** [7][8]

**Treatment:**
• Start topical fluoroquinolone drops (Ciprodex or ofloxacin)
• LOWER threshold for oral antibiotics
• Consider starting oral ciprofloxacin 500 mg BID empirically

**Close Monitoring:**
• Re-evaluate in 48-72 hours
• Obtain baseline ESR, CRP (will help monitor if progresses)
• Consider early ENT referral

**Escalation Triggers — Return Immediately If:**
• Worsening pain despite treatment
• Development of cranial nerve symptoms
• Fever
• Granulation tissue develops
• No improvement in 1 week

**If ANY Red Flags Develop → Malignant OE Workup**`,citation:[7,8],next:"ear-dispo",summary:"High-risk OE: lower threshold for oral cipro; baseline ESR/CRP; close follow-up 48-72h; immediate return if red flags develop"},{id:"ear-oe-failed",type:"question",module:3,title:"Failed Topical Treatment",body:`**OE Not Responding Within 48-72 Hours of Topical Therapy:**

Consider:
• **Malignant OE** (especially in diabetic/immunocompromised)
• **Fungal infection** (otomycosis)
• **Incorrect diagnosis** (contact dermatitis, psoriasis, carcinoma)
• **Resistant organism**

**Next Step Based on Clinical Picture:**`,citation:[7,10],options:[{label:"Diabetic / Immunocompromised",description:"High suspicion for malignant OE",next:"ear-moe-workup",urgency:"critical"},{label:"Fluffy Debris / Itching > Pain",description:"Suspect fungal (otomycosis)",next:"ear-fungal-assess"},{label:"Immunocompetent, No Fungal Signs",description:"Consider resistant bacteria, dermatitis",next:"ear-oe-refer"}],summary:"Failed topical OE treatment: rule out malignant OE (in DM/immunocompromised), fungal, or alternative diagnosis"},{id:"ear-oe-refer",type:"info",module:3,title:"ENT Referral for Refractory OE",body:`**Refractory OE in Immunocompetent Patient:**

**Consider Alternative Diagnoses:**
• Contact dermatitis (nickel earrings, hearing aids, ear drops)
• Psoriasis
• Seborrheic dermatitis
• Squamous cell carcinoma (rare but important)
• Chronic granulomatous conditions

**Management:**
• Culture ear canal drainage
• ENT referral for examination, possible biopsy
• May need steroid drops if inflammatory condition
• Allergy evaluation if contact dermatitis suspected

**Referral Urgency:**
• Routine if stable and improving slowly
• Urgent if any red flags or high-risk features`,citation:[6],next:"ear-dispo",summary:"Refractory OE in immunocompetent: consider contact dermatitis, psoriasis, carcinoma; culture and ENT referral"},{id:"ear-moe-workup",type:"info",module:4,title:"Malignant OE — Workup",body:`**Malignant OE Overview**

**THIS IS AN EMERGENCY** — Skull base osteomyelitis, mortality up to 20%.

**Laboratory Studies:** [7][8]

| Test | Expected Finding |
|------|------------------|
| ESR | Elevated (often >65-100 mm/h) |
| CRP | Elevated |
| WBC | Usually normal or mildly elevated |
| Glucose | Check/optimize in diabetics |
| Creatinine | Baseline for antibiotic dosing |

**Imaging:**

| Modality | Indication |
|----------|------------|
| **CT with contrast** | First-line: bone erosion, soft tissue extent |
| **MRI** | Better for soft tissue, intracranial extension |
| **Tc-99m bone scan** | Disease activity (sensitive, not specific) |
| **Gallium-67 / FDG-PET** | Treatment response monitoring |

**Cultures:**
• Culture ear canal drainage
• Blood cultures if febrile`,citation:[7,8],next:"ear-moe-treatment",summary:"Malignant OE workup: ESR/CRP (invariably elevated), CT with contrast for bone involvement, culture drainage"},{id:"ear-moe-treatment",type:"info",module:4,title:"Malignant OE — Treatment",body:`**Malignant OE IV Antibiotics**

**Pseudomonas Coverage is ESSENTIAL** (>95% of cases) [7][8]

**First-Line IV Treatment:**

| Medication | Dose | Route | Duration |
|------------|------|-------|----------|
| Ciprofloxacin | 400 mg IV q8-12h | IV→PO | 6-8 weeks minimum |

**Alternative IV Regimens (if FQ resistance or allergy):**

| Medication | Dose | Frequency |
|------------|------|----------|
| Ceftazidime | 2g IV | q8h |
| Piperacillin-tazobactam | 4.5g IV | q6h |
| Cefepime | 2g IV | q8h |
| Meropenem | 1g IV | q8h |

**Treatment Duration:**
• **Minimum 6 weeks** of culture-directed therapy
• Continue until clinical resolution AND normalized ESR/CRP
• Some cases require up to 29 weeks

**Consults Required:**
• Otolaryngology (debridement)
• Infectious Disease
• Neurosurgery (if intracranial involvement)`,citation:[7,8],next:"ear-moe-admit",summary:"Malignant OE: IV ciprofloxacin 400mg q8h or anti-pseudomonal beta-lactam; 6-8 weeks minimum; ENT + ID consult"},{id:"ear-moe-admit",type:"result",module:4,title:"Admit — Malignant OE",body:"Necrotizing otitis externa requires admission for IV antibiotics and multidisciplinary care.",recommendation:`**ADMISSION REQUIRED**

**Diagnosis:** Necrotizing (Malignant) Otitis Externa

**Disposition:**
• Admit to medicine or ENT service
• IV antibiotics × 6-8 weeks
• PICC line for outpatient IV after stabilization

**Consults:**
• ENT (surgical debridement of granulation tissue)
• Infectious Disease
• Neurosurgery (if intracranial extension)
• Endocrinology (diabetes optimization critical for healing)

**Monitoring:**
• Weekly ESR/CRP during treatment
• Repeat imaging (Gallium or PET) to assess response
• Audiometry baseline

**Glucose Control:**
Optimize diabetes — critical for treatment success.`,citation:[7,8],summary:"Admit for malignant OE: IV abx 6-8 weeks, ENT debridement, ID consult, optimize glucose control"},{id:"ear-fungal-assess",type:"info",module:5,title:"Otomycosis — Assessment",body:`**Otomycosis Overview**

**When to Suspect Fungal Otitis:** [10]

• OE not responding to topical antibacterials
• Immunocompromised patient
• Prolonged antibiotic use (topical or systemic)
• Chronic otorrhea
• Previous otomycosis
• Humid climate / frequent water exposure

**Visual Findings:**

**Aspergillus spp (90% of cases):**
• Black or yellow dots/spores
• Fuzzy white or gray masses
• "Wet newspaper" or cotton-like debris
• Black-headed hyphae visible

**Candida spp (10% of cases):**
• Thick, creamy white discharge
• White, cheesy material

**Symptoms:**
• Intense itching (often > pain)
• Fullness sensation
• Hearing loss
• Minimal erythema compared to bacterial OE`,citation:[10],next:"ear-fungal-treat",summary:"Otomycosis: suspect if failed antibacterials, itching > pain; Aspergillus (black spores, fuzzy debris) or Candida (white cheesy)"},{id:"ear-fungal-treat",type:"info",module:5,title:"Otomycosis — Treatment",body:`**Step 1: Aural Toilet (ESSENTIAL)** [10]
• Thorough cleaning/suctioning of fungal debris
• Do NOT irrigate (promotes fungal spread)
• May need repeated cleanings

**Step 2: Topical Antifungals**

| Medication | Dose | Frequency | Duration |
|------------|------|-----------|----------|
| Clotrimazole 1% solution | Fill canal | BID | 14 days |
| Miconazole 2% | Fill canal | BID | 14 days |
| Acetic acid 2% | 5 drops | TID-QID | 14 days |

**Clotrimazole efficacy: 95-100%** — broad-spectrum against Aspergillus and Candida, not ototoxic.

**Step 3: Keep Dry**
• Avoid water exposure
• Cotton ball with petroleum jelly for showering

**Refractory Cases:**
• Oral itraconazole 100-200 mg daily × 2-4 weeks
• Oral fluconazole 100-200 mg daily × 2-4 weeks (better for Candida)

**Follow-Up:** 2 weeks for response assessment. High recurrence rate.`,citation:[10],next:"ear-dispo",summary:"Otomycosis: aural toilet (no irrigation), clotrimazole 1% BID × 14 days, keep ear dry; high recurrence rate"},{id:"ear-perf-assess",type:"question",module:6,title:"TM Perforation — Etiology",body:`[TM Perforation Overview](#/info/ear-perf-overview)

**Traumatic Perforation:**
• Direct trauma (Q-tips, bobby pins, pencils)
• Barotrauma (diving, flying, blast)
• Slag/welding burns
• Slap to ear
• Usually clean edges, central location

**Infectious Perforation:**
• Complication of AOM
• Spontaneous rupture from pressure
• Often with purulent drainage
• Pain typically IMPROVES after rupture (pressure release)

**Etiology:**`,citation:[11,12],options:[{label:"Traumatic Perforation",description:"Direct injury, barotrauma, blast",next:"ear-perf-trauma"},{label:"Infectious / AOM Complication",description:"Spontaneous rupture with purulent drainage",next:"ear-perf-infection"}],summary:"TM perforation: traumatic (direct injury, barotrauma) or infectious (AOM complication, pain improves after rupture)"},{id:"ear-perf-trauma",type:"info",module:6,title:"Traumatic TM Perforation",body:`**Assessment:**
• Document size and location of perforation
• Test hearing (Weber and Rinne)
• Assess for vertigo (inner ear involvement)
• Check facial nerve function
• Look for CSF leak (clear watery fluid)

**Safe Drops for Perforated TM:** [11][12]

**USE (Fluoroquinolones — non-ototoxic):**
• Ciprofloxacin 0.3% — 3-4 drops BID
• Ofloxacin 0.3% — 5-10 drops daily
• Ciprofloxacin/dexamethasone — 4 drops BID

**AVOID (Ototoxic Aminoglycosides):**
• Neomycin
• Tobramycin
• Polymyxin B
• Gentamicin
• Alcohol-containing drops

**Urgent ENT Referral:**
• Sensorineural hearing loss
• Vertigo
• Suspected ossicular damage
• Facial nerve palsy
• CSF leak`,citation:[11,12],next:"ear-perf-healing",summary:"Traumatic TM perf: only use fluoroquinolone drops (ofloxacin, cipro) — aminoglycosides are ototoxic; urgent ENT if SNHL or vertigo"},{id:"ear-perf-infection",type:"info",module:6,title:"Infectious TM Perforation",body:`**AOM with Spontaneous Perforation:**

**Treatment:** [1][11]
• Treat as AOM (oral antibiotics)
• Amoxicillin 80-90 mg/kg/day divided BID × **10 days** (longer course for perforation)
• OR Amox-clav if indicated

**Topical Drops (Safe for Perforated TM):**
• Ofloxacin 0.3% — 5-10 drops daily × 7 days
• Ciprofloxacin/dexamethasone — 4 drops BID
• May help clear drainage faster

**Pain Management:**
• Acetaminophen/ibuprofen
• **Do NOT use benzocaine drops** (TM perforated)

**Follow-Up:**
• Recheck in 2-4 weeks to assess healing
• Most AOM perforations heal within 1 month`,citation:[1,11],next:"ear-perf-healing",summary:"Infectious TM perf: oral amoxicillin × 10 days (extended course) + fluoroquinolone drops; most heal within 1 month"},{id:"ear-perf-healing",type:"info",module:6,title:"Healing Expectations",body:`**Spontaneous Closure Rates:** [12]

• Overall: **80-94% heal spontaneously**
• Traumatic perforations: 85-94%
• AOM perforations: 94% within 1 month

**Healing Timeline:**

| Perforation Size | Expected Healing Time |
|------------------|----------------------|
| Small (<25% TM) | 2-4 weeks |
| Medium (25-50%) | 3-4 weeks |
| Large (>50%) | ~47 days; many fail to heal |
| Marginal perforation | 45% not healed at 12 weeks |

**Factors Affecting Healing:**
• Size (larger = less likely to heal)
• Location (central better than marginal)
• Wet vs dry (dry heals faster)
• Infection (delays healing)

**Patient Instructions:**
• Keep ear DRY (cotton ball + petroleum jelly for showering)
• No swimming until healed
• Avoid forceful nose blowing
• Follow-up in 2-4 weeks

**Surgical Repair (Tympanoplasty):**
• Perforation persisting >2-3 months
• Large defects unlikely to heal
• Success rate: 90-95%`,citation:[12],next:"ear-dispo",summary:"TM healing: 80-94% spontaneous closure; small perfs 2-4 weeks; keep dry; tympanoplasty if persisting >2-3 months"},{id:"ear-mastoid-assess",type:"info",module:7,title:"Mastoiditis — Assessment",body:`**Mastoiditis Overview**

**Classic Triad:** [13]
1. **Postauricular swelling and erythema** (over mastoid process)
2. **Tenderness over mastoid**
3. **Protrusion/displacement of pinna** (pushed forward and outward)

**Other Signs:**
• Fever
• Otalgia
• Otorrhea (often profuse, may have pulsatile quality)
• Loss of postauricular crease
• Fluctuance (if subperiosteal abscess)
• History of recent or concurrent AOM

**Intracranial Complications (6-23% of cases):**
• Headache
• Altered mental status
• Nuchal rigidity
• Seizures
• Focal neurological signs

**⚠️ This is a SURGICAL EMERGENCY if abscess present**`,citation:[13],next:"ear-mastoid-workup",summary:"Mastoiditis triad: postauricular swelling, mastoid tenderness, pinna protrusion; 6-23% have intracranial complications"},{id:"ear-mastoid-workup",type:"info",module:7,title:"Mastoiditis — Workup",body:`**Laboratory Studies:**
• CBC with differential
• BMP, CRP
• Blood cultures

**Imaging — CT with IV Contrast:** [13]

| Finding | Significance |
|---------|-------------|
| Mastoid opacification | Non-specific (also in AOM/OME) |
| Loss of bony septae | **Coalescent mastoiditis** |
| Cortical bone destruction | Advanced disease |
| Subperiosteal abscess | **Requires surgical drainage** |
| Tegmen defect | Intracranial extension risk |
| Sigmoid plate erosion | Lateral sinus thrombosis risk |

**Indications for CT:**
• Confirm clinical diagnosis
• No improvement after 24-48 hours IV antibiotics
• New focal neurological signs
• Clinical deterioration
• Suspected subperiosteal abscess

**MRI if:**
• Suspected intracranial extension
• Cranial nerve involvement`,citation:[13],next:"ear-mastoid-treat",summary:"Mastoiditis workup: CT with contrast looking for coalescent mastoiditis, subperiosteal abscess, intracranial extension"},{id:"ear-mastoid-treat",type:"info",module:7,title:"Mastoiditis — Treatment",body:`**Mastoiditis IV Antibiotics**

**Common Pathogens:**
• Streptococcus pneumoniae (most common)
• Streptococcus pyogenes (GAS)
• Staphylococcus aureus
• Haemophilus influenzae
• Pseudomonas (if chronic OM, tubes, recent abx)

**First-Line Empiric Regimens:** [13][14]

| Scenario | Antibiotic | Pediatric Dose | Adult Dose |
|----------|------------|----------------|------------|
| Standard | Ceftriaxone | 50-100 mg/kg/day ÷ q12-24h | 1-2g IV daily |
| | + Clindamycin | 30-40 mg/kg/day ÷ q6-8h | 600-900 mg IV q8h |
| Alternative | Ampicillin-sulbactam | 50 mg/kg q6h | 1.5-3g IV q6h |

**Add Vancomycin if:**
• MRSA risk factors
• No improvement on initial therapy
• Pediatric: 15 mg/kg IV q6h
• Adult: 15-20 mg/kg IV q8-12h

**Pseudomonas Coverage (chronic OM, tubes):**
• Piperacillin-tazobactam 100 mg/kg IV q6h (peds) / 4.5g IV q6h (adult)

**Duration:**
• IV therapy: 7-14 days
• Total course: 14 days minimum`,citation:[13,14],next:"ear-mastoid-surgery",summary:"Mastoiditis: ceftriaxone + clindamycin IV; add vancomycin if MRSA risk; ENT consult for surgical evaluation"},{id:"ear-mastoid-surgery",type:"info",module:7,title:"Surgical Indications",body:`**Absolute Indications for Surgery:** [13]

• **Subperiosteal abscess** → Incision and drainage
• **Coalescent mastoiditis on CT** → Myringotomy + mastoidectomy
• **Intracranial complication** (abscess, thrombosis)
• **No improvement after 48 hours IV antibiotics**

**Surgical Options:**

| Procedure | Indication |
|-----------|------------|
| Myringotomy ± tube | Drain middle ear, obtain culture |
| Subperiosteal abscess I&D | Fluctuant postauricular collection |
| Cortical mastoidectomy | Coalescent mastoiditis, failed medical therapy |
| Radical mastoidectomy | Extensive disease, cholesteatoma |

**Complications Requiring Surgical Management:**
• Bezold's abscess (neck extension via mastoid tip)
• Labyrinthitis
• Petrous apicitis
• Lateral sinus thrombosis (may need anticoagulation)
• Epidural/brain abscess
• Meningitis`,citation:[13],next:"ear-mastoid-admit",summary:"Surgical indications: subperiosteal abscess, coalescent mastoiditis, intracranial complication, or failed 48h IV abx"},{id:"ear-mastoid-admit",type:"result",module:7,title:"Admit — Mastoiditis",body:"Mastoiditis requires admission for IV antibiotics and urgent ENT evaluation.",recommendation:`**ADMISSION REQUIRED**

**Diagnosis:** Acute Mastoiditis

**Disposition:**
• Admit to pediatrics or medicine/ENT service
• IV antibiotics minimum 7-14 days

**Orders:**
• IV access
• Ceftriaxone + clindamycin (± vancomycin)
• CT temporal bone with IV contrast if not done
• Blood cultures
• Pain management

**Consults:**
• ENT (urgent) — surgical evaluation
• Infectious Disease if complex
• Neurosurgery if intracranial involvement

**Monitoring:**
• Neurologic checks q4h (if CNS concern)
• Daily exam for abscess formation
• Repeat CT if no improvement in 48 hours`,citation:[13,14],summary:"Admit mastoiditis: IV ceftriaxone + clindamycin, CT temporal bone, urgent ENT consult, neuro checks if CNS concern"},{id:"ear-dispo",type:"question",module:1,title:"Disposition",body:"**Final Disposition:**",options:[{label:"Discharge Home",description:"Uncomplicated AOM or OE, reliable follow-up",next:"ear-discharge"},{label:"ENT Referral (Outpatient)",description:"Recurrent infections, refractory OE, TM perforation not healing",next:"ear-discharge"},{label:"Admission Required",description:"Mastoiditis, malignant OE, intracranial complications",next:"ear-admit-final",urgency:"urgent"}]},{id:"ear-discharge",type:"result",module:1,title:"Discharge Instructions",body:"Uncomplicated ear infection — safe for discharge with appropriate follow-up.",recommendation:`**Ear Infection — Discharge Instructions**

**Return Immediately If:**
• Swelling or redness behind the ear
• Facial weakness or drooping
• Severe headache or stiff neck
• High fever (>39°C/102.2°F)
• Worsening pain despite treatment
• Dizziness or hearing loss

**General Instructions:**
• Keep ear DRY (cotton ball + petroleum jelly for showering)
• Complete full course of antibiotics
• Pain medication as prescribed
• No swimming until cleared

**Follow-Up:**
• Primary care in 2-4 weeks
• Sooner if no improvement in 48-72 hours
• ENT referral if recurrent infections`,citation:[1,6],summary:"Discharge: return if postauricular swelling, facial weakness, high fever, or worsening; keep ear dry; follow-up 2-4 weeks"},{id:"ear-admit-final",type:"result",module:1,title:"Admission — Ear Emergency",body:"Serious ear infection requiring admission for IV antibiotics and specialist consultation.",recommendation:`**ADMISSION REQUIRED**

**Potential Diagnoses:**
• Acute Mastoiditis
• Necrotizing (Malignant) Otitis Externa
• Intracranial Extension of Infection

**Immediate Actions:**
• IV antibiotics (see specific condition)
• CT temporal bone with contrast
• ENT consult (urgent)
• Blood cultures
• Baseline labs (CBC, BMP, ESR, CRP)

**Consults as Needed:**
• Infectious Disease
• Neurosurgery (if intracranial involvement)
• Endocrinology (diabetes optimization)`,summary:"Admit for mastoiditis, malignant OE, or intracranial extension: IV abx, CT temporal bone, urgent ENT consult"}],b=["Initial Assessment","Acute Otitis Media","Otitis Externa","Malignant OE","Otomycosis","Perforated TM","Mastoiditis"],c=[{num:1,text:"Lieberthal AS, et al. The Diagnosis and Management of Acute Otitis Media. AAP Clinical Practice Guideline. Pediatrics. 2013;131(3):e964-e999."},{num:2,text:"Siddiq S, Grainger J. The diagnosis and management of acute otitis media: American Academy of Pediatrics Guidelines 2013. Arch Dis Child Educ Pract Ed. 2015;100(4):193-197."},{num:3,text:"Acute Otitis Media Empiric Therapy. Medscape Reference. Updated 2024."},{num:4,text:"Foxlee R, et al. Topical analgesia for acute otitis media. Cochrane Database Syst Rev. 2006;(3):CD005657."},{num:5,text:"Rosenfeld RM, et al. Clinical Practice Guideline: Tympanostomy Tubes in Children (Update). AAO-HNSF. Otolaryngol Head Neck Surg. 2022;166(1_suppl):S1-S55."},{num:6,text:"Rosenfeld RM, et al. Clinical Practice Guideline: Acute Otitis Externa. AAO-HNSF. Otolaryngol Head Neck Surg. 2014;150(1 Suppl):S1-S24."},{num:7,text:"Carfrae MJ, Kesser BW. Malignant Otitis Externa. Otolaryngol Clin North Am. 2008;41(3):537-549."},{num:8,text:"Necrotizing (Malignant) External Otitis. StatPearls. NCBI Bookshelf. Updated 2024."},{num:9,text:"Schaefer P, Baugh RF. Acute Otitis Externa: An Update. Am Fam Physician. 2012;86(11):1055-1061."},{num:10,text:"Vennewald I, Klemm E. Otomycosis: Diagnosis and Treatment. Clin Dermatol. 2010;28(2):202-211."},{num:11,text:"Isaacson B, et al. Ototopical agents: a review of the literature. Ann Otol Rhinol Laryngol. 2003;112(8):691-697."},{num:12,text:"Lou ZC, et al. Traumatic tympanic membrane perforation: a study of etiology and factors affecting outcome. Am J Otolaryngol. 2012;33(5):549-555."},{num:13,text:"Laulajainen-Hongisto A, et al. Acute Mastoiditis in Children: Diagnostic and Treatment Challenges. Int J Pediatr Otorhinolaryngol. 2021;144:110666."},{num:14,text:"Johns Hopkins Acute Mastoiditis Clinical Pathway. Johns Hopkins All Children's Hospital. Updated 2020."}],d=[{text:"Malignant OE Red Flags: granulation tissue at bony-cartilaginous junction, cranial nerve palsy (especially CN VII), severe disproportionate pain, diabetes/immunocompromised — requires CT and admission",nodeId:"ear-oe-risk"},{text:"Mastoiditis Classic Triad: postauricular swelling, mastoid tenderness, pinna protrusion — surgical emergency if abscess present",nodeId:"ear-mastoid-assess"},{text:"AVOID ototoxic drops in perforated TM: no neomycin, tobramycin, polymyxin B, gentamicin — use fluoroquinolones (ofloxacin, ciprofloxacin) only",nodeId:"ear-perf-trauma"},{text:"AOM diagnosis requires middle ear effusion (pneumatic otoscopy) — TM erythema alone is insufficient; bulging TM is 92% sensitive for AOM",nodeId:"ear-aom-assess"},{text:"Watchful waiting for AOM: age ≥6mo, mild symptoms, reliable follow-up — 80% of parents never fill the safety-net prescription",nodeId:"ear-aom-observe"},{text:"Fungal OE (otomycosis): failed antibacterials + fluffy debris + itching > pain — treat with aural toilet + clotrimazole, NOT antibacterial drops",nodeId:"ear-fungal-assess"}];export{a as EAR_INFECTION_NODES,b as EAR_INFECTION_MODULE_LABELS,d as EAR_INFECTION_CRITICAL_ACTIONS,c as EAR_INFECTION_CITATIONS};
