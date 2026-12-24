import"./shared-ejajptqh.js";var i=[{text:"MRI brain + orbits with fat-sat + gadolinium before steroids when possible",nodeId:"on-mri"},{text:"IV methylprednisolone 1 g daily x 3-5 days; NEVER oral prednisone alone (ONTT)",nodeId:"on-acute-rx"},{text:"Send AQP4-IgG and MOG-IgG cell-based assays before/with steroid start",nodeId:"on-subtype"},{text:"Do not delay steroid more than 24 hours waiting for imaging; send AQP4/MOG before steroid regardless",nodeId:"on-mri"},{text:"Never start MS DMT (interferon-beta, natalizumab) without ruling out NMOSD first - they WORSEN NMOSD",nodeId:"on-nmosd"},{text:"Neuro-ophthalmology follow-up within 1 week of discharge",nodeId:"on-dispo-outpatient"}],e=[{id:"on-confirm",type:"info",module:1,title:"Optic Neuritis - Confirm the Diagnosis",body:`**Classic ON features:**
- Subacute monocular vision loss over hours to days (rarely bilateral simultaneous in adults)
- **Pain with eye movement** (>90% of typical MS-ON) - the single most useful symptom
- **Color desaturation** disproportionate to visual acuity (red looks washed-out, brown, or grey)
- **RAPD** on the affected side (if bilateral and symmetric, RAPD may be absent)
- **Central scotoma** on confrontation or formal fields
- Disc exam: **two-thirds retrobulbar (normal disc), one-third papillitis (swollen disc)** - normal disc does NOT rule out ON

**Atypical features that should raise suspicion for non-MS etiology** (NMOSD, MOG-AD, sarcoid, syphilis, paraneoplastic):
- Bilateral simultaneous loss
- No light perception
- No recovery at 4-6 weeks
- Severe disc swelling with hemorrhages
- Macular star (neuroretinitis - think cat scratch / Bartonella)
- Age <12 or >50
- Steroid-dependent / steroid-non-responsive

If any atypical feature: send the full antibody panel and image the spine.

**Basis for the above:** The symptom frequencies and the two-thirds retrobulbar / one-third papillitis split are drawn from the Optic Neuritis Treatment Trial baseline cohort [1]. The atypical red-flag list follows the Lancet Neurology optic neuritis review [2], AAO BCSC Section 5 [5], and the proposed acute optic neuritis investigation protocol [13]. Each reference is listed in full with PMID/ISBN so the underlying data can be independently reviewed.`,citation:[1,2,5,13],next:"on-subtype",summary:"Pain with eye movement + color desat + RAPD + central scotoma. Normal disc does NOT rule out ON.",safetyLevel:"critical"},{id:"on-subtype",type:"question",module:2,title:"Pick the Best Subtype Fit",body:`Subtype drives Rx (IV methylpred alone vs PLEX vs long-term immunosuppression) and prognosis. Send AQP4-IgG and MOG-IgG cell-based assays in EVERY new optic neuritis.

**Basis for the above:** Subtype definitions follow the 2015 international consensus diagnostic criteria for NMOSD [3] and the 2023 International MOGAD Panel proposed criteria [10], with MOG-IgG serostatus outcome data from [4]. The preference for cell-based assay over ELISA is based on the multicentre comparison of aquaporin-4-IgG assays [22]. General subtype framing follows [2], [5], and [13].`,options:[{label:"Young female, unilateral, painful, partial recovery expected",description:"Typical MS-ON (most common)",next:"on-ms",urgency:"urgent"},{label:"Severe / bilateral / no light perception / longitudinally extensive cord lesion",description:"NMOSD (AQP4-IgG+)",next:"on-nmosd",urgency:"critical"},{label:"Bilateral, optic disc swelling, often post-infectious or pediatric",description:"MOG-AD (MOG-IgG+)",next:"on-mog",urgency:"urgent"},{label:"Macular star, recent cat exposure, fever",description:"Neuroretinitis (Bartonella, Lyme, syphilis)",next:"on-neuroretinitis",urgency:"urgent"},{label:"Parainfectious, paraneoplastic, sarcoid, lupus, atypical",description:"Workup expanded, neuro-ophtho urgent",next:"on-atypical",urgency:"urgent"}],citation:[2,3,4,5,10,13,22],summary:"MS-ON / NMOSD / MOG-AD / neuroretinitis / atypical. AQP4 + MOG on every patient.",safetyLevel:"critical"},{id:"on-ms",type:"result",module:2,title:"MS-Associated Optic Neuritis",body:`**Demographics:** Female:male ~3:1, age 20-50, peak 30s. ON is the presenting feature of MS in ~25% of cases; ~50% of isolated ON will develop MS within 15 years (ONTT 15-year follow-up).

**MRI risk stratification:**
- Brain MRI with >=1 demyelinating lesion: 72% MS at 15 years
- Brain MRI with zero lesions: 25% MS at 15 years

**Acute Rx:** IV methylprednisolone 1 g daily x 3 days (ONTT regimen), optional oral pred 1 mg/kg taper x 11 days then 4-day taper. **NEVER oral prednisone alone** - ONTT showed oral pred monotherapy increased the recurrence rate.

**Recovery:** Most regain near-normal VA within 4-6 weeks regardless of steroid (steroid speeds the recovery, does not change the final endpoint). Persistent deficits in color and contrast are common.

**Disposition:** Outpatient infusion if available, neuro for disease-modifying therapy discussion (interferons, glatiramer, fumarates, S1P modulators, ocrelizumab depending on MRI burden and risk profile).

**Basis for the above:** The 1 g/day x 3 day IV pulse, the optional 11-day oral prednisone with 4-day taper, and the finding that oral prednisone monotherapy raised the recurrence rate all come from the Optic Neuritis Treatment Trial randomized data [1], its Cochrane synthesis [15], and the ONTT outcome commentary [7]. The 15-year multiple sclerosis risk figures (50% overall, 72% with one or more lesions, 25% with none) are from the final ONTT follow-up publication [14]. MS diagnostic and disease-modifying-therapy framing follows the 2017 McDonald criteria revisions [27] and the Continuum optic neuritis review [6]. Reference numbers map to the citation list so each figure can be checked at source.`,recommendation:"IV methylpred 1 g x 3 days. Oral pred only AFTER IV, never alone. Neuro DMT discussion regardless of MRI.",citation:[1,6,7,14,15,27],safetyLevel:"warning",confidence:"definitive"},{id:"on-nmosd",type:"result",module:2,title:"NMOSD (Neuromyelitis Optica Spectrum Disorder)",body:`**Red flags for NMOSD over MS-ON:** severe loss (no light perception or hand motion only), bilateral or rapidly sequential, poor recovery, age >50 or non-white ethnicity, longitudinally extensive transverse myelitis on cord MRI (>=3 vertebral segments), area postrema syndrome (intractable hiccup/vomit).

**Confirmatory test:** **AQP4-IgG by cell-based assay** (NOT ELISA - older ELISAs are insensitive). Send before steroid and before PLEX or other immunosuppression - antibody levels can fall with treatment and give a false negative. Do not delay steroid waiting for the result.

**Acute Rx:**
- IV methylprednisolone 1 g daily x 5 days (longer course than MS-ON)
- **Add PLEX (plasma exchange) for severe attacks or steroid-refractory at 48-72 h** - 5-7 sessions every other day. Early PLEX (within 5 days of onset) significantly improves outcomes.
- IVIG is second-line when PLEX unavailable

**Long-term:** Lifelong immunosuppression once confirmed. Approved agents for AQP4-IgG-positive NMOSD: eculizumab, ravulizumab, satralizumab, inebilizumab. Rituximab is widely used off-label (approved for NMOSD only in Japan). Mycophenolate and azathioprine are older alternatives. Relapses cause cumulative blindness/paralysis - prevention is everything.

**Pitfall:** Interferon-beta, natalizumab, fingolimod, alemtuzumab and dimethyl fumarate (MS drugs) can trigger severe NMOSD attacks - never start MS DMT without ruling out NMOSD first.

**Basis for the above:** Red flags, the longitudinally extensive transverse myelitis threshold, and area postrema syndrome are defined in the 2015 international consensus diagnostic criteria for NMOSD [3]. The cell-based-assay-over-ELISA preference is based on the multicentre aquaporin-4-IgG assay comparison [22]. Plasma exchange benefit derives from the randomized PLEX trial in acute CNS inflammatory demyelination [16], with the time-to-PLEX outcome relationship from the severe-NMOSD-attack analysis [17]. The maintenance agents named are supported by the eculizumab [9], satralizumab [18], and inebilizumab [19] randomized trials. The interferon-beta warning is based on [20] and the natalizumab warning on [21]. Overall disease course follows [8]. Every claim above maps to a numbered reference with a PMID.`,recommendation:"AQP4-IgG NOW. IV methylpred x 5 days. Add PLEX early for severe / refractory.",citation:[3,8,9,16,17,18,19,20,21,22],safetyLevel:"critical",confidence:"definitive"},{id:"on-mog",type:"result",module:2,title:"MOG-AD (MOG Antibody-Associated Disease)",body:`**Clinical clues:** Often bilateral, prominent **disc swelling** (papillitis pattern), more common in children and young adults, may follow viral illness or vaccination, recovery often better than NMOSD but relapses common.

**Confirmatory test:** **MOG-IgG by cell-based assay** (live cell-based preferred over fixed). Titer matters - low positive titers in adults may be nonspecific.

**Acute Rx:**
- IV methylprednisolone 1 g daily x 3-5 days (adults). Children: 20-30 mg/kg/day IV, maximum 1 g/day, x 3-5 days
- Slow oral prednisone taper over at least 3 months, keeping adults at 12.5 mg/day or more (children 0.16 mg/kg/day or more) for the first 3 months (faster taper -> rebound relapse risk; observational data)
- IVIG or PLEX for severe / steroid-refractory

**Long-term:** Many patients have monophasic disease and need no maintenance. Relapsing course is treated with rituximab, mycophenolate, IVIG, or low-dose maintenance steroid. Discuss with neuro-immunology.

**Pitfall:** Stopping the taper too fast within 6 weeks is the most common cause of MOG-AD relapse in the ED-discharge population.

**Basis for the above:** Diagnostic phenotype, the live-versus-fixed cell-based assay preference, and the low-positive-titre caveat follow the 2023 International MOGAD Panel proposed criteria [10] and the MOG-IgG serostatus outcome study [4]. The slow oral taper, the rebound-relapse-on-fast-withdrawal signal, and the maintenance options (rituximab, mycophenolate, IVIG, low-dose steroid) derive from the relapsing MOG-antibody-associated demyelination cohort [23] and the international MOGAD treatment survey [24]. Note that [10] is a diagnostic-criteria document and is not cited here as treatment evidence.`,recommendation:"MOG-IgG cell-based assay. IV methylpred + SLOW oral prednisone taper over at least 3 months. PLEX for severe / refractory.",citation:[4,10,23,24],safetyLevel:"warning",confidence:"recommended"},{id:"on-neuroretinitis",type:"result",module:2,title:"Neuroretinitis (Macular Star)",body:`**Distinguishing feature:** Disc swelling PLUS a **macular star** (lipid exudate radiating from the fovea, visible 1-2 weeks after symptom onset). Not a true demyelinating ON - separate entity.

**Etiology:**
- **Bartonella henselae** (cat-scratch disease) - most common identifiable cause; ask about cat/kitten exposure, scratches, regional lymphadenopathy
- **Syphilis** - always rule out with RPR + treponemal test
- **Lyme disease** in endemic areas
- **Tuberculosis** in endemic areas / risk factors
- Idiopathic in ~30%

**Workup:** Bartonella IgM/IgG + PCR, RPR, treponemal test, Lyme serology, TB screen, HIV, ESR/CRP, MRI brain + orbits.

**Rx (cause-directed):**
- Bartonella: doxycycline 100 mg PO BID + rifampin 300 mg PO BID x 4-6 weeks (or azithromycin if doxy contraindicated)
- Syphilis: neuroretinitis is ocular syphilis. Treat as neurosyphilis regardless of stage, even if CSF is normal: aqueous crystalline penicillin G 18-24 million units/day IV (3-4 million units q4h or continuous infusion) x 10-14 days. Benzathine penicillin alone is inadequate.
- Idiopathic: usually self-resolving; steroid use is controversial

**Prognosis:** Usually good visual recovery over weeks to months without steroid in idiopathic / Bartonella cases.

**Basis for the above:** The macular star phenotype, the Bartonella henselae association, the idiopathic proportion, and the natural history follow the neuroretinitis serology series [11] and the neuroretinitis literature review [12]. The doxycycline 100 mg twice daily plus rifampin 300 mg twice daily regimen and its 4-6 week duration, including the azithromycin alternative, are taken from the published recommendations for treatment of human Bartonella infections [25]. Syphilis staging and the neurosyphilis dosing referenced are from the CDC sexually transmitted infections treatment guidelines, 2021 [26]. The antibiotic regimen is sourced to an antimicrobial-therapy reference rather than to the general optic neuritis literature.`,recommendation:"Bartonella + RPR + Lyme + TB. Doxy + rifampin if Bartonella confirmed. Penicillin if syphilis.",citation:[11,12,25,26],safetyLevel:"warning",confidence:"recommended"},{id:"on-atypical",type:"result",module:2,title:"Atypical / Expanded Workup",body:`**Atypical features triggering expanded workup:** bilateral simultaneous, no light perception at nadir, no recovery at 4-6 weeks, severe disc swelling with hemorrhages, age extremes, steroid-non-responsive, recurrent.

**Expanded panel:**
- AQP4-IgG, MOG-IgG (cell-based)
- ANA, ENA, anti-dsDNA (lupus / connective tissue)
- ACE, lysozyme, chest CT (sarcoidosis)
- RPR, treponemal, HIV
- Bartonella, Lyme (especially if neuroretinitis features)
- B12, methylmalonic acid, copper, ceruloplasmin (nutritional / metabolic mimics)
- Paraneoplastic panel (CRMP-5/CV2, ANNA-1/Hu, ANNA-2/Ri) - small cell lung CA, lymphoma
- CSF (oligoclonal bands, cells, glucose, protein, cytology if malignancy suspected)
- MRI brain + orbits + cord with gad

**Acute Rx:** IV methylprednisolone 1 g daily x 3-5 days while workup pends; PLEX if severe / non-responsive. Specific maintenance therapy is cause-directed.

**Disposition:** Neuro-immunology consult or expedited neuro-ophthalmology referral.

**Basis for the above:** The atypical-feature list and the expanded serologic, CSF, and imaging panel follow the proposed acute optic neuritis investigation protocol [13] and the Lancet Neurology optic neuritis review [2]. NMOSD components of the panel follow the 2015 international consensus criteria [3]. Plasma exchange for severe or steroid-non-responsive disease is based on the randomized PLEX trial in acute CNS inflammatory demyelination [16]. Cause-directed maintenance is deliberately not specified here because it depends on the diagnosis returned by the panel.`,recommendation:"Cast a wide net early. Steroid while workup pends; specific Rx is cause-directed.",citation:[2,3,13,16],safetyLevel:"critical",confidence:"recommended"},{id:"on-mri",type:"info",module:3,title:"MRI - Confirm + Stratify",body:`**Order:** MRI brain WITH and WITHOUT gadolinium, INCLUDING dedicated orbit sequences with fat-saturation.

**Sequences that matter:**
- **T2/FLAIR brain** - white matter demyelinating burden (MS risk stratification)
- **T1 + gad with fat-sat orbits** - enhancing optic nerve segment confirms active ON; absence of enhancement does NOT rule out ON if clinical features fit
- **STIR orbits** - bright signal in the affected nerve
- **Cord T2 + gad** - longitudinally extensive transverse myelitis (>=3 segments) = NMOSD red flag; short-segment lesions favor MS

**Bilateral disease, central (gray matter) cord lesion, area postrema lesion, or chiasm involvement** -> think NMOSD first.

**Timing:** MRI within 24-48 hours of presentation; do not delay steroid more than 24 hours waiting for imaging if MRI access is tight. Send AQP4/MOG before steroid regardless.

**Pitfall:** Pre-existing demyelinating burden in a "first" ON often means the patient already has CIS or MS - history of prior numbness, weakness, fatigue, optic symptoms in the other eye matters.

**Basis for the above:** Sequence selection (fat-saturated gadolinium orbit imaging, STIR, cord T2 with gadolinium) follows the proposed acute optic neuritis investigation protocol [13] and AAO BCSC Section 5 [5]. White-matter lesion-burden stratification is based on the ONTT randomized cohort [1] and the 2017 McDonald criteria revisions [27]. The longitudinally extensive transverse myelitis threshold of three or more segments, the area postrema lesion, and chiasmal involvement as NMOSD pointers come from the 2015 international consensus diagnostic criteria for NMOSD [3]. Imaging timing and the do-not-delay-steroid workflow are practice advice, not taken from a trial or guideline. These are consensus imaging protocols rather than randomized comparisons, and the source documents are listed so the protocol can be independently reviewed.`,citation:[1,3,5,6,13,27],next:"on-acute-rx",summary:"MRI brain + orbits fat-sat + gad. Cord MRI for NMOSD red flags. Do not delay steroid >24 h for imaging.",safetyLevel:"critical"},{id:"on-acute-rx",type:"info",module:4,title:"Acute Rx - IV Methylprednisolone",body:`**Standard regimen (ONTT - MS-ON):**
- Methylprednisolone 1 g IV daily x 3 days
- Optional oral prednisone 1 mg/kg/day x 11 days then 4-day taper
- Outpatient infusion is acceptable if VA stable and patient reliable

**NMOSD or severe / atypical disease:**
- Methylprednisolone 1 g IV daily x 5 days
- Add PLEX (5-7 sessions every other day) if severe, no improvement at 48-72 h, or NMOSD confirmed
- IVIG (2 g/kg over 2-5 days) if PLEX unavailable or contraindicated

**MOG-AD:**
- Methylprednisolone 1 g IV daily x 3-5 days
- SLOW oral prednisone taper over at least 3 months, adults at 12.5 mg/day or more for the first 3 months (fast taper -> rebound relapse)

**Monitoring during pulse steroid:**
- Glucose (especially diabetics - may need transient insulin coverage)
- BP (transient elevation common; treat per usual targets)
- Mood / sleep (steroid psychosis, insomnia)
- GI prophylaxis (PPI)
- Bone health (calcium + vitamin D start; bisphosphonate if recurrent / chronic use anticipated)

**Absolute contraindication-style pitfalls:**
- NEVER give oral prednisone alone for typical ON (ONTT - increases recurrence)
- Always rule out infectious mimic (syphilis, TB, herpes) before high-dose steroid - send RPR / treponemal + HIV; CXR if TB risk
- Pregnancy is not a contraindication - use methylpred over dexamethasone (less placental transfer)

**Basis for the above:** The 1 g/day x 3 day pulse, the optional 1 mg/kg x 11 day oral prednisone with 4-day taper, and the never-oral-prednisone-alone rule are taken directly from the Optic Neuritis Treatment Trial randomized protocol [1], the Cochrane review of corticosteroids for optic neuritis [15], and the ONTT outcome commentary [7]. The 5-day NMOSD course and PLEX escalation follow the NMOSD course review [8], the randomized PLEX trial [16], and the early-PLEX outcome analysis [17]. The MOG-AD slow taper and rebound-relapse risk follow the relapsing MOG-antibody cohort [23]. Infectious-mimic screening for syphilis follows the CDC sexually transmitted infections treatment guidelines, 2021 [26]. Steroid monitoring, GI and bone prophylaxis, and the pregnancy guidance follow the Continuum optic neuritis review [6]. Each numbered reference carries a PMID or DOI in the citation list.`,citation:[1,6,7,8,15,16,17,23,26],next:"on-dispo",summary:"IV methylpred 1 g x 3-5 d. PLEX for severe NMOSD. NEVER oral pred alone. Rule out syphilis/TB first.",safetyLevel:"critical"},{id:"on-dispo",type:"question",module:5,title:"Disposition",body:`Disposition depends on subtype, severity, social support, and infusion access.

**Basis for the above:** No randomized trial addresses emergency department disposition in optic neuritis. The lanes below are derived from the Continuum optic neuritis review [6] and the proposed acute optic neuritis investigation protocol [13], combined with operational infusion-access and follow-up considerations. Clinicians should treat this node as expert-consensus guidance and review the cited reviews directly.`,options:[{label:"Severe NMOSD, MOG, no PO tolerance, social barriers, or first ON with severe loss",description:"Admit for IV pulse + PLEX coordination",next:"on-dispo-admit",urgency:"critical"},{label:"Typical MS-ON, stable VA, outpatient infusion arranged",description:"Discharge home with infusion appointment",next:"on-dispo-outpatient"},{label:"Equivocal / awaiting subtype results, partial workup",description:"Observation or short admission",next:"on-dispo-observe"}],citation:[6,13],summary:"Admit for severe / NMOSD / MOG-AD or no outpatient infusion access. Discharge for typical MS-ON if logistics confirmed."},{id:"on-dispo-admit",type:"result",module:5,title:"Admit",body:`Admit for:
- NMOSD confirmed or strongly suspected (PLEX coordination, neuro-immunology)
- Severe / no-light-perception ON
- MOG-AD with severe disease or no outpatient taper access
- First ON with severe VA loss requiring inpatient observation during pulse
- Atypical features under expanded workup
- Patients without reliable outpatient infusion or follow-up

**Inpatient orders:**
- IV methylprednisolone 1 g daily (MS-ON x 3 d; NMOSD x 5 d; MOG-AD x 3-5 d)
- PLEX consult if NMOSD or severe / refractory at 48-72 h
- Glucose q6h, BP qshift, GI prophylaxis PPI, bone health (Ca + vitamin D)
- Neuro-ophthalmology daily exams
- Neurology (MS / NMOSD specialty) consult
- Pending sends: AQP4-IgG, MOG-IgG, RPR, HIV, B12, MRI report finalized, CSF if obtained
- DVT prophylaxis per usual

**Discharge target:** Once pulse complete, taper plan established, AQP4/MOG results back (or follow-up plan confirmed), neuro-ophtho follow-up booked.

**Basis for the above:** Admission triggers are driven by NMOSD attack severity and plasma exchange logistics per the 2015 NMOSD international consensus criteria [3], the NMOSD course review [8], the randomized PLEX trial [16], and the early-PLEX outcome analysis [17], which together support treating time-to-PLEX as the operative constraint. The MOG-AD taper-access criterion follows the relapsing MOG-antibody cohort [23]. The steroid dosing durations restated here are the same regimens sourced at the acute treatment node. Social-support and infusion-access criteria are operational admission logic, not trial-derived, and are stated as such so a clinician can weigh them separately from the evidence-based items.`,recommendation:"Admit for severe / NMOSD / MOG / atypical / social barriers. Pulse + PLEX coordination + specialty consult.",citation:[3,8,16,17,23],safetyLevel:"critical",confidence:"definitive"},{id:"on-dispo-outpatient",type:"result",module:5,title:"Discharge - Outpatient Infusion Path",body:`**Discharge criteria:**
- Typical MS-ON features, stable VA, mild-moderate severity
- AQP4 / MOG sent (results pending acceptable if subtype clinically classic)
- Patient understands the plan and red flags
- Outpatient infusion appointment CONFIRMED before discharge (not just referred)
- Neuro-ophthalmology follow-up within 1 week, neurology within 2-4 weeks
- Pregnancy ruled out / discussed if female of reproductive age

**Discharge medications:**
- Optional oral prednisone 1 mg/kg/day x 11 days then 4-day taper (if started during ED pulse)
- PPI for GI prophylaxis during steroid course
- Calcium + vitamin D
- Antiemetic PRN, sleep aid PRN

**Universal discharge checklist:**
- Pain controlled
- Tolerating PO
- VA documented at discharge
- Orthostatic vitals normal
- No new neuro findings on recheck
- Written return precautions (worsening vision, contralateral eye, new neuro symptom, fever, severe HA)
- Follow-up arranged and confirmed (call the office, do not just hand a phone number)
- Suicide screen documented
- Pregnancy plan if applicable

**Return precautions:**
- Worsening or new vision loss in either eye
- New weakness, numbness, gait change, bladder/bowel dysfunction
- Severe headache, fever, neck stiffness
- Steroid side effects: severe mood change, GI bleed signs, glucose crisis (if diabetic)
- Inability to tolerate oral taper

**Basis for the above:** The oral prednisone 1 mg/kg/day x 11 days followed by a 4-day taper is the Optic Neuritis Treatment Trial regimen [1] as synthesized in the Cochrane review of corticosteroids for optic neuritis [15]. The neuro-ophthalmology follow-up interval, the neurology interval, and the return-precaution set follow AAO BCSC Section 5 [5] and the Continuum optic neuritis review [6]. The universal discharge checklist items (PO tolerance, orthostatics, confirmed appointment by phone, suicide screen, pregnancy plan) are institutional safety practice rather than trial-derived, and are flagged as such so a clinician can distinguish them from the sourced pharmacologic guidance.`,recommendation:"Discharge only if outpatient infusion confirmed + neuro-ophtho booked + return precautions understood.",citation:[1,5,6,15],safetyLevel:"warning",confidence:"recommended"},{id:"on-dispo-observe",type:"result",module:5,title:"Observation / Short Admission",body:`**Observation appropriate for:**
- Equivocal subtype awaiting AQP4 / MOG result before disposition lane
- Single IV methylpred dose given in ED, outpatient infusion arranged, awaiting ride/transport
- Partial workup pending, follow-up not yet confirmed
- Patient education / social work involvement needed before safe discharge

**Observation orders:**
- IV methylpred 1 g daily continued
- Serial VA + neuro exams
- GI prophylaxis, glucose monitoring, mood/sleep check
- Neuro-ophthalmology consult prior to discharge
- Confirm follow-up appointment by phone before discharge

**Conversion to admit if:** worsening VA, new neuro deficit, AQP4-IgG returns positive, severe steroid side effect, or social barrier prevents safe discharge.

**Basis for the above:** Continued 1 g daily IV methylprednisolone is the Optic Neuritis Treatment Trial pulse regimen as synthesized in the Cochrane review of corticosteroids for optic neuritis [15]. Serial visual acuity monitoring and pre-discharge neuro-ophthalmology review follow AAO BCSC Section 5 [5]. The observation-versus-admit thresholds and the conversion triggers are operational consensus, not derived from a randomized comparison of observation strategies; no such trial exists in optic neuritis.`,recommendation:"Observe for equivocal subtype, partial workup, or social barriers. Confirm follow-up before discharge.",citation:[5,15],safetyLevel:"warning",confidence:"recommended"}],t=e.length,n=["Confirm Diagnosis","Subtype Triage","MRI","Acute Rx","Disposition"],o=[{num:1,text:"Beck RW, Cleary PA, Anderson MM Jr, et al. A randomized, controlled trial of corticosteroids in the treatment of acute optic neuritis (Optic Neuritis Treatment Trial). N Engl J Med. 1992;326(9):581-588. PMID: 1734247. doi:10.1056/NEJM199202273260901"},{num:2,text:"Toosy AT, Mason DF, Miller DH. Optic neuritis. Lancet Neurol. 2014;13(1):83-99. PMID: 24331795. doi:10.1016/S1474-4422(13)70259-X"},{num:3,text:"Wingerchuk DM, Banwell B, Bennett JL, et al. International consensus diagnostic criteria for neuromyelitis optica spectrum disorders. Neurology. 2015;85(2):177-189. PMID: 26092914. doi:10.1212/WNL.0000000000001729 (current NMOSD criteria; not superseded as of 2026)"},{num:4,text:"Lopez-Chiriboga AS, Majed M, Fryer J, et al. Association of MOG-IgG serostatus with relapse after acute disseminated encephalomyelitis and proposed diagnostic criteria for MOG-IgG-associated disorders. JAMA Neurol. 2018;75(11):1355-1363. PMID: 30014148. doi:10.1001/jamaneurol.2018.1814"},{num:5,text:"Bhatti MT, ed. Basic and Clinical Science Course (BCSC), Section 5: Neuro-Ophthalmology, 2023-2024. San Francisco, CA: American Academy of Ophthalmology; 2023. ISBN 978-1-68104-617-4."},{num:6,text:"Bennett JL. Optic neuritis. Continuum (Minneap Minn). 2019;25(5):1236-1264. PMID: 31584536. doi:10.1212/CON.0000000000000768"},{num:7,text:"Volpe NJ. The optic neuritis treatment trial: a definitive answer and profound impact with unexpected results. Arch Ophthalmol. 2008;126(7):996-999. PMID: 18625952. doi:10.1001/archopht.126.7.996"},{num:8,text:"Weinshenker BG, Wingerchuk DM. Neuromyelitis spectrum disorders. Mayo Clin Proc. 2017;92(4):663-679. PMID: 28385199. doi:10.1016/j.mayocp.2016.12.014"},{num:9,text:"Pittock SJ, Berthele A, Fujihara K, et al. Eculizumab in aquaporin-4-positive neuromyelitis optica spectrum disorder. N Engl J Med. 2019;381(7):614-625. PMID: 31050279. doi:10.1056/NEJMoa1900866"},{num:10,text:"Banwell B, Bennett JL, Marignier R, et al. Diagnosis of myelin oligodendrocyte glycoprotein antibody-associated disease: International MOGAD Panel proposed criteria. Lancet Neurol. 2023;22(3):268-282. PMID: 36706773. doi:10.1016/S1474-4422(22)00431-8 (current MOGAD criteria; diagnostic scope only)"},{num:11,text:"Suhler EB, Lauer AK, Rosenbaum JT. Prevalence of serologic evidence of cat scratch disease in patients with neuroretinitis. Ophthalmology. 2000;107(5):871-876. PMID: 10811077. doi:10.1016/s0161-6420(00)00002-6"},{num:12,text:"Purvin V, Sundaram S, Kawasaki A. Neuroretinitis: review of the literature and new observations. J Neuroophthalmol. 2011;31(1):58-68. PMID: 21317731. doi:10.1097/WNO.0b013e31820cf78a"},{num:13,text:"Petzold A, Wattjes MP, Costello F, et al. The investigation of acute optic neuritis: a review and proposed protocol. Nat Rev Neurol. 2014;10(8):447-458. PMID: 25002105. doi:10.1038/nrneurol.2014.108"},{num:14,text:"Optic Neuritis Study Group. Multiple sclerosis risk after optic neuritis: final optic neuritis treatment trial follow-up (15 years). Arch Neurol. 2008;65(6):727-732. PMID: 18541792. doi:10.1001/archneur.65.6.727"},{num:15,text:"Gal RL, Vedula SS, Beck R. Corticosteroids for treating optic neuritis. Cochrane Database Syst Rev. 2015;2015(8):CD001430. PMID: 26273799. doi:10.1002/14651858.CD001430.pub4"},{num:16,text:"Weinshenker BG, O'Brien PC, Petterson TM, et al. A randomized trial of plasma exchange in acute central nervous system inflammatory demyelinating disease. Ann Neurol. 1999;46(6):878-886. PMID: 10589540. doi:10.1002/1531-8249(199912)46:6<878::aid-ana10>3.0.co;2-q"},{num:17,text:"Bonnan M, Valentino R, Debeugny S, et al. Short delay to initiate plasma exchange is the strongest predictor of outcome in severe attacks of NMO spectrum disorders. J Neurol Neurosurg Psychiatry. 2018;89(4):346-351. PMID: 29030418. doi:10.1136/jnnp-2017-316286"},{num:18,text:"Yamamura T, Kleiter I, Fujihara K, et al. Trial of satralizumab in neuromyelitis optica spectrum disorder. N Engl J Med. 2019;381(22):2114-2124. PMID: 31774956. doi:10.1056/NEJMoa1901747"},{num:19,text:"Cree BAC, Bennett JL, Kim HJ, et al. Inebilizumab for the treatment of neuromyelitis optica spectrum disorder (N-MOmentum): a double-blind, randomised placebo-controlled phase 2/3 trial. Lancet. 2019;394(10206):1352-1363. PMID: 31495497. doi:10.1016/S0140-6736(19)31817-3"},{num:20,text:"Palace J, Leite MI, Nairne A, Vincent A. Interferon beta treatment in neuromyelitis optica: increase in relapses and aquaporin 4 antibody titers. Arch Neurol. 2010;67(8):1016-1017. PMID: 20697055. doi:10.1001/archneurol.2010.188"},{num:21,text:"Kleiter I, Hellwig K, Berthele A, et al. Failure of natalizumab to prevent relapses in neuromyelitis optica. Arch Neurol. 2012;69(2):239-245. PMID: 22332191. doi:10.1001/archneurol.2011.216"},{num:22,text:"Waters PJ, McKeon A, Leite MI, et al. Serologic diagnosis of NMO: a multicenter comparison of aquaporin-4-IgG assays. Neurology. 2012;78(9):665-671. PMID: 22302543. doi:10.1212/WNL.0b013e318248dec1"},{num:23,text:"Ramanathan S, Mohammad S, Tantsis E, et al. Clinical course, therapeutic responses and outcomes in relapsing MOG antibody-associated demyelination. J Neurol Neurosurg Psychiatry. 2018;89(2):127-137. PMID: 29142145. doi:10.1136/jnnp-2017-316880"},{num:24,text:"Whittam DH, Karthikeayan V, Gibbons E, et al. Treatment of MOG antibody associated disorders: results of an international survey. J Neurol. 2020;267(12):3565-3577. PMID: 32623595. doi:10.1007/s00415-020-10026-y"},{num:25,text:"Rolain JM, Brouqui P, Koehler JE, Maguina C, Dolan MJ, Raoult D. Recommendations for treatment of human infections caused by Bartonella species. Antimicrob Agents Chemother. 2004;48(6):1921-1933. PMID: 15155180. doi:10.1128/AAC.48.6.1921-1933.2004"},{num:26,text:"Workowski KA, Bachmann LH, Chan PA, et al. Sexually transmitted infections treatment guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187. PMID: 34292926. doi:10.15585/mmwr.rr7004a1"},{num:27,text:"Thompson AJ, Banwell BL, Barkhof F, et al. Diagnosis of multiple sclerosis: 2017 revisions of the McDonald criteria. Lancet Neurol. 2018;17(2):162-173. PMID: 29275977. doi:10.1016/S1474-4422(17)30470-2"}];export{t as OPTIC_NEURITIS_NODE_COUNT,e as OPTIC_NEURITIS_NODES,n as OPTIC_NEURITIS_MODULE_LABELS,i as OPTIC_NEURITIS_CRITICAL_ACTIONS,o as OPTIC_NEURITIS_CITATIONS};
