import"./shared-ejajptqh.js";var b=[{text:"ABI unreliable in diabetics - use TBI (toe-brachial index) instead",nodeId:"dfw-vascular-intro"},{text:"25% of acute Charcot is misdiagnosed as cellulitis/gout/DVT - red hot swollen foot WITHOUT wound",nodeId:"dfw-charcot-intro"},{text:"Do NOT treat uninfected ulcers with antibiotics - even if osteomyelitis on imaging",nodeId:"dfw-infection-intro"},{text:"Probe-to-bone positive + positive X-ray = osteomyelitis very likely (>90%)",nodeId:"dfw-osteo-combined"},{text:"Wet gangrene + sepsis = EMERGENT surgical amputation",nodeId:"dfw-wet-gangrene"},{text:"Necrotizing fasciitis - LRINEC ≥6 suspicious, do NOT delay surgery for imaging",nodeId:"dfw-nec-fasc"},{text:"Offloading (total contact cast) as important as antibiotics - 90% healing rate",nodeId:"dfw-offloading"},{text:"IDSA Grade 4 (severe) = vancomycin + piperacillin-tazobactam, STAT surgical consult",nodeId:"dfw-grade4-severe"},{text:"Acute Charcot requires strict non-weight-bearing immediately - permanent deformity risk",nodeId:"dfw-charcot-management"},{text:"TcPO2 <25 mmHg or toe pressure <30 mmHg = healing unlikely without revascularization",nodeId:"dfw-vascular-tcpo2"}],a=[{id:"dfw-start",type:"info",module:1,title:"Diabetic Foot Wounds: Initial Assessment",body:`**Diabetic foot ulcers (DFUs) affect 15-25% of diabetics** and precede 85% of diabetes-related amputations.

**The "diabetic foot triad":**
1. **Neuropathy** - loss of protective sensation
2. **Peripheral arterial disease (PAD)** - ischemia
3. **Infection** - polymicrobial, often indolent

**ED priorities:**
1. Rule out limb-threatening emergencies (nec fasc, wet gangrene, severe ischemia)
2. Classify wound severity using validated systems
3. Assess vascular status (ABI unreliable in diabetics - use TBI)
4. Determine infection severity (IDSA Grade 1-4)
5. Evaluate for osteomyelitis
6. Recognize acute Charcot neuroarthropathy

**Key pearl:** 25% of acute Charcot is misdiagnosed as cellulitis, gout, or DVT. [1][2]`,citation:[1,2],calculatorLinks:[{id:"dfw-wagner-pedis",label:"Wagner/PEDIS Classification"},{id:"dfw-idsa-severity",label:"IDSA Infection Severity"}],next:"dfw-emergencies",summary:"Diabetic foot infections are limb-threatening — assess severity, vascular status, and osteomyelitis risk"},{id:"dfw-emergencies",type:"question",module:1,title:"Rule Out Emergencies",body:`**Life/limb-threatening conditions requiring IMMEDIATE text:**

**Necrotizing fasciitis:**
- Pain out of proportion (early) or absent (late - nerve destruction)
- Rapidly spreading erythema, skin necrosis, bullae, crepitus
- Systemic toxicity, elevated lactate

**Wet gangrene:**
- Edematous, purulent necrotic tissue
- Sepsis/systemic infection
- Requires urgent amputation

**Severe limb ischemia:**
- Rest pain, absent pulses
- Toe pressure <30 mmHg, TcPO2 <25 mmHg
- Non-viable tissue without revascularization

**Compartment syndrome:**
- Pain out of proportion with passive stretch
- Tense compartments, paresthesias

Is any limb-threatening emergency present?`,citation:[1,3],options:[{label:"Necrotizing fasciitis suspected",description:"Pain OOP, rapid spread, crepitus, bullae, systemic toxicity",next:"dfw-nec-fasc",urgency:"critical"},{label:"Wet gangrene with sepsis",description:"Purulent necrosis, systemic infection",next:"dfw-wet-gangrene",urgency:"critical"},{label:"Critical limb ischemia",description:"Absent pulses, rest pain, toe pressure <30",next:"dfw-cli-emergency",urgency:"critical"},{label:"No immediate emergency",description:"Proceed with systematic evaluation",next:"dfw-wound-exam"}],summary:"Rule Out Emergencies — assess clinical status to guide next management decision"},{id:"dfw-nec-fasc",type:"info",module:1,title:"Necrotizing Fasciitis Management",body:`**Necrotizing fasciitis is a SURGICAL EMERGENCY. >75% require amputation.**

**Immediate actions:**
1. **Aggressive fluid resuscitation** - often requires >6L in first 6 hours
2. **Broad-spectrum antibiotics STAT:**
   - Vancomycin 25-30 mg/kg IV load
   - PLUS Piperacillin-tazobactam 4.5g IV q6h
   - PLUS Clindamycin 900mg IV q8h (toxin suppression)
3. **Emergent surgical consultation** - do NOT delay for imaging
4. **ICU admission**
5. **Serial lactate monitoring**

**Surgical principles:**
- Bedside debridement if OR delayed
- Wide fasciotomy and debridement
- "Finger test" - lack of tissue resistance on digital exploration
- Plan for repeat OR in 24-48h
- Amputation if non-viable limb

**LRINEC score can support diagnosis but should NOT delay surgery:**
- CRP >150: 4 pts | WBC >15k: 1 pt, >25k: 2 pts
- Hgb <13.5: 1 pt, <11: 2 pts | Na <135: 2 pts
- Cr >1.6: 2 pts | Glucose >180: 1 pt
- Score >=6: Highly suspicious for nec fasc [3][4][18]`,citation:[3,4,18],treatment:{firstLine:{drug:"Vancomycin + Piperacillin-tazobactam + Clindamycin",dose:"Vanc 25-30 mg/kg, Pip-tazo 4.5g, Clinda 900mg",route:"IV",frequency:"Vanc per levels, Pip-tazo q6h, Clinda q8h",duration:"Until source control and clinical improvement",notes:"Clindamycin for toxin suppression. EMERGENT surgery required.",confidence:"critical"},monitoring:"ICU admission. Serial lactate, CBC, BMP q6h. Repeat OR in 24-48h."},next:"dfw-dispo-admit-icu",images:[{src:"images/diabetic-foot-wounds/dfu-nec-fasc.jpg",alt:"Necrotizing fasciitis of the lower leg with dusky discoloration, bullae, and skin necrosis",caption:"Necrotizing fasciitis: dusky discoloration, hemorrhagic bullae, pain out of proportion. Surgical emergency — do NOT delay for imaging. (Piotr Smuszkiewicz, Iwona Trojanowska and Hanna Tomczak, CC BY 2.0, Wikimedia Commons)"}],summary:"Necrotizing Fasciitis Management — review key clinical information before proceeding"},{id:"dfw-wet-gangrene",type:"info",module:1,title:"Wet Gangrene Management",body:`**Wet gangrene = infection + tissue necrosis = SURGICAL EMERGENCY**

**Differentiate from dry gangrene:**
| Feature | Dry Gangrene | Wet Gangrene |
|---------|--------------|---------------|
| Appearance | Desiccated, mummified | Edematous, purulent |
| Infection | None | Present |
| Urgency | Can observe | URGENT surgery |
| Treatment | May autoamputate | Surgical amputation |

**Immediate management:**
1. **Sepsis bundle** - fluids, antibiotics, lactate monitoring
2. **Broad-spectrum antibiotics** (same as nec fasc regimen)
3. **Emergent surgical consultation for amputation**
4. **Glucose control** - target 140-180 mg/dL
5. **DVT prophylaxis**

**Surgical decision:**
- Guillotine amputation if critically ill (definitive closure later)
- Level determined by tissue viability and perfusion
- TcPO2 >25 mmHg at proposed level suggests healing [3][5]`,citation:[3,5],treatment:{firstLine:{drug:"Vancomycin + Piperacillin-tazobactam",dose:"Vanc 15-20 mg/kg, Pip-tazo 4.5g",route:"IV",frequency:"Vanc q8-12h, Pip-tazo q6h",duration:"Until amputation/source control",notes:"Add Clindamycin if concern for Group A Strep or toxin-mediated illness.",confidence:"critical"},monitoring:"Serial exams, lactate q4-6h, glucose control target 140-180 mg/dL"},next:"dfw-dispo-admit-icu",images:[{src:"images/diabetic-foot-wounds/dfu-wet-gangrene.jpg",alt:"Wet gangrene of the foot with dark necrotic tissue and surrounding cellulitis",caption:"Wet gangrene: purulent, foul-smelling necrosis with surrounding cellulitis. Wet gangrene + sepsis = emergent surgical amputation. (CC, Wikimedia Commons)"}],summary:"Wet Gangrene Management — review key clinical information before proceeding"},{id:"dfw-cli-emergency",type:"info",module:1,title:"Critical Limb Ischemia Emergency",body:`**Critical limb-threatening ischemia (CLTI) requires URGENT vascular surgery.**

**Diagnostic thresholds (any of):**
- Ankle pressure <50 mmHg
- ABI <0.4
- Toe pressure <30 mmHg
- TcPO2 <25 mmHg

**Clinical features:**
- Rest pain (burning, often worse at night, improves with dependency)
- Absent pedal pulses
- Tissue loss (ulcer, gangrene)
- Pallor, prolonged capillary refill, dependent rubor

**ED management:**
1. **Pain control** - dependent positioning, opioids PRN
2. **IV hydration** - improve rheology
3. **STAT vascular surgery consultation**
4. **CTA or duplex US of lower extremities**
5. **Avoid compression bandages**
6. **Avoid heat/cold application to limb**

**Revascularization options:**
- Endovascular: angioplasty, stenting
- Surgical: bypass (fem-pop, fem-distal)
- Hybrid approaches

**If non-revascularizable:** Discuss amputation for pain control and preventing sepsis [5][6]`,citation:[5,6],next:"dfw-dispo-admit-floor",summary:"Critical Limb Ischemia Emergency — review key clinical information before proceeding"},{id:"dfw-wound-exam",type:"info",module:1,title:"Wound Examination",body:`**Systematic wound assessment:**

**Location (affects healing):**
- Forefoot: most common, better prognosis
- Midfoot: Charcot zone, higher amputation risk
- Hindfoot/heel: worst prognosis, difficult offloading

**Size:**
- Measure after debridement
- Length x width in cm
- >2 cm² is independent risk factor for osteomyelitis

**Depth (use blunt probe):**
- Superficial: epidermis/dermis only
- Deep: tendon, joint capsule, fascia
- Bone: visible or palpable

**Tissue type:**
- Granulating (healthy red tissue)
- Slough (yellow fibrinous tissue)
- Eschar (black necrotic tissue)
- Exposed structures (tendon, bone)

**Surrounding skin:**
- Erythema extent (measure from wound edge)
- Warmth, induration
- Maceration
- Callus (neuropathic pressure point)

**Exudate:**
- None, serous, serosanguinous, purulent
- Amount: minimal, moderate, copious

**Neuropathy assessment:**
- 10g monofilament test (loss = neuropathy)
- 128 Hz tuning fork (vibration sense)
- Ankle reflexes [1][7]`,citation:[1,7],calculatorLinks:[{id:"dfw-wagner-pedis",label:"Wagner/PEDIS Classification"}],next:"dfw-classification",images:[{src:"images/diabetic-foot-wounds/diabetic-foot-ulcer.jpg",alt:"Diabetic foot ulcer with surrounding callus and erythema",caption:"Diabetic foot ulcer: neuropathic ulcers typically at plantar/pressure points with callus rim — probe-to-bone test if wound depth unclear. (CC BY-SA, Wikimedia Commons)"},{src:"images/diabetic-foot-wounds/dfu-typical.jpg",alt:"Diabetic foot ulcer on the plantar surface with surrounding callus",caption:"Typical neuropathic plantar DFU — punched-out, painless, surrounded by hyperkeratotic callus. (Mark A. Dreyer, DPM, FACFAS, CC BY 4.0, Wikimedia Commons)"},{src:"images/diabetic-foot-wounds/dfu-neuropathic-heel.jpg",alt:"Neuropathic heel ulcer in a diabetic patient",caption:"Neuropathic heel ulcer — high-pressure point, often missed until full-thickness. Always probe to bone. (Jonathan Moore, CC BY 3.0, Wikimedia Commons)"}],summary:"Wound Examination — review key clinical information before proceeding",skippable:!0},{id:"dfw-classification",type:"info",module:1,title:"Wound Classification Systems",body:`**Wagner Classification (0-5):**
| Grade | Description |
|-------|-------------|
| 0 | Pre-ulcerative (intact skin, deformity, cellulitis) |
| 1 | Superficial ulcer (epidermis/dermis only) |
| 2 | Deep ulcer (tendon, joint, fascia - no abscess/osteo) |
| 3 | Deep ulcer WITH abscess, osteomyelitis, or tendonitis |
| 4 | Partial gangrene (toes or forefoot) |
| 5 | Extensive gangrene (entire foot) |

**University of Texas (UT) System:**
- Grade 0-3 (depth) x Stage A-D (complications)
- Stage A: no infection, no ischemia
- Stage B: infection present
- Stage C: ischemia present
- Stage D: BOTH infection AND ischemia (worst prognosis)

**SINBAD Score (0-6 points):**
| Factor | 0 points | 1 point |
|--------|----------|--------|
| Site | Forefoot | Midfoot/hindfoot |
| Ischemia | Pulses present | PAD signs |
| Neuropathy | Sensation intact | Loss of sensation |
| Bacterial infection | None | Present |
| Area | <1 cm² | ≥1 cm² |
| Depth | Superficial | Deep |

Score <3: 60% heal at 12 weeks, 0.7% major amputation
Score ≥3: 35% heal at 12 weeks, 2.7% major amputation [7][8]`,citation:[7,8],calculatorLinks:[{id:"dfw-wagner-pedis",label:"Wagner/PEDIS Classification"}],next:"dfw-infection-intro",images:[{src:"images/diabetic-foot-wounds/dfu-wagner1-debridement.jpg",alt:"Wagner Grade 1 diabetic foot ulcer before and after sharp debridement",caption:"Wagner Grade 1 ulcer (superficial, no infection) before and after sharp debridement of necrotic tissue and undermined edges. (Dayya D et al, 2022, CC BY 4.0, Wikimedia Commons)"},{src:"images/diabetic-foot-wounds/dfu-toe.png",alt:"Diabetic toe ulcer demonstrating depth and surrounding tissue compromise",caption:"Diabetic toe ulcer — small surface area can mask deep tissue extension; always probe and consider Wagner staging. (CC, Wikimedia Commons)"}],summary:"Wagner classification: grade 0-5 determines management — grade 3+ often requires surgery",skippable:!0},{id:"dfw-infection-intro",type:"info",module:2,title:"Infection Assessment: IDSA/IWGDF 2023",body:`**IDSA/IWGDF 2023 infection classification guides treatment setting and antibiotics.**

| Grade | Severity | Clinical Findings |
|-------|----------|-------------------|
| 1 | Uninfected | No purulence or inflammation |
| 2 | Mild | ≥2 inflammation signs AND erythema 0.5-2cm AND limited to skin/subQ |
| 3 | Moderate | Systemically well BUT: erythema >2cm, lymphangitis, deep tissue, abscess, gangrene, bone/joint |
| 4 | Severe | Systemic toxicity OR metabolic instability |

**Signs of inflammation (need ≥2 for Grade 2+):**
- Purulence
- Erythema
- Warmth
- Tenderness/pain
- Induration

**Grade 4 (Severe) criteria:**
- Temperature >38°C or <36°C
- Heart rate >90 bpm
- Respiratory rate >20/min
- WBC >12,000 or <4,000 or >10% bands
- Severe hyperglycemia, acidosis, azotemia

**CRITICAL:** Do NOT treat uninfected ulcers with antibiotics - even if osteomyelitis is on imaging! [1][9]`,citation:[1,9],calculatorLinks:[{id:"dfw-idsa-severity",label:"IDSA Infection Severity"}],next:"dfw-infection-assess",summary:"Infection Assessment: IDSA/IWGDF 2023 — review key clinical information before proceeding",skippable:!0},{id:"dfw-infection-assess",type:"question",module:2,title:"Infection Severity Determination",body:`**Assess the wound for infection signs:**

**Step 1: Look for ≥2 inflammation signs:**
- Purulence or discharge
- Erythema around wound
- Warmth
- Tenderness or pain
- Induration or swelling

**Step 2: Measure erythema from wound edge**

**Step 3: Assess depth of infection:**
- Limited to skin/subcutaneous?
- Involves deep structures (fascia, muscle, tendon, bone)?

**Step 4: Check for systemic signs:**
- Fever, tachycardia, tachypnea
- Altered mental status
- Severe hyperglycemia, metabolic instability

What is the infection severity?`,citation:[1,9],calculatorLinks:[{id:"dfw-idsa-severity",label:"IDSA Infection Severity"}],options:[{label:"Grade 1 - Uninfected",description:"No purulence or inflammation signs",next:"dfw-grade1-uninfected"},{label:"Grade 2 - Mild",description:"≥2 inflammation signs, erythema 0.5-2cm, skin/subQ only",next:"dfw-grade2-mild"},{label:"Grade 3 - Moderate",description:"Erythema >2cm OR deep tissue OR abscess OR bone",next:"dfw-grade3-moderate",urgency:"urgent"},{label:"Grade 4 - Severe",description:"Systemic toxicity or metabolic instability",next:"dfw-grade4-severe",urgency:"critical"}],summary:"Infection Severity Determination — assess clinical status to guide next management decision"},{id:"dfw-grade1-uninfected",type:"info",module:2,title:"Grade 1 - Uninfected Wound",body:`**No antibiotics indicated for uninfected diabetic foot ulcers.**

**Management focus:**
1. **Wound care:**
   - Sharp debridement of callus and necrotic tissue
   - Moisture-balanced dressing
   - Protect from trauma

2. **Offloading:**
   - Total contact cast (gold standard) - 90% healing at 12 weeks
   - Irremovable cast walker (iRCW) - equivalent efficacy
   - Removable cast walker if frequent inspection needed

3. **Vascular assessment:**
   - Check pulses, obtain TBI if diabetic
   - Refer to vascular if TBI <0.6

4. **Glucose optimization:**
   - Target HbA1c per guidelines
   - Poor control impairs healing

5. **Follow-up:**
   - Wound clinic or podiatry within 1-2 weeks
   - Patient education on foot inspection, footwear

**If not healing at 4 weeks despite optimal care:** Re-evaluate for occult infection, ischemia, or need for advanced therapies [1][10]`,citation:[1,10],next:"dfw-vascular-intro",summary:"Grade 1 - Uninfected Wound — review key clinical information before proceeding"},{id:"dfw-grade2-mild",type:"info",module:2,title:"Grade 2 - Mild Infection (Outpatient)",body:`**Mild DFI can be managed as outpatient with oral antibiotics.**

**Target pathogens:** Gram-positive cocci (Staph aureus, Streptococcus)

**First-line oral regimens (7-14 days):**

| Antibiotic | Dose |
|------------|------|
| Cephalexin | 500 mg QID |
| Dicloxacillin | 500 mg QID |
| Amoxicillin-clavulanate | 875/125 mg BID |
| Clindamycin | 300-450 mg TID |

**If MRSA suspected (add or substitute):**
| Antibiotic | Dose |
|------------|------|
| TMP-SMX | 1-2 DS tabs BID |
| Doxycycline | 100 mg BID |
| Clindamycin | 300-450 mg TID |

**MRSA risk factors:**
- Prior MRSA infection/colonization
- Recent hospitalization/antibiotics
- Nursing home, hemodialysis
- Failed outpatient therapy

**Outpatient criteria (ALL must be met):**
- No systemic toxicity
- No deep abscess requiring I&D
- Adequate home support
- Access to follow-up in 48-72 hours
- Can obtain antibiotics [9][11]`,citation:[1,9,11],treatment:{firstLine:{drug:"Cephalexin",dose:"500 mg",route:"PO",frequency:"QID",duration:"7-14 days",notes:"Or amoxicillin-clavulanate 875/125 BID. Add TMP-SMX if MRSA risk."},alternative:{drug:"TMP-SMX (if MRSA concern)",dose:"1-2 DS tablets",route:"PO",frequency:"BID",duration:"7-14 days",notes:"Can combine with cephalexin for broader coverage."},monitoring:"Follow-up in 48-72 hours. Return precautions for spreading erythema, fever, worsening pain."},calculatorLinks:[{id:"dfw-abx-selector",label:"Antibiotic Selector"}],next:"dfw-vascular-intro",summary:"Grade 2 - Mild Infection (Outpatient) — review key clinical information before proceeding"},{id:"dfw-grade3-moderate",type:"info",module:2,title:"Grade 3 - Moderate Infection",body:`**Moderate DFI often requires hospitalization for IV antibiotics and close monitoring.**

**Target pathogens:** Staph aureus, Streptococcus, Enterobacteriaceae, anaerobes

**Oral options (if can discharge):**
| Regimen | Notes |
|---------|-------|
| Amox-clav 875/125 BID | Good broad coverage |
| Levofloxacin 750 daily + Clindamycin 450 TID | FQ + anaerobic |
| Moxifloxacin 400 daily | Monotherapy option |

**IV regimens (if admitted):**
| Regimen | Notes |
|---------|-------|
| Ampicillin-sulbactam 3g q6h | First-line |
| Piperacillin-tazobactam 4.5g q8h | Broader gram-negative |
| Ceftriaxone 1-2g daily + Metronidazole 500mg q8h | Alternative |
| Ertapenem 1g daily | Once-daily option |

**Add vancomycin 15-20 mg/kg q8-12h if MRSA risk.**

**Admission criteria (ANY warrants hospitalization):**
- Deep abscess requiring I&D
- Gangrene
- Osteomyelitis requiring surgery
- Critical limb ischemia
- Need for IV antibiotics
- Inadequate home support

**Duration:** 1-2 weeks (up to 4 weeks if severe PAD or slow healing) [9][11]`,citation:[1,9,11],treatment:{firstLine:{drug:"Ampicillin-sulbactam",dose:"3 g",route:"IV",frequency:"q6h",duration:"1-2 weeks",notes:"Add vancomycin if MRSA risk. Consider ID consult."},alternative:{drug:"Piperacillin-tazobactam",dose:"4.5 g",route:"IV",frequency:"q8h",duration:"1-2 weeks",notes:"Broader gram-negative coverage. Preferred if prior antibiotics."},monitoring:"Daily wound checks. CBC, BMP, inflammatory markers. Surgical consult if abscess."},calculatorLinks:[{id:"dfw-abx-selector",label:"Antibiotic Selector"}],next:"dfw-vascular-intro",summary:"Grade 3 - Moderate Infection — review key clinical information before proceeding"},{id:"dfw-grade4-severe",type:"info",module:2,title:"Grade 4 - Severe Infection",body:`**Severe DFI requires hospitalization, broad-spectrum IV antibiotics, and often surgery.**

**Target pathogens:** MRSA, Pseudomonas (if risk factors), Enterobacteriaceae, anaerobes

**Empiric regimen:**
| Drug | Dose |
|------|------|
| [Vancomycin](#/drug/vancomycin/mrsa coverage) | 15-20 mg/kg q8-12h (target trough 15-20) |
| **PLUS one of:** | |
| Piperacillin-tazobactam | 4.5 g q6h |
| Meropenem | 1 g q8h |
| Cefepime + Metronidazole | 2g q8h + 500mg q8h |

**Pseudomonas risk factors:**
- Prior Pseudomonas infection
- Water exposure
- Chronic wounds with maceration
- Failed prior antibiotics

**Cultures:**
- Obtain tissue culture (preferred) or deep swab BEFORE antibiotics if possible
- Blood cultures x2
- Bone culture if osteomyelitis (gold standard)

**Surgical consultation STAT if:**
- Deep abscess
- Necrotizing infection suspected
- Wet gangrene
- Compartment syndrome
- Extensive necrotic tissue

**Duration:** 10 days with debridement. 6 weeks if osteomyelitis without resection. [9][11]`,citation:[1,9,11],treatment:{firstLine:{drug:"Vancomycin + Piperacillin-tazobactam",dose:"Vanc 15-20 mg/kg, Pip-tazo 4.5g",route:"IV",frequency:"Vanc q8-12h, Pip-tazo q6h",duration:"10 days (6 weeks if osteomyelitis)",notes:"Surgical consult STAT. Tissue cultures before antibiotics if possible.",confidence:"critical"},alternative:{drug:"Vancomycin + Meropenem",dose:"Vanc 15-20 mg/kg, Meropenem 1g",route:"IV",frequency:"Vanc q8-12h, Meropenem q8h",duration:"10 days (6 weeks if osteomyelitis)",notes:"For penicillin allergy or ESBL concern."},monitoring:"ICU if septic. Surgical reassessment daily. Vanc troughs. Lactate, CBC, BMP q6h initially."},calculatorLinks:[{id:"dfw-abx-selector",label:"Antibiotic Selector"}],next:"dfw-vascular-intro",summary:"Grade 4 - Severe Infection — review key clinical information before proceeding"},{id:"dfw-vascular-intro",type:"info",module:3,title:"Vascular Assessment: Why TBI Over ABI",body:`**Ankle-Brachial Index (ABI) is UNRELIABLE in diabetics.**

**The problem:** Medial arterial calcification makes vessels non-compressible, falsely elevating ABI.

**ABI sensitivity for PAD in diabetics: ~35%**

**Solution: Use Toe-Brachial Index (TBI)**
- Digital arteries are typically spared from calcification
- More accurate in diabetics and ESRD patients

**TBI Interpretation:**
| TBI | Interpretation |
|-----|----------------|
| ≥0.75 | PAD unlikely |
| 0.60-0.74 | Borderline |
| <0.60 | PAD present |
| <0.30 | Healing unlikely |

**ABI Interpretation (if TBI unavailable):**
| ABI | Interpretation |
|-----|----------------|
| >1.40 | Non-compressible - UNRELIABLE |
| 1.00-1.40 | Normal |
| 0.91-0.99 | Borderline |
| 0.71-0.90 | Mild PAD |
| 0.41-0.70 | Moderate PAD |
| <0.40 | Severe PAD |
| <0.25 | Critical ischemia |

**If ABI >1.40:** Must obtain TBI or TcPO2 for accurate assessment. [5][6]`,citation:[5,6],calculatorLinks:[{id:"dfw-vascular-interpreter",label:"Vascular Assessment Interpreter"}],next:"dfw-vascular-tcpo2",summary:"Vascular Assessment: Why TBI Over ABI — review key clinical information before proceeding"},{id:"dfw-vascular-tcpo2",type:"info",module:3,title:"TcPO2 and Wound Healing",body:`**Transcutaneous Oxygen Pressure (TcPO2)** measures skin oxygenation and predicts healing.

**TcPO2 Interpretation:**
| TcPO2 | Interpretation |
|-------|----------------|
| ≥40 mmHg | Normal, adequate for healing |
| 25-40 mmHg | Compromised, consider revascularization |
| <25 mmHg | Healing UNLIKELY without revascularization |

**Indications for URGENT vascular imaging:**
- Ankle pressure <50 mmHg
- ABI <0.5
- Toe pressure <30 mmHg
- TcPO2 <25 mmHg
- Non-healing wound despite optimal care
- Rest pain

**Imaging options:**
- **Duplex ultrasound:** Non-invasive, no contrast, operator-dependent
- **CTA:** Rapid, detailed, requires contrast (renal considerations)
- **MRA:** No radiation, gadolinium contrast
- **Angiography:** Gold standard, allows intervention

**WIfI Classification** (SVS) predicts amputation risk:
- Wound (0-3) + Ischemia (0-3) + foot Infection (0-3)
- Stage 4: 38% one-year amputation risk
- Guides timing and aggressiveness of revascularization [5][6]`,citation:[5,6],calculatorLinks:[{id:"dfw-vascular-interpreter",label:"Vascular Assessment Interpreter"}],next:"dfw-vascular-decision",summary:"TcPO2 and Wound Healing — review key clinical information before proceeding"},{id:"dfw-vascular-decision",type:"question",module:3,title:"Vascular Status Assessment",body:`**Assess perfusion using clinical exam and objective measurements.**

**Clinical signs of PAD:**
- Absent or diminished pedal pulses
- Cool extremity
- Dependent rubor, elevation pallor
- Prolonged capillary refill (>3 seconds)
- Hair loss, shiny skin, nail changes
- Rest pain (burning, worse at night)

**Objective measurements:**
- ABI (if non-compressible, use TBI)
- TBI (preferred in diabetics)
- Toe pressure
- TcPO2 (if available)

What is the vascular status?`,citation:[5,6],calculatorLinks:[{id:"dfw-vascular-interpreter",label:"Vascular Assessment Interpreter"}],options:[{label:"Adequate perfusion",description:"Pulses present, TBI ≥0.6, TcPO2 ≥40",next:"dfw-osteo-intro"},{label:"Mild-moderate PAD",description:"TBI 0.30-0.59, TcPO2 25-40",next:"dfw-pad-moderate"},{label:"Severe PAD / CLTI",description:"TBI <0.30, toe pressure <30, TcPO2 <25",next:"dfw-pad-severe",urgency:"urgent"},{label:"Non-compressible (ABI >1.4)",description:"Need TBI or TcPO2 for accurate assessment",next:"dfw-non-compressible"}],summary:"Vascular Status Assessment — assess clinical status to guide next management decision"},{id:"dfw-pad-moderate",type:"info",module:3,title:"Mild-Moderate PAD Management",body:`**Wound healing may be delayed but is possible with optimal care.**

**Management:**
1. **Optimize wound care and offloading**
2. **Control infection aggressively**
3. **Vascular surgery referral** (semi-urgent, within 1-2 weeks)
4. **Medical optimization:**
   - Statin therapy (regardless of LDL)
   - Antiplatelet (aspirin or clopidogrel)
   - Smoking cessation
   - Glucose control
   - Blood pressure control

**Consider vascular imaging if:**
- Wound not improving at 4 weeks
- Large or deep wound
- Multiple ulcers
- Prior amputation

**Revascularization indications:**
- Wound not healing despite optimal care
- Pain limiting function
- TcPO2 <25 at wound site

**Close follow-up:** Wound clinic within 1-2 weeks to reassess healing trajectory [5][6]`,citation:[5,6],next:"dfw-osteo-intro",summary:"Mild-Moderate PAD Management — review key clinical information before proceeding"},{id:"dfw-pad-severe",type:"info",module:3,title:"Severe PAD / CLTI",body:`**Severe PAD = limb-threatening. Urgent vascular intervention needed.**

**Immediate actions:**
1. **STAT vascular surgery consultation**
2. **Vascular imaging** (CTA or duplex)
3. **Pain management** - dependency positioning, opioids
4. **Avoid:**
   - Compression bandages
   - Heat/cold application
   - Elevation (worsens ischemia)

**Revascularization urgency:**
| Finding | Timeline |
|---------|---------|
| Rest pain only | Days to 1 week |
| Tissue loss without infection | 1-2 weeks |
| Tissue loss WITH infection | 24-48 hours |
| Wet gangrene/sepsis | EMERGENT |

**If non-revascularizable:**
- Discuss realistic prognosis with patient/family
- Primary amputation may be best option
- Level determined by TcPO2 and tissue viability
- Palliative care involvement for non-operative candidates

**Pearl:** Infection control may require amputation BEFORE revascularization in some cases [5][6]`,citation:[5,6],next:"dfw-osteo-intro",summary:"Severe PAD / CLTI — review key clinical information before proceeding"},{id:"dfw-non-compressible",type:"info",module:3,title:"Non-Compressible Vessels (ABI >1.4)",body:`**ABI >1.4 indicates calcified, non-compressible vessels - ABI is UNRELIABLE.**

**Common in:**
- Diabetes mellitus
- End-stage renal disease
- Advanced age

**Alternative assessments needed:**

**1. Toe-Brachial Index (TBI)** - preferred
- Digital arteries typically spared from calcification
- TBI <0.6 indicates PAD
- TBI <0.3 indicates critical ischemia

**2. TcPO2**
- Direct measurement of tissue oxygenation
- <25 mmHg = healing unlikely

**3. Toe pressure (absolute)**
- <30 mmHg = critical ischemia
- 30-50 mmHg = compromised
- >50 mmHg = likely adequate

**4. Waveform analysis**
- Monophasic waveform suggests significant PAD
- Even with "normal" ABI

**If TBI/TcPO2 unavailable:**
- Clinical assessment of pulses
- Capillary refill
- Doppler waveform quality
- Refer for formal vascular lab evaluation [5][6]`,citation:[5,6],next:"dfw-osteo-intro",summary:"Non-Compressible Vessels (ABI >1.4) — review key clinical information before proceeding"},{id:"dfw-osteo-intro",type:"info",module:4,title:"Osteomyelitis Workup: When to Suspect",body:`**Osteomyelitis complicates 20-60% of diabetic foot infections.**

**High-risk features:**
- Ulcer present >2 weeks
- Ulcer size >2 cm²
- **Positive probe-to-bone test**
- Visible bone or "sausage-shaped" toe
- ESR >70 mm/hr (highly suggestive)
- Prior history of foot osteomyelitis
- Wagner Grade 3+ wound

**Probe-to-Bone (PTB) Test:**
- Technique: Insert sterile blunt probe into ulcer base
- Positive: Hard, gritty sensation of bone
- Sensitivity: 87% | Specificity: 83%
- Positive LR: 4.3-9.4

**Important nuances:**
- In HIGH pretest probability: Positive PTB = highly suggestive of osteo
- Negative PTB does NOT exclude osteomyelitis
- Best used in combination with imaging

**Laboratory markers:**
- ESR: >70 mm/hr strongly associated with osteo
- CRP: Elevated but less specific
- WBC: May be normal in chronic osteo
- Procalcitonin: Not validated for DFO [12][13]`,citation:[12,13],calculatorLinks:[{id:"dfw-osteo-probability",label:"Osteomyelitis Probability"}],next:"dfw-osteo-imaging",summary:"Osteomyelitis Workup: When to Suspect — review key clinical information before proceeding"},{id:"dfw-osteo-imaging",type:"info",module:4,title:"Osteomyelitis Imaging Algorithm",body:`**Step 1: Plain Radiographs (X-Ray)**
- Order for ALL suspected DFI
- Sensitivity: 54% | Specificity: 68%
- May take 2-3 weeks for changes to appear
- Look for: cortical erosion, periosteal reaction, sequestrum, involucrum, soft tissue gas

**Step 2: MRI (Gold Standard for diagnosis)**
- Sensitivity: 90-96% | Specificity: 79-84%
- **Indications:**
  - Negative or equivocal X-ray with clinical concern
  - Positive probe-to-bone test
  - Planning surgical debridement/amputation level
  - Non-healing wound despite treatment

**MRI findings:**
- T1: Low signal in bone marrow (replaces normal fat)
- T2/STIR: High signal in bone marrow
- Post-contrast: Enhancement of bone and soft tissue

**Step 3: Bone Biopsy (Definitive)**
- Sensitivity: 95% | Specificity: 99%
- Indications:
  - Definitive diagnosis required
  - Culture/susceptibility needed
  - Non-response to empiric antibiotics

**CAVEAT:** MRI cannot always distinguish osteomyelitis from acute Charcot neuroarthropathy [12][13]`,citation:[12,13],next:"dfw-osteo-combined",summary:"Osteomyelitis Imaging Algorithm — review key clinical information before proceeding"},{id:"dfw-osteo-combined",type:"info",module:4,title:"Combined Diagnostic Approach",body:`**Use clinical findings + imaging together for accurate diagnosis.**

| Finding Combination | Likelihood |
|--------------------|------------|
| PTB positive + Positive X-ray | Osteomyelitis VERY LIKELY (>90%) |
| PTB positive + Negative X-ray | Order MRI |
| PTB negative + Negative X-ray | Low probability (but MRI if clinical concern) |
| ESR >70 + Ulcer >2 cm | High probability, consider MRI |

**Decision pathway:**
1. Clinical suspicion + PTB test
2. Plain radiograph
3. If X-ray negative but clinical concern: MRI
4. If diagnosis unclear or culture needed: Bone biopsy

**When to obtain bone biopsy:**
- Empiric antibiotics failing
- Prior osteo with different location
- Need for culture-directed therapy
- Surgical planning

**Biopsy technique:**
- Through uninfected skin if possible
- Avoid going through open wound
- Send for culture AND histopathology
- Hold antibiotics 48-72h before if clinically safe [12][13]`,citation:[12,13],calculatorLinks:[{id:"dfw-osteo-probability",label:"Osteomyelitis Probability"}],next:"dfw-osteo-treatment",summary:"Combined Diagnostic Approach — review key clinical information before proceeding"},{id:"dfw-osteo-treatment",type:"info",module:4,title:"Osteomyelitis Treatment",body:`**Treatment depends on surgical intervention.**

**Duration of antibiotic therapy (IWGDF/IDSA 2023):**
| Scenario | Duration |
|----------|----------|
| Complete resection of infected bone, clean (negative) margins | ≤1 week (soft-tissue course only) |
| Minor amputation with residual infected bone / positive margins | 3 weeks |
| No surgery (antibiotics only) | up to 6 weeks |
| Soft tissue infection post-debridement | ~10 days |

*2023 change: shorter courses favored. After truly clean bony resection, treat only the residual soft-tissue infection (≤1 wk). 6 weeks is the ceiling for medical-only DFO — longer durations show no added benefit.*

**Empiric antibiotics (pending cultures):**
Same as moderate-severe DFI regimens, but:
- Choose agents with good bone penetration
- Oral options: fluoroquinolones, linezolid, TMP-SMX, rifampin (adjunct)

**Oral agents with good bone penetration:**
| Agent | Notes |
|-------|-------|
| Fluoroquinolones | Good bone penetration, cover gram-neg |
| Linezolid | MRSA, good bone penetration |
| TMP-SMX | MRSA, moderate bone penetration |
| Rifampin | Adjunct only, excellent bone penetration |
| Metronidazole | Anaerobes, good bone penetration |

**2023 Update:** Post-treatment follow-up for osteomyelitis remission reduced from 12 to 6 months.

**Failure criteria:** Persistent drainage, non-healing wound, new bone destruction on imaging, persistent elevated inflammatory markers [9][13]`,citation:[9,13],next:"dfw-charcot-intro",summary:"Osteomyelitis Treatment — review key clinical information before proceeding"},{id:"dfw-charcot-intro",type:"info",module:5,title:"Charcot Foot: A Commonly Missed Diagnosis",body:`**Charcot neuroarthropathy (CN) is a MEDICAL EMERGENCY that can lead to irreversible deformity.**

**Prevalence:** Up to 13% of diabetics with neuropathy

**CRITICAL FACT: 25% of acute Charcot is MISDIAGNOSED** (as cellulitis, gout, DVT, sprain)

**Average delay to diagnosis: 7 months**

**Risk factors:**
- Diabetes with peripheral neuropathy (most common)
- Long-standing diabetes (>10 years)
- Tight glycemic control (relative)
- Prior foot surgery or trauma
- Obesity
- Renal transplant patients

**Pathophysiology:**
- Autonomic neuropathy → increased blood flow → bone resorption
- Sensory neuropathy → continued weight-bearing despite injury
- Motor neuropathy → abnormal biomechanics
- Result: Progressive bone destruction, fragmentation, deformity

**Most common location:** Midfoot (tarsometatarsal joints - Lisfranc area) [14][15][17]`,citation:[14,15,17],next:"dfw-charcot-presentation",images:[{src:"images/diabetic-foot-wounds/dfu-charcot.jpg",alt:"Chronic Charcot foot deformity with collapsed midfoot arch and rocker-bottom shape",caption:"Chronic Charcot foot deformity with a midfoot ulcer: collapsed midfoot producing the classic rocker-bottom foot. Often misdiagnosed as cellulitis early in the active phase. (Medicalpal, CC BY-SA 4.0, Wikimedia Commons)"}],summary:"Charcot Foot: A Commonly Missed Diagnosis — review key clinical information before proceeding"},{id:"dfw-charcot-presentation",type:"info",module:5,title:"Acute Charcot: Clinical Presentation",body:`**Classic triad of acute Charcot:**
1. **Unilateral swollen foot/ankle**
2. **Warmth** (2-8°C difference vs. contralateral)
3. **Erythema**

**Key distinguishing features from infection:**
| Feature | Acute Charcot | Osteomyelitis/Cellulitis |
|---------|---------------|-------------------------|
| Open wound | Usually ABSENT | Usually PRESENT |
| Fever | Absent | May be present |
| WBC | Normal | Often elevated |
| ESR/CRP | Mildly elevated | Significantly elevated |
| Pain | Minimal (neuropathy) | Variable |
| Pulses | Often bounding | Variable |

**Red flags for Charcot:**
- Diabetic >40 years with neuropathy
- Red, hot, swollen foot WITHOUT open wound
- Minimal or no pain despite appearance
- History of minor or unrecalled trauma
- Normal systemic vitals and labs
- Patient walking on affected foot without complaint

**Diagnostic approach:**
1. Compare temperature to contralateral foot
2. Weight-bearing X-rays (may be normal early)
3. MRI if X-ray normal but high clinical suspicion
4. Labs: CBC, BMP, ESR, CRP (to help r/o infection) [14][15][17]`,citation:[14,15,17],next:"dfw-charcot-staging",images:[{src:"images/diabetic-foot-wounds/dfu-charcot-active.jpg",alt:"Active stage Charcot foot — red, hot, swollen midfoot without open wound",caption:"Active (Eichenholtz Stage 0/1) Charcot — red, hot, swollen foot without an open wound. 2-8°C warmer than contralateral. Often misread as cellulitis. (CC, Wikimedia Commons)"}],summary:"Acute Charcot: Clinical Presentation — review key clinical information before proceeding"},{id:"dfw-charcot-staging",type:"info",module:5,title:"Eichenholtz Staging",body:`**Eichenholtz Classification (Stages 0-3):**

| Stage | Name | Clinical | Radiographic |
|-------|------|----------|---------------|
| 0 | Pre-clinical | Warm, swollen, painful | Normal X-ray, marrow edema on MRI |
| 1 | Development/Fragmentation | Red, hot, swollen | Osteopenia, fragmentation, subluxation |
| 2 | Coalescence | Decreased warmth/swelling | Absorption of debris, sclerosis |
| 3 | Reconstruction | No inflammation | Remodeling, fusion, stable deformity |

**Stage 0 is critical to recognize:**
- X-ray is NORMAL
- MRI shows bone marrow edema
- Clinical suspicion drives diagnosis
- Early treatment prevents deformity

**Progression:**
- Without treatment: Stage 1 → rocker-bottom deformity → ulceration → amputation
- With early treatment: Can arrest progression and preserve function

**Treatment varies by stage:**
- Acute (0-1): Strict offloading, immobilization
- Coalescence (2): Gradual weight-bearing
- Reconstruction (3): Custom orthotics, possibly surgery for deformity [14][15][17]`,citation:[14,15,17],next:"dfw-charcot-management",summary:"Eichenholtz Staging — review key clinical information before proceeding",skippable:!0},{id:"dfw-charcot-management",type:"info",module:5,title:"Acute Charcot ED Management",body:`**Acute Charcot is a LIMB-THREATENING condition requiring immediate intervention.**

**ED Management:**

**1. Immediate offloading:**
- CAM boot or wheelchair
- **Strict non-weight-bearing**
- Do NOT use splint that patient might not follow up to remove

**2. Patient education:**
- Emphasize this is a MEDICAL EMERGENCY
- Continued walking will cause permanent deformity
- May require months of immobilization

**3. Glycemic control:**
- Optimize glucose management
- Poor control worsens bone resorption

**4. Urgent referral:**
- Podiatry or foot/ankle orthopedics within 24-48 hours
- Do NOT discharge without clear follow-up plan

**5. Consider admission if:**
- Unable to comply with non-weight-bearing
- Inadequate social support
- Concurrent infection
- Severe deformity with skin compromise

**Total Contact Cast (TCC):**
- Gold standard for offloading
- Applied by trained specialist
- Not typically done in ED
- Referral should be for TCC application [14][15][17]`,citation:[14,15,17],next:"dfw-charcot-vs-infection",summary:"Acute Charcot ED Management — review key clinical information before proceeding"},{id:"dfw-charcot-vs-infection",type:"info",module:5,title:"Differentiating Charcot from Infection",body:`**This is one of the most challenging diagnostic dilemmas in DFU management.**

**Clinical clues favoring Charcot:**
- No open wound or ulcer
- Bilateral warmth (sometimes)
- Pain minimal or absent
- Normal WBC
- ESR/CRP mildly elevated (<40)
- Patient afebrile
- Bounding pulses

**Clinical clues favoring infection:**
- Open wound or ulcer present
- Unilateral warmth with wound
- Pain present (unless severe neuropathy)
- Elevated WBC
- ESR/CRP significantly elevated (>70)
- Fever or systemic symptoms
- Purulent drainage

**When both coexist:**
- Treat the infection AND offload for Charcot
- More common than isolated Charcot
- Worse prognosis

**MRI findings:**
- Charcot: Diffuse marrow edema, often bilateral, no focal bone destruction
- Osteomyelitis: Focal bone destruction adjacent to ulcer, cortical disruption

**When uncertain:** Treat for BOTH until proven otherwise. Better to offload unnecessarily than miss Charcot. [14][15][17]`,citation:[14,15,17],next:"dfw-treatment-overview",summary:"Differentiating Charcot from Infection — review key clinical information before proceeding"},{id:"dfw-treatment-overview",type:"info",module:6,title:"Treatment Overview: Multidisciplinary Approach",body:`**Diabetic foot wounds require a multidisciplinary team.**

**Core team members:**
- Emergency medicine (initial stabilization, workup)
- Podiatry/foot surgery (wound care, offloading, debridement)
- Vascular surgery (revascularization)
- Infectious disease (complex infections, osteomyelitis)
- Endocrinology (glucose optimization)
- Wound care specialists

**Treatment pillars:**
1. **Infection control** - antibiotics, debridement, source control
2. **Vascular optimization** - revascularization if needed
3. **Offloading** - the most underutilized intervention
4. **Wound care** - debridement, appropriate dressings
5. **Glucose control** - target HbA1c, avoid hypoglycemia
6. **Risk factor modification** - smoking cessation, BP, lipids

**Why offloading is critical:**
- Neuropathy → no pain signal → continued pressure
- Continued pressure → tissue ischemia → wound expansion
- Total contact cast: 90% healing at 12 weeks
- Removable walker: 65% healing (compliance issue) [1][10]`,citation:[1,10],next:"dfw-surgical-indications",summary:"Treatment Overview: Multidisciplinary Approach — review key clinical information before proceeding"},{id:"dfw-surgical-indications",type:"info",module:6,title:"Surgical Indications",body:`**Emergency Surgery (Within Hours):**
| Indication | Action |
|------------|--------|
| Necrotizing fasciitis | IMMEDIATE fasciotomy, debridement |
| Gas gangrene | IMMEDIATE debridement/amputation |
| Compartment syndrome | IMMEDIATE fasciotomy |
| Wet gangrene with sepsis | EMERGENT amputation |

**Urgent Surgery (24-48 Hours):**
| Indication | Action |
|------------|--------|
| Deep abscess | I&D |
| Moderate-severe DFI with complications | Debridement |
| Extensive necrotic tissue | Debridement |
| Osteomyelitis requiring resection | Bone resection |

**Semi-Urgent/Elective:**
| Indication | Action |
|------------|--------|
| Chronic osteomyelitis | Elective bone resection |
| Charcot deformity | Corrective surgery |
| Recurrent ulceration | Pressure-relieving surgery |

**Amputation level determination:**
- TcPO2 >25 mmHg at proposed level
- Toe pressure >30 mmHg
- Palpable pulse at level above
- Adequate soft tissue coverage [3][5]`,citation:[3,5],next:"dfw-wound-care",summary:"Surgical Indications — review key clinical information before proceeding"},{id:"dfw-wound-care",type:"info",module:6,title:"Wound Care Principles",body:`**Debridement:**
- Sharp/surgical debridement is most effective
- Remove callus, necrotic tissue, biofilm
- Enables accurate wound assessment
- Stimulates healing by converting chronic to acute wound
- Frequency: weekly in outpatient setting

**Dressing selection:**
| Wound Type | Dressing Choice |
|------------|----------------|
| Dry wound | Hydrogel, hydrocolloid |
| Moist wound | Foam, alginate |
| Heavy exudate | Alginate, foam, hydrofiber |
| Infected | Silver-containing, iodine-containing |
| Deep cavity | Alginate rope, hydrofiber |

**IWGDF 2023:** No strong evidence for superiority of any specific advanced dressing. Focus on:
- Moisture balance
- Infection control
- Regular assessment

**Negative Pressure Wound Therapy (NPWT):**
- Post-surgical wounds
- Deep cavity wounds
- High exudate
- Bridge to surgery
- NOT recommended for infection treatment

**Adjunctive therapies NOT recommended:**
- G-CSF, topical antiseptics, silver (for infection), honey, hyperbaric O2 (for infection) [10][16]`,citation:[10,16],next:"dfw-offloading",summary:"Wound Care Principles — review key clinical information before proceeding",skippable:!0},{id:"dfw-offloading",type:"info",module:6,title:"Offloading Devices",body:`**Offloading is the MOST important intervention for neuropathic DFU healing.**

**Hierarchy (Most to Least Effective):**

**1. Total Contact Cast (TCC)** - GOLD STANDARD
- Non-removable
- Redistributes pressure across entire foot
- Healing rate: ~90% at 12 weeks
- Requires trained application
- Contraindicated: active infection, severe PAD, heavy drainage

**2. Irremovable Cast Walker (iRCW)**
- Removable walker made irremovable with wrap
- Equal efficacy to TCC
- Lower cost, easier application
- Patient cannot remove

**3. Removable Cast Walker (RCW)**
- Allows wound inspection
- Healing rate: ~65% at 12 weeks (lower due to non-compliance)
- Use when frequent inspection needed

**4. Half-shoe/Healing sandal**
- Healing rate: ~58%
- Less effective but better than nothing
- Use when above options not possible

**IWGDF Recommendation:**
- Non-removable knee-high device (TCC or iRCW) for neuropathic plantar forefoot/midfoot ulcers
- Removable device if contraindication to non-removable [10]`,citation:[10],next:"dfw-disposition-decision",summary:"Offloading Devices — review key clinical information before proceeding"},{id:"dfw-disposition-decision",type:"question",module:6,title:"Disposition Decision",body:`**Determine appropriate disposition based on clinical picture.**

**Outpatient criteria (ALL must be met):**
- Mild infection (IDSA Grade 2) or uninfected
- No systemic toxicity
- No deep abscess requiring I&D
- Adequate perfusion (or PAD being addressed)
- Adequate home support and compliance
- Access to follow-up within 48-72 hours
- Can obtain antibiotics
- No prior failed outpatient treatment

**Admission criteria (ANY warrants hospitalization):**
- Severe infection (IDSA Grade 4)
- Moderate infection with complications
- Need for IV antibiotics
- Need for urgent surgery
- Critical limb ischemia
- Acute Charcot with inability to offload
- Metabolic instability (DKA, HHS)
- Inadequate home support
- Failed outpatient management

What is the appropriate disposition?`,citation:[1,9],options:[{label:"Discharge with outpatient follow-up",description:"Mild or uninfected, stable, reliable follow-up",next:"dfw-dispo-discharge"},{label:"Admit to floor",description:"Moderate infection, IV antibiotics, surgery consult",next:"dfw-dispo-admit-floor"},{label:"Admit to ICU",description:"Severe infection, sepsis, emergent surgery",next:"dfw-dispo-admit-icu",urgency:"critical"}],summary:"Disposition Decision — assess clinical status to guide next management decision"},{id:"dfw-dispo-discharge",type:"result",module:6,title:"Discharge with Follow-up",body:`**Pre-discharge checklist:**

- [ ] Wound cleaned and dressed appropriately
- [ ] Offloading device fitted (CAM boot, half-shoe, or referral for TCC)
- [ ] Antibiotics prescribed (if infected) with clear duration
- [ ] Patient demonstrates understanding of warning signs
- [ ] Follow-up arranged within 48-72 hours:
  - Wound clinic, podiatry, or PCP
  - Vascular surgery if PAD concerns
- [ ] Glucose control plan addressed
- [ ] Prescription for antibiotics confirmed obtainable

**Return precautions (give written instructions):**
- Spreading redness beyond current margins
- Increasing pain, swelling, or drainage
- Fever >38°C (100.4°F)
- New areas of discoloration or necrosis
- Foul odor from wound
- Feeling generally unwell

**Patient education:**
- Daily foot inspection
- No walking barefoot
- Proper footwear
- Glucose monitoring and control
- Smoking cessation if applicable`,recommendation:"Discharge with oral antibiotics (if indicated), offloading device, wound care supplies, and follow-up in 48-72 hours. Clear return precautions provided.",confidence:"recommended",citation:[1,9],summary:"Discharge with Follow-up — determine disposition and follow-up plan based on clinical findings"},{id:"dfw-dispo-admit-floor",type:"result",module:6,title:"Admit to Medical/Surgical Floor",body:`**Admission orders:**

**Consultations:**
- [ ] Surgical/podiatry consult (if abscess, necrosis, osteo)
- [ ] Vascular surgery (if PAD concerns)
- [ ] Infectious disease (if osteomyelitis or complex infection)
- [ ] Wound care team
- [ ] Diabetes management team

**Orders:**
- [ ] IV antibiotics per IDSA grade
- [ ] Glucose monitoring with sliding scale or insulin drip
- [ ] Strict non-weight-bearing or offloading
- [ ] Daily wound checks and dressing changes
- [ ] Labs: CBC, BMP, ESR, CRP daily initially
- [ ] X-ray if not done, MRI if osteomyelitis suspected
- [ ] DVT prophylaxis
- [ ] Pain management
- [ ] Dietary consult for diabetes

**Monitoring:**
- Wound appearance daily
- Vital signs q4-8h
- Glucose per protocol
- Inflammatory markers trending

**Discharge criteria:**
- Improving clinically
- Able to take oral antibiotics
- Reliable follow-up arranged
- Offloading plan in place
- Glucose controlled`,recommendation:"Admit for IV antibiotics, serial wound assessments, and multidisciplinary consultation. Surgical evaluation if abscess, necrosis, or osteomyelitis.",confidence:"recommended",citation:[1,9],summary:"Admit to Medical/Surgical Floor — determine disposition and follow-up plan based on clinical findings"},{id:"dfw-dispo-admit-icu",type:"result",module:6,title:"Admit to ICU",body:`**ICU admission criteria:**
- Sepsis or septic shock
- Necrotizing fasciitis
- Need for emergent surgery
- Hemodynamic instability
- DKA or HHS
- Respiratory failure

**Immediate actions:**
- [ ] Sepsis bundle if applicable (3-hour and 6-hour)
- [ ] Broad-spectrum antibiotics STAT
- [ ] Surgical consultation STAT
- [ ] Central line and arterial line PRN
- [ ] Aggressive fluid resuscitation
- [ ] Vasopressors if needed
- [ ] Glucose management (target 140-180)

**Consultations:**
- [ ] Surgery (emergent)
- [ ] Vascular surgery (if ischemic)
- [ ] Infectious disease
- [ ] Endocrinology (if DKA/HHS)

**Monitoring:**
- Continuous telemetry
- Arterial line for BP monitoring
- Serial lactate (q2-4h)
- Hourly urine output
- Q4-6h CBC, BMP, coags
- Repeat imaging as needed

**Prepare for OR:**
- NPO status
- Blood bank: type and screen, consider crossmatch
- Consent for amputation if indicated`,recommendation:"ICU admission for severe sepsis, necrotizing infection, or hemodynamic instability. Emergent surgical consultation. Broad-spectrum IV antibiotics. Sepsis bundle.",confidence:"definitive",citation:[1,9],summary:"Admit to ICU — determine disposition and follow-up plan based on clinical findings"},{id:"dfw-summary",type:"info",module:6,title:"Diabetic Foot Wounds: Key Pearls",body:`**10 Key Clinical Pearls:**

1. **25% of acute Charcot is misdiagnosed.** Think of it in any diabetic with a red, hot, swollen foot and normal labs.

2. **ABI is unreliable in diabetics.** Use TBI instead due to medial arterial calcification.

3. **Positive PTB + positive X-ray = osteomyelitis very likely.** Don't delay treatment for MRI.

4. **Don't treat uninfected ulcers with antibiotics** - even if osteomyelitis is present on imaging. Wait for cultures.

5. **Offloading is as important as antibiotics.** A TCC heals 90% of neuropathic ulcers in 12 weeks.

6. **Wet gangrene is an emergency.** Dry gangrene can wait for demarcation.

7. **Necrotizing fasciitis: early pain is out of proportion, late pain is absent** (due to nerve destruction).

8. **MRSA nasal PCR has >95% negative predictive value.** Use it to de-escalate.

9. **MRI cannot always distinguish osteomyelitis from acute Charcot.** Clinical context matters.

10. **Multidisciplinary care improves outcomes.** ID, vascular, podiatry, wound care, and endocrine.`,citation:[1,2,9,19],next:"dfw-start",summary:"Diabetic Foot Wounds: Key Pearls — review key clinical information before proceeding"},{id:"dfw-abx-summary",type:"info",module:6,title:"Antibiotic Summary by IDSA Grade",body:`**Quick Reference: Empiric Antibiotics by Severity**

**Grade 2 (Mild) - Oral, 7-14 days:**
- Cephalexin 500mg QID OR Amox-clav 875/125 BID
- Add TMP-SMX 1-2 DS BID if MRSA risk

**Grade 3 (Moderate) - Oral or IV, 1-2 weeks:**
- Oral: Amox-clav 875/125 BID OR Levofloxacin 750 daily + Clinda 450 TID
- IV: Amp-sulbactam 3g q6h OR Pip-tazo 4.5g q8h
- Add Vanc 15-20 mg/kg q8-12h if MRSA risk

**Grade 4 (Severe) - IV, 10 days (6 weeks if osteo):**
- Vancomycin 15-20 mg/kg q8-12h (trough 15-20)
- PLUS Pip-tazo 4.5g q6h OR Meropenem 1g q8h

**Osteomyelitis duration:**
- With surgical resection + negative margins: 3 weeks
- With surgical resection + positive margins: 6 weeks
- Without surgery: 6+ weeks

**MRSA de-escalation:** If MRSA nasal PCR negative, can stop MRSA coverage (>95% NPV)`,citation:[1,9,11,19],calculatorLinks:[{id:"dfw-abx-selector",label:"Antibiotic Selector"}],next:"dfw-start",summary:"Antibiotic Summary by IDSA Grade — review key clinical information before proceeding"}],c=a.length,d=["Initial Assessment","Infection Severity","Vascular Assessment","Osteomyelitis Workup","Charcot Foot","Treatment & Disposition"],e=[{num:1,text:"Senneville É, Albalawi Z, van Asten SA, et al. IWGDF/IDSA Guidelines on the Diagnosis and Treatment of Diabetes-related Foot Infections (IWGDF/IDSA 2023). Clin Infect Dis. 2023 Oct 2. PMID: 37779457"},{num:2,text:"Schaper NC, van Netten JJ, Apelqvist J, et al. Practical guidelines on the prevention and management of diabetes-related foot disease (IWGDF 2023 update). Diabetes Metab Res Rev. 2024;40(3):e3657. PMID: 37243927"},{num:3,text:"Stevens DL, Bisno AL, Chambers HF, et al. Practice Guidelines for the Diagnosis and Management of Skin and Soft Tissue Infections: 2014 Update by the Infectious Diseases Society of America. Clin Infect Dis. 2014;59(2):e10-e52. PMID: 24973422"},{num:4,text:"Wong CH, et al. The LRINEC (Laboratory Risk Indicator for Necrotizing Fasciitis) score: a tool for distinguishing necrotizing fasciitis from other soft tissue infections. Crit Care Med. 2004;32(7):1535-1541. PMID: 15241098"},{num:5,text:"Mills JL, et al. Society for Vascular Surgery Lower Extremity Guidelines Committee. The Society for Vascular Surgery Lower Extremity Threatened Limb Classification System: Risk stratification based on Wound, Ischemia, and foot Infection (WIfI). J Vasc Surg. 2014;59(1):220-234. PMID: 24126108"},{num:6,text:"Fitridge R, Chuter V, Mills J, et al. The intersocietal IWGDF, ESVS, SVS guidelines on peripheral artery disease in people with diabetes and a foot ulcer. Diabetes Metab Res Rev. 2024;40(3):e3686. PMID: 37726988 (supersedes IWGDF 2019 PAD guideline)"},{num:7,text:"Monteiro-Soares M, Boyko EJ, Jeffcoate W, et al. Diabetic foot ulcer classifications: A critical review. Diabetes Metab Res Rev. 2020;36 Suppl 1:e3272. PMID: 32176449"},{num:8,text:"Ince P, et al. Use of the SINBAD Classification System and Score in Comparing Outcome of Foot Ulcer Management on Three Continents. Diabetes Care. 2008;31(5):964-967. PMID: 18299441"},{num:9,text:"Lipsky BA, Berendt AR, Cornia PB, et al. 2012 Infectious Diseases Society of America Clinical Practice Guideline for the Diagnosis and Treatment of Diabetic Foot Infections. Clin Infect Dis. 2012;54(12):e132-e173. PMID: 22619242 (superseded for infection management by the IWGDF/IDSA 2023 guideline, ref 1; retained for the original IDSA severity-grading framework)"},{num:10,text:"Bus SA, Armstrong DG, Crews RT, et al. Guidelines on offloading foot ulcers in persons with diabetes (IWGDF 2023 update). Diabetes Metab Res Rev. 2024;40(3):e3647. PMID: 37226568 (supersedes IWGDF 2019 offloading update, PMID 32176441)"},{num:11,text:"Matheson EM, Bragg SW, Blackwelder RS. Diabetes-Related Foot Infections: Diagnosis and Treatment. Am Fam Physician. 2021;104(4):386-394. PMID: 34652105"},{num:12,text:"Lam K, et al. Diagnostic Accuracy of Probe to Bone to Detect Osteomyelitis in the Diabetic Foot: A Systematic Review. Clin Infect Dis. 2016;63(7):944-948. PMID: 27369321"},{num:13,text:"Berendt AR, et al. Diabetic foot osteomyelitis: a progress report on diagnosis and a systematic review of treatment. Diabetes Metab Res Rev. 2008;24 Suppl 1:S145-S161. PMID: 18442163"},{num:14,text:"Rogers LC, Frykberg RG, Armstrong DG, et al. The Charcot foot in diabetes. Diabetes Care. 2011;34(9):2123-2129. PMID: 21868781"},{num:15,text:"Milne TE, et al. Developing an evidence-based clinical pathway for the assessment, diagnosis and management of acute Charcot neuro-arthropathy. J Foot Ankle Res. 2013;6:30. PMID: 23898912"},{num:16,text:"Chen P, Vilorio NC, Dhatariya K, et al. Guidelines on interventions to enhance healing of foot ulcers in people with diabetes (IWGDF 2023 update). Diabetes Metab Res Rev. 2024;40(3):e3644. PMID: 37232034 (supersedes IWGDF 2019 wound-healing guideline)"},{num:17,text:"Wukich DK, Schaper NC, Gooday C, et al. Guidelines on the diagnosis and treatment of active Charcot neuro-osteoarthropathy in persons with diabetes mellitus (IWGDF 2023). Diabetes Metab Res Rev. 2024;40(3):e3646. PMID: 37218537"},{num:18,text:"Fernando SM, Tran A, Cheng W, et al. Necrotizing Soft Tissue Infection: Diagnostic Accuracy of Physical Examination, Imaging, and LRINEC Score: A Systematic Review and Meta-analysis. Ann Surg. 2019;269(1):58-65. PMID: 29672405"},{num:19,text:"Coye TL, Foote C, Stasko P, et al. Predictive Value of Methicillin-Resistant Staphylococcus aureus Nares Colonization in Diabetic Foot Infections: A Systematic Review and Bivariate Random Effects Meta-Analysis. J Foot Ankle Surg. 2023;62(3):576-582. PMID: 36922315. doi: 10.1053/j.jfas.2022.06.006"}];export{c as DIABETIC_FOOT_WOUNDS_NODE_COUNT,a as DIABETIC_FOOT_WOUNDS_NODES,d as DIABETIC_FOOT_WOUNDS_MODULE_LABELS,b as DIABETIC_FOOT_WOUNDS_CRITICAL_ACTIONS,e as DIABETIC_FOOT_WOUNDS_CITATIONS};
