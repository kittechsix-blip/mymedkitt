// MedKitt — Acute Ear Pain / Otalgia (Adult) Front Door (Rule-In / Rule-Out Engine, type: 'hub')
//
// 5-Module rule-in/rule-out skeleton (matches dyspnea-hub / painless-scrotal-swelling-hub template
// codified in CLAUDE.md "Chief-Complaint Hub Template"):
//   1. Sick Check
//   2. Rule In / Rule Out — per-differential chains: entry -> gate(s) -> verdict
//      (excluded verdicts loop back to otalgia-triage; confirmed verdicts link out to deep-dive)
//   3. Initial bundle / Reassess
//   4. Imaging
//   5. Disposition
//
// EBM-only citations. qSOFA (toxicity/sepsis screen) lives in the bottom toolbar.
// Consult gaps handled as plain-text result nodes: malignant (necrotizing) otitis externa,
// mastoiditis, herpes zoster oticus / Ramsay Hunt.
// Referred otalgia (normal ear exam) screens dangerous non-otologic sources → deep-dive hubs.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const OTALGIA_HUB_NODES: DecisionNode[] = [
  // ============================================================
  // Module 1 — Sick Check
  // ============================================================
  {
    id: 'otalgia-sick-check',
    type: 'info',
    module: 1,
    title: 'Acute Ear Pain — Sick Check First',
    body: '**Most ear pain is benign otitis, but the ear is also a window onto dangerous local and referred disease.** The two traps are (1) a **destructive infection** (necrotizing otitis externa, mastoiditis) mistaken for simple otitis, and (2) **referred otalgia with a normal ear exam** — where the real problem is cardiac, dental, throat, or nerve.\n\n**⚠️ DO-NOT-MISS diagnoses**\n1. **Malignant (necrotizing) otitis externa** — diabetic/immunocompromised, severe pain out of proportion, granulation tissue in the canal, possible cranial-nerve palsy. A skull-base osteomyelitis emergency.\n2. **Mastoiditis** — post-auricular swelling/erythema, a protruding auricle, fever; a complication of otitis media that can extend intracranially.\n3. **Herpes zoster oticus (Ramsay Hunt)** — ear pain + vesicles in the canal/auricle + facial nerve palsy.\n4. **Referred otalgia with a normal ear** — a dangerous non-ear source: cardiac ischemia, deep-neck/throat infection, dental abscess, or a head-and-neck malignancy.\n\n**First 60 seconds:** vitals (fever/toxicity → qSOFA in the toolbar), inspect the auricle/post-auricular area and the canal/TM (granulation, vesicles, discharge, TM findings), check the **facial nerve and other cranial nerves**, and ask about diabetes/immunocompromise and cardiac risk. **A normal ear exam does NOT end the visit — screen the referred sources.**',
    citation: [1],
    next: 'otalgia-triage',
    safetyLevel: 'critical',
  },

  // ============================================================
  // Module 2 — Rule In / Rule Out
  // ============================================================
  {
    id: 'otalgia-triage',
    type: 'question',
    module: 2,
    title: 'Rule In / Rule Out — Pick the Diagnosis',
    body: 'Work the dangerous local infections and referred sources first, then the common benign causes. For each one, use its score, test or exam to reach one of three answers: **ruled out**, **needs more testing**, or **confirmed: treat**. If it is ruled out, come back here and work the next one.',
    options: [
      { label: '🔴 Diabetic/immunocompromised + pain out of proportion + granulation tissue', description: 'Malignant otitis externa', next: 'otalgia-moe-entry', urgency: 'critical' },
      { label: '🔴 Post-auricular swelling/erythema + protruding auricle + fever', description: 'Mastoiditis', next: 'otalgia-mastoid-entry', urgency: 'critical' },
      { label: 'Ear vesicles + facial palsy / hearing-vestibular symptoms', description: 'Ramsay Hunt (zoster oticus)', next: 'otalgia-ramsay-entry', urgency: 'urgent' },
      { label: 'Ear pain with a NORMAL ear exam', description: 'Referred otalgia — screen sources', next: 'otalgia-referred-entry', urgency: 'urgent' },
      { label: 'Canal pain/itch/discharge, pain on tragal traction', description: 'Otitis externa', next: 'otalgia-oe-entry', urgency: 'routine' },
      { label: 'Bulging/erythematous TM ± effusion, deep ache', description: 'Otitis media', next: 'otalgia-om-entry', urgency: 'routine' },
      { label: 'Foreign body / trauma / TM perforation / barotrauma', description: 'Traumatic / FB otalgia', next: 'otalgia-trauma-entry', urgency: 'routine' },
    ],
    citation: [1],
    summary: 'Seven diagnoses, most dangerous first: malignant OE / mastoiditis / Ramsay Hunt / referred / otitis externa / otitis media / trauma-FB.',
  },

  // -------------------- MALIGNANT (NECROTIZING) OTITIS EXTERNA (consult gap: plain-text) --------------------
  {
    id: 'otalgia-moe-entry',
    type: 'question',
    module: 2,
    title: 'Malignant Otitis Externa — Skull-Base',
    body: '**Necrotizing (malignant) otitis externa is skull-base osteomyelitis, usually Pseudomonas, in older diabetics or the immunocompromised.** The alarm is **severe, deep, unrelenting ear pain out of proportion to exam** (often worse at night), **granulation tissue at the bony-cartilaginous junction of the canal floor**, purulent discharge, and — in advanced disease — **cranial-nerve palsies (VII first)**. It does NOT respond to routine topical drops. **Do not dismiss it as refractory swimmer\'s ear.**',
    options: [
      { label: 'Diabetic/immunocompromised + pain out of proportion + granulation ± CN palsy', description: 'Treat as necrotizing OE', next: 'otalgia-moe-verdict', urgency: 'critical' },
      { label: 'Immunocompetent, exam consistent with simple external otitis', description: 'Necrotizing OE unlikely \u2014 move on', next: 'otalgia-moe-excluded', urgency: 'routine' },
    ],
    citation: [2],
    summary: 'Diabetic/immunocompromised + pain out of proportion + canal granulation ± CN palsy = necrotizing OE; imaging, IV anti-pseudomonal, ENT.',
    safetyLevel: 'critical',
  },
  {
    id: 'otalgia-moe-verdict',
    type: 'result',
    module: 2,
    title: 'Necrotizing Otitis Externa — Image + Anti-Pseudomonal + ENT',
    body: '**Malignant (necrotizing) otitis externa** (no dedicated consult yet — manage here):\n\n- **Urgent ENT consultation** and admission — this is skull-base osteomyelitis, not simple otitis.\n- **Imaging:** CT temporal bones for bony erosion; MRI for soft-tissue/intracranial extent; nuclear studies help define osteomyelitis and monitor treatment.\n- **Systemic anti-pseudomonal antibiotics** (e.g., a fluoroquinolone such as ciprofloxacin, or an anti-pseudomonal beta-lactam) — a **prolonged course (weeks)**; obtain cultures from the canal/granulation.\n- **Aggressive glycemic control** and treat immunocompromise; document and follow cranial-nerve function.\n- Debridement/biopsy of granulation tissue by ENT (also excludes malignancy).\n- (Consult gap — managed in-hub.)',
    recommendation: 'Urgent ENT + admit, CT/MRI temporal bone, prolonged systemic anti-pseudomonal therapy, culture, glycemic control, follow cranial nerves.',
    citation: [2],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'otalgia-moe-excluded',
    type: 'result',
    module: 2,
    title: 'Necrotizing OE — Unlikely',
    body: 'An immunocompetent host with an exam consistent with simple external otitis and no granulation tissue or pain out of proportion makes necrotizing OE unlikely. **Reassess if a diabetic/immunocompromised patient fails to improve on topical therapy** — that is the moment to image and consult ENT.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Necrotizing OE unlikely in an immunocompetent host with a benign exam; re-image/consult if a high-risk patient fails topical therapy.',
    citation: [2],
    next: 'otalgia-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- MASTOIDITIS (consult gap: plain-text) --------------------
  {
    id: 'otalgia-mastoid-entry',
    type: 'question',
    module: 2,
    title: 'Mastoiditis — Post-Auricular',
    body: '**Mastoiditis is a suppurative complication of otitis media — infection of the mastoid air cells.** Look for **post-auricular swelling, erythema, and tenderness with a protruding/down-and-out auricle**, fever, and a bulging or perforated TM. It can progress to a subperiosteal abscess or **intracranial complications** (meningitis, sinus thrombosis, brain abscess). **New neurologic signs, severe headache, or toxicity signal intracranial spread.**',
    options: [
      { label: 'Post-auricular swelling/erythema + protruding auricle + fever', description: 'Treat as mastoiditis', next: 'otalgia-mastoid-verdict', urgency: 'critical' },
      { label: 'No post-auricular findings / auricle normal', description: 'Mastoiditis unlikely \u2014 move on', next: 'otalgia-mastoid-excluded', urgency: 'routine' },
    ],
    citation: [3],
    summary: 'Post-auricular swelling + protruding auricle + fever = mastoiditis; CT + IV antibiotics + ENT; watch for intracranial spread.',
    safetyLevel: 'critical',
  },
  {
    id: 'otalgia-mastoid-verdict',
    type: 'result',
    module: 2,
    title: 'Mastoiditis — CT + IV Antibiotics + ENT',
    body: '**Acute mastoiditis** (no dedicated consult yet — manage here):\n\n- **Urgent ENT consultation** and admission.\n- **CT temporal bones with contrast** to confirm mastoid opacification/coalescence and detect a subperiosteal abscess or intracranial extension; **add CT/MRI with venography if intracranial complications are suspected** (meningitis, sinus thrombosis, abscess).\n- **IV broad-spectrum antibiotics** covering typical otitis pathogens (and Pseudomonas in chronic/at-risk patients); obtain cultures.\n- **Myringotomy ± mastoidectomy** by ENT for drainage/source control, especially with abscess or failure to improve.\n- Screen for intracranial complications; resuscitate on the [Sepsis](#/tree/sepsis) pathway if toxic (qSOFA in the toolbar).\n- (Consult gap — managed in-hub.)',
    recommendation: 'Urgent ENT + admit, contrast CT temporal bones (± venography for intracranial), IV broad-spectrum antibiotics, surgical drainage as needed.',
    citation: [3],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'otalgia-mastoid-excluded',
    type: 'result',
    module: 2,
    title: 'Mastoiditis — Unlikely',
    body: 'No post-auricular swelling/erythema, a normally positioned auricle, and no toxicity make mastoiditis unlikely. Reassess if post-auricular findings, a protruding auricle, or neurologic signs develop, especially in a patient with otitis media.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Mastoiditis unlikely without post-auricular findings; reassess if they develop in a patient with otitis media.',
    citation: [3],
    next: 'otalgia-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- RAMSAY HUNT / ZOSTER OTICUS (consult gap: plain-text) --------------------
  {
    id: 'otalgia-ramsay-entry',
    type: 'question',
    module: 2,
    title: 'Ramsay Hunt — Vesicles + Facial-Nerve',
    body: '**Herpes zoster oticus (Ramsay Hunt syndrome) is reactivation of varicella-zoster in the geniculate ganglion:** severe ear pain, **vesicles in the ear canal, auricle, or on the palate**, and an **ipsilateral facial (CN VII) palsy**, often with hearing loss, tinnitus, or vertigo (CN VIII). It has **worse facial-nerve recovery than Bell palsy**, so early recognition and treatment matter. Vesicles may lag the pain, and the facial palsy may follow.',
    options: [
      { label: 'Ear pain + vesicles + facial palsy / hearing-vestibular symptoms', description: 'Treat as Ramsay Hunt', next: 'otalgia-ramsay-verdict', urgency: 'urgent' },
      { label: 'No vesicles, no facial palsy', description: 'Ramsay Hunt unlikely \u2014 move on', next: 'otalgia-ramsay-excluded', urgency: 'routine' },
    ],
    citation: [4],
    summary: 'Ear pain + vesicles + facial palsy = Ramsay Hunt; early antivirals + steroids, eye protection, ENT/neuro follow-up.',
    safetyLevel: 'warning',
  },
  {
    id: 'otalgia-ramsay-verdict',
    type: 'result',
    module: 2,
    title: 'Ramsay Hunt — Antivirals + Steroids + Eye Care',
    body: '**Herpes zoster oticus / Ramsay Hunt** (full consult: [Herpes Zoster](#/tree/herpes-zoster)):\n\n- **Start antivirals early** (e.g., valacyclovir or acyclovir) — the sooner the better for facial-nerve outcome.\n- **Add corticosteroids** (commonly used in combination) unless contraindicated.\n- **Protect the eye** on the affected side — incomplete lid closure risks exposure keratopathy: lubrication, taping at night, ophthalmology if needed.\n- **Analgesia** (zoster pain can be severe); assess and document facial-nerve grade and hearing.\n- **ENT / neurology follow-up**; audiometry for hearing/vestibular involvement.\n- (Consult gap — managed in-hub.)',
    recommendation: 'Early antivirals + steroids, meticulous eye protection, analgesia, document CN VII/VIII, ENT/neuro follow-up.',
    citation: [4],
    next: 'otalgia-disposition',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'otalgia-ramsay-excluded',
    type: 'result',
    module: 2,
    title: 'Ramsay Hunt — Unlikely',
    body: 'No vesicles and no facial-nerve palsy make Ramsay Hunt unlikely — but remember **vesicles can lag the pain** and the palsy may follow. Reassess if vesicles or a facial droop appear, and treat early if they do.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Ramsay Hunt unlikely without vesicles/palsy; reassess since vesicles/palsy can appear later, and treat early if so.',
    citation: [4],
    next: 'otalgia-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- REFERRED OTALGIA (normal ear exam) --------------------
  {
    id: 'otalgia-referred-entry',
    type: 'question',
    module: 2,
    title: 'Referred Otalgia — Normal Ear, Find the Real Source',
    body: '**Ear pain with a normal ear exam is referred pain until proven otherwise** — the ear shares innervation (CN V, VII, IX, X, and cervical nerves) with the teeth, throat, TMJ, neck, and heart. **Screen the dangerous sources:** cardiac ischemia (jaw/ear can be an anginal equivalent, esp. with exertion/risk factors), deep-neck/throat infection, dental abscess, and — in a smoker/drinker with weight loss, dysphagia, or a neck mass — head-and-neck malignancy. Match the screen to risk.',
    options: [
      { label: 'Cardiac risk / exertional / associated chest-jaw symptoms', description: 'Screen for cardiac ischemia', next: 'otalgia-referred-cardiac', urgency: 'critical' },
      { label: 'Sore throat / odynophagia / neck swelling / trismus', description: 'Screen throat / deep-neck source', next: 'otalgia-referred-throat', urgency: 'urgent' },
      { label: 'Dental / jaw / facial pain source', description: 'Screen dental / facial source', next: 'otalgia-referred-dental', urgency: 'urgent' },
      { label: 'Low-risk, benign screen (e.g., TMJ, cervical, minor)', description: 'Benign referred otalgia', next: 'otalgia-referred-benign', urgency: 'routine' },
    ],
    citation: [5],
    summary: 'Normal ear = referred pain: screen cardiac → chest-pain hub, throat/deep-neck → sore-throat hub, dental/facial → dental/facial-pain hubs.',
    safetyLevel: 'warning',
  },
  {
    id: 'otalgia-referred-cardiac',
    type: 'result',
    module: 2,
    title: 'Referred Otalgia — Rule Out Cardiac Ischemia',
    body: 'Open [Chest Pain](#/tree/chest-pain-hub) — jaw/ear pain can be an **anginal equivalent**, especially with exertion, diaphoresis, dyspnea, or cardiac risk factors.\n\n- **Get an ECG and troponin** and work the chest-pain pathway; do not let a "normal ear" falsely reassure you.\n- Treat as an acute coronary syndrome workup if the risk profile fits.\n- This is the single most dangerous cause of a normal-ear otalgia to miss.',
    recommendation: 'Exertional/high-risk referred otalgia → ECG + troponin + chest-pain pathway; treat as possible ACS.',
    citation: [5],
    next: 'otalgia-disposition',
    safetyLevel: 'critical',
    confidence: 'recommended',
  },
  {
    id: 'otalgia-referred-throat',
    type: 'result',
    module: 2,
    title: 'Referred Otalgia — Throat / Deep-Neck Source',
    body: 'Open [Sore Throat](#/tree/sore-throat-hub) to work the pharyngeal/deep-neck source.\n\n- **Screen for the dangerous throat causes** referred to the ear: peritonsillar/retropharyngeal abscess, epiglottitis, and deep-neck-space infection — look for odynophagia, trismus, drooling, muffled voice, neck swelling, and toxicity.\n- Assess the airway; image (CT neck) and consult ENT for suspected deep-neck infection or abscess.\n- Ear pain from the throat is common (glossopharyngeal/vagal referral) — treat the primary source.',
    recommendation: 'Throat-referred otalgia → sore-throat pathway; screen for deep-neck infection/epiglottitis, protect the airway, CT + ENT as indicated.',
    citation: [5],
    next: 'otalgia-disposition',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'otalgia-referred-dental',
    type: 'result',
    module: 2,
    title: 'Referred Otalgia — Dental / Facial Source',
    body: 'Open [Dental Pain](#/tree/dental-pain-hub) or [Unilateral Facial Pain](#/tree/unilateral-facial-pain-hub) to work a dental/jaw/facial source.\n\n- **Dental abscess, pericoronitis, or a cracked/necrotic tooth** commonly refer to the ear (CN V) — examine the teeth/gums and screen for a spreading odontogenic infection (facial swelling, trismus, floor-of-mouth involvement → dangerous).\n- **TMJ dysfunction** ([TMJ Disorder](#/tree/tmj-disorder)) and **trigeminal/facial neuralgias** also refer to the ear — assess the joint and nerve distribution.\n- Treat the primary dental/facial cause; escalate a spreading odontogenic infection.',
    recommendation: 'Dental/facial-referred otalgia → dental-pain / facial-pain pathway; treat the source, escalate spreading odontogenic infection.',
    citation: [5],
    next: 'otalgia-disposition',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'otalgia-referred-benign',
    type: 'result',
    module: 2,
    title: 'Benign Referred Otalgia',
    body: 'A low-risk patient with a benign referred source (e.g., mild TMJ dysfunction, cervical/musculoskeletal, minor pharyngitis) and a reassuring screen can be managed symptomatically.\n\n- Treat the identified source (TMJ measures/NSAIDs, cervical care).\n- **Red-flag counseling:** in a smoker/drinker with weight loss, dysphagia, hoarseness, or a neck mass, arrange **ENT follow-up to exclude head-and-neck malignancy** — persistent unexplained referred otalgia deserves scoping.\n- Return precautions and a named follow-up.',
    recommendation: 'Benign referred otalgia → treat the source symptomatically; ENT follow-up to exclude malignancy if red flags/persistent.',
    citation: [5],
    next: 'otalgia-disposition',
    confidence: 'recommended',
  },

  // -------------------- OTITIS EXTERNA --------------------
  {
    id: 'otalgia-oe-entry',
    type: 'question',
    module: 2,
    title: 'Otitis Externa — Canal',
    body: '**Acute otitis externa ("swimmer\'s ear") is a diffuse infection of the ear canal:** pain on **tragal traction or auricle manipulation**, canal edema/erythema, itch, and discharge. Confirm you are not missing a **necrotizing** picture (pain out of proportion, granulation, high-risk host) and check that the TM is intact if you plan certain topicals.',
    options: [
      { label: 'Canal pain/edema/discharge, tragal tenderness, low-risk host', description: 'Treat as otitis externa', next: 'otalgia-oe-verdict', urgency: 'routine' },
      { label: 'Pain out of proportion / granulation / high-risk host', description: 'Re-screen necrotizing OE', next: 'otalgia-oe-excluded', urgency: 'urgent' },
    ],
    citation: [6],
    summary: 'Tragal tenderness + canal edema/discharge = otitis externa; topical drops ± wick; re-screen necrotizing OE in high-risk hosts.',
  },
  {
    id: 'otalgia-oe-verdict',
    type: 'result',
    module: 2,
    title: 'Otitis Externa — Topical Therapy',
    body: '**Acute otitis externa** (no dedicated consult — manage here):\n\n- **Topical antibiotic ± steroid drops are first-line** (systemic antibiotics are usually unnecessary in uncomplicated disease).\n- **Aural toilet** (gentle cleaning) and, if the canal is very edematous, an **ear wick** to deliver drops.\n- **Analgesia** and keep the ear dry; treat any fungal (otomycosis) component appropriately.\n- **Choose TM-safe drops if perforation is possible** (avoid ototoxic agents with an open TM).\n- Follow-up if not improving in 48–72 h; re-screen for necrotizing OE in diabetics/immunocompromised.',
    recommendation: 'Topical antibiotic ± steroid drops first-line + aural toilet/wick + keep dry; TM-safe drops if perforation possible; re-screen high-risk hosts.',
    citation: [6],
    next: 'otalgia-disposition',
    confidence: 'recommended',
  },
  {
    id: 'otalgia-oe-excluded',
    type: 'result',
    module: 2,
    title: 'Otitis Externa — Re-Screen Necrotizing',
    body: 'Pain out of proportion, granulation tissue, or a diabetic/immunocompromised host means this is not simple otitis externa — **work it up as necrotizing OE**: image and consult ENT.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Atypical/high-risk "otitis externa" → work it up as necrotizing OE (image + ENT); do not just re-dose drops.',
    citation: [6],
    next: 'otalgia-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- OTITIS MEDIA --------------------
  {
    id: 'otalgia-om-entry',
    type: 'question',
    module: 2,
    title: 'Otitis Media — TM',
    body: '**Acute otitis media is a middle-ear infection:** a deep ache, a **bulging, erythematous, or immobile TM** with a middle-ear effusion, ± fever and conductive hearing loss. In adults it is less common than in children — consider a nasopharyngeal cause (obstruction/mass) for unilateral or recurrent adult OM. Watch for complications: **mastoiditis, facial palsy, or intracranial spread.**',
    options: [
      { label: 'Bulging/erythematous TM + effusion, no complication signs', description: 'Treat as otitis media', next: 'otalgia-om-verdict', urgency: 'routine' },
      { label: 'Complication signs (post-auricular swelling, facial palsy, toxicity)', description: 'Re-screen mastoiditis/complication', next: 'otalgia-om-excluded', urgency: 'urgent' },
    ],
    citation: [6],
    summary: 'Bulging TM + effusion = otitis media; analgesia ± antibiotics; re-screen mastoiditis/complications and nasopharyngeal cause in adults.',
  },
  {
    id: 'otalgia-om-verdict',
    type: 'result',
    module: 2,
    title: 'Otitis Media — Analgesia ± Antibiotics',
    body: '**Acute otitis media** (see [Ear Infection](#/tree/ear-infection) for the full management pathway):\n\n- **Analgesia** is central; **antibiotics (amoxicillin first-line; amoxicillin-clavulanate if risk factors)** for adults with clear AOM, systemic symptoms, or failure of observation.\n- Treat contributing factors; decongestants/antihistamines have limited evidence.\n- **Adults with unilateral or recurrent OM:** consider **nasopharyngeal pathology** and arrange ENT follow-up (exclude an obstructing mass).\n- Return precautions for complication signs (post-auricular swelling, facial droop, severe headache, neck stiffness).',
    recommendation: 'Analgesia + antibiotics for clear/systemic adult AOM; consider nasopharyngeal cause for unilateral/recurrent disease; complication return precautions.',
    citation: [6],
    next: 'otalgia-disposition',
    confidence: 'recommended',
  },
  {
    id: 'otalgia-om-excluded',
    type: 'result',
    module: 2,
    title: 'Otitis Media — Re-Screen Complication',
    body: 'Post-auricular swelling, a facial palsy, severe headache, neck stiffness, or toxicity means a complication of otitis media — **work it up for mastoiditis and intracranial spread**: image and consult ENT.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Complicated otitis media → work it up for mastoiditis and intracranial spread (CT + ENT) and treat the complication.',
    citation: [6],
    next: 'otalgia-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- TRAUMA / FOREIGN BODY / PERFORATION --------------------
  {
    id: 'otalgia-trauma-entry',
    type: 'question',
    module: 2,
    title: 'Trauma / Foreign Body / Perforation — Mechanism',
    body: '**Mechanical causes of ear pain:** a **foreign body** in the canal (esp. a button battery or an insect — both time-sensitive), **traumatic TM perforation** (barotrauma, slap, Q-tip), **auricular hematoma** (needs drainage to prevent cauliflower ear), and **canal laceration**. A **button battery in the canal is an emergency** (liquefactive necrosis) and a live insect should be killed/immobilized before removal.',
    options: [
      { label: 'Foreign body (esp. button battery / insect) / auricular hematoma', description: 'Time-sensitive removal / drainage', next: 'otalgia-trauma-verdict', urgency: 'urgent' },
      { label: 'Simple TM perforation / minor trauma, no complication', description: 'Conservative care', next: 'otalgia-trauma-benign', urgency: 'routine' },
    ],
    citation: [1],
    summary: 'Button battery/insect FB and auricular hematoma are time-sensitive; simple TM perforation is usually conservative with follow-up.',
    safetyLevel: 'warning',
  },
  {
    id: 'otalgia-trauma-verdict',
    type: 'result',
    module: 2,
    title: 'Time-Sensitive Ear Trauma — Act Now',
    body: '**Mechanical ear emergencies** (manage here; procedural pathways available):\n\n- **Button battery in the canal → emergent removal** (liquefactive/alkaline injury); see [Ear Foreign Body](#/tree/ear-fb) and consult ENT if not readily removable.\n- **Live insect →** immobilize/kill first (mineral oil or lidocaine) then remove; irrigation is contraindicated if the TM may be perforated or for organic material that swells.\n- **Auricular hematoma → incision and drainage with a compression dressing** (or ENT) to prevent cauliflower ear.\n- **Canal laceration/severe trauma →** wound care, consider antibiotics, ENT for significant injury.\n- Analgesia and follow-up; document hearing and TM status.',
    recommendation: 'Emergent removal of button battery/insect (ear-FB pathway/ENT), drain auricular hematoma, wound care for lacerations; document hearing/TM.',
    citation: [1],
    next: 'otalgia-disposition',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'otalgia-trauma-benign',
    type: 'result',
    module: 2,
    title: 'Simple TM Perforation / Minor Trauma',
    body: '**Most traumatic TM perforations heal spontaneously** over weeks.\n\n- **Keep the ear dry** (no water/swimming), avoid drops unless prescribed, and provide analgesia.\n- **ENT follow-up** to confirm healing and document hearing; audiometry if hearing loss.\n- Return precautions for vertigo, worsening hearing, discharge/fever (superinfection), or facial weakness.\n- Avoid ototoxic drops with an open TM.',
    recommendation: 'Simple TM perforation → keep dry, analgesia, ENT follow-up + audiometry, avoid ototoxic drops, complication return precautions.',
    citation: [1],
    next: 'otalgia-disposition',
    confidence: 'recommended',
  },

  // ============================================================
  // Module 3 — Initial Bundle / Reassess
  // ============================================================
  {
    id: 'otalgia-rescue',
    type: 'info',
    module: 3,
    title: 'Initial Bundle',
    body: '**The otalgia work-up bundle (scale to acuity):**\n- **Full otologic exam:** auricle and post-auricular area, canal and TM (otoscopy/pneumatic if available), and a check for granulation tissue, vesicles, or discharge.\n- **Cranial-nerve exam** — facial nerve first (Ramsay Hunt, necrotizing OE, mastoiditis); document any deficit.\n- **Vitals + qSOFA** for the toxic/febrile patient; screen for sepsis and intracranial spread.\n- **If the ear looks normal, actively screen the referred sources** — cardiac (ECG/troponin by risk), throat/deep-neck, and dental/facial.\n- **Identify the high-risk host** (diabetes, immunocompromise) whose "simple" otitis may be necrotizing.\n- Analgesia; cultures of discharge/granulation when infection is significant.',
    citation: [1],
    next: 'otalgia-reassess',
  },
  {
    id: 'otalgia-reassess',
    type: 'question',
    module: 3,
    title: 'Reassess After the Bundle',
    body: 'After the otologic and cranial-nerve exam and the referred-source screen — where does the patient stand?',
    options: [
      { label: 'Necrotizing OE / mastoiditis / cardiac / deep-neck / intracranial', description: 'Escalate: image + consult + admit', next: 'otalgia-imaging', urgency: 'critical' },
      { label: 'Benign otitis / treated referred source / minor trauma', description: 'Move to disposition', next: 'otalgia-disposition', urgency: 'routine' },
    ],
    citation: [1],
    summary: 'Dangerous local/referred cause → image + consult + admit; benign/treated → disposition.',
  },

  // ============================================================
  // Module 4 — Imaging
  // ============================================================
  {
    id: 'otalgia-imaging',
    type: 'info',
    module: 4,
    title: 'Imaging',
    body: '**Match the study to the question:**\n- **CT temporal bones (± contrast)** — necrotizing otitis externa (bony erosion/skull base) and mastoiditis (coalescence, subperiosteal abscess).\n- **MRI head/temporal bone + MR/CT venography** — soft-tissue/intracranial extent, sinus thrombosis, or abscess when complications are suspected.\n- **CT neck with contrast** — deep-neck-space infection/abscess referred to the ear.\n- **Nuclear studies (gallium/technetium)** — define and monitor osteomyelitis in necrotizing OE (specialist-directed).\n- **ECG + troponin** — the "imaging" for referred cardiac otalgia.\n- Imaging is generally NOT needed for uncomplicated otitis externa/media or a simple TM perforation.',
    citation: [1],
    next: 'otalgia-disposition',
  },

  // ============================================================
  // Module 5 — Disposition
  // ============================================================
  {
    id: 'otalgia-disposition',
    type: 'question',
    module: 5,
    title: 'Disposition',
    body: 'Where does this patient go?',
    options: [
      { label: 'Necrotizing OE / mastoiditis / intracranial / ACS / deep-neck', description: 'Admit + specialist', next: 'otalgia-dispo-admit', urgency: 'critical' },
      { label: 'Needs monitoring / borderline / awaiting specialist workup', description: 'Observe / specialist in ED', next: 'otalgia-dispo-observe', urgency: 'urgent' },
      { label: 'Benign otitis / treated referred source / minor trauma', description: 'Discharge with follow-up', next: 'otalgia-dispo-discharge', urgency: 'routine' },
    ],
    citation: [1],
    summary: 'Admit the dangerous local/referred causes with the right specialist; observe the borderline; discharge benign/treated with follow-up.',
  },
  {
    id: 'otalgia-dispo-admit',
    type: 'result',
    module: 5,
    title: 'Admit + Specialist',
    body: '**Admit** the dangerous cause with the appropriate service.\n\n- **Necrotizing otitis externa** → admit, IV anti-pseudomonal therapy, ENT, glycemic control.\n- **Mastoiditis / intracranial complication** → admit, IV antibiotics, ENT ± neurosurgery, surgical drainage as needed.\n- **Referred cardiac (ACS)** → cardiology/appropriate cardiac pathway and admission.\n- **Deep-neck-space infection** → ENT, airway management, IV antibiotics, drainage.\n- Ongoing resuscitation and monitoring appropriate to the diagnosis; ICU for toxic/unstable patients.',
    recommendation: 'Admit necrotizing OE / mastoiditis / intracranial / ACS / deep-neck with the right specialist, IV therapy, and drainage/definitive care as indicated.',
    citation: [1],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'otalgia-dispo-observe',
    type: 'result',
    module: 5,
    title: 'Observe / Specialist in the ED',
    body: '**Observation or an in-ED specialist consult** for the borderline patient — e.g., a high-risk host with severe otitis awaiting imaging to exclude necrotizing disease, or an uncertain referred source needing further workup.\n\n- Serial exams, complete the pending studies, and obtain specialist input before disposition.\n- Ensure adequate analgesia and reliable, timely follow-up.',
    recommendation: 'Short observation + specialist input, complete pending imaging/workup, then admit or discharge with tight follow-up.',
    citation: [1],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'otalgia-dispo-discharge',
    type: 'result',
    module: 5,
    title: 'Discharge',
    body: '**Discharge** the well patient with a clear plan.\n\n- **Otitis externa/media:** topical/oral therapy as indicated, analgesia, keep the ear dry, and 48–72 h follow-up if not improving.\n- **Treated referred source:** manage the primary cause (dental, TMJ, minor throat) with the appropriate follow-up.\n- **Ramsay Hunt:** antivirals + steroids started, eye protection, ENT/neuro follow-up.\n- **Simple TM perforation/minor trauma:** keep dry, ENT follow-up + audiometry.\n- **Red-flag counseling:** severe worsening pain (esp. diabetic), post-auricular swelling, facial droop, high fever, neck stiffness/headache, vertigo, or hearing loss → return. ENT follow-up to exclude malignancy for persistent unexplained referred otalgia in smokers/drinkers.',
    recommendation: 'Discharge benign/treated patients with targeted therapy, analgesia, and explicit necrotizing/mastoiditis/complication return precautions + appropriate follow-up.',
    citation: [1],
    confidence: 'recommended',
  },
];

export const OTALGIA_HUB_CRITICAL_ACTIONS = [
  { text: 'Sick Check first — the ear also reflects dangerous local (necrotizing OE, mastoiditis) and referred disease; a normal ear exam does not end the visit', nodeId: 'otalgia-sick-check' },
  { text: 'Diabetic/immunocompromised + pain out of proportion + canal granulation ± CN palsy → necrotizing otitis externa: image + IV anti-pseudomonal + urgent ENT', nodeId: 'otalgia-moe-entry' },
  { text: 'Post-auricular swelling + protruding auricle + fever → mastoiditis: contrast CT + IV antibiotics + ENT; watch for intracranial spread', nodeId: 'otalgia-mastoid-entry' },
  { text: 'Ear pain with a NORMAL ear exam → referred otalgia: screen cardiac (ECG/troponin), deep-neck/throat, and dental/facial sources', nodeId: 'otalgia-referred-entry' },
];

export const OTALGIA_HUB_CITATIONS: Citation[] = [
  { num: 1, text: 'Earwood JS, Rogers TS, Rathjen NA. Ear Pain: Diagnosing Common and Uncommon Causes. Am Fam Physician. 2018;97(1):20-27; Tintinalli\u2019s Emergency Medicine, Otologic Emergencies chapter, 9th ed.' },
  { num: 2, text: 'Rubin Grandis J, Branstetter BF, Yu VL. The changing face of malignant (necrotising) external otitis: clinical, radiological, and anatomic correlations. Lancet Infect Dis. 2004;4(1):34-39; Byun YJ, et al. Necrotizing otitis externa: systematic review. Otol Neurotol. 2020.' },
  { num: 3, text: 'Chesney J, et al. Acute mastoiditis in children: management and complications. Int J Pediatr Otorhinolaryngol; Ghadersohi S, et al. Management of acute mastoiditis. Laryngoscope Investig Otolaryngol. 2020.' },
  { num: 4, text: 'Sweeney CJ, Gilden DH. Ramsay Hunt syndrome. J Neurol Neurosurg Psychiatry. 2001;71(2):149-154; Gronseth GS, et al. AAN evidence-based guideline update: steroids and antivirals for Bell palsy. Neurology. 2012 (applied to zoster oticus).' },
  { num: 5, text: 'Norris CD, et al. Referred otalgia: a structured approach. Am Fam Physician / Chen RC, et al. Referred otalgia and its dangerous mimics; ACEP guidance on jaw/ear pain as anginal equivalent (ACS).' },
  { num: 6, text: 'Rosenfeld RM, et al. Clinical Practice Guideline: Acute Otitis Externa (AAO-HNS). Otolaryngol Head Neck Surg. 2014;150(1 Suppl):S1-S24; Lieberthal AS, et al. AAP Clinical Practice Guideline: The Diagnosis and Management of Acute Otitis Media. Pediatrics. 2013 (principles applied to adults).' },
];

export const OTALGIA_HUB_NODE_COUNT = OTALGIA_HUB_NODES.length;

export const OTALGIA_HUB_MODULE_LABELS = [
  'Sick Check',
  'Rule In / Rule Out',
  'Initial Bundle / Reassess',
  'Imaging',
  'Disposition',
];
