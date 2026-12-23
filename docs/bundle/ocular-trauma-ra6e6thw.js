import"./shared-j3pt7ce0.js";var b=[{text:"Suspected open globe → rigid Fox shield, NPO, IV abx (vanc + ceftaz), NO pressure on globe (no tonometry, no lid retraction, no manipulation)",nodeId:"oct-open-globe-mgmt"},{text:"Chemical burn → IRRIGATE AT TRIAGE before any other exam — minimum 1-2 L LR/NS until pH 7.0-7.4 sustained x5 min off irrigation",nodeId:"oct-chemical-irrigate"},{text:"Orbital compartment syndrome (tense proptotic orbit plus vision loss/RAPD or IOP >40; do NOT require all three, and a lower IOP with RAPD or a tense orbit still counts) → lateral canthotomy + cantholysis NOW — do NOT wait for CT, ophthalmology, or transfer (irreversible vision loss may occur within 90-120 min; the exact window is uncertain and no delay is safe)",nodeId:"oct-ocs-cantholysis"},{text:"Hyphema → screen Black/Mediterranean/Middle Eastern patients for sickle trait/disease — sickle hyphema = AVOID CAIs (acetazolamide, methazolamide) and mannitol (worsen sickling in AC)",nodeId:"oct-hyphema-sickle"},{text:"Pediatric blunt orbital trauma + N/V or limited up-gaze → rule out white-eyed blowout fracture (WEBOF) with entrapment — surgical emergency, often minimal external findings",nodeId:"oct-peds-webof"},{text:"Document visual acuity (best corrected if possible) on every patient, every visit — medicolegal and clinical anchor",nodeId:"oct-va-document"}],a=[{id:"oct-start",type:"info",module:1,title:"Ocular Trauma — Triage & Red-Flag Screen",body:`Ocular trauma ranges from corneal abrasion (annoying, benign) to open globe (vision-threatening, time-critical). The first 90 seconds of triage drive everything.

**Eight Never-Dos in ocular trauma** (built into every branch of this consult):
1. ❌ NEVER perform tonometry (Tono-Pen, Goldmann) if open globe suspected
2. ❌ NEVER use succinylcholine in confirmed/suspected open globe (use rocuronium)
3. ❌ NEVER order MRI if metallic IOFB possible (CT first)
4. ❌ NEVER give CAI (acetazolamide/methazolamide) or mannitol in sickle hyphema
5. ❌ NEVER patch a contact-lens-related corneal abrasion (Pseudomonas risk)
6. ❌ NEVER discharge a patient with topical tetracaine/proparacaine for home use
7. ❌ NEVER prescribe topical steroid drops without ophthalmology approval (a phone consult counts; every steroid line in this consult assumes it)
8. ❌ NEVER delay irrigation for chemical burn — irrigate at triage, exam later

**Start here — what is the dominant injury pattern?** [1][2][3]`,options:[{label:"Chemical splash/burn (acid, alkali, unknown) — IRRIGATE NOW",next:"oct-chemical-irrigate",urgency:"critical"},{label:"Penetrating injury or open globe suspected",next:"oct-open-globe-suspect",urgency:"critical"},{label:"Blunt/closed-globe trauma (fist, ball, airbag, fall)",next:"oct-blunt-pathway",urgency:"urgent"},{label:"Lid laceration / superficial cornea / FB sensation",next:"oct-lid-cornea-pathway"},{label:"Pediatric trauma (any mechanism)",next:"oct-peds-considerations",urgency:"urgent"}],calculatorLinks:[{id:"ots",label:"OTS (Ocular Trauma Score)"}],citation:[1,2,3]},{id:"oct-va-document",type:"info",module:1,title:"Visual Acuity — Document on Every Patient",body:`**Visual acuity is the single most important documented finding in ocular trauma.** It is the medicolegal anchor and the clinical baseline for every subsequent exam.

**Standard sequence:**
1. Snellen at 20 ft (or app/handheld card at known distance) — each eye separately, with patient's glasses if available (best-corrected)
2. If unable to read top line at 20 ft → walk closer (e.g. "20/200 at 10 ft" → 10/200)
3. Count fingers (CF) at distance recorded (e.g. "CF at 3 ft")
4. Hand motion (HM)
5. Light perception (LP) — with projection direction (LP w/ projection in 4 quadrants)
6. No light perception (NLP) — devastating prognostic finding

**Pinhole** improves a refractive cause; if pinhole improves VA, the deficit is at least partly refractive.

**OTS calculation requires baseline VA** — do NOT skip this even if patient is uncomfortable. Topical anesthetic (proparacaine) for the exam only is appropriate. [4]`,recommendation:"**Always document VA in standardized format (each eye, with/without correction, pinhole if abnormal). VA = OTS input + medicolegal anchor.**",confidence:"definitive",citation:[4],summary:"Always document VA — each eye, BCVA, pinhole. Snellen → CF → HM → LP → NLP. Required for OTS.",options:[{label:"VA documented — return to triage",next:"oct-start"}]},{id:"oct-bett-primer",type:"info",module:1,title:"BETT — Birmingham Eye Trauma Terminology",body:`Standardized vocabulary (Kuhn 2002) used by ophthalmology and trauma:

**Open Globe Injury** — full-thickness wound of eye wall (sclera + cornea)
• **Rupture** — blunt mechanism, inside-out (eye wall fails at weakest point, often equator/posterior)
• **Laceration** — sharp mechanism, outside-in
  - **Penetrating** — entry wound only, no exit
  - **Perforating** — entry + exit wounds
  - **IOFB** — laceration with retained intraocular foreign body

**Closed Globe Injury** — eye wall intact
• **Contusion** — no full-thickness wound (most blunt trauma)
• **Lamellar laceration** — partial-thickness wound
• **Superficial FB** — corneal/conjunctival FB without full-thickness penetration

**Why this matters:** open globe needs OR within 24 hr + IV abx + Fox shield; closed globe is managed by mechanism. Confusing these costs vision. [5][6]`,citation:[5,6],options:[{label:"Continue to exam rules",next:"oct-exam-rules"}]},{id:"oct-exam-rules",type:"info",module:1,title:"Ocular Trauma — Exam Rules",body:`**If open globe suspected (any of: peaked/teardrop pupil, full-thickness laceration, prolapsed uvea, hyphema with poor view, sudden severe pain + vision loss):**
• ❌ NO tonometry
• ❌ NO lid retraction (use desmarres or just gentle lateral lift)
• ❌ NO eye drops (cycloplegics, mydriatics, antibiotics — wait for OR)
• ❌ NO seidel test (the dye costs nothing but pressure on globe does)
• ❌ NO ultrasound (extrinsic pressure can extrude contents)
• ✅ Rigid Fox shield (NOT pressure patch)
• ✅ NPO
• ✅ IV vancomycin + ceftazidime (prophylaxis vs Bacillus, gram-negatives)
• ✅ Antiemetics (vomiting → Valsalva → extrusion)
• ✅ CT orbits without contrast (1 mm cuts) — looking for IOFB, globe shape
• ✅ Ophthalmology to OR

**If open globe NOT suspected:**
• Slit lamp with fluorescein (Seidel test, abrasion mapping)
• Tonometry (Tono-Pen or iCare) — defer if any doubt
• Dilated fundus exam (or call ophtho if you don't have skills)
• Lid eversion if FB sensation persists

**Image references:**
• Open globe with peaked pupil
• Seidel test positive [1][5]`,citation:[1,5],options:[{label:"Return to triage",next:"oct-start"}]},{id:"oct-peds-considerations",type:"info",module:1,title:"Pediatric Ocular Trauma — Special Rules",body:`**Children are not small adults in ocular trauma.** Three patterns to know:

**1. White-Eyed Blowout Fracture (WEBOF)** — pediatric-specific
• Trapdoor inferior orbital wall fracture with muscle entrapment
• External eye looks normal (no bruise, no proptosis) → "white-eyed"
• Triad: persistent N/V + bradycardia (oculocardiac reflex) + restricted up-gaze
• Surgical emergency — 24-48 hr or muscle ischemia
• CT thin-cuts orbits without contrast — look for entrapped tissue, not just fracture line [7][8]

**2. Abusive Head Trauma (AHT) Eye Findings**
• Multilayered, multiquadrant retinal hemorrhages out to ora serrata
• Without external trauma signs to explain
• Mandatory ophthalmology dilated exam + child protection consult
• Peds AHT retinal hemorrhages reference [9]

**3. Cooperation challenges**
• Distraction, gentle papoose, parent-on-lap exam
• Topical anesthetic single-use for exam only
• Sedation only with anesthesia + ophtho support — NOT PO sedation in unstable airway
• If exam impossible and concern persists → exam under anesthesia with ophthalmology

**4. Other peds patterns:**
• Toy projectiles (bow/arrow, BB, paintball) → high IOFB rate
• Bungee cord → high open globe rate
• Always ask about timing, mechanism, witnesses, eye protection`,citation:[7,8,9],options:[{label:"WEBOF suspected (entrapment, peds)",next:"oct-peds-webof",urgency:"critical"},{label:"AHT concern (retinal hemorrhages)",next:"oct-peds-aht"},{label:"Standard peds eval — return to triage",next:"oct-start"}]},{id:"oct-open-globe-suspect",type:"question",module:2,title:"Open Globe Workup",body:`Confirm or refute open globe before any maneuver that pressurizes the eye.

**Findings that strongly suggest open globe:**
• Peaked, teardrop, or eccentric pupil
• Visible full-thickness corneal/scleral laceration
• Prolapsed uvea (brown/black tissue at wound)
• Subconjunctival hemorrhage 360° + chemosis (suggests posterior rupture)
• Hyphema + poor view of fundus
• Severe vision loss out of proportion to external findings
• High-velocity mechanism (grinding metal, lawn mower, hammer-on-metal, BB, nail gun)

**Seidel test** (only if NOT obviously open globe): fluorescein streaming away from wound under cobalt blue = aqueous leak.

**Imaging:** CT orbits without contrast, 1 mm thin cuts, axial + coronal. Looking for:
• Globe contour deformity ("flat tire sign")
• Intraocular air
• IOFB (metallic, glass, organic)
• Posterior scleral disruption

**MRI is contraindicated until metallic IOFB excluded.**`,options:[{label:"Open globe confirmed → management",next:"oct-open-globe-mgmt",urgency:"critical"},{label:"IOFB on imaging",next:"oct-iofb-mgmt",urgency:"critical"},{label:"Open globe ruled out — closed-globe pathway",next:"oct-blunt-pathway"}],citation:[1,5,10]},{id:"oct-open-globe-mgmt",type:"result",module:2,title:"Open Globe — Management Bundle",body:`**Time-critical bundle (every minute matters):**

• ✅ **Rigid Fox shield** (NOT pressure patch — pressure extrudes contents)
• ✅ **NPO** — assume OR within hours
• ✅ **NO eye drops** of any kind (cycloplegics, abx, dilators)
• ✅ **IV antibiotics:** vancomycin 15-20 mg/kg + ceftazidime 1-2 g (covers Bacillus cereus from soil/organic, gram-negatives)
• ✅ **Tetanus** update if indicated
• ✅ **Antiemetic** (ondansetron 4-8 mg IV) — vomit → Valsalva → extrusion
• ✅ **Pain control** — IV opioid (fentanyl) — patient comfort prevents Valsalva
• ✅ **Head of bed 30°** — reduces venous congestion
• ✅ **Strict bedrest, no straining**
• ✅ **Dim lights** — reduces accommodation/photophobia
• ✅ **CT orbits no contrast 1 mm cuts** to characterize injury + IOFB
• ✅ **Ophthalmology to OR** — typical goal <24 hr from injury for repair

**Avoid:**
• ❌ Tonometry, lid retraction, fundus exam, ultrasound, MRI (until metal excluded)
• ❌ Succinylcholine if intubation needed — use rocuronium (defasciculation matters)
• ❌ Topical anything (delays OR, doesn't penetrate well, raises IOP via volume)

**OTS prognosis:** [calculate OTS](#/calculator/ots) using initial VA — drives counseling. [1][6][10]`,recommendation:"**Open globe: shield, NPO, IV vanc + ceftaz, antiemetic, HOB 30°, CT 1 mm cuts, OR <24h. NO drops, NO tono, NO MRI until metal excluded. Rocuronium NOT sux.**",confidence:"definitive",citation:[1,6,10],summary:"Open globe = shield + NPO + vanc/ceftaz + antiemetic + CT 1mm + OR <24h. No drops, no tono, no MRI, rocuronium.",safetyLevel:"critical"},{id:"oct-iofb-mgmt",type:"result",module:2,title:"Intraocular Foreign Body (IOFB)",body:`**IOFB present on CT — bridge to OR.** Treat as open globe + IOFB-specific concerns.

**Material matters:**
• **Metallic (most common — grinding, hammering)** — high siderosis risk if iron-containing; requires removal
• **Magnetic vs non-magnetic** — guides extraction technique
• **Glass / inert** — may be left in place if posterior and visually quiet
• **Organic (wood, plant matter)** — high endophthalmitis risk; urgent removal
• **Copper** — sterile chalcosis, severe inflammation

**Imaging:**
• CT orbits without contrast, thin cuts (1 mm) — primary modality
• B-scan US ONLY if globe confirmed closed (extrinsic pressure on open globe extrudes)
• MRI **CONTRAINDICATED** until metallic IOFB excluded — magnetic IOFB will move and shred intraocular tissue

**Antibiotic prophylaxis** unchanged: vancomycin + ceftazidime IV; some centers add intravitreal abx in OR for high-risk (organic, delayed presentation, rural injury).

**Endophthalmitis prophylaxis is the win — reported endophthalmitis rates with IOFB range 2-48% (highest with organic material, delayed antibiotics or delayed removal); start systemic antibiotics early even if removal is delayed.** [1][6][11]`,recommendation:"**IOFB: shield + NPO + vanc/ceftaz + CT thin cuts + emergent OR. MRI contraindicated until metal excluded. Organic = highest endophthalmitis risk.**",confidence:"definitive",citation:[1,6,11],summary:"IOFB: shield, vanc+ceftaz, CT 1mm. NO MRI till metal excluded. Organic = urgent OR (endophthalmitis).",safetyLevel:"critical"},{id:"oct-ots-overview",type:"info",module:2,title:"OTS — Ocular Trauma Score Overview",body:`Kuhn 2002 prognostic tool for serious ocular trauma (open or closed). Predicts 6-month visual acuity by summing initial VA score + injury variables.

Calculate at [OTS calculator](#/calculator/ots).

**Inputs:**
• Initial VA (NLP=60, LP-HM=70, 1/200-19/200=80, 20/200-20/50=90, ≥20/40=100)
• Globe rupture (-23)
• Endophthalmitis (-17)
• Perforating injury (-14)
• Retinal detachment (-11)
• Afferent pupillary defect (-10)

**OTS categories (sum):**
• Category 1 (≤44): 74% NLP at 6 mo
• Category 2 (45-65): 28% NLP
• Category 3 (66-80): 2% LP-HM, 11% 20/40+
• Category 4 (81-91): 41% 20/40+
• Category 5 (92-100): 94% 20/40+

**Use:** prognostic counseling for patient/family, NOT triage decision. Shield + OR are still warranted regardless of OTS. [12]`,citation:[12],options:[{label:"Return to open globe pathway",next:"oct-open-globe-mgmt"}]},{id:"oct-chemical-irrigate",type:"result",module:3,title:"Chemical Burn — IRRIGATE AT TRIAGE",body:`**Irrigation comes FIRST. Before VA. Before history. Before exam.** Time-to-irrigation is the most important predictor of outcome.

**Protocol:**
1. Topical anesthetic (proparacaine) — single drop, allows tolerance of irrigation
2. Place Morgan lens (or wide-bore IV tubing) — both eyes if bilateral
3. **Irrigate with 1-2 L LR or NS minimum** (alkali burns may need 4-6 L+)
4. Sweep upper and lower fornices to remove particulate (cement, lime)
5. Continue until **pH 7.0-7.4 sustained for 5 min after irrigation stopped**
6. Recheck pH at 5 and 30 min off irrigation — alkali rebounds

**Alkali (lye, ammonia, drain cleaner, cement, fertilizer) > acid:**
• Alkali penetrates deep — saponifies cell membranes, tracks into AC, damages limbal stem cells, intraocular structures, can perforate
• Acid coagulates proteins → barrier (less deep penetration) — except hydrofluoric acid which acts like alkali

**After irrigation complete:**
• Document VA
• Slit lamp with fluorescein — assess corneal epithelial defect, **limbal ischemia (white "porcelain" limbus)** — most important prognostic finding
• Evert lids to check for retained particulate
• Stage with Roper-Hall or Dua [calculator](#/calculator/roper-hall-dua)

[Chemical Burn Irrigation Protocol overlay](#/info/oct-chemical-irrigation) [13][14]`,recommendation:"**Chemical burn: irrigate AT TRIAGE before exam. 1-2 L minimum, pH 7.0-7.4 sustained x5min off. Alkali = worse. Stage with Roper-Hall/Dua.**",confidence:"definitive",citation:[13,14],summary:"Chemical burn: IRRIGATE FIRST. 1-2 L until pH 7.0-7.4 sustained. Limbal ischemia = prognostic.",safetyLevel:"critical",options:[{label:"Irrigation done — stage severity",next:"oct-chemical-staging"}]},{id:"oct-chemical-staging",type:"question",module:3,title:"Chemical Burn — Stage Severity",body:`Use [Roper-Hall or Dua classification calculator](#/calculator/roper-hall-dua).

**Roper-Hall (classic):**
• Grade I: corneal epithelial damage, no limbal ischemia → excellent prognosis
• Grade II: cornea hazy but iris details visible, <1/3 limbal ischemia → good
• Grade III: cornea opaque, 1/3-1/2 limbal ischemia → guarded
• Grade IV: cornea opaque, >1/2 limbal ischemia → poor

**Dua (newer, more granular):**
• Grade I: 0 clock hours limbal involvement, 0% conj involvement
• Grade II: ≤3 cl-hr limbal, ≤30% conj
• Grade III: 3-6 cl-hr limbal, 30-50% conj
• Grade IV: 6-9 cl-hr limbal, 50-75% conj
• Grade V: 9-12 cl-hr limbal, 75-100% conj
• Grade VI: total limbal + total conj involvement

**Key driver: limbal ischemia clock-hours** — limbal stem cells regenerate corneal epithelium. Loss = chronic non-healing, pannus, scarring.`,options:[{label:"Mild (Roper-Hall I or Dua I-II)",next:"oct-chemical-mild"},{label:"Moderate (Roper-Hall II-III, Dua III-IV)",next:"oct-chemical-moderate",urgency:"urgent"},{label:"Severe (Roper-Hall III-IV, Dua V-VI)",next:"oct-chemical-severe",urgency:"critical"}],citation:[14,15]},{id:"oct-chemical-mild",type:"result",module:3,title:"Mild Chemical Burn — Treatment",body:`**Roper-Hall I / Dua I-II:** epithelial defect only, no/minimal limbal ischemia.

• Topical antibiotic (erythromycin ointment QID or moxifloxacin drops QID)
• Cycloplegic for comfort (cyclopentolate 1% TID — reduces ciliary spasm)
• Preservative-free artificial tears q1-2h
• Oral analgesic (ibuprofen + acetaminophen)
• Ophthalmology follow-up in 24-48 hr
• Return precautions: vision change, severe pain, photophobia

**Avoid topical NSAIDs** (delayed re-epithelialization in burns).`,recommendation:"**Mild burn: topical abx + cycloplegic + lubrication + oral analgesic + ophtho 24-48h. No NSAID drops.**",confidence:"recommended",citation:[14],summary:"Mild burn: abx + cycloplegic + tears + ophtho 24-48h. No NSAID drops."},{id:"oct-chemical-moderate",type:"result",module:3,title:"Moderate Chemical Burn — Treatment",body:`**Roper-Hall II-III / Dua III-IV:** corneal haze + 1/3-1/2 limbal ischemia.

**ED bundle:**
• Topical antibiotic (moxifloxacin or ciprofloxacin q2h)
• Cycloplegic (cyclopentolate 1% TID, atropine 1% if severe inflammation)
• Topical steroid (prednisolone acetate 1% q1-2h x 7-10 days) — anti-inflammatory; ophthalmology should ideally start, but if delayed access prednisolone is reasonable
• Topical citrate (10% QID) — neutrophil chelator; reduces stromal melt
• Topical ascorbate (10% QID) — collagen synthesis
• Oral doxycycline 100 mg BID — MMP inhibition, anti-melt
• Oral vitamin C 1-2 g/day
• Preservative-free tears q30-60 min
• Ophthalmology consult day-of (often admit or 24 hr re-eval)

**Watch for:** worsening limbal ischemia, IOP rise, secondary infection, melt.`,recommendation:"**Moderate burn: q2h abx + cycloplegic + topical steroid (with ophtho input) + citrate + ascorbate + doxy 100 BID + Vit C. Same-day ophtho.**",confidence:"recommended",citation:[14,16],summary:"Moderate burn: aggressive bundle (steroid+citrate+ascorbate+doxy+VitC). Same-day ophtho.",safetyLevel:"warning"},{id:"oct-chemical-severe",type:"result",module:3,title:"Severe Chemical Burn — Treatment",body:`**Roper-Hall III-IV / Dua V-VI:** opaque cornea + >1/2 limbal ischemia.

**Vision-threatening — admit, ophthalmology + oculoplastics involved.**

• Continued irrigation if pH not stable
• All moderate-burn meds intensified
• Tenoplasty / amniotic membrane (PROKERA) at ophthalmology discretion
• Anterior chamber paracentesis if alkali in AC and IOP refractory
• Surgical tenoplasty / limbal stem cell transplant later
• Tarsorrhaphy if exposure keratopathy develops
• Long-term: limbal stem cell deficiency, symblepharon, glaucoma, dry eye, cicatricial entropion

**Counseling:** vision prognosis poor without staged surgical reconstruction.`,recommendation:"**Severe burn: admit, multi-specialty (ophtho + oculoplastics), aggressive med bundle, AMG/PROKERA, prepare for limbal stem cell transplant. Counsel poor prognosis.**",confidence:"recommended",citation:[14,16],summary:"Severe burn: admit, AMG/PROKERA, multi-spec, plan reconstruction. Poor prognosis.",safetyLevel:"critical"},{id:"oct-blunt-pathway",type:"question",module:4,title:"Closed-Globe Blunt Trauma — Sub-Triage",body:"Open globe excluded. Now sort by dominant finding.",options:[{label:"Hyphema (blood in anterior chamber)",next:"oct-hyphema-mgmt",urgency:"urgent"},{label:"Proptosis + IOP >40 + vision loss → OCS",next:"oct-ocs-cantholysis",urgency:"critical"},{label:"Orbital wall fracture suspected (CT findings, restricted EOM)",next:"oct-orbital-fx"},{label:"Pediatric blunt + N/V or restricted up-gaze",next:"oct-peds-webof",urgency:"critical"},{label:"Posterior segment (retinal detachment, vitreous hemorrhage, commotio)",next:"oct-posterior-segment"},{label:"Traumatic iritis (cell + flare, photophobia, normal AC otherwise)",next:"oct-traumatic-iritis"},{label:"Subconjunctival hemorrhage only — no other findings",next:"oct-subconj-hemorrhage"},{label:"Globe normal — observation",next:"oct-blunt-discharge"}]},{id:"oct-hyphema-mgmt",type:"result",module:4,title:"Hyphema — Management",body:`**Grade with [hyphema calculator](#/calculator/hyphema-calc):**
• Microhyphema: only RBCs in AC, no layered blood
• Grade I: <1/3 AC layered
• Grade II: 1/3-1/2 AC layered
• Grade III: >1/2 but not full
• Grade IV: full AC ("eight-ball" hyphema) — worst prognosis

**Critical: SICKLE SCREEN every Black, Mediterranean, Middle Eastern, Indian patient.**
• Sickled RBCs in AC are stiff → trabecular meshwork blockade → IOP spike
• ❌ **AVOID acetazolamide, methazolamide, dorzolamide** — acidify AC, worsen sickling
• ❌ **AVOID mannitol** — same risk
• Use timolol, brimonidine, prostaglandin analogs for IOP control
• Surgical AC washout threshold is lower in sickle pts (IOP >24 ×24h vs >50 ×5d in non-sickle)

**Standard management (non-sickle):**
• Bedrest with HOB 30-45° (lets blood layer inferior, clears visual axis)
• Eye shield (rigid Fox)
• Topical cycloplegic (atropine 1% BID — comfort, reduces re-bleed risk)
• Topical steroid (prednisolone acetate 1% q2-4h — reduces inflammation, may reduce re-bleed)
• Antifibrinolytic is NOT routine: reserve for higher-risk patients and start only with ophthalmology. Tranexamic acid PO 25 mg/kg TID **or** aminocaproic acid (Amicar) PO 50 mg/kg q4h x 5 days — lowers re-bleed but does not improve final vision; aminocaproic acid causes nausea/vomiting. Re-bleed occurs in roughly 5-10% overall (reported 3.5-38%), usually within 5 days
• Avoid aspirin/NSAIDs (re-bleed risk)
• Daily ophthalmology follow-up
• IOP monitoring: target <24 mmHg (non-sickle), <20 (sickle)

**Re-bleed risk highest day 2-5; eight-ball + sickle = high-risk for OR washout.** [17][18]

Full pathway: [Hyphema](#/tree/hyphema).`,recommendation:"**Hyphema: sickle screen at-risk pts. Bedrest 30°, shield, atropine, pred, antifibrinolytic. NO ASA/NSAID. NO CAI/mannitol if sickle. Daily ophtho.**",confidence:"definitive",citation:[17,18],summary:"Hyphema: sickle screen, bedrest 30°, shield, atropine, pred, antifibrinolytic. NO CAI/mannitol if sickle. Re-bleed d2-5.",safetyLevel:"warning"},{id:"oct-hyphema-sickle",type:"info",module:4,title:"Hyphema in Sickle Cell — Special Rules",body:`**Sickle hyphema is its own emergency.** Even sickle trait (HbAS) carriers can decompensate.

**Pathophysiology:** AC has low pH and low pO2 → sickled RBCs → trabecular blockage → IOP spike → optic nerve ischemia. Sickle RBCs in AC are also resistant to clearance.

**Avoid:**
• ❌ Carbonic anhydrase inhibitors (acetazolamide, methazolamide PO; dorzolamide, brinzolamide topical) — acidify aqueous, worsen sickling
• ❌ Mannitol — increases AC osmolarity, worsens sickling
• ❌ Hypoventilation / respiratory acidosis or hypoxia in sedated or intubated patients (acidosis and low pO2 promote sickling; keep ventilation and oxygenation normal)

**Use for IOP control:**
• ✅ Timolol 0.5% BID (β-blocker)
• ✅ Brimonidine 0.2% TID (α-2 agonist)
• ✅ Prostaglandin analogs (latanoprost qHS) — only if no significant inflammation
• ✅ Pilocarpine — usually avoided (small pupil + AC reaction)

**Surgical AC washout threshold (lower than non-sickle):**
• Non-sickle: IOP >50 ×5 days OR >35 ×7 days OR ≥80% AC
• **Sickle: IOP >24 ×24 hours** OR any optic nerve compromise

**Workup:** sickle prep + Hb electrophoresis (don't rely on prep alone — false negatives in trait).`,citation:[17],options:[{label:"Return to hyphema management",next:"oct-hyphema-mgmt"}]},{id:"oct-ocs-cantholysis",type:"result",module:4,title:"Orbital Compartment Syndrome — Lateral Canthotomy + Cantholysis NOW",body:`**Vision-loss window: 90-120 minutes from onset of optic nerve ischemia. Do NOT wait for CT, ophthalmology, or transfer. This is a bedside ED procedure.**

**Diagnosis (any 2 of):**
• Proptosis (most reliable physical finding)
• IOP >40 mmHg
• Vision loss / RAPD
• Resistance to retropulsion
• Severe orbital pain
• Limited or absent EOM

**Common causes:** retrobulbar hemorrhage post-trauma, orbital cellulitis with abscess, post-op, anticoagulation + minor trauma, thyroid eye disease decompensation.

**4-step canthotomy + cantholysis:**
1. **Anesthetize** — 1-2% lidocaine with epi injected SC into lateral canthus (or do the cantholysis dry if catastrophic)
2. **Hemostat crush** — clamp lateral canthus horizontally for 60-90 sec to crush tissue, reduce bleeding
3. **Canthotomy** — straight scissors, horizontal cut from lateral canthus to orbital rim (~1-1.5 cm)
4. **Inferior cantholysis** — pull lower lid laterally + away from globe, palpate the inferior crus of the lateral canthal tendon (taut band), strum-and-cut. **Tendon release is the actual decompression — canthotomy alone is inadequate.** Add superior cantholysis if IOP not relieved.

**Check IOP after cantholysis** — should drop to <30. If not, repeat / extend cantholysis or perform lateral orbital decompression (rare ED skill).

**After:**
• Topical antibiotic ointment to wound
• Ophthalmology / oculoplastics urgent consult
• Ice to forehead (reduces bleeding/swelling)
• Reverse anticoagulation if applicable
• CT orbits to confirm cause/check for posterior bleed

[Cantholysis Decision overlay](#/info/oct-cantholysis) [19][20]`,recommendation:"**OCS: 4-step lateral canthotomy + INFERIOR CANTHOLYSIS at bedside NOW. Do NOT wait for CT, ophtho, or transfer. Tendon cut = actual decompression. 90-120 min window.**",confidence:"definitive",citation:[19,20],summary:"OCS: canthotomy + cantholysis NOW (90-120 min). Tendon cut = decompression. No waiting on CT/ophtho.",safetyLevel:"critical"},{id:"oct-orbital-fx",type:"result",module:4,title:"Orbital Wall Fracture",body:`**CT orbits without contrast (1 mm coronal + axial cuts) is gold standard.**

**Common patterns:**
• Inferior wall (orbital floor) — most common, "blowout"
• Medial wall (lamina papyracea) — paper-thin
• Combined floor + medial

**ED management:**
• Document VA, EOM, infraorbital sensation (V2 distribution)
• Check for entrapment (restricted up-gaze + N/V + bradycardia = WEBOF in peds)
• Check for retrobulbar hemorrhage on CT (any proptosis on imaging)
• Nasal precautions: NO nose blowing, no straining (orbital emphysema risk through ethmoid)
• Antibiotic: amoxicillin-clavulanate 875 mg PO BID x 7-10 days for sinus communication (controversial, some institutions don't — follow your ophtho/ENT preference)
• Ice + HOB 30°
• Decongestant (oxymetazoline) for nasal congestion
• Oculoplastics or ENT outpatient follow-up 7-10 days for fracture repair decision

**Surgical indications (typically):**
• Entrapment with positive forced duction
• Persistent diplopia in primary or down-gaze >2 weeks
• Cosmetic enophthalmos
• Large fracture (>50% floor) at risk of late enophthalmos
• WEBOF in peds (within 24-48 hr)

Orbital blowout CT reference [21]`,recommendation:"**Orbital fx: CT 1mm coronal+axial. Check entrapment, V2, retrobulbar hemorrhage. Nasal precautions, ice, HOB 30°. Oculoplastics/ENT 7-10d. Peds entrapment = 24-48h.**",confidence:"recommended",citation:[21],summary:"Orbital fx: CT 1mm. Check entrapment+V2. Nasal precautions. Outpatient oculoplastics 7-10d. Peds entrapment = urgent."},{id:"oct-peds-webof",type:"result",module:4,title:"Pediatric White-Eyed Blowout Fracture (WEBOF)",body:`**Greenstick trapdoor fracture of pediatric orbital floor with muscle entrapment** — the bone springs back, trapping the inferior rectus.

**Why it's dangerous:**
• Minimal external trauma signs ("white eye") → easy to miss
• Entrapped muscle ischemia → fibrosis within 24-48 hr → permanent diplopia
• Triggers oculocardiac reflex → bradycardia, syncope, arrest possible during exam

**Triad:**
1. Restricted up-gaze (entrapped inferior rectus can't relax)
2. Persistent N/V (oculocardiac reflex from muscle ischemia)
3. Bradycardia

**Workup:**
• CT orbits without contrast, 1 mm coronal cuts
• Look for: trapdoor fragment, tissue herniated through floor, "missing rectus" sign
• NOT a large fracture line — often subtle

**Management:**
• Antiemetics (ondansetron) — limit oculocardiac trigger
• HOB 30°, ice
• Oculoplastics consult **same day** — surgical repair within 24-48 hr to prevent fibrosis
• Admit if peds + active OCR symptoms
• Nasal precautions, no Valsalva

**This is the peds blowout most missed by the ED.** Restricted up-gaze + N/V + minimal external findings → image and call. [22][23]`,recommendation:"**WEBOF: kids with up-gaze restriction + N/V/brady = surgical EM. CT 1mm coronal, oculoplastics same day, OR within 24-48h. Easy to miss.**",confidence:"definitive",citation:[22,23],summary:"Peds WEBOF: up-gaze restriction + N/V + brady = surgical EM. OR <24-48h or fibrosis.",safetyLevel:"critical"},{id:"oct-peds-aht",type:"result",module:4,title:"Pediatric AHT — Eye Findings",body:`**Multilayered, multiquadrant retinal hemorrhages extending to ora serrata** in a child without a credible accidental mechanism = abusive head trauma until proven otherwise.

**Classic findings:**
• Bilateral retinal hemorrhages (preretinal, intraretinal, subretinal — multilayered)
• Extending to ora serrata (peripheral retina) — distinguishes AHT from accidental
• Macular schisis (traumatic retinoschisis) — highly specific for shaking
• Vitreous hemorrhage (severe)
• Optic nerve sheath hemorrhage on imaging

**Workup:**
• Mandatory dilated fundus exam by ophthalmology (peds preferred) — RetCam if available
• CT/MRI brain (subdural, parenchymal injury)
• Skeletal survey if <2 yo
• Coagulation studies
• Consult Child Protection Team / SCAN team / DCFS per institution
• Document all findings carefully — medicolegal

AHT retinal hemorrhage reference [9]`,recommendation:"**Peds AHT eye: multilayered/multiquadrant retinal heme to ora serrata. Mandatory ophtho dilated exam, CT/MRI brain, skeletal survey, child protection.**",confidence:"definitive",citation:[9],summary:"Peds AHT: multilayered retinal heme to ora serrata. Ophtho dilated exam + brain imaging + child protection.",safetyLevel:"critical"},{id:"oct-posterior-segment",type:"result",module:4,title:"Posterior Segment Injury",body:`**Posterior segment findings after blunt trauma:**

• **Vitreous hemorrhage** — sudden vision loss, "floaters", red reflex dimmed/absent. B-scan US (only if globe confirmed closed) shows mobile echoes. Ophthalmology consult; usually self-clears in weeks.
• **Retinal detachment** — flashing lights, "curtain across vision", peripheral visual field loss. RAPD if macula off. Urgent ophthalmology — surgical (vitrectomy + scleral buckle or pneumatic retinopexy).
• **Commotio retinae (Berlin's edema)** — gray-white retinal opacification 24-48 hr after blunt trauma. Self-limited usually but can leave permanent foveal scarring; ophthalmology follow-up.
• **Choroidal rupture** — concentric crescents around optic disc, may not be evident immediately. Late vision loss from CNV.
• **Traumatic optic neuropathy** — vision loss + RAPD without visible posterior pole injury. CT to rule out optic canal fracture. Steroid use is controversial (CRASH trial; consider neuro/ophtho input).

**ED action:** dilated exam by ophthalmology (or urgent next-day if vision stable, immediate if RAPD or significant deficit). Patient bedrest + shield until evaluated.

See [Retinal Detachment & Vitreous Hemorrhage](#/tree/retinal-detachment).`,recommendation:"**Posterior segment: ophtho dilated exam (urgent if RAPD/severe loss). RD = surgical EM. CR/commotio = follow-up. TON = CT optic canal, steroids controversial.**",confidence:"recommended",citation:[1],summary:"Posterior segment: ophtho dilated exam. RD = OR. CR/commotio = ophtho follow. TON = CT."},{id:"oct-traumatic-iritis",type:"result",module:4,title:"Traumatic Iritis",body:`**Anterior uveitis after blunt trauma** — common, peaks 24-72 hr post-injury.

**Findings:**
• Photophobia (consensual photophobia = light in unaffected eye reproduces pain in affected — pathognomonic for iritis)
• Cell + flare in AC on slit lamp
• Ciliary flush (perilimbal injection)
• Decreased VA (mild)
• Small/sluggish pupil
• Normal IOP usually (occasionally elevated from inflammation, occasionally low from ciliary body shutdown)

**Treatment:**
• Topical cycloplegic (cyclopentolate 1% TID or homatropine 5% BID) — relieves pain, prevents synechiae
• Topical steroid (prednisolone acetate 1% q1-2h x 24 hr then taper) — ophthalmology should ideally start; if delayed access, reasonable to start
• Oral analgesic (ibuprofen + acetaminophen)
• Sunglasses for photophobia
• Ophthalmology follow-up 24-48 hr

**Red flags requiring urgent ophtho:**
• Hypopyon (suggests infection or severe uveitis)
• Significant IOP elevation
• Worsening over 48 hr

See [Uveitis](#/tree/anterior-uveitis).`,recommendation:"**Traumatic iritis: cycloplegic + topical steroid (with ophtho input) + oral analgesic + sunglasses + 24-48h ophtho.**",confidence:"recommended",citation:[1],summary:"Traumatic iritis: cycloplegic + steroid + analgesic + ophtho 24-48h."},{id:"oct-subconj-hemorrhage",type:"result",module:4,title:"Subconjunctival Hemorrhage",body:`**Bright red blood under conjunctiva** — looks dramatic, usually benign in isolation.

**Reassuring features:**
• Painless
• Normal VA
• Sectorial (not 360°)
• Sclera visible posteriorly
• No history of high-velocity trauma

**Concerning features (rule out occult open globe):**
• 360° hemorrhage with chemosis
• Bullous appearance
• Pain out of proportion
• Decreased VA
• High-velocity mechanism (BB, grinding metal)
• Inability to see posterior extent on exam

**If concerning:** treat as open globe pathway with shield + CT.

**If benign:**
• Reassurance — resolves over 1-2 weeks (yellow → green → gone)
• Artificial tears for comfort
• Rule out HTN, anticoagulation issue, recurrent episodes (work-up if recurrent)
• Return precautions: vision change, severe pain, photophobia`,recommendation:"**Isolated SCH: reassurance + tears, resolves 1-2 wk. 360°/chemosis/painful = treat as open globe pathway.**",confidence:"definitive",citation:[1],summary:"Isolated SCH: reassurance, tears. 360°+chemosis+pain = open globe r/o."},{id:"oct-blunt-discharge",type:"result",module:4,title:"Blunt Trauma — Normal Globe Discharge",body:`**Eye structurally normal after thorough exam:**
• Normal VA
• Normal EOM
• No RAPD
• Normal AC (no cell, no hyphema)
• Normal fundus exam (or ophtho-cleared)
• No fracture on imaging (or no imaging needed)

**Discharge instructions:**
• Cool compresses x 24 hr, then warm compresses
• Ibuprofen + acetaminophen for pain
• HOB elevation while sleeping x 48 hr
• Avoid ASA/anticoagulation if avoidable
• Eye protection if returning to sport
• Return precautions: vision change, new floaters/flashes, severe pain, photophobia, double vision
• Ophthalmology routine follow-up if any concerns linger`,recommendation:"**Normal blunt eye exam: discharge with cool→warm compress, NSAID, HOB 30°, return precautions, optional ophtho follow-up.**",confidence:"recommended",citation:[1],summary:"Normal blunt: discharge with compress, NSAID, return precautions."},{id:"oct-lid-cornea-pathway",type:"question",module:5,title:"Lid / Cornea / Superficial FB",body:"Sub-triage by injury type:",options:[{label:"Lid laceration",next:"oct-lid-lac"},{label:"Corneal abrasion",next:"oct-corneal-abrasion"},{label:"Superficial / corneal foreign body",next:"oct-fb-removal"},{label:"UV/welder's flash burn (photokeratitis)",next:"oct-uv-keratitis"}]},{id:"oct-lid-lac",type:"result",module:5,title:"Lid Laceration — Repair Zones",body:`**Repair zones determine who closes the lac:**

**ED can repair (no consult needed):**
• Superficial, lateral to medial canthus
• Parallel to lid margin, not involving margin
• Not involving levator (no ptosis after injury)
• Not involving canalicular system
• Not involving tarsal plate full-thickness

**Oculoplastics required:**
• **Lid margin involvement** (must align gray line precisely — botched closure → permanent notching)
• **Medial 1/3 lid (canalicular system)** — punctum/canaliculus repair needs silicone tube intubation
• **Levator involvement** (post-septal fat visible = septal violation; ptosis post-injury)
• **Tarsal plate full-thickness**
• **Tissue avulsion / loss**
• **Through-and-through with conjunctival involvement**

**ED repair technique:**
• 6-0 nylon or fast-absorbing gut
• Anesthesia: lidocaine 1% with epi (NOT bupivacaine within 2 mm of lid margin)
• Irrigate copiously
• Inspect for FB / canalicular involvement / tarsal injury before closing
• Tetanus update
• Antibiotic: erythromycin ointment to wound BID
• Suture removal 5-7 days

**Always assess globe before/after closure** — lid lac may hide open globe.`,recommendation:"**Lid lac: ED can close superficial lateral. Oculoplastics for margin, medial 1/3 (canaliculus), levator, tarsus full-thickness, avulsion. Always assess globe.**",confidence:"recommended",citation:[1],summary:"Lid lac: ED ok superficial lateral. Oculoplastics for margin/medial-1/3/levator/tarsus. Assess globe."},{id:"oct-corneal-abrasion",type:"result",module:5,title:"Corneal Abrasion",body:`**Diagnosis:** fluorescein uptake on cornea under cobalt blue. Look for vertical striations ("ice rink sign") = subtarsal FB; evert lid.

**Treatment by mechanism:**

**Non-contact-lens (most cases):**
• Topical antibiotic (erythromycin ointment QID OR polymyxin/trimethoprim drops QID OR sulfacetamide)
• Oral analgesic (ibuprofen 400 mg + acetaminophen 1 g)
• Topical NSAID (ketorolac 0.5% QID) — Cochrane shows modest pain reduction; concern for melt with prolonged use, max 24-48 hr
• Cycloplegic (cyclopentolate 1% TID) — only if photophobia/ciliary spasm; not routine
• Follow-up 24 hr if large abrasion, 48-72 hr if small

**Contact lens wearer (Pseudomonas risk):**
• ✅ **Fluoroquinolone drops** (moxifloxacin 0.5% q2h x 24h then QID, or ciprofloxacin 0.3% q1-2h)
• ❌ **DO NOT PATCH** (Cochrane: patching delays healing, increases infection risk in CL-related abrasion specifically)
• Discontinue contacts until cleared by ophthalmology
• Follow-up 24 hr mandatory — rule out ulcer

**Patching debate:** Cochrane 2016 — no patch benefit overall, contraindicated in CL wearers, modest comfort benefit in large simple abrasions only. Most EM/ophtho avoid patching.

**❌ NEVER discharge with topical anesthetic** (proparacaine, tetracaine) for home use — corneal melt, ring infiltrate, vision loss documented. ACEP 2024 reaffirmed this. [24][25][26]`,recommendation:"**Corneal abrasion: non-CL = abx + analgesic + NSAID drop short-course. CL = fluoroquinolone, NO patch, 24h follow-up. NEVER tetracaine to-go.**",confidence:"definitive",citation:[24,25,26],summary:"Abrasion: non-CL = abx+analgesic. CL = fluoroquinolone NO PATCH. NEVER tetracaine to-go.",safetyLevel:"warning"},{id:"oct-fb-removal",type:"result",module:5,title:"Superficial / Corneal FB Removal",body:`**ED removal candidates:**
• Superficial corneal FB without full-thickness penetration
• Conjunctival or subtarsal FB
• Single-piece, visible, accessible

**Refer to ophthalmology if:**
• Penetrating / partial-thickness questionable → r/o open globe
• Embedded in visual axis (central pupil zone)
• Multiple FBs or buried
• Iron rust ring in central cornea (refer if you can't remove cleanly)

**Technique:**
1. Topical anesthetic (proparacaine 2 drops x 2)
2. Slit lamp on highest mag, cobalt blue first to assess Seidel
3. **Try irrigation first** (often dislodges)
4. **Try moistened cotton swab** roll-and-pickup
5. **27-30G needle on TB syringe** tangential approach (NOT perpendicular) — bevel up, scoop motion. Stabilize hand on patient's cheek.
6. **Burr (Alger brush)** for rust ring after metallic FB removal — only if you have skill; otherwise refer to ophtho 24h

**After removal:**
• Re-stain with fluorescein to check for residual FB and resultant abrasion
• Treat resulting abrasion per protocol
• Tetanus update
• Ophthalmology 24-48 hr follow-up if rust ring left, central cornea, or any uncertainty

**❌ NEVER use a needle without slit lamp** — can't see depth, perforation risk.`,recommendation:"**FB removal: irrigation → swab → tangential needle on slit lamp. Refer ophtho if penetrating, central, multiple, or rust ring you can't finish.**",confidence:"recommended",citation:[1],summary:"FB: irrigation→swab→tangential needle on slit lamp. Refer central/penetrating/rust ring."},{id:"oct-uv-keratitis",type:"result",module:5,title:"UV / Welder's Flash Keratitis",body:`**Bilateral, painful, photophobic, 6-12 hr after UV exposure** (welding without shield, snow blindness, tanning bed without goggles).

**Slit lamp:** diffuse punctate epithelial keratitis, fluorescein uptake bilateral.

**Treatment:**
• Topical antibiotic (erythromycin ointment QID x 24-48h)
• Cycloplegic (cyclopentolate 1% TID — ciliary spasm relief)
• Oral analgesic (ibuprofen + acetaminophen, +/- short opioid course for severe presentation)
• Cool compresses
• Resolves 24-72 hr
• ❌ Do NOT prescribe topical anesthetic for home (same rule as abrasions)
• Counsel future eye protection (welder's shield, polarized goggles for snow/water)`,recommendation:"**UV keratitis: topical abx + cycloplegic + oral analgesic. Resolves 24-72h. Eye protection counseling. NO tetracaine to-go.**",confidence:"recommended",citation:[25],summary:"UV keratitis: abx+cycloplegic+oral analgesic. Resolves 24-72h. NO tetracaine to-go."},{id:"oct-disposition",type:"info",module:6,title:"Disposition & Consult Tiers",body:`**Tier 1 — Immediate (in-hospital, page now):**
• Open globe / IOFB → ophthalmology to OR
• Orbital compartment syndrome → cantholysis NOW (don't wait), then ophtho
• Severe chemical burn (Roper-Hall III-IV / Dua V-VI) → ophthalmology bedside
• Pediatric WEBOF (entrapment) → oculoplastics same day, OR within 24-48 hr
• Retinal detachment with macula off-or-imminent
• Endophthalmitis suspected
• Severe lid avulsion / canalicular involvement → oculoplastics
• Pediatric AHT eye findings → ophthalmology + child protection same visit

**Tier 2 — Same-day (next available, often 24h):**
• Hyphema (any grade)
• Moderate chemical burn (Roper-Hall II / Dua III-IV)
• Traumatic iritis
• Lid lac with margin/levator (oculoplastics)
• Posterior segment findings (vitreous heme, commotio)

**Tier 3 — Outpatient (24-72 hr):**
• Mild corneal abrasion (CL = mandatory 24h)
• Lid lac (superficial, ED-closed)
• Subconjunctival hemorrhage with concerning features
• UV keratitis with persistent symptoms
• Orbital fracture without entrapment

**Discharge criteria:**
• Globe confirmed closed
• Pain controlled with PO regimen
• VA documented and stable
• Patient understands return precautions and follow-up plan
• Eye shield if any structural injury
• No high-risk features (anticoagulation + fracture, sickle + hyphema = consider observation/admit)`,citation:[1],options:[{label:"Discharge with instructions",next:"oct-discharge-instructions"},{label:"Admit / OR / transfer",next:"oct-admit-transfer"}]},{id:"oct-discharge-instructions",type:"result",module:6,title:"Discharge Instructions",body:`**Document and verbalize:**

• Specific diagnosis and grade/severity
• Current visual acuity (each eye)
• Medications: name, dose, frequency, duration, technique (drops vs ointment)
• Eye shield instructions (sleep with shield x 24h after blunt trauma even if minor)
• HOB elevation 30° x 48 hr if hyphema or contusion
• Activity restrictions (no contact sports, no heavy lifting if hyphema; no swimming with abrasion)
• Return immediately for:
  - Worsening or new vision loss
  - Severe pain not controlled by analgesics
  - New floaters or flashing lights
  - Curtain across vision
  - Double vision (new)
  - Increased redness, discharge, fever
  - Hyphema re-bleed (red reappears)

• Specific follow-up: who, where, when (24h, 48h, 72h, 1 week)
• Patient teach-back of key instructions before discharge
• Eye protection counseling for future activities

**Specific patient populations:**
• Anticoagulated patients with any orbital/intraocular bleed → consider INR/coags, lower threshold for admission
• Sickle cell + hyphema → admit
• Pediatric → ensure caregiver understands sx and follow-up`,recommendation:"**Discharge: dx + VA + meds + shield + activity + return precautions + specific follow-up + teach-back. Lower threshold to admit if anticoag or sickle.**",confidence:"recommended",citation:[1],summary:"Discharge: dx, VA, meds, shield, activity, return precautions, follow-up, teach-back."},{id:"oct-admit-transfer",type:"result",module:6,title:"Admit / OR / Transfer",body:`**Admit indications:**
• Open globe → OR (can be admitted overnight if OR delayed)
• OCS post-cantholysis monitoring + ophtho follow-up
• Severe chemical burn for irrigation continuation, IOP monitoring, multi-spec involvement
• Hyphema in sickle / large grade III-IV / non-compliant patient
• Pediatric AHT (admit + child protection)
• Endophthalmitis
• Significant orbital fracture in peds with WEBOF

**Transfer considerations:**
• Local hospital lacks ophthalmology coverage — call accepting facility BEFORE transfer
• Don't transfer with active OCS unrelieved — cantholyze first
• Don't transfer with active chemical burn unirrigated — irrigate first
• Provide all imaging on disc/PACS share, written report, last VA, last IOP, last meds given
• Eye shield in place during transfer
• Antiemetic on board for open globe transfer

**OR planning:**
• NPO time documented
• IV access x 2
• Tetanus current
• IV antibiotics started in ED
• Anesthesia notified of open globe (rocuronium not sux)
• Family / consent / surgical site marked`,recommendation:"**Admit: open globe, OCS, severe chem, sickle/large hyphema, peds AHT, endophthalmitis, peds WEBOF. Transfer: cantholyze + irrigate FIRST. Eye shield + antiemetic on transport.**",confidence:"recommended",citation:[1],summary:"Admit/Transfer: open globe→OR, OCS, severe chem, sickle/large hyphema, peds. Stabilize first."}],c=["","Triage / Red-Flag Screen","Open Globe / IOFB / Penetrating","Chemical Burns","Closed-Globe / Blunt","Lid / Cornea / Superficial FB","Disposition / Critical Actions"],d=[{num:1,text:"Ehlers JP, Shah CP (eds). The Wills Eye Manual: Office and Emergency Room Diagnosis and Treatment of Eye Disease. 8th ed. Wolters Kluwer; 2022."},{num:2,text:"Farkas J. Internet Book of Critical Care: Ocular Trauma & Emergencies. EMCrit/IBCC. 2024."},{num:3,text:"EB Medicine. Pediatric Eye Trauma in the Emergency Department. Pediatric Emergency Medicine Practice. 2023;20(8)."},{num:4,text:"American Academy of Ophthalmology. Basic and Clinical Science Course (BCSC) Section 7: Trauma. AAO; 2023-2024."},{num:5,text:"Kuhn F, Morris R, Witherspoon CD, Mester V. The Birmingham Eye Trauma Terminology system (BETT). J Fr Ophtalmol. 2004;27(2):206-210."},{num:6,text:"Kuhn F, Morris R, Witherspoon CD, Mann L. Epidemiology of blinding trauma in the United States Eye Injury Registry. Ophthalmic Epidemiol. 2006;13(3):209-216."},{num:7,text:"Jordan DR, Allen LH, White J, et al. Intervention within days for some pediatric orbital floor trauma: the white-eyed blowout. Ophthal Plast Reconstr Surg. 1998;14(6):379-390."},{num:8,text:"Cohen SM, Garrett CG. Pediatric orbital floor fractures: nausea/vomiting as signs of entrapment. Otolaryngol Head Neck Surg. 2003;129(1):43-47."},{num:9,text:"Levin AV. Retinal hemorrhage in abusive head trauma. Pediatrics. 2010;126(5):961-970."},{num:10,text:"Andreoli CM, Andreoli MT, Kloek CE, Ahuero AE, Vavvas D, Durand ML. Low rate of endophthalmitis in a large series of open globe injuries. Am J Ophthalmol. 2009;147(4):601-608."},{num:11,text:"Colyer MH, Weber ED, Weichel ED, et al. Delayed intraocular foreign body removal without endophthalmitis during Operations Iraqi Freedom and Enduring Freedom. Ophthalmology. 2007;114(8):1439-1447."},{num:12,text:"Kuhn F, Maisiak R, Mann L, Mester V, Morris R, Witherspoon CD. The Ocular Trauma Score (OTS). Ophthalmol Clin North Am. 2002;15(2):163-165."},{num:13,text:"Singh P, Tyagi M, Kumar Y, Gupta KK, Sharma PD. Ocular chemical injuries and their management. Oman J Ophthalmol. 2013;6(2):83-86."},{num:14,text:"Bagheri A, Aletaha M, Saloor H, Yazdani S. The effect of subconjunctival bevacizumab on corneal neovascularization, opacity, and re-epithelialization in a chemical burn model. Cornea. 2011;30(10):1108-1115."},{num:15,text:"Dua HS, King AJ, Joseph A. A new classification of ocular surface burns. Br J Ophthalmol. 2001;85(11):1379-1383."},{num:16,text:"Wagoner MD. Chemical injuries of the eye: current concepts in pathophysiology and therapy. Surv Ophthalmol. 1997;41(4):275-313."},{num:17,text:"AAO EyeWiki. Hyphema. American Academy of Ophthalmology. https://eyewiki.aao.org/Hyphema"},{num:18,text:"Walton W, Von Hagen S, Grigorian R, Zarbin M. Management of traumatic hyphema. Surv Ophthalmol. 2002;47(4):297-334."},{num:19,text:"Ballard SR, Enzenauer RW, O'Donnell T, Fleming JC, Risk G, Waite AN. Emergency lateral canthotomy and cantholysis: a simple procedure to preserve vision from sight threatening orbital hemorrhage. J Spec Oper Med. 2009;9(3):26-32."},{num:20,text:"EyeWiki. Orbital Compartment Syndrome. American Academy of Ophthalmology. Updated 2024."},{num:21,text:"Roth FS, Koshy JC, Goldberg JS, Soparkar CN. Pearls of orbital trauma management. Semin Plast Surg. 2010;24(4):398-410."},{num:22,text:"Gerbino G, Roccia F, Bianchi FA, Zavattero E. Surgical management of orbital trapdoor fracture in a pediatric population. J Oral Maxillofac Surg. 2010;68(6):1310-1316."},{num:23,text:"Grant JH 3rd, Patrinely JR, Weiss AH, Kierney PC, Gruss JS. Trapdoor fracture of the orbit in a pediatric population. Plast Reconstr Surg. 2002;109(2):482-489."},{num:24,text:"Lim CHL, Turner A, Lim BX. Patching for corneal abrasion. Cochrane Database Syst Rev. 2016;7(7):CD004764."},{num:25,text:"Green SM, Tomaszewski C, Valente JH, Lo B, Milne K. Use of Topical Anesthetics in the Management of Patients With Simple Corneal Abrasions: Consensus Guidelines from the American College of Emergency Physicians. Ann Emerg Med. 2024. doi:10.1016/j.annemergmed.2024.01.004"},{num:26,text:"Wakai A, Lawrenson JG, Lawrenson AL, et al. Topical non-steroidal anti-inflammatory drugs for analgesia in traumatic corneal abrasions. Cochrane Database Syst Rev. 2017;5:CD009781."},{num:27,text:"Pargament JM, Armenia J, Nerad JA. Physical and chemical injuries to eyes and eyelids. Clin Dermatol. 2015;33(2):234-237."},{num:28,text:"StatPearls. Eye Trauma. Treasure Island (FL): StatPearls Publishing. Updated 2024."}],e=a.length;export{e as OCULAR_TRAUMA_NODE_COUNT,a as OCULAR_TRAUMA_NODES,c as OCULAR_TRAUMA_MODULE_LABELS,b as OCULAR_TRAUMA_CRITICAL_ACTIONS,d as OCULAR_TRAUMA_CITATIONS};
