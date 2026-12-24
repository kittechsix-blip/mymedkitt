import"./shared-qab3xfew.js";var i=[{text:"Check RAPD on EVERY new vision loss - the single most useful sign for optic nerve disease",nodeId:"on-hub-start"},{text:"Age >50 + new vision loss + ESR/CRP up = methylpred 1 g IV NOW, do NOT wait for biopsy",nodeId:"on-hub-gca"},{text:"Pituitary apoplexy = stress-dose hydrocortisone BEFORE imaging",nodeId:"on-hub-pituitary"},{text:"Methanol / toxic alcohol exposure with vision loss = fomepizole load",nodeId:"on-hub-methanol"},{text:"Methanol with vision loss = check hemodialysis threshold criteria",nodeId:"on-hub-methanol"}],e=[{id:"on-hub-start",type:"info",module:1,title:"Optic Neuropathy Hub - Sick Check First",body:`**⚠️ 5 DO NOT MISS:**
1. **Arteritic AION (giant cell arteritis)** — age >50, jaw claudication, scalp tenderness → immediate high-dose steroids.
2. **Methanol / toxic optic neuropathy** — bilateral loss, high anion-gap acidosis, exposure.
3. **Pituitary apoplexy / compressive lesion** — sudden loss + headache + ophthalmoplegia.
4. **Optic neuritis (MS/NMOSD)** — pain on eye movement, RAPD, dyschromatopsia.
5. **Posterior reversible encephalopathy / occipital stroke** — cortical bilateral pattern, severe HTN.

Open first:
- [Hub Steps Summary](#/info/on-hub-steps)
- [Hub Stop / Pitfalls](#/info/on-hub-stop)

**First 60 seconds (do this every time):**
- Vitals - HTN crisis? Fever? Tachycardia?
- Quick neuro - bilateral cortical pattern from PRES / occipital stroke / methanol does NOT stop at the optic nerve
- **Eye exam every time, both eyes:**
  - VA (count fingers / hand motion / LP / NLP is fine - do NOT waste time on a Snellen chart in a code stroke)
  - **RAPD** - the single most useful sign (present = optic nerve / retina, absent = cortical or symmetric pre-chiasmal disease)
  - **Color desat** (red top of a med bottle works)
  - Disc exam - pale, swollen, hyperemic, normal
  - Pupil, **IOP**, lid, extraocular movements
- If unstable, HTN emergency, methanol suspected, or trauma -> **resus parallel to workup**. Do NOT funnel down "is this AION".

**RAPD + central scotoma + color desat = optic nerve until proven otherwise.**

Organize by time-to-permanent-damage, NOT by mechanism (vascular / inflammatory / compressive). What kills the nerve fastest goes first.`,citation:[1,2,3,4],next:"on-hub-exclusions",summary:"Vitals, neuro, both eyes: VA, RAPD, color, disc, pupil, IOP, lid, EOM. RAPD = optic nerve.",safetyLevel:"critical"},{id:"on-hub-exclusions",type:"question",module:2,title:"Time-Critical Exclusions - Pick the Worst Fit",body:"Pick the most time-critical diagnosis that fits. You can return after the immediate action.",options:[{label:"Age >50, scalp tender / jaw claudication / new HA / PMR, ESR or CRP up",description:"GCA / arteritic AION",next:"on-hub-gca",urgency:"critical"},{label:"Trauma - orbital / canal fracture, new RAPD",description:"Traumatic optic neuropathy",next:"on-hub-ton",urgency:"critical"},{label:"Bitemporal field cut + HA, +/- endocrine signs, +/- ophthalmoplegia",description:"Pituitary apoplexy (adrenal crisis risk)",next:"on-hub-pituitary",urgency:"critical"},{label:"Methanol / EG / moonshine / wiper fluid exposure, AG/osm gap, bilateral loss",description:"Toxic optic neuropathy",next:"on-hub-methanol",urgency:"critical"},{label:"Painful vision loss with eye movement, color desat out of proportion to VA, young",description:"Optic neuritis (demyelinating)",next:"on-hub-on",urgency:"urgent"},{label:"Sudden binocular loss + altered mental status + severe HTN",description:"PRES / cortical / occipital stroke",next:"on-hub-cortical",urgency:"critical"},{label:"Bilateral disc swelling + HA + obese young female (or OCP / vitA / sleep apnea)",description:"IIH (rule out CVST first)",next:"on-hub-iih",urgency:"urgent"},{label:"Painless mono loss + cherry-red spot on fundoscopy",description:"CRAO (retinal, DDx trap)",next:"on-hub-crao",urgency:"critical"},{label:"Horner + neck pain + monocular vision loss",description:"Cervical artery dissection",next:"on-hub-cad",urgency:"critical"},{label:"Proptosis + fever + ophthalmoplegia + pain",description:"Orbital cellulitis (compressive mimicker)",next:"on-hub-orbital",urgency:"critical"},{label:"Subacute central scotoma in ETOH / B12-deficient / vegan / bariatric / family hx Leber",description:"Nutritional or hereditary",next:"on-hub-nutritional",urgency:"urgent"},{label:"Slow painless loss on ethambutol / amiodarone / INH / sildenafil / linezolid / HCQ",description:"Drug-induced",next:"on-hub-drug",urgency:"urgent"},{label:"None of the above - unsure",description:"Initial bundle + reassess",next:"on-hub-rescue"}],citation:[1,2,3,4],summary:"GCA, TON, pituitary apoplexy, methanol, ON, cortical, IIH, CRAO, CAD, orbital, nutritional, drug.",safetyLevel:"critical"},{id:"on-hub-gca",type:"result",module:2,title:"GCA / Arteritic AION",body:`**Next 5 minutes:**
- **Methylprednisolone 1 g IV NOW** - do NOT wait for biopsy, do NOT wait for ESR/CRP if clinical suspicion is high
- Send ESR, CRP, CBC with platelets (thrombocytosis common), BMP
- Temporal artery biopsy scheduled within 1-2 weeks (steroid does NOT invalidate biopsy in the short window)
- Ophthalmology + rheumatology stat
- GI prophylaxis PPI + glucose monitoring during high-dose steroid

**Clinical clues:**
- Age >50 (almost never <50)
- Jaw claudication (highest LR+)
- Scalp tenderness, new temporal HA, PMR symptoms (proximal stiffness / shoulder / hip)
- Constitutional: weight loss, fever, fatigue
- ESR often >50, CRP almost always up (CRP is more sensitive than ESR)
- Pale, swollen disc with altitudinal field defect = arteritic AION pattern
- Amaurosis fugax in the days before frank vision loss is common

**Pitfall:** Do NOT delay steroid for biopsy or test results. Cost of overtreating one false-positive with 3 days of IV steroid is trivial vs cost of a permanent contralateral AION (~30% bilateral rate without treatment).`,recommendation:"Methylpred 1 g IV NOW. ESR/CRP/CBC/plt. Ophtho + rheum stat. Biopsy within 1-2 weeks.",citation:[5,6,29,30],safetyLevel:"critical",confidence:"definitive"},{id:"on-hub-ton",type:"result",module:2,title:"Traumatic Optic Neuropathy",body:`**Next 5 minutes:**
- CT face + orbits **thin cuts (1 mm bone algorithm)** - thick cuts miss canal fractures
- Ophthalmology + neurosurgery + oculoplastics stat
- VA + RAPD + color desat documented at baseline; serial neuro exams
- Pain control, head of bed up, avoid Valsalva
- DO NOT give megadose steroid reflexively - CRASH and IONTS data shifted away from routine high-dose methylpred for TBI / TON; institutional decision with consultants
- Decompression candidates: canalicular fragment + new RAPD + decreasing VA

**Clinical clues:**
- New RAPD post-trauma is TON until proven otherwise
- Vision loss may be immediate (direct injury) or delayed (canal hematoma / edema)
- Often paired with other facial / orbital fractures

**Pitfalls:**
- Missed canal fracture on thick-cut CT (always ask for thin-cut bone algorithm)
- Don't assume the vision loss is "just orbital edema" - serial exams matter
- Do NOT delay neurosurg / oculoplastics consult on the assumption it's mild`,recommendation:"Thin-cut CT face/orbits. Ophtho + neurosurg + oculoplastics. Serial neuro/VA. Steroid decision is institutional.",citation:[7,8,31,32],safetyLevel:"critical",confidence:"recommended"},{id:"on-hub-pituitary",type:"result",module:2,title:"Pituitary Apoplexy",body:`**Next 5 minutes:**
- **Hydrocortisone 100 mg IV BOLUS now** (then 50 mg IV q6h or 200 mg / 24 h continuous if unstable) - apoplexy = adrenal crisis until proven otherwise; steroid BEFORE imaging
- Pituitary MRI with gadolinium - dedicated sella cuts (NOT just generic brain MRI)
- Neurosurgery + endocrinology stat
- Labs: cortisol, ACTH, TSH, free T4, prolactin, IGF-1, LH, FSH, Na, glucose
- Visual fields formal once stabilized
- Replace electrolytes (Na often low), correct glucose, support BP

**Clinical clues:**
- Sudden severe HA (often retro-orbital or frontal)
- Visual field defect - classically **bitemporal hemianopia** (chiasm compression) but can be any pattern
- Ophthalmoplegia (CN III / IV / VI in the cavernous sinus)
- Hypotension out of proportion to clinical state
- Hyponatremia, hypoglycemia
- Predisposing pituitary adenoma (often previously undiagnosed)

**Pitfall:** Missing the adrenal insufficiency and crashing the BP during imaging delays kills more patients than the apoplexy itself.`,recommendation:"Hydrocortisone 100 mg IV NOW (BEFORE imaging). Pit MRI + endocrine panel. NSG + endo stat.",citation:[9,10],safetyLevel:"critical",confidence:"definitive"},{id:"on-hub-methanol",type:"result",module:2,title:"Methanol / Toxic Optic Neuropathy",body:`Open [Toxic Alcohols](#/tree/toxic-alcohols).

**Next 5 minutes:**
- **Fomepizole load 15 mg/kg IV over 30 min**, then 10 mg/kg q12h x 4 doses, then 15 mg/kg q12h until methanol <20 mg/dL AND pH normal
- Ethanol gtt alternative if fomepizole unavailable: load 0.6-0.8 g/kg IV/PO, maintain level 100-150 mg/dL
- Bicarb drip for pH <7.30
- **HD indications (EXTRIP 2015):** coma, seizures, new vision deficit (**vision loss IS an indication**), pH ≤7.15, acidosis persisting despite supportive care and antidote, or anion gap >24 mmol/L; methanol >70 mg/dL on fomepizole, >60 mg/dL on ethanol, or >50 mg/dL with no ADH blocker; or impaired kidney function
- Folinic acid 1 mg/kg IV q4-6h (or folate if folinic unavailable) - accelerates formate metabolism
- Send: methanol level, ethylene glycol level, ABG, osm gap, lactate, formate, salicylate / acetaminophen co-ingestion screen
- Poison Control stat

**Clinical clues:**
- "Drunk" patient with vision complaints - always get the gas
- Bilateral painless vision loss, often progressive over 12-24 h
- "Snowfield" vision, central scotoma, eventually optic disc hyperemia then atrophy
- High anion gap metabolic acidosis + high osmolar gap
- Source: bootleg / moonshine, windshield wiper fluid, antifreeze ingestion (suicidal or accidental peds)

**Pitfall:** HD removes fomepizole. Dose every 4 h DURING dialysis (not q12h); at the start of HD give the next scheduled dose only if 6 h or more have passed since the last dose. At the END of the session: no dose if the last dose was <1 h ago, half of the next scheduled dose if 1-3 h ago, the full next scheduled dose if >3 h ago. Then resume q12h from the last dose given.`,recommendation:"Fomepizole load NOW + bicarb + folinic. HD threshold = level >50, pH <7.15, vision loss. Poison Control stat.",citation:[11,12,33],safetyLevel:"critical",confidence:"definitive"},{id:"on-hub-on",type:"result",module:2,title:"Optic Neuritis (Demyelinating)",body:`Open [Optic Neuritis](#/tree/optic-neuritis) for full Rx algorithm (subtype work, NMOSD / MOG send-outs, IV methylpred dosing, PLEX criteria, disposition).

**Next 5 minutes:**
- MRI brain + orbits with fat-sat + gadolinium
- Send AQP4-IgG and MOG-IgG cell-based assays NOW (before steroid - assay is not affected, but send the bloods first)
- IV methylprednisolone 1 g IV (1st dose - full course per deep-dive consult)
- Neuro-ophthalmology consult; neurology consult
- Rule out infectious mimics first: RPR + treponemal, HIV, CXR if TB risk

**Classic features:**
- Pain with eye movement (>90% of typical MS-ON)
- Color desat out of proportion to VA
- RAPD, central scotoma
- 2/3 retrobulbar (normal disc), 1/3 papillitis (swollen disc)
- Often young female, age 20-50

**Pitfalls:**
- **NEVER oral prednisone alone** - ONTT showed oral pred monotherapy increases recurrence rate
- Bilateral / severe / no-light-perception / poor recovery -> think NMOSD before MS-ON; pulse longer + add PLEX
- Always rule out syphilis / TB / HIV before high-dose steroid`,recommendation:"MRI + AQP4 + MOG + IV methylpred. Never oral pred alone. See [Optic Neuritis](#/tree/optic-neuritis).",citation:[13,14,34],safetyLevel:"critical",confidence:"definitive"},{id:"on-hub-cortical",type:"result",module:2,title:"PRES / Occipital Stroke",body:`Open [PRES](#/tree/pres), [Occipital Stroke](#/tree/basilar-occlusion/node/bao-occipital) or [Acute Ischemic Stroke](#/tree/stroke) - this is cortical, NOT an optic nerve problem.

**Key distinguishing feature: RAPD is ABSENT** in cortical / bilateral homonymous patterns (both pathways equally involved) - this is the cleanest bedside discriminator from true optic neuropathy.

**Next 5 minutes:**
- BP: in PRES with severe hypertension, lower by no more than 25% in the first hour, then toward 160/100 mm Hg over the next 2-6 hours, with a nicardipine or labetalol infusion. In occipital ischemic stroke do NOT use this target: follow the stroke protocol BP limits
- MRI brain (DWI + FLAIR + SWI) - PRES shows posterior parieto-occipital T2 hyperintensity (usually reversible); occipital stroke shows DWI restriction
- Stroke pathway in parallel
- Magnesium if eclampsia / pre-eclampsia
- Look for and remove the trigger: severe HTN, eclampsia, post-transplant immunosuppression (cyclosporine, tacrolimus), chemo, autoimmune flare

**Clinical clues for PRES:**
- Severe HTN + AMS + seizures + cortical blindness
- Pregnancy / postpartum (eclampsia / pre-eclampsia)
- Transplant / chemo patients
- Vision loss is binocular, often described as "blurred" or "tunnel"

**Pitfall:** Don't lock in "optic nerve" without checking RAPD - cortical patterns can be subtle and easy to misroute.`,recommendation:"RAPD absent -> cortical. BP control, MRI DWI+FLAIR+SWI, stroke pathway. Remove trigger.",citation:[15,16],safetyLevel:"critical",confidence:"definitive"},{id:"on-hub-iih",type:"result",module:2,title:"IIH (Papilledema)",body:`Open [IIH](#/tree/iih).

**Next 5 minutes:**
- **MRV first to rule out CVST** (same demographic, way worse miss) - this is the most important step
- MRI brain with gad (rule out mass / hydrocephalus)
- LP with **opening pressure measured in the lateral decubitus position** (NOT seated) - 25 cm H2O (250 mm CSF) or higher supports the diagnosis in adults, with NO higher cut-off for obesity; the 28 cm cut-off applies only to children who are sedated or obese (Friedman 2013 criteria / ICHD-3)
- Acetazolamide 500 mg PO BID start after CVST excluded; titrate up to 1-4 g/day per tolerance
- Visual field formal
- Ophtho + neurology consult

**Clinical clues:**
- Obese young female (classic) - but also OCPs, vitamin A excess, sleep apnea, recent steroid taper, tetracyclines, lithium
- Bilateral disc swelling (papilledema)
- HA worse lying down, with Valsalva, in the morning
- Transient visual obscurations
- Pulsatile tinnitus
- Diplopia from CN VI palsy

**Pitfalls:**
- NOT getting the MRV - CVST mimics IIH and kills; this is the most important diagnostic step
- Calling it IIH without ruling out secondary causes (drugs, sleep apnea, endocrine)
- Discharging without formal visual field - field loss drives surgical urgency (ONSF / shunt)`,recommendation:"MRV FIRST (rule out CVST). MRI, LP with opening pressure supine. Acetazolamide. Ophtho + neuro.",citation:[17,18],safetyLevel:"critical",confidence:"definitive"},{id:"on-hub-crao",type:"result",module:2,title:"CRAO (Cherry-Red Spot)",body:`Open [CRAO](#/tree/crao) for full hyperacute pathway.

**This is a RETINAL artery occlusion, not technically optic neuropathy** - included in the hub because it presents as sudden painless monocular vision loss and is the most common DDx trap.

**Next 5 minutes:**
- Treat as a stroke equivalent - **stroke alert / activate stroke team** if within tPA window (some centers now thrombolysing CRAO within 4.5 h)
- Non-contrast CT head + CTA neck/head (look for carotid embolic source, aortic dissection, ICA stenosis)
- ESR + CRP - if elevated and age >50, treat as GCA simultaneously (methylpred 1 g IV)
- ECG + telemetry - look for AFib embolic source
- Echocardiogram
- Hyperbaric oxygen if available within window
- Ophthalmology consult

**Clinical clues:**
- Sudden painless monocular vision loss (often described as "curtain coming down")
- Cherry-red spot at the fovea (the thinned macula reveals choroidal red against the pale ischemic retina)
- Pale retina, attenuated arterioles
- RAPD often profound
- Embolic risk profile: AFib, carotid stenosis, recent vascular procedure

**Pitfall:** Treating CRAO as "just an eye problem" instead of a brain-equivalent stroke. The same patient is at high short-term risk for ipsilateral hemispheric stroke - stroke workup is mandatory.`,recommendation:"Stroke equivalent. Stroke alert, CTA, ESR/CRP for GCA, echo + tele. Tx as per [CRAO](#/tree/crao).",citation:[16,19,20,29],safetyLevel:"critical",confidence:"definitive"},{id:"on-hub-cad",type:"result",module:2,title:"Cervical Artery Dissection",body:`Open [Cervical Artery Dissection](#/tree/cervical-artery-dissection).

**Next 5 minutes:**
- CTA neck + head (or MRA with fat-sat T1 - shows the intramural hematoma)
- Antiplatelet vs anticoagulation decision per stroke protocol and clot/hemorrhage status
- Stroke + vascular neurology consult
- Avoid manipulations of the neck (chiro / massage) and Valsalva activity

**Triad to recognize:**
- **Horner syndrome** (partial - ptosis + miosis, anhidrosis often absent in carotid dissection because the sweat fibers travel with external carotid)
- **Neck or face pain** (often unilateral, can be severe and migrainous)
- **Ischemic event** - amaurosis fugax, monocular vision loss, hemispheric TIA / stroke, or cranial nerve palsy (IX, X, XII)

**Risk factors:** recent neck trauma (often trivial - chiropractic, yoga, sports, MVC whiplash), connective tissue disease (Marfan, Ehlers-Danlos, FMD), recent infection, hypertension.

**Pitfall:** The pain may have started days before the vision loss / TIA - the triad rarely presents all at once. Ask carefully about preceding neck or face pain.`,recommendation:"CTA neck/head. Antiplatelet/anticoag per stroke protocol. Stroke + vascular consult. Avoid neck manipulation.",citation:[16,21,22],safetyLevel:"critical",confidence:"definitive"},{id:"on-hub-orbital",type:"result",module:2,title:"Orbital Cellulitis (Compressive Mimicker)",body:`Open [Orbital Cellulitis](#/tree/orbital-cellulitis).

**Next 5 minutes:**
- IV broad-spectrum antibiotics covering MRSA + anaerobes (vancomycin + ceftriaxone +/- metronidazole; ampicillin-sulbactam if MRSA risk low) - do NOT wait for imaging
- CT orbits with contrast (look for subperiosteal or orbital abscess, sinusitis source)
- Ophthalmology + ENT consult; neurosurgery if cavernous sinus involvement suspected
- VA + EOM + RAPD + pupil + IOP - serial exams
- Blood cultures, CBC, CRP

**Distinguishes from preseptal cellulitis (eyelid only):**
- Proptosis (Hertel measurement if available)
- Painful or restricted EOM
- Pain with eye movement
- Decreased VA / color desat
- RAPD (compressive optic neuropathy)
- Chemosis
- Fever / leukocytosis often (but can be absent)

**Pitfalls:**
- Underdosed empiric antibiotics for orbital cellulitis
- Missing cavernous sinus thrombosis - look for bilateral findings, CN III/IV/V1/V2/VI involvement
- Not getting CT contrast (non-con CT misses abscess)`,recommendation:"Vanc + ceftriaxone IV NOW. CT orbits w/ contrast. Ophtho + ENT. Watch for CST.",citation:[23,24,35],safetyLevel:"critical",confidence:"definitive"},{id:"on-hub-nutritional",type:"result",module:2,title:"Nutritional or Hereditary Optic Neuropathy",body:`No deep-dive consult yet (low ED urgency - workup-heavy, outpatient pathway).

**Next 5 minutes / ED workup:**
- B12, folate, RBC folate, thiamine (B1), copper, ceruloplasmin (Wilson)
- HIV, RPR + treponemal
- TSH
- Heavy metal screen if exposure history (lead, mercury, arsenic)
- ANA, ENA if autoimmune features
- If Leber suspected (young male, sequential bilateral, family history): mtDNA testing for 11778, 14484, 3460 (G->A)
- Pregnancy test if female of reproductive age (B12 deficiency Rx differs)
- Outpatient neuro-ophthalmology referral - urgent 1-2 weeks

**Clinical clues:**
- Subacute painless central or cecocentral scotoma
- Bilateral (often simultaneous or sequential within weeks)
- ETOH abuse, vegan diet, bariatric surgery history, malabsorption, vitamin A excess (paradoxically)
- Family history of Leber's (LHON) - maternal inheritance pattern
- Slow progressive course (weeks to months)

**Empiric repletion** while workup pends (low risk, high yield):
- Thiamine 100 mg IM or IV daily x 3 days then PO
- B12 1000 mcg IM weekly x 4 then monthly
- Folate 1 mg PO daily
- Address alcohol use disorder, refer for nutrition

**Pitfall:** Leber's is often misdiagnosed as MS-ON early - if recovery doesn't happen at 6 weeks and family history is suggestive, get genetic testing.`,recommendation:"B12/folate/thiamine/copper/RPR/HIV/TSH. Empiric repletion. Leber genetics if pattern fits. Neuro-ophtho 1-2 weeks.",citation:[25,26,36],safetyLevel:"warning",confidence:"recommended"},{id:"on-hub-drug",type:"result",module:2,title:"Drug-Induced Optic Neuropathy",body:`No deep-dive consult yet (outpatient pathway in most cases).

**Common culprits and clinical patterns:**
- **Ethambutol** - related to dose and duration (label doses: 15 mg/kg/day initial, 25 mg/kg/day retreatment); generally reversible if stopped promptly, but irreversible blindness has been reported; bilateral central scotoma, decreased red-green color
- **Amiodarone** - bilateral, slowly progressive, optic disc swelling; usually reversible if caught early
- **Isoniazid (INH)** - similar to ethambutol but rarer
- **Sildenafil / tadalafil (PDE-5)** - rare NAION presentation; bilateral or sequential, vascular risk factors common
- **Linezolid** - prolonged use >28 days, peripheral neuropathy often co-presents
- **Hydroxychloroquine** - retinopathy more common than optic neuropathy; high-dose / long-duration
- **Methotrexate**, **vincristine**, **cisplatin**, **tamoxifen** - chemo-related
- **Topiramate** - acute angle-closure glaucoma (NOT a true optic neuropathy but mimics)
- **Tacrolimus / cyclosporine** - PRES pattern

**Next steps:**
- Stop the offender (call the prescriber - do NOT unilaterally stop critical drugs like amiodarone in a heart failure patient; coordinate)
- Document baseline VA, color, fields, RAPD
- Neuro-ophthalmology urgent referral (1-2 weeks)
- Investigate alternative agents in coordination with the specialty managing the underlying disease
- Patient education on reversibility (ethambutol often is NOT reversible past 6 months of high-dose exposure)

**Pitfalls:**
- Assuming reversibility (especially ethambutol)
- Unilaterally stopping a critical drug without specialist coordination
- Missing the drug history - always ask about new prescriptions, supplements, and OTC use`,recommendation:"ID the drug. Coordinate with prescriber - do NOT unilaterally stop. Neuro-ophtho 1-2 weeks. Reversibility varies.",citation:[27,28],safetyLevel:"warning",confidence:"recommended"},{id:"on-hub-rescue",type:"info",module:3,title:"Rescue / Initial Bundle + Reassess",body:`**Default bundle when no single cause declares itself:**

**Bedside:**
- VA both eyes (CF / HM / LP / NLP is fine)
- Confirm RAPD
- Ishihara 1-2 plates (color desat documentation)
- Disc photo via fundus camera if available; dilated exam by ophtho otherwise
- IOP both eyes - rule out AACG mimicker (AACG hurts, IOP >40, mid-dilated fixed pupil; route to [AACG](#/tree/aacg))
- Formal Humphrey field if available, otherwise confrontation
- POCUS optic nerve sheath if elevated ICP suspected (adult >5 mm, peds >4.5 mm at 3 mm posterior to globe)

**Labs:**
- ESR, CRP, CBC, BMP, glucose
- B12, folate, RPR, HIV (demographic-driven)
- Pregnancy if applicable

**Imaging:**
- See Module 4 - MRI brain + orbits with fat-sat + gad is the default for most "unsure" presentations

**Universal:**
- Ophthalmology consult ALWAYS for new optic neuropathy
- If ANY suspicion of GCA (age >50, scalp / jaw / PMR / new HA, ESR or CRP up): **empiric methylpred 1 g IV NOW** - do not wait for biopsy or labs

**Reassess at 60 min:**
- VA stable or improving -> continue workup, ophtho disposition
- VA dropping or RAPD worsening -> STOP, back to Module 2 (something time-critical was missed), re-image, re-consult
- New neuro finding -> back to Module 2 (PRES / pituitary / methanol / stroke)`,citation:[1,2,3,4,6,29],next:"on-hub-reassess",summary:"Bedside: VA, RAPD, color, disc, IOP, fields, ONS US. Labs: ESR/CRP/CBC + targeted. Always ophtho. Empiric pulse if GCA.",safetyLevel:"critical"},{id:"on-hub-reassess",type:"question",module:3,title:"Reassess at 60 min",body:"Recheck VA, RAPD, neuro exam after the initial bundle.",options:[{label:"VA dropping, RAPD worsening, or new neuro finding",description:"Back to exclusions",next:"on-hub-exclusions",urgency:"critical"},{label:"Stable, unsorted, awaiting imaging / labs",description:"Imaging decision",next:"on-hub-imaging"},{label:"Stable, cause clear, ophtho on board",description:"Disposition",next:"on-hub-dispo"}],citation:[1,4],summary:"Worsening -> exclusions. Stable + unsorted -> imaging. Stable + clear -> disposition."},{id:"on-hub-imaging",type:"info",module:4,title:"Imaging Decision",body:`**MRI brain + orbits WITH gadolinium + fat-saturation orbit sequences** - first-line for:
- Demyelinating ON
- Compressive lesions (tumor, mass, sellar / parasellar)
- Pituitary apoplexy (add dedicated sella cuts)
- CVST suspicion (add MRV)
- PRES

**CT face + orbits thin-cut (1 mm bone algorithm)** - first-line for:
- Trauma -> TON
- Sinusitis with compression
- Orbital cellulitis -> [Orbital Cellulitis](#/tree/orbital-cellulitis)

**MRV** - mandatory in:
- IIH workup (CVST mimics IIH and kills) -> [IIH](#/tree/iih)
- Pituitary apoplexy with concern for sinus thrombosis

**CTA neck + head** - mandatory when:
- Horner + pain + monocular vision loss -> [Cervical Artery Dissection](#/tree/cervical-artery-dissection)
- CRAO (look for embolic source) -> [CRAO](#/tree/crao)
- Suspected occipital stroke or hemispheric event

**POCUS optic nerve sheath** - bedside ICP screen:
- Adult cutoff >5 mm at 3 mm posterior to globe
- Peds >4.5 mm
- Infant <1 yr >4.0 mm
- Sensitivity ~90%, specificity ~85% for ICP >20 cm H2O
- Adjunct only - not a substitute for fundoscopy or LP

**NO imaging for:**
- Straightforward stable subacute nutritional or drug-induced presentations with confirmed ophtho follow-up within 1 week

**Imaging-not-imaging recall checklist:**
- Age >50 with new vision loss -> image AND treat as GCA until proven otherwise
- Any HA + vision change -> MRI / MRV before discharge
- Trauma -> CT thin-cut, always
- Bilateral disc swelling -> MRI + MRV, always`,citation:[1,4,5,17,19],next:"on-hub-dispo",summary:"MRI brain+orbits w/gad+fat-sat default. CT trauma/sinus. MRV for IIH/CVST. CTA for Horner/CRAO. ONS US bedside.",safetyLevel:"critical"},{id:"on-hub-dispo",type:"question",module:5,title:"Disposition",body:"Disposition is cause-specific. Defer to the deep-dive consult's admit criteria once the phenotype is committed.",options:[{label:"GCA on IV steroids / TON / pit apoplexy / methanol on HD or fomepizole / severe ON / PRES / cortical / cellulitis",description:"Admit per cause",next:"on-hub-dispo-admit",urgency:"critical"},{label:"Equivocal: awaiting biopsy, or first pulse given with outpatient infusion arranged",description:"Observe",next:"on-hub-dispo-observe"},{label:"Stable subacute, ophtho confirmed within 1 week, drug stopped, nutritional repletion started",description:"Discharge with follow-up",next:"on-hub-dispo-discharge"}],citation:[1,6,29],summary:"Admit for life/sight-threat; observe for equivocal; discharge with confirmed 1-week ophtho follow-up."},{id:"on-hub-dispo-admit",type:"result",module:5,title:"Admit",body:`Admit for:
- GCA on IV steroids pending biopsy (~24-72 h depending on pulse + bridge plan)
- TON for serial neuro / VA checks (24-72 h minimum)
- Pituitary apoplexy - ICU or neurosurg floor
- Methanol on HD or fomepizole drip - ICU
- Severe / NMOSD / MOG optic neuritis during pulse and PLEX coordination
- PRES, malignant HTN, occipital stroke - admit per home consult
- Orbital cellulitis on IV antibiotics
- IIH with severe papilledema or VA dropping despite acetazolamide
- Cervical artery dissection per stroke service
- Any unstable patient

**Inpatient orders (universal):**
- Continue cause-specific therapy (steroid pulse, antibiotics, fomepizole, antihypertensive drip)
- Daily ophtho or neuro-ophtho exam
- Glucose / BP / GI prophylaxis during high-dose steroid
- DVT prophylaxis per usual
- Suicide screen if vision loss is permanent / severe
- Specialty consult: ophtho + cause-specific (rheum / neuro / endo / NSG / ID)
- Pending workup tracker: biopsy, AQP4 / MOG, cultures, MRI report finalized, CSF if obtained`,recommendation:"Admit for life- or sight-threat. Continue cause-specific Rx. Specialty consults + daily exams.",citation:[1,6,17,29],safetyLevel:"critical",confidence:"definitive"},{id:"on-hub-dispo-observe",type:"result",module:5,title:"Observation",body:`Observation appropriate for:
- Equivocal GCA awaiting biopsy results with steroids on board, stable VA
- Single-dose IV methylpred given, outpatient infusion arranged, awaiting ride / transport
- IIH / papilledema awaiting LP opening pressure / MRV results
- Partial workup pending; follow-up not yet confirmed by phone

**Observation orders:**
- Continue cause-specific therapy
- Serial VA / neuro exams
- Glucose, BP, GI prophylaxis if on steroid
- Confirm follow-up appointment by phone before discharge (do NOT just hand out a phone number)
- Specialty consult before disposition

**Convert to admit if:** worsening VA, new neuro finding, severe side effect of therapy, social barrier preventing safe discharge, or workup result that upgrades acuity (positive AQP4-IgG, severe sinusitis on CT, etc.).`,recommendation:"Observe for equivocal / pending workup / awaiting outpatient logistics. Confirm follow-up before discharge.",citation:[1,6,29],safetyLevel:"warning",confidence:"recommended"},{id:"on-hub-dispo-discharge",type:"result",module:5,title:"Discharge",body:`**Discharge criteria:**
- Stable subacute / chronic presentation with confirmed neuro-ophthalmology follow-up within 1 week
- Drug-induced with offender stopped (or coordinated stop plan) + outpatient plan
- Stable nutritional cause with B12 / folate / thiamine replacement started + follow-up
- Typical MS-ON discharged after first IV methylpred dose with confirmed outpatient infusion

**Universal discharge checklist:**
- VA documented at discharge (compare to arrival)
- Pain controlled
- Orthostatic vitals normal (high-dose steroid can drop BP and unmask adrenal issues)
- No new neuro findings on recheck
- Written return precautions: any new vision change, contralateral eye involvement, headache, weakness, numbness, slurred speech -> return immediately
- Follow-up arranged AND confirmed by phone (call the office, do not just hand a phone number)
- Suicide screen if any vision loss is permanent (acute vision loss has elevated SI rates)
- Pregnancy plan documented if applicable
- Patient understands the diagnosis hypothesis and the plan

**Return precautions (universal):**
- Worsening or new vision loss in either eye
- Severe headache, fever, neck stiffness
- New weakness, numbness, gait change, bladder / bowel
- Inability to tolerate oral steroid taper
- Severe steroid side effects (mood change, GI bleed signs, glucose crisis)`,recommendation:"Discharge only with confirmed 1-week ophtho follow-up, return precautions understood, suicide screen documented.",citation:[1,6,29],safetyLevel:"warning",confidence:"recommended"}],t=e.length,n=["Sick Check","Time-Critical Exclusions","Rescue / Reassess","Imaging","Disposition"],o=[{num:1,text:"AAO Basic and Clinical Science Course (BCSC), Section 5: Neuro-Ophthalmology. American Academy of Ophthalmology. TERTIARY SOURCE - educational textbook, not peer-reviewed primary literature; cited for general approach/background only. https://store.aao.org/basic-and-clinical-science-course-section-05-neuro-ophthalmology.html"},{num:2,text:"Sadun AA, Wang MY. Optic neuropathies. UpToDate (Wolters Kluwer). TERTIARY SOURCE - subscription point-of-care summary, not peer-reviewed primary literature; exact topic title/authorship not independently verifiable outside the publisher paywall. https://www.uptodate.com/contents/optic-neuropathies"},{num:3,text:"Liu GT, Volpe NJ, Galetta SL. Liu, Volpe, and Galetta's Neuro-Ophthalmology: Diagnosis and Management. 3rd ed. Elsevier; 2019. ISBN 978-0-323-34044-1. TERTIARY SOURCE - textbook."},{num:4,text:"Biousse V, Newman NJ. Diagnosis and clinical features of common optic neuropathies. Lancet Neurol. 2016;15(13):1355-1367. PMID 27839652."},{num:5,text:"Hayreh SS. Giant cell arteritis: Its ophthalmic manifestations. Indian J Ophthalmol. 2021;69(2):227-235. PMID 33463564."},{num:6,text:"Maz M, Chung SA, Abril A, et al. 2021 American College of Rheumatology / Vasculitis Foundation Guideline for the Management of Giant Cell Arteritis and Takayasu Arteritis. Arthritis Rheumatol. 2021;73(8):1349-1365. PMID 34235884."},{num:7,text:"Yu-Wai-Man P, Griffiths PG. Steroids for traumatic optic neuropathy. Cochrane Database Syst Rev. 2013;2013(6):CD006032. PMID 23771729."},{num:8,text:"He M, Yang Z, Shi Z, Chen Y, Zhao X. Clinical features, management, and prognosis factors of traumatic optic neuropathy. Surv Ophthalmol. 2026;71(1):168-178. PMID 40749877."},{num:9,text:"Briet C, Salenave S, Bonneville JF, Laws ER, Chanson P. Pituitary apoplexy. Endocr Rev. 2015;36(6):622-645. PMID 26414232."},{num:10,text:"Rajasekaran S, Vanderpump M, Baldeweg S, et al. UK guidelines for the management of pituitary apoplexy. Clin Endocrinol (Oxf). 2011;74(1):9-20. PMID 21044119."},{num:11,text:"Brent J, McMartin K, Phillips S, Aaron C, Kulig K. Fomepizole for the treatment of methanol poisoning. N Engl J Med. 2001;344(6):424-429. PMID 11172179."},{num:12,text:"Kraut JA, Mullins ME. Toxic alcohols. N Engl J Med. 2018;378(3):270-280. PMID 29342392."},{num:13,text:"Beck RW, Cleary PA, Anderson MM Jr, et al. A randomized, controlled trial of corticosteroids in the treatment of acute optic neuritis (Optic Neuritis Treatment Trial). N Engl J Med. 1992;326(9):581-588. PMID 1734247."},{num:14,text:"Toosy AT, Mason DF, Miller DH. Optic neuritis. Lancet Neurol. 2014;13(1):83-99. PMID 24331795."},{num:15,text:"Fugate JE, Rabinstein AA. Posterior reversible encephalopathy syndrome: clinical and radiological manifestations, pathophysiology, and outstanding questions. Lancet Neurol. 2015;14(9):914-925. PMID 26184985."},{num:16,text:"Prabhakaran S, Gonzalez NR, Zachrison KS, et al. 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke: A Guideline From the American Heart Association/American Stroke Association. Stroke. 2026;57(8):e316-e436. PMID 41582814. doi:10.1161/STR.0000000000000513"},{num:17,text:"Wall M, McDermott MP, Kieburtz KD, et al. Effect of acetazolamide on visual function in patients with idiopathic intracranial hypertension and mild visual loss: the Idiopathic Intracranial Hypertension Treatment Trial (IIHTT). JAMA. 2014;311(16):1641-1651. PMID 24756514."},{num:18,text:"Mollan SP, Davies B, Silver NC, et al. Idiopathic intracranial hypertension: consensus guidelines on management. J Neurol Neurosurg Psychiatry. 2018;89(10):1088-1100. PMID 29903905."},{num:19,text:"Mac Grory B, Schrag M, Biousse V, et al. Management of Central Retinal Artery Occlusion: A Scientific Statement From the American Heart Association. Stroke. 2021;52(6):e282-e294. PMID 33677974."},{num:20,text:"Biousse V, Nahab F, Newman NJ. Management of acute retinal ischemia: follow the guidelines! Ophthalmology. 2018;125(10):1597-1607. PMID 29716787."},{num:21,text:"Schievink WI. Spontaneous dissection of the carotid and vertebral arteries. N Engl J Med. 2001;344(12):898-906. PMID 11259724."},{num:22,text:"Engelter ST, Traenka C, Lyrer P. Dissection of cervical and cerebral arteries. Curr Neurol Neurosci Rep. 2017;17(8):59. PMID 28667505."},{num:23,text:"Tsirouki T, Dastiridou AI, Ibanez-Flores N, et al. Orbital cellulitis. Surv Ophthalmol. 2018;63(4):534-553. PMID 29248536."},{num:24,text:"Chow AW, Benninger MS, Brook I, et al. IDSA clinical practice guideline for acute bacterial rhinosinusitis in children and adults. Clin Infect Dis. 2012;54(8):e72-e112. PMID 22438350."},{num:25,text:"Yu-Wai-Man P, Chinnery PF. Leber Hereditary Optic Neuropathy. In: GeneReviews. University of Washington, Seattle; 1993-2026 (2021 update). PMID 20301353. NCBI Bookshelf NBK1174."},{num:26,text:"Newman NJ, Biousse V. Hereditary optic neuropathies. Eye (Lond). 2004;18(11):1144-1160. PMID 15534600."},{num:27,text:"Lloyd MJ, Fraunfelder FW. Drug-induced optic neuropathies. Drugs Today (Barc). 2007;43(11):827-836. PMID 18174968."},{num:28,text:"Grzybowski A, Zülsdorff M, Wilhelm H, Tonagel F. Toxic optic neuropathies: an updated review. Acta Ophthalmol. 2015;93(5):402-410. PMID 25159832."},{num:29,text:"Mackie SL, Dejaco C, Appenzeller S, et al. British Society for Rheumatology guideline on diagnosis and treatment of giant cell arteritis. Rheumatology (Oxford). 2020;59(3):e1-e23. PMID 31970405."},{num:30,text:"Hellmich B, Agueda A, Monti S, et al. 2018 Update of the EULAR recommendations for the management of large vessel vasculitis. Ann Rheum Dis. 2020;79(1):19-30. PMID 31270110."},{num:31,text:"Levin LA, Beck RW, Joseph MP, Seiff S, Kraker R. The treatment of traumatic optic neuropathy: the International Optic Nerve Trauma Study (IONTS). Ophthalmology. 1999;106(7):1268-1277. PMID 10406604."},{num:32,text:"Roberts I, Yates D, Sandercock P, et al. Effect of intravenous corticosteroids on death within 14 days in 10008 adults with clinically significant head injury (MRC CRASH trial): randomised placebo-controlled trial. Lancet. 2004;364(9442):1321-1328. PMID 15474134."},{num:33,text:"Barceloux DG, Bond GR, Krenzelok EP, Cooper H, Vale JA. American Academy of Clinical Toxicology practice guidelines on the treatment of methanol poisoning. J Toxicol Clin Toxicol. 2002;40(4):415-446. PMID 12216995."},{num:34,text:"Petzold A, Fraser CL, Abegg M, et al. Diagnosis and classification of optic neuritis. Lancet Neurol. 2022;21(12):1120-1134. PMID 36179757."},{num:35,text:"Wong SJ, Levi J. Management of pediatric orbital cellulitis: A systematic review. Int J Pediatr Otorhinolaryngol. 2018;110:123-129. PMID 29859573."},{num:36,text:"Newman NJ, Yu-Wai-Man P, Biousse V, Carelli V. Understanding the molecular basis and pathogenesis of hereditary optic neuropathies: towards improved diagnosis and management. Lancet Neurol. 2023;22(2):172-188. PMID 36155660."}];export{t as OPTIC_NEUROPATHY_HUB_NODE_COUNT,e as OPTIC_NEUROPATHY_HUB_NODES,n as OPTIC_NEUROPATHY_HUB_MODULE_LABELS,i as OPTIC_NEUROPATHY_HUB_CRITICAL_ACTIONS,o as OPTIC_NEUROPATHY_HUB_CITATIONS};
