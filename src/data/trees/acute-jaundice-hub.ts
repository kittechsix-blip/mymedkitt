// MedKitt — Acute Jaundice Hub (six-step chief complaint hub, type: 'hub')
//
// Sick check and do-not-miss list, sorting questions, differential grouped by findings
// (never ranked) with a consult link on each line, workup, negative workup, then the
// time-critical diagnosis screens. The consults hold the detail.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const ACUTE_JAUNDICE_HUB_NODES: DecisionNode[] = [
  // ============================================================
  // Module 1 — Sick Check
  // ============================================================
  {
    id: 'aj-start',
    type: 'info',
    module: 1,
    title: 'Acute Jaundice — Sick or Not Sick',
    body: '[Hub Steps Summary](#/info/aj-steps)\n\n[Hub Stop / Pitfalls](#/info/aj-stop)\n\n[Skip to the diagnosis list](#/node/aj-triage)\n\n**First minutes:**\n- Look at mental status, vital signs, glucose, bleeding and the abdomen.\n- **West Haven grade 2 or higher (lethargy, disorientation) with jaundice:** treat as acute liver failure until proven otherwise.\n- **Start resuscitation alongside the workup** for West Haven grade 2 or higher encephalopathy, INR ≥1.5 with altered mental status, Reynolds pentad, hypotension with jaundice, or severe coagulopathic bleeding: resuscitation bay, two large-bore IVs, monitor, type and cross, lactate, ammonia, [N-acetylcysteine](#/drug/n-acetylcysteine/established hepatic failure) ready, transplant center on the line.\n\n**⚠️ DO NOT MISS**\n1. **Acetaminophen hepatotoxicity** — Clue: any acute or repeated supratherapeutic dosing, AST and ALT in the thousands · Rule out: acetaminophen level, AST, ALT, INR; start NAC early; a low late level does not exclude it [17] · [Consult](#/tree/acetaminophen)\n2. **Acute cholangitis** — Clue: fever, right upper quadrant pain, jaundice; with hypotension and confusion it is severe · Rule out: liver tests, blood cultures, ultrasound; antibiotics within 1 hour and biliary drainage; a missing Charcot triad does not exclude it [4] · [Consult](#/tree/gallbladder/node/gb-cholangitis-assess)\n3. **Acute liver failure** — Clue: encephalopathy with INR ≥1.5 and no cirrhosis [7] · Rule out: INR and serial mental status exam; call the transplant center early · [Consult](#/tree/hepatitis/node/hep-alf-management)\n4. **Acute fatty liver of pregnancy or HELLP** — Clue: pregnant or recently delivered with nausea, abdominal pain, hypertension or confusion · Rule out: glucose, platelets, liver tests, INR, obstetrics · [Consult](#/tree/pregnancy-liver-disease)\n5. **Hemolysis or TTP** — Clue: pallor with jaundice, falling hemoglobin, low platelets, neurologic signs · Rule out: CBC, smear, reticulocytes, LDH, haptoglobin [24] · [Consult](#/tree/ttp)\n6. **Ischemic hepatitis or sepsis** — Clue: recent shock, arrest or hypotension, AST and ALT above 1000 · Rule out: trend AST and ALT, lactate, cultures; send an acetaminophen level anyway · [Consult](#/tree/hepatitis/node/hep-ischemic)\n7. **Neonatal jaundice** — Clue: yellow newborn, poor feeding, sleepy or high-pitched cry · Rule out: total and direct bilirubin, examination for sepsis and hemolysis [28] · [Consult](#/tree/neonatal-jaundice)\n8. **Severe malaria** — Clue: fever after travel to a malaria area · Rule out: blood smear, plus rapid test if faster · [Consult](#/tree/malaria)',
    citation: [4, 7, 17, 24, 28],
    next: 'aj-ask',
    calculatorLinks: [{ kind: 'tree', id: 'acute-jaundice-hub', node: 'aj-triage', label: 'Skip to the diagnosis list' }],
    safetyLevel: 'critical',
  },

  // ============================================================
  // Module 2 — Ask, Differential, Workup
  // ============================================================
  {
    id: 'aj-ask',
    type: 'info',
    module: 2,
    title: 'Acute Jaundice — Five Questions',
    body: '1. **Confused, bleeding, or INR 1.5 or higher?**\n- Yes, the liver may be failing → **Liver cell injury**\n\n2. **Fever or right upper quadrant pain?**\n- Yes, look for an infected or blocked duct → **Blocked or infected bile duct**\n- Fever with ducts not dilated, sepsis or travel → **Cholestasis without a blocked duct**\n- Fever with a normal right upper quadrant ultrasound: check AST and ALT for viral, alcohol-associated or drug-induced hepatitis → **Liver cell injury**\n\n3. **Is the bilirubin mostly indirect?**\n- With anemia → **Hemolysis**\n- Isolated, with normal blood count and liver tests, or yellow skin with white sclerae → **Usually harmless**\n\n4. **AST and ALT very high, or a bile duct pattern (alkaline phosphatase and GGT out of proportion)?**\n- AST and ALT dominant → **Liver cell injury**\n- Alkaline phosphatase dominant, or painless jaundice with weight loss → **Blocked or infected bile duct**\n- Alkaline phosphatase dominant with normal ducts → **Cholestasis without a blocked duct**\n\n5. **Newborn, pregnant or recently delivered?**\n- Yes → **Newborn or pregnant**',
    citation: [7, 27],
    next: 'aj-ddx',
  },
  {
    id: 'aj-ddx',
    type: 'info',
    module: 2,
    title: 'Acute Jaundice — Differential',
    body: 'Grouped by what you find. Alphabetical within each group, not ranked. A patient can belong to more than one group.\n\n## Blocked or infected bile duct\n- **Acute cholangitis** — Clue: fever, right upper quadrant pain, jaundice · Rule out: liver tests, blood cultures, ultrasound; no Charcot triad does not exclude it · [Consult](#/tree/gallbladder/node/gb-cholangitis-assess)\n- **Common bile duct stone** — Clue: colicky right upper quadrant pain, gallstones, alkaline phosphatase high · Rule out: ultrasound, then MRCP or endoscopic ultrasound · [Consult](#/tree/gallbladder/node/gb-choledocholithiasis)\n- **Gallstone pancreatitis** — Clue: epigastric pain to the back, vomiting · Rule out: lipase, ultrasound · [Consult](#/tree/acute-pancreatitis)\n- **Pancreatic or bile duct cancer** — Clue: painless jaundice, weight loss, age 50 or older · Rule out: ultrasound, then CT with pancreatic protocol or MRCP · [Work it up](#/node/aj-exc-obstruction)\n\n## Liver cell injury\n- **Acetaminophen hepatotoxicity** — Clue: acute or repeated supratherapeutic dosing · Rule out: acetaminophen level, AST, ALT, INR; a low late level does not exclude it · [Consult](#/tree/acetaminophen)\n- **Acute liver failure** — Clue: encephalopathy, rising INR, no cirrhosis · Rule out: INR, serial mental status, glucose · [Consult](#/tree/hepatitis/node/hep-alf-management)\n- **Alcohol-associated hepatitis** — Clue: heavy alcohol use, AST more than twice ALT · Rule out: history, AST and ALT pattern, exclude infection and obstruction · [Consult](#/tree/hepatitis/node/hep-alcohol)\n- **Autoimmune hepatitis** — Clue: other autoimmune disease, high IgG · Rule out: ANA, smooth muscle antibody, IgG, viral serology · [Work it up](#/node/aj-exc-aih)\n- **Budd-Chiari syndrome** — Clue: abdominal pain, ascites, large liver, hypercoagulable state · Rule out: hepatic vein Doppler ultrasound · [Work it up](#/node/aj-exc-budd-chiari)\n- **Decompensated cirrhosis** — Clue: known liver disease, ascites, spider angiomata, new confusion or bleeding · Rule out: liver tests, INR, ultrasound; tap ascites for infection · [Consult](#/tree/decompensated-cirrhosis)\n- **Drug-induced liver injury** — Clue: new medicine, supplement or herbal product · Rule out: full drug and supplement timeline, exclude viral and biliary causes · [Consult](#/tree/hepatitis/node/hep-dili)\n- **Ischemic hepatitis** — Clue: recent shock, arrest or severe hypoxia · Rule out: AST and ALT that fall quickly once perfusion returns · [Consult](#/tree/hepatitis/node/hep-ischemic)\n- **Thyroid storm** — Clue: fever, tachycardia, agitation or heart failure with jaundice or known hyperthyroidism [30] · Rule out: TSH, then free T4 and T3; the diagnosis is clinical · [Consult](#/tree/thyroid/node/thyroid-storm-confirm)\n- **Viral hepatitis** — Clue: prodrome, exposure, travel, injection drug use · Rule out: hepatitis A, B, C and E serology and HCV RNA · [Consult](#/tree/hepatitis/node/hep-viral)\n- **Wilson disease** — Clue: age under 40, hemolysis, low alkaline phosphatase, AST above ALT · Rule out: ceruloplasmin, 24-hour urine copper, slit-lamp exam · [Work it up](#/node/aj-exc-wilson)\n\n## Hemolysis\n- **DIC** — Clue: sepsis, trauma, cancer or obstetric emergency with bleeding · Rule out: platelets, INR, fibrinogen, D-dimer, smear · [Consult](#/tree/dic)\n- **Hemolytic anemia** — Clue: pallor, dark urine, known G6PD deficiency or new drug · Rule out: reticulocytes, LDH, haptoglobin, smear, direct antiglobulin test · [Consult](#/tree/hemolytic-anemia)\n- **Malaria** — Clue: fever after travel to a malaria area · Rule out: blood smear, plus rapid test if faster · [Consult](#/tree/malaria)\n- **Sickle cell crisis** — Clue: known sickle cell disease, pain, falling hemoglobin · Rule out: CBC, reticulocytes, bilirubin, compare with baseline · [Consult](#/tree/sickle-cell)\n- **Transfusion reaction** — Clue: recent blood products, fever, back pain, dark urine · Rule out: stop the transfusion, notify the blood bank, direct antiglobulin test · [Consult](#/tree/hemolytic-anemia/node/hemolytic-anemia-transfusion-rxn)\n- **TTP** — Clue: low platelets, schistocytes, neurologic or kidney findings · Rule out: CBC, smear, ADAMTS13 before plasma exchange · [Consult](#/tree/ttp)\n\n## Cholestasis without a blocked duct\n- **Intrahepatic cholestasis** — Clue: itching, alkaline phosphatase high, ducts not dilated · Rule out: drug history, antimitochondrial antibody, MRCP · [Consult](#/tree/hepatitis/node/hep-intrahepatic)\n- **Leptospirosis** — Clue: water or animal exposure, fever, calf pain, red eyes, kidney injury · Rule out: serology or PCR; treat on suspicion · [Consult](#/tree/traveler-infections/node/ti-leptospirosis)\n- **Sepsis** — Clue: infection with organ dysfunction · Rule out: lactate, blood cultures, source search · [Consult](#/tree/sepsis)\n\n## Newborn or pregnant\n- **Acute fatty liver or cholestasis of pregnancy** — Clue: third trimester itch, vomiting, abdominal pain or jaundice · Rule out: glucose, liver tests, INR, bile acids, obstetrics · [Consult](#/tree/pregnancy-liver-disease)\n- **HELLP syndrome** — Clue: pregnant or postpartum, hypertension, right upper quadrant pain · Rule out: platelets, AST, ALT, LDH, smear · [Consult](#/tree/htn-pregnancy/node/htnp-hellp)\n- **Neonatal jaundice** — Clue: yellow baby in the first weeks · Rule out: total and direct bilirubin; pale stool or raised direct bilirubin needs urgent workup · [Consult](#/tree/neonatal-jaundice)\n\n## Usually harmless\n- **Gilbert syndrome** — Clue: mild indirect bilirubin, worse with fasting or illness, otherwise well · Rule out: normal liver tests and blood count · No consult yet — first steps: repeat the fractionated bilirubin when fed and well, confirm normal liver tests and blood count, primary care follow-up\n- **Skin yellow from carotene, eyes white** — Clue: yellow palms and soles, high carrot or squash intake · Rule out: white sclerae · No consult yet — first steps: confirm the sclerae are white and ask about diet; no jaundice testing is needed',
    citation: [4, 7, 17, 21, 24, 27, 28, 30],
    next: 'aj-workup',
  },
  {
    id: 'aj-workup',
    type: 'info',
    module: 2,
    title: 'Acute Jaundice — Workup',
    body: '**For everyone**\n- Repeat vital signs. Fever, hypotension and jaundice are Reynolds pentad until proven otherwise; fast breathing may be compensation for metabolic acidosis.\n- Sclerae show jaundice at a bilirubin of about 2.5 mg/dL and skin at about 4 to 5 mg/dL [2,15].\n- Exam: asterixis, slurred speech, tremor; purpura, petechiae, ecchymosis or fresh IV-site bleeding (coagulopathy); pallor (hemolysis); spider angiomata and palmar erythema (chronic liver disease); Murphy sign, large liver, ascites, painless palpable gallbladder.\n- Fractionated bilirubin, CBC, chemistry, AST, ALT, alkaline phosphatase, GGT, albumin, INR [27].\n- Acetaminophen level, even when the patient denies taking it [17]. Pregnancy test when pregnancy is possible.\n- Right upper quadrant ultrasound [21].\n\n**By group**\n\n| Finding | Add |\n|---|---|\n| Fever or right upper quadrant pain | Blood cultures, lipase, lactate |\n| Confusion or raised INR | Glucose every hour, ammonia, blood gas, lactate, viral serology, type and screen |\n| AST and ALT dominant | Hepatitis serology, ANA, smooth muscle antibody, IgG; ceruloplasmin if under 40 |\n| Indirect bilirubin with anemia | Smear, reticulocytes, LDH, haptoglobin, direct antiglobulin test, fibrinogen |\n| Dilated ducts or painless jaundice | CT with pancreatic protocol or MRCP |\n| Ascites | Diagnostic paracentesis, hepatic vein Doppler |\n\n**What results mean**\n- A raised conjugated bilirubin means liver cell disease or blocked bile flow [27].\n- A normal ultrasound does not exclude early obstruction or any liver cell cause [21].\n- A low acetaminophen level late after ingestion does not exclude acetaminophen injury [17].\n- A rising INR or any new confusion means acute liver failure is possible; call the transplant center [7].\n- Nothing dangerous found and the patient is well: [negative workup](#/node/aj-negative).',
    citation: [2, 7, 15, 17, 21, 27],
    next: 'aj-triage',
  },
  {
    id: 'aj-negative',
    type: 'result',
    module: 2,
    title: 'Negative Workup — Observe or Discharge',
    body: '**Observe or admit**\n- Any encephalopathy, INR 1.5 or higher, AST or ALT climbing, or bilirubin climbing quickly.\n- New jaundice at age 50 or older without a clear benign cause, or a painless bile duct pattern.\n- Pregnancy status unknown, cannot take fluids, or cannot return for a recheck.\n\n**Discharge only when**\n- Mental status is normal, INR is below 1.5, liver tests and bilirubin are not rising and fluids stay down.\n- The acetaminophen level is negligible and none of the diagnoses on the DO NOT MISS list fits.\n- Hepatology or primary care follow-up is booked in 48 to 72 hours, with a named person for pending results.\n\n**Return precautions**\nReturn now for deeper yellow color, confusion or drowsiness, fever, new abdominal pain, vomiting, darker urine with pale stool, or any bleeding.\n\nUntil cleared: no acetaminophen, NSAIDs, alcohol or new supplements.',
    citation: [7, 17, 27],
    recommendation: 'Discharge the well adult only with normal mental status, INR below 1.5, stable liver tests, a negligible acetaminophen level and follow-up in 48 to 72 hours.',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // ============================================================
  // Module 3 — Rule In or Out
  // ============================================================
  {
    id: 'aj-triage',
    type: 'question',
    module: 3,
    title: 'Acute Jaundice — What Fits Best?',
    body: 'Start with the most dangerous diagnosis that fits. Use its tests or imaging to rule it out, keep testing, or confirm and treat. If ruled out, come back and work the next one.',
    citation: [4, 7, 17],
    options: [
      { label: 'Fever, right upper quadrant pain, jaundice', description: 'Cholangitis', next: 'aj-exc-cholangitis', urgency: 'critical' },
      { label: 'Acetaminophen exposure or unexplained very high AST and ALT', description: 'Acetaminophen hepatotoxicity', next: 'aj-exc-apap', urgency: 'critical' },
      { label: 'Encephalopathy with INR 1.5 or higher, no cirrhosis', description: 'Acute liver failure', next: 'aj-exc-alf', urgency: 'critical' },
      { label: 'Indirect bilirubin with anemia', description: 'Hemolysis or TTP', next: 'aj-exc-hemolysis', urgency: 'critical' },
      { label: 'Recent shock or arrest with AST and ALT above 1000', description: 'Ischemic hepatitis', next: 'aj-exc-ischemic', urgency: 'urgent' },
      { label: 'Painless jaundice, weight loss, age 50 or older', description: 'Cancer blocking the bile duct', next: 'aj-exc-obstruction', urgency: 'urgent' },
      { label: 'Young, with hemolysis and low alkaline phosphatase', description: 'Wilson disease', next: 'aj-exc-wilson', urgency: 'urgent' },
      { label: 'Ascites, large liver, clotting risk', description: 'Budd-Chiari syndrome', next: 'aj-exc-budd-chiari', urgency: 'urgent' },
      { label: 'High IgG or autoimmune disease with very high AST and ALT', description: 'Autoimmune hepatitis', next: 'aj-exc-aih', urgency: 'urgent' },
      { label: 'Pregnant, newborn, cirrhosis or another cause', description: 'Differential by findings, with consult links', next: 'aj-ddx', urgency: 'urgent' },
      { label: 'Not sure which emergency fits', description: 'Screen the time-critical features', next: 'aj-exclusions', urgency: 'critical' },
      { label: 'Stable, cause still unknown', description: 'Initial workup and treatment, then reassess', next: 'aj-bundle' },
      { label: 'None of these fit, stable: well-appearing, no red flags', description: 'Observe or discharge criteria', next: 'aj-negative' },
    ],
    safetyLevel: 'critical',
  },

  // ============================================================
  // Module 2 — Time-Critical Exclusions
  // ============================================================
  {
    id: 'aj-exclusions',
    type: 'question',
    module: 3,
    title: 'Time-Critical Exclusions — Pick the One That Fits',
    body: 'Ask history first, then use the key lab and exam finding. Each choice opens the consult or a focused summary with the actions for the next 5 minutes.\n\n---\n**Basis:** These features follow published criteria — Charcot/Reynolds and Tokyo Guidelines 2018 cholangitis criteria [4]; acute liver failure definition and King\'s College track from the ACG Acute Liver Failure Guidelines 2023 [7] and the AASLD ALF Position Paper [16]; the general jaundice differential and initial labs from the AFP evaluation reviews [1,2,15].',
    options: [
      {
        label: 'Fever + RUQ pain + jaundice (Charcot) ± hypotension / AMS (Reynolds)',
        description: 'Ascending cholangitis — antibiotics within 1 hour, GI for emergent ERCP',
        next: 'aj-exc-cholangitis',
        urgency: 'critical',
      },
      {
        label: 'Any acetaminophen exposure (acute or chronic supra-therapeutic)',
        description: 'APAP hepatotoxicity — Rumack-Matthew + NAC threshold; treat early, treat empirically',
        next: 'aj-exc-apap',
        urgency: 'critical',
      },
      {
        label: 'Encephalopathy + INR ≥1.5 + no known cirrhosis',
        description: 'Acute liver failure — King\'s College criteria, NAC, transplant center NOW',
        next: 'aj-exc-alf',
        urgency: 'critical',
      },
      {
        label: 'Indirect hyperbili + anemia + ↑LDH + ↓haptoglobin + schistocytes',
        description: 'Massive hemolysis (TTP/HUS/MAHA/sickle/G6PD/AIHA) — type and cross, heme STAT',
        next: 'aj-exc-hemolysis',
        urgency: 'critical',
      },
      {
        label: 'AST/ALT >1000 + recent shock / cardiac arrest / hypotension',
        description: 'Ischemic hepatitis ("shock liver") — fix the upstream perfusion failure',
        next: 'aj-exc-ischemic',
        urgency: 'urgent',
      },
      {
        label: 'Painless jaundice + weight loss + age ≥50 (± Courvoisier sign)',
        description: 'Malignant biliary obstruction until proven otherwise — imaging + GI/onc',
        next: 'aj-exc-obstruction',
        urgency: 'urgent',
      },
      {
        label: 'Age <40 + hemolysis + low alk phos + AST:ALT >2 ± Kayser-Fleischer rings',
        description: 'Wilson disease de novo presentation — ceruloplasmin, 24h urine copper, hepatology',
        next: 'aj-exc-wilson',
        urgency: 'urgent',
      },
      {
        label: 'Abdominal pain + ascites + hepatomegaly + hypercoagulable state',
        description: 'Budd-Chiari syndrome — Doppler US, CT venogram, anticoag, hepatology',
        next: 'aj-exc-budd-chiari',
        urgency: 'urgent',
      },
      {
        label: 'Young female + AST/ALT very high + ↑IgG + ANA/SMA positive',
        description: 'Autoimmune hepatitis flare — steroids per hepatology, biopsy planning',
        next: 'aj-exc-aih',
        urgency: 'urgent',
      },
      {
        label: 'None of the above — stable, no encephalopathy, undifferentiated jaundice',
        description: 'Initial bundle + reassess at 60-90 min with labs back',
        next: 'aj-bundle',
      },
    ],
    citation: [1, 2, 4, 7, 15, 16],
    summary: 'Start with the most dangerous diagnosis that fits. Each choice gives the next 5-minute actions.',
    safetyLevel: 'critical',
  },

  // -------- Time-critical exclusion branch results --------
  {
    id: 'aj-exc-cholangitis',
    type: 'result',
    module: 3,
    title: 'Ascending Cholangitis — Charcot / Reynolds',
    body: 'Open [Gallbladder Disease](#/tree/gallbladder) for the full biliary pathway with Tokyo TG18 grading and ERCP triage.\n\n**Recognize the spectrum:**\n- **Charcot triad** (fever + jaundice + RUQ pain) — modern large cohorts (Kiriyama 2017, n>6000) show full triad present in only ~20-50% of cholangitis (sensitivity ~26%, specificity ~96%). Absence does NOT rule out — use Tokyo TG18 diagnostic criteria.\n- **Reynolds pentad** (Charcot + hypotension + AMS) = severe (Tokyo Grade III) cholangitis. Mortality climbs sharply.\n- Use [qSOFA](#/calculator/qsofa) to flag sepsis physiology at triage.\n\n**Tokyo TG18 grading drives disposition speed:** [4]\n- **Grade I (mild):** responds to initial antibiotics; elective ERCP [29].\n- **Grade II (moderate):** any **2** of WBC <4 or >12, fever ≥39°C, age ≥75, bili ≥5, albumin <0.7 × LLN — ERCP within 48-72 h [29].\n- **Grade III (severe):** organ dysfunction (CV, neuro, resp, renal, hepatic, heme) — **urgent ERCP or PTBD as soon as resuscitated, within 12 h in septic shock** [29] + ICU.\n\n**Next 5 minutes:** [4]\n- IV × 2 large-bore, monitor, lactate, blood cultures × 2 BEFORE antibiotics\n- CBC, CMP, lipase, INR/PT, GGT, alk phos, fractionated bili, type and screen\n- **Antibiotics within 1 hour:** [piperacillin-tazobactam 4.5 g IV](#/drug/piperacillin-tazobactam/sepsis empiric coverage) OR [ceftriaxone 2 g IV](#/drug/ceftriaxone/community sepsis) + [metronidazole 500 mg IV](#/drug/metronidazole/diverticulitis). Add vancomycin if healthcare-associated or hardware.\n- RUQ US first — dilated CBD, stones, sludge, GB wall thickening. MRCP if US non-diagnostic and ERCP not imminent.\n- **Emergent GI consult for ERCP** — source control is the priority. Grade III gets PTBD if ERCP unavailable.\n- IV fluids titrated to MAP ≥65, lactate clearance\n- Vasopressors if fluid-refractory (norepinephrine first)\n\n🛑 Do NOT delay antibiotics for the ERCP slot — give them within the first hour.\n🛑 Do NOT mistake Reynolds pentad for "encephalopathy from liver failure" — this is septic shock with biliary source. Source control changes the trajectory.\n\n---\n**Basis:** Charcot/Reynolds diagnostic performance and the TG18 Grade I/II/III severity criteria above are from Tokyo Guidelines 2018 diagnostic criteria and severity grading [4]. The empiric antibiotic regimens and the vancomycin add-on for healthcare-associated/hardware cases are from the TG18 antimicrobial therapy guideline [18]. ERCP vs PTBD indications are from the TG18 biliary drainage guideline [19]. The timing of drainage in severe cholangitis (as soon as possible, within 12 h in septic shock), moderate cholangitis (within 48-72 h) and mild cholangitis (elective) is from the ESGE common bile duct stone guideline [29]. Blood cultures before antibiotics, MAP ≥65, lactate clearance, and norepinephrine-first are from the Surviving Sepsis Campaign 2021 guidelines [20].',
    recommendation: 'Tokyo TG18 grade. Blood cultures → antibiotics within 1 hour. Emergent GI for ERCP / PTBD in Grade III. ICU if any organ failure.',
    confidence: 'definitive',
    citation: [4, 18, 19, 20, 29],
    safetyLevel: 'critical',
    calculatorLinks: [
      { id: 'qsofa', label: 'qSOFA (sepsis screen)' },
    ],
  },
  {
    id: 'aj-exc-apap',
    type: 'result',
    module: 3,
    title: 'Acetaminophen Hepatotoxicity',
    body: 'Open [Acetaminophen Toxicity](#/tree/acetaminophen) for the full pathway — risk stratification, [Rumack-Matthew](#/calculator/rumack-matthew) plotting, [NAC dosing](#/calculator/nac-dosing) (21-h IV or 72-h PO), King\'s College monitoring, hepatology / transplant escalation.\n\n**Three exposure patterns that all hurt:** [5]\n- **Acute single ingestion** with known time → 4-h-or-later level → plot on Rumack-Matthew nomogram.\n- **Repeated supra-therapeutic ingestion** (multiple ingestions over a period >24 h) — the nomogram does NOT apply. Give NAC if APAP >20 mcg/mL OR AST/ALT is abnormal, and continue until stopping criteria are met. [17]\n- **Delayed presentation (>24 h after ingestion)** — APAP level may be low or undetectable while AST/ALT skyrocket. NAC is still indicated; do NOT exclude APAP because the level came back negative late.\n\n**The lab pattern that screams APAP:**\n- **AST and ALT in the thousands** (often >3000-5000) — uncommon outside of APAP, ischemic hepatitis, severe viral hepatitis.\n- **Bili relatively spared early** (rises after Day 2-3).\n- **INR rising** — early marker of hepatocellular failure.\n- **Acidosis + AKI** (Day 2-4) — phase 3 of APAP poisoning.\n\n**Next 5 minutes:**\n- IV × 2, monitor\n- **Send APAP level immediately** (even if delayed presentation, even if patient denies — APAP level is mandatory on every "altered + jaundiced" case)\n- AST, ALT, INR, CMP, lipase, ABG with lactate, ammonia, ALT-APAP product (informs NAC continuation past 21 h)\n- **Start NAC empirically** if any of: acute ingestion >200 mg/kg or >10 g when the level will not be back within 8 hours of ingestion, supra-therapeutic chronic dosing with elevated transaminases, delayed presentation with elevated AST/ALT, encephalopathy + jaundice with unclear cause. NAC has minimal harm and is also useful in non-APAP ALF. [6]\n- **Activated charcoal** (adults 50-100 g PO; children 25-50 g) if acute ingestion **within 4 hours** AND airway protected/patient can control airway. The window extends **beyond 4 hours** for massive ingestion (≥30 g or above the high-risk nomogram line) and for extended-release products with evidence of ongoing absorption (rising serial APAP levels). [17]\n- [Kings-College Criteria](#/calculator/kings-college) — monitor for transplant criteria from arrival\n- Transplant center notified early if encephalopathy, INR climbing, acidosis (pH <7.3 after resuscitation), or Cr rising\n- NPO; consider lactulose only if encephalopathic (controversial in pure ALF — discuss with transplant center)\n\n🛑 Do NOT trust a low APAP level in a delayed presentation. NAC is still indicated based on AST/ALT and clinical pattern.\n🛑 Do NOT discontinue NAC at 21 hours unless ALL of: APAP undetectable (<10 mcg/mL), INR ≤1.5, ALT <1000 and trending down (≤50% of peak), no encephalopathy. If any criterion unmet, continue NAC until transplant decision or recovery (per the 2023 US/Canada multi-society consensus statement [17]).\n\n---\n**Basis:** The acetylcysteine stopping criteria, the ≥150 mg/kg treatment threshold, the repeated-supratherapeutic pathway, the delayed-presentation rule, the revised Rumack-Matthew nomogram, and the activated-charcoal window are from the 2023 US/Canada multi-society acetaminophen consensus statement (America\'s Poison Centers, AACT, ACMT, CAPCC) [17] — the "ACMT" source referenced above. NAC pharmacology, regimens, and adverse effects [5]. NAC benefit in non-acetaminophen ALF: Lee 2009 randomized trial, published in *Gastroenterology* [6].',
    recommendation: 'Send APAP level + treat empirically with NAC if any clinical concern. Kings College from arrival. Transplant center early if INR climbing or acidotic.',
    confidence: 'definitive',
    citation: [5, 6, 17],
    safetyLevel: 'critical',
    calculatorLinks: [
      { id: 'rumack-matthew', label: 'Rumack-Matthew nomogram' },
      { id: 'nac-dosing', label: 'NAC dosing' },
      { id: 'kings-college', label: "King's College ALF criteria" },
    ],
  },
  {
    id: 'aj-exc-alf',
    type: 'result',
    module: 3,
    title: 'Acute Liver Failure — Any Cause',
    body: '**Definition (ACG 2023):** encephalopathy + coagulopathy (INR ≥1.5) within 26 weeks of liver injury onset in a patient WITHOUT pre-existing cirrhosis. [7]\n\n**Subtypes by time-to-encephalopathy:**\n- **Hyperacute (<7 d):** APAP, ischemic, HSV — **best** transplant-free survival. APAP-ALF, the prototypical hyperacute presentation, runs ~65-75% spontaneous (transplant-free) survival in US ALFSG registry data. [26]\n- **Acute (8-28 d):** non-APAP DILI, autoimmune, indeterminate — transplant-free survival ~25-40%.\n- **Subacute (>28 d):** worst prognosis without transplant — biliary, indeterminate, autoimmune.\n\n**[King\'s College Criteria](#/calculator/kings-college) — the standard ED triage tool, but rule-IN only:** [7,8]\n- **APAP ALF transplant criteria:** arterial pH <7.3 after resuscitation OR (Cr >3.4 mg/dL + INR >6.5 + Grade III-IV encephalopathy).\n- **Non-APAP ALF transplant criteria:** INR >6.5 OR any 3 of: age <10 or >40, non-A/non-B hepatitis or DILI, jaundice-to-encephalopathy >7 d, INR >3.5, bili >17.5 mg/dL.\n- Meeting these = transplant center transfer NOW.\n- 🛑 **KCC is specific but INSENSITIVE — it rules IN, it does not rule OUT.** APAP-track sensitivity is only ~25-76% (as low as 27% on admission in ALFSG validation) against ~90% specificity. **A patient who does not meet King\'s College can still die without transplant.** Call the transplant center on trajectory — rising INR, acidosis, rising Cr, deepening encephalopathy — not on a criteria checkbox. The ALFSG Prognostic Index discriminates better (c-statistic 0.84 vs 0.56 for KCC-APAP) but is rarely available in real time. [26]\n\n**Next 5 minutes — the ALF bundle:** [7]\n- IV × 2 large-bore, central line if vasopressor needed, arterial line\n- **NAC** for ALL ALF, not just APAP — improves transplant-free survival in non-APAP ALF (Lee 2009, *Gastroenterology*; benefit confined to grade I-II encephalopathy). [6,25]\n- Labs: CBC, CMP, INR/PT/PTT/fibrinogen, ammonia, lactate, ABG, APAP level, ceruloplasmin (<40 yo), viral hepatitis panel (HAV/HBV/HCV/HEV), HSV PCR, ANA/SMA/AMA, β-hCG, type and CROSS 4 units\n- Head CT if Grade III-IV encephalopathy (rule out hemorrhage; assess cerebral edema)\n- **Glucose monitoring q1h** (hypoglycemia from failed gluconeogenesis is common and lethal)\n- Avoid sedation unless intubating; if intubated, propofol low-dose, head of bed 30°, normocapnia, and **induced mild hypernatremia — target Na 145-150 mmol/L** with hypertonic saline for cerebral-edema/ICP prophylaxis in high-risk ALF (this is deliberately ABOVE normal, not "normonatremia"; avoid hyponatremia at all costs) [7]\n- Vitamin K 10 mg IV (correct nutritional component) but DO NOT correct INR with FFP — INR is the prognostic marker; correcting it blinds the team\n- Lactulose for Grade ≥2 encephalopathy (controversial in pure ALF — discuss with transplant center)\n- Empiric broad-spectrum antibiotics if any concern for SBP or aspiration (low threshold)\n- **Transplant center call WITHIN 1 HOUR of recognition** — do not wait for labs to finalize\n\n🛑 Do NOT correct INR with FFP/PCC unless actively bleeding or going for invasive procedure — you erase the prognostic signal.\n🛑 Do NOT delay transplant center call to "stabilize first" — they want the patient early so transfer happens before cerebral edema closes the window.\n\n---\n**Basis:** The ALF definition (encephalopathy + INR ≥1.5 within 26 weeks, no pre-existing cirrhosis), the hyperacute/acute/subacute subtypes, the etiologic lab panel, hourly glucose monitoring, ICP/sodium/head-of-bed measures, the do-not-correct-INR-with-FFP position, and the transplant-center timing are from the ACG Acute Liver Failure Guidelines 2023 [7] and the AASLD Position Paper on acute liver failure 2011 [16]. King\'s College Criteria as originally derived and validated [8]. NAC in non-acetaminophen ALF: Lee 2009 randomized trial (published in *Gastroenterology*, not NEJM; transplant-free survival benefit was confined to grade I-II encephalopathy) [6], with the Cochrane systematic review of both randomized trials rating the evidence low-certainty [25]. The etiology-specific transplant-free survival rates, the King\'s College sensitivity/specificity figures, and the ALFSG Prognostic Index comparison are from the US Acute Liver Failure Study Group registry model-development study [26].',
    recommendation: 'Kings College from arrival - it rules IN, not OUT. NAC for ALL ALF. Glucose q1h. Vit K but NOT FFP. Transplant center within 1 hour of recognition.',
    confidence: 'definitive',
    citation: [6, 7, 8, 16, 25, 26],
    safetyLevel: 'critical',
    calculatorLinks: [
      { id: 'kings-college', label: "King's College ALF criteria" },
      { id: 'nac-dosing', label: 'NAC dosing' },
    ],
  },
  {
    id: 'aj-exc-hemolysis',
    type: 'result',
    module: 3,
    title: 'Massive Hemolysis',
    body: 'Indirect hyperbilirubinemia + falling Hgb + ↑LDH + ↓haptoglobin + smear findings drives the workup. Etiology determines the next intervention.\n\n**Recognize the pattern:**\n- **Indirect (unconjugated) hyperbili** dominates — direct fraction <20% of total in pure hemolysis.\n- **Elevated LDH** with **low or undetectable haptoglobin** supports hemolysis. No LDH cut-off is validated: an LDH below 1000 does NOT exclude it.\n- **Schistocytes on smear** → microangiopathic (TTP, HUS, DIC, malignant HTN, HELLP, mechanical valve).\n- **Spherocytes** → autoimmune hemolytic anemia or hereditary spherocytosis.\n- **Bite cells / Heinz bodies** → G6PD deficiency precipitant (drug, fava bean, infection).\n- **Sickled cells** → sickle cell crisis with hemolytic component.\n- **Reading the film** → [Smear findings](#/tree/anemia-workup/node/anemia-smear)\n\n**Killers in this category:**\n- **TTP** (pentad: MAHA + thrombocytopenia + fever + AMS + renal failure) → emergency plasma exchange. Start steroids while waiting.\n- **HUS** (esp. peds + diarrheal prodrome) — supportive; avoid antibiotics in Shiga-toxin-producing E. coli.\n- **DIC** (sepsis, malignancy, obstetric — see [DIC](#/tree/dic), trauma) — schistocytes + ↓fibrinogen + ↑D-dimer + ↑INR/PTT. **Treat the underlying cause.** Replace factors (FFP, cryo, platelets) only if actively bleeding or pre-procedure. No PEX.\n- **G6PD crisis** — remove precipitant; supportive transfusion.\n- **Sickle cell crisis with hyperhemolysis** — hematology emergent; transfusion can paradoxically worsen.\n- **AIHA with very low Hgb** — steroids, IVIG, transfusion (least-incompatible if needed).\n\n**Next 5 minutes:**\n- IV × 2, type and CROSS 2-4 units (least-incompatible if AIHA), monitor\n- CBC with diff, retic count, peripheral smear, LDH, haptoglobin, indirect bili, fibrinogen, INR/PTT, D-dimer, Coombs (direct antiglobulin)\n- BMP (creatinine for HUS/TTP), urinalysis (hemoglobinuria)\n- **Hematology consult emergent** if TTP or AIHA suspected\n- Plasma exchange line preparation (TTP)\n- IV fluids — avoid over-transfusion in TTP (can worsen)\n- If sickle cell: pain control, oxygen if SpO2 <95%, exchange transfusion for severe crisis\n\n🛑 Do NOT delay plasma exchange in suspected TTP — mortality is ~90% untreated, <20% with PEX.\n🛑 Do NOT give platelets in TTP (can worsen microthrombi) unless catastrophic bleeding.\n\n---\n**Basis:** Hemolysis pattern recognition, the LDH/haptoglobin/smear framework, the direct antiglobulin test, and the hemolytic-anemia differential are from the AFP evidence review on hemolytic anemia [9]. Therapeutic plasma exchange plus corticosteroids as first-line in suspected immune TTP, and withholding prophylactic platelet transfusion, are from the ISTH guidelines for treatment of thrombotic thrombocytopenic purpura [24].',
    recommendation: 'Type and cross. Coombs + smear + LDH/haptoglobin. Heme consult for TTP/AIHA. PEX for TTP, steroids for AIHA.',
    confidence: 'definitive',
    citation: [9, 24],
    safetyLevel: 'critical',
  },
  {
    id: 'aj-exc-ischemic',
    type: 'result',
    module: 3,
    title: 'Ischemic Hepatitis ("Shock Liver")',
    body: '**Pattern recognition:** AST and ALT in the **thousands** (often >25× ULN) within 24-72 hours of a hemodynamic insult — cardiac arrest, septic shock, hemorrhagic shock, severe heart failure exacerbation, post-arrest hypoperfusion, severe hypoxia. LDH is also usually elevated. [10] An ALT/LDH ratio <1.5 favors ischemic hepatitis OR acetaminophen injury over acute viral hepatitis (Cassidy and Reynolds 1994: sensitivity 94%, specificity 84%). It does NOT separate ischemic from acetaminophen injury, so send an APAP level regardless.\n\n**Key distinguishing features from ALF:**\n- Bilirubin is relatively SPARED early (rises late) — direct contrast to ALF where bili climbs early.\n- INR is moderately elevated, NOT >2 in pure shock liver.\n- Encephalopathy is from the underlying shock state, not liver failure per se.\n- Trajectory: AST/ALT peak within 1-3 days and fall RAPIDLY (halving every 24-48 h) if upstream perfusion is restored. If they don\'t fall, reconsider the diagnosis (APAP, viral, autoimmune).\n\n**Next 5 minutes:**\n- **Fix the upstream cause — this is the only liver-directed therapy that works.**\n- Optimize MAP ≥65 with crystalloid + vasopressors as needed\n- Treat the cardiogenic / septic / hemorrhagic shock per its own pathway: [Sepsis](#/tree/sepsis), cardiogenic shock workup, MTP if hemorrhagic\n- Send APAP level (overlap presentations exist — patient in shock who also took APAP looks identical at first)\n- Send viral hepatitis serologies if any uncertainty\n- Echo if any concern for cardiogenic etiology (acute MI, tamponade, severe valve disease)\n- Repeat AST/ALT/INR/bili at 12-24 h — pattern (falling vs climbing) confirms vs refutes the diagnosis\n- Hepatology consult if pattern atypical or trajectory wrong\n\n🛑 Do NOT label as "shock liver" and stop thinking — APAP coingestion, indeterminate ALF, and acute hepatitis B can present identically. Keep the workup open until trajectory confirms.\n🛑 Do NOT give NAC routinely for shock liver — evidence is weak; reserve for cases with high APAP suspicion or persistent transaminitis.\n\n---\n**Basis:** The transaminase magnitude and time course, the AST/LDH ratio discriminator, the relative sparing of bilirubin, and the halving-every-24-48 h trajectory are from Henrion\'s hypoxic hepatitis case series and review [10]. MAP ≥65 targeting, crystalloid-then-vasopressor sequencing, and lactate-guided resuscitation are from the Surviving Sepsis Campaign 2021 guidelines [20]. The weak evidence base for NAC in non-acetaminophen liver injury is from the Cochrane systematic review [25].',
    recommendation: 'Fix the upstream shock. Send APAP + viral panel. Repeat LFTs at 12-24 h — rapid fall confirms ischemic hepatitis.',
    confidence: 'recommended',
    citation: [10, 20, 25],
    safetyLevel: 'warning',
  },
  {
    id: 'aj-exc-obstruction',
    type: 'result',
    module: 3,
    title: 'Painless Obstructive Jaundice',
    body: 'Painless jaundice + weight loss + age ≥50 = **malignant biliary obstruction until proven otherwise.** [11] Pancreatic head adenocarcinoma is the most common culprit; cholangiocarcinoma, ampullary tumors, and porta hepatis nodes also drive this presentation.\n\n**Recognize the pattern:**\n- **Painless** is the key differentiator from cholangitis or biliary colic.\n- **Courvoisier sign** — palpable, non-tender, distended gallbladder. Specific but not sensitive (<25%).\n- **Dark urine + pale stool** (cholestatic pattern with no urobilinogen reaching the gut).\n- **Pruritus** — bile salt deposition; often the most distressing symptom.\n- **Direct hyperbili dominant** (conjugated fraction >50%).\n- **Alk phos and GGT** elevated out of proportion to AST/ALT.\n- **Weight loss + new-onset DM** in an older adult should specifically trigger pancreatic cancer workup.\n\n**Next steps:**\n- CBC, CMP, fractionated bili, GGT, alk phos, AST/ALT, lipase, INR (cholestatic vit K malabsorption), CA 19-9, CEA\n- **RUQ US first** — dilated CBD (>6 mm in <60 yo, >8 mm in >60 yo) + intrahepatic ductal dilation = obstruction confirmed\n- **CT abdomen/pelvis with pancreatic protocol contrast** — mass identification, staging, vascular involvement, nodes\n- **MRCP** for biliary tree mapping if no clear mass on CT\n- GI consult for ERCP with stenting (decompression + brushings for cytology)\n- Oncology consult for biopsy and staging once mass identified\n- IR consult if ERCP fails — PTBD as backup\n\n**Disposition:**\n- Admit for biliary decompression workup unless very stable with rapid outpatient ERCP available (rare in practice — most go in)\n- Discharge home is generally not appropriate at first presentation — bili climbing, infection risk, malnutrition, pruritus, and rapid outpatient mobilization is hard\n\n🛑 Do NOT label this "viral hepatitis" — bili rising with cholestatic LFT pattern + no pain + age ≥50 is malignant until proven otherwise.\n🛑 Do NOT discharge without a clear and rapid outpatient plan for ERCP / oncology — these patients deteriorate quickly.\n\n---\n**Basis:** The painless-jaundice malignancy pretest framing, Courvoisier sign performance, the cholestatic lab pattern, and ED disposition are from the EB Medicine evidence review on jaundice in the ED [11] and the current AFP adult-jaundice evaluation review [15]. The imaging sequence — ultrasound first, then CT with pancreatic protocol or MRCP, with ERCP/EUS reserved for tissue and decompression — and the common bile duct diameter thresholds follow ACR Appropriateness Criteria: Jaundice [21].',
    recommendation: 'RUQ US + CT pancreatic protocol. GI for ERCP with brushings. Admit for decompression workup. Outpatient discharge generally inappropriate.',
    confidence: 'recommended',
    citation: [11, 15, 21],
    safetyLevel: 'warning',
  },
  {
    id: 'aj-exc-wilson',
    type: 'result',
    module: 3,
    title: 'Wilson Disease — De Novo Presentation',
    body: 'Young adult (typically <40) with **acute liver failure pattern + Coombs-negative hemolysis + low alkaline phosphatase** is Wilson disease until proven otherwise. [12]\n\n**Pathognomonic lab pattern that should make you call it:**\n- **Alkaline phosphatase <40 IU/L** (low — opposite of obstruction)\n- **Alk phos to total bili ratio <4** (highly specific for Wilsonian ALF)\n- **AST:ALT ratio >2.2** (mitochondrial injury pattern)\n- **Coombs-negative hemolytic anemia** with indirect bili rise\n- **Low serum ceruloplasmin** (<20 mg/dL) — order from ED\n- **24-h urine copper >100 μg** — order from ED\n- **Kayser-Fleischer rings** on slit-lamp (request ophthalmology) — present in ~50% of hepatic-presentation Wilson\n\n**Why this matters:** Wilsonian ALF has the **worst transplant-free survival of any ALF subtype** (<10%). Patients typically need transplant. King\'s College criteria perform poorly; the New Wilson Index (Nazer/Dhawan modified) is preferred but rarely available real-time in the ED.\n\n**Next 5 minutes:**\n- IV × 2, monitor\n- CBC, smear (look for hemolysis), CMP, fractionated bili, INR/PT, ammonia, AST/ALT, alk phos\n- **Ceruloplasmin level + 24-h urine copper + serum copper** (start the 24-h collection from the ED)\n- Slit-lamp evaluation by ophthalmology\n- Echo for cardiomyopathy (Wilson cardiac involvement)\n- Hepatology consult emergent — transplant center transfer\n- Chelation (penicillamine, trientine) is NOT useful in fulminant Wilsonian ALF — transplant is the only definitive therapy\n- Plasma exchange or albumin dialysis (MARS) can bridge to transplant in some centers\n- Supportive care as for acute liver failure\n\n🛑 Do NOT chelate first and "see how it goes" in fulminant Wilsonian ALF — transplant is the definitive therapy and chelation does not rescue the failing liver.\n🛑 Do NOT miss the alk phos:bili ratio — it is a 90-second bedside calculation that can clinch the diagnosis.\n\n---\n**Basis:** Diagnostic thresholds (ceruloplasmin, 24-h urinary copper, Kayser-Fleischer rings), the role of chelation vs transplantation, and the transplant-center pathway are from the AASLD 2022 Wilson disease practice guidance [12]. The alkaline phosphatase:total bilirubin ratio <4 combined with AST:ALT >2.2 as the rapid Wilsonian-ALF discriminator is from Korman et al., the primary derivation study in the US ALF Study Group cohort [22]. The revised King\'s (New Wilson) Index referenced above is from Dhawan et al. [23].',
    recommendation: 'Ceruloplasmin + 24-h urine copper + slit-lamp from ED. Hepatology + transplant center now. Chelation does not rescue fulminant Wilsonian ALF.',
    confidence: 'recommended',
    citation: [12, 22, 23],
    safetyLevel: 'warning',
  },
  {
    id: 'aj-exc-budd-chiari',
    type: 'result',
    module: 3,
    title: 'Budd-Chiari Syndrome',
    body: '**Classic triad:** abdominal pain + ascites + hepatomegaly (± jaundice) in a patient with hypercoagulable risk factors (myeloproliferative neoplasm, OCP, pregnancy/postpartum, malignancy, antiphospholipid syndrome, Factor V Leiden, paroxysmal nocturnal hemoglobinuria, Behçet disease, hepatic vein web). [13]\n\n**Recognize the pattern:**\n- Subacute: weeks-to-months of worsening abdominal distension, RUQ pain, hepatomegaly, ascites with high SAAG (transudate from portal HTN).\n- Acute: severe RUQ pain + rapid jaundice + ALF-like presentation can occur with sudden complete hepatic vein occlusion.\n- LFTs: variable — moderately elevated AST/ALT, climbing bili, INR rising as hepatocyte loss progresses.\n- Caudate lobe sparing on imaging (caudate has separate venous drainage to IVC).\n\n**Next 5 minutes (ED-actionable):**\n- IV × 2, monitor\n- CBC, CMP, fractionated bili, INR/PT, AST/ALT, **pregnancy test**, type & screen\n- **Hepatic vein Doppler ultrasound** — non-invasive, sensitive (~85%) — shows absent/reversed flow, web, or thrombus\n- **CT venogram or MR venogram** for confirmation and intervention planning\n- Hepatology + IR consult emergent — TIPS is the typical first-line intervention; transplant if hepatic decompensation\n- **Anticoagulation** — heparin gtt or LMWH while bridging to definitive therapy\n- Manage ascites (diuretics + sodium restriction, large-volume paracentesis if tense)\n\n**Hypercoagulability workup to initiate (results return inpatient — do not delay imaging/heparin waiting on these):**\n- JAK2 V617F (for myeloproliferative neoplasm)\n- Antiphospholipid panel (lupus anticoagulant, anti-cardiolipin, anti-β2-glycoprotein)\n- Factor V Leiden, prothrombin G20210A\n- PNH flow cytometry (CD55/CD59)\n- Protein C, Protein S, antithrombin (interpret off anticoagulation when possible)\n\n🛑 Do NOT discharge an unexplained ascites + jaundice + hepatomegaly patient without ruling out Budd-Chiari — Doppler US is fast and sensitive.\n🛑 Do NOT defer the hypercoagulability workup to outpatient — the etiology drives long-term anticoagulation strategy and BC can recur catastrophically.\n\n---\n**Basis:** The risk-factor list, Doppler-ultrasound-first imaging strategy with cross-sectional venography for confirmation, early anticoagulation, the stepwise TIPS-then-transplant escalation, and the thrombophilia panel (JAK2 V617F, antiphospholipid antibodies, PNH flow cytometry, inherited thrombophilias) are from the AASLD 2020 practice guidance on vascular liver disorders and portal vein thrombosis [13]. Caudate lobe sparing and the imaging appearance follow ACR Appropriateness Criteria: Jaundice [21].',
    recommendation: 'Hepatic vein Doppler US first. CT/MR venogram for planning. Heparin + hepatology + IR. TIPS / transplant per response.',
    confidence: 'recommended',
    citation: [13, 21],
    safetyLevel: 'warning',
  },
  {
    id: 'aj-exc-aih',
    type: 'result',
    module: 3,
    title: 'Autoimmune Hepatitis Flare',
    body: '**Pattern:** young or middle-aged female + jaundice + AST/ALT often >1000 (sometimes >2000) + elevated IgG + positive ANA / SMA / anti-LKM1. [14] Can present as acute liver failure or sub-fulminant pattern. Co-existing autoimmune disease (Hashimoto, celiac, T1DM, vitiligo) raises pretest probability.\n\n**Recognize the pattern:**\n- AST/ALT-dominant (>1000 not unusual)\n- Elevated IgG (>2× ULN highly suggestive)\n- ANA, SMA, anti-LKM1, anti-SLA, anti-mitochondrial (for overlap with PBC)\n- Globulin gap on protein electrophoresis\n- Often emerges after viral infection, drug exposure (nitrofurantoin, minocycline, statins), or postpartum\n- Liver biopsy (interface hepatitis with plasma cells) is the diagnostic gold standard — usually done after hospitalization, NOT in ED\n\n**Next 5 minutes:**\n- IV × 2, monitor\n- CBC, CMP, fractionated bili, INR/PT/PTT, AST/ALT/GGT/alk phos, IgG, ANA, SMA, anti-LKM1, anti-SLA, anti-mitochondrial, viral hepatitis panel (rule out HBV/HCV), ceruloplasmin (if young), APAP level, β-hCG\n- RUQ US — rule out obstruction\n- Hepatology consult — steroids (prednisone 40-60 mg/d or methylprednisolone) ± azathioprine are mainstays; ED initiation is per hepatology guidance, NOT empiric\n- **AIH-ALF (encephalopathy + INR ≥1.5)** → transplant center transfer; meets King\'s College criteria via non-APAP track\n- NPO until disposition; thromboprophylaxis per bleed risk\n\n🛑 Do NOT start steroids empirically without hepatology buy-in unless ALF physiology and no alternative — steroids can worsen undiagnosed viral hepatitis or HSV hepatitis.\n🛑 Do NOT discharge an AIH-suspect patient with INR rising — disease can progress to ALF over days.\n\n---\n**Basis:** The autoantibody and IgG diagnostic panel, the interface-hepatitis biopsy standard, corticosteroid ± azathioprine as first-line induction, the drug and postpartum triggers, and the caution against empiric steroids before excluding viral (including HSV) hepatitis are from the AASLD 2019 practice guidance and guidelines on autoimmune hepatitis [14]. AIH presenting as acute liver failure is scored on the non-acetaminophen King\'s College track [8] with management per the ACG Acute Liver Failure Guidelines 2023 [7].',
    recommendation: 'Send ANA/SMA/IgG/LKM/SLA + viral panel from ED. Hepatology drives steroid timing. Transplant center if ALF criteria met.',
    confidence: 'recommended',
    citation: [7, 8, 14],
    safetyLevel: 'warning',
  },

  // ============================================================
  // Module 3 — Initial Bundle + Reassess
  // ============================================================
  {
    id: 'aj-bundle',
    type: 'info',
    module: 4,
    title: 'Initial Bundle — Undifferentiated Acute Jaundice',
    body: 'No immediate threat to life found yet; a measured workup is reasonable. The bundle below is BROADER than the typical abdominal-pain bundle because the lethal causes hide in serologies and special studies that take hours to result. [1,2]\n\n**THE BUNDLE:**\n- **IV × 1-2, monitor**\n- **NS or LR 1-2 L bolus** if any volume responsive feature; otherwise maintenance\n- **NPO** until disposition / dietitian / hepatology guidance\n- **Antiemetic:** [Ondansetron 4 mg IV](#/drug/ondansetron/nausea-vomiting). Avoid sedating antiemetics if any AMS risk.\n- **Pain control if needed:** acetaminophen-free preparations only (use opioids sparingly; avoid NSAIDs if cirrhosis suspected). Consult hepatology before benzodiazepines (encephalopathy risk).\n- **Laboratory bundle (do them all at once — turnaround drives disposition):**\n  - CBC with diff, peripheral smear if hemolysis suspected\n  - CMP with **fractionated (direct + indirect) bilirubin**\n  - GGT + alk phos\n  - AST + ALT\n  - INR + PT + PTT + fibrinogen\n  - Lipase + amylase\n  - Ammonia (free-flowing venous sample, on ice)\n  - **APAP level — mandatory, even if patient denies exposure**\n  - Lactate, ABG if any organ dysfunction\n  - Type and screen (CROSS if any bleeding risk)\n  - Blood cultures × 2 if febrile\n  - Hepatitis panel — HAV IgM, HBsAg, anti-HBc IgM, HCV Ab + HCV RNA, HEV IgM\n  - HIV (acute hep workup standard)\n  - Iron studies + ferritin (hemochromatosis / acute iron-related injury)\n  - Ceruloplasmin if <40 yo\n  - ANA, SMA, anti-LKM1, IgG (autoimmune workup)\n  - Anti-mitochondrial Ab if cholestatic pattern (PBC)\n  - β-hCG (every reproductive-age female)\n  - LDH + haptoglobin + reticulocyte count if any hemolysis concern\n- **Imaging triage:** see Module 5\n\n**Reassess at 60-90 minutes** for response to bundle, lab returns, and emergence of red flags.\n\n---\n**Basis:** The laboratory panel, the fractionated-bilirubin-first evaluation sequence, and the viral / autoimmune / hemolysis / metabolic serology stack are from the AFP adult-jaundice evaluation reviews [1,2,15]. The mandatory acetaminophen level on every undifferentiated jaundiced or altered patient, regardless of reported exposure, follows the 2023 US/Canada multi-society acetaminophen consensus statement [17].',
    citation: [1, 2, 15, 17],
    next: 'aj-reassess',
    summary: 'IV + NPO + ondansetron + APAP-free analgesia + broad hepatic panel + APAP level (always) + viral / autoimmune / hemolysis workup. Reassess at 60-90 min.',
    safetyLevel: 'warning',
  },
  {
    id: 'aj-reassess',
    type: 'question',
    module: 4,
    title: 'Reassess at 60-90 Minutes',
    body: 'Re-examine: West Haven grade, vitals trend, lab returns, imaging findings, ability to tolerate PO.\n\n---\n**Basis:** Serial reassessment and the lab-pattern approach are from the AFP adult-jaundice evaluation reviews [1,2,15]. The escalation trigger — new or worsening encephalopathy with a rising INR — is the acute liver failure threshold defined in the ACG Acute Liver Failure Guidelines 2023 [7].',
    options: [
      {
        label: 'Labs point to a diagnosis (high APAP / cholangitis / hemolysis / etc.)',
        description: 'Return to time-critical exclusions and work up that diagnosis',
        next: 'aj-exclusions',
        urgency: 'urgent',
      },
      {
        label: 'No clear cause + ongoing concern — needs imaging or extended observation',
        description: 'Proceed to imaging decision or ED obs unit with serial exams + repeat labs',
        next: 'aj-imaging',
      },
      {
        label: 'New encephalopathy / INR climbing / acidosis / hypotension',
        description: 'STOP. Go directly to acute liver failure. Transplant center call NOW.',
        next: 'aj-exc-alf',
        urgency: 'critical',
      },
      {
        label: 'Stable + benign pattern + isolated unconjugated hyperbili (Gilbert / mild hemolysis)',
        description: 'Discharge bundle with outpatient hepatology follow-up',
        next: 'aj-dispo-discharge',
      },
    ],
    citation: [1, 2, 7, 15],
    summary: 'Cause found: work it up. Unclear: image or observe. New encephalopathy or INR climb: liver failure. Gilbert pattern: discharge.',
  },

  // ============================================================
  // Module 4 — Imaging Decision
  // ============================================================
  {
    id: 'aj-imaging',
    type: 'info',
    module: 5,
    title: 'Imaging Decision Cheat-Sheet',
    body: 'Imaging strategy in jaundice is question-driven, NOT shotgun. The question is "obstruction vs hepatocellular vs vascular?" [11]\n\n**RUQ US — first study in nearly every jaundice patient:**\n- Cheap, fast, no radiation, no contrast\n- Detects biliary dilation (sensitivity ~85% for obstruction)\n- Detects gallstones, sludge, cholecystitis features (wall thickening, pericholecystic fluid, sonographic Murphy)\n- Detects gross hepatic mass, ascites\n- Bedside POCUS is acceptable for a quick obstruction screen if formal US delayed\n\n**MRCP — for biliary tree mapping:**\n- Non-invasive, no contrast, gold standard for biliary anatomy\n- Use when: US shows dilation without clear cause; suspected stricture, cholangiocarcinoma, primary sclerosing cholangitis; need to plan ERCP\n- Not first-line in the unstable patient\n\n**CT abdomen/pelvis with IV contrast (pancreatic protocol if mass suspected):**\n- Use when: suspected malignancy, suspected pancreatitis with jaundice overlay, suspected abscess, trauma, indeterminate US with persistent suspicion\n- Identifies pancreatic head mass, hilar cholangiocarcinoma, hepatic metastases, vascular complications\n- IV contrast considerations: hold if Cr rising acutely; usually safe in stable ALF\n\n**CT angiography / venogram:**\n- Use when: suspected Budd-Chiari, portal vein thrombosis, hepatic artery thrombosis (post-transplant)\n- Pairs well with hepatic vein Doppler\n\n**Hepatobiliary scintigraphy (HIDA) / cholescintigraphy:**\n- Use when: clinical cholecystitis with non-diagnostic US, suspected biliary leak, biliary dyskinesia workup (outpatient)\n- Not first-line in the ED for jaundice itself\n\n**ERCP:**\n- Therapeutic + diagnostic combined — choledocholithiasis extraction, stenting for obstruction, biliary decompression in cholangitis, brushings for cytology\n- Performed by GI; not an ED study\n\n**MRI brain (if encephalopathic):**\n- Rule out cerebral edema in Grade III-IV encephalopathy before lumbar puncture or transfer\n- Head CT first (faster), MRI if CT non-diagnostic and concern persists\n\n**Sensitivity caveats:**\n- US misses early obstruction when ducts have not yet dilated — clinical picture overrides\n- CT misses early ischemic hepatitis; lab pattern + clinical context drives that diagnosis\n- "Normal imaging" never excludes hepatocellular causes — APAP, viral, autoimmune are LAB diagnoses\n\n---\n**Basis:** Modality selection and sequencing — ultrasound as the initial study in the jaundiced adult, MRCP for biliary-tree mapping, contrast-enhanced CT for suspected mass or complication, CT/MR venography for suspected vascular occlusion, and ERCP as a therapeutic rather than diagnostic first step — follow ACR Appropriateness Criteria: Jaundice, which grades each modality by clinical variant [21]. ED-specific application and the sensitivity caveats are from the EB Medicine evidence review on jaundice in the ED [11]. Head imaging for grade III-IV encephalopathy per the ACG Acute Liver Failure Guidelines 2023 [7].',
    citation: [7, 11, 21],
    next: 'aj-dispo',
    summary: 'RUQ US first for nearly everyone. MRCP for biliary tree mapping. CT/CTA for mass / vascular workup. ERCP is therapeutic. "Normal imaging" does not rule out hepatocellular causes.',
  },

  // ============================================================
  // Module 5 — Disposition
  // ============================================================
  {
    id: 'aj-dispo',
    type: 'question',
    module: 6,
    title: 'Disposition',
    body: 'Once the diagnosis is clear, use that consult\'s disposition criteria. The criteria below apply while the cause is unknown, or after a diagnosis has been chosen.\n\n---\n**Basis:** Transplant-center referral and ICU triage thresholds are from the ACG Acute Liver Failure Guidelines 2023 [7], the AASLD ALF Position Paper [16], and the King\'s College Criteria [8]. Tokyo Guidelines 2018 severity grade drives cholangitis disposition [4]. General jaundice disposition and outpatient criteria are from the AFP adult-jaundice evaluation reviews [1,2,15].',
    options: [
      {
        label: 'Transplant center NOW — ALF, King\'s College met, Wilsonian ALF, refractory hemolysis with end-organ damage',
        description: 'Transfer to liver transplant center; bridge therapies en route',
        next: 'aj-dispo-transplant',
        urgency: 'critical',
      },
      {
        label: 'ICU admit — septic cholangitis, ischemic hepatitis with shock, ALF not yet meeting transplant criteria but trending wrong',
        description: 'ICU level of care; hourly neuro / glucose / coag monitoring',
        next: 'aj-dispo-icu',
        urgency: 'urgent',
      },
      {
        label: 'GI / Medicine floor — stable obstructive jaundice awaiting ERCP, stable workup-in-progress hepatitis, stable post-transfusion hemolysis',
        description: 'Floor admission with appropriate consult service primary',
        next: 'aj-dispo-floor',
      },
      {
        label: 'Discharge — isolated unconjugated hyperbili (Gilbert pattern), stable known cirrhosis at baseline, very mild non-progressive pattern with reliable f/u',
        description: 'Standard discharge bundle for benign-pattern jaundice with outpatient hepatology',
        next: 'aj-dispo-discharge',
      },
    ],
    citation: [1, 2, 4, 7, 8, 15, 16],
    summary: 'Transplant center if ALF / King\'s College met. ICU for cholangitic shock / shock liver / progressing ALF. Floor for stable workup. Discharge only for Gilbert / mild stable patterns.',
  },
  {
    id: 'aj-dispo-transplant',
    type: 'result',
    module: 6,
    title: 'Transplant Center Transfer — Criteria & Bundle',
    body: '**Indications for emergent transplant center transfer:** [7,8]\n- **Acute liver failure** meeting [King\'s College Criteria](#/calculator/kings-college):\n  - **APAP track:** arterial pH <7.3 after resuscitation OR (Cr >3.4 + INR >6.5 + Grade III-IV encephalopathy)\n  - **Non-APAP track:** INR >6.5 OR any 3 of: age <10 or >40, non-A/non-B/DILI etiology, jaundice-to-encephalopathy >7 d, INR >3.5, bili >17.5\n- **Wilsonian ALF** (poor prognosis without transplant regardless of criteria)\n- **ALF with rapidly progressing encephalopathy or cerebral edema concern**\n- **Refractory metabolic disturbance** despite optimal medical therapy\n\n**Pre-transfer bundle:**\n- Confirm transplant center acceptance and accepting attending name\n- Confirm transport mode (rotor / fixed-wing / ground ALS — based on distance + acuity)\n- Type and CROSS 4 units pRBC + 4 units FFP (for procedural needs at receiving center)\n- Stabilize airway — intubate ahead of transport if Grade III-IV encephalopathy (don\'t crash en route)\n- **NAC continuing** at appropriate rate (do not stop for transfer)\n- Glucose check + D10W infusion if needed\n- **Avoid** sedation that confounds neuro exam at receiving center; if intubated, propofol low-dose\n- Vitamin K 10 mg IV (don\'t correct INR with FFP unless bleeding or procedure imminent)\n- Foley + accurate I/O\n- Empiric broad-spectrum antibiotics if any SBP / aspiration concern\n- Head of bed 30°, normocapnia target, **induced mild hypernatremia target Na 145-150 mmol/L** (above normal, for ICP control)\n- Family contact + advance directive review at sending facility\n- Complete handoff document: timeline of injury, all labs trend (especially INR, bili, AST/ALT, ammonia, glucose, Cr), all interventions, current drips, code status, family contacts\n\n🛑 Do NOT delay transfer for confirmatory imaging or "stabilization" — the receiving center wants the patient early.\n🛑 Do NOT extubate or wean drips immediately pre-transport.\n\n---\n**Basis:** Transplant-center referral indications, the pre-transfer stabilization bundle, airway management for grade III-IV encephalopathy, glucose and sodium targets, vitamin K without empiric FFP correction, and the "transfer early" position are from the ACG Acute Liver Failure Guidelines 2023 [7] and the AASLD Position Paper on acute liver failure 2011 [16]. The King\'s College Criteria thresholds quoted above are as originally derived [8]. The Wilsonian-ALF exception (transplant regardless of King\'s College) reflects the AASLD Wilson disease guidance [12] and the revised King\'s / New Wilson Index [23].',
    recommendation: 'Confirm accepting attending + transport. Intubate before transport if Grade III-IV. Continue NAC. Vit K but NOT FFP unless bleeding. Complete handoff doc.',
    confidence: 'definitive',
    citation: [7, 8, 12, 16, 23],
    safetyLevel: 'critical',
    calculatorLinks: [
      { id: 'kings-college', label: "King's College ALF criteria" },
    ],
  },
  {
    id: 'aj-dispo-icu',
    type: 'result',
    module: 6,
    title: 'ICU Admission',
    body: 'ICU level of care for jaundice patients meeting any of: [1,2,7]\n- Septic shock from cholangitis (Tokyo TG18 Grade III)\n- Ischemic hepatitis with ongoing hemodynamic instability\n- ALF not yet meeting transplant criteria but trending wrong (rising INR, climbing ammonia, hypoglycemia despite D10W, falling MAP, rising Cr)\n- Reynolds pentad without immediate ERCP availability — bridge with antibiotics + pressors + PTBD\n- Massive hemolysis with end-organ damage (TTP, HUS with renal failure, AIHA with cardiac strain)\n- Severe coagulopathic bleeding\n- Wilsonian ALF awaiting transplant center transfer\n- Encephalopathy Grade ≥2 with airway protection concern\n\n**ICU bundle:**\n- Arterial line + central line as needed\n- Hourly neuro checks (West Haven grade trend)\n- Hourly glucose checks (ALF gluconeogenesis failure)\n- q2-4 h coag panel (INR trend is prognostic — do NOT correct with FFP unless bleeding or procedure)\n- q6 h ammonia trend\n- Vit K 10 mg IV daily\n- Lactulose for Grade ≥2 encephalopathy (controversial in pure ALF — coordinate with hepatology / transplant center)\n- Empiric broad-spectrum antibiotics threshold low (SBP, aspiration risk)\n- Glucose D10W infusion if any hypoglycemia\n- NPO; nutrition per hepatology\n- Head of bed 30°, normocapnia, **Na target 145-150 mmol/L (induced mild hypernatremia, not normonatremia)**\n- Hepatology + transplant center daily contact\n- Critical-care nephrology if Cr rising (CRRT preferred over IHD for hemodynamic stability)\n\n🛑 Do NOT correct INR with FFP unless actively bleeding or pre-procedure.\n🛑 Do NOT delay transplant center call to "see if they get better" — patients can crash overnight.\n\n---\n**Basis:** ICU criteria, the hourly neurologic and glucose monitoring intervals, serial coagulation and ammonia trending, the do-not-correct-INR position, low-threshold empiric antibiotics, head-of-bed and sodium targets, and CRRT preference over intermittent hemodialysis are from the ACG Acute Liver Failure Guidelines 2023 [7] and the AASLD Position Paper on acute liver failure 2011 [16]. Septic-shock criteria and resuscitation targets in cholangitis are from the Surviving Sepsis Campaign 2021 guidelines [20]; Tokyo Guidelines 2018 Grade III definition [4]. General jaundice evaluation framework [1,2].',
    recommendation: 'ICU with hourly neuro/glucose, q2-4h coag, q6h ammonia. Vit K daily, NOT FFP. Low threshold for empiric antibiotics. Hepatology + transplant center daily contact.',
    confidence: 'recommended',
    citation: [1, 2, 4, 7, 16, 20],
    safetyLevel: 'critical',
  },
  {
    id: 'aj-dispo-floor',
    type: 'result',
    module: 6,
    title: 'Floor Admission',
    body: 'Floor-level admission appropriate for: [1,2]\n- Stable obstructive jaundice awaiting ERCP (no cholangitis features, no shock, stable vitals)\n- Stable hepatitis workup in progress (viral, autoimmune, drug-induced) without encephalopathy or coagulopathy\n- Stable post-transfusion hemolysis without ongoing hemodynamic concern\n- Acute pancreatitis with mild jaundice (link to [Acute Pancreatitis](#/tree/acute-pancreatitis) for severity scoring)\n- Tokyo Grade I-II cholangitis after antibiotic initiation and clinical improvement (Grade I: elective ERCP; Grade II: ERCP within 48-72 h) [29]\n\n**Service selection:**\n- **GI / hepatology primary** for: ERCP-pending obstruction, hepatitis workup, decompensated chronic liver disease ruling out ACLF\n- **Surgical service** for: cholecystitis with surgical consult on board, complicated biliary disease with planned operative intervention\n- **Medicine primary with hepatology consult** for: mild hepatitis, mild ischemic hepatitis post-resuscitation, stable autoimmune workup\n- **Hematology consult** for: post-transfusion hemolysis monitoring, AIHA on steroids\n- **Oncology consult** for: confirmed or suspected malignant biliary obstruction\n\n**Floor admission requirements:**\n- Vitals stable (no vasopressor need)\n- West Haven grade 0-1 (no encephalopathy of clinical concern)\n- INR <2 (rising INR ≥2 is not floor-appropriate)\n- No active bleeding\n- Able to protect airway\n- Pain controlled\n- Reliable parameters for escalation (rapid-response criteria established)\n\n**Handoff content (one-pass):**\n1. Etiology committed-to vs differential remaining\n2. APAP level (always state)\n3. AST / ALT / INR / bili / alk phos trends\n4. Imaging results\n5. Antibiotics given (drug + time) + plan duration\n6. Pending serologies (hepatitis panel, autoimmune workup, ceruloplasmin) and expected ETA\n7. ERCP / procedural plan + service contacted\n8. Coagulation status — Vit K given? FFP / PCC given (and why)?\n9. Hepatology / GI / oncology consult names and call-back times\n10. Code status + advance directives\n\n---\n**Basis:** Ward-level admission and the general jaundice evaluation/handoff framework are from the AFP adult-jaundice evaluation reviews [1,2] and the current 2025 AFP update [15]. The Tokyo Grade I-II cholangitis grading is from Tokyo Guidelines 2018 diagnostic criteria and severity grading [4]; ERCP timing for each grade is from the ESGE common bile duct stone guideline [29].',
    recommendation: 'Floor admit per dominant diagnosis. Service primary by diagnosis. Confirm stability criteria. Handoff covers serology ETAs and consult call-back times.',
    confidence: 'recommended',
    citation: [1, 2, 4, 15, 29],
    safetyLevel: 'warning',
  },
  {
    id: 'aj-dispo-discharge',
    type: 'result',
    module: 6,
    title: 'Discharge — Universal Checklist',
    body: '**Discharge is rare in acute jaundice and requires:** [1,2]\n\n1. **Isolated indirect hyperbili pattern fitting Gilbert syndrome:**\n   - Indirect bili dominant (direct <20% of total)\n   - Total bili usually <5 mg/dL, often <3\n   - Normal AST / ALT / alk phos / GGT / CBC / smear\n   - Asymptomatic or only mild fatigue\n   - Common triggers identified (fasting, illness, dehydration, exertion)\n   - **Confirm Gilbert with outpatient repeat** — never label on a single ED visit if pattern atypical\n2. **Known stable cirrhosis at baseline** with no acute decompensation (no AMS, no GI bleed, no SBP signs, no Cr rise, no new ascites)\n3. **Very mild non-progressive viral hepatitis** with stable labs, no coagulopathy, no encephalopathy, reliable f/u within 48-72 h\n4. **Mild hemolysis with known stable etiology** (sickle trait, hereditary spherocytosis at baseline) and no end-organ involvement\n\n**Universal prerequisites:**\n- INR <1.5\n- No encephalopathy (West Haven 0)\n- AST / ALT not rising\n- Bili not rapidly climbing\n- Tolerating PO\n- β-hCG documented in reproductive-age females\n- APAP level documented as negligible\n- Hepatitis panel + autoimmune workup pending OR negative (depends on pretest probability)\n- **Written return precautions** covering:\n  - Worsening yellowing\n  - Confusion, drowsiness, personality change\n  - New abdominal pain, especially RUQ + fever\n  - Vomiting that prevents PO\n  - Dark urine + light stool worsening\n  - Bleeding (nose, gums, GI, IV-site)\n  - Itching that does not respond to outpatient measures\n- **48-72 h follow-up arranged with hepatology or PCP** — booked, not just recommended\n- **Avoid hepatotoxic agents** until cleared: NO acetaminophen, NO NSAIDs, NO alcohol, NO new supplements (kava, comfrey, chaparral, jin bu huan, herbal stacks)\n- **Driving / occupational restrictions** if any encephalopathy concern\n\n🛑 **Do NOT discharge if ANY of:**\n- Encephalopathy, even mild\n- INR ≥1.5 of any etiology\n- AST / ALT climbing on serial labs\n- Bili rapidly climbing\n- New jaundice in age ≥50 without clear non-malignant explanation\n- Painless obstructive pattern (these go in)\n- Unable to confirm pregnancy status\n- Unable to arrange rapid outpatient follow-up\n- Unable to abstain from hepatotoxic agents reliably\n- Cannot return reliably for recheck\n\n---\n**Basis:** The Gilbert pattern (indirect-predominant bilirubin with otherwise normal hepatic panel), the isolated-hyperbilirubinemia vs hepatocellular vs cholestatic split, the age ≥50 painless-jaundice red flag, and the outpatient follow-up framework are from the AFP adult-jaundice evaluation reviews [1,2] and the current 2025 AFP update [15]. INR ≥1.5 with encephalopathy as the acute-liver-failure boundary that precludes discharge is from the ACG Acute Liver Failure Guidelines 2023 [7] and the AASLD Position Paper on acute liver failure 2011 [16].',
    recommendation: 'Discharge only for Gilbert / known stable baseline / very mild non-progressive pattern. INR <1.5, no encephalopathy, PO tolerated, written precautions, 48-72 h hepatology / PCP recheck.',
    confidence: 'definitive',
    citation: [1, 2, 7, 15, 16],
    safetyLevel: 'warning',
    next: 'aj-negative',
  },
];

export const ACUTE_JAUNDICE_HUB_CRITICAL_ACTIONS = [
  { text: 'Sick check FIRST — West Haven grade, vital signs, bleeding. Resuscitate alongside the workup if unstable, encephalopathic, or coagulopathic.', nodeId: 'aj-start' },
  { text: 'Charcot triad (fever + RUQ pain + jaundice) → cholangitis. Blood cultures → antibiotics within 1 hour. Emergent ERCP for Tokyo Grade III.', nodeId: 'aj-exc-cholangitis' },
  { text: 'Send APAP level on EVERY jaundice + altered patient — even with no reported exposure. Start NAC empirically if any clinical concern; do not trust a low level in delayed presentation.', nodeId: 'aj-exc-apap' },
  { text: 'Do NOT discontinue NAC at 21 hours unless ALL of: APAP undetectable (<10 mcg/mL), INR ≤1.5, ALT <1000 and trending down (≤50% of peak), no encephalopathy.', nodeId: 'aj-exc-apap' },
  { text: 'ALF = encephalopathy + INR ≥1.5 + no known cirrhosis. Kings College from arrival. NAC for ALL ALF (not just APAP). Transplant center call within 1 hour.', nodeId: 'aj-exc-alf' },
  { text: 'Do NOT correct INR with FFP in ALF unless actively bleeding or pre-procedure — it erases the prognostic signal.', nodeId: 'aj-exc-alf' },
  { text: 'Massive hemolysis pattern (indirect bili + ↓haptoglobin + ↑LDH + smear) → heme consult; suspected TTP → emergency plasma exchange, NO platelets.', nodeId: 'aj-exc-hemolysis' },
  { text: 'AST/ALT >1000 + recent shock state = ischemic hepatitis. Fix the upstream perfusion failure. Repeat LFTs at 12-24 h — rapid fall confirms diagnosis.', nodeId: 'aj-exc-ischemic' },
  { text: 'Painless jaundice + weight loss + age ≥50 = malignant obstruction until proven otherwise. RUQ US + CT pancreatic protocol + GI for ERCP.', nodeId: 'aj-exc-obstruction' },
  { text: 'Young patient + ALF + low alk phos + Coombs-negative hemolysis = Wilson disease. Order ceruloplasmin + 24-h urine copper + slit-lamp from ED. Transplant is definitive therapy.', nodeId: 'aj-exc-wilson' },
  { text: 'Do NOT discharge an unexplained ascites + jaundice + hepatomegaly patient without ruling out Budd-Chiari — Doppler US is fast and sensitive.', nodeId: 'aj-exc-budd-chiari' },
  { text: 'Do NOT start steroids empirically without hepatology buy-in unless ALF physiology and no alternative — steroids can worsen undiagnosed viral hepatitis or HSV hepatitis.', nodeId: 'aj-exc-aih' },
  { text: 'Glucose monitoring q1h in any suspected ALF — hypoglycemia from failed gluconeogenesis is common and lethal.', nodeId: 'aj-exc-alf' },
  { text: 'Initial bundle includes broad serology stack at once (hepatitis panel, ANA/SMA/IgG, ceruloplasmin if <40, APAP level, hemolysis workup) — turnaround drives disposition.', nodeId: 'aj-bundle' },
  { text: 'New encephalopathy or INR climbing after the bundle = STOP, go directly to ALF pathway and call transplant center.', nodeId: 'aj-reassess' },
  { text: 'Stabilize airway — intubate ahead of transport if Grade III-IV encephalopathy. Do NOT delay transfer for confirmatory imaging or "stabilization" — the receiving center wants the patient early.', nodeId: 'aj-dispo-transplant' },
  { text: 'Discharge requires INR <1.5, no encephalopathy, no rising LFTs/bili, APAP negligible, β-hCG documented, 48-72 h hepatology/PCP recheck booked, written precautions, abstain from hepatotoxic agents.', nodeId: 'aj-dispo-discharge' },
];

export const ACUTE_JAUNDICE_HUB_CITATIONS: Citation[] = [
  { num: 1, text: 'Roche SP, Kobos R. Jaundice in the adult patient. Am Fam Physician. 2004;69(2):299-304. PMID: 14765767. https://pubmed.ncbi.nlm.nih.gov/14765767/ (superseded for current practice by refs 2 and 15; retained for the classic evaluation framework)' },
  { num: 2, text: 'Fargo MV, Grogan SP, Saguil A. Evaluation of jaundice in adults. Am Fam Physician. 2017;95(3):164-168. PMID: 28145671. https://pubmed.ncbi.nlm.nih.gov/28145671/ (updated by ref 15)' },
  { num: 4, text: 'Kiriyama S, Kozaka K, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholangitis (with videos). J Hepatobiliary Pancreat Sci. 2018;25(1):17-30. PMID: 29032610. doi:10.1002/jhbp.512' },
  { num: 5, text: 'Heard KJ. Acetylcysteine for acetaminophen poisoning. N Engl J Med. 2008;359(3):285-292. PMID: 18635433. doi:10.1056/NEJMct0708278' },
  { num: 6, text: 'Lee WM, Hynan LS, Rossaro L, et al. Intravenous N-acetylcysteine improves transplant-free survival in early stage non-acetaminophen acute liver failure. Gastroenterology. 2009;137(3):856-864. PMID: 19524577. doi:10.1053/j.gastro.2009.06.006 (published in Gastroenterology, not NEJM; benefit was confined to grade I-II encephalopathy)' },
  { num: 7, text: 'Shingina A, Mukhtar N, Wakim-Fleming J, et al. Acute Liver Failure Guidelines. Am J Gastroenterol. 2023;118(7):1128-1153. PMID: 37377263. doi:10.14309/ajg.0000000000002340' },
  { num: 8, text: "O'Grady JG, Alexander GJ, Hayllar KM, Williams R. Early indicators of prognosis in fulminant hepatic failure. Gastroenterology. 1989;97(2):439-445. PMID: 2490426. doi:10.1016/0016-5085(89)90081-4" },
  { num: 9, text: 'Phillips J, Henderson AC. Hemolytic anemia: evaluation and differential diagnosis. Am Fam Physician. 2018;98(6):354-361. PMID: 30215915. https://pubmed.ncbi.nlm.nih.gov/30215915/' },
  { num: 10, text: 'Henrion J. Hypoxic hepatitis. Liver Int. 2012;32(7):1039-1052. PMID: 22098491. doi:10.1111/j.1478-3231.2011.02655.x' },
  { num: 11, text: 'Taylor T, Wheatley M. Jaundice in the emergency department: meeting the challenges of diagnosis and treatment. Emerg Med Pract. 2018;20(4):1-24. PMID: 29565526. https://pubmed.ncbi.nlm.nih.gov/29565526/' },
  { num: 12, text: 'Schilsky ML, Roberts EA, Bronstein JM, et al. A multidisciplinary approach to the diagnosis and management of Wilson disease: executive summary of the 2022 Practice Guidance on Wilson disease from the American Association for the Study of Liver Diseases. Hepatology. 2023;77(4):1428-1455. PMID: 36152019. doi:10.1002/hep.32805 (full guidance: PMID 36151586)' },
  { num: 13, text: 'Northup PG, Garcia-Pagan JC, Garcia-Tsao G, et al. Vascular liver disorders, portal vein thrombosis, and procedural bleeding in patients with liver disease: 2020 Practice Guidance by the American Association for the Study of Liver Diseases. Hepatology. 2021;73(1):366-413. PMID: 33219529. doi:10.1002/hep.31646' },
  { num: 14, text: 'Mack CL, Adams D, Assis DN, et al. Diagnosis and management of autoimmune hepatitis in adults and children: 2019 practice guidance and guidelines from the American Association for the Study of Liver Diseases. Hepatology. 2020;72(2):671-722. PMID: 31863477. doi:10.1002/hep.31065' },
  { num: 15, text: 'Nelson M, Mulani SR, Saguil A. Evaluation of jaundice in adults. Am Fam Physician. 2025;111(1):25-30. PMID: 39823630. https://pubmed.ncbi.nlm.nih.gov/39823630/' },
  { num: 16, text: 'Lee WM, Stravitz RT, Larson AM. Introduction to the revised American Association for the Study of Liver Diseases Position Paper on acute liver failure 2011. Hepatology. 2012;55(3):965-967. PMID: 22213561. doi:10.1002/hep.25551' },
  { num: 17, text: 'Dart RC, Mullins ME, Matoushek T, et al. Management of acetaminophen poisoning in the US and Canada: a consensus statement. JAMA Netw Open. 2023;6(8):e2327739. PMID: 37552484. doi:10.1001/jamanetworkopen.2023.27739 (America\u2019s Poison Centers, AACT, ACMT, CAPCC \u2014 includes the acetylcysteine stopping criteria and the revised Rumack-Matthew nomogram)' },
  { num: 18, text: 'Gomi H, Solomkin JS, Schlossberg D, et al. Tokyo Guidelines 2018: antimicrobial therapy for acute cholangitis and cholecystitis. J Hepatobiliary Pancreat Sci. 2018;25(1):3-16. PMID: 29090866. doi:10.1002/jhbp.518' },
  { num: 19, text: 'Mukai S, Itoi T, Baron TH, et al. Indications and techniques of biliary drainage for acute cholangitis in updated Tokyo Guidelines 2018. J Hepatobiliary Pancreat Sci. 2017;24(10):537-549. PMID: 28834389. doi:10.1002/jhbp.496' },
  { num: 20, text: 'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med. 2021;49(11):e1063-e1143. PMID: 34605781. doi:10.1097/CCM.0000000000005337' },
  { num: 21, text: 'Hindman NM, Arif-Tiwari H, Kamel IR, et al. ACR Appropriateness Criteria\u00AE Jaundice. J Am Coll Radiol. 2019;16(5S):S126-S140. PMID: 31054739. doi:10.1016/j.jacr.2019.02.012' },
  { num: 22, text: 'Korman JD, Volenberg I, Balko J, et al. Screening for Wilson disease in acute liver failure: a comparison of currently available diagnostic tests. Hepatology. 2008;48(4):1167-1174. PMID: 18798336. doi:10.1002/hep.22446 (source of the alkaline phosphatase:total bilirubin <4 and AST:ALT >2.2 combination)' },
  { num: 23, text: "Dhawan A, Taylor RM, Cheeseman P, et al. Wilson's disease in children: 37-year experience and revised King's score for liver transplantation. Liver Transpl. 2005;11(4):441-448. PMID: 15776453. doi:10.1002/lt.20352 (revised King's / New Wilson Index)" },
  { num: 24, text: 'Zheng XL, Vesely SK, Cataland SR, et al. ISTH guidelines for treatment of thrombotic thrombocytopenic purpura. J Thromb Haemost. 2020;18(10):2496-2502. PMID: 32914526. doi:10.1111/jth.15010 (2025 focused update: PMID 40533296, doi:10.1016/j.jtha.2025.06.002)' },
  { num: 25, text: 'Siu JT, Nguyen T, Turgeon RD. N-acetylcysteine for non-paracetamol (acetaminophen)-related acute liver failure. Cochrane Database Syst Rev. 2020;12(12):CD012123. PMID: 33294991. doi:10.1002/14651858.CD012123.pub2 (active review, not withdrawn; two RCTs, low-certainty evidence)' },
  { num: 26, text: 'Koch DG, Tillman H, Durkalski V, Lee WM, Reuben A. Development of a Model to Predict Transplant-free Survival of Patients With Acute Liver Failure. Clin Gastroenterol Hepatol. 2016;14(8):1199-1206.e2. PMID: 27085758. doi:10.1016/j.cgh.2016.03.046 (US Acute Liver Failure Study Group registry; source of the ALFSG Prognostic Index and the head-to-head discrimination figures - ALFSG model c-statistic 0.843 vs King\u2019s College APAP 0.560 - and of the etiology-specific transplant-free survival rates cited above)' },
  { num: 27, text: 'Kwo PY, Cohen SM, Lim JK. ACG Clinical Guideline: Evaluation of Abnormal Liver Chemistries. Am J Gastroenterol. 2017;112(1):18-35. PMID: 27995906. doi:10.1038/ajg.2016.517' },
  { num: 28, text: 'Kemper AR, Newman TB, Slaughter JL, et al. Clinical Practice Guideline Revision: Management of Hyperbilirubinemia in the Newborn Infant 35 or More Weeks of Gestation. Pediatrics. 2022;150(3):e2022058859. PMID: 35927462. doi:10.1542/peds.2022-058859' },
  { num: 29, text: 'Manes G, Paspatis G, Aabakken L, et al. Endoscopic management of common bile duct stones: European Society of Gastrointestinal Endoscopy (ESGE) guideline. Endoscopy. 2019;51(5):472-491. PMID: 30943551.' },
  { num: 30, text: 'Akamizu T, Satoh T, Isozaki O, et al. Diagnostic criteria, clinical features, and incidence of thyroid storm based on nationwide surveys. Thyroid. 2012;22(7):661-679. PMID: 22690898.' },
];

export const ACUTE_JAUNDICE_HUB_NODE_COUNT = ACUTE_JAUNDICE_HUB_NODES.length;
export const ACUTE_JAUNDICE_HUB_MODULE_LABELS = [
  'Sick Check',
  'Ask and Work Up',
  'Rule In or Out',
  'Rescue and Reassess',
  'Imaging',
  'Disposition',
];
