import"./shared-qab3xfew.js";var i=[{text:"If shock, acute heart failure, new heart block, embolic stroke/ICH, or prosthetic valve/device concern: activate ID + cardiology + CT surgery early",nodeId:"ie-unstable"},{text:"Obtain blood cultures before antibiotics if this will not delay resuscitation; in shock, do not delay antibiotics for perfect culture timing",nodeId:"ie-blood-cultures"},{text:"Negative TTE does not exclude IE when suspicion remains high; obtain TEE and repeat imaging when needed",nodeId:"ie-echo-negative"},{text:"POCUS can identify a large vegetation or severe regurgitation, but it cannot rule out IE",nodeId:"ie-ultrasound"},{text:"Do not give thrombolytics for presumed ischemic stroke when IE is suspected; evaluate for mycotic aneurysm or hemorrhage",nodeId:"ie-neuro"},{text:"Persistent S. aureus bacteremia, prosthetic material, intracardiac device, dialysis access, or injection drug use should raise the threshold for TEE and source control",nodeId:"ie-staph"}],e=[{id:"ie-start",type:"info",module:1,title:"Infectious Endocarditis",body:`**Core ED task:** identify the patient who needs cultures, echo, early antibiotics, and early specialty escalation.

Suspect IE in fever, bacteremia, sepsis without source, new murmur, embolic phenomena, back pain, stroke/ICH, renal/splenic infarct, septic pulmonary emboli, or glomerulonephritis plus a risk factor. [1-3]

**High-risk substrates:** prosthetic valve, prior IE, transcatheter valve/valve repair, ventricular assist device, congenital cyanotic heart disease, cardiac implantable electronic device, hemodialysis access, injection drug use, indwelling vascular catheter, immunocompromise, or recent invasive procedure. [1,2]

**First moves:**
1. Stabilize ABCs and sepsis physiology.
2. Draw blood cultures before antibiotics if feasible.
3. Start empiric therapy immediately if unstable.
4. Order TTE; obtain TEE when suspicion is high or prosthetic/device disease is possible.
5. Involve ID, cardiology, and CT surgery early for complicated disease.`,citation:[1,2,3],calculatorLinks:[{id:"duke-iscvid",label:"Duke-ISCVID Criteria"}],next:"ie-stability",summary:"Suspect IE in bacteremia/sepsis with valve/device risk, murmur, emboli, stroke/ICH, or septic pulmonary emboli.",safetyLevel:"warning"},{id:"ie-stability",type:"question",module:1,title:"Immediate Stability",body:`Does the patient have a complicated or unstable presentation?

**Complicated features:** shock, persistent hypotension, respiratory failure, acute pulmonary edema, severe valve regurgitation, new heart block/PR prolongation, focal neurologic deficit, ICH/SAH, septic emboli, prosthetic valve/device, immunocompromise, hemodialysis, or persistent positive blood cultures.`,options:[{label:"Unstable or complicated",description:"Shock, acute heart failure, conduction change, neurologic event, prosthetic/device, or persistent bacteremia",next:"ie-unstable",urgency:"critical"},{label:"Stable suspected IE",description:"Concern for IE but no immediate organ failure or complicated feature",next:"ie-risk-screen"},{label:"Known positive cultures",description:"S. aureus, enterococcus, viridans strep, HACEK, Candida, or persistent bacteremia",next:"ie-culture-result",urgency:"urgent"}],summary:"Unstable/complicated IE needs simultaneous resuscitation, cultures, empiric therapy, echo, and early specialty activation."},{id:"ie-unstable",type:"info",module:1,title:"Unstable / Complicated IE",body:`**Do these in parallel:**
- Sepsis resuscitation and ICU-level monitoring
- 2-3 blood culture sets immediately if this does not delay antibiotics
- Start empiric therapy: [Vancomycin](#/drug/vancomycin/infective endocarditis empiric) + [Cefepime](#/drug/cefepime/infective endocarditis empiric gram-negative coverage) for unstable native-valve or healthcare-associated disease while cultures are pending; modify for local antibiogram, renal function, allergy, and ID input
- STAT ECG: new AV block/PR prolongation suggests periannular abscess until proven otherwise
- TTE now; TEE if prosthetic/device disease, poor TTE, aortic valve concern, abscess concern, or high suspicion
- Call ID + cardiology; call CT surgery early for acute heart failure, abscess, persistent bacteremia, prosthetic valve disease, or large embolic vegetation [1,3]

**Do not wait for Duke criteria to become definite** when the patient is unstable or has a surgical complication.`,citation:[1,3],next:"ie-blood-cultures",summary:"Unstable IE: cultures if no delay, empiric vancomycin + cefepime, STAT echo/ECG, ID/cardiology/CT surgery.",safetyLevel:"critical"},{id:"ie-risk-screen",type:"info",module:1,title:"Recognition Pattern",body:`**Clinical patterns that should trigger the IE pathway:**
- Persistent fever, chills, night sweats, weight loss, malaise
- New or changing murmur, heart failure, pulmonary edema
- Stroke, TIA, ICH/SAH, confusion, seizure, headache with bacteremia
- Back pain/discitis/vertebral osteomyelitis, septic arthritis, splenic/renal infarct
- Septic pulmonary emboli: pleuritic pain, hypoxia, cavitary nodules, hemoptysis, injection drug use, right-sided valve disease
- Peripheral signs: petechiae, splinter hemorrhages, Janeway lesions, Osler nodes, Roth spots
- Glomerulonephritis: hematuria/proteinuria, AKI, low complement pattern

**Key rule:** S. aureus bacteremia is never a benign contaminant. Treat as true bacteremia until proven otherwise and evaluate for source, metastatic infection, and IE.`,citation:[1,3,5],next:"ie-blood-cultures",summary:"Look for bacteremia plus valve/device risk, embolic disease, septic pulmonary emboli, back pain, renal/splenic infarct, or GN."},{id:"ie-blood-cultures",type:"info",module:2,title:"Blood Culture Strategy",body:`**Before antibiotics if feasible:** obtain at least 2 sets, preferably 3 sets when IE is suspected, from separate peripheral venipunctures if possible. Do not wait for fever spikes. [1,2]

**If unstable:** draw cultures immediately, but do not delay antibiotics for ideal timing.

**Volume matters:** underfilled bottles reduce yield. Use adult bottle volumes per local lab standard.

**After antibiotics start:** repeat blood cultures every 24-48 hours until clearance, especially for S. aureus, enterococcus, Candida, prosthetic/device infection, or persistent fever. [1,3]

**Line cultures:** if a catheter source is possible, draw peripheral cultures plus line cultures per local CLABSI protocol, but do not rely on line-only cultures for IE diagnosis.`,citation:[1,2,3],next:"ie-duke",summary:"IE cultures: 2-3 sets before antibiotics if feasible; repeat q24-48h until clearance."},{id:"ie-duke",type:"info",module:2,title:"Duke-ISCVID Criteria",body:`Use the 2023 Duke-ISCVID criteria to classify suspected IE as definite, possible, or rejected/insufficient evidence. [2]

**Definite clinical IE:**
- 2 major criteria, OR
- 1 major + 3 minor criteria, OR
- 5 minor criteria

**Possible IE:**
- 1 major + 1 minor, OR
- 3 minor criteria

**Major buckets:** typical microbiology and imaging/surgical evidence. 2023 criteria incorporate newer microbiology, prosthetic material, CIED risk, CT/PET imaging in selected settings, and remove older rigid blood-culture timing requirements.

**Clinical caveat:** criteria support diagnosis and research classification. They do not replace resuscitation, source control, or specialist consultation when the patient is unstable.`,citation:[2],calculatorLinks:[{id:"duke-iscvid",label:"Duke-ISCVID Criteria"}],next:"ie-echo-question",summary:"Duke-ISCVID classifies probability; do not let criteria delay cultures, antibiotics, echo, or surgical escalation."},{id:"ie-echo-question",type:"question",module:2,title:"Echo / Imaging Status",body:"What is the current echo/imaging situation?",options:[{label:"Positive echo or direct evidence",description:"Vegetation, abscess, pseudoaneurysm, dehiscence, new severe regurgitation, or operative evidence",next:"ie-echo-positive",urgency:"urgent"},{label:"Negative or limited TTE, high suspicion",description:"High-risk substrate, S. aureus bacteremia, prosthetic/device, poor windows, abscess concern, embolic disease",next:"ie-echo-negative",urgency:"urgent"},{label:"No echo yet / bedside ultrasound question",description:"Need imaging plan and ultrasound recognition pearls",next:"ie-ultrasound"}],summary:"TTE is a start; TEE is required for high suspicion, prosthetic/device concern, or suspected complications."},{id:"ie-echo-positive",type:"info",module:2,title:"Echo Positive",body:`**Document what matters for management:**
- Valve involved; native vs prosthetic; left vs right sided
- Vegetation size and mobility
- New or severe regurgitation; ventricular function; pulmonary pressures
- Abscess, pseudoaneurysm, fistula, perforation, prosthetic dehiscence
- CIED lead vegetation or pocket infection
- Embolic complications and metastatic infection

**Escalate early** for acute heart failure, aortic/root abscess, new AV block, prosthetic valve disease, persistent bacteremia, fungal infection, Candida, large vegetation with embolization, or recurrent emboli despite therapy. [1,3]

**Disposition:** admission. Complicated disease generally needs a center with endocarditis-team capability and cardiac surgery availability.`,citation:[1,3],next:"ie-valve-hardware",summary:"Positive echo: characterize valve, vegetation, regurgitation, abscess, device involvement, emboli, and surgical triggers."},{id:"ie-echo-negative",type:"info",module:2,title:"Negative TTE, High Suspicion",body:`A negative TTE does **not** exclude IE when suspicion remains high. [1,3]

**Obtain TEE when:**
- Prosthetic valve, transcatheter valve, valve repair, VAD, or CIED
- S. aureus bacteremia or persistent bacteremia
- Poor TTE windows or equivocal TTE
- Aortic valve/root concern, new AV block/PR prolongation, abscess/pseudoaneurysm concern
- Embolic disease, stroke/ICH, splenic/renal infarct, vertebral osteomyelitis, or septic pulmonary emboli

**If initial imaging is negative but suspicion persists:** repeat echo in several days and reassess for CT, PET/CT, or cardiac CT in prosthetic/device disease with cardiology/ID guidance. [1]

Do not discharge high-suspicion IE solely because TTE is negative.`,citation:[1,3],next:"ie-valve-hardware",summary:"Negative TTE does not rule out high-risk IE; TEE and repeat imaging are often required.",safetyLevel:"warning"},{id:"ie-ultrasound",type:"info",module:2,title:"U/S Identification",body:`**POCUS/TTE recognition goal:** identify large, mobile valve-attached masses, new severe regurgitation, gross valve destruction, right-sided vegetations, RV strain from septic pulmonary emboli, pericardial effusion, or heart-failure physiology.

**Useful views:** PLAX and PSAX for aortic/mitral valve, apical 4/5 chamber for mitral/tricuspid/aortic outflow, subxiphoid when needed, and color Doppler for regurgitation.

**Findings that support IE:**
- Oscillating intracardiac mass attached to valve, prosthetic material, or CIED lead
- Abscess/pseudoaneurysm suggested by periannular thickening, cavity, dehiscence, or new conduction abnormality
- New moderate/severe regurgitation or valve perforation
- Right-sided vegetation plus septic pulmonary emboli pattern

**Limitations:** POCUS cannot rule out IE. Small vegetations, prosthetic valves, aortic root abscess, and device infection often require TEE and/or advanced imaging. Do not let bedside ultrasound delay cultures, antibiotics for unstable patients, or formal echo. [1,4]`,citation:[1,4],next:"ie-valve-hardware",summary:"POCUS can identify large vegetations or severe valve dysfunction, but it cannot rule out IE.",safetyLevel:"warning"},{id:"ie-valve-hardware",type:"question",module:3,title:"Valve / Hardware Context",body:"Which anatomic/device context best fits?",options:[{label:"Native left-sided valve",description:"Mitral/aortic native valve without prosthetic material",next:"ie-native-therapy"},{label:"Prosthetic valve / CIED / VAD",description:"Valve replacement/repair, transcatheter valve, pacer/ICD lead, VAD, or graft material",next:"ie-prosthetic-device",urgency:"urgent"},{label:"Right-sided / IVDU / dialysis access",description:"Tricuspid/pulmonic disease, injection drug use, hemodialysis, central venous catheter",next:"ie-right-sided"}],summary:"Native left-sided, prosthetic/device, and right-sided IE have different imaging, source-control, and surgery thresholds."},{id:"ie-native-therapy",type:"info",module:3,title:"Native-Valve Empiric Therapy",body:`**Stable patient:** obtain cultures first and discuss timing of empiric antibiotics with ID if IE is strongly suspected but the patient is not septic. Culture yield matters.

**Unstable/septic or high-risk healthcare-associated disease:** empiric [Vancomycin](#/drug/vancomycin/infective endocarditis empiric) + [Cefepime](#/drug/cefepime/infective endocarditis empiric gram-negative coverage) is a common ED bridge while cultures are pending. Tailor to allergy, renal function, local antibiogram, and ID input. [1,3]

**Once organism identified:** narrow promptly. Avoid prolonged broad-spectrum therapy without microbiologic or imaging direction.

**Do not add anticoagulation solely for IE.** Anticoagulation decisions depend on separate indications and neurologic/bleeding risk.`,citation:[1,3],next:"ie-culture-result",summary:"Stable IE: cultures first. Unstable IE: empiric vancomycin + cefepime while cultures pending, then narrow."},{id:"ie-prosthetic-device",type:"info",module:3,title:"Prosthetic Valve / CIED / VAD",body:`**Treat as complicated IE until proven otherwise.**

**Actions:**
- ID + cardiology early; CT surgery or electrophysiology/device team depending on substrate
- TEE is usually required; consider cardiac CT/PET/CT/WBC SPECT when echo is nondiagnostic and prosthetic/device infection remains likely [1]
- Obtain cultures before antibiotics if feasible; repeat until clearance
- Empiric therapy usually requires MRSA, coagulase-negative staphylococci, enterococci, and gram-negative coverage pending cultures and local guidance
- CIED endocarditis generally requires complete device/lead extraction for cure; suppressive antibiotics alone are usually failure-prone [1,3]

**Rifampin caution:** for staphylococcal prosthetic-valve infection, rifampin is an adjunct after bacteremia is controlled and organism/susceptibilities are known; avoid empiric monotherapy or early indiscriminate use.`,citation:[1,3],next:"ie-culture-result",summary:"Prosthetic/device IE requires TEE/advanced imaging, early specialty teams, repeated cultures, and source-control planning.",safetyLevel:"warning"},{id:"ie-right-sided",type:"info",module:3,title:"Right-Sided / IVDU / Dialysis",body:`**Common pattern:** tricuspid IE, S. aureus, injection drug use, hemodialysis catheter/access, septic pulmonary emboli.

**Look for:** pleuritic chest pain, hypoxia, hemoptysis, cavitary pulmonary nodules, persistent fever, vertebral osteomyelitis, septic arthritis, epidural abscess, or catheter infection.

**Imaging:** TTE often sees tricuspid vegetations, but TEE may still be needed for pulmonary valve, device/catheter involvement, poor windows, persistent bacteremia, or uncertain diagnosis. [1]

**Therapy/source control:** vancomycin-centered empiric therapy when MRSA risk is high; remove infected catheters when feasible; evaluate dialysis access or injection-related source.

**Surgical/percutaneous consultation:** persistent bacteremia despite appropriate therapy, large vegetations with recurrent septic pulmonary emboli, severe TR/right heart failure, fungal infection, or failure of medical therapy.`,citation:[1,3,5],next:"ie-culture-result",summary:"Right-sided IE: think S. aureus, septic pulmonary emboli, catheter/source control, and TEE when TTE is insufficient."},{id:"ie-culture-result",type:"question",module:4,title:"Culture / Organism Pathway",body:"What organism pattern is known or most likely?",options:[{label:"S. aureus / MRSA / MSSA",description:"Any S. aureus bacteremia, especially persistent or metastatic",next:"ie-staph",urgency:"urgent"},{label:"Strep / HACEK",description:"Viridans strep, S. gallolyticus, HACEK, susceptible streptococci",next:"ie-strep-hacek"},{label:"Enterococcus",description:"E. faecalis/faecium or GU/GI source concern",next:"ie-enterococcus"},{label:"Culture-negative / prior antibiotics",description:"Persistent suspicion with negative cultures or atypical exposure",next:"ie-culture-negative"}],summary:"Organism determines definitive regimen, duration, need for source control, and metastatic infection search."},{id:"ie-staph",type:"info",module:4,title:"S. aureus IE / SAB",body:`**Any S. aureus bacteremia requires aggressive evaluation** for source, IE, and metastatic infection. [3,5]

**Key actions:**
- Repeat blood cultures q24-48h until clear
- Echo: TTE plus low threshold for TEE, especially prosthetic/device, hemodialysis, persistent bacteremia, unknown source, emboli, or poor TTE
- Search for metastatic infection: spine/epidural abscess, septic arthritis, osteomyelitis, splenic/renal infarct, septic pulmonary emboli
- Remove infected lines/catheters when feasible

**Definitive therapy examples:**
- MSSA: [Nafcillin](#/drug/nafcillin/MSSA bacteremia) or cefazolin when appropriate
- MRSA: [Vancomycin](#/drug/vancomycin/infective endocarditis empiric) AUC-guided or [Daptomycin](#/drug/daptomycin/MRSA bacteremia) when appropriate

**Avoid:** rifampin or gentamicin reflexively in native-valve S. aureus IE; use only for specific prosthetic/device scenarios under ID guidance.`,citation:[1,3,5],next:"ie-complications",summary:"S. aureus bacteremia needs repeat cultures, echo/TEE threshold, source control, and metastatic infection search.",safetyLevel:"warning"},{id:"ie-strep-hacek",type:"info",module:4,title:"Strep / HACEK Pathway",body:`**Viridans streptococci / S. gallolyticus:** therapy depends on penicillin susceptibility, native vs prosthetic valve, renal function, and duration plan. [1,3]

Common definitive options include [Ceftriaxone](#/drug/ceftriaxone/endocarditis strep HACEK) 2 g IV q24h or penicillin G-based regimens. Gentamicin-short-course synergy is increasingly avoided unless a specialist-directed scenario justifies toxicity risk.

**HACEK:** ceftriaxone 2 g IV q24h is commonly used; fluoroquinolone alternatives require susceptibility and ID guidance.

**S. gallolyticus:** arrange colon evaluation when clinically appropriate due association with colorectal neoplasia.

**Do not finalize duration in the ED** without valve type, organism, susceptibilities, source control, and ID plan.`,citation:[1,3],next:"ie-complications",summary:"Strep/HACEK IE often uses ceftriaxone/penicillin-based therapy; duration depends on valve type and susceptibility."},{id:"ie-enterococcus",type:"info",module:4,title:"Enterococcus Pathway",body:`**Think GU/GI source, older patient, healthcare exposure, prosthetic material, or persistent bacteremia.**

**Preferred modern pattern for susceptible E. faecalis:** [Ampicillin](#/drug/ampicillin/enterococcal endocarditis) + [Ceftriaxone](#/drug/ceftriaxone/enterococcal endocarditis synergy) can provide synergy while reducing aminoglycoside nephrotoxicity. [1,3]

**Aminoglycoside caution:** [Gentamicin](#/drug/gentamicin/endocarditis synergy) synergy requires strict renal dosing and levels; avoid reflex use in renal failure, older patients, or when dual beta-lactam therapy is appropriate.

**E. faecium / VRE:** requires ID-directed therapy; options may include high-dose daptomycin combination therapy or linezolid depending on susceptibility and syndrome.

Repeat cultures until clear and evaluate for source control.`,citation:[1,3],next:"ie-complications",summary:"Enterococcal IE often uses ampicillin + ceftriaxone for susceptible E. faecalis; avoid reflex gentamicin toxicity."},{id:"ie-culture-negative",type:"info",module:4,title:"Culture-Negative IE",body:`**Common causes:** prior antibiotics, fastidious organisms, intracellular pathogens, fungi, or noninfectious mimics.

**Do not simply broaden indefinitely.** Reassess cultures, antibiotics received, exposure history, valve/device history, and imaging.

**Targeted testing to discuss with ID/microbiology:**
- Coxiella burnetii serology/PCR
- Bartonella serology/PCR
- Brucella testing when exposure risk
- Tropheryma whipplei PCR when compatible
- Fungal cultures/antigen testing in prosthetic/device/immunocompromised contexts
- 16S/18S rRNA sequencing or tissue PCR if operative material obtained [1,2]

**Mimics:** nonbacterial thrombotic endocarditis, Libman-Sacks, atrial myxoma, Lambl excrescences, thrombus, malignancy-associated emboli, vasculitis.`,citation:[1,2],next:"ie-complications",summary:"Culture-negative IE needs exposure-driven testing and ID/microbiology coordination, not indefinite empiric broadening."},{id:"ie-complications",type:"question",module:5,title:"Complication Screen",body:"Which complication is present or most concerning?",options:[{label:"Surgical trigger",description:"Heart failure, abscess, prosthetic dehiscence, persistent bacteremia, large embolic vegetation",next:"ie-surgery",urgency:"critical"},{label:"Neurologic event",description:"Stroke, ICH/SAH, mycotic aneurysm concern, seizure, altered mental status",next:"ie-neuro",urgency:"urgent"},{label:"No immediate complication",description:"Needs admission, cultures, echo plan, and ID-directed antibiotics",next:"ie-dispo"}],summary:"Complications drive CT surgery, neuroimaging, transfer, and ICU decisions."},{id:"ie-surgery",type:"info",module:5,title:"Surgery / Source Control",body:`**Call CT surgery early for:** [1,3]
- Acute heart failure from valve regurgitation or obstruction
- Periannular abscess, pseudoaneurysm, fistula, prosthetic dehiscence, or new AV block
- Persistent bacteremia/fever despite appropriate therapy and source control
- Fungal IE, Candida IE, highly resistant organisms, or uncontrolled infection
- Recurrent emboli or large mobile vegetation, especially after embolic event
- Prosthetic valve IE with complication

**Right-sided disease:** consult for persistent bacteremia, large vegetations with recurrent septic pulmonary emboli, severe TR/right-heart failure, fungal infection, or failure of medical therapy.

**CIED:** complete extraction is usually required for device endocarditis; antibiotics alone are usually inadequate.`,citation:[1,3],next:"ie-dispo",summary:"Surgical triggers: heart failure, abscess/heart block, persistent bacteremia, prosthetic complications, fungal/resistant infection, embolic vegetation.",safetyLevel:"critical"},{id:"ie-neuro",type:"info",module:5,title:"Neurologic Complications",body:`**IE can cause ischemic stroke, ICH/SAH, meningitis/encephalitis-like presentations, seizure, brain abscess, and mycotic aneurysm.**

**ED actions:**
- CT/CTA head/neck for focal deficit, severe headache, ICH/SAH concern, or before anticoagulation/surgery discussions when indicated
- MRI brain when available for embolic burden or occult lesions
- Avoid thrombolytics for presumed ischemic stroke if IE is suspected; hemorrhage and mycotic aneurysm risk are major concerns
- Do not anticoagulate solely for IE; handle existing anticoagulation with neurology/cardiology/ID based on valve/device indication and hemorrhage risk
- Alert CT surgery/neuro teams because neurologic complications affect valve surgery timing [1,3]

**Red flags for mycotic aneurysm:** ICH/SAH, thunderclap/severe headache, persistent bacteremia with neuro symptoms, multifocal embolic infarcts.`,citation:[1,3],next:"ie-dispo",summary:"IE neuro event: image for hemorrhage/mycotic aneurysm; avoid lytics when IE suspected.",safetyLevel:"critical"},{id:"ie-dispo",type:"result",module:5,title:"Disposition",body:`**Most suspected IE patients require admission.**

**ICU / monitored setting:** shock, respiratory failure, acute heart failure, high-grade AV block/new conduction disease, severe valve dysfunction, neurologic complication, persistent bacteremia, prosthetic/device infection, dialysis/IVDU with septic emboli, or need for urgent surgery.

**Transfer to endocarditis-capable center:** complicated IE needing CT surgery, prosthetic valve complication, CIED/VAD infection, abscess, uncontrolled infection, recurrent emboli, or advanced imaging unavailable.

**Handoff must include:** culture times/sites, antibiotics and timing, echo findings/plan, valve/device history, organism/susceptibility if known, embolic/metastatic infection screen, renal dosing needs, anticoagulant/antiplatelet status, and consulted teams.`,recommendation:"Admit suspected IE with ID/cardiology-directed plan; transfer early for surgical/device/prosthetic complications.",confidence:"recommended",citation:[1,3],summary:"Suspected IE usually needs admission; complicated disease needs ICU/transfer/endocarditis-team capability."}],t=["Recognition","Cultures/Duke/Echo","Anatomic Context","Organism Pathway","Complications/Disposition"],n=[{num:1,text:"Delgado V, Ajmone Marsan N, de Waha S, et al. 2023 ESC Guidelines for the management of endocarditis. Eur Heart J. 2023;44(39):3948-4042. doi:10.1093/eurheartj/ehad193."},{num:2,text:"Fowler VG Jr, Durack DT, Selton-Suty C, et al. The 2023 Duke-International Society for Cardiovascular Infectious Diseases Criteria for Infective Endocarditis. Clin Infect Dis. 2023;77(4):518-526. doi:10.1093/cid/ciad271."},{num:3,text:"Baddour LM, Wilson WR, Bayer AS, et al. Infective Endocarditis in Adults: Diagnosis, Antimicrobial Therapy, and Management of Complications. Circulation. 2015;132(15):1435-1486. doi:10.1161/CIR.0000000000000296."},{num:4,text:"Liu YW, Tsai WC, Lin CC, et al. Diagnostic value of harmonic transthoracic echocardiography in native valve infective endocarditis. Cardiovasc Ultrasound. 2007;5:20. doi:10.1186/1476-7120-5-20."},{num:5,text:"Holland TL, Baddour LM, Bayer AS, Hoen B, Miro JM, Fowler VG Jr. Infective endocarditis. Nat Rev Dis Primers. 2016;2:16059. doi:10.1038/nrdp.2016.59."}],a=e.length;export{a as INFECTIOUS_ENDOCARDITIS_NODE_COUNT,e as INFECTIOUS_ENDOCARDITIS_NODES,t as INFECTIOUS_ENDOCARDITIS_MODULE_LABELS,i as INFECTIOUS_ENDOCARDITIS_CRITICAL_ACTIONS,n as INFECTIOUS_ENDOCARDITIS_CITATIONS};
