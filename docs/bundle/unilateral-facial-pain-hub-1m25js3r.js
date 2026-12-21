import"./shared-j3pt7ce0.js";var b=[{text:"Unilateral facial pain is a chief complaint, not a diagnosis. Document eye, neurovascular, dental/deep infection, GCA, zoster, and primary headache/neuralgia pattern before discharge.",nodeId:"ufp-start"},{text:"Red painful eye, halos, vision loss, proptosis, painful EOM, or V1 zoster near the eye requires urgent ophthalmology thinking.",nodeId:"ufp-eye-orbital"},{text:"Neck pain, Horner syndrome, thunderclap onset, focal neurologic deficit, transient neurologic symptoms, or posterior headache should trigger neurovascular/dissection evaluation.",nodeId:"ufp-neurovascular"},{text:"Fever, toxic appearance, trismus, dysphagia, floor-of-mouth swelling, immunocompromise, or odontogenic swelling should trigger deep-space infection and airway evaluation.",nodeId:"ufp-deep-infection"},{text:"Age >50 with new temporal/scalp/jaw symptoms, visual symptoms, PMR symptoms, or constitutional syndrome should trigger GCA evaluation and empiric steroids when suspicion is meaningful.",nodeId:"ufp-gca"}],a=[{id:"ufp-start",type:"info",module:1,title:"Facial Pain-Unilateral - First Pass",body:`Open first: [Steps](#/info/ufp-steps) | [Differential](#/info/ufp-differential-guide) | [Red Flags](#/info/ufp-red-flags-guide)

**Goal:** decide whether this is dangerous eye/orbit, neurovascular, deep infection, GCA, zoster, cranial neuralgia, TAC/cluster, dental, sinus/ear, TMJ, or migraine/headache phenotype.

**First 60 seconds:**
- Vitals, fever, toxic appearance, immunocompromise.
- Visual acuity, pupils, red eye, cornea/fluorescein, IOP when angle closure is plausible, EOM pain/restriction, proptosis.
- Neuro: face symmetry, speech, limb drift, gait, cranial nerves, Horner pattern.
- Mouth/neck: teeth, gingiva, floor of mouth, trismus, dysphagia, voice, neck swelling.
- Skin/ear: V1 vesicles, tip of nose, ear vesicles, facial weakness, dermatomal allodynia.
- Age >50: temporal pain, scalp tenderness, jaw claudication, PMR, constitutional symptoms, diplopia/vision loss.

Do not call this "sinus" or "TMJ" until the eye, neurovascular, infection, GCA, and zoster lanes are actively considered.`,citation:[1,2,4,7,8],next:"ufp-early-differential",summary:"Facial Pain-Unilateral: dangerous exclusions first, then pattern recognition.",safetyLevel:"critical"},{id:"ufp-early-differential",type:"info",module:1,title:"Early Differential - Say It Before You Narrow",body:`**Dangerous buckets:**
- Eye/orbit: acute angle closure, keratitis/uveitis, orbital cellulitis, cavernous sinus process, HZO.
- Neurovascular: carotid/vertebral dissection, stroke/TIA, SAH/ICH, cavernous sinus thrombosis.
- Inflammatory: giant cell arteritis.
- Infection: odontogenic abscess/cellulitis, deep neck infection, sinusitis with orbital/intracranial complication, mastoiditis.
- Zoster: HZO, Ramsay Hunt, pre-eruptive neuralgia.

**Common but diagnosis-after-exclusion buckets:**
- Trigeminal neuralgia.
- Cluster headache and other trigeminal autonomic cephalalgias.
- Migraine with unilateral facial pain.
- Dental pulpitis/periapical disease.
- Acute bacterial rhinosinusitis.
- TMJ/myofascial pain.
- Otitis externa/media, eustachian tube dysfunction.

A clean ED note should show why the dangerous buckets are not present, not just that the pain seems benign.`,citation:[1,2,3,4,7,8,9],next:"ufp-red-flags",summary:"Name dangerous and common buckets before anchoring on a benign cause.",safetyLevel:"warning"},{id:"ufp-red-flags",type:"question",module:2,title:"Time-Critical Exclusions - Pick the First Hit",body:"Choose the most dangerous active pattern. You can come back for phenotype sorting after urgent threats are addressed.",options:[{label:"Red painful eye, halos, vision loss, proptosis, painful EOM, or V1/HZO eye risk",description:"AACG, keratitis/uveitis, orbital cellulitis, HZO, cavernous sinus process",next:"ufp-eye-orbital",urgency:"critical"},{label:"Focal neuro, AMS, thunderclap, neck pain, Horner, trauma/manipulation, or transient neuro symptoms",description:"Dissection, stroke/TIA, SAH/ICH, cavernous sinus thrombosis",next:"ufp-neurovascular",urgency:"critical"},{label:"Fever/toxic, trismus, dysphagia, floor-of-mouth swelling, odontogenic swelling, or immunocompromise",description:"Deep-space infection, Ludwig angina, orbital/intracranial spread, sepsis",next:"ufp-deep-infection",urgency:"critical"},{label:"Age >50 with new temple/scalp/jaw pain, jaw claudication, PMR, diplopia, or visual symptoms",description:"Giant cell arteritis until actively assessed",next:"ufp-gca",urgency:"urgent"},{label:"Dermatomal burning/allodynia or vesicles on face, nose, eye region, or ear",description:"HZO, Ramsay Hunt, pre-eruptive zoster neuralgia",next:"ufp-zoster",urgency:"urgent"},{label:"No immediate danger signal after focused eye, neuro, mouth/neck, skin, and age screen",description:"Proceed to pattern recognition",next:"ufp-pattern"}],citation:[1,4,5,7,8,9],summary:"Eye, neurovascular, infection, GCA, and zoster red flags come before benign pattern labels.",safetyLevel:"critical"},{id:"ufp-eye-orbital",type:"result",module:2,title:"Eye / Orbit Emergency Lane",body:`Open [AACG](#/tree/aacg), [Orbital Cellulitis](#/tree/orbital-cellulitis), or [Monocular Vision Loss Hub](#/tree/monocular-vision-loss-hub) based on the exam.

**Immediate exam:** visual acuity, pupils, EOM, IOP when angle closure is plausible, fluorescein/slit lamp, lid/orbit exam, proptosis, fever, cranial nerves.

**High-risk patterns:**
- Mid-dilated pupil, corneal haze, halos, nausea/vomiting, very high IOP: AACG.
- Painful/restricted EOM, diplopia, proptosis, fever, eyelid edema: orbital cellulitis or cavernous sinus process.
- V1 rash, tip-of-nose involvement, red eye, photophobia, decreased vision: HZO with eye involvement.

**Disposition:** ophthalmology now for AACG, HZO eye involvement, orbital cellulitis, vision loss, or uncertain ocular emergency. CT orbit/sinuses with contrast when orbital cellulitis or deep extension is possible.`,recommendation:"Treat eye/orbit red flags as time-sensitive specialty problems. Do not discharge without visual acuity and ophthalmology plan when objective eye risk is present.",confidence:"definitive",citation:[5,10,11],safetyLevel:"critical"},{id:"ufp-neurovascular",type:"result",module:2,title:"Neurovascular / Dissection Lane",body:`Open [Cervical Artery Dissection](#/tree/cervical-artery-dissection), [Stroke](#/tree/stroke), [SAH](#/tree/sah), [ICH](#/tree/ich), or [Anisocoria](#/tree/anisocoria) based on the dominant finding.

**Dissection clues:** unilateral face/head/neck pain, partial Horner syndrome, transient monocular vision loss, TIA/stroke symptoms, posterior headache/neck pain, recent neck trauma/manipulation, cough/vomiting/exertion trigger.

**Imaging:** CTA head/neck is the practical ED first-line study when dissection, stroke, or aneurysmal process is plausible. Non-contrast CT head first if thunderclap, ICH, SAH, or severe sudden headache is the dominant concern. MRI/MRA can follow when CTA/CT is unrevealing but suspicion remains.

Do not let a normal facial or dental exam close the case when the history has neurologic or vascular structure.`,recommendation:"CTA head/neck for dissection or neurovascular facial pain patterns. Use stroke/SAH/ICH workflows when neuro deficits or thunderclap are present.",confidence:"definitive",citation:[4,5,6],safetyLevel:"critical"},{id:"ufp-deep-infection",type:"result",module:2,title:"Dental / Deep-Space Infection Lane",body:`Open [Dental Pain Hub](#/tree/dental-pain-hub), [Deep Neck Infection](#/tree/deep-neck-infection), or [Orbital Cellulitis](#/tree/orbital-cellulitis).

**Airway and source screen:** trismus, muffled voice, drooling, dysphagia, floor-of-mouth elevation, neck swelling, immunocompromise, diabetes, toxic appearance, odontogenic swelling, periorbital spread.

**Imaging:** CT face/neck with IV contrast when deep-space infection, orbital extension, Ludwig angina, osteomyelitis, abscess, or complicated odontogenic infection is possible. Do not send an airway-risk patient supine to CT without an airway plan.

**Treatment principles:** analgesia, source control, antibiotics when systemic involvement or spreading infection is present, OMFS/ENT/dental consult as indicated. Uncomplicated pulpitis without swelling/systemic illness usually needs dental source control, not empiric antibiotics.

Swollen face: [Facial Swelling Hub](#/tree/facial-swelling-hub). Tooth source: [Odontogenic Infection](#/tree/odontogenic-infection).`,recommendation:"Prioritize airway, CT with contrast for deep-space concern, and dental/OMFS/ENT source control.",confidence:"definitive",citation:[8],safetyLevel:"critical"},{id:"ufp-gca",type:"result",module:2,title:"Giant Cell Arteritis Lane",body:`**Consider in age >50 with new unilateral temple/scalp/facial pain**, especially jaw claudication, scalp tenderness, visual symptoms, diplopia, PMR shoulder/hip symptoms, constitutional symptoms, abnormal temporal artery, or unexplained inflammatory syndrome.

**ED workup:** ESR, CRP, CBC with platelets, CMP. Normal inflammatory markers reduce likelihood but do not fully exclude GCA when the clinical story is high risk.

**Treatment:** if suspected, start glucocorticoids and arrange urgent rheumatology/ophthalmology follow-up. If visual symptoms, diplopia, or threatened vision are present, treat as vision-threatening GCA and involve ophthalmology/rheumatology urgently.

Do not wait for biopsy/ultrasound before steroids when clinical suspicion is meaningful and vision is at risk.`,recommendation:"Age >50 plus jaw/scalp/vision/PMR symptoms should trigger ESR/CRP/CBC and empiric steroids when suspicion is meaningful.",confidence:"recommended",citation:[7],safetyLevel:"critical"},{id:"ufp-zoster",type:"result",module:2,title:"Zoster / Cranial Neuropathy Lane",body:`**Patterns:** dermatomal burning or allodynia before rash, vesicles, V1 forehead/scalp involvement, nose-tip involvement, red eye/photophobia/vision change, ear vesicles, hearing symptoms, vertigo, or facial weakness.

**HZO eye risk:** any V1 rash plus ocular symptoms, red eye, decreased vision, photophobia, dendritic/pseudodendritic lesions, or tip-of-nose involvement needs careful eye exam and ophthalmology plan.

**Treatment:** antiviral therapy is most useful early but should not be withheld solely because symptoms are beyond 72 hours if new lesions, immunocompromise, ocular involvement, or severe disease exists. Treat pain, avoid topical steroids unless ophthalmology directs, and escalate Ramsay Hunt/facial palsy cases.

Pre-eruptive zoster can mimic trigeminal neuralgia or dental pain. Recheck skin/eye and give return precautions if no rash yet.`,recommendation:"Identify HZO eye risk early. Antivirals plus ophthalmology for eye involvement or uncertain ocular disease.",confidence:"recommended",citation:[10],safetyLevel:"warning"},{id:"ufp-pattern",type:"question",module:3,title:"Pattern Recognition - What Does the Pain Behave Like?",body:"After danger signals are cleared or addressed, use behavior of pain plus exam localization. Choose the closest phenotype.",options:[{label:"Electric shock V2/V3 pain triggered by touch, chewing, brushing teeth, shaving, cold wind",description:"Trigeminal neuralgia pattern",next:"ufp-tn-lane"},{label:"Strictly unilateral orbital/temporal attacks 15-180 min with lacrimation, rhinorrhea, ptosis, miosis, agitation/restlessness",description:"Cluster headache or TAC pattern",next:"ufp-tac-lane"},{label:"Tooth/gum pain, caries, percussion pain, biting pain, gingival swelling, facial cellulitis",description:"Dental or odontogenic pattern",next:"ufp-dental-lane"},{label:"Nasal purulence, URI course, sinus pressure, severe fever/purulence, persistent >10 days, or double-worsening",description:"Rhinosinusitis pattern",next:"ufp-sinus-ear-lane"},{label:"Jaw clicking/locking, masseter/temporalis tenderness, bruxism, chewing pain, normal teeth/eye/neuro",description:"TMJ or myofascial pain pattern",next:"ufp-tmj-lane"},{label:"Photophobia, nausea, movement sensitivity, prior similar attacks, unilateral headache/face pain",description:"Migraine or primary headache phenotype",next:"ufp-primary-headache-lane"}],citation:[1,2,3,4,8,9],summary:"Use pain behavior and exam localization after dangerous lanes are addressed."},{id:"ufp-tn-lane",type:"result",module:3,title:"Trigeminal Neuralgia Pattern",body:`Open [Trigeminal Neuralgia](#/tree/trigeminal-neuralgia).

**Classic phenotype:** recurrent unilateral brief electric-shock pains in trigeminal distribution, abrupt onset/termination, severe intensity, triggerable by innocuous stimuli, no objective sensory loss.

**MRI / secondary cause triggers:** sensory loss, bilateral symptoms, age <40, constant pain between paroxysms, hearing loss, brainstem signs, multiple sclerosis history, cancer/immunosuppression, atypical V1-predominant presentation, or first presentation with abnormal neurologic exam.

**ED treatment bridge:** carbamazepine or oxcarbazepine is evidence-supported first-line for classic TN. Screen ancestry risk for HLA-B*1502 before carbamazepine in patients with relevant Asian ancestry; arrange neurology follow-up and imaging plan.`,recommendation:"Use TN consult for HLA screen, medication ladder, MRI triggers, and neurology referral.",confidence:"recommended",citation:[1,3],safetyLevel:"warning"},{id:"ufp-tac-lane",type:"result",module:3,title:"Cluster / TAC Pattern",body:`Open [Cluster Headache](#/tree/cluster-headache).

**Cluster phenotype:** strictly unilateral orbital/supraorbital/temporal severe attacks lasting 15-180 minutes, with ipsilateral autonomic signs or restlessness/agitation. Attacks often cluster by circadian/circannual pattern.

**ED treatment:** high-flow 100% oxygen by non-rebreather and a triptan when not contraindicated. Treat pain while still screening first/atypical presentations for secondary causes.

**Image/consult triggers:** first-ever cluster phenotype, abnormal neuro exam, atypical duration, persistent Horner outside attacks, older age at onset, cancer/immunosuppression, thunderclap, or non-remitting pain.`,recommendation:"Treat likely cluster promptly with oxygen/triptan and image atypical or first presentations.",confidence:"recommended",citation:[2,4],safetyLevel:"warning"},{id:"ufp-dental-lane",type:"result",module:3,title:"Dental / Odontogenic Pattern",body:`Open [Dental Pain Hub](#/tree/dental-pain-hub).

**Look for:** caries, cracked tooth, percussion sensitivity, focal gingival swelling, fluctuance, facial cellulitis, immunocompromise, fever, trismus, dysphagia, floor-of-mouth elevation, and airway symptoms.

**Antibiotics:** uncomplicated pulpitis or localized apical periodontitis without systemic involvement generally needs dental treatment and analgesia, not antibiotics. Antibiotics are appropriate when there is systemic involvement, spreading cellulitis, deep-space concern, immunocompromise, or source control delay with infection signs.

**Do not miss:** deep neck infection, Ludwig angina, orbital spread, osteomyelitis, cavernous sinus thrombosis.`,recommendation:"Dental source control is the definitive treatment. Use antibiotics for systemic/spreading/deep infection patterns.",confidence:"recommended",citation:[8],safetyLevel:"warning"},{id:"ufp-sinus-ear-lane",type:"result",module:3,title:"Sinus / Ear Pattern",body:`**Bacterial rhinosinusitis criteria:** persistent symptoms >10 days without improvement, severe fever with purulent nasal discharge or facial pain for at least 3-4 consecutive days, or double-worsening after initial improvement.

**Avoid the trap:** unilateral facial pain alone is not enough to diagnose bacterial sinusitis. Dental, migraine, TN, cluster/TAC, HZO, and eye disease commonly masquerade as "sinus" pain.

**Image/urgent concern:** orbital symptoms, severe frontal headache, neurologic signs, altered mental status, meningismus, immunocompromise, toxic appearance, proptosis, painful EOM, or failure of appropriate therapy.

**Ear clues:** vesicles/facial weakness suggests Ramsay Hunt; severe otitis externa in diabetes/immunocompromise raises malignant otitis externa concern; mastoid tenderness/swelling raises mastoiditis concern.

Open [Sinusitis and Complications](#/tree/sinusitis-complications), or [Mucormycosis](#/tree/mucormycosis) for a high-risk host.`,recommendation:"Use bacterial sinusitis criteria. Image or consult when orbital, neurologic, toxic, or immunocompromised features are present.",confidence:"recommended",citation:[9],safetyLevel:"warning"},{id:"ufp-tmj-lane",type:"result",module:3,title:"TMJ / Myofascial Pattern",body:`**Typical:** jaw clicking/locking, chewing-related pain, masseter/temporalis tenderness, bruxism, limited opening from pain rather than trismus, normal eye/neuro exam, no fever, no dental swelling.

**Do not overcall TMJ when:** true trismus, fever, facial swelling, dental abscess, floor-of-mouth elevation, neurologic signs, temporal artery symptoms, vision change, or first severe headache is present.

**ED management:** NSAID/acetaminophen if safe, soft diet, heat/ice, avoid extreme jaw opening, dental/OMFS follow-up for persistent locking, malocclusion, trauma, or severe dysfunction.`,recommendation:"TMJ is a diagnosis after eye, neurovascular, infection, GCA, dental, and zoster concerns are not present.",confidence:"consider",citation:[4,8]},{id:"ufp-primary-headache-lane",type:"result",module:3,title:"Migraine / Primary Headache Pattern",body:`Open [Headache Hub](#/tree/headache-hub) or [Migraine](#/tree/migraine).

Migraine can present as unilateral face, jaw, sinus, dental, or orbital pain. Diagnosis is stronger with prior similar attacks, photophobia/phonophobia, nausea, movement sensitivity, aura history, family history, and normal eye/neuro/dental exam.

**Still image or escalate when:** first/worst, thunderclap, neurologic deficit, pregnancy/postpartum, cancer/immunosuppression, fever/meningismus, papilledema, age >50 new headache, trauma, anticoagulation, or abnormal ocular findings.

Treat symptoms and reassess. A benign discharge requires objective improvement, normal neuro/eye exam, and clear return precautions.`,recommendation:"Use Headache Hub for red flags and Migraine for treatment when primary headache is likely.",confidence:"consider",citation:[4,5]},{id:"ufp-testing-imaging",type:"info",module:4,title:"Testing and Imaging - Match Study to Risk",body:`Open [Testing Guide](#/info/ufp-testing-guide).

**Eye/orbit:** visual acuity, fluorescein/slit lamp, IOP when angle closure plausible, CT orbit/sinuses with contrast for orbital cellulitis/extension.

**Neurovascular:** non-contrast CT head for sudden severe/SAH/ICH concern; CTA head/neck for dissection, aneurysm, stroke/TIA pattern, Horner, or transient neurologic symptoms; MRI/MRA if CTA/CT unrevealing and suspicion remains.

**Deep infection:** CT face/neck with IV contrast when trismus, dysphagia, floor-of-mouth swelling, neck swelling, toxic appearance, immunocompromise, or deep-space spread is possible.

**GCA:** ESR, CRP, CBC platelets, CMP; do not delay steroids for biopsy/ultrasound when vision risk is present.

**TN:** MRI brain/trigeminal protocol when secondary features or new diagnosis needing outpatient confirmation.

**Sinus:** no routine CT for uncomplicated acute rhinosinusitis; image when orbital/intracranial complication is plausible.`,citation:[3,4,5,7,8,9],next:"ufp-treatment-bridge",summary:"Image by red flag and anatomy, not by pain severity alone.",safetyLevel:"warning"},{id:"ufp-treatment-bridge",type:"info",module:4,title:"Treatment Bridge While Diagnosis Firms Up",body:`**Analgesia:** acetaminophen, NSAID if safe, targeted nerve pain plan when TN/zoster likely, antiemetic/migraine regimen when migraine phenotype.

**Time-sensitive treatments:**
- AACG: IOP-lowering regimen and ophthalmology.
- Cluster: high-flow oxygen and triptan if not contraindicated.
- GCA: glucocorticoids when suspected, urgent ophtho/rheum for vision symptoms.
- HZO: antiviral therapy and ophthalmology when eye risk.
- Deep infection: broad antibiotics, airway plan, CT with contrast, source control.
- Dissection/stroke/SAH/ICH: use the disease-specific pathway.

**Avoid:** opioids as the main plan for recurrent neuralgia/headache, antibiotics for uncomplicated dental pulpitis or viral URI, and discharge before repeat eye/neuro/gait assessment if pain was severe or atypical.`,citation:[2,3,4,7,8,10],next:"ufp-reassess",summary:"Treat pain while protecting time-sensitive diagnoses."},{id:"ufp-reassess",type:"question",module:5,title:"Reassess and Disposition",body:"After treatment and targeted workup, choose the safest disposition lane.",options:[{label:"Objective emergency, unsafe exam, specialty procedure, IV antibiotics, neurovascular diagnosis, or threatened vision",description:"Admit or transfer",next:"ufp-dispo-admit",urgency:"critical"},{label:"Uncertain diagnosis, persistent severe pain, needs serial eye/neuro/airway exam, or specialty decision pending",description:"Observation / ED observation / urgent consultant reassessment",next:"ufp-dispo-observe",urgency:"urgent"},{label:"Clear benign pattern, normal eye/neuro/mouth/skin exam, pain controlled, reliable follow-up",description:"Discharge with explicit safety net",next:"ufp-dispo-discharge"}],citation:[4,5],summary:"Disposition hinges on objective danger, diagnostic certainty, reassessment, and follow-up reliability.",safetyLevel:"warning"},{id:"ufp-dispo-admit",type:"result",module:5,title:"Admit / Transfer",body:`Admit, transfer, or keep under specialty service when there is threatened vision, orbital cellulitis, AACG, neurovascular diagnosis, suspected CNS infection, SAH/ICH/stroke, GCA with visual symptoms, deep-space infection, airway concern, immunocompromised severe infection, uncontrolled pain/vomiting, unsafe ambulation/neurologic exam, or inability to obtain needed urgent follow-up.

Use disease-specific pathways and consultants early. Document repeat eye/neuro/airway exam and the reason outpatient care is unsafe.`,recommendation:"Admit or transfer when objective risk, threatened vision, airway/deep infection, neurovascular disease, or unsafe follow-up exists.",confidence:"recommended",citation:[4,5,7,8,10],safetyLevel:"critical"},{id:"ufp-dispo-observe",type:"result",module:5,title:"Observation / Recheck Lane",body:`Use observation when the initial red-flag screen is incomplete, pain is severe or atypical, consultant decision is pending, imaging/labs are pending, airway/eye/neuro exam needs serial reassessment, or social factors make immediate discharge risky.

Good observation endpoints: stable vitals, documented repeat eye/neuro/mouth/neck exam, pain controlled with an outpatient plan, no progression of swelling/rash/neuro signs, and a specific follow-up route.`,recommendation:"Observe when the diagnosis is not settled or the safety exam needs serial confirmation.",confidence:"consider",citation:[4,5],safetyLevel:"warning"},{id:"ufp-dispo-discharge",type:"result",module:5,title:"Discharge Criteria",body:`Discharge is reasonable only when all are true:

- Normal or explained eye exam: visual acuity addressed, no red painful eye/vision loss/proptosis/painful EOM.
- No focal neuro deficit, AMS, thunderclap, Horner, meningismus, or dissection story.
- No fever/toxic appearance, deep-space infection, trismus, dysphagia, floor-of-mouth swelling, or spreading cellulitis.
- GCA and zoster eye risk considered when age/rash pattern fits.
- Pain controlled and oral intake adequate.
- Patient has diagnosis-specific follow-up and understands return precautions.

For a first severe unilateral facial pain without a confident benign phenotype, use observation or targeted imaging rather than a vague discharge diagnosis.`,recommendation:"Discharge only after documented negative danger screen, pain control, and a specific follow-up/safety-net plan.",confidence:"consider",citation:[4,5,8,9],next:"ufp-safety-net"},{id:"ufp-safety-net",type:"result",module:5,title:"Return Precautions",body:`Return immediately for vision change, red eye, eye swelling, new rash near eye/nose/ear, facial weakness, weakness/numbness, speech trouble, confusion, severe sudden headache, neck pain with neurologic symptoms, fever, vomiting, worsening swelling, trouble swallowing, trouble opening mouth, drooling, shortness of breath, uncontrolled pain, or inability to obtain urgent dental/ophthalmology/neurology follow-up.

Give the patient the likely working diagnosis and the dangerous diagnoses you actively screened for.`,recommendation:'Safety net should match the dangerous lanes, not just "return if worse."',confidence:"recommended",citation:[4,8,10]}],c=[{num:1,text:"International Headache Society. ICHD-3: Trigeminal neuralgia."},{num:2,text:"International Headache Society. ICHD-3: Cluster headache."},{num:3,text:"Bendtsen L, et al. European Academy of Neurology guideline on trigeminal neuralgia. Eur J Neurol. 2019;26:831-849."},{num:4,text:"American College of Emergency Physicians. Clinical Policy: Acute Headache. Ann Emerg Med. 2019;74:e41-e74."},{num:5,text:"American College of Radiology. ACR Appropriateness Criteria: Headache."},{num:6,text:"American Heart Association. Treatment and Outcomes of Cervical Artery Dissection in Adults. Stroke. 2024."},{num:7,text:"Maz M, et al. 2021 ACR/Vasculitis Foundation Guideline for Management of Giant Cell Arteritis and Takayasu Arteritis. Arthritis Rheumatol. 2021;73:1349-1365."},{num:8,text:"Lockhart PB, et al. ADA guideline on antibiotics for urgent management of pulpal and periapical dental pain and intraoral swelling. J Am Dent Assoc. 2019;150:906-921.e12."},{num:9,text:"IDSA Clinical Practice Guideline for Acute Bacterial Rhinosinusitis in Children and Adults. Clin Infect Dis. 2012;54:e72-e112; CDC Adult Outpatient Treatment Recommendations."},{num:10,text:"American Academy of Ophthalmology EyeWiki. Herpes Zoster Ophthalmicus."},{num:11,text:"American Academy of Ophthalmology EyeWiki. Orbital Cellulitis and angle-closure glaucoma emergency references."}],d=["First Pass","Red Flags","Pattern","Testing","Disposition"],e=a.length;export{e as UNILATERAL_FACIAL_PAIN_HUB_NODE_COUNT,a as UNILATERAL_FACIAL_PAIN_HUB_NODES,d as UNILATERAL_FACIAL_PAIN_HUB_MODULE_LABELS,b as UNILATERAL_FACIAL_PAIN_HUB_CRITICAL_ACTIONS,c as UNILATERAL_FACIAL_PAIN_HUB_CITATIONS};
