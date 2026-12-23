// MedKitt - Back Pain Hub (six-step chief-complaint hub)
//
//   1. Sick Check: stabilize, then DO NOT MISS list
//   2. Ask & Differential: sorting questions, unranked differential, workup, negative workup
//   3. Rule In / Rule Out: diagnosis list and per-group pathways
//   4. Rescue / Reassess
//   5. Imaging
//   6. Disposition
//
// EVIDENTIARY BASIS DISCLOSURE (FDA 21st Century Cures Act CDS exemption, Prong 4)
// Every recommendation node in this hub carries a citation array resolving into
// BACK_PAIN_HUB_CITATIONS below. Each reference in that list carries a DOI, PMID,
// or resolvable URL so a clinician can independently retrieve and review the basis
// for any recommendation shown. This tool supports, and does not replace, independent
// clinical judgment.
//
// Primary basis by lane:
//   Imaging appropriateness ......... ACR Appropriateness Criteria Low Back Pain 2021 [1]
//   Nonpharmacologic / pharmacologic  ACP 2017 guideline [2]; Chou 2017 systematic review [10]
//   General acute LBP red flags ..... AAFP 2025 review [11] (supersedes AAFP 2012 [3])
//   Cauda equina / conus ............ Lavy BMJ 2009 [4]; Todd Br J Neurosurg 2017 [5]
//   Spine infection (SEA / NVO) ..... IDSA NVO 2015 [6]; Davis J Emerg Med 2004 [7]; Tande NEJM 2026 [12]
//   Aortic (AAA / dissection) ....... 2022 ACC/AHA aortic disease guideline [8]
//   Malignant cord compression ...... Cole & Patchell Lancet Neurol 2008 [9]
//   Renal / urinary mimics .......... ACR AC Urolithiasis 2023 [13]; ACR AC Acute Pyelonephritis 2022 [14]
//   Differential, clue and test ..... references [15] to [66]
//
// Citations [1] to [14] last verified against source records: 2026-07-28 (Louis Litt CDS audit).
export const BACK_PAIN_HUB_CRITICAL_ACTIONS = [
    { text: 'Back pain plus urinary retention, saddle symptoms, or progressive weakness needs emergency MRI of the spine', nodeId: 'bp-cauda' },
    { text: 'Back pain plus fever, IVDU, bacteremia, immunosuppression, or focal tenderness needs spine infection consideration', nodeId: 'bp-spine-infection' },
    { text: 'Older vascular-risk patient with abrupt severe back pain, syncope, hypotension, or abdominal pain needs an immediate workup for AAA and aortic dissection', nodeId: 'bp-aaa-dissection' },
];
export const BACK_PAIN_HUB_NODES = [
    // ============================================================
    // Module 1: Sick Check
    // ============================================================
    {
        id: 'bp-start',
        type: 'info',
        module: 1,
        title: 'Back Pain Hub - Sick Check First',
        body: '**⚠️ DO NOT MISS**\n1. **Ruptured abdominal aortic aneurysm** — Clue: older patient with vascular risk and back, flank or abdominal pain, dizziness, syncope or hypotension; the full triad is usually absent [15] · Rule out: bedside aortic ultrasound now to find an aneurysm; CT angiography of the abdomen and pelvis if stable to show rupture; if unstable with an aneurysm, call vascular surgery without waiting for CT [16] [8] · [Consult](#/tree/aortic-aneurysm)\n2. **Acute aortic dissection** — Clue: sudden severe sharp or tearing chest, back or abdominal pain; a pulse deficit or new neurologic deficit helps, but classic signs are often absent [17] · Rule out: CT angiography of chest, abdomen and pelvis; D-dimer below 500 ng/mL helps exclude it only when the ADD-RS is 0 or 1 [18] [8] · [Consult](#/tree/aortic-dissection)\n3. **Spinal epidural abscess** — Clue: spine pain plus a risk factor such as injection drug use, an indwelling line or another infection; do not wait for fever or a deficit [19] [20] · Rule out: MRI of the spine with and without contrast; ESR and CRP help select lower-suspicion patients but do not clear high suspicion or a deficit [20] [12] · [Consult](#/tree/low-back-pain)\n4. **Vertebral osteomyelitis** — Clue: new or worsening focal back pain, often with fever, especially after bacteremia or with diabetes; fever may be absent [21] [6] · Rule out: MRI of the spine with contrast, with ESR, CRP and two sets of blood cultures [22] [23] [6] · [Consult](#/tree/low-back-pain)\n5. **Cauda equina syndrome** — Clue: saddle numbness, new urinary retention, loss of anal tone, or symptoms in both legs [24] [4] · Rule out: emergency MRI of the lumbosacral spine; a post-void residual of 200 ml or more raises risk, but a lower value does not replace MRI when suspicion is high [25] [26] · [Consult](#/tree/cauda-equina)\n6. **Metastatic spinal cord compression** — Clue: known or suspected cancer with severe back or nerve root pain; weakness and sensory changes come late [27] · Rule out: emergency MRI of the whole spine; plain films and a sensory level do not reliably locate it [27] [28] · [Consult](#/tree/oncological-emergencies)\n7. **Spinal epidural hematoma** — Clue: sudden back or neck pain followed by weakness or numbness, especially on an anticoagulant or after a spinal procedure [29] · Rule out: emergency MRI of the spine [29]\n8. **Infected obstructing kidney stone** — Clue: flank pain with fever, signs of urinary infection, or no urine output; higher risk with a solitary kidney [30] · Rule out: urinalysis, culture and creatinine plus immediate imaging: non-contrast CT, or ultrasound for hydronephrosis (first choice in pregnancy) [30] [13] · [Consult](#/tree/renal-colic)\n9. **Vertebral fracture** — Clue: significant trauma, age over 70, female sex, or prolonged steroid use; minor trauma is enough in fragile bone [32] · Rule out: CT of the thoracolumbar spine after high-risk trauma; radiographs may start the workup for a low-risk fragility fracture; add MRI if there is any deficit [33] [1] · [Consult](#/tree/low-back-pain)\n10. **Retroperitoneal hemorrhage** — Clue: back, flank or groin pain with falling hemoglobin or hypotension, on an anticoagulant or after a femoral procedure [41] [72] · Rule out: CT of abdomen and pelvis, with CT angiography if active bleeding is suspected [41] · [Consult](#/tree/anticoag-reversal) if anticoagulated\n11. **Ectopic pregnancy** — Clue: possible pregnancy with low back or pelvic pain, bleeding or syncope [52] · Rule out: pregnancy test, then transvaginal ultrasound and quantitative hCG [53] · [Consult](#/tree/first-trimester)\n12. **Guillain-Barré syndrome** — Clue: back or leg pain with ascending weakness and reduced reflexes [38] · Rule out: neurologic exam and lumbar puncture (normal CSF protein in the first week does not exclude it); check vital capacity [38] [70] · [Consult](#/tree/guillain-barre)\n13. **Spinal cord infarction** — Clue: acute back pain with rapid weakness, sometimes after aortic surgery or with dissection [35] · Rule out: MRI with diffusion-weighted images; early MRI can be normal [35] · [Consult](#/tree/transverse-myelitis)\n14. **Transverse myelitis** — Clue: weakness, sensory level and bladder trouble developing over hours to days [39] · Rule out: MRI of the spine with contrast to exclude compression, then lumbar puncture [40] · [Consult](#/tree/transverse-myelitis)\n15. **Pulmonary embolism** — Clue: pleuritic upper back pain with breathlessness, tachycardia, low oxygen or clot risk [59] · Rule out: pretest score, then D-dimer or CT pulmonary angiography [59] · [Consult](#/tree/pe-treatment)\n16. **Acute coronary syndrome** — Clue: upper back pain with exertion, sweating, breathlessness or vascular risk [47] [48] · Rule out: ECG and serial troponin [49] · [Consult](#/tree/nstemi)\n\nOpen first:\n- [Hub Steps Summary](#/info/bp-steps)\n- [Hub Stop / Pitfalls](#/info/bp-stop)\n\n**First 60 seconds:**\n- Unstable (hypotension, syncope, pale and sweaty): two large-bore IVs, monitor, type and crossmatch, bedside aortic ultrasound now, and call vascular surgery early if there is an aneurysm [8] [16].\n- General appearance: pale, diaphoretic, unable to sit still, toxic, septic, severe distress?\n- Vitals trend: hypotension, fever, tachycardia, hypoxia.\n- Neuro: leg strength, sensation, reflexes, gait if safe, saddle sensation, bowel/bladder symptoms.\n- Vascular/abdominal: abdominal pain, pulsatile mass, syncope, unequal pulses, tearing pain.\n- Infection risk: IVDU, diabetes, immunosuppression, recent bacteremia, dialysis, spinal injection/procedure, indwelling catheter.\n- Bleeding risk: anticoagulant use, recent spinal or femoral procedure.\n- Fracture/cancer risk: trauma, osteoporosis, steroids, age, malignancy, weight loss, night pain.\n\nMost back pain is mechanical. The ED job is to rapidly find the few that are spine, vascular, infectious, renal, traumatic, or malignant emergencies.\n\n**Basis:** each do-not-miss line above carries its own reference numbers. Open the references list on any card to retrieve and review the source directly.',
        citation: [1, 3, 4, 6, 7, 8, 9, 11, 12, 13, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 32, 33, 35, 38, 39, 40, 41, 47, 48, 49, 52, 53, 59, 70, 72],
        next: 'bp-ask',
        calculatorLinks: [{ kind: 'tree', id: 'back-pain-hub', node: 'bp-triage', label: 'Skip to the diagnosis list' }],
        safetyLevel: 'critical',
    },
    // ============================================================
    // Module 2: Ask & Differential
    // ============================================================
    {
        id: 'bp-ask',
        type: 'info',
        module: 2,
        title: 'Ask — Five Sorting Questions',
        body: 'Each answer points to a group in the differential. More than one group can apply.\n\n1. **Any leg weakness, saddle numbness, or new bladder or bowel trouble?**\n- Yes: retention, incontinence, saddle numbness, new or progressive leg weakness in one or both legs, or a sensory level → **Cord or cauda equina**\n- No, but pain shoots down one leg → **Nerve root, joint or muscle**\n\n2. **Did it start suddenly, or with fainting, low blood pressure or an abnormal pulse?**\n- Yes: abrupt severe pain, syncope, hypotension, pulse deficit or pulsatile mass → **Aorta or bleeding**\n- Sudden spine pain followed by weakness or numbness → **Cord or cauda equina**\n- Sudden colicky flank pain, cannot lie still → **Kidney or urinary**\n\n3. **Any fever or infection risk?**\n- Fever, injection drug use, indwelling line, recent bacteremia or spine procedure, or immunosuppression → **Spine infection**\n- Fever with flank pain or urinary symptoms → **Kidney or urinary**\n- Fever with cough, abdominal pain or pelvic pain → **Chest, abdomen or pelvis**\n\n4. **Any trauma, bone risk or cancer?**\n- Trauma, age over 70, long-term steroids or osteoporosis → **Fracture or cancer**\n- Known cancer, weight loss or night pain, with a normal neurologic exam and no severe back or nerve root pain → **Fracture or cancer**\n- Known cancer with severe back or nerve root pain, even with a normal neurologic exam → **Cord or cauda equina** [69]\n- Known cancer with any weakness, numbness or bladder change → **Cord or cauda equina**\n\n5. **Does movement or posture change the pain?**\n- Yes: worse with movement or posture, no red flags → **Nerve root, joint or muscle**\n- No: comes with chest, abdominal or pelvic symptoms, or possible pregnancy → **Chest, abdomen or pelvis**\n- No: older patient with vascular risk or on an anticoagulant → **Aorta or bleeding**',
        citation: [15, 17, 19, 24, 27, 29, 30, 32, 36, 41, 69],
        next: 'bp-ddx',
    },
    {
        id: 'bp-ddx',
        type: 'info',
        module: 2,
        title: 'Differential — By Finding Group',
        body: '## Cord or cauda equina\n- **Cauda equina syndrome** — Clue: saddle numbness, urinary retention, loss of anal tone, symptoms in both legs [24] · Rule out: order emergency MRI of the lumbosacral spine now [4] [25]; post-void residual for risk [26] · [Consult](#/tree/cauda-equina) · [Work it up](#/node/bp-cauda)\n- **Guillain-Barré syndrome** — Clue: back or leg pain with ascending weakness and reduced reflexes [38] · Rule out: neurologic exam and lumbar puncture, but normal CSF protein in the first week does not exclude it; check vital capacity; MRI if a cord lesion is possible [38] [70] · [Consult](#/tree/guillain-barre)\n- **Metastatic spinal cord compression** — Clue: cancer with severe back or nerve root pain; weakness is late [27] · Rule out: urgent whole-spine MRI [28] · [Consult](#/tree/oncological-emergencies) · [Work it up](#/node/bp-fracture-cancer)\n- **Spinal cord infarction** — Clue: acute back pain with rapid weakness, sometimes after aortic surgery or with dissection [35] · Rule out: MRI with diffusion-weighted images; early MRI can be normal; image the aorta if dissection is possible [35] · First steps: emergency MRI to exclude compression, CT angiography if dissection is possible, urgent neurology call · [Consult](#/tree/transverse-myelitis)\n- **Spinal epidural hematoma** — Clue: sudden spine pain, then weakness or numbness; anticoagulant or recent spinal procedure [29] · Rule out: emergency spine MRI [29] · First steps: neurologic exam, coagulation tests, ask which anticoagulant, emergency MRI, spine surgery call · [Consult if anticoagulated](#/tree/anticoag-reversal)\n- **Transverse myelitis** — Clue: weakness, sensory level and bladder trouble developing over hours to days [39] · Rule out: MRI of the spine with contrast to exclude compression, then lumbar puncture [40] · [Consult](#/tree/transverse-myelitis)\n\n## Spine infection\n- **Psoas abscess** — Clue: fever with back, flank or abdominal pain, and pain on hip extension or a limp [34] · Rule out: CT of abdomen and pelvis with contrast [34] · First steps: blood cultures, CT with contrast, call surgery or interventional radiology, look for spine infection · [Consult](#/tree/hip-pain-hub)\n- **Spinal epidural abscess** — Clue: spine pain plus an infection risk factor; the classic triad is uncommon [19] [20] · Rule out: MRI of the spine with and without contrast [20] [12] · [Consult](#/tree/low-back-pain) · [Work it up](#/node/bp-spine-infection)\n- **Vertebral osteomyelitis** — Clue: persistent focal back pain, with or without fever [21] · Rule out: MRI with contrast, ESR, CRP and blood cultures [22] [23] [6] · [Consult](#/tree/low-back-pain) · [Work it up](#/node/bp-spine-infection)\n\n## Aorta or bleeding\n- **Acute aortic dissection** — Clue: sudden severe pain, pulse deficit or new neurologic deficit [17] · Rule out: with a pulse deficit, order CT angiography of chest, abdomen and pelvis now [8] [18]; D-dimer only when the ADD-RS is 0 or 1 [18] · [Consult](#/tree/aortic-dissection) · [Work it up](#/node/bp-aaa-dissection)\n- **Retroperitoneal hematoma** — Clue: back, flank or groin pain with falling hemoglobin or hypotension, on an anticoagulant or after a femoral procedure [41] · Rule out: CT of abdomen and pelvis, with CT angiography if active bleeding is suspected [41] · First steps: IV access, type and crossmatch, blood count and coagulation tests, CT, interventional radiology or surgery call · [Consult if anticoagulated](#/tree/anticoag-reversal)\n- **Ruptured abdominal aortic aneurysm** — Clue: older patient with pain plus syncope, dizziness or hypotension [15] · Rule out: bedside aortic ultrasound for an aneurysm; CT angiography of the abdomen and pelvis if stable [16] · [Consult](#/tree/aortic-aneurysm) · [Work it up](#/node/bp-aaa-dissection)\n\n## Fracture or cancer\n- **Multiple myeloma** — Clue: older adult with persistent bone pain, anemia, kidney injury or high calcium [42] · Rule out: blood count, creatinine, calcium, serum protein electrophoresis with free light chains, and CT or MRI [42] · First steps: check calcium and creatinine, image painful bone, MRI for any deficit, urgent hematology referral · [Consult](#/tree/oncological-emergencies)\n- **Spinal metastases without cord compression** — Clue: known cancer or weight loss with progressive or night pain and a normal neurologic exam [43] [44] · Rule out: MRI of the spine [45] · [Consult](#/tree/oncological-emergencies) · [Work it up](#/node/bp-fracture-cancer)\n- **Vertebral fracture** — Clue: trauma, age over 70, female sex or prolonged steroid use [32] · Rule out: CT of the thoracolumbar spine; MRI for any deficit [33] · [Consult](#/tree/low-back-pain) · [Work it up](#/node/bp-fracture-cancer)\n\n## Kidney or urinary\n- **Acute bacterial prostatitis** — Clue: fever, low back or perineal pain and painful or difficult urination [31] · Rule out: gentle prostate exam for tenderness, urinalysis and urine culture; bladder scan for retention [31] · [Consult](#/tree/adult-uti) · [Work it up](#/node/bp-renal)\n- **Infected obstructing kidney stone** — Clue: flank pain with fever, urinary infection or no urine output [30] · Rule out: urinalysis, culture and creatinine plus immediate non-contrast CT of abdomen and pelvis, or kidney ultrasound [30] · [Consult](#/tree/renal-colic) · [Work it up](#/node/bp-renal)\n- **Pyelonephritis** — Clue: fever, chills, flank pain, nausea and costovertebral angle tenderness [31] · Rule out: urinalysis and urine culture; ultrasound or CT if obstruction is possible [31] [14] · [Consult](#/tree/adult-uti) · [Work it up](#/node/bp-renal)\n- **Renal colic** — Clue: sudden colicky flank pain with vomiting, unable to lie still [30] · Rule out: order an ultrasound (POCUS) of the kidneys, then non-contrast CT of abdomen and pelvis to confirm the stone (ultrasound first in pregnancy) [30] [13]; check the aorta first in older patients · [Consult](#/tree/renal-colic) · [Work it up](#/node/bp-renal)\n- **Renal infarction** — Clue: sudden persistent flank pain with atrial fibrillation or another clot source, and no stone on CT [46] · Rule out: contrast CT or CT angiography; LDH is often high [46] · First steps: ECG, creatinine and LDH, contrast CT, urgent vascular or nephrology call · [Consult if atrial fibrillation is the source](#/tree/afib-rvr)\n\n## Chest, abdomen or pelvis\n- **Acute coronary syndrome** — Clue: upper back pain with exertion, sweating, breathlessness or vascular risk; upper back pain alone does not point to it [47] [48] · Rule out: ECG and serial troponin [49] · [Consult](#/tree/nstemi)\n- **Acute pancreatitis** — Clue: epigastric pain through to the back with vomiting; gallstones or alcohol [50] · Rule out: lipase; CT if the diagnosis is unclear [51] · [Consult](#/tree/acute-pancreatitis)\n- **Ectopic pregnancy** — Clue: possible pregnancy with low back or pelvic pain, bleeding or syncope [52] · Rule out: pregnancy test, then transvaginal ultrasound and quantitative hCG [53] · [Consult](#/tree/first-trimester)\n- **Gallbladder disease** — Clue: right upper abdominal pain to the back or right shoulder blade, often after eating [54] · Rule out: right upper quadrant ultrasound and liver tests [55] · [Consult](#/tree/gallbladder)\n- **Ovarian torsion** — Clue: sudden lower abdominal or pelvic pain with nausea and vomiting; some patients have flank or back pain [74] · Rule out: pelvic ultrasound with Doppler; normal flow does not exclude it, so call gynecology if suspicion stays high [75] · [Consult](#/tree/pelvic-pain-female-hub)\n- **Pelvic inflammatory disease** — Clue: low back and pelvic pain with discharge or cervical motion tenderness [56] · Rule out: pelvic exam, pregnancy test and STI tests; ultrasound if an abscess is possible [56] · [Consult](#/tree/pid)\n- **Perforated peptic ulcer** — Clue: sudden severe abdominal pain with a rigid, tender abdomen [76] · Rule out: CT of the abdomen and pelvis; an upright chest X-ray may show free air, but a normal film does not exclude it [76] · [Consult](#/tree/abdominal-pain-hub)\n- **Pneumonia** — Clue: fever, cough and pleuritic upper back or flank pain [57] [58] · Rule out: chest X-ray or lung ultrasound [57] [58] · [Consult](#/tree/pneumonia)\n- **Pulmonary embolism** — Clue: pleuritic upper back pain with breathlessness, tachycardia, low oxygen or clot risk [59] · Rule out: pretest score, then D-dimer or CT pulmonary angiography [59] · [Consult](#/tree/pe-treatment)\n\n## Nerve root, joint or muscle\n- **Acute lumbar muscle strain (uncomplicated mechanical low back pain)** — Clue: pain with movement, normal neurologic exam and vitals, no red flags [11] · Rule out: history and exam; no routine imaging [36] · [Consult](#/tree/low-back-pain) · [Work it up](#/node/bp-radiculopathy)\n- **Axial spondyloarthritis** — Clue: onset at age 35 or younger, morning stiffness, night pain, better with exercise and not with rest; no single item is enough, 3 or more together help [60] · Rule out: not excluded in the ED; sacroiliac imaging, HLA-B27 and CRP through rheumatology [61] · First steps: exclude fracture and infection, rheumatology referral · [Consult](#/tree/low-back-pain)\n- **Herpes zoster** — Clue: burning one-sided pain in a band, before or with blisters [62] · Rule out: skin exam of the whole band; PCR swab if unclear [63] · No consult yet — first steps: look under clothing for blisters, PCR swab if unclear, check for immunosuppression, spread or eye involvement\n- **Lumbar radiculopathy** — Clue: one-sided leg pain below the knee, positive straight-leg raise, dermatomal numbness [11] · Rule out: clinical diagnosis with no red flags; MRI for progressive weakness or cauda equina features [36] · [Consult](#/tree/radiculopathies) · [Work it up](#/node/bp-radiculopathy)\n- **Lumbar spinal stenosis** — Clue: older adult with leg pain on standing or walking, relieved by sitting or bending forward [64] · Rule out: no single exam finding settles it; outpatient MRI if stable, urgent MRI for new deficit; check foot pulses [64] · [Consult](#/tree/low-back-pain)\n- **Sickle cell pain crisis** — Clue: known sickle cell disease with typical back or limb pain [65] · Rule out: clinical diagnosis; check blood count and reticulocytes, and look for chest syndrome and bone infection [66] · [Consult](#/tree/sickle-cell)',
        citation: [4, 6, 8, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 70, 74, 75, 76],
        next: 'bp-workup',
    },
    {
        id: 'bp-workup',
        type: 'info',
        module: 2,
        title: 'Workup — Everyone, Then By Group',
        body: '**Order now when the finding is present**\n- **Suspected cauda equina** (saddle numbness, new urinary retention, loss of anal tone, or symptoms in both legs): order emergency MRI of the lumbosacral spine now [4] [25]. A low post-void residual does not replace MRI when suspicion is high [26].\n- **Suspected aortic dissection** (sudden severe pain with a pulse deficit in a leg or a new neurologic deficit): order CT angiography of chest, abdomen and pelvis now [8] [17] [18].\n- **Suspected ureteral stone** (sudden colicky flank pain): order an ultrasound (POCUS) of the kidneys, then non-contrast CT of abdomen and pelvis to confirm the stone [30] [13]. In pregnancy, ultrasound first [30]. In an older patient, look at the aorta on the same ultrasound: ruptured AAA is often mistaken for renal colic [77].\n- **[Acute lumbar muscle strain (uncomplicated mechanical low back pain)](#/tree/low-back-pain)** (pain with movement, normal neurologic exam and vitals, no red flags): history and neurologic exam; no routine imaging [11] [36].\n\n**For everyone**\n- Full vital signs, repeated after pain treatment.\n- Leg strength, sensation, reflexes and gait; ask about saddle numbness, bladder and bowel.\n- Spine palpation, abdominal exam, pulses in all limbs, and skin exam.\n- Ask about cancer, injection drug use, steroids, anticoagulants, trauma and recent procedures.\n- Pregnancy test when pregnancy is possible.\n- Child: back pain is an unusual complaint and can signal serious disease; examine carefully and arrange follow-up before calling it a strain [78].\n- Early pain relief; do not use the response to pain relief to clear a red flag.\n- No routine imaging when there are no red flags [36].\n\n**By group**\n- **Cord or cauda equina:** post-void residual; emergency MRI of the lumbosacral spine for cauda equina; emergency MRI of the whole spine for suspected cancer or an unclear level; coagulation tests if anticoagulated; early spine surgery call. [25] [26] [28]\n- **Spine infection:** ESR, CRP, blood count and two sets of blood cultures; MRI of the spine with and without contrast; urgent MRI for high suspicion or any deficit, whatever the ESR or CRP. [6] [12] [20]\n- **Aorta or bleeding:** bedside aortic ultrasound; CT angiography of the chest, abdomen and pelvis if stable; type and crossmatch, blood count, creatinine and coagulation tests; blood pressure in both arms and ECG. [8] [16]\n- **Fracture or cancer:** CT after high-risk trauma; emergency MRI of the whole spine for cancer with severe pain or any deficit; with any deficit, open [Oncological Emergencies](#/tree/oncological-emergencies) before the scan for dexamethasone; calcium, creatinine and blood count if cancer or myeloma is possible. [27] [33] [42]\n- **Kidney or urinary:** urinalysis, urine culture and creatinine; kidney ultrasound or non-contrast CT of abdomen and pelvis, immediately with fever or a solitary kidney; post-void residual if retention is possible. [30] [31]\n- **Chest, abdomen or pelvis:** ECG and troponin for upper back pain or vascular risk; lipase and liver tests for upper abdominal pain; chest X-ray for pleuritic pain or low oxygen; pelvic ultrasound if the pregnancy test is positive. [49] [51] [53] [57]\n- **Nerve root, joint or muscle:** no routine imaging or blood tests without red flags; record strength, reflexes and sensation for each nerve root; MRI for progressive weakness. [36]\n\n**Tests for a named diagnosis**\n\n| Suspected | Test |\n|---|---|\n| Guillain-Barré | Lumbar puncture and vital capacity; normal early CSF protein does not exclude it [38] [70] |\n| Transverse myelitis | MRI with contrast, then lumbar puncture [40] |\n| Cord infarction | Diffusion-weighted MRI; early MRI can be normal [35] |\n| Psoas abscess | CT abdomen and pelvis with contrast [34] |\n| Retroperitoneal hematoma | CT abdomen and pelvis; CT angiography if active bleeding is suspected [41] |\n| Aortic dissection | CT angiography of the chest, abdomen and pelvis; D-dimer only when ADD-RS is 0 or 1 [18] |\n| Myeloma | Serum protein electrophoresis with free light chains, and CT or MRI [42] |\n| Spinal metastases | MRI of the spine [45] |\n| Renal infarction | LDH, and contrast CT or CT angiography [46] |\n| Pulmonary embolism | Pretest score, then D-dimer or CT pulmonary angiography [59] |\n| Ectopic pregnancy | Transvaginal ultrasound and quantitative hCG [53] |\n| Gallbladder disease | Right upper quadrant ultrasound and liver tests [55] |\n| Ovarian torsion | Pelvic ultrasound with Doppler; normal flow does not exclude it, so call gynecology if suspicion stays high [75] |\n| Perforated peptic ulcer | CT of the abdomen and pelvis; a normal X-ray does not exclude it [76] |\n| Pelvic inflammatory disease | Pelvic exam, pregnancy test and STI tests; ultrasound if abscess is possible [56] |\n| Pneumonia | Chest X-ray or lung ultrasound [57] [58] |\n| Herpes zoster | Skin exam; PCR swab if unclear [63] |\n| Spinal stenosis | Check foot pulses; outpatient MRI if stable, urgent for a new deficit [64] |\n| Sickle cell crisis | Blood count and reticulocytes [66] |\n| Axial spondyloarthritis | Sacroiliac imaging, HLA-B27 and CRP through rheumatology [61] |\n\n**What results mean**\n- Aneurysm on ultrasound with pain or hypotension: treat as rupture until proven otherwise. Ultrasound finds the aneurysm; it does not exclude a leak. [16]\n- ADD-RS of 0 or 1 with D-dimer below 500 ng/mL: dissection is very unlikely. A higher score or a positive D-dimer needs CT angiography. [18]\n- Post-void residual of 200 ml or more: cauda equina compression is more likely. A lower value lowers the risk but does not replace MRI when suspicion is high. [26]\n- Normal ESR and CRP: spine infection is less likely, but still get MRI if suspicion is high or there is a deficit. [12]\n- Compression, abscess or hematoma on MRI: call spine surgery now. [4] [12] [29]\n- Obstruction with infection: call for urgent decompression. [30]\n\n**All tests normal**\n- Every ordered test is normal and the patient is well (normal exam, walking, pain controlled): open [Negative Workup — Observe or Discharge](#/node/bp-negative) for discharge criteria, return precautions and the Low Back Pain consult.',
        citation: [4, 6, 8, 11, 12, 13, 16, 17, 18, 20, 25, 26, 27, 28, 29, 30, 31, 33, 34, 35, 36, 38, 40, 41, 42, 45, 46, 49, 51, 53, 55, 56, 57, 58, 59, 61, 63, 64, 66, 70, 75, 76, 77, 78],
        next: 'bp-triage',
        calculatorLinks: [{ kind: 'tree', id: 'back-pain-hub', node: 'bp-negative', label: 'All tests normal: observe or discharge' }],
    },
    {
        id: 'bp-negative',
        type: 'result',
        module: 2,
        title: 'Negative Workup — Observe or Discharge',
        body: '**Muscle strain or simple low back pain?** Open [Low Back Pain](#/tree/low-back-pain) for treatment and discharge instructions.\n\n**Observe**\n- Pain prevents walking or a reliable exam.\n- MRI, CT or blood tests are pending.\n- A red flag is unresolved.\n\n**Discharge only when**\n- Vitals are normal.\n- The neurologic exam is normal or at baseline.\n- There are no bladder, bowel or saddle symptoms.\n- The patient walks at baseline.\n- Pain is controlled.\n- No infection, vascular, fracture or cancer concern remains.\n\n**Return precautions**\nReturn now for trouble passing urine, loss of bladder or bowel control, numbness around the genitals or buttocks, new or worsening leg weakness, inability to walk, fever, fainting, new chest or abdominal pain, or severe pain that is getting worse.\n\n**Follow-up**\n- Stay active as tolerated and avoid bed rest.\n- Use heat, and an NSAID if safe [2] [37].\n- Arrange primary care follow-up, sooner if there is leg pain or numbness.\n- Reassess for imaging if there is little or no improvement after about 6 weeks of treatment [36].',
        recommendation: 'Observe if anything is unresolved. Discharge only when every discharge criterion is met, with return precautions and primary care follow-up.',
        citation: [1, 2, 4, 11, 36, 37],
        safetyLevel: 'warning',
        confidence: 'recommended',
    },
    // ============================================================
    // Module 3: Rule In / Rule Out
    // ============================================================
    {
        id: 'bp-triage',
        type: 'question',
        module: 3,
        title: 'Diagnosis List — Pick the Group to Work Up',
        body: 'Pick the group that fits. More than one can apply.',
        options: [
            { label: 'Cauda equina or conus features', description: 'Retention, saddle numbness, leg weakness, sensory level', next: 'bp-cauda', urgency: 'critical' },
            { label: 'Spine infection', description: 'Epidural abscess, vertebral osteomyelitis', next: 'bp-spine-infection', urgency: 'critical' },
            { label: 'AAA or aortic dissection', description: 'Abrupt severe pain, syncope, hypotension, pulse deficit, bleeding on an anticoagulant', next: 'bp-aaa-dissection', urgency: 'critical' },
            { label: 'Fracture, cancer or metastatic cord compression', description: 'Trauma, steroids, osteoporosis, cancer, night pain', next: 'bp-fracture-cancer', urgency: 'urgent' },
            { label: 'Kidney or urinary', description: 'Flank pain, fever, urinary symptoms, colic', next: 'bp-renal', urgency: 'urgent' },
            { label: 'Chest, abdomen or pelvis features', description: 'Possible pregnancy, chest symptoms, upper abdominal or pelvic pain', next: 'bp-ddx', urgency: 'urgent' },
            { label: 'Radiculopathy or mechanical pattern', description: 'Movement-related or one-sided leg pain, no red flags', next: 'bp-radiculopathy' },
            { label: 'Screen the time-critical features', description: 'Unsure which dangerous group fits', next: 'bp-exclusions', urgency: 'critical' },
            { label: 'None of these fit, stable: well-appearing, no red flags', description: 'Observe or discharge criteria', next: 'bp-negative' },
        ],
        citation: [1, 4, 6, 8, 11],
        safetyLevel: 'critical',
    },
    {
        id: 'bp-exclusions',
        type: 'question',
        module: 3,
        title: 'Time-Critical Exclusions - Pick the Best Fit',
        body: 'Choose the most dangerous diagnosis that fits. Do not start with "sciatica" until these are screened.',
        options: [
            { label: 'Urinary retention/incontinence, saddle symptoms, bilateral sciatica, progressive leg weakness', description: 'Cauda equina / conus medullaris', next: 'bp-cauda', urgency: 'critical' },
            { label: 'Fever, IVDU, diabetes, immunosuppression, recent bacteremia/procedure, focal spine tenderness', description: 'SEA / vertebral osteomyelitis / discitis', next: 'bp-spine-infection', urgency: 'critical' },
            { label: 'Older vascular risk, abrupt severe back/abdominal pain, syncope, hypotension, pulse deficit', description: 'AAA rupture/leak or aortic dissection', next: 'bp-aaa-dissection', urgency: 'critical' },
            { label: 'Trauma, osteoporosis, chronic steroids, cancer, weight loss, night pain', description: 'Fracture / malignancy / metastatic cord compression', next: 'bp-fracture-cancer', urgency: 'urgent' },
            { label: 'Flank pain, fever, urinary symptoms, stone-like colic, solitary kidney, pregnancy', description: 'Renal/urinary or intra-abdominal mimic', next: 'bp-renal', urgency: 'urgent' },
            { label: 'Ascending weakness, reduced reflexes, sensory level, or sudden spine pain then weakness', description: 'Guillain-Barré / transverse myelitis / cord infarction / epidural hematoma', next: 'bp-cauda', urgency: 'critical' },
            { label: 'Anticoagulant or femoral procedure, with back, flank or groin pain and falling hemoglobin or hypotension', description: 'Retroperitoneal hematoma', next: 'bp-aaa-dissection', urgency: 'critical' },
            { label: 'Possible pregnancy with low back or pelvic pain, bleeding or syncope', description: 'Ectopic pregnancy', next: 'bp-ddx', urgency: 'critical' },
            { label: 'Upper back pain with breathlessness, tachycardia, low oxygen, sweating or exertion', description: 'Pulmonary embolism / acute coronary syndrome', next: 'bp-ddx', urgency: 'critical' },
            { label: 'Unilateral radicular pain, positive straight-leg, no red flags, normal strength/bladder', description: 'Radiculopathy / mechanical pattern', next: 'bp-radiculopathy' },
            { label: 'None of these fit', description: 'Initial treatment and reassess', next: 'bp-rescue' },
        ],
        citation: [1, 4, 5, 6, 7, 8, 9, 11, 13, 14, 29, 35, 38, 39, 41, 47, 52, 59],
        summary: 'Screen cord, spine infection, aorta, bleeding, fracture, cancer, kidney, pregnancy and chest causes first.',
        safetyLevel: 'critical',
    },
    {
        id: 'bp-cauda',
        type: 'result',
        module: 3,
        title: 'Cauda Equina / Conus Medullaris',
        body: 'Open [Cauda Equina Syndrome](#/tree/cauda-equina).\n\n**Order emergency MRI of the lumbosacral spine now** for suspected cauda equina [4] [25].\n\n**Next 5 minutes:** bladder scan/PVR, focused sacral exam when feasible, leg motor/reflex/sensation exam, emergency MRI lumbar spine (whole spine if the level is unclear or cancer is suspected) [68], early spine/neurosurgery call if symptoms fit.\n\n**Red flags:** urinary retention or new overflow incontinence, saddle anesthesia, bilateral sciatica, progressive bilateral leg weakness, fecal incontinence, severe neurologic deficit.\n\n**Pitfall:** pain may be improving while bladder/neurologic injury is worsening. Do not reassure based on pain response.\n\n**Other causes of weakness**\n- Ascending weakness, reduced reflexes: [Guillain-Barré](#/tree/guillain-barre); lumbar puncture and vital capacity [38] [70].\n- Sensory level and bladder trouble over hours to days: [Transverse Myelitis](#/tree/transverse-myelitis); MRI with contrast, then lumbar puncture [39] [40].\n- Acute pain with rapid weakness: spinal cord infarction; diffusion-weighted MRI [35].\n- Sudden pain then weakness, especially on an anticoagulant: epidural hematoma; emergency MRI [29] and [Anticoagulation Reversal](#/tree/anticoag-reversal) if anticoagulated.\n\nWhen every ordered test is normal and the patient is well, go to the [negative workup](#/node/bp-negative).',
        recommendation: 'Suspected cauda equina needs emergency MRI and spine pathway.',
        citation: [1, 4, 5, 25, 29, 35, 38, 39, 40, 68, 70],
        safetyLevel: 'critical',
        confidence: 'definitive',
    },
    {
        id: 'bp-spine-infection',
        type: 'result',
        module: 3,
        title: 'Spinal Epidural Abscess / Vertebral Osteomyelitis',
        body: 'Open [Low Back Pain Decision Support](#/tree/low-back-pain) and work up for spine infection.\n\n**Next 5 minutes:** neuro exam, ESR/CRP, two sets of blood cultures [67], MRI spine with and without contrast; consider whole-spine MRI when symptoms do not localize or risk is high. Antibiotics after cultures when stable; do not delay antibiotics for sepsis or neurologic deficit.\n\n**Pitfall:** the classic triad is insensitive. No fever does not clear SEA.\n\nWhen every ordered test is normal and the patient is well, go to the [negative workup](#/node/bp-negative).\n\nFull consult: [Spinal Epidural Abscess & Osteomyelitis](#/tree/spinal-epidural-abscess).',
        recommendation: 'MRI is the key diagnostic test when spine infection is plausible.',
        citation: [1, 6, 7, 12, 67],
        safetyLevel: 'critical',
        confidence: 'recommended',
    },
    {
        id: 'bp-aaa-dissection',
        type: 'result',
        module: 3,
        title: 'AAA / Aortic Dissection Back-Pain Variant',
        body: 'Open [Aortic Aneurysm ED Management](#/tree/aortic-aneurysm) or [Aortic Dissection](#/tree/aortic-dissection).\n\n**Suspected aortic dissection, including a pulse deficit in a leg: order CT angiography of chest, abdomen and pelvis now** [8] [17].\n\n**Next 5 minutes:** two large-bore IVs, type and screen, or activate massive transfusion if unstable, bedside aorta ultrasound if rapid and available, CTA chest/abdomen/pelvis when stable, vascular/cardiothoracic surgery early. For dissection, impulse control before vasodilator when perfusing.\n\n**Pitfall:** do not anchor on musculoskeletal pain in an older vascular-risk patient with syncope, hypotension, abdominal pain, pulse deficit, or abrupt maximal pain.\n\n**Retroperitoneal hematoma:** on an anticoagulant or after a femoral procedure, with falling hemoglobin or hypotension, get CT of abdomen and pelvis, with CT angiography if active bleeding is suspected [41]. Open [Anticoagulation Reversal](#/tree/anticoag-reversal) if anticoagulated.\n\nWhen every ordered test is normal and the patient is well, go to the [negative workup](#/node/bp-negative).',
        recommendation: 'Vascular back pain is a resuscitation diagnosis. Image and consult early.',
        citation: [8, 17, 41],
        safetyLevel: 'critical',
        confidence: 'definitive',
    },
    {
        id: 'bp-fracture-cancer',
        type: 'result',
        module: 3,
        title: 'Fracture / Malignancy / Metastatic Cord Compression',
        body: 'Open [Low Back Pain Decision Support](#/tree/low-back-pain).\n\n**Next 5 minutes:** neuro exam, pain control, CT or radiographs for trauma/fracture by risk, MRI when cancer with neurologic symptoms, severe progressive pain, suspected cord/cauda compression, or epidural disease; order an emergency MRI of the whole spine when metastatic cord compression is suspected [68]. For suspected metastatic cord compression with a neurologic deficit, give dexamethasone now unless contraindicated; do not wait for MRI [73]. Dose and next steps: [Oncological Emergencies](#/tree/oncological-emergencies).\n\n**Pitfall:** new severe back pain in a cancer patient is malignant spinal disease until reasonably excluded.\n\nWhen every ordered test is normal and the patient is well, go to the [negative workup](#/node/bp-negative).',
        recommendation: 'Cancer, fracture risk, or neuro findings should trigger imaging beyond routine mechanical back pain care.',
        citation: [1, 9, 11, 68, 73],
        safetyLevel: 'critical',
        confidence: 'recommended',
    },
    {
        id: 'bp-renal',
        type: 'result',
        module: 3,
        title: 'Renal / Urinary / Intra-Abdominal Mimic',
        body: 'Open [Adult UTI](#/tree/adult-uti), [Renal Colic](#/tree/renal-colic) or [Urinary Retention](#/tree/urinary-retention) when those fit.\n\n**Suspected ureteral stone:** order an ultrasound (POCUS) of the kidneys, then non-contrast CT of abdomen and pelvis to confirm the stone (ultrasound first in pregnancy) [30] [13].\n\n**Next 5 minutes:** UA, pregnancy test when applicable, renal function, bedside bladder scan if retention, CT/ultrasound strategy for stone/obstruction/pyelo complication by risk; fever or signs of infection with an obstructing stone needs immediate imaging and an urgent urology call for decompression [71]. Reconsider abdominal pathology when pain is not reproducible/mechanical or vitals are abnormal.\n\n**Pitfall:** flank/back pain plus fever, solitary kidney, AKI, pregnancy, uncontrolled pain/vomiting, or sepsis physiology is not simple outpatient back pain.\n\nWhen every ordered test is normal and the patient is well, go to the [negative workup](#/node/bp-negative).',
        recommendation: 'Treat renal/urinary mimics by obstruction, infection severity, pregnancy, and renal risk.',
        citation: [13, 14, 30, 71],
        safetyLevel: 'warning',
        confidence: 'recommended',
    },
    {
        id: 'bp-radiculopathy',
        type: 'result',
        module: 3,
        title: 'Radiculopathy / Mechanical Pattern',
        body: 'Open [Low Back Pain Decision Support](#/tree/low-back-pain).\n\nOpen [L4/L5/S1 Radiculopathy Localization](#/info/bp-radic-localization) for the bedside dermatome/myotome/reflex map.\n\n**Next 5 minutes:** confirm no red flags, document motor/reflex/sensation, treat pain to enable mobility, avoid routine advanced imaging for uncomplicated acute low back pain/radiculopathy, encourage activity as tolerated.\n\n**Pitfall:** radicular pain does not equal cauda equina. Cauda requires bowel/bladder/saddle/progressive bilateral weakness screening every time.\n\nWhen every ordered test is normal and the patient is well, go to the [negative workup](#/node/bp-negative).',
        recommendation: 'Mechanical/radicular pain can be outpatient only after red flags and function are reassessed.',
        citation: [1, 2, 4, 5, 10, 11],
        safetyLevel: 'warning',
        confidence: 'recommended',
    },
    // ============================================================
    // Module 4: Rescue / Reassess
    // ============================================================
    {
        id: 'bp-rescue',
        type: 'info',
        module: 4,
        title: 'Initial Treatment and Reassess',
        body: '**Initial care when no dangerous cause has been found:**\n- Analgesia: acetaminophen, NSAID if safe, topical/local measures, muscle relaxer selectively; avoid routine opioids when alternatives work.\n- Neuro exam before and after analgesia: gait, strength, reflexes, sensation.\n- Bladder scan/PVR when urinary symptoms, severe bilateral symptoms, or cauda concern.\n- ESR/CRP when infection risk exists; normal labs do not overrule high clinical suspicion.\n- Encourage movement as tolerated; avoid prolonged bedrest instructions for uncomplicated mechanical pain.\n\n**Reassess in 30-60 minutes:** ability to stand/walk, neuro exam, bladder symptoms, pain control, vitals.',
        citation: [1, 2, 6, 7, 10, 11],
        next: 'bp-reassess',
        summary: 'Analgesia, repeat neuro/gait, PVR when indicated, ESR/CRP by infection risk, then reassess.',
        safetyLevel: 'warning',
    },
    {
        id: 'bp-reassess',
        type: 'question',
        module: 4,
        title: 'Reassess After Initial Treatment',
        body: 'Disposition depends on function and the repeat neurologic exam.',
        options: [
            { label: 'Worse, cannot walk, new neuro/bladder/fever/vascular feature', description: 'Return to time-critical exclusions', next: 'bp-exclusions', urgency: 'critical' },
            { label: 'Persistent severe pain or red-flag uncertainty', description: 'Use imaging strategy', next: 'bp-imaging' },
            { label: 'Improved, ambulatory, no red flags, stable exam', description: 'Disposition checklist', next: 'bp-disposition' },
        ],
        citation: [1, 2, 4, 11],
        summary: 'New neuro/bladder/fever/vascular features reset the workup.',
    },
    // ============================================================
    // Module 5: Imaging
    // ============================================================
    {
        id: 'bp-imaging',
        type: 'info',
        module: 5,
        title: 'Imaging Decision',
        body: '**Image by suspected emergency:**\n- **MRI lumbar spine:** cauda equina or conus features, or a progressive deficit that localizes to the lumbosacral roots.\n- **MRI whole spine:** suspected malignant cord compression, cancer with neurologic signs, or a deficit with an unclear level [68].\n- **MRI with contrast / whole spine:** infection, malignancy, nonlocalizing spinal infection symptoms.\n- **CTA chest/abdomen/pelvis:** suspected aortic dissection or AAA rupture when stable enough for CT; if unstable with an aneurysm on ultrasound, call vascular surgery without waiting for CT.\n- **Bedside aorta ultrasound:** rapid screen for AAA in older vascular-risk patients; do not let a limited scan delay CTA/surgery when unstable.\n- **CT/radiographs:** trauma or compression fracture risk.\n- **No routine imaging:** uncomplicated acute low back pain or radiculopathy without red flags.\n\nImage because the result changes management, not because the pain is severe.',
        citation: [1, 4, 5, 6, 8, 9, 12, 13, 14, 68],
        next: 'bp-disposition',
        summary: 'MRI for cauda/infection/cancer/neuro, CTA/US for aorta, CT/XR for fracture, no imaging for uncomplicated mechanical pain.',
        safetyLevel: 'warning',
    },
    // ============================================================
    // Module 6: Disposition
    // ============================================================
    {
        id: 'bp-disposition',
        type: 'question',
        module: 6,
        title: 'Disposition',
        body: 'Disposition follows neurologic safety, infection/vascular risk, mobility, and pain control.',
        options: [
            { label: 'Cauda/SEA/aorta/fracture/cancer/neuro deficit/unstable vitals', description: 'Admit/transfer/specialty pathway', next: 'bp-dispo-admit', urgency: 'critical' },
            { label: 'Persistent severe pain, equivocal red flags, pending MRI/CTA/labs', description: 'Observe/admit', next: 'bp-dispo-observe' },
            { label: 'Mechanical pattern, ambulatory, no red flags, safe follow-up', description: 'Discharge checklist', next: 'bp-dispo-discharge' },
        ],
        citation: [1, 4, 6, 8, 11],
        summary: 'Danger signs admit; uncertainty observes; uncomplicated mechanical pain discharges after function and red flags are checked.',
    },
    {
        id: 'bp-dispo-admit',
        type: 'result',
        module: 6,
        title: 'Admit / Transfer / Specialty Pathway',
        body: 'Admit/transfer for cauda/conus symptoms, progressive neurologic deficit, suspected or confirmed SEA/NVO, sepsis, AAA/dissection, unstable vitals, fracture needing intervention, malignancy/cord compression concern, inability to ambulate safely, urinary retention with neurologic concern, or pain requiring inpatient control.',
        recommendation: 'Admit or transfer when the diagnosis threatens neurologic function, vascular survival, infection control, or safe mobility.',
        citation: [1, 4, 5, 6, 7, 8, 9, 12],
        safetyLevel: 'critical',
        confidence: 'definitive',
    },
    {
        id: 'bp-dispo-observe',
        type: 'result',
        module: 6,
        title: 'Observation / Serial Exam',
        body: 'Observe when MRI/CTA/labs are pending, pain prevents a reliable exam or ambulation test, symptoms are evolving, infection risk is moderate with unclear labs, or social support/transport is unsafe after treatment.\n\nWhen every ordered test is normal and the patient is well, go to the [negative workup](#/node/bp-negative).',
        recommendation: 'Observation is for serial neuro/gait/vitals and completion of targeted testing.',
        citation: [1, 2, 4, 7, 11],
        safetyLevel: 'warning',
        confidence: 'recommended',
    },
    {
        id: 'bp-dispo-discharge',
        type: 'result',
        module: 6,
        title: 'Discharge Checklist',
        body: 'Discharge only when: no red flags, normal or baseline neuro exam, no bowel/bladder/saddle symptoms, ambulatory or baseline mobility restored, pain controlled enough for function, no infection/vascular/trauma/cancer concern, and follow-up is realistic.\n\n**Return precautions:** urinary retention/incontinence, saddle numbness, leg weakness, inability to walk, fever, worsening severe pain, abdominal pain/syncope, new numbness, cancer red flags, or uncontrolled vomiting/pain.\n\nWhen every ordered test is normal and the patient is well, go to the [negative workup](#/node/bp-negative).',
        recommendation: 'Document red-flag screen, repeat neuro/gait exam, and explicit cauda/infection/vascular return precautions.',
        citation: [1, 2, 4, 5, 11],
        next: 'bp-negative',
        safetyLevel: 'warning',
        confidence: 'recommended',
    },
];
export const BACK_PAIN_HUB_NODE_COUNT = BACK_PAIN_HUB_NODES.length;
export const BACK_PAIN_HUB_MODULE_LABELS = [
    'Sick Check',
    'Ask & Differential',
    'Rule In / Rule Out',
    'Rescue / Reassess',
    'Imaging',
    'Disposition',
];
export const BACK_PAIN_HUB_CITATIONS = [
    { num: 1, text: 'Expert Panel on Neurological Imaging; Hutchins TA, Peckham M, Shah LM, Parsons MS, et al. ACR Appropriateness Criteria Low Back Pain: 2021 Update. J Am Coll Radiol. 2021;18(11S):S361-S379. doi:10.1016/j.jacr.2021.08.002. PMID: 34794594' },
    { num: 2, text: 'Qaseem A, Wilt TJ, McLean RM, Forciea MA; Clinical Guidelines Committee of the American College of Physicians. Noninvasive treatments for acute, subacute, and chronic low back pain: a clinical practice guideline from the American College of Physicians. Ann Intern Med. 2017;166(7):514-530. doi:10.7326/M16-2367. PMID: 28192789' },
    { num: 3, text: 'SUPERSEDED - replaced by reference 11 (AAFP 2025 review). Casazza BA. Diagnosis and treatment of acute low back pain. Am Fam Physician. 2012;85(4):343-350. PMID: 22335313' },
    { num: 4, text: 'Lavy C, James A, Wilson-MacDonald J, Fairbank J. Cauda equina syndrome. BMJ. 2009;338:b936. doi:10.1136/bmj.b936. PMID: 19336488' },
    { num: 5, text: 'Todd NV. Guidelines for cauda equina syndrome. Red flags and white flags. Systematic review and implications for triage. Br J Neurosurg. 2017;31(3):336-339. doi:10.1080/02688697.2017.1297364. PMID: 28637110' },
    { num: 6, text: 'Berbari EF, Kanj SS, Kowalski TJ, et al. 2015 Infectious Diseases Society of America (IDSA) clinical practice guidelines for the diagnosis and treatment of native vertebral osteomyelitis in adults. Clin Infect Dis. 2015;61(6):e26-e46. doi:10.1093/cid/civ482. PMID: 26229122' },
    { num: 7, text: 'Davis DP, Wold RM, Patel RJ, et al. The clinical presentation and impact of diagnostic delays on emergency department patients with spinal epidural abscess. J Emerg Med. 2004;26(3):285-291. doi:10.1016/j.jemermed.2003.11.013. PMID: 15028325' },
    { num: 8, text: 'Isselbacher EM, Preventza O, Hamilton Black J, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation. 2022;146(24):e334-e482. doi:10.1161/CIR.0000000000001106' },
    { num: 9, text: 'Cole JS, Patchell RA. Metastatic epidural spinal cord compression. Lancet Neurol. 2008;7(5):459-466. doi:10.1016/S1474-4422(08)70089-9. PMID: 18420159' },
    { num: 10, text: 'Chou R, Deyo R, Friedly J, et al. Systemic pharmacologic therapies for low back pain: a systematic review for an American College of Physicians clinical practice guideline. Ann Intern Med. 2017;166(7):480-492. doi:10.7326/M16-2458. PMID: 28192790' },
    { num: 11, text: 'Earwood JS, Doles NA, Russell RS. Acute low back pain: diagnosis and management. Am Fam Physician. 2025;112(5):526-536C. https://www.aafp.org/pubs/afp/issues/2025/1100/acute-low-back-pain.html' },
    { num: 12, text: 'Tande AJ, Currier BL, Osmon DR. Spinal epidural abscess. N Engl J Med. 2026;394(16):1621-1633. doi:10.1056/NEJMra2412728' },
    { num: 13, text: 'Expert Panel on Urological Imaging; Gupta RT, Kalisz K, Khatri G, et al. ACR Appropriateness Criteria Acute Onset Flank Pain-Suspicion of Stone Disease (Urolithiasis). J Am Coll Radiol. 2023;20(11S):S315-S328. doi:10.1016/j.jacr.2023.08.020' },
    { num: 14, text: 'Expert Panel on Urological Imaging; Smith AD, Nikolaidis P, Khatri G, et al. ACR Appropriateness Criteria Acute Pyelonephritis: 2022 Update. J Am Coll Radiol. 2022;19(11S):S224-S239. doi:10.1016/j.jacr.2022.09.017' },
    { num: 15, text: 'Initial signs in patients with ruptured abdominal aortic aneurysms: time for an expanded triad? https://pmc.ncbi.nlm.nih.gov/articles/PMC11421174/' },
    { num: 16, text: 'Prospective study of accuracy and outcome of emergency ultrasound for abdominal aortic aneurysm over two years. https://pubmed.ncbi.nlm.nih.gov/12896888/' },
    { num: 17, text: 'The International Registry of Acute Aortic Dissection (IRAD): new insights into an old disease. https://pubmed.ncbi.nlm.nih.gov/10685714/' },
    { num: 18, text: 'Diagnostic Accuracy of the Aortic Dissection Detection Risk Score Plus D-Dimer for Acute Aortic Syndromes: The ADvISED Prospective Multicenter Study. https://pubmed.ncbi.nlm.nih.gov/29030346/' },
    { num: 19, text: 'The clinical presentation and impact of diagnostic delays on emergency department patients with spinal epidural abscess. https://pubmed.ncbi.nlm.nih.gov/15028325/' },
    { num: 20, text: 'Diagnostic Delays Are Common, and Classic Presentations Are Rare in Spinal Epidural Abscess. https://pmc.ncbi.nlm.nih.gov/articles/PMC12208084/' },
    { num: 21, text: 'Spondylodiscitis-a cohort analysis of its identification and management. https://pubmed.ncbi.nlm.nih.gov/36539530/' },
    { num: 22, text: 'The diagnostic value of (18)F-FDG-PET/CT and MRI in suspected vertebral osteomyelitis - a prospective study. https://pubmed.ncbi.nlm.nih.gov/29256136/' },
    { num: 23, text: 'Spondylodiscitis of the thoraco-lumbar spine: diagnostic performance of dual-energy CT vs MRI. https://pubmed.ncbi.nlm.nih.gov/39499300/' },
    { num: 24, text: 'Back pain "red flags": which are most predictive of serious pathology in the Emergency Department? https://pubmed.ncbi.nlm.nih.gov/32495276/' },
    { num: 25, text: 'Out of hours magnetic resonance imaging for suspected cauda equina syndrome: lessons from a comparative study across two centres. https://pubmed.ncbi.nlm.nih.gov/33645281/' },
    { num: 26, text: 'A prospective study of the role of bladder scanning and post-void residual volume measurement in improving diagnostic accuracy of cauda equina syndrome. https://pubmed.ncbi.nlm.nih.gov/32475252/' },
    { num: 27, text: 'Don\'t wait for a sensory level--listen to the symptoms: a prospective audit of the delays in diagnosis of malignant cord compression. https://pubmed.ncbi.nlm.nih.gov/12512970/' },
    { num: 28, text: 'MRI in the diagnosis and treatment of suspected malignant spinal cord compression. https://pubmed.ncbi.nlm.nih.gov/11227772/' },
    { num: 29, text: 'Spontaneous Spinal Epidural Hematoma: A Retrospective Study on Prognostic Factors and Review of the Literature. https://pubmed.ncbi.nlm.nih.gov/26064145/' },
    { num: 30, text: 'EAU Guidelines on Urolithiasis. https://uroweb.org/guidelines/urolithiasis/chapter/guidelines' },
    { num: 31, text: 'EAU Guidelines on Urological Infections. https://uroweb.org/guidelines/urological-infections/chapter/the-guideline' },
    { num: 32, text: 'Prevalence of and screening for serious spinal pathology in patients presenting to primary care settings with acute low back pain. https://pubmed.ncbi.nlm.nih.gov/19790051/' },
    { num: 33, text: 'Prospective validation of computed tomographic screening of the thoracolumbar spine in trauma. https://pubmed.ncbi.nlm.nih.gov/12913630/' },
    { num: 34, text: '[Psoas abscesses. An up-dated perspective]. https://pubmed.ncbi.nlm.nih.gov/16762257/' },
    { num: 35, text: 'Long-term Outcomes After Periprocedural and Spontaneous Spinal Cord Infarctions. https://pmc.ncbi.nlm.nih.gov/articles/PMC10351548/' },
    { num: 36, text: 'ACR Appropriateness Criteria® Low Back Pain: 2021 Update. https://pubmed.ncbi.nlm.nih.gov/34794594/' },
    { num: 37, text: 'Noninvasive Treatments for Acute, Subacute, and Chronic Low Back Pain: A Clinical Practice Guideline From the American College of Physicians. https://pubmed.ncbi.nlm.nih.gov/28192789/' },
    { num: 38, text: 'Diagnosis and management of Guillain–Barré syndrome in ten steps. https://pmc.ncbi.nlm.nih.gov/articles/PMC6821638/' },
    { num: 39, text: 'Comparison between MRI-negative and positive results and the predictors for a poor prognosis in patients with idiopathic acute transverse myelitis. https://pmc.ncbi.nlm.nih.gov/articles/PMC11218061/' },
    { num: 40, text: 'Clinical insights for early detection of acute transverse myelitis in the emergency department. https://pmc.ncbi.nlm.nih.gov/articles/PMC5052857/' },
    { num: 41, text: 'Spontaneous Retroperitoneal Hematoma Treated with Percutaneous Transarterial Embolization in COVID-19 Era: Diagnostic Findings and Procedural Outcome. https://pmc.ncbi.nlm.nih.gov/articles/PMC9149958/' },
    { num: 42, text: 'Guidelines on the diagnosis and management of multiple myeloma treatment: Associação Brasileira de Hematologia e Hemoterapia e Terapia Celular Project guidelines: Associação Médica Brasileira - 2012. https://pmc.ncbi.nlm.nih.gov/articles/PMC3728136/' },
    { num: 43, text: 'Patterns of Treatment Delay in Patients with Symptomatic Metastatic Epidural Spinal Cord Compression. https://pmc.ncbi.nlm.nih.gov/articles/PMC11852822/' },
    { num: 44, text: 'The use of red flags during the referral chain of patients surgically treated for symptomatic spinal metastases. https://pmc.ncbi.nlm.nih.gov/articles/PMC10180360/' },
    { num: 45, text: 'Diagnostic accuracy of imaging modalities for detection of spinal metastases: a systematic review and meta-analysis. https://pmc.ncbi.nlm.nih.gov/articles/PMC12033096/' },
    { num: 46, text: 'Predictors of renal infarction in patients presenting to the emergency department with flank pain: A retrospective observational study. https://pmc.ncbi.nlm.nih.gov/articles/PMC8651137/' },
    { num: 47, text: 'Sensitivity, Specificity, and Sex Differences in Symptoms Reported on the 13-Item Acute Coronary Syndrome Checklist. https://pmc.ncbi.nlm.nih.gov/articles/PMC4187491/' },
    { num: 48, text: 'Sex Differences in Symptom Presentation in Acute Coronary Syndromes: A Systematic Review and Meta-analysis. https://pmc.ncbi.nlm.nih.gov/articles/PMC7428564/' },
    { num: 49, text: 'Development of the first Iranian clinical practice guidelines for the diagnosis, treatment, and secondary prevention of acute coronary syndrome. https://pmc.ncbi.nlm.nih.gov/articles/PMC11376720/' },
    { num: 50, text: 'American College of Gastroenterology Guidelines: Management of Acute Pancreatitis. https://pmc.ncbi.nlm.nih.gov/articles/PMC13221274/' },
    { num: 51, text: '2019 WSES guidelines for the management of severe acute pancreatitis. https://pmc.ncbi.nlm.nih.gov/articles/PMC6567462/' },
    { num: 52, text: 'Analysis of ectopic pregnancies admitted to emergency department. https://pmc.ncbi.nlm.nih.gov/articles/PMC4882212/' },
    { num: 53, text: 'Methotrexate Use in the Management of Ectopic Pregnancies: A Retrospective Study. https://pmc.ncbi.nlm.nih.gov/articles/PMC12665288/' },
    { num: 54, text: 'Abdominal Symptoms and Incident Gallstones in a Population Unaware of Gallstone Status. https://pmc.ncbi.nlm.nih.gov/articles/PMC4967696/' },
    { num: 55, text: '2020 World Society of Emergency Surgery updated guidelines for the diagnosis and treatment of acute calculus cholecystitis. https://pmc.ncbi.nlm.nih.gov/articles/PMC7643471/' },
    { num: 56, text: 'Pelvic Inflammatory Disease (PID), CDC STI Treatment Guidelines, 2021. https://www.cdc.gov/std/treatment-guidelines/pid.htm' },
    { num: 57, text: 'CAPPRIC Study—Characterization of Community-Acquired Pneumonia in Spanish Adults Managed in Primary Care Settings. https://pmc.ncbi.nlm.nih.gov/articles/PMC7997465/' },
    { num: 58, text: 'Accuracy of Lung Ultrasonography versus Chest Radiography for the Diagnosis of Adult Community-Acquired Pneumonia: Review of the Literature and Meta-Analysis. https://pmc.ncbi.nlm.nih.gov/articles/PMC4479467/' },
    { num: 59, text: 'YEARS clinical decision rule for diagnosing pulmonary embolism: a prospective diagnostic cohort follow-up study in primary care. https://pmc.ncbi.nlm.nih.gov/articles/PMC11800211/' },
    { num: 60, text: 'Identifying patients with axial spondyloarthritis in primary care: how useful are items indicative of inflammatory back pain? https://pmc.ncbi.nlm.nih.gov/articles/PMC3171105/' },
    { num: 61, text: 'External Validation of a Referral Rule for Axial Spondyloarthritis in Primary Care Patients with Chronic Low Back Pain. https://pmc.ncbi.nlm.nih.gov/articles/PMC4511700/' },
    { num: 62, text: 'Clinical Features of Shingles (Herpes Zoster). https://www.cdc.gov/shingles/hcp/clinical-signs/index.html' },
    { num: 63, text: 'Laboratory Testing for Varicella-Zoster Virus (VZV). https://www.cdc.gov/chickenpox/php/laboratories/index.html' },
    { num: 64, text: 'The Essence of Clinical Practice Guidelines for Lumbar Spinal Stenosis, 2021: 2. Diagnosis and Evaluation. https://pmc.ncbi.nlm.nih.gov/articles/PMC10447202/' },
    { num: 65, text: 'Pain Site Frequency and Location in Sickle Cell Disease: the PiSCES Project. https://pmc.ncbi.nlm.nih.gov/articles/PMC2771372/' },
    { num: 66, text: 'Guidelines on neonatal screening and painful vaso-occlusive crisis in sickle cell disease: Associação Brasileira de Hematologia, Hemoterapia e Terapia Celular: Project guidelines: Associação Médica Brasileira. https://pmc.ncbi.nlm.nih.gov/articles/PMC4877615/' },
    { num: 67, text: '2015 IDSA Clinical Practice Guidelines for the Diagnosis and Treatment of Native Vertebral Osteomyelitis in Adults. https://www.idsociety.org/practice-guideline/vertebral-osteomyelitis/' },
    { num: 68, text: 'MRI in the diagnosis and treatment of suspected malignant spinal cord compression. https://pubmed.ncbi.nlm.nih.gov/11227772/' },
    { num: 69, text: 'Don\'t wait for a sensory level--listen to the symptoms: a prospective audit of the delays in diagnosis of malignant cord compression. https://pubmed.ncbi.nlm.nih.gov/12512970/' },
    { num: 70, text: 'Diagnosis and management of Guillain-Barré syndrome in ten steps (Leonhard et al., Nat Rev Neurol 2019). https://pmc.ncbi.nlm.nih.gov/articles/PMC6821638/' },
    { num: 71, text: 'EAU Guidelines on Urolithiasis. https://uroweb.org/guidelines/urolithiasis/chapter/guidelines' },
    { num: 72, text: 'Spontaneous Retroperitoneal Hematoma Treated with Percutaneous Transarterial Embolization in COVID-19 Era: Diagnostic Findings and Procedural Outcome. https://pmc.ncbi.nlm.nih.gov/articles/PMC9149958/' },
    { num: 73, text: 'A 2011 updated systematic review and clinical practice guideline for the management of malignant extradural spinal cord compression. https://pubmed.ncbi.nlm.nih.gov/22420969/' },
    { num: 74, text: 'Ovarian torsion: A retrospective case series at a tertiary care center emergency department. https://pmc.ncbi.nlm.nih.gov/articles/PMC10917280/' },
    { num: 75, text: 'Adnexal Torsion in Adolescents: ACOG Committee Opinion No, 783. https://pubmed.ncbi.nlm.nih.gov/31348225/' },
    { num: 76, text: 'Perforated and bleeding peptic ulcer: WSES guidelines. https://pmc.ncbi.nlm.nih.gov/articles/PMC6947898/' },
    { num: 77, text: 'Misdiagnosis of ruptured abdominal aortic aneurysm: systematic review and meta-analysis. https://pubmed.ncbi.nlm.nih.gov/25101588/' },
    { num: 78, text: 'Emergency department management of dangerous back pain in children. https://pubmed.ncbi.nlm.nih.gov/36961241/' },
];
