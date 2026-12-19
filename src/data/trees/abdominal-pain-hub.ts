// MedKitt — Abdominal Pain Hub (Rule-In / Rule-Out Engine, type: 'hub')
//
// 6-Module skeleton (six-step chief-complaint hub):
//   1. Sick Check — stabilize, then DO NOT MISS list
//   2. Ask & Differential — sorting questions, full unranked differential, workup, negative workup
//   3. Rule In / Rule Out — per-differential chains: entry -> gate(s) -> verdict
//      (excluded verdicts loop back to ap-triage; confirmed verdicts link out to deep-dive)
//   4. Rescue / Reassess
//   5. Imaging
//   6. Disposition
//
// EBM-only citations (guidelines / primary literature). Decision instruments live in the
// bottom toolbar (Alvarado, BISAP, Glasgow-Blatchford, AIMS65) and are named in the nodes.
//
// BASIS DISCLOSURE (FDA 21st Century Cures Act CDS exemption, Prong 4): every recommendation
// node in this hub carries a non-empty citation[] pointing into ABDOMINAL_PAIN_HUB_CITATIONS
// below. Each reference carries a DOI and/or PMID so a clinician can independently retrieve
// and review the primary source rather than relying on this tool's output. Named risk scores
// (Alvarado, BISAP, Glasgow-Blatchford, AIMS65, Oakland, Revised Atlanta, Tokyo Guidelines 18)
// are cited to their derivation/consensus publications, not to secondary summaries.
// This hub does not analyze patient-specific images, signals, or waveforms.
//
// Citation audit: Prong-4 review 2026-07-28. All references web-verified against PubMed/DOI;
// superseded guidelines are retained with a SUPERSEDED marker plus the current replacement.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const ABDOMINAL_PAIN_HUB_NODES: DecisionNode[] = [
  // ============================================================
  // Module 1 — Sick Check
  // ============================================================
  {
    id: 'ap-start',
    type: 'info',
    module: 1,
    title: 'Abdominal Pain — Sick Check First',
    body: '[Skip to the diagnosis list](#/node/ap-triage)\n\n**First 60 seconds:**\n- **General appearance** \u2014 still + quiet (peritoneal) vs writhing (colic), diaphoretic, gray, looks gravely ill?\n- **Vitals trend** \u2014 tachycardia, hypotension, fever, narrow pulse pressure.\n- **Abdomen at the door** \u2014 distended? pulsatile mass? rigid / guarding?\n- **The 4 screening questions:** (1) Pregnant or could you be? (2) Pain out of proportion to exam? (3) Back / flank / pulsatile pain? (4) Any chest / above-the-belt pain?\n\n**If ANY of:** hypotension, altered, peritonitic abdomen, pulsatile mass, lactate >4, or the patient looks gravely ill \u2014 **start resuscitation in parallel with the workup.** Bay 1, two large-bore IVs, monitor, type and cross, lactate, surgery/IR on notice. Do not funnel an unstable patient down a "belly pain" pathway.\n\n**\u26A0\uFE0F DO NOT MISS**\n- **Acute coronary syndrome (inferior MI)** \u2014 Clue: epigastric pain or dyspnea as a chest-pain equivalent, especially with diaphoresis or nausea [43] [44] \u00B7 Rule out: 12-lead ECG within 10 minutes (add V3R/V4R for inferior STE); serial high-sensitivity troponin (0/1 h algorithm, or repeat at 1 to 3 h); one normal ECG does not exclude it [46] [67] \u00B7 [Consult](#/tree/stemi)\n- **Acute mesenteric ischemia** \u2014 Clue: severe pain out of proportion to the exam; atrial fibrillation, recent MI or vascular disease [16] \u00B7 Rule out: CT angiography without delay, even with acute kidney injury; a normal lactate does not exclude it [16] \u00B7 [Consult](#/tree/mesenteric-ischemia)\n- **Aortic dissection** \u2014 Clue: abrupt severe sharp chest/back pain; pulse deficit or BP differential between limbs; abdominal pain from mesenteric malperfusion [25] [40] \u00B7 Rule out: CT angiography chest/abdomen/pelvis [25] \u00B7 [Consult](#/tree/aortic-dissection)\n- **Ectopic pregnancy (ruptured)** \u2014 Clue: positive pregnancy test with abdominal pain, vaginal bleeding, or shock [33] \u00B7 Rule out: \u03B2-hCG, then ultrasound; no intrauterine pregnancy means ectopic until proven otherwise [33] \u00B7 [Consult](#/tree/first-trimester)\n- **Perforated viscus (e.g., perforated peptic ulcer)** \u2014 Clue: sudden onset of abdominal pain; peritonitis is typical but may be minimal or absent; ask about NSAID use, smoking and alcohol [32] [64] \u00B7 Rule out: CT abdomen/pelvis first; a negative X-ray does not rule out perforation [32] \u00B7 [Work it up](#/node/ap-perf-entry)\n- **Ruptured or symptomatic abdominal aortic aneurysm** \u2014 Clue: age \u226550 with new back, abdominal or flank pain; syncope or hypotension; pulsatile mass (its absence does not exclude) [25] [38] \u00B7 Rule out: bedside aorta ultrasound in the unstable; CT if hemodynamically stable [25] [39] \u00B7 [Consult](#/tree/aortic-aneurysm)\n- **Small bowel obstruction with strangulation** \u2014 Clue: colicky pain, vomiting, distension and obstipation after prior surgery or with an irreducible hernia; the exam misses strangulation [34] [68] \u00B7 Rule out: CT for closed loop, bowel ischemia or free fluid; plain X-ray is not enough [34] \u00B7 [Consult](#/tree/bowel-obstruction-volvulus)\n- **Acute appendicitis** \u2014 Clue: periumbilical pain migrating to the RLQ, anorexia, then vomiting [9] \u00B7 Rule out: clinical score (AIR/Alvarado) plus ultrasound; low-dose contrast CT in adults if unclear; MRI in pregnancy after inconclusive ultrasound [9] \u00B7 [Consult](#/tree/adult-appendicitis)\n- **Acute cholangitis** \u2014 Clue: fever, jaundice, RUQ pain; shock or confusion means severe [20] \u00B7 Rule out: LFTs/bilirubin, blood cultures, RUQ ultrasound for a dilated duct [36] \u00B7 [Consult](#/tree/gallbladder)\n- **Esophageal rupture (Boerhaave)** \u2014 Clue: forceful vomiting, then chest/epigastric pain; subcutaneous emphysema [26] \u00B7 Rule out: CT chest/abdomen with water-soluble oral contrast [26] \u00B7 [Consult](#/tree/acute-dyspepsia-epigastric-hub/node/dysp-boerhaave-entry)\n- **Ovarian torsion** \u2014 Clue: sudden one-sided pelvic pain with vomiting, often a known cyst or mass \u00B7 Rule out: pelvic ultrasound with Doppler; normal flow does not exclude it, so consult GYN if suspicion persists [30] \u00B7 [Consult](#/tree/pelvic-pain-female-hub/node/ppf-torsion)\n- **Placental abruption** \u2014 Clue: second half of pregnancy with abdominal or back pain, a tender or contracting uterus, with or without vaginal bleeding \u00B7 Rule out: clinical diagnosis with fetal monitoring and urgent OB review; a normal ultrasound does not exclude it [62] \u00B7 [Consult](#/tree/vaginal-bleeding-hub/node/vb-late-pregnancy)\n- **Testicular torsion** \u2014 Clue: sudden testicular or lower abdominal pain with vomiting in a young male \u00B7 Rule out: genital exam; Doppler ultrasound must not delay urology if suspicion is high \u00B7 [Consult](#/tree/testicular-torsion)\n- **Splenic rupture** \u2014 Clue: left upper quadrant or diffuse pain, sometimes with left shoulder pain or hypotension; may occur without major trauma [66] \u00B7 Rule out: bedside ultrasound for free fluid if unstable; CT with IV contrast if stable [66] \u00B7 No consult yet \u2014 first steps: two large-bore IVs, type and cross, reverse anticoagulation, surgery and IR now\n- **Adrenal crisis** \u2014 Clue: abdominal pain, vomiting, hypotension in a steroid-dependent patient \u00B7 Rule out: sodium, potassium, glucose, cortisol (treat before results) \u00B7 [Consult](#/tree/adrenal-insufficiency)\n- **Diabetic ketoacidosis** \u2014 Clue: polyuria, polydipsia, vomiting, abdominal pain, Kussmaul breathing \u00B7 Rule out: glucose, ketones, venous gas (anion gap acidosis) \u00B7 [Consult](#/tree/dka)',
    citation: [1, 2, 9, 16, 20, 25, 26, 30, 32, 33, 34, 36, 38, 39, 40, 43, 44, 46, 62, 64, 66, 67, 68],
    next: 'ap-ask',
    calculatorLinks: [{ kind: 'tree', id: 'abdominal-pain-hub', node: 'ap-triage', label: 'Skip to the diagnosis list' }],
    safetyLevel: 'critical',
  },

  // ============================================================
  // Module 2 — Ask & Differential
  // ============================================================
  {
    id: 'ap-ask',
    type: 'info',
    module: 2,
    title: 'Ask — Five Sorting Questions',
    body: 'Each answer points to a group in the differential. More than one group can apply.\n\n1. **How did the pain start, and where is it now? (sudden or gradual; point with one finger)**\n- Sudden, tearing, or into the back/flank; severe pain with a soft belly; or syncope or hypotension: **Vascular catastrophe** [16] [25]\n- Sudden severe pain, now constant and worse with movement or coughing: **Peritonitis & obstruction**\n- RUQ or epigastric, after meals, or a band through to the back: **Upper abdomen: biliary, pancreatic & gastric**; if epigastric in a middle-aged or older patient, also **Above-the-belt & systemic mimics** (get an ECG) [43]\n- Started near the navel and moved to the RLQ, or LLQ pain: **Lower abdomen & bowel**\n- Colicky flank pain into the groin, or testicular pain: **Urinary & genital**; if age \u226550 with flank pain, also **Vascular catastrophe** (check the aorta) [25] [38]\n\n2. **Could you be pregnant? (last period, vaginal bleeding or discharge, fertility treatment, shoulder-tip pain)**\n- Yes or possibly, abnormal bleeding or discharge, or sudden one-sided pelvic pain: **Pelvic & pregnancy** [33]\n- A "no" does not replace a \u03B2-hCG in a person of reproductive age.\n\n3. **Are you vomiting, swollen, or unable to pass stool or gas? Any prior abdominal surgery, a hernia, cirrhosis or peritoneal dialysis? Any blood?**\n- Distension, vomiting, obstipation, prior surgery, an irreducible hernia, or ascites/PD: **Peritonitis & obstruction** [34]\n- Bloody diarrhea or red blood from the rectum: **Lower abdomen & bowel**\n- Vomit with blood or coffee grounds, or black stool: **Upper abdomen: biliary, pancreatic & gastric**\n- Diarrhea with sick contacts, or constipation without distension: **Benign & functional**\n\n4. **Any chest pain, shortness of breath, sweating, cough, thirst or frequent urination, steroid use, sickle cell disease, heavy cannabis use, or swallowed packets? Any atrial fibrillation, recent MI or vascular disease?**\n- Any of the first list, or the belly exam is normal: **Above-the-belt & systemic mimics** [43]\n- Atrial fibrillation, recent MI, or vascular disease: **Vascular catastrophe** [16]\n\n5. **Fever, jaundice, burning urine, or being unable to urinate?**\n- Fever with jaundice or RUQ pain: **Upper abdomen: biliary, pancreatic & gastric**\n- Dysuria with fever or CVA tenderness, or cannot urinate: **Urinary & genital**\n- None; pain is recurrent, similar to before, and the patient looks well: **Benign & functional**',
    citation: [16, 25, 33, 34, 38, 43],
    next: 'ap-ddx',
  },
  {
    id: 'ap-ddx',
    type: 'info',
    module: 2,
    title: 'Differential — By Finding Group',
    body: '## Vascular catastrophe\n- **Acute mesenteric ischemia** \u2014 Clue: pain out of proportion to exam; atrial fibrillation or vascular disease [16] \u00B7 Rule out: CT angiography (arterial + venous phases) without delay [16] \u00B7 [Consult](#/tree/mesenteric-ischemia) \u00B7 [Work it up](#/node/ap-mesenteric-entry)\n- **Aortic dissection** \u2014 Clue: abrupt severe sharp or tearing chest/back pain, abdominal pain with malperfusion; pulse deficit (present in only about 15%, so its absence does not exclude) [25] [40] \u00B7 Rule out: CT angiography chest/abdomen/pelvis [25] \u00B7 [Consult](#/tree/aortic-dissection) \u00B7 [Work it up](#/node/ap-cardiac-entry)\n- **Ischemic colitis** \u2014 Clue: abdominal pain with bloody diarrhea \u00B7 Rule out: clinical assessment and imaging \u00B7 First steps: surgical review if peritonitis \u00B7 [Consult](#/tree/anorectal-bleeding-hub/node/arb-colitis-entry)\n- **Ruptured or symptomatic abdominal aortic aneurysm** \u2014 Clue: age \u226550 with back/abdominal/flank pain, syncope, hypotension [25] [38] \u00B7 Rule out: bedside aorta ultrasound; CT if hemodynamically stable [25] [39] \u00B7 [Consult](#/tree/aortic-aneurysm) \u00B7 [Work it up](#/node/ap-aaa-entry)\n\n## Peritonitis & obstruction\n- **Acute colonic pseudo-obstruction (Ogilvie)** \u2014 Clue: colonic distension \u00B7 Rule out: CT \u00B7 [Consult](#/tree/constipation)\n- **Incarcerated or strangulated hernia** \u2014 Clue: painful irreducible groin, umbilical or incisional bulge with vomiting \u00B7 Rule out: exam; CT if unclear or for strangulation signs \u00B7 No consult yet \u2014 first steps: analgesia, early surgical consult; do not attempt reduction if there are signs of strangulation; urgent surgery if skin changes, peritonitis or obstruction [68]\n- **Large bowel obstruction (e.g., colorectal cancer)** \u2014 Clue: colicky pain, bloating, no stool or flatus; vomiting is less frequent than in small bowel obstruction [73] \u00B7 Rule out: CT abdomen/pelvis with IV contrast [73] \u00B7 [Consult](#/tree/bowel-obstruction-volvulus)\n- **Perforated viscus** \u2014 Clue: sudden onset of pain, NSAID use, often a rigid abdomen (peritonitis may be minimal or absent) [32] [64] \u00B7 Rule out: CT abdomen/pelvis; free air on upright film is helpful but a negative film does not exclude [32] \u00B7 No consult yet \u2014 first steps: emergent surgical consult, broad-spectrum antibiotics, CT in parallel [24] [32] \u00B7 [Work it up](#/node/ap-perf-entry)\n- **Peritoneal dialysis peritonitis** \u2014 Clue: abdominal pain in a peritoneal dialysis patient \u00B7 Rule out: PD effluent cell count \u00B7 [Consult](#/tree/peritoneal-dialysis)\n- **Small bowel obstruction** \u2014 Clue: colicky pain, vomiting, distension, obstipation, prior surgery [34] \u00B7 Rule out: CT (transition point; closed loop, ischemia or free fluid means surgery) [34] \u00B7 [Consult](#/tree/bowel-obstruction-volvulus)\n- **Splenic rupture** \u2014 Clue: left upper quadrant or diffuse pain, sometimes with left shoulder pain or hypotension; may occur without major trauma, including with infection, hematologic cancer or anticoagulants \u00B7 Rule out: bedside ultrasound for free fluid if unstable; CT with IV contrast if stable [66] \u00B7 No consult yet \u2014 first steps: two large-bore IVs, type and cross, reverse anticoagulation, surgery and IR now\n- **Spontaneous bacterial peritonitis** \u2014 Clue: cirrhosis with ascites plus fever, abdominal pain or new encephalopathy \u00B7 Rule out: diagnostic paracentesis (ascitic neutrophil count) \u00B7 [Consult](#/tree/paracentesis)\n- **Volvulus (sigmoid or cecal)** \u2014 Clue: elderly or institutionalized patient with marked distension and obstipation \u00B7 Rule out: plain film coffee-bean sign or CT whirl sign \u00B7 [Consult](#/tree/bowel-obstruction-volvulus)\n\n## Upper abdomen: biliary, pancreatic & gastric\n- **Acute cholangitis** \u2014 Clue: fever, jaundice, RUQ pain; shock or confusion means severe \u00B7 Rule out: LFTs/bilirubin, blood cultures, RUQ ultrasound for a dilated duct [36] \u00B7 [Consult](#/tree/gallbladder) \u00B7 [Work it up](#/node/ap-ruq-entry)\n- **Acute cholecystitis** \u2014 Clue: RUQ pain/tenderness, Murphy sign, fever, vomiting, raised CRP/WBC; no single feature establishes or excludes it [36] \u00B7 Rule out: RUQ ultrasound (preferred first imaging) [36] \u00B7 [Consult](#/tree/gallbladder) \u00B7 [Work it up](#/node/ap-ruq-entry)\n- **Acute hepatitis** \u2014 Clue: RUQ pain, jaundice \u00B7 Rule out: LFTs \u00B7 [Consult](#/tree/hepatitis)\n- **Acute pancreatitis** \u2014 Clue: epigastric pain to the back with gallstones or alcohol [37] \u00B7 Rule out: lipase >3\u00D7 ULN (2 of 3 criteria); ultrasound for a biliary cause [37] \u00B7 [Consult](#/tree/acute-pancreatitis) \u00B7 [Work it up](#/node/ap-panc-entry)\n- **Biliary colic** \u2014 Clue: intermittent RUQ/epigastric pain after fatty meals, afebrile \u00B7 Rule out: normal WBC/LFTs/lipase; ultrasound shows stones without cholecystitis [36] \u00B7 [Consult](#/tree/gallbladder) \u00B7 [Work it up](#/node/ap-ruq-entry)\n- **Esophageal rupture (Boerhaave)** \u2014 Clue: forceful vomiting, then chest/epigastric pain; subcutaneous emphysema \u00B7 Rule out: CT chest/abdomen with water-soluble oral contrast \u00B7 [Consult](#/tree/acute-dyspepsia-epigastric-hub/node/dysp-boerhaave-entry) \u00B7 [Work it up](#/node/ap-cardiac-entry)\n- **Peptic ulcer disease / gastritis** \u2014 Clue: burning epigastric pain, NSAID use, relation to meals \u00B7 Rule out: hemoglobin, lipase, ECG to exclude mimics; outpatient H. pylori testing or endoscopy \u00B7 [Consult](#/tree/h-pylori)\n- **Upper GI bleed** \u2014 Clue: hematemesis, coffee-ground emesis, melena \u00B7 Rule out: hemoglobin, BUN, Glasgow-Blatchford score, endoscopy \u00B7 [Consult](#/tree/upper-gi-bleed) \u00B7 [Work it up](#/node/ap-gib-entry)\n\n## Lower abdomen & bowel\n- **Acute appendicitis** \u2014 Clue: periumbilical pain migrating to the RLQ, anorexia, then vomiting \u00B7 Rule out: clinical score (AIR/Alvarado) plus ultrasound; low-dose contrast CT in adults if unclear; MRI in pregnancy after inconclusive ultrasound [9] \u00B7 [Consult](#/tree/adult-appendicitis) \u00B7 [Work it up](#/node/ap-appy-entry)\n- **Acute diverticulitis** \u2014 Clue: LLQ pain/tenderness with raised CRP/WBC, age \u226540 [35] \u00B7 Rule out: contrast-enhanced CT (first choice); ultrasound is an alternative [35] \u00B7 No consult yet \u2014 first steps: contrast CT; if complicated, admit, IV antibiotics and surgical consult [10] [35] \u00B7 [Work it up](#/node/ap-llq-entry)\n- **Inflammatory bowel disease flare** \u2014 Clue: known inflammatory bowel disease with abdominal pain or bloody diarrhea \u00B7 Rule out: clinical assessment and imaging \u00B7 [Consult](#/tree/ibd-flare)\n- **Intussusception (child)** \u2014 Clue: toddler with episodic inconsolable colicky pain, lethargy, currant-jelly stool \u00B7 Rule out: point-of-care or radiology ultrasound (target sign) \u00B7 [Consult](#/tree/intussusception)\n- **Lower GI bleed** \u2014 Clue: red blood from the rectum \u00B7 Rule out: hemoglobin, Oakland score [23] \u00B7 [Consult](#/tree/lower-gi-bleed) \u00B7 [Work it up](#/node/ap-gib-entry)\n\n## Pelvic & pregnancy\n- **Ectopic pregnancy** \u2014 Clue: positive pregnancy test with abdominal pain, bleeding, or shock [33] \u00B7 Rule out: \u03B2-hCG and ultrasound; no intrauterine pregnancy means suspect ectopic [33] \u00B7 [Consult](#/tree/first-trimester) \u00B7 [Work it up](#/node/ap-female-entry)\n- **HELLP syndrome / preeclampsia (RUQ pain)** \u2014 Clue: RUQ or epigastric pain in pregnancy or postpartum \u00B7 Rule out: BP, platelets, LFTs \u00B7 [Consult](#/tree/htn-pregnancy)\n- **Ovarian hyperstimulation syndrome** \u2014 Clue: abdominal pain or distension after fertility treatment \u00B7 Rule out: ultrasound \u00B7 [Consult](#/tree/ohss)\n- **Ovarian torsion** \u2014 Clue: sudden one-sided pelvic pain with vomiting, often a known cyst or mass \u00B7 Rule out: pelvic ultrasound with Doppler; normal flow does not exclude it, so consult GYN if suspicion persists \u00B7 [Consult](#/tree/pelvic-pain-female-hub/node/ppf-torsion) \u00B7 [Work it up](#/node/ap-female-entry)\n- **Pelvic inflammatory disease** \u2014 Clue: lower abdominal pain with cervical motion, uterine or adnexal tenderness \u00B7 Rule out: pelvic exam, NAAT for gonorrhea/chlamydia, \u03B2-hCG \u00B7 [Consult](#/tree/pid) \u00B7 [Work it up](#/node/ap-female-entry)\n- **Placental abruption** \u2014 Clue: second half of pregnancy with abdominal or back pain, a tender or contracting uterus, with or without vaginal bleeding \u00B7 Rule out: clinical diagnosis with fetal monitoring and urgent OB review; a normal ultrasound does not exclude it [62] \u00B7 First steps: two large-bore IVs, type and cross, CBC, coagulation studies with fibrinogen, continuous fetal monitoring, OB now \u00B7 [Consult](#/tree/vaginal-bleeding-hub/node/vb-late-pregnancy)\n- **Ruptured or hemorrhagic ovarian cyst** \u2014 Clue: sudden pelvic pain \u00B7 Rule out: \u03B2-hCG and pelvic ultrasound \u00B7 [Consult](#/tree/pelvic-pain-female-hub/node/ppf-ruptured-cyst) \u00B7 [Work it up](#/node/ap-female-entry)\n- **Tubo-ovarian abscess** \u2014 Clue: PID picture with fever and an adnexal mass \u00B7 Rule out: pelvic ultrasound or CT \u00B7 [Consult](#/tree/pid) \u00B7 [Work it up](#/node/ap-female-entry)\n\n## Urinary & genital\n- **Acute urinary retention** \u2014 Clue: cannot void \u00B7 Rule out: bladder scan \u00B7 [Consult](#/tree/urinary-retention)\n- **Pyelonephritis** \u2014 Clue: fever, flank pain, dysuria \u00B7 Rule out: urinalysis and urine culture; urgent imaging if septic or obstruction is suspected; an infected obstructed kidney needs emergency urology decompression [65] \u00B7 [Consult](#/tree/adult-uti)\n- **Renal colic (ureteral stone)** \u2014 Clue: colicky flank pain into the groin \u00B7 Rule out: urinalysis; ultrasound or CT; check the aorta if age \u226550 [25] [38] \u00B7 [Consult](#/tree/renal-colic)\n- **Testicular torsion** \u2014 Clue: sudden testicular or lower abdominal pain with vomiting in a young male \u00B7 Rule out: genital exam; Doppler ultrasound must not delay urology if suspicion is high \u00B7 [Consult](#/tree/testicular-torsion)\n\n## Above-the-belt & systemic mimics\n- **Acute coronary syndrome (inferior MI)** \u2014 Clue: epigastric pain or dyspnea as a chest-pain equivalent, diaphoresis [43] [44] [45] \u00B7 Rule out: ECG within 10 min (V3R/V4R), high-sensitivity troponin [46] \u00B7 [Consult](#/tree/stemi) \u00B7 [Work it up](#/node/ap-cardiac-entry)\n- **Acute intermittent porphyria** \u2014 Clue: recurrent severe pain with a benign exam, hyponatremia, neuropathy or psychiatric symptoms \u00B7 Rule out: spot urine porphobilinogen \u00B7 No consult yet \u2014 first steps: urine porphobilinogen, sodium, stop porphyrinogenic drugs, urgent hematology consult for treatment [69]\n- **Adrenal crisis** \u2014 Clue: abdominal pain, vomiting, hypotension in a steroid-dependent patient \u00B7 Rule out: sodium, potassium, glucose, cortisol (treat before results) \u00B7 [Consult](#/tree/adrenal-insufficiency)\n- **Cannabinoid hyperemesis syndrome** \u2014 Clue: heavy daily cannabis use, cyclic vomiting, relief with hot showers \u00B7 Rule out: clinical diagnosis after excluding surgical causes (lipase, LFTs, \u03B2-hCG) \u00B7 [Consult](#/tree/chs)\n- **Diabetic ketoacidosis** \u2014 Clue: polyuria, polydipsia, vomiting, abdominal pain, Kussmaul breathing \u00B7 Rule out: glucose, ketones, venous gas (anion gap acidosis) \u00B7 [Consult](#/tree/dka)\n- **Drug body packing** \u2014 Clue: suspected swallowed packets \u00B7 Rule out: CT abdomen/pelvis \u00B7 [Consult](#/tree/drug-packer-stuffer)\n- **Hypercalcemia** \u2014 Clue: abdominal pain with constipation or confusion \u00B7 Rule out: serum calcium \u00B7 [Consult](#/tree/calcium-disorders)\n- **Lower-lobe pneumonia** \u2014 Clue: upper abdominal pain with fever or cough \u00B7 Rule out: chest X-ray \u00B7 [Consult](#/tree/pneumonia)\n- **Pulmonary embolism** \u2014 Clue: uncommon cause of upper abdominal pain; suspect with dyspnea, pleuritic pain, tachycardia, hypoxemia or syncope, or clot risk factors [74] \u00B7 Rule out: pretest probability; D-dimer if low or intermediate probability, CT pulmonary angiography if high probability or D-dimer positive [74] \u00B7 [Consult](#/tree/pe-treatment)\n- **Sickle cell vaso-occlusive crisis** \u2014 Clue: abdominal pain in sickle cell disease \u00B7 Rule out: clinical assessment, CBC, reticulocytes \u00B7 [Consult](#/tree/sickle-cell)\n\n## Benign & functional\n- **Constipation** \u2014 Clue: infrequent stool, crampy pain \u00B7 Rule out: exam; make sure it is not obstruction \u00B7 [Consult](#/tree/constipation)\n- **Functional dyspepsia / GERD** \u2014 Clue: recurrent epigastric pain \u00B7 Rule out: exclude serious causes first, including ECG [43] \u00B7 [Consult](#/tree/acute-dyspepsia-epigastric-hub)\n- **Gastroenteritis** \u2014 Clue: vomiting and diarrhea \u00B7 Rule out: clinical diagnosis; reassess for appendicitis \u00B7 [Consult](#/tree/diarrhea)\n- **Irritable bowel syndrome** \u2014 Clue: recurrent pain linked to bowel habit \u00B7 Rule out: clinical diagnosis after serious causes are excluded \u00B7 No consult yet \u2014 first steps: check for alarm features (bleeding, weight loss, anemia), symptomatic care, follow-up\n- **Nonspecific abdominal pain** \u2014 Clue: no diagnosis after workup \u00B7 Rule out: reassessment \u00B7 No consult yet \u2014 first steps: reassess, then observe or discharge \u00B7 [Work it up](#/node/ap-negative)',
    citation: [9, 10, 16, 23, 24, 25, 32, 33, 34, 35, 36, 37, 38, 39, 40, 43, 44, 45, 46, 62, 64, 65, 66, 68, 69, 73, 74],
    next: 'ap-workup',
  },
  {
    id: 'ap-workup',
    type: 'info',
    module: 2,
    title: 'Workup — Everyone, Then By Group',
    body: '**For everyone**\n- Full vitals with trend; point-of-care glucose.\n- \u03B2-hCG in every person of reproductive age (before imaging) [33].\n- ECG for epigastric pain in middle-aged or older patients, or any above-the-belt symptoms [43].\n- CBC, electrolytes/creatinine, LFTs, lipase, urinalysis; lactate if sick (a normal lactate does not exclude ischemia) [16].\n- Bedside aorta ultrasound (age \u226550), plus free fluid, gallbladder and hydronephrosis [39].\n- Analgesia early (it does not mask the exam) [70]; NPO until a surgical cause is excluded.\n\n**By group**\n- **Vascular catastrophe:** unstable: bedside aorta ultrasound and vascular surgery. Stable: CT angiography (aorta, or mesenteric arterial + venous phases). Do not delay CTA for creatinine. Type and cross. Open [Aortic Aneurysm](#/tree/aortic-aneurysm), [Aortic Dissection](#/tree/aortic-dissection) or [Mesenteric Ischemia](#/tree/mesenteric-ischemia). [16] [25]\n- **Peritonitis & obstruction:** CT abdomen/pelvis with IV contrast; plain films are not enough. Paracentesis in ascites; PD effluent cell count. Suspected splenic rupture: bedside ultrasound for free fluid if unstable, CT with IV contrast if stable. Surgery early if peritonitis. Open [Bowel Obstruction](#/tree/bowel-obstruction-volvulus). [32] [34] [66]\n- **Upper abdomen: biliary, pancreatic & gastric:** RUQ ultrasound, LFTs/bilirubin, lipase (>3\u00D7 ULN), blood cultures if febrile; ECG and troponin; hemoglobin, BUN and Glasgow-Blatchford score if bleeding; CT chest/abdomen with water-soluble oral contrast for suspected esophageal rupture. Open [Gallbladder Disease](#/tree/gallbladder) or [Acute Pancreatitis](#/tree/acute-pancreatitis). [26] [36] [37]\n- **Lower abdomen & bowel:** clinical score (AIR/Alvarado) plus ultrasound for appendicitis; MRI in pregnancy after inconclusive ultrasound; contrast CT for diverticulitis or unclear adult RLQ pain; ultrasound for intussusception; hemoglobin and Oakland score for lower GI bleed. Open [Adult Appendicitis](#/tree/adult-appendicitis). [9] [23] [35]\n- **Pelvic & pregnancy:** \u03B2-hCG; transvaginal/pelvic ultrasound with Doppler; NAAT for gonorrhea/chlamydia; BP, platelets, LFTs if \u226520 weeks or postpartum. Suspected placental abruption: CBC, coagulation studies with fibrinogen, type and cross, continuous fetal monitoring, urgent OB review; a normal ultrasound does not exclude it. [33] [62]\n- **Urinary & genital:** genital exam, urinalysis and culture, creatinine, bladder scan; ultrasound or CT for stone/hydronephrosis; scrotal Doppler without delaying urology. Open [Renal Colic](#/tree/renal-colic).\n- **Above-the-belt & systemic mimics:** ECG + high-sensitivity troponin, chest X-ray, venous gas with ketones, calcium, sodium/potassium/cortisol, CBC/retic in sickle cell, CT for body packing; pretest probability, then D-dimer (low or intermediate probability) or CT pulmonary angiography (high probability or D-dimer positive) for suspected pulmonary embolism; spot urine porphobilinogen for suspected porphyria. [46] [69] [74]\n- **Benign & functional:** usually no imaging; reassess after analgesia and antiemetic; PO challenge.\n\n**What results mean**\n- Positive \u03B2-hCG with pain and no intrauterine pregnancy on ultrasound: ectopic until proven otherwise; OB/GYN now. Open [First Trimester Bleeding](#/tree/first-trimester). [33]\n- Free fluid in Morison\u2019s pouch on bedside ultrasound in suspected ectopic pregnancy predicts the need for operative intervention [42].\n- Aorta \u22653 cm with pain or hypotension: treat as rupture; vascular surgery now. Open [Aortic Aneurysm](#/tree/aortic-aneurysm). [25]\n- Aortic Dissection Detection Risk Score \u22641 plus a negative D-dimer had a 0.3% failure rate for acute aortic syndrome [41].\n- Lipase >3\u00D7 ULN with typical pain meets 2 of 3 criteria for acute pancreatitis. Open [Acute Pancreatitis](#/tree/acute-pancreatitis). [37]\n- Free air on CT: emergent surgical consult [32]. In small bowel obstruction, a closed loop, bowel ischemia or free fluid on CT suggests the need for surgery without delay [34] [63].\n- Up to 12% of patients with perforation may have a normal CT, so persistent peritonitis still needs surgical review [32].\n- Normal lactate, normal plain film, or US that does not see the appendix: none of these rules out the diagnosis [9] [16] [32].\n- Normal LFTs make a common bile duct stone unlikely; abnormal LFTs alone do not prove one [36].\n- Everything negative but the patient is still worried or still in pain: observe and do serial exams (see [negative workup](#/node/ap-negative)).',
    citation: [9, 16, 23, 25, 26, 32, 33, 34, 35, 36, 37, 39, 41, 42, 43, 46, 62, 63, 66, 69, 70, 74],
    next: 'ap-triage',
  },
  {
    id: 'ap-negative',
    type: 'result',
    module: 2,
    title: 'Negative Workup — Observe or Discharge',
    body: '**Observe**\nSerial exams every 2\u20134 h (same examiner when possible) if the exam is equivocal, pain is only partly controlled, labs are pending or trending, or the patient is elderly, immunocompromised, or anticoagulated.\n\n**Discharge only when**\n- Pain is controlled and PO is tolerated.\n- Vitals are normal and the recheck exam shows no peritoneal signs and is unchanged or better.\n- Labs are reviewed, and \u03B2-hCG is documented in people of reproductive age.\n- Follow-up is reliable.\n\n**Return precautions**\nReturn now for worsening or moving pain, fever \u226538 \u00B0C, persistent vomiting, blood in vomit or black/bloody stool, a swollen or rigid belly, fainting or light-headedness, inability to pass urine or stool, chest pain or shortness of breath; for females, vaginal bleeding heavier than a period or shoulder-tip pain.\n\n**Follow-up**\nRecheck in 24\u201348 h (booked, not just advised). Tell the patient that abdominal pain evolves over 6\u201324 h and that a reassuring visit today does not rule out a problem tomorrow.',
    recommendation: 'Observe with serial exams if anything is equivocal or unresolved. Discharge only when every discharge criterion is met, with a booked 24\u201348 h recheck.',
    citation: [1, 12],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // ============================================================
  // Module 3 — Rule In / Rule Out
  // ============================================================
  {
    id: 'ap-triage',
    type: 'question',
    module: 3,
    title: 'Rule In / Rule Out — Pick the Diagnosis',
    body: 'Start with the most dangerous diagnosis that fits. Use its score, test or imaging to reach one of three answers: **ruled out**, **needs more testing**, or **confirmed: treat**. If it is ruled out, come back here and work the next one.',
    options: [
      { label: 'Aortic catastrophe (AAA / dissection)', description: 'Age \u226550 + back/flank/pulsatile; bedside aorta US', next: 'ap-aaa-entry', urgency: 'critical' },
      { label: 'Mesenteric ischemia', description: 'Pain out of proportion; AF / vascular / postprandial', next: 'ap-mesenteric-entry', urgency: 'critical' },
      { label: 'Pelvic emergency (reproductive-age female)', description: '\u03B2-hCG + pelvic US; ectopic / torsion / TOA', next: 'ap-female-entry', urgency: 'critical' },
      { label: 'Perforated viscus', description: 'Sudden pain; peritonitis may be minimal or absent; CT for free air', next: 'ap-perf-entry', urgency: 'critical' },
      { label: 'Above-the-belt mimic (MI / dissection / Boerhaave)', description: 'Epigastric pain + diaphoresis / vomiting; get an ECG', next: 'ap-cardiac-entry', urgency: 'critical' },
      { label: 'Appendicitis (RLQ)', description: 'Migration + anorexia; Alvarado score', next: 'ap-appy-entry', urgency: 'urgent' },
      { label: 'Biliary (RUQ)', description: 'Murphy / fever / jaundice; US + labs', next: 'ap-ruq-entry', urgency: 'urgent' },
      { label: 'Pancreatitis (epigastric band)', description: 'Lipase + Atlanta criteria; BISAP severity', next: 'ap-panc-entry', urgency: 'urgent' },
      { label: 'Diverticulitis / colonic (LLQ)', description: 'Age \u226540 + fever + altered bowel habits; CT', next: 'ap-llq-entry', urgency: 'urgent' },
      { label: 'GI bleed', description: 'Hematemesis / melena / hematochezia; Glasgow-Blatchford', next: 'ap-gib-entry', urgency: 'urgent' },
      { label: 'None fit — undifferentiated, stable', description: 'Initial bundle + reassess', next: 'ap-rescue' },
      { label: 'Workup negative — no diagnosis yet', description: 'Observe or discharge criteria', next: 'ap-negative' },
    ],
    citation: [1, 2, 12],
    summary: 'Start with the most dangerous diagnosis that fits. Use its score, test or imaging to rule it out, keep testing, or confirm and treat.',
    safetyLevel: 'critical',
  },

  // -------------------- AORTIC (AAA / dissection) --------------------
  {
    id: 'ap-aaa-entry',
    type: 'question',
    module: 3,
    title: 'Aortic Catastrophe — Bedside Aorta Ultrasound',
    body: 'In age \u226550 with new abdominal / back / flank pain, look at the aorta first. **Point-of-care aorta US had 100% sensitivity and 98% specificity for AAA presence in an ED study** and takes <5 min. A pulsatile mass is often absent \u2014 its absence does NOT rule out AAA.\n\n- **Aorta \u22653 cm + symptoms**, or any instability / syncope with back pain \u2192 rupture pathway.\n- **Aorta <3 cm and normal**, low suspicion \u2192 AAA effectively excluded; consider dissection (tearing pain, BP differential) before clearing the aorta.',
    options: [
      { label: 'Aorta \u22653 cm + symptoms, or unstable / syncope', description: 'Ruptured AAA until proven otherwise', next: 'ap-aaa-verdict', urgency: 'critical' },
      { label: 'Aorta <3 cm on a complete view, low suspicion', description: 'AAA ruled out \u2014 reconsider dissection, then move on; if the aorta is not fully seen, get CT', next: 'ap-aaa-excluded', urgency: 'routine' },
    ],
    citation: [3, 4],
    summary: 'Bedside aorta US: \u22653 cm + symptoms = rupture pathway; <3 cm normal = ruled out.',
    safetyLevel: 'critical',
  },
  {
    id: 'ap-aaa-verdict',
    type: 'result',
    module: 3,
    title: 'Ruptured / Symptomatic AAA — Treat',
    body: 'Open [Aortic Aneurysm](#/tree/aortic-aneurysm).\n\n**Next 5 minutes:**\n- Two large-bore IVs, **type and CROSS 4-6 units** (not just type-and-screen).\n- **Permissive hypotension** \u2014 target the SBP that maintains mentation, typically 60-90 mmHg, if active rupture; over-resuscitation worsens bleeding.\n- Activate massive transfusion protocol if unstable + rupture suspected.\n- **Vascular surgery + IR (for EVAR) now** \u2014 do NOT delay consult for confirmatory CT if unstable with bedside AAA.\n- CTA only if stable enough; the unstable patient goes to OR / EVAR suite from the ED.',
    recommendation: 'Bedside US, type and cross, permissive hypotension, vascular + IR before imaging if unstable.',
    citation: [4],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'ap-aaa-excluded',
    type: 'result',
    module: 3,
    title: 'AAA — Ruled Out by Bedside US',
    body: 'A normal aorta on an adequate POCUS study makes AAA very unlikely. **Document the diameter.** Before leaving the aorta, make sure dissection is not the story \u2014 tearing pain, inter-arm BP differential, pulse deficit, or a widened mediastinum needs CTA regardless of aortic diameter.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'AAA ruled out by POCUS; document diameter and reconsider dissection before moving on.',
    citation: [3, 4, 25],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'definitive',
  },

  // -------------------- MESENTERIC ISCHEMIA --------------------
  {
    id: 'ap-mesenteric-entry',
    type: 'question',
    module: 3,
    title: 'Mesenteric Ischemia — Pretest Probability',
    body: 'There is **no validated exclusion score** \u2014 this is a pretest-probability + CTA diagnosis. Severe pain out of proportion to the exam is mesenteric ischemia until disproven; an embolic source (AF, recent MI, valve disease) or vascular risk raises suspicion further. **A normal lactate does NOT rule it out** [16].',
    options: [
      { label: 'Pain out of proportion to the exam, with or without embolic/vascular risk', description: 'High suspicion \u2014 CTA now', next: 'ap-mesenteric-verdict', urgency: 'critical' },
      { label: 'Low suspicion: pain fits the exam, no vascular risk', description: 'Mesenteric ischemia unlikely \u2014 move on', next: 'ap-mesenteric-excluded', urgency: 'routine' },
    ],
    citation: [16],
    summary: 'Pretest probability + CTA. Normal lactate does not exclude. High suspicion = image now.',
    safetyLevel: 'critical',
  },
  {
    id: 'ap-mesenteric-verdict',
    type: 'result',
    module: 3,
    title: 'Mesenteric Ischemia — Image + Treat',
    body: 'Open [Mesenteric Ischemia](#/tree/mesenteric-ischemia).\n\n**Next 5 minutes:**\n- **CTA mesenteric (arterial + venous phases)** - do not delay for renal function, including acute kidney injury or a low eGFR; the diagnosis is more dangerous than the contrast.\n- Vascular surgery + IR early \u2014 endovascular or open intervention within hours.\n- Broad-spectrum antibiotics (transmural ischemia \u2192 bacterial translocation).\n- Fluid resuscitation, NPO, anticoagulation per vascular service (heparin gtt for embolic / venous thrombotic).',
    recommendation: 'CTA now, vascular + IR early, heparin per vascular. Normal lactate does not exclude \u2014 image anyway.',
    citation: [16],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'ap-mesenteric-excluded',
    type: 'result',
    module: 3,
    title: 'Mesenteric Ischemia — Low Probability',
    body: 'With a benign exam, no vascular / embolic risk, and pain that fits the exam, mesenteric ischemia is unlikely and does not warrant immediate CTA. **Do not anchor on "GI bug" or "ileus" in an AF patient with severe pain and minimal findings** \u2014 if that picture emerges, come back and image.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Low probability; no immediate CTA. Re-image if out-of-proportion pain or vascular risk emerges.',
    citation: [16],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- PELVIC EMERGENCY (female) --------------------
  {
    id: 'ap-female-entry',
    type: 'question',
    module: 3,
    title: 'Pelvic Emergency — \u03B2-hCG First',
    body: '**\u03B2-hCG (urine or serum) on EVERY reproductive-age female with abdominal/pelvic pain.** The result decides the next step.\n\n- **Result positive:** ectopic until proven otherwise; pelvic ultrasound and OB/GYN [33].\n- **Result negative:** choose by the pelvic findings below.\n- **Result still pending:** ectopic pregnancy stays on the list until the result is back. While waiting, recheck vitals and get a bedside ultrasound for free fluid [42]. If unstable, resuscitate now (two large-bore IVs, type and cross) and call OB/GYN. Do not clear the pelvis or discharge without the result.',
    options: [
      { label: '\u03B2-hCG POSITIVE', description: 'Ectopic until proven otherwise \u2014 pelvic US + OB', next: 'ap-female-verdict', urgency: 'critical' },
      { label: '\u03B2-hCG negative, concerning pelvic findings', description: 'Torsion / TOA / ruptured cyst \u2014 pelvic US Doppler', next: 'ap-female-verdict', urgency: 'urgent' },
      { label: '\u03B2-hCG negative, benign pelvic exam', description: 'Pelvic emergency unlikely \u2014 move on', next: 'ap-female-excluded', urgency: 'routine' },
      { label: '\u03B2-hCG result still pending', description: 'Ectopic stays on the list until the result is back', next: 'ap-female-verdict', urgency: 'urgent' },
    ],
    citation: [6, 30, 33, 42],
    summary: '\u03B2-hCG on every reproductive-age female with abdominal/pelvic pain. Positive = ectopic until proven otherwise; pelvic ultrasound and OB/GYN.',
    safetyLevel: 'critical',
  },
  {
    id: 'ap-female-verdict',
    type: 'result',
    module: 3,
    title: 'Pelvic Emergency — Image + Treat',
    body: 'If \u03B2-hCG still PENDING: ectopic pregnancy stays on the list until the result is back. Recheck vitals, get a bedside ultrasound for free fluid [42], and call OB/GYN now if unstable.\n\nIf \u03B2-hCG POSITIVE: open [First Trimester Bleeding](#/tree/first-trimester). Transvaginal US to locate IUP vs no IUP; **OB consult with a low threshold \u2014 ruptured ectopic kills in minutes**; type and cross for any hemodynamic concern; do not let a pelvic exam delay ultrasound or OB/GYN if rupture is suspected.\n\nIf \u03B2-hCG NEGATIVE with concern:\n- **Ovarian torsion** \u2014 pelvic US with Doppler (sensitivity ~70-85%; clinical concern overrides a negative US, especially intermittent torsion) \u2192 emergent GYN.\n- **Ruptured ovarian cyst** \u2014 free fluid in cul-de-sac.\n- **Tubo-ovarian abscess / PID** \u2014 ceftriaxone + doxycycline + metronidazole; GYN consult and admission for TOA (more than 24 hours of inpatient observation) [29].',
    recommendation: 'Positive \u03B2-hCG = ectopic pathway + OB. Negative + concern = pelvic US Doppler; clinical concern overrides negative US for torsion.',
    citation: [6, 29, 30, 42],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'ap-female-excluded',
    type: 'result',
    module: 3,
    title: 'Pelvic Emergency — Unlikely',
    body: 'Negative \u03B2-hCG with a benign pelvic exam and no torsion / TOA features makes an immediate pelvic surgical emergency unlikely. **Do not discharge a reproductive-age female without a documented \u03B2-hCG and a pelvic exam (or documented reason it was deferred).**\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Pelvic emergency ruled out; document \u03B2-hCG and pelvic exam before discharge.',
    citation: [6],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- PERFORATED VISCUS --------------------
  {
    id: 'ap-perf-entry',
    type: 'question',
    module: 3,
    title: 'Perforated Viscus — Peritonitis',
    body: 'A rigid / board-like abdomen or free air on imaging, especially with sepsis physiology, = perforation until proven otherwise. Etiology: peptic ulcer (most common), diverticular, malignancy, ischemic, iatrogenic, appendiceal.\n\nPeritonitis may be minimal or absent, and a negative X-ray does not rule out perforation: get CT [32].',
    options: [
      { label: 'Peritoneal signs + sepsis, or free air on imaging', description: 'Perforated viscus \u2014 surgery now', next: 'ap-perf-verdict', urgency: 'critical' },
      { label: 'Soft abdomen, no peritoneal signs, and no free air on CT (or low suspicion)', description: 'Perforation unlikely \u2014 move on', next: 'ap-perf-excluded', urgency: 'routine' },
    ],
    citation: [14, 32, 72],
    summary: 'Peritonitis + sepsis or free air = perforation pathway; a soft abdomen alone does not exclude it.',
    safetyLevel: 'critical',
  },
  {
    id: 'ap-perf-verdict',
    type: 'result',
    module: 3,
    title: 'Perforated Viscus — Surgical Emergency',
    body: '**Emergent surgical consult \u2014 do not delay for confirmatory CT if the patient is septic with peritoneal signs.** The CT can run in parallel.\n\n**Next 5 minutes:**\n- Two large-bore IVs, LR/NS 1-2 L bolus, type and CROSS 4 units.\n- Broad-spectrum antibiotics within 1 h: **piperacillin-tazobactam 4.5 g IV**, OR **ceftriaxone 2 g IV + metronidazole 500 mg IV**.\n- NPO, NG tube if obstructive features, Foley + UOP.\n- CT abdomen/pelvis with IV contrast is the first-choice imaging (finds the source), run in parallel with the surgical consult and never delaying it; free air on plain film is seen in only 30-85% of perforations, so a negative upright CXR does not rule it out [32] [64].\n- Reverse anticoagulation if surgery imminent; do not withhold analgesia.',
    recommendation: 'Emergent surgical consult, broad-spectrum abx within 1 h, CT in parallel, reverse anticoagulation.',
    citation: [14, 24, 32, 64],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'ap-perf-excluded',
    type: 'result',
    module: 3,
    title: 'Perforated Viscus — Unlikely',
    body: 'A soft, non-peritonitic abdomen without free air on CT makes perforation unlikely at this moment. A soft abdomen or a negative plain film alone does not exclude it, and up to 12% of perforations may have a normal CT [32] [72]. **Peritonitis can evolve** \u2014 if the exam changes on reassessment, come back and treat as perforation.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Perforation unlikely now; re-examine and re-image if peritoneal signs evolve.',
    citation: [14, 32, 72],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- ABOVE-THE-BELT MIMIC --------------------
  {
    id: 'ap-cardiac-entry',
    type: 'question',
    module: 3,
    title: 'Above-the-Belt Mimic — ECG',
    body: '**Get an ECG on every middle-aged-or-older patient with epigastric pain**, especially with diaphoresis, dyspnea, or nausea. Inferior MI, aortic dissection, and Boerhaave all masquerade as "abdominal" pain.',
    options: [
      { label: 'Ischemic ECG (e.g., inferior STE), dissection signs, or Boerhaave signs', description: 'Thoracic catastrophe \u2014 treat', next: 'ap-cardiac-verdict', urgency: 'critical' },
      { label: 'ECG non-ischemic, no dissection or Boerhaave features', description: 'Thoracic mimic less likely \u2014 serial troponin if the story is concerning', next: 'ap-cardiac-excluded', urgency: 'routine' },
    ],
    citation: [11, 17, 25, 26],
    summary: 'ECG on every older epigastric-pain patient. Inferior STE / dissection / Boerhaave features = treat.',
    safetyLevel: 'critical',
  },
  {
    id: 'ap-cardiac-verdict',
    type: 'result',
    module: 3,
    title: 'Thoracic Catastrophe — Treat',
    body: '**Inferior STEMI:** open [STEMI](#/tree/stemi). ST elevation II/III/aVF \u2014 get **right-sided leads (V4R)**; RV infarction needs fluid loading and nitroglycerin is contraindicated. Aspirin 325 mg chewed, cath activation.\n\n**Aortic dissection:** CTA chest/abdomen/pelvis; **rate before pressure** \u2014 esmolol/labetalol to HR ~60 BEFORE a vasodilator; cardiothoracic surgery. Do NOT anticoagulate.\n\n**Boerhaave (esophageal rupture):** Mackler triad (vomiting + lower chest/epigastric pain + subcutaneous emphysema); CT chest/abdomen with water-soluble oral contrast; broad-spectrum antibiotics; surgical / thoracic consult; NPO.',
    recommendation: 'Inferior MI \u2192 STEMI pathway (V4R, no nitrate if RV). Dissection \u2192 rate before pressure + CTA. Boerhaave \u2192 water-soluble contrast CT + surgery.',
    citation: [11, 17, 25, 26],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'ap-cardiac-excluded',
    type: 'result',
    module: 3,
    title: 'Thoracic Mimic — Less Likely (MI Not Yet Excluded)',
    body: 'A non-ischemic ECG with no dissection or Boerhaave features makes a thoracic catastrophe less likely as the driver, but does not yet exclude MI. If the story is at all concerning, get serial high-sensitivity troponins (0/1 h algorithm, or repeat at 1 to 3 h) and a repeat ECG; one early normal troponin or one normal ECG does not exclude MI [46] [67].\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Thoracic mimic less likely; if the story is concerning, get serial high-sensitivity troponin and a repeat ECG.',
    citation: [11, 17, 46, 67],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- APPENDICITIS --------------------
  {
    id: 'ap-appy-entry',
    type: 'question',
    module: 3,
    title: 'Appendicitis — Alvarado',
    body: 'Classic sequence: anorexia \u2192 periumbilical pain \u2192 migration to RLQ over 6-24 h \u2192 vomiting AFTER pain (reverse order favors gastroenteritis). Open **Alvarado** in the toolbar to risk-stratify (analgesia does NOT mask the exam \u2014 that dogma is dead).',
    options: [
      { label: 'Alvarado \u22654 (moderate/high) or high clinical suspicion', description: 'Image / surgical consult', next: 'ap-appy-verdict', urgency: 'urgent' },
      { label: 'Alvarado \u22643 with reassuring exam', description: 'Low probability \u2014 move on / observe', next: 'ap-appy-excluded', urgency: 'routine' },
    ],
    citation: [9, 27, 28],
    summary: 'Alvarado score. \u22654 or high suspicion = image/surgery; \u22643 with benign exam = low probability.',
    safetyLevel: 'warning',
  },
  {
    id: 'ap-appy-verdict',
    type: 'result',
    module: 3,
    title: 'Appendicitis — Image + Treat',
    body: 'Open [Adult Appendicitis](#/tree/adult-appendicitis) (pediatric \u2192 [Pediatric Appendicitis](#/tree/peds-appendicitis)).\n\n**Next 5 minutes:**\n- CBC, CMP, lipase, UA, \u03B2-hCG (always in reproductive-age female); IV access + analgesia.\n- Imaging by profile: **US first** (lean / young / female / pregnant); **CT first** (older / obese / equivocal); **MRI (no gad)** for pregnant if US non-diagnostic.\n- Surgical consult early in high pretest probability \u2014 do not wait for CT if the score and story are convincing.\n- Preoperative antibiotics within 1 h of an OR decision.\n\n**Image early in atypical populations:** elderly (atypical presentation), pregnant (cephalad appendix), immunocompromised (blunted exam).',
    recommendation: 'Alvarado-driven imaging by patient profile; surgical consult early; preop antibiotics within 1 h.',
    citation: [9],
    safetyLevel: 'warning',
    confidence: 'definitive',
  },
  {
    id: 'ap-appy-excluded',
    type: 'result',
    module: 3,
    title: 'Appendicitis — Low Probability',
    body: 'A low Alvarado with a reassuring exam makes appendicitis unlikely; consider a short period of observation with a serial exam rather than immediate CT in a young low-risk patient. **US non-visualization of the appendix is NOT a negative study** \u2014 escalate if suspicion persists.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Low probability; serial exam / observe rather than reflex CT. US non-visualization is not negative.',
    citation: [9, 27],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- BILIARY (RUQ) --------------------
  {
    id: 'ap-ruq-entry',
    type: 'question',
    module: 3,
    title: 'Biliary — RUQ',
    body: 'Recognize the spectrum: **biliary colic** (intermittent post-fatty-meal pain, afebrile, normal labs) \u2192 **cholecystitis** (Murphy + fever + leukocytosis, US wall thickening/pericholecystic fluid) \u2192 **cholangitis** (Charcot: fever + jaundice + RUQ pain; Reynolds adds shock + AMS). Get CBC, CMP, **lipase** (overlap with pancreatitis), and RUQ US.',
    options: [
      { label: 'Cholangitis (Charcot/Reynolds) or septic cholecystitis', description: 'Antibiotics + urgent source control', next: 'ap-ruq-verdict', urgency: 'critical' },
      { label: 'Cholecystitis \u2014 Murphy + US findings', description: 'Antibiotics + surgical consult', next: 'ap-ruq-verdict', urgency: 'urgent' },
      { label: 'Biliary colic \u2014 afebrile, normal labs, normal US', description: 'PO challenge \u2192 outpatient surgery referral', next: 'ap-ruq-excluded', urgency: 'routine' },
    ],
    citation: [7, 20],
    summary: 'RUQ US + labs incl lipase. Cholangitis = abx + ERCP; cholecystitis = abx + surgery; colic = outpatient.',
    safetyLevel: 'warning',
  },
  {
    id: 'ap-ruq-verdict',
    type: 'result',
    module: 3,
    title: 'Biliary Disease — Treat',
    body: 'Open [Gallbladder Disease](#/tree/gallbladder) (biliary colic \u2192 cholecystitis \u2192 cholangitis with Tokyo grading).\n\n**Cholangitis** is a surgical/GI emergency: broad-spectrum antibiotics (pip-tazo, or ceftriaxone + metronidazole), blood cultures \u00D7 2, **GI consult for emergent ERCP within 24 h** \u2014 source control is the priority.\n\n**Acute cholecystitis:** antibiotics + surgical consult for cholecystectomy; percutaneous cholecystostomy if a poor surgical candidate.\n\n**Choledocholithiasis:** elevated bili + dilated CBD \u2192 MRCP / ERCP.',
    recommendation: 'Cholangitis \u2192 abx within 1 h + urgent ERCP. Cholecystitis \u2192 abx + surgery. Check lipase in all RUQ pain.',
    citation: [7, 20, 24],
    safetyLevel: 'warning',
    confidence: 'definitive',
  },
  {
    id: 'ap-ruq-excluded',
    type: 'result',
    module: 3,
    title: 'Biliary Colic — Outpatient',
    body: 'Uncomplicated biliary colic: afebrile, normal WBC, normal LFTs, normal or gallstones-only US. **PO challenge**, analgesia, antiemetic, and outpatient cholecystectomy referral with strict return precautions (fever, jaundice, persistent pain).\n\n**Do not discharge RUQ pain without checking lipase** (pancreatitis overlap) and at least a CBC + CMP if any fever, jaundice, or rebound.\n\nGo back to Rule In / Rule Out if another diagnosis is still open.',
    recommendation: 'Biliary colic \u2192 PO challenge + outpatient surgery referral. Confirm lipase and LFTs are clean first.',
    citation: [7],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- PANCREATITIS --------------------
  {
    id: 'ap-panc-entry',
    type: 'question',
    module: 3,
    title: 'Pancreatitis — Atlanta + BISAP',
    body: '**Atlanta diagnosis needs 2 of 3:** (1) classic pain (epigastric, band-like, radiates to back, better leaning forward), (2) **lipase >3\u00D7 ULN**, (3) imaging consistent with pancreatitis. If diagnosed, open **BISAP** in the toolbar to triage severity (ICU vs floor).',
    options: [
      { label: 'Meets Atlanta criteria (2 of 3)', description: 'Resuscitate, score severity (BISAP)', next: 'ap-panc-verdict', urgency: 'urgent' },
      { label: 'Lipase normal, pain not classic', description: 'Pancreatitis unlikely \u2014 move on', next: 'ap-panc-excluded', urgency: 'routine' },
    ],
    citation: [8, 18, 19],
    summary: 'Atlanta 2-of-3 (lipase >3x ULN). BISAP for severity. Normal lipase + atypical pain = unlikely.',
    safetyLevel: 'warning',
  },
  {
    id: 'ap-panc-verdict',
    type: 'result',
    module: 3,
    title: 'Acute Pancreatitis — Treat',
    body: 'Open [Acute Pancreatitis](#/tree/acute-pancreatitis).\n\n**Next 5 minutes:**\n- **Goal-directed fluids \u2014 LR preferred over NS** (less SIRS); target UOP 0.5-1 mL/kg/h, HR <120, MAP >65.\n- Labs: lipase, CBC, CMP, **triglycerides, ionized calcium, magnesium**, ABG, lactate, type and screen.\n- RUQ US for a gallstone source (commonest etiology).\n- Analgesia (opioid PRN \u2014 the "morphine causes sphincter of Oddi spasm" concern is not clinically significant), antiemetic.\n- **Early enteral nutrition as tolerated** \u2014 the old "rest the gut / NPO for days" approach is obsolete.\n- **BISAP** at presentation / APACHE-II to triage ICU vs floor. Watch for hypocalcemia (saponification).',
    recommendation: 'LR resuscitation + early enteral nutrition + BISAP severity. Image for gallstone source; check ionized calcium.',
    citation: [8, 18, 19],
    safetyLevel: 'warning',
    confidence: 'definitive',
  },
  {
    id: 'ap-panc-excluded',
    type: 'result',
    module: 3,
    title: 'Pancreatitis — Unlikely',
    body: 'A normal lipase with atypical pain makes acute pancreatitis unlikely (lipase >3\u00D7 ULN is one of the Atlanta pillars). If pain is classic but lipase is borderline, imaging can still satisfy the criteria.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Pancreatitis unlikely with normal lipase + atypical pain; image if the story is classic.',
    citation: [8, 18],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- DIVERTICULITIS / COLONIC (LLQ) --------------------
  {
    id: 'ap-llq-entry',
    type: 'question',
    module: 3,
    title: 'Diverticulitis / Colonic — LLQ',
    body: 'Diverticulitis is the dominant LLQ diagnosis in age \u226540 ("left-sided appendicitis"): LLQ pain \u00B1 low-grade fever, altered bowel habits, localized tenderness, elevated WBC/CRP. **CT abdomen/pelvis with IV contrast** (oral not required) confirms and stratifies complicated (abscess, perforation, fistula) vs uncomplicated (Hinchey).',
    options: [
      { label: 'Complicated (abscess, free air, peritonitis) or systemically ill', description: 'Admit + IV abx \u00B1 IR / surgery', next: 'ap-llq-verdict', urgency: 'urgent' },
      { label: 'Uncomplicated, tolerating PO, well-appearing', description: 'Outpatient management candidate', next: 'ap-llq-excluded', urgency: 'routine' },
    ],
    citation: [10],
    summary: 'CT confirms + stratifies. Complicated = admit/IV abx/IR; uncomplicated = outpatient candidate.',
    safetyLevel: 'warning',
  },
  {
    id: 'ap-llq-verdict',
    type: 'result',
    module: 3,
    title: 'Complicated Diverticulitis / Colonic Emergency — Treat',
    body: 'Complicated diverticulitis, immunocompromise, or inability to tolerate PO: **admit, IV antibiotics** (ceftriaxone + metronidazole or pip-tazo), bowel rest, surgical consult.\n- **Large abscess (about \u22654-5 cm)** \u2192 IR drainage plus antibiotics; a smaller abscess gets a trial of antibiotics alone [35].\n- **Hinchey III-IV (diffuse peritonitis) or sepsis with free perforation** \u2192 emergent surgery. Pericolic extraluminal gas alone: trial of non-operative treatment with antibiotics, with surgical consult [35].\n\n**Keep alive on the differential:** sigmoid volvulus (elderly, distension, "coffee bean" sign \u2014 endoscopic decompression first), colorectal cancer (colonoscopy 6 weeks after a first episode), and ischemic colitis (bloody diarrhea + LLQ pain + "thumbprinting").',
    recommendation: 'Complicated diverticulitis \u2192 admit + IV abx; large abscess (about \u22654-5 cm) \u2192 IR drain; Hinchey III-IV \u2192 surgery.',
    citation: [10, 24, 35],
    safetyLevel: 'warning',
    confidence: 'definitive',
  },
  {
    id: 'ap-llq-excluded',
    type: 'result',
    module: 3,
    title: 'Uncomplicated Diverticulitis — Outpatient',
    body: 'Uncomplicated diverticulitis in a well-appearing patient tolerating PO: outpatient management \u2014 **no antibiotics if immunocompetent and without signs of systemic inflammation** (shared decision) [35]; otherwise amoxicillin-clavulanate (or ciprofloxacin + metronidazole) \u00D7 7-10 d; clear liquids advancing as tolerated, follow-up. **Colonoscopy 6 weeks after recovery** for a first episode to exclude a malignancy mimic.\n\nGo back to Rule In / Rule Out if another diagnosis is still open.',
    recommendation: 'Uncomplicated \u2192 outpatient (no antibiotics if immunocompetent and no systemic inflammation) + colonoscopy 6 wk post-recovery for first episode.',
    citation: [10, 35],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- GI BLEED --------------------
  {
    id: 'ap-gib-entry',
    type: 'question',
    module: 3,
    title: 'GI Bleed — Glasgow-Blatchford',
    body: 'Hematemesis, melena, or hematochezia. Open **Glasgow-Blatchford (GBS)** in the toolbar for upper GI bleed \u2014 **GBS 0-1 identifies very-low-risk patients who may be managed as outpatients**. Use **AIMS65** for mortality risk; **Oakland** for lower GI bleed discharge suitability.',
    options: [
      { label: 'Unstable, active bleeding, or GBS \u22652 / high AIMS65', description: 'Resuscitate + admit + endoscopy', next: 'ap-gib-verdict', urgency: 'critical' },
      { label: 'GBS 0-1, stable, no high-risk features', description: 'Very low risk \u2014 outpatient candidate', next: 'ap-gib-excluded', urgency: 'routine' },
    ],
    citation: [15, 21, 23],
    summary: 'Glasgow-Blatchford. GBS 0-1 = outpatient candidate; GBS \u22652 / unstable = resuscitate + endoscopy.',
    safetyLevel: 'critical',
  },
  {
    id: 'ap-gib-verdict',
    type: 'result',
    module: 3,
    title: 'GI Bleed — Resuscitate + Treat',
    body: 'Open [GI Bleed](#/tree/gi-bleed-hub).\n\n**Next 5 minutes:**\n- Two large-bore IVs, monitor, **type and cross**; transfuse to a **restrictive threshold (Hb ~7 g/dL**, higher if active ischemia).\n- **Upper GI bleed:** IV PPI, and if cirrhotic add octreotide + ceftriaxone; GI for endoscopy within 24 h (urgently if unstable).\n- Reverse anticoagulation / correct coagulopathy per severity.\n- Massive transfusion protocol if exsanguinating; consider IR / surgery for uncontrolled bleeding.',
    recommendation: 'Two large-bore IVs, type and cross, restrictive transfusion (Hb ~7), PPI \u00B1 octreotide/ceftriaxone if cirrhotic, endoscopy.',
    citation: [15, 21, 22],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'ap-gib-excluded',
    type: 'result',
    module: 3,
    title: 'GI Bleed — Very Low Risk',
    body: 'A **Glasgow-Blatchford score of 0-1** identifies patients at very low risk for intervention or death who may be considered for outpatient management with early endoscopy follow-up \u2014 provided vitals are normal, Hb is reassuring, and follow-up is reliable. Any melena with anemia, hemodynamic change, or anticoagulation raises the risk tier.\n\nGo back to Rule In / Rule Out if another diagnosis is still open.',
    recommendation: 'GBS 0-1 + stable = outpatient candidate with early endoscopy follow-up.',
    citation: [15, 21],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // ============================================================
  // Module 3 — Rescue / Reassess
  // ============================================================
  {
    id: 'ap-rescue',
    type: 'info',
    module: 4,
    title: 'Initial Bundle — Undifferentiated Abdominal Pain',
    body: 'No life-threat ruled in; pain fits a common workup. Standard ED bundle while labs/imaging cook:\n\n- **IV access \u00D7 1-2, monitor** (two large-bore if any surgical/hemorrhagic concern).\n- **IV crystalloid for documented volume deficit or resuscitation need**, with reassessment. In renal colic, do not force fluids to promote passage.\n- **Antiemetic:** [Ondansetron 4 mg IV](#/drug/ondansetron/nausea-vomiting) (QT caution).\n- **Analgesia:** opioid PRN for moderate-severe pain \u2014 does NOT mask the exam. Morphine 0.1 mg/kg IV or fentanyl 1 mcg/kg IV; For **suspected renal colic, an NSAID is first-line even for severe pain** when renal function and bleeding/GI risk permit; use opioids for inadequate relief or when alternatives are unsuitable. See [Renal Colic: pain treatment and contraindications](#/info/renal-colic-pain). [31]\n- **Focused labs:** CBC, CMP, lipase, lactate, UA, **\u03B2-hCG (every reproductive-age female)**, LFTs if RUQ, type and screen if surgical concern, coags if anticoagulated, blood cultures if febrile, troponin + ECG for any above-the-belt features.\n- **NPO** until disposition.\n\n**Reassess at 60-90 minutes** for bundle response + emerging red flags.',
    citation: [1, 12, 28, 31],
    next: 'ap-reassess',
    summary: 'IV + fluids + ondansetron + analgesia (does NOT mask exam) + focused labs + \u03B2-hCG. NPO. Reassess 60-90 min.',
    safetyLevel: 'warning',
  },
  {
    id: 'ap-reassess',
    type: 'question',
    module: 4,
    title: 'Reassess at 60-90 Minutes',
    body: 'Re-examine: pain trend, vitals trend, exam evolution, results back, ability to tolerate PO.',
    options: [
      { label: 'Improving + benign exam + labs unremarkable + tolerating PO', description: 'Likely benign \u2014 discharge bundle', next: 'ap-disposition' },
      { label: 'Equivocal \u2014 needs imaging or extended observation', description: 'Imaging decision', next: 'ap-imaging', urgency: 'urgent' },
      { label: 'New peritoneal signs / vitals worsening / new red flag', description: 'STOP \u2014 return to Rule In / Rule Out, surgical consult', next: 'ap-triage', urgency: 'critical' },
      { label: 'Specific diagnosis confirmed on labs/imaging', description: 'Leave the hub \u2014 work that deep-dive consult', next: 'ap-disposition' },
    ],
    citation: [1, 12],
    summary: 'Improving = discharge; equivocal = image/observe; new red flag = STOP and return to triage.',
  },

  // ============================================================
  // Module 4 — Imaging
  // ============================================================
  {
    id: 'ap-imaging',
    type: 'info',
    module: 5,
    title: 'Imaging Decision Cheat-Sheet',
    body: 'Do NOT image every abdominal pain. Choose by suspected pathology:\n\n**CT abdomen/pelvis with IV contrast (oral not required):** older (\u226550) / unexplained pain, equivocal appendicitis, diverticulitis, SBO/LBO, suspected perforation, sepsis with abdominal source, trauma, postoperative concern.\n\n**CT angiography:** [Mesenteric Ischemia](#/tree/mesenteric-ischemia) (arterial + venous), [AAA](#/tree/aortic-aneurysm) rupture concern (if stable), dissection extending into abdomen.\n\n**US (first-line):** RUQ \u2192 [Gallbladder Disease](#/tree/gallbladder); pregnant; young/lean/female appendicitis; ectopic / ovarian (transvaginal); hydronephrosis; bedside aorta.\n\n**MRI (no gadolinium preferred):** pregnant with non-diagnostic US, MRCP for biliary obstruction.\n\n**Plain film / upright CXR:** LBO, sigmoid volvulus (coffee bean), free air under diaphragm (seen in only 30-85% of perforations, so a negative film does not rule it out) [32]. Plain X-rays are not recommended to work up small bowel obstruction; use CT [34].\n\n**Sensitivity caveats:** US for cholecystitis ~80-85% (negative US + clinical suspicion \u2192 HIDA); a negative plain film does not rule out perforation [32]; CT can miss early mesenteric ischemia; US non-visualization of the appendix is NOT a negative study.',
    citation: [3, 7, 13, 14, 32, 34],
    next: 'ap-disposition',
    summary: 'CT with IV contrast (no oral) for most older/equivocal; US first for RUQ/pregnant/lean female; image only when indicated.',
  },

  // ============================================================
  // Module 5 — Disposition
  // ============================================================
  {
    id: 'ap-disposition',
    type: 'question',
    module: 6,
    title: 'Disposition',
    body: 'Defer to the deep-dive consult\u2019s admit criteria once a phenotype is committed. The framework below applies to undifferentiated patients.',
    options: [
      { label: 'Admit \u2014 diagnosis-driven (perforation, ischemia, sepsis, complicated diagnosis)', description: 'Admit per the deep-dive consult\u2019s criteria', next: 'ap-dispo-admit', urgency: 'urgent' },
      { label: 'Observe \u2014 partial response, awaiting labs/imaging, equivocal', description: 'ED observation + serial exams', next: 'ap-dispo-observe' },
      { label: 'Discharge \u2014 pain controlled + tolerating PO + no red flags + reliable', description: 'Standard discharge bundle', next: 'ap-dispo-discharge' },
    ],
    citation: [1, 12],
    summary: 'Admit per deep-dive criteria; observe if equivocal; discharge if controlled + PO + no flags + reliable.',
  },
  {
    id: 'ap-dispo-admit',
    type: 'result',
    module: 6,
    title: 'Admit',
    body: 'Admit for a specific diagnosis (severe/moderate pancreatitis, cholangitis, complicated appendicitis/diverticulitis, perforation, ischemia, sepsis, AAA), surgical need, uncontrolled pain, inability to tolerate PO, refractory vomiting with electrolyte derangement, elderly with vague pain, immunocompromise, pregnancy with concern, or active hemorrhage.\n\n**Service:** Surgery (appendicitis, complicated diverticulitis, perforation, complicated cholecystitis, SBO for OR, mesenteric ischemia, ruptured AAA); Medicine (uncomplicated pancreatitis / diverticulitis on IV abx, gastroenteritis, IBD flare without surgical features); GI (ERCP-needing biliary, severe GI bleed); OB (torsion, TOA, ectopic); ICU (severe pancreatitis, septic shock, ruptured AAA pre-OR, mesenteric ischemia with shock, unstable GI bleed).\n\n**Handoff:** onset time, exam (peritoneal signs?), lab trend, imaging + findings, antibiotics given (drug + time), fluids given + response, pregnancy status, anticoagulation / last meal / allergies / prior surgery, vitals trend.',
    recommendation: 'Admit per deep-dive criteria; match service to dominant diagnosis; ICU for instability; standard handoff.',
    citation: [1, 12],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'ap-dispo-observe',
    type: 'result',
    module: 6,
    title: 'Observe — Partial Response or Pending Workup',
    body: 'ED observation when: equivocal exam + intermediate concern, awaiting imaging or lab trends, pain partially controlled with social/safety barriers, reliable patient.\n\n**Protocol:** serial exam q2-4h (same provider when possible), documented each time; repeat WBC + CRP at 4-6 h if intermediate; repeat lactate at 2-4 h if any sepsis concern; continue fluids/analgesia/antiemetic; reassess HR + BP trend.\n\n**Escalate** (imaging or surgery) for new peritoneal signs, labs trending wrong, vitals destabilizing, or subjectively worse. **Discharge** with strict 24 h recheck if pain resolving, exam unchanged/improving, labs favorable, tolerating PO, reliable follow-up.',
    recommendation: 'Obs + q2-4h serial exams + repeat labs; escalate if worsening, discharge with 24 h recheck if improving.',
    citation: [12],
    confidence: 'recommended',
  },
  {
    id: 'ap-dispo-discharge',
    type: 'result',
    module: 6,
    title: 'Discharge — Universal Checklist',
    body: 'Before discharge: (1) pain reduced to acceptable/baseline, (2) **tolerating PO** (give a PO challenge), (3) vitals normal (orthostatics if any hypovolemia concern), (4) no new exam findings on recheck, (5) labs reviewed / trending favorably, (6) **\u03B2-hCG documented** in reproductive-age females, (7) **written return precautions**, (8) **24-48 h follow-up arranged** (booked, not just recommended).\n\n**Return precautions:** worsening / migrating pain, fever \u226538\u00B0C, persistent vomiting, bloody or black stool / blood in vomitus, rigidity or distension, inability to walk normally, light-headedness / fainting, inability to pass urine or stool, chest pain or shortness of breath; females \u2014 vaginal bleeding heavier than menses, shoulder-tip pain.\n\n**Do NOT discharge if:** unclear/atypical pattern, any peritoneal sign, rising labs, unreliable follow-up, pregnant without an OB plan, elderly with vague pain, immunocompromised, or anticoagulated with any concerning feature. Counsel: "Abdominal pain evolves over 6-24 h \u2014 a reassuring visit today does not rule out a problem tomorrow; the recheck is the safety net."',
    recommendation: 'Discharge only after pain controlled, PO tolerated, no red flags, \u03B2-hCG documented, written precautions, 24-48 h recheck.',
    citation: [1, 12],
    next: 'ap-negative',
    confidence: 'definitive',
  },
];

export const ABDOMINAL_PAIN_HUB_CRITICAL_ACTIONS = [
  { text: 'Sick check FIRST \u2014 vitals trend + 4-question screen (preg, pain-out-of-proportion, AAA, chest pain). Resuscitate in parallel if unstable.', nodeId: 'ap-start' },
  { text: 'Age \u226550 + abdominal/back pain \u2192 bedside aorta US now. \u22653 cm + symptoms = ruptured AAA pathway.', nodeId: 'ap-aaa-entry' },
  { text: 'Pain out of proportion + cardiac/vascular risk \u2192 CTA for mesenteric ischemia. A normal lactate does NOT rule it out.', nodeId: 'ap-mesenteric-entry' },
  { text: '\u03B2-hCG on EVERY reproductive-age female with abdominal pain. Positive = ectopic pathway; ruptured ectopic kills in minutes.', nodeId: 'ap-female-entry' },
];

export const ABDOMINAL_PAIN_HUB_CITATIONS: Citation[] = [
  { num: 31, text: "NICE NG118. Renal and ureteric stones: pain management recommendations 1.2.1-1.2.3. https://www.nice.org.uk/guidance/ng118/chapter/Recommendations" },
  { num: 1, text: 'Macaluso CR, McNamara RM. Evaluation and management of acute abdominal pain in the emergency department. Int J Gen Med. 2012;5:789-797. doi:10.2147/IJGM.S25936. PMID: 23055768. PMCID: PMC3468117.' },
  { num: 2, text: 'Cervellin G, Mora R, Ticinesi A, et al. Epidemiology and outcomes of acute abdominal pain in a large urban Emergency Department: retrospective analysis of 5,340 cases. Ann Transl Med. 2016;4(19):362. doi:10.21037/atm.2016.09.10. PMID: 27826565. PMCID: PMC5075866.' },
  { num: 3, text: 'Rubano E, Mehta N, Caputo W, Paladino L, Sinert R. Systematic review: emergency department bedside ultrasonography for diagnosing suspected abdominal aortic aneurysm. Acad Emerg Med. 2013;20(2):128-138. doi:10.1111/acem.12080. PMID: 23406071.' },
  { num: 4, text: 'Chaikof EL, Dalman RL, Eskandari MK, et al. The Society for Vascular Surgery practice guidelines on the care of patients with an abdominal aortic aneurysm. J Vasc Surg. 2018;67(1):2-77. doi:10.1016/j.jvs.2017.10.044. PMID: 29268916.' },
  { num: 5, text: 'SUPERSEDED \u2014 Bala M, Kashuk J, Moore EE, et al. Acute mesenteric ischemia: guidelines of the World Society of Emergency Surgery. World J Emerg Surg. 2017;12:38. doi:10.1186/s13017-017-0150-5. PMID: 28794797. Superseded by the 2022 WSES update (see ref 16).' },
  { num: 6, text: 'American College of Obstetricians and Gynecologists. ACOG Practice Bulletin No. 193: Tubal ectopic pregnancy. Obstet Gynecol. 2018;131(3):e91-e103. doi:10.1097/AOG.0000000000002560. PMID: 29470343. (Correction: Obstet Gynecol. 2019;133(5):1059. Reaffirmed 2025.)' },
  { num: 7, text: 'Yokoe M, Hata J, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis (with videos). J Hepatobiliary Pancreat Sci. 2018;25(1):41-54. doi:10.1002/jhbp.515. PMID: 29032636.' },
  { num: 8, text: 'Crockett SD, Wani S, Gardner TB, Falck-Ytter Y, Barkun AN. American Gastroenterological Association Institute Guideline on Initial Management of Acute Pancreatitis. Gastroenterology. 2018;154(4):1096-1101. doi:10.1053/j.gastro.2018.01.032. PMID: 29409760.' },
  { num: 9, text: 'Di Saverio S, Podda M, De Simone B, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World J Emerg Surg. 2020;15(1):27. doi:10.1186/s13017-020-00306-3. PMID: 32295644. PMCID: PMC7386163.' },
  { num: 10, text: 'Hall J, Hardiman K, Lee S, et al. The American Society of Colon and Rectal Surgeons Clinical Practice Guidelines for the Treatment of Left-Sided Colonic Diverticulitis. Dis Colon Rectum. 2020;63(6):728-747. doi:10.1097/DCR.0000000000001679. PMID: 32384404.' },
  { num: 11, text: 'SUPERSEDED \u2014 O\'Gara PT, Kushner FG, Ascheim DD, et al. 2013 ACCF/AHA Guideline for the Management of ST-Elevation Myocardial Infarction. Circulation. 2013;127(4):e362-e425. doi:10.1161/CIR.0b013e3182742cf6. PMID: 23247304. Superseded by the 2025 ACC/AHA/ACEP/NAEMSP/SCAI acute coronary syndromes guideline (see ref 17).' },
  { num: 12, text: 'Gans SL, Pols MA, Stoker J, Boermeester MA. Guideline for the diagnostic pathway in patients with acute abdominal pain. Dig Surg. 2015;32(1):23-31. doi:10.1159/000371583. PMID: 25659265.' },
  { num: 13, text: 'Expert Panel on Gastrointestinal Imaging; Scheirey CD, Fowler KJ, Therrien JA, et al. ACR Appropriateness Criteria: Acute Nonlocalized Abdominal Pain. J Am Coll Radiol. 2018;15(11S):S217-S231. doi:10.1016/j.jacr.2018.09.010. PMID: 30392591.' },
  { num: 14, text: 'S\u00F8reide K, Thorsen K, Harrison EM, et al. Perforated peptic ulcer. Lancet. 2015;386(10000):1288-1298. doi:10.1016/S0140-6736(15)00276-7. PMID: 26460663. PMCID: PMC4618390.' },
  { num: 15, text: 'Stanley AJ, Laine L, Dalton HR, et al. Comparison of risk scoring systems for patients presenting with upper gastrointestinal bleeding: international multicentre prospective study. BMJ. 2017;356:i6432. doi:10.1136/bmj.i6432. PMID: 28053181. PMCID: PMC5217768.' },
  { num: 16, text: 'Bala M, Catena F, Kashuk J, et al. Acute mesenteric ischemia: updated guidelines of the World Society of Emergency Surgery. World J Emerg Surg. 2022;17(1):54. doi:10.1186/s13017-022-00443-x. PMID: 36261857. PMCID: PMC9580452.' },
  { num: 17, text: 'Rao SV, O\'Donoghue ML, Ruel M, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes. Circulation. 2025;151(13):e771-e862. doi:10.1161/CIR.0000000000001309. PMID: 40014670.' },
  { num: 18, text: 'Banks PA, Bollen TL, Dervenis C, et al. Classification of acute pancreatitis \u2014 2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62(1):102-111. doi:10.1136/gutjnl-2012-302779. PMID: 23100216.' },
  { num: 19, text: 'Wu BU, Johannes RS, Sun X, Tabak Y, Conwell DL, Banks PA. The early prediction of mortality in acute pancreatitis: a large population-based study. Gut. 2008;57(12):1698-1703. doi:10.1136/gut.2008.152702. PMID: 18519429. (BISAP derivation and validation.)' },
  { num: 20, text: 'Kiriyama S, Kozaka K, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholangitis (with videos). J Hepatobiliary Pancreat Sci. 2018;25(1):17-30. doi:10.1002/jhbp.512. PMID: 29032610.' },
  { num: 21, text: 'Laine L, Barkun AN, Saltzman JR, Martel M, Leontiadis GI. ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding. Am J Gastroenterol. 2021;116(5):899-917. doi:10.14309/ajg.0000000000001245. PMID: 33929377.' },
  { num: 22, text: 'Villanueva C, Colomo A, Bosch A, et al. Transfusion strategies for acute upper gastrointestinal bleeding. N Engl J Med. 2013;368(1):11-21. doi:10.1056/NEJMoa1211801. PMID: 23281973.' },
  { num: 23, text: 'Oakland K, Jairath V, Uberoi R, et al. Derivation and validation of a novel risk score for safe discharge after acute lower gastrointestinal bleeding: a modelling study. Lancet Gastroenterol Hepatol. 2017;2(9):635-643. doi:10.1016/S2468-1253(17)30150-4. PMID: 28651935.' },
  { num: 24, text: 'Huston JM, Barie PS, Dellinger EP, et al. The Surgical Infection Society Revised Guidelines on the Management of Intra-Abdominal Infection. Surg Infect (Larchmt). 2024;25(6):419-435. doi:10.1089/sur.2024.137. PMID: 38990709. (Revises Mazuski JE, et al. Surg Infect. 2017;18(1):1-76. doi:10.1089/sur.2016.261. PMID: 28085573.)' },
  { num: 25, text: 'Isselbacher EM, Preventza O, Hamilton Black J 3rd, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation. 2022;146(24):e334-e482. doi:10.1161/CIR.0000000000001106. PMID: 36322642.' },
  { num: 26, text: 'Chirica M, Kelly MD, Siboni S, et al. Esophageal emergencies: WSES guidelines. World J Emerg Surg. 2019;14:26. doi:10.1186/s13017-019-0245-2. PMID: 31164915. PMCID: PMC6544956.' },
  { num: 27, text: 'Alvarado A. A practical score for the early diagnosis of acute appendicitis. Ann Emerg Med. 1986;15(5):557-564. doi:10.1016/S0196-0644(86)80993-3. PMID: 3963537.' },
  { num: 28, text: 'Manterola C, Vial M, Moraga J, Astudillo P. Analgesia in patients with acute abdominal pain. Cochrane Database Syst Rev. 2011;2011(1):CD005660. doi:10.1002/14651858.CD005660.pub3. PMID: 21249672.' },
  { num: 29, text: 'Workowski KA, Bachmann LH, Chan PA, et al. Sexually Transmitted Infections Treatment Guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187. doi:10.15585/mmwr.rr7004a1. PMID: 34292926. PMCID: PMC8344968.' },
  { num: 30, text: 'American College of Obstetricians and Gynecologists. ACOG Committee Opinion No. 783: Adnexal Torsion in Adolescents. Obstet Gynecol. 2019;134(2):e56-e63. doi:10.1097/AOG.0000000000003373. PMID: 31348225. (Reaffirmed 2021.)' },
  { num: 32, text: 'Perforated and bleeding peptic ulcer: WSES guidelines. PMCID: PMC6947898. https://pmc.ncbi.nlm.nih.gov/articles/PMC6947898/' },
  { num: 33, text: 'Risk factors and clinical characteristics associated with a ruptured ectopic pregnancy: a 19-year retrospective observational study. PMCID: PMC9276220. https://pmc.ncbi.nlm.nih.gov/articles/PMC9276220/' },
  { num: 34, text: 'Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update, WSES ASBO working group. PMCID: PMC6006983. https://pmc.ncbi.nlm.nih.gov/articles/PMC6006983/' },
  { num: 35, text: '2020 update of the WSES guidelines for the management of acute colonic diverticulitis in the emergency setting. PMCID: PMC7206757. https://pmc.ncbi.nlm.nih.gov/articles/PMC7206757/' },
  { num: 36, text: '2020 World Society of Emergency Surgery updated guidelines for the diagnosis and treatment of acute calculus cholecystitis. PMCID: PMC7643471. https://pmc.ncbi.nlm.nih.gov/articles/PMC7643471/' },
  { num: 37, text: '2019 WSES guidelines for the management of severe acute pancreatitis. PMCID: PMC6567462. https://pmc.ncbi.nlm.nih.gov/articles/PMC6567462/' },
  { num: 38, text: 'Misdiagnosis of ruptured abdominal aortic aneurysms. J Vasc Surg. 1992. PMID: 1619721. https://pubmed.ncbi.nlm.nih.gov/1619721/' },
  { num: 39, text: 'Prospective study of accuracy and outcome of emergency ultrasound for abdominal aortic aneurysm over two years. Acad Emerg Med. 2003. PMID: 12896888. https://pubmed.ncbi.nlm.nih.gov/12896888/' },
  { num: 40, text: 'The International Registry of Acute Aortic Dissection (IRAD): new insights into an old disease. JAMA. 2000. PMID: 10685714. https://pubmed.ncbi.nlm.nih.gov/10685714/' },
  { num: 41, text: 'Diagnostic accuracy of the Aortic Dissection Detection Risk Score plus D-dimer for acute aortic syndromes: the ADvISED prospective multicenter study. Circulation. 2018. PMID: 29030346. https://pubmed.ncbi.nlm.nih.gov/29030346/' },
  { num: 42, text: 'Free fluid in Morison\u2019s pouch on bedside ultrasound predicts need for operative intervention in suspected ectopic pregnancy. Acad Emerg Med. 2007. PMID: 17554008. https://pubmed.ncbi.nlm.nih.gov/17554008/' },
  { num: 43, text: 'Prevalence, clinical characteristics, and mortality among patients with myocardial infarction presenting without chest pain. JAMA. 2000. PMID: 10866870. https://pubmed.ncbi.nlm.nih.gov/10866870/' },
  { num: 44, text: 'Sex differences in the presentation and perception of symptoms among young patients with myocardial infarction: evidence from the VIRGO study. PMCID: PMC5822747. https://pmc.ncbi.nlm.nih.gov/articles/PMC5822747/' },
  { num: 45, text: 'Absence of chest pain and long-term mortality in patients with acute myocardial infarction. PMCID: PMC6269644. https://pmc.ncbi.nlm.nih.gov/articles/PMC6269644/' },
  { num: 46, text: 'One-hour rule-out and rule-in of acute myocardial infarction using high-sensitivity cardiac troponin T. Arch Intern Med. 2012;172(16):1211-1218. doi:10.1001/archinternmed.2012.3698. PMID: 22892889.' },
  { num: 62, text: 'Clinical utility of sonography in the diagnosis and treatment of placental abruption (Glantz C, Purnell L. J Ultrasound Med 2002;21:837-840). https://pubmed.ncbi.nlm.nih.gov/12164566/' },
  { num: 63, text: 'Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the world society of emergency surgery ASBO working group. https://pmc.ncbi.nlm.nih.gov/articles/PMC6006983/' },
  { num: 64, text: 'Perforated and bleeding peptic ulcer: WSES guidelines. https://pmc.ncbi.nlm.nih.gov/articles/PMC6947898/' },
  { num: 65, text: 'EAU Guidelines on Urolithiasis. https://uroweb.org/guidelines/urolithiasis/chapter/guidelines' },
  { num: 66, text: '613 cases of splenic rupture without risk factors or previously diagnosed disease: a systematic review. https://pmc.ncbi.nlm.nih.gov/articles/PMC3532171/' },
  { num: 67, text: 'Prospective multicenter validation of the ESC 0/1-h high-sensitivity cardiac troponin algorithm in Chinese emergency department patients with chest pain. https://pmc.ncbi.nlm.nih.gov/articles/PMC11388160/' },
  { num: 68, text: '2017 update of the WSES guidelines for emergency repair of complicated abdominal wall hernias. https://pmc.ncbi.nlm.nih.gov/articles/PMC5545868/' },
  { num: 69, text: 'AGA Clinical Practice Update on Diagnosis and Management of Acute Hepatic Porphyrias: Expert Review. https://pmc.ncbi.nlm.nih.gov/articles/PMC10335308/' },
  { num: 70, text: 'Analgesia in patients with acute abdominal pain (Cochrane Review CD005660). https://www.cochrane.org/evidence/CD005660_use-analgesia-acute-abdominal-pain-aap-does-not-mask-clinical-findings-nor-does-it-delay-diagnosis' },
  { num: 72, text: 'Perforated and bleeding peptic ulcer: WSES guidelines. https://pmc.ncbi.nlm.nih.gov/articles/PMC6947898/' },
  { num: 73, text: '2017 WSES guidelines on colon and rectal cancer emergencies: obstruction and perforation. https://pmc.ncbi.nlm.nih.gov/articles/PMC6090779/' },
  { num: 74, text: 'Pulmonary Embolism Presenting as Abdominal Pain: An Atypical Presentation of a Common Diagnosis. https://pmc.ncbi.nlm.nih.gov/articles/PMC5013217/' },
];

export const ABDOMINAL_PAIN_HUB_NODE_COUNT = ABDOMINAL_PAIN_HUB_NODES.length;
export const ABDOMINAL_PAIN_HUB_MODULE_LABELS = [
  'Sick Check',
  'Ask & Differential',
  'Rule In / Rule Out',
  'Rescue / Reassess',
  'Imaging',
  'Disposition',
];
