import"./shared-dwph60jr.js";var a=[{text:"IRRIGATE BEFORE ANYTHING ELSE - do not delay for history, VA, or pH testing",nodeId:"chemburn-immediate"},{text:"Alkali burns WORSE than acid - lipophilic penetration reaches anterior chamber in <15 seconds",nodeId:"chemburn-start"},{text:"Cement/lime exposure - sweep fornices for particulate matter that continues releasing alkali",nodeId:"chemburn-sweep"},{text:"Target pH 7.0-7.4 - wait 5-10 min after stopping irrigation before checking pH (reservoir effect)",nodeId:"chemburn-ph-check"},{text:"Prednisolone 1% MUST be tapered by day 10-14 - risk of corneal perforation if continued",nodeId:"chemburn-steroid-caution"},{text:"Grade III-IV injury (opaque cornea, >50% limbal ischemia) - STAT ophthalmology, admission required",nodeId:"chemburn-treatment-severe"},{text:"Alkali burns require 30 min to 2+ hours irrigation - acid burns 15-30 minutes",nodeId:"chemburn-irrigation"},{text:"Limbal ischemia is KEY prognostic factor - document clock hours involved",nodeId:"chemburn-classification"}],b=[{id:"chemburn-start",type:"info",module:1,title:"Chemical Eye Burn",body:`**True ocular emergency — IRRIGATE BEFORE ANYTHING ELSE.**

**Mechanism:**
- Alkali: Lipophilic penetration, liquefactive necrosis — **WORSE prognosis**
- Acid: Coagulative necrosis, protein barrier limits penetration

**Alkali can reach anterior chamber in <15 seconds.**

**Time is cornea.** Every minute without irrigation = worse outcome.

**Common Agents:**

| Alkali (More Severe) | Acid |
|---------------------|------|
| Ammonia (cleaners) | Sulfuric acid (batteries) |
| Sodium hydroxide (drain cleaner) | Hydrochloric acid (pool) |
| Calcium hydroxide (cement/lime) | Hydrofluoric acid* |
| Potassium hydroxide (fertilizer) | Acetic acid |

*Hydrofluoric acid behaves like alkali — deep penetration.

**Pearl:** Cement/lime particles continue releasing alkali — must sweep fornices. [1][2]`,citation:[1,2],next:"chemburn-immediate",summary:"Alkali reaches anterior chamber in <15 seconds — IRRIGATE BEFORE ANYTHING ELSE",safetyLevel:"critical"},{id:"chemburn-immediate",type:"info",module:1,title:"Immediate Action",body:`**DO NOT DELAY FOR:**
- History
- Visual acuity
- Slit lamp exam
- pH testing
- Ophthalmology consult

**START IRRIGATION NOW.**

**At Scene:**
- Any non-caustic fluid (tap water, saline, water fountain)
- Continue during transport

**In ED:**
1. Topical anesthetic (proparacaine)
2. Sweep fornices for particulate matter
3. Begin continuous irrigation
4. Morgan lens if available

**Exception:** Suspected globe rupture — do NOT irrigate. Shield and consult. [1][2][3]`,citation:[1,2,3],next:"chemburn-agent-type",summary:"Do NOT delay for history, VA, pH, or slit lamp — start irrigation NOW",safetyLevel:"critical"},{id:"chemburn-agent-type",type:"question",module:1,title:"Agent Type",body:`**What type of chemical exposure?**

If unknown, treat as alkali (worst-case).`,citation:[1,2],options:[{label:"Alkali",description:"Drain cleaner, cement, ammonia, oven cleaner",next:"chemburn-irrigation",urgency:"critical"},{label:"Acid",description:"Battery acid, pool chemicals, toilet cleaner",next:"chemburn-irrigation"},{label:"Hydrofluoric Acid",description:"Industrial exposure — treat like alkali",next:"chemburn-irrigation",urgency:"critical"},{label:"Unknown Agent",description:"Treat as alkali until proven otherwise",next:"chemburn-irrigation",urgency:"critical"}],summary:"If unknown, treat as alkali — worst-case approach for deepest penetration"},{id:"chemburn-irrigation",type:"info",module:2,title:"Irrigation Protocol",body:`**Fluid Selection (in order of preference):**
1. Diphoterine (amphoteric, if available)
2. Balanced salt solution (BSS)
3. Lactated Ringer's (LR) — preferred over NS
4. Normal saline (NS) — pH can be 4.5-7.0
5. Sterile water
6. Tap water (acceptable at scene)

**Avoid:** Hypotonic solutions increase chemical penetration.

**Volume Guidelines:**

| Severity | Volume |
|----------|--------|
| Mild (Grade I) | 2L minimum |
| Moderate (Grade II) | 2-3L |
| Severe (Grade III-IV) | 10-20L+ |

**Duration:**

| Agent | Minimum Duration |
|-------|------------------|
| Acid | 15-30 minutes |
| Alkali | 30 minutes to 2+ hours |
| Unknown | Treat as alkali |

[pH Monitor Tool](#/calculator/chemburn-ph) [1][2][3]`,citation:[1,2,3],calculatorLinks:[{id:"chemburn-ph",label:"pH Monitor"}],next:"chemburn-morgan",summary:"Alkali: 30 min to 2+ hours irrigation; acid: 15-30 min — LR preferred over NS"},{id:"chemburn-morgan",type:"info",module:2,title:"Morgan Lens Technique",body:`**Morgan Lens = hands-free continuous irrigation**

**Insertion Steps:**
1. Apply topical anesthetic (proparacaine 0.5%)
2. Fill lens with irrigation fluid
3. Have patient look down
4. Insert lens under upper lid
5. Have patient look up
6. Tuck lens under lower lid
7. Connect to IV tubing with fluid running

**Flow Rate:**
- Wide open initially
- 250-500 mL over 15-20 min
- Adjust based on tolerance

**Contraindications:**
- Suspected globe rupture
- Severe corneal laceration
- Uncooperative patient (relative)

**Alternative:** Nasal cannula placed over bridge of nose, tubing in each eye.

**Pearl:** LR preferred — NS at low pH causes discomfort. [1][3]`,citation:[1,3],next:"chemburn-sweep",summary:"Morgan lens for hands-free continuous irrigation — contraindicated if globe rupture suspected"},{id:"chemburn-sweep",type:"info",module:2,title:"Fornix Sweep",body:`**CRITICAL for cement/lime/plite exposures:**

Particulate alkali continues releasing hydroxide until removed.

**Technique:**
1. Apply topical anesthetic
2. Double-evert upper lid
3. Use moist cotton swab
4. Sweep upper fornix systematically
5. Repeat for lower fornix
6. Check lid margins and puncta

**Look for:**
- White calcium hydroxide particles (lime)
- Cement fragments
- Plaster debris
- Any retained foreign material

**Remove ALL visible particles.**

If cement adherent to cornea, do NOT force removal — ophthalmology will handle.

**Recheck fornices q15-30 min** — particles migrate from upper to lower fornix with irrigation. [1][2]`,citation:[1,2],next:"chemburn-ph-check",summary:"Cement/lime: sweep fornices for particulate matter — continues releasing alkali until removed",safetyLevel:"warning"},{id:"chemburn-ph-check",type:"info",module:2,title:"pH Monitoring",body:`**Target pH: 7.0-7.4**

**Testing Protocol:**
1. Check pH of BOTH eyes before irrigation (baseline)
2. After irrigation, STOP flow
3. Wait **5-10 minutes** (reservoir effect)
4. Touch litmus paper to inferior fornix (NOT cornea)
5. Read pH

**Use narrow-range pH paper (5.0-8.0)** — more precise than universal strips.

**Interpretation:**

| pH | Action |
|----|--------|
| <7.0 | Continue irrigation |
| 7.0-7.4 | Stop, recheck in 30 min |
| >7.4 | Acceptable (normal tears 7.0-7.5) |

**CRITICAL:** If pH rises after stopping irrigation, chemical still present. Resume irrigation.

**Stable pH = same reading at 15-30 minute recheck.**

[pH Monitor Tool](#/calculator/chemburn-ph) [1][2][3]`,citation:[1,2,3],calculatorLinks:[{id:"chemburn-ph",label:"pH Monitor"}],next:"chemburn-ph-decision",summary:"Target pH 7.0-7.4 — wait 5-10 min after stopping irrigation before checking (reservoir effect)",safetyLevel:"warning"},{id:"chemburn-ph-decision",type:"question",module:2,title:"pH Status",body:`**What is the pH after irrigation?**

(Must wait 5-10 minutes after stopping irrigation to allow chemical release from tissues.)`,citation:[1,2],options:[{label:"pH Normalized (7.0-7.4) and Stable",description:"Confirmed stable x2 readings 30 min apart",next:"chemburn-exam"},{label:"pH Still Abnormal",description:"<7.0 or >7.4 — continue irrigation",next:"chemburn-continue-irrigation"},{label:"pH Rising After Stopping",description:"Reservoir effect — resume irrigation",next:"chemburn-continue-irrigation"}],summary:"pH must be stable on two readings 30 min apart before proceeding to exam"},{id:"chemburn-continue-irrigation",type:"info",module:2,title:"Continue Irrigation",body:`**pH not normalized — continue irrigation:**

**Steps:**
1. Resume irrigation for additional 15-30 minutes
2. Re-sweep fornices for retained particles
3. Ensure adequate volume and flow rate
4. Recheck pH after 5-10 minute pause

**Refractory pH:**
- May indicate deep tissue penetration (severe alkali)
- May indicate retained particulate
- Consider ophthalmology consultation

**Do NOT stop irrigation prematurely.**

Continuous irrigation for 2+ hours may be needed for severe alkali burns.

**When to escalate:**
- pH still abnormal after 2L+ irrigation
- Unable to visualize/remove particles
- Corneal opacification visible [1][2]`,citation:[1,2],next:"chemburn-ph-check",summary:"pH not normalized — continue irrigation, re-sweep fornices, may need 2+ hours for severe alkali"},{id:"chemburn-exam",type:"info",module:3,title:"Post-Irrigation Examination",body:`**Once pH normalized, perform complete exam:**

**1. Visual Acuity:**
- Document in each eye
- Use pinhole if reduced

**2. External:**
- Lid burns, periorbital skin involvement
- Forniceal shortening (early symblepharon)

**3. Cornea:**
- Fluorescein — epithelial defect size
- Stromal haze/opacity
- Clarity (can you see iris details?)

**4. Limbus:**
- **Ischemia** — perilimbal blanching (KEY prognostic)
- Clock hours involved

**5. Conjunctiva:**
- Chemosis, injection
- Ischemia/necrosis (white areas)
- Percentage involvement

**6. Anterior Chamber:**
- Cell/flare
- Hyphema

**7. IOP:**
- May be elevated acutely
- Applanation or Tono-Pen

**8. Lens:**
- Clarity (cataract from chemical penetration) [1][2][4]`,citation:[1,2,4],next:"chemburn-classification",summary:"Post-irrigation: VA, fluorescein, limbal ischemia clock hours, anterior chamber, IOP"},{id:"chemburn-classification",type:"info",module:3,title:"Roper-Hall Classification",body:`**Roper-Hall Classification (Most Common):**

| Grade | Cornea | Limbal Ischemia | Prognosis |
|-------|--------|-----------------|------------|
| **I** | Clear, epithelial damage only | None (0%) | **Excellent** |
| **II** | Hazy, iris details visible | <1/3 (33%) | **Good** |
| **III** | Total epithelial loss, stromal haze | 1/3-1/2 (33-50%) | **Guarded** |
| **IV** | Opaque, iris/pupil not visible | >1/2 (50%) | **Poor** |

**Key Points:**
- Limbal ischemia = stem cell damage = worse prognosis
- Grade correlates with treatment intensity
- Grade III-IV require aggressive therapy + admission

[Grading Tool](#/calculator/chemburn-grade) [1][2][4]`,citation:[1,2,4],calculatorLinks:[{id:"chemburn-grade",label:"Roper-Hall Grading"}],next:"chemburn-dua",summary:"Limbal ischemia is KEY prognostic factor — document clock hours of perilimbal blanching",skippable:!0},{id:"chemburn-dua",type:"info",module:3,title:"Dua Classification",body:`**Dua Classification (Newer, More Granular):**

| Grade | Limbus (clock hours) | Conjunctiva | Prognosis |
|-------|---------------------|-------------|------------|
| **I** | 0 | 0% | Very good |
| **II** | ≤3 | ≤30% | Good |
| **III** | 3-6 | 30-50% | Good |
| **IV** | 6-9 | 50-75% | Guarded |
| **V** | 9-12 | 75-100% | Poor |
| **VI** | Total (12) | Total (100%) | Very poor |

**Advantages over Roper-Hall:**
- More granular (6 grades vs 4)
- Uses fluorescein staining (limbal uptake = damage)
- Better predicts severe outcomes
- Separates Grade III/IV into 4 categories

**Either classification acceptable — document which you used.** [1][4]`,citation:[1,4],next:"chemburn-grade-decision",summary:"Dua classification: more granular than Roper-Hall — 6 grades by limbus clock hours and conjunctiva %",skippable:!0},{id:"chemburn-grade-decision",type:"question",module:3,title:"Injury Grade",body:"**Select the injury grade (Roper-Hall):**",citation:[1,2],options:[{label:"Grade I (Clear Cornea)",description:"Epithelial damage only, no limbal ischemia",next:"chemburn-treatment-mild"},{label:"Grade II (Hazy, Iris Visible)",description:"<1/3 limbal ischemia",next:"chemburn-treatment-moderate"},{label:"Grade III (Stromal Haze)",description:"1/3-1/2 limbal ischemia, iris obscured",next:"chemburn-treatment-severe",urgency:"critical"},{label:"Grade IV (Opaque Cornea)",description:">1/2 limbal ischemia, can't see iris/pupil",next:"chemburn-treatment-severe",urgency:"critical"}],summary:"Grade III-IV (opaque cornea, >50% limbal ischemia) = STAT ophthalmology, admission required"},{id:"chemburn-treatment-mild",type:"info",module:4,title:"Grade I Treatment",body:`**Grade I — Mild Injury:**

**Immediate:**
- Ensure pH normalized and stable
- Cycloplegic: Cyclopentolate 1% TID
- Antibiotic: Erythromycin ointment QID
- Steroid: Prednisolone 1% QID × 7 days

**Supportive:**
- Preservative-free tears q1-2h
- Oral analgesics PRN
- Cool compresses

**Disposition:**
- May discharge home
- Ophthalmology follow-up in 24-48 hours
- Return precautions: worsening pain, vision changes

**Expected Course:**
- Epithelial healing in 1-3 days
- Excellent visual prognosis
- No long-term sequelae expected [1][2]`,citation:[1,2],treatment:{firstLine:{drug:"Cyclopentolate 1%",dose:"1 drop",route:"Ophthalmic",frequency:"TID",duration:"Until ophthalmology follow-up",notes:"Cycloplegic for pain relief and ciliary spasm"},alternative:{drug:"Erythromycin 0.5% ointment",dose:"0.5 inch ribbon",route:"Ophthalmic",frequency:"QID",duration:"Until epithelial healing (1-3 days)",notes:"Prophylactic antibiotic coverage"},monitoring:"Ophthalmology follow-up in 24-48 hours. Return for worsening pain, decreased vision, or increasing redness."},next:"chemburn-discharge",summary:"Grade I: cycloplegic, erythromycin, prednisolone QID x 7d — discharge with 24-48h ophth follow-up"},{id:"chemburn-treatment-moderate",type:"info",module:4,title:"Grade II Treatment",body:`**Grade II — Moderate Injury:**

**Medications:**

| Drug | Dose | Frequency |
|------|------|------------|
| **Cycloplegic** | Atropine 1% or Scopolamine 0.25% | Daily-BID |
| **Antibiotic** | Fluoroquinolone drops (moxifloxacin) | QID |
| **Steroid** | Prednisolone 1% | Q1-2H while awake |
| **Ascorbate** | Vitamin C 10% drops | Q1H while awake |
| **Ascorbate** | Vitamin C 2g PO | QID |
| **Citrate** | Sodium citrate 10% drops | Q2H |
| **Tears** | Preservative-free | Q1-2H |

**Doxycycline 100mg PO BID** — inhibits matrix metalloproteinases, reduces corneal melting.

**IOP Management:**
- If elevated: Timolol 0.5% BID ± acetazolamide 250mg PO q6h

[Treatment Protocol Tool](#/calculator/chemburn-treatment) [1][2][4]`,citation:[1,2,4],calculatorLinks:[{id:"chemburn-treatment",label:"Treatment Protocol"}],treatment:{firstLine:{drug:"Prednisolone acetate 1%",dose:"1 drop",route:"Ophthalmic",frequency:"Q1-2H while awake",duration:"7-10 days then taper (MUST taper by day 10-14)",notes:"Critical: Begin taper by day 10-14 to avoid corneal melting"},alternative:{drug:"Moxifloxacin 0.5%",dose:"1 drop",route:"Ophthalmic",frequency:"QID",duration:"Until epithelial healing",notes:"Prophylactic fluoroquinolone coverage"},monitoring:"Ophthalmology follow-up within 24 hours mandatory. Daily IOP checks. Monitor for corneal melting after day 10."},next:"chemburn-ophtho-consult",summary:"Grade II: aggressive steroids Q1-2H, ascorbate hourly, doxycycline BID — ophth within 24h"},{id:"chemburn-treatment-severe",type:"info",module:4,title:"Grade III-IV Treatment",body:`**Grade III-IV — Severe Injury:**

**ALL Grade II medications PLUS:**

**Intensified Steroid:**
- Prednisolone 1% Q1H around the clock (first 7-10 days)
- **TAPER by day 10-14** — risk of corneal melting!
- After day 14: Switch to medroxyprogesterone if needed

**Ascorbate/Citrate:**
- Ascorbate 10% drops Q1H
- Citrate 10% drops Q1H
- Vitamin C 2g PO QID (promotes collagen synthesis)

**Consider:**
- Amniotic membrane transplant (AMT)
- Prokera device
- Bandage contact lens
- Autologous serum tears

**Surgical Consultation:**
- Debridement of necrotic tissue
- Limbal stem cell transplant (if LSCD)
- Corneal transplant (late)

[Treatment Protocol Tool](#/calculator/chemburn-treatment) [1][2][4]`,citation:[1,2,4],calculatorLinks:[{id:"chemburn-treatment",label:"Treatment Protocol"}],treatment:{firstLine:{drug:"Prednisolone acetate 1%",dose:"1 drop",route:"Ophthalmic",frequency:"Q1H around the clock",duration:"7-10 days then RAPID taper",notes:"CRITICAL: Must taper by day 10-14. Risk of corneal perforation if continued. Switch to medroxyprogesterone after day 14 if anti-inflammatory still needed."},alternative:{drug:"Ascorbic acid 10%",dose:"1 drop",route:"Ophthalmic",frequency:"Q1H while awake",duration:"Until epithelial healing",notes:"Promotes collagen synthesis. Give with oral vitamin C 2g PO QID and sodium citrate 10% drops Q1H."},monitoring:"STAT ophthalmology consult. Admission required. Daily slit lamp exam. IOP monitoring. Watch for corneal melting especially after day 10."},next:"chemburn-ophtho-consult",summary:"Grade III-IV: prednisolone Q1H around the clock — TAPER BY DAY 10-14 or risk corneal perforation",safetyLevel:"critical"},{id:"chemburn-ophtho-consult",type:"info",module:4,title:"Ophthalmology Consultation",body:`**Consultation Timing:**

| Scenario | Timing |
|----------|--------|
| Grade III-IV | **STAT** |
| All alkali burns | **STAT** |
| Limbal ischemia present | **STAT** |
| Vision loss | **STAT** |
| IOP elevation | **STAT** |
| Bilateral involvement | **STAT** |
| Grade II | Same day/urgent |
| Grade I with concerns | Urgent (24h) |
| Grade I routine | 24-48h follow-up |

**Information for Consultant:**
- Agent (alkali vs acid, specific chemical if known)
- Time of exposure
- Initial pH and current pH
- Irrigation volume and duration
- Grade (Roper-Hall or Dua)
- Visual acuity
- IOP
- Clock hours of limbal ischemia [1][2]`,citation:[1,2],next:"chemburn-steroid-caution",summary:"STAT ophthalmology for Grade III-IV, all alkali burns, limbal ischemia, and vision loss"},{id:"chemburn-steroid-caution",type:"info",module:4,title:"Steroid Timing Caution",body:`**⚠️ STEROID TIMING IS CRITICAL ⚠️**

**Days 0-10:**
- Steroids BENEFICIAL
- Reduce inflammation
- Limit scarring
- Use aggressively (hourly for severe)

**Days 10-14:**
- Begin RAPID TAPER
- Risk of corneal melting increases
- Collagen synthesis impaired by steroids

**After Day 14:**
- **AVOID steroids** (or use minimal)
- Switch to medroxyprogesterone if anti-inflammatory needed
- Some experts use low-dose steroids carefully

**Corneal Perforation Risk:**
- Steroids inhibit collagen synthesis
- Damaged cornea + steroids = perforation risk
- This is why ophthalmology follow-up is mandatory

**Document steroid start date and plan for taper.** [1][4]`,citation:[1,4],treatment:{firstLine:{drug:"Prednisolone acetate 1%",dose:"1 drop",route:"Ophthalmic",frequency:"Q1H (severe) to QID (mild)",duration:"Days 0-10 beneficial, TAPER days 10-14",notes:"CRITICAL: Document start date. Risk of corneal perforation if continued >14 days. Steroids inhibit collagen synthesis in damaged cornea."},alternative:{drug:"Medroxyprogesterone 1%",dose:"1 drop",route:"Ophthalmic",frequency:"QID",duration:"After day 14 if anti-inflammatory still needed",notes:"Alternative to steroids after day 14. Does not inhibit collagen synthesis like corticosteroids."},monitoring:"Mandatory ophthalmology follow-up. Document steroid start date. Begin taper by day 10-14. Monitor for corneal thinning/melting."},next:"chemburn-dispo",summary:"Steroids beneficial days 0-10 but MUST taper by day 10-14 — risk of corneal perforation",safetyLevel:"critical"},{id:"chemburn-dispo",type:"question",module:5,title:"Disposition",body:"**Determine appropriate disposition:**",citation:[1,2],options:[{label:"Grade III-IV",description:"Admission required",next:"chemburn-admit",urgency:"critical"},{label:"Grade II",description:"Admission vs close outpatient",next:"chemburn-grade2-dispo"},{label:"Grade I",description:"Discharge with follow-up",next:"chemburn-discharge"}],summary:"Grade III-IV: admit for hourly medications; Grade I: discharge with follow-up"},{id:"chemburn-admit",type:"info",module:5,title:"Admission Criteria",body:`**Admit for:**
- Grade III-IV injury
- Need for hourly medication administration
- Bilateral severe burns
- Unable to comply with outpatient regimen
- Pediatric patients (consider)
- Concurrent facial/respiratory burns
- Non-compliant or unreliable patients

**Admission Orders:**
- Prednisolone 1% Q1H around the clock
- Ascorbate 10% drops Q1H while awake
- Citrate 10% drops Q2H while awake
- Fluoroquinolone QID
- Atropine 1% daily
- Preservative-free tears Q1-2H
- Vitamin C 2g PO QID
- Doxycycline 100mg PO BID
- IOP-lowering agents if needed
- Ophthalmology to see daily [1][2]`,citation:[1,2],treatment:{firstLine:{drug:"Prednisolone acetate 1%",dose:"1 drop",route:"Ophthalmic",frequency:"Q1H around the clock",duration:"7-10 days then taper",notes:"Inpatient administration for severe burns. Taper by day 10-14."},alternative:{drug:"Doxycycline",dose:"100 mg",route:"PO",frequency:"BID",duration:"Until epithelial healing",notes:"MMP inhibitor to reduce corneal melting. Also give Vitamin C 2g PO QID."},monitoring:"Ophthalmology daily. IOP checks. Slit lamp exam for corneal status. Monitor for perforation risk after day 10 of steroids."},options:[{label:"Complete — Return to Start",next:"chemburn-start"}],summary:"Admission for hourly drops around the clock — prednisolone, ascorbate, citrate, fluoroquinolone"},{id:"chemburn-grade2-dispo",type:"info",module:5,title:"Grade II Disposition",body:`**Grade II may go either way:**

**Consider Admission if:**
- Significant limbal ischemia (approaching 1/3)
- High-risk agent (strong alkali)
- Poor social situation
- Unable to afford/obtain medications
- Pediatric patient

**May Discharge if:**
- Reliable adult patient
- Can obtain all medications
- Confirmed ophthalmology follow-up within 24 hours
- Clear understanding of medication regimen
- Able to return immediately if worsening

**Discharge Medications:**
- Prednisolone 1% Q2H while awake
- Fluoroquinolone QID
- Cycloplegic daily
- Preservative-free tears hourly
- Vitamin C 2g PO QID
- Doxycycline 100mg PO BID [1][2]`,citation:[1,2],treatment:{firstLine:{drug:"Prednisolone acetate 1%",dose:"1 drop",route:"Ophthalmic",frequency:"Q2H while awake",duration:"7-10 days then taper",notes:"Outpatient regimen for Grade II. Must taper by day 10-14."},alternative:{drug:"Moxifloxacin 0.5%",dose:"1 drop",route:"Ophthalmic",frequency:"QID",duration:"Until epithelial healing",notes:"Prophylactic fluoroquinolone. Also prescribe: cycloplegic daily, Vitamin C 2g PO QID, Doxycycline 100mg PO BID."},monitoring:"Ophthalmology follow-up within 24 hours mandatory. Return immediately for worsening pain, vision changes, or increasing redness."},next:"chemburn-discharge",summary:"Grade II: admit if significant limbal ischemia or strong alkali; discharge if reliable with 24h follow-up"},{id:"chemburn-discharge",type:"info",module:5,title:"Discharge Instructions",body:`**Discharge Criteria (Grade I-II):**
- pH normalized and stable (×2 readings)
- Ophthalmology follow-up confirmed
- Medications provided/prescribed
- Patient understands regimen

**Medications:**
- Antibiotic drops or ointment QID
- Steroid drops (per grade)
- Cycloplegic (per grade)
- Preservative-free tears q1-2h
- ± Oral vitamin C
- ± Oral doxycycline

**Return Precautions:**
- Worsening pain
- Decreased vision
- Increasing redness
- Discharge or crusting
- Photophobia worsening

**Follow-Up:**
- Grade I: 24-48 hours
- Grade II: 24 hours (mandatory)

**Work/Activity:**
- No eye rubbing
- Protective eyewear
- Avoid irritants [1][2]`,citation:[1,2],treatment:{firstLine:{drug:"Erythromycin 0.5% ointment",dose:"0.5 inch ribbon",route:"Ophthalmic",frequency:"QID",duration:"Until epithelial healing",notes:"Or fluoroquinolone drops QID for Grade II. Grade-specific steroid and cycloplegic dosing applies."},alternative:{drug:"Moxifloxacin 0.5%",dose:"1 drop",route:"Ophthalmic",frequency:"QID",duration:"Until epithelial healing",notes:"Preferred for Grade II. Also give preservative-free tears q1-2h."},monitoring:"Ophthalmology follow-up: Grade I in 24-48h, Grade II in 24h (mandatory). Return for worsening pain, decreased vision, increasing redness, discharge, or worsening photophobia."},options:[{label:"Complete — Return to Start",next:"chemburn-start"}],summary:"pH stable x2 readings, medications prescribed, ophthalmology follow-up confirmed, return precautions given"},{id:"chemburn-complications",type:"info",module:5,title:"Potential Complications",body:`**Long-Term Complications:**

| Complication | Mechanism | Incidence |
|--------------|-----------|------------|
| **Glaucoma** | TM damage, inflammation | 15-55% (severe) |
| **Symblepharon** | Conjunctival scarring | Common Grade III-IV |
| **Corneal scarring** | LSCD, stromal damage | Proportional to grade |
| **Dry eye** | Goblet cell destruction | Very common |
| **Entropion/Ectropion** | Lid scarring | Weeks-months |
| **Cataract** | Direct chemical damage | Variable |
| **Neovascularization** | LSCD, inflammation | Grade III-IV |
| **Corneal perforation** | Steroids + severe injury | If steroids continued >14d |

**LSCD = Limbal Stem Cell Deficiency**
- Occurs with >50% limbal ischemia
- Leads to persistent epithelial defects
- May require limbal stem cell transplant [1][4]`,citation:[1,4],options:[{label:"Complete — Return to Start",next:"chemburn-start"}],summary:"Long-term: glaucoma 15-55%, symblepharon, corneal scarring, perforation if steroids continued >14d",skippable:!0}],c=["Recognition","Irrigation Protocol","Classification","Treatment Cascade","Disposition"],d=[{num:1,text:"EB Medicine. Ophthalmic Emergencies: Acute Visual Complaints. 2024."},{num:2,text:"AAO EyeNet. Treating Acute Chemical Injuries of the Cornea. 2023."},{num:3,text:"StatPearls. Ocular Burns. 2024."},{num:4,text:"OpenEvidence. Chemical Eye Injury ED Management. 2024."}];export{b as CHEMICAL_BURN_NODES,c as CHEMICAL_BURN_MODULE_LABELS,a as CHEMICAL_BURN_CRITICAL_ACTIONS,d as CHEMICAL_BURN_CITATIONS};
