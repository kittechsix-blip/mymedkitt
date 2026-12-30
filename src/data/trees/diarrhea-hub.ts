// MedKitt — Diarrhea Hub (six-step chief complaint hub)
//
// Sick check, sorting questions, grouped (never ranked) differential with a consult link on
// every line, workup, negative workup, short next-step screens. Treatment stays in `diarrhea`.
//
// BASIS DISCLOSURE (FDA CDS Prong 4): recommendation nodes carry citation[] into
// DIARRHEA_HUB_CITATIONS. This hub does not analyze patient-specific images or signals.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const DIARRHEA_HUB_NODES: DecisionNode[] = [
  // Module 1 — Sick Check
  {
    id: 'dhub-start',
    type: 'info',
    module: 1,
    title: 'Diarrhea — Sick or Not Sick',
    body: '[Skip to the diagnosis list](#/node/dhub-triage)\n\n**First minutes:**\n- Full vital signs and glucose. Look at mentation, perfusion and hydration.\n- **Shock, altered mentation or severe dehydration:** isotonic IV fluid (lactated Ringer\'s or normal saline) now [1].\n- **Severe or out-of-proportion belly pain, or a rigid belly:** this is not gastroenteritis until you have looked for a surgical or vascular cause.\n- Ask about antibiotics, travel, sick contacts and long-term steroids.\n- Possible infectious diarrhea: contact precautions.\n\n**⚠️ DO NOT MISS**\n1. **Mesenteric ischemia** — Clue: sudden pain out of proportion, atrial fibrillation, vascular disease · Rule out: CT angiography; a normal or raised lactate does not settle it [3] · [Consult](#/tree/mesenteric-ischemia)\n2. **Toxic megacolon** — Clue: known colitis or C. difficile, distension, toxic appearance · Rule out: abdominal imaging and exam; no antimotility drugs [1] · [Consult](#/tree/ibd-flare/node/ibd-toxic-megacolon)\n3. **STEC infection with hemolytic uremic syndrome** — Clue: bloody diarrhea, often without fever, then pallor or low urine output · Rule out: Shiga toxin testing, hemoglobin, platelets and creatinine, repeated [1] · [Consult](#/tree/peds-stec-hus)\n4. **Sepsis or toxic shock** — Clue: fever or low temperature, hypotension, diffuse red rash · Rule out: cultures and source search; no single score excludes it · [Consult](#/tree/sepsis)\n5. **Adrenal crisis** — Clue: long-term steroids or adrenal disease, shock with vomiting and diarrhea · Rule out: cortisol sample, but give hydrocortisone without waiting [4] · [Consult](#/tree/adrenal-insufficiency)\n6. **Severe dehydration** — Clue: lethargy, poor perfusion, unable to drink · Rule out: exam, electrolytes, creatinine · [Consult](#/tree/diarrhea/node/diarrhea-dehydration)\n7. **Organophosphate poisoning** — Clue: pesticide exposure, wet lungs, small pupils, slow pulse, sweating · Rule out: clinical toxidrome; treat without waiting for cholinesterase [5] · [Consult](#/tree/cholinergic-toxicity)\n8. **Appendicitis** — Clue: pain before diarrhea, right lower quadrant tenderness · Rule out: ultrasound or CT · [Consult](#/tree/adult-appendicitis)',
    citation: [1, 3, 4, 5],
    calculatorLinks: [{ kind: 'tree', id: 'diarrhea-hub', node: 'dhub-triage', label: 'Skip to the diagnosis list' }],
    safetyLevel: 'critical',
    next: 'dhub-ask',
  },
  // Module 2 — Ask, Differential, Workup
  {
    id: 'dhub-ask',
    type: 'info',
    module: 2,
    title: 'Diarrhea — Five Questions',
    body: '1. **Shock, severe belly pain, a rigid belly, or an older adult with sudden pain?**\n- Yes → **Severe pain, shock or surgical**\n\n2. **Blood in the stool or high fever?**\n- Yes → **Blood or fever**\n\n3. **Watery and new: travel, food, sick contacts, or a child with vomiting?**\n- Yes → **Watery and recent**\n\n4. **New drug, recent antibiotic, chemotherapy, transplant, withdrawal or poison?**\n- Yes → **Drug, toxin or treatment**\n- Recent antibiotic: C. difficile is in **Blood or fever**, even when the stool is watery\n\n5. **More than two weeks, or an older adult who is constipated?**\n- Yes → **Lasting or special situations**',
    citation: [1, 2],
    next: 'dhub-ddx',
  },
  {
    id: 'dhub-ddx',
    type: 'info',
    module: 2,
    title: 'Diarrhea — Differential',
    body: 'Grouped by what you find. Alphabetical within each group, not ranked. A patient can belong to more than one group.\n\n## Severe pain, shock or surgical\n- **Adrenal crisis** — Clue: steroid use or adrenal disease, hypotension · Rule out: give hydrocortisone without waiting for the result [4] · [Consult](#/tree/adrenal-insufficiency)\n- **Anaphylaxis** — Clue: sudden diarrhea, cramps or vomiting after an exposure, with hives, wheeze or low blood pressure [15] · Rule out: clinical diagnosis; give epinephrine on suspicion [15] · [Consult](#/tree/anaphylaxis)\n- **Appendicitis** — Clue: migrating pain, right lower quadrant tenderness · Rule out: ultrasound or CT · [Consult](#/tree/adult-appendicitis)\n- **Appendicitis in a young child** — Clue: child under 3 with diarrhea, fever and belly pain; often mistaken for gastroenteritis [14] · Rule out: repeat exam, ultrasound · [Consult](#/tree/peds-appendicitis)\n- **Bowel obstruction** — Clue: distension, vomiting, prior surgery or hernia; small liquid stools · Rule out: CT abdomen · [Consult](#/tree/bowel-obstruction-volvulus)\n- **Diverticulitis** — Clue: left lower quadrant pain, fever · Rule out: CT abdomen and pelvis · [Consult](#/tree/diverticulitis)\n- **Intussusception** — Clue: infant or toddler, episodic crying, drawing up the legs, late currant jelly stool · Rule out: ultrasound · [Consult](#/tree/intussusception)\n- **Mesenteric ischemia** — Clue: pain out of proportion, atrial fibrillation, clot history · Rule out: CT angiography as soon as possible [3] · [Consult](#/tree/mesenteric-ischemia)\n- **Sepsis** — Clue: hypotension, confusion, fever or low temperature · Rule out: lactate, cultures, source search · [Consult](#/tree/sepsis)\n- **Thyroid storm** — Clue: fever, tachyarrhythmia, agitation, goiter · Rule out: TSH and free T4; treat on clinical grounds · [Consult](#/tree/thyroid/node/thyroid-storm-confirm)\n- **Toxic megacolon** — Clue: colitis with distension and toxic appearance · Rule out: abdominal radiograph or CT, surgery early · [Consult](#/tree/ibd-flare/node/ibd-toxic-megacolon)\n- **Toxic shock syndrome** — Clue: diffuse red rash, hypotension, tampon, packing or wound · Rule out: find and remove the source, cultures · [Consult](#/tree/staph-tss)\n\n## Blood or fever\n- **Amebic or bacterial dysentery after travel** — Clue: bloody stool and fever after travel · Rule out: stool PCR or culture, amoeba testing · [Consult](#/tree/traveler-infections/node/ti-dysentery)\n- **Bacterial colitis** — Clue: fever, cramps, bloody or mucoid stool · Rule out: stool culture or PCR with Shiga toxin [1] · [Consult](#/tree/diarrhea/node/diarrhea-bloody)\n- **Clostridioides difficile** — Clue: recent antibiotic or health care contact, 3 or more unformed stools in 24 h [2] · Rule out: stool testing only when it fits; a positive PCR alone can be colonization [2] · [Consult](#/tree/diarrhea/node/diarrhea-cdiff)\n- **Hemolytic uremic syndrome (STEC)** — Clue: child or adult after bloody diarrhea with pallor, petechiae or low urine output · Rule out: hemoglobin, smear, platelets, creatinine [1] · [Consult](#/tree/peds-stec-hus)\n- **Inflammatory bowel disease** — Clue: weeks of bloody stool, weight loss, joint or eye symptoms · Rule out: flare tests: CBC, CRP, electrolytes, albumin, stool tests including C. difficile; abdominal imaging when severe, distended or toxic [18]; calprotectin, GI · [Consult](#/tree/ibd-flare)\n- **Ischemic colitis** — Clue: older adult, cramps then urge and bloody stool; low flow, stimulant or constipating drug · Rule out: CT, then colonoscopy; no blood or right-sided disease is worse [7] · [Consult](#/tree/ischemic-colitis)\n- **Listeriosis in pregnancy** — Clue: pregnant with fever, with or without diarrhea · Rule out: blood cultures [20] · First steps: IV ampicillin at least 6 g a day if there is no other clear cause and no penicillin allergy, call obstetrics, no loperamide [20] · [Consult](#/tree/diarrhea/node/diarrhea-pregnant)\n- **Lower GI bleed** — Clue: red or maroon blood from the rectum, dizziness · Rule out: vital signs and repeat hemoglobin; a first hemoglobin can be normal [13] · [Consult](#/tree/lower-gi-bleed)\n- **Malaria** — Clue: fever after travel to a malaria area; diarrhea can mislead · Rule out: blood smear for all, plus rapid test if faster [11] · [Consult](#/tree/malaria)\n- **Neutropenic colitis** — Clue: recent chemotherapy, fever, abdominal pain · Rule out: ANC and CT of the abdomen [12] · [Consult](#/tree/febrile-neutropenia)\n- **Typhoid fever** — Clue: travel to South Asia or Africa, fever, abdominal pain · Rule out: blood cultures [1] · [Consult](#/tree/typhoid-fever)\n- **Upper GI bleed** — Clue: black or maroon stool, dizziness · Rule out: hemoglobin, rectal exam · [Consult](#/tree/upper-gi-bleed)\n\n## Watery and recent\n- **Cholera** — Clue: profuse rice-water stool after travel or an outbreak · Rule out: stool testing; replace fluid without waiting · [Consult](#/tree/traveler-infections/node/ti-cholera)\n- **Ciguatera fish poisoning** — Clue: reef fish, then gut symptoms with tingling or reversed hot and cold · Rule out: clinical diagnosis [10] · [Consult](#/tree/ciguatera)\n- **COVID-19 or influenza** — Clue: cough, fever, myalgia · Rule out: viral testing · [Consult](#/tree/influenza-covid)\n- **Food poisoning from a preformed toxin** — Clue: vomiting within hours of a shared meal · Rule out: history · No consult yet — first steps: vomiting within hours of a shared meal; fluids and an antiemetic, no antibiotics, report a cluster\n- **Gastroenteritis in a child** — Clue: vomiting and watery stool, sick contacts · Rule out: first exclude surgical belly, DKA, sepsis and urine infection; grade dehydration · [Consult](#/tree/peds-gastroenteritis)\n- **Scombroid fish poisoning** — Clue: flushing, headache, hives and diarrhea 10 to 60 minutes after fish [10] · Rule out: history; consider fish allergy · No consult yet — first steps: flushing, hives and diarrhea within an hour of fish; antihistamine, treat as anaphylaxis if the airway or pressure is involved\n- **Traveler\'s diarrhea** — Clue: watery stool during or after travel · Rule out: history; test if fever, blood or lasting · [Consult](#/tree/diarrhea/node/diarrhea-travelers)\n- **Viral or mild diarrhea in an adult** — Clue: short illness, well, no blood or fever · Rule out: no testing needed when well · [Consult](#/tree/diarrhea/node/diarrhea-mild)\n\n## Drug, toxin or treatment\n- **Cancer immunotherapy colitis** — Clue: checkpoint inhibitor, new diarrhea · Rule out: exclude infection; call oncology early · [Consult](#/tree/oncological-emergencies/node/onc-ici-colitis)\n- **Chemotherapy diarrhea** — Clue: recent chemotherapy or targeted agent · Rule out: CBC, electrolytes, exclude infection · [Consult](#/tree/onc-drug-side-effects)\n- **Colchicine or mushroom poisoning** — Clue: severe delayed diarrhea, colchicine use or foraged mushrooms · Rule out: exposure history, liver tests, blood counts · No consult yet — first steps: late-onset severe diarrhea with organ failure; poison center early, liver tests and blood counts, ICU\n- **Digoxin toxicity** — Clue: nausea, visual change, bradycardia or arrhythmia · Rule out: digoxin level, potassium, ECG · [Consult](#/tree/digoxin-toxicity)\n- **Iron overdose** — Clue: vomiting and diarrhea after iron ingestion · Rule out: iron level, radiograph · [Consult](#/tree/iron-od)\n- **Lithium toxicity** — Clue: tremor, confusion, on lithium · Rule out: lithium level, creatinine, sodium · [Consult](#/tree/lithium-toxicity)\n- **Metformin, laxative or magnesium** — Clue: new or increased medicine · Rule out: drug list; bicarbonate, lactate and magnesium if unwell · No consult yet — first steps: drug list, stop the drug, bicarbonate, lactate and magnesium if unwell\n- **Opioid withdrawal** — Clue: yawning, piloerection, large pupils, cramps · Rule out: history and exam · [Consult](#/tree/opioid-withdrawal)\n- **Organophosphate or cholinergic toxicity** — Clue: salivation, sweating, bronchorrhea, small pupils · Rule out: clinical toxidrome [5] · [Consult](#/tree/cholinergic-toxicity)\n- **Serotonin syndrome** — Clue: serotonergic drugs, clonus, hyperreflexia · Rule out: medication history and exam · [Consult](#/tree/serotonin-syndrome)\n- **Transplant patient with diarrhea** — Clue: solid organ or stem cell transplant · Rule out: drug levels, infection testing, call the transplant team · [Consult](#/tree/transplant-patient-ed/node/tpe-diarrhea-severe)\n\n## Lasting or special situations\n- **Allergy to red meat (alpha-gal)** — Clue: tick bites, symptoms hours after beef, pork or lamb · Rule out: history and alpha-gal IgE · [Consult](#/tree/alpha-gal-syndrome)\n- **Celiac disease or microscopic colitis** — Clue: weight loss or anemia; watery stool in an older woman on an NSAID, PPI or SSRI [6] · Rule out: celiac serology [8]; colon biopsy for microscopic colitis [6] · No consult yet — first steps: weight loss, anemia or an older woman on an NSAID; blood count, celiac serology, GI referral\n- **Food protein enterocolitis in an infant** — Clue: repetitive vomiting hours after a new food, pallor, lethargy · Rule out: history; exclude sepsis and surgical causes · [Consult](#/tree/fpies)\n- **Giardia or other parasite** — Clue: lasting diarrhea, travel, untreated water · Rule out: stool parasite testing [1] · [Consult](#/tree/traveler-infections/node/ti-persistent-diarrhea)\n- **High ileostomy output** — Clue: ileostomy with rising output, thirst, low urine · Rule out: creatinine, sodium, magnesium · [Consult](#/tree/surgical-complications/node/sc-ileostomy-high-output-and-dehydration)\n- **HIV with gut infection** — Clue: known or possible HIV, weight loss · Rule out: HIV test, CD4 count, broader stool testing [1] · [Consult](#/tree/hiv/node/hiv-gi-oi)\n- **Irritable bowel syndrome** — Clue: long history, pain linked to stooling, normal weight · Rule out: celiac serology and fecal calprotectin [9] · No consult yet — first steps: long history with normal weight and blood tests; not a new diagnosis for an older adult in the ED\n- **Stool leaking around an impaction** — Clue: older or immobile adult, constipation then watery soiling · Rule out: rectal exam; imaging if the belly is tender · [Consult](#/tree/constipation/node/const-impaction-assess)',
    citation: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 18, 20],
    next: 'dhub-workup',
  },
  {
    id: 'dhub-workup',
    type: 'info',
    module: 2,
    title: 'Diarrhea — Workup',
    body: '**For everyone**\n- Vital signs and hydration. Abdominal exam. Rectal exam when there is blood or constipation.\n- Drug and recent antibiotic list, travel, food, sick contacts.\n- A well adult with short watery diarrhea and no red flags often needs no tests.\n\n**By group**\n\n| Patient | Add |\n|---|---|\n| Pregnant with fever | Think Listeria: blood cultures, IV ampicillin at least 6 g a day if there is no other clear cause and no penicillin allergy, call obstetrics, no loperamide [20] |\n| Unwell or dehydrated | Sodium, potassium, bicarbonate, creatinine, lactate |\n| Fever, blood or mucus, severe cramps or sepsis | Stool culture or PCR including Shiga toxin [1] |\n| Septic, under 3 months, immunocompromised or possible enteric fever | Blood cultures [1] |\n| Antibiotic or health care risk | C. difficile test if 3 or more unformed stools in 24 h [2] |\n| Bloody diarrhea in a child | Hemoglobin, platelets, smear, creatinine [1] |\n| Adult with blood in the stool | CBC, electrolytes, creatinine, INR; type and screen when bleeding is more than streaks [16] |\n| Older adult with cramps then new bloody stool, or suspected colon ischemia | CT with IV and oral contrast, even when pain is mild [17] |\n| Known or suspected inflammatory bowel disease flare | CBC, CRP, electrolytes, albumin, stool culture and C. difficile test; abdominal film or CT when severe, distended or toxic [18] |\n| Severe pain | CT with contrast; CT angiography if ischemia [3] |\n| 14 days or more | Stool parasites; CBC, electrolytes, CRP, celiac serology, fecal calprotectin [19]; think of inflammatory or irritable bowel disease [1] |\n\n**What results mean**\n- A first hemoglobin can be normal in an active bleed [13].\n- Falling platelets or hemoglobin after bloody diarrhea means hemolytic uremic syndrome until proven otherwise [1].\n- A positive C. difficile PCR alone may be colonization [2].\n- A high lactate with pain is ischemia until excluded; a normal lactate does not exclude it [3].\n- While STEC is possible, do not give antibiotics [1].\n- No loperamide under 18, or at any age with suspected toxic megacolon or diarrhea with fever [1].\n- Nothing found and the patient is well: [negative workup](#/node/dhub-negative).',
    citation: [1, 2, 3, 13, 16, 17, 18, 19, 20],
    next: 'dhub-triage',
  },
  {
    id: 'dhub-negative',
    type: 'result',
    module: 2,
    title: 'Negative Workup — Observe or Discharge',
    body: '**Observe or admit**\n- Vital signs that do not correct, cannot keep fluids down, or acute kidney injury or a significant electrolyte problem.\n- Very old or frail, immunocompromised, severe or unexplained pain, or bloody stool with falling platelets or hemoglobin.\n\n**Discharge only when**\n- Well-appearing, vital signs normal or explained, drinking, and passing urine.\n- None of the diagnoses on the DO NOT MISS list fits.\n- Any pending stool test has a named person to follow it.\n\n**Fluids**\nReduced osmolarity oral rehydration solution for mild to moderate dehydration [1].\n\n**Return precautions**\nReturn for blood in the stool, fainting, little or no urine, severe or constant belly pain, high fever, confusion, or vomiting that stops fluids.\n\n**Follow-up**\nPrimary care if diarrhea is still present at 14 days [1], sooner for weight loss or new symptoms.',
    recommendation: 'Discharge the well, drinking patient with clear return precautions and a named person for any pending stool test.',
    citation: [1],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  // Module 3 — Next Step
  {
    id: 'dhub-triage',
    type: 'question',
    module: 3,
    title: 'Diarrhea — What Fits Best?',
    body: 'Take the most dangerous problem first. If it is ruled out, come back and take the next one.',
    options: [
      { label: 'Shock or severe dehydration', description: 'Hypotension, altered mentation or poor perfusion', next: 'dhub-shock', urgency: 'critical' },
      { label: 'Severe belly pain or rigid belly', description: 'Surgical or vascular cause first', next: 'dhub-belly', urgency: 'critical' },
      { label: 'Blood in the stool or high fever', description: 'STEC, colitis, C. difficile', next: 'dhub-blood', urgency: 'urgent' },
      { label: 'Child', description: 'Dehydration, mimics, when to worry', next: 'dhub-child', urgency: 'urgent' },
      { label: 'Stable: pick a diagnosis', description: 'Differential by findings, with consult links', next: 'dhub-ddx' },
      { label: 'None of these fit, stable: well-appearing, no red flags', description: 'Observe or discharge criteria', next: 'dhub-negative' },
    ],
    citation: [1, 3],
    safetyLevel: 'critical',
  },
  {
    id: 'dhub-shock',
    type: 'result',
    module: 3,
    title: 'Shock or Severe Dehydration — Fluids Now',
    body: '- Isotonic IV fluid (lactated Ringer\'s or normal saline) for severe dehydration, shock or altered mentation, or when oral rehydration fails [1].\n- Glucose, electrolytes, creatinine, lactate.\n- Fever or suspected infection: cultures and [Sepsis Management](#/tree/sepsis).\n- Steroid use or adrenal disease: hydrocortisone without waiting [4], [Adrenal Insufficiency](#/tree/adrenal-insufficiency).\n- Once perfusing and able to drink, switch to reduced osmolarity oral rehydration solution [1].\n\nContinue in [Dehydration](#/tree/diarrhea/node/diarrhea-dehydration).',
    recommendation: 'Give isotonic IV fluid now and look for sepsis and adrenal crisis.',
    citation: [1, 4],
    safetyLevel: 'critical',
    confidence: 'recommended',
    next: 'dhub-ddx',
  },
  {
    id: 'dhub-belly',
    type: 'result',
    module: 3,
    title: 'Severe Pain — Surgical or Vascular First',
    body: '- Sudden pain out of proportion: CT angiography as soon as possible, and call surgery [3]. [Mesenteric Ischemia](#/tree/mesenteric-ischemia)\n- Distended and toxic with colitis: [Toxic Megacolon](#/tree/ibd-flare/node/ibd-toxic-megacolon)\n- Cramps then bloody stool: [Ischemic Colitis](#/tree/ischemic-colitis)\n- Right lower quadrant pain: [Appendicitis](#/tree/adult-appendicitis)\n- No antimotility drugs.',
    recommendation: 'Examine for a surgical or vascular cause before calling it gastroenteritis.',
    citation: [1, 3],
    safetyLevel: 'critical',
    confidence: 'recommended',
    next: 'dhub-ddx',
  },
  {
    id: 'dhub-blood',
    type: 'result',
    module: 3,
    title: 'Blood or Fever — Test Before Treating',
    body: '- Adult with blood in the stool: CBC, electrolytes, creatinine, INR; type and screen when bleeding is more than streaks [16].\n- Stool culture or PCR including Shiga toxin [1].\n- While STEC O157, a Shiga toxin 2 strain or an unknown toxin type is possible, do not give antibiotics [1].\n- No loperamide with fever or suspected toxic megacolon [1].\n- Pregnant with fever: think Listeria. Blood cultures, IV ampicillin at least 6 g a day if there is no other clear cause and no penicillin allergy, call obstetrics, no loperamide [20].\n- Antibiotic exposure with 3 or more unformed stools in 24 h: test for C. difficile [2].\n- Empiric treatment, when indicated, is in [Bloody Diarrhea](#/tree/diarrhea/node/diarrhea-bloody).\n- Child: hemoglobin, platelets and creatinine, then [STEC and HUS](#/tree/peds-stec-hus).',
    recommendation: 'Send stool testing and hold antibiotics and antimotility drugs until STEC is excluded.',
    citation: [1, 2, 16, 20],
    safetyLevel: 'warning',
    confidence: 'recommended',
    next: 'dhub-ddx',
  },
  {
    id: 'dhub-child',
    type: 'result',
    module: 3,
    title: 'Child — Grade Dehydration and Look for Mimics',
    body: '- First ask whether it is really gastroenteritis: surgical belly, DKA, sepsis, raised brain pressure, urine infection, poisoning.\n- Grade dehydration with the [Clinical Dehydration Scale](#/calculator/peds-dehydration-scale).\n- Reduced osmolarity oral rehydration solution first for mild to moderate dehydration; isotonic IV fluid for severe dehydration or shock [1].\n- No antimotility drugs under 18 [1].\n\nContinue in [Gastroenteritis in Children](#/tree/peds-gastroenteritis).',
    recommendation: 'Exclude the mimics, rehydrate by mouth when possible, and give no antimotility drugs.',
    citation: [1],
    safetyLevel: 'warning',
    confidence: 'recommended',
    next: 'dhub-ddx',
  },
];

export const DIARRHEA_HUB_CRITICAL_ACTIONS = [
  { text: 'Shock, altered mentation or severe dehydration: isotonic IV fluid now.', nodeId: 'dhub-shock' },
  { text: 'Severe or out-of-proportion pain: look for a surgical or vascular cause first.', nodeId: 'dhub-belly' },
  { text: 'STEC possible: no antibiotics and no antimotility drugs; watch hemoglobin, platelets and creatinine.', nodeId: 'dhub-blood' },
  { text: 'Child: exclude mimics and grade dehydration; no antimotility drugs.', nodeId: 'dhub-child' },
];

export const DIARRHEA_HUB_NODE_COUNT = DIARRHEA_HUB_NODES.length;

export const DIARRHEA_HUB_MODULE_LABELS = ['Sick Check', 'Ask & Workup', 'Next Step'];

export const DIARRHEA_HUB_CITATIONS: Citation[] = [
  { num: 1, text: 'Shane AL, Mody RK, Crump JA, et al. 2017 Infectious Diseases Society of America Clinical Practice Guidelines for the Diagnosis and Management of Infectious Diarrhea. Clin Infect Dis. 2017;65(12):e45-e80. https://www.idsociety.org/practice-guideline/infectious-diarrhea/' },
  { num: 2, text: 'McDonald LC, Gerding DN, Johnson S, et al. Clinical Practice Guidelines for Clostridium difficile Infection in Adults and Children: 2017 Update by IDSA and SHEA. Clin Infect Dis. 2018;66(7):e1-e48. https://www.idsociety.org/practice-guideline/clostridium-difficile/' },
  { num: 3, text: 'Bala M, Kashuk J, Moore EE, et al. Acute mesenteric ischemia: guidelines of the World Society of Emergency Surgery. World J Emerg Surg. 2017;12:38.' },
  { num: 4, text: 'Arlt W; Society for Endocrinology Clinical Committee. Emergency management of acute adrenal insufficiency (adrenal crisis) in adult patients. Endocr Connect. 2016;5(5):G1-G3. doi:10.1530/EC-16-0054.' },
  { num: 5, text: 'Eddleston M, Buckley NA, Eyer P, Dawson AH. Management of acute organophosphorus pesticide poisoning. Lancet. 2008;371(9612):597-607. doi:10.1016/S0140-6736(07)61202-1.' },
  { num: 6, text: 'Miehlke S, Guagnozzi D, Zabana Y, et al. European guidelines on microscopic colitis: United European Gastroenterology and European Microscopic Colitis Group statements and recommendations. United European Gastroenterol J. 2021. doi:10.1177/2050640620951905.' },
  { num: 7, text: 'Montoro MA, Brandt LJ, Santolaria S, et al. Clinical patterns and outcomes of ischaemic colitis: results of the CIE study. Scand J Gastroenterol. 2011;46(2):236-246. doi:10.3109/00365521.2010.525794.' },
  { num: 8, text: 'Rubio-Tapia A, Hill ID, Semrad C, et al. American College of Gastroenterology Guidelines Update: Diagnosis and Management of Celiac Disease. Am J Gastroenterol. 2023;118(1):59-76. doi:10.14309/ajg.0000000000002075.' },
  { num: 9, text: 'Lacy BE, Pimentel M, Brenner DM, et al. ACG Clinical Guideline: Management of Irritable Bowel Syndrome. Am J Gastroenterol. 2021;116(1):17-44. doi:10.14309/ajg.0000000000001036.' },
  { num: 10, text: 'Centers for Disease Control and Prevention. CDC Yellow Book: Food Poisoning from Marine Toxins. https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/food-poisoning-from-marine-toxins.html' },
  { num: 11, text: 'Centers for Disease Control and Prevention. CDC Yellow Book: Malaria. https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/malaria.html' },
  { num: 12, text: 'Gorschlüter M, Mey U, Strehl J, et al. Neutropenic enterocolitis in adults: systematic analysis of evidence quality. Eur J Haematol. 2005;75(1):1-13. doi:10.1111/j.1600-0609.2005.00442.x.' },
  { num: 13, text: 'Costa AP, Pereira CL, Garção A, Rodrigues A. Transfusion practices in gastrointestinal bleeding: a tertiary care single-centre analysis. Clin Appl Thromb Hemost. 2022;28:10760296221087219. doi:10.1177/10760296221087219' },
  { num: 14, text: 'Horwitz JR, Gursoy M, Jaksic T, Lally KP. Importance of diarrhea as a presenting symptom of appendicitis in very young children. Am J Surg. 1997;173(2):80-82. PMID: 9074368.' },
  { num: 15, text: 'Cardona V, Ansotegui IJ, Ebisawa M, et al. World Allergy Organization anaphylaxis guidance 2020. World Allergy Organ J. 2020;13(10):100472. doi:10.1016/j.waojou.2020.100472' },
  { num: 16, text: 'Strate LL, Gralnek IM. ACG Clinical Guideline: Management of Patients With Acute Lower Gastrointestinal Bleeding. Am J Gastroenterol. 2016;111(4):459-474. PMID: 26925883.' },
  { num: 17, text: 'Brandt LJ, Feuerstadt P, Longstreth GF, Boley SJ. ACG clinical guideline: epidemiology, risk factors, patterns of presentation, diagnosis, and management of colon ischemia. Am J Gastroenterol. 2015;110(1):18-44. PMID: 25559486.' },
  { num: 18, text: 'Lamb CA, Kennedy NA, Raine T, et al. British Society of Gastroenterology consensus guidelines on the management of inflammatory bowel disease in adults. Gut. 2019;68(Suppl 3):s1-s106. PMID: 31562236.' },
  { num: 19, text: 'Arasaradnam RP, Brown S, Forbes A, et al. Guidelines for the investigation of chronic diarrhoea in adults: British Society of Gastroenterology, 3rd edition. Gut. 2018;67(8):1380-1399. PMID: 29653941.' },
  { num: 20, text: 'American College of Obstetricians and Gynecologists. Committee Opinion No. 614: Management of pregnant women with presumptive exposure to Listeria monocytogenes. Obstet Gynecol. 2014;124(6):1241-1244. doi:10.1097/01.AOG.0000457501.73326.6c' },
];
