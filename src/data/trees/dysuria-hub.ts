// MedKitt — Dysuria / Painful Urination hub (six-step chief-complaint hub, type: 'hub')
//
// Sick check and can't-miss list, sorting questions, grouped (never ranked) differential with a
// consult link on every line, workup, negative workup, then the per-diagnosis pathways,
// reassessment, imaging and disposition. STI doses live in sti-comprehensive: link only.
//
// BASIS DISCLOSURE (FDA CDS Prong 4): recommendation nodes carry citation[] into
// DYSURIA_HUB_CITATIONS. This hub does not analyze patient-specific images or signals.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

const c = (id: string) => `[Consult](#/tree/${id})`;
const at = (id: string, node: string) => `[Consult](#/tree/${id}/node/${node})`;
const dx = (name: string, clue: string, ruleOut: string, link: string) => `- **${name}** \u2014 Clue: ${clue} \u00B7 Rule out: ${ruleOut} \u00B7 ${link}`;
const dnm = (n: number, name: string, clue: string, ruleOut: string, link: string) => `${n}. **${name}** \u2014 Clue: ${clue} \u00B7 Rule out: ${ruleOut} \u00B7 ${link}`;

const START_BODY = [
  '**Do not stop at \u201Cjust a UTI.\u201D** Obstructed infected kidney, sexually transmitted infection, acute bacterial prostatitis and retention all present as burning.',
  '',
  '**First minutes:**',
  '- Full vital signs. Fever, tachycardia or hypotension: assess for sepsis (qSOFA is in the toolbar; a low score does not exclude sepsis) and resuscitate on [Sepsis](#/tree/sepsis).',
  '- Palpate the flank and suprapubic area: costovertebral angle tenderness, distended bladder.',
  '- In men, examine the genitals and do a gentle rectal exam. No prostatic massage.',
  '- Pregnancy test in anyone who could be pregnant. It changes the antibiotic and the imaging.',
  '',
  '**\u26A0\uFE0F DO NOT MISS**',
  dnm(1, 'Acute bacterial prostatitis', 'man with fever, perineal or low back pain, tender prostate; urinalysis can be normal', 'gentle rectal exam, urine culture', at('penile-emergencies', 'pen-pros-work')),
  dnm(2, 'Acute urinary retention', 'cannot void, suprapubic pain or overflow leaking', 'bladder scan; check for saddle anesthesia', c('urinary-retention')),
  dnm(3, 'Ectopic pregnancy', 'could be pregnant, with pelvic pain, bleeding or syncope', 'pregnancy test, then pelvic ultrasound', c('first-trimester')),
  dnm(4, 'Fournier gangrene', 'perineal pain out of proportion, swelling, crepitus or skin necrosis, often diabetes', 'examine the whole perineum; surgery early, do not wait for imaging', at('necrotizing-fasciitis', 'nf-fournier')),
  dnm(5, 'Infected obstructing stone', 'flank pain with fever or rigors', 'urine and imaging for obstruction; urgent urology decompression, not outpatient antibiotics', at('renal-colic', 'renal-colic-infected')),
  dnm(6, 'Pelvic inflammatory disease', 'pelvic pain, discharge, cervical motion or adnexal tenderness', 'pelvic exam, pregnancy test, ultrasound for abscess', c('pid')),
  dnm(7, 'Priapism', 'persistent painful erection', 'corporal blood gas to separate ischemic from non-ischemic', c('priapism')),
  dnm(8, 'Sexually transmitted infection', 'discharge, new partner, pyuria with a negative culture; missed, it leads to PID or epididymo-orchitis', 'NAAT for gonorrhea and chlamydia; a normal urinalysis does not exclude it', c('sti-comprehensive')),
  dnm(9, 'Testicular torsion', 'sudden testicular pain, high-riding testis, nausea', 'urgent urology; ultrasound must not delay exploration [9]', c('testicular-torsion')),
  dnm(10, 'Urosepsis', 'fever or hypothermia, hypotension, confusion, looks ill', 'lactate, blood and urine cultures, source imaging', c('sepsis')),
].join('\n');

const DDX_BODY = [
  'Grouped by what you find. Alphabetical within each group, not ranked. A patient can belong to more than one group.',
  '',
  '## Kidney or bloodstream infection',
  dx('Infected obstructing stone', 'flank pain with fever or rigors', 'urine and imaging; urgent urology decompression', at('renal-colic', 'renal-colic-infected')),
  dx('Pyelonephritis', 'fever, flank pain, costovertebral angle tenderness, vomiting', 'urinalysis and culture', at('adult-uti', 'uti-pyelonephritis')),
  dx('Urosepsis', 'hypotension, confusion, looks ill', 'lactate, cultures, source imaging; no single score excludes it', c('sepsis')),
  '',
  '## Bladder',
  dx('Bladder pain syndrome', 'long-standing bladder pain and frequency with negative cultures', 'a diagnosis of exclusion', 'No consult yet \u2014 first steps: urine culture to confirm it is negative, then urology referral'),
  dx('Catheter-associated infection', 'urinary catheter with fever, flank or suprapubic pain', 'culture from a fresh catheter', at('adult-uti', 'uti-cauti')),
  dx('Child with urinary infection', 'fever without a source, vomiting, crying with voiding', 'properly collected urinalysis and culture', c('uti-peds')),
  dx('Cystitis', 'dysuria with frequency and no vaginal discharge or irritation', 'history, urinalysis', at('adult-uti', 'uti-uncomplicated')),
  dx('Kidney stone at the bladder', 'colicky flank to groin pain, frequency, hematuria', 'urinalysis and imaging', c('renal-colic')),
  dx('Urinary infection in pregnancy', 'pregnant with dysuria, frequency or bacteriuria', 'urine culture; flank pain or fever means pyelonephritis', at('adult-uti', 'uti-pregnancy')),
  '',
  '## Prostate, testis or blockage',
  dx('Acute bacterial prostatitis', 'perineal pain, weak stream, fever, tender prostate', 'gentle rectal exam, urine culture, no massage', at('penile-emergencies', 'pen-pros-work')),
  dx('Epididymitis', 'testicular pain and swelling behind the testis, discharge or urinary symptoms', 'exclude torsion, urine NAAT and culture', at('sti-comprehensive', 'sti-epididymitis')),
  dx('Priapism', 'persistent painful erection', 'corporal blood gas, Doppler if unclear', c('priapism')),
  dx('Testicular torsion', 'sudden testicular pain, high-riding testis, nausea', 'urgent urology; ultrasound must not delay exploration', c('testicular-torsion')),
  dx('Urinary retention', 'cannot void, distended bladder, overflow leaking', 'bladder scan', c('urinary-retention')),
  '',
  '## Discharge, pelvis or sexual exposure',
  dx('Appendicitis', 'right lower quadrant or pelvic pain, anorexia, nausea', 'CT abdomen and pelvis; ultrasound first in pregnancy and children [10]', c('adult-appendicitis')),
  dx('Cervicitis', 'vaginal discharge, bleeding after sex, friable cervix', 'speculum exam, NAAT', at('sti-comprehensive', 'sti-cervicitis-rx')),
  dx('Ectopic pregnancy', 'positive pregnancy test with pain, bleeding or syncope', 'pelvic ultrasound and serial hCG', c('first-trimester')),
  dx('Genital herpes', 'painful vesicles or ulcers, external burning', 'lesion NAAT', at('sti-comprehensive', 'sti-hsv-assess')),
  dx('Pelvic inflammatory disease', 'lower abdominal pain, cervical motion or adnexal tenderness', 'pelvic exam, ultrasound for abscess', c('pid')),
  dx('Trichomonas', 'discharge, itch, odor', 'NAAT', at('sti-comprehensive', 'sti-trichomonas-rx')),
  dx('Urethritis', 'urethral discharge or itch, new partner', 'NAAT for gonorrhea and chlamydia', at('sti-comprehensive', 'sti-urethritis-rx')),
  '',
  '## Vagina, vulva or skin',
  dx('Balanitis', 'red, sore glans or foreskin with discharge', 'exam, glucose, swab', at('penile-emergencies', 'pen-bal-cause')),
  dx('Fournier gangrene', 'perineal pain out of proportion, rapid swelling, crepitus', 'surgical consultation; do not wait for imaging', at('necrotizing-fasciitis', 'nf-fournier')),
  dx('Vaginitis (yeast, bacterial vaginosis, atrophic)', 'external burning, itch, discharge, dryness', 'vaginal exam, pH and wet mount', c('vaginitis')),
  '',
  '## Joint pain with dysuria',
  dx('Reactive arthritis', 'joint pain and eye redness after a genital or gut infection', 'exclude septic joint, NAAT', at('approach-to-arthritis', 'arth-reactive-overview')),
].join('\n');

export const DYSURIA_HUB_NODES: DecisionNode[] = [
  // ============================================================
  // Module 1 — Sick Check
  // ============================================================
  {
    id: 'dys-start',
    type: 'info',
    module: 1,
    title: 'Dysuria \u2014 Sick or Not Sick',
    body: START_BODY,
    citation: [1, 3, 5, 9],
    calculatorLinks: [{ kind: 'tree', id: 'dysuria-hub', node: 'dys-triage', label: 'Skip to the diagnosis list' }],
    safetyLevel: 'critical',
    next: 'dys-ask',
  },

  // ============================================================
  // Module 2 \u2014 Ask, Differential, Workup
  // ============================================================
  {
    id: 'dys-ask',
    type: 'info',
    module: 2,
    title: 'Dysuria \u2014 Five Questions',
    body: '1. **Fever, flank pain or looks ill?**\n- Yes \u2192 **Kidney or bloodstream infection**\n- No, burning with frequency or urgency \u2192 **Bladder**\n\n2. **Vaginal or urethral discharge, pelvic pain or a new partner?**\n- Discharge, pelvic pain, new partner, or a partner with symptoms \u2192 **Discharge, pelvis or sexual exposure**\n- Joint pain or red eyes after a genital or gut infection \u2192 **Joint pain with dysuria**\n\n3. **Is the burning outside, on the skin, rather than inside?**\n- External burning, itch, rash or skin pain \u2192 **Vagina, vulva or skin**\n- Painful sores \u2192 **Discharge, pelvis or sexual exposure**\n\n4. **Man with perineal or testicular pain, a painful erection, or anyone who cannot pass urine?**\n- Yes \u2192 **Prostate, testis or blockage**\n\n5. **Pregnant, a child, or a urinary catheter?**\n- Yes: the drug and the threshold to treat change \u2192 **Bladder**',
    citation: [1],
    next: 'dys-ddx',
  },
  {
    id: 'dys-ddx',
    type: 'info',
    module: 2,
    title: 'Dysuria \u2014 Differential',
    body: DDX_BODY,
    citation: [1, 3, 4, 9, 10],
    next: 'dys-workup',
  },
  {
    id: 'dys-workup',
    type: 'info',
    module: 2,
    title: 'Dysuria \u2014 Workup',
    body: '**For everyone**\n- Vital signs, and a pregnancy test in anyone who could be pregnant.\n- Urinalysis. A woman with dysuria and frequency and no vaginal discharge or irritation can be diagnosed with cystitis on history alone [4].\n- Ask about discharge, partners, catheter, stones, recent urologic procedures and medicines.\n\n**By group**\n\n| Patient | Add |\n|---|---|\n| Fever, flank pain or ill | Urine and blood cultures, CBC, chemistry, lactate, imaging for obstruction |\n| Discharge or sexual exposure | NAAT for gonorrhea and chlamydia, HIV and syphilis testing |\n| Pregnant, child, man, catheter or recurrence | Urine culture before antibiotics |\n| Perineal pain in a man | Gentle rectal exam, urine culture, bladder scan |\n| Cannot void | Bladder scan, chemistry for kidney injury and potassium |\n| Vaginal or vulvar symptoms | Speculum exam, vaginal pH and wet mount |\n\n**What results mean**\n- A normal urinalysis does not exclude a sexually transmitted infection or prostatitis.\n- Pyuria with a negative culture: test for gonorrhea and chlamydia.\n- Bacteria in the urine without symptoms is not an infection to treat, except in pregnancy or before a urologic procedure that breaches the mucosa [8].\n- Nothing found and the patient is well: [negative workup](#/node/dys-negative).',
    citation: [1, 3, 4, 8],
    next: 'dys-triage',
  },
  {
    id: 'dys-negative',
    type: 'result',
    module: 2,
    title: 'Negative Workup \u2014 Observe or Discharge',
    body: '**Observe or admit**\n- Any abnormal vital sign that does not correct, or a patient who still looks ill.\n- Cannot keep fluids or medicines down, pain not controlled, or retention that has not been relieved.\n- Pregnant with fever or flank pain, immunocompromised, a single or transplanted kidney, or possible obstruction.\n\n**Discharge only when**\n- Vital signs are normal and the patient can drink and void.\n- None of the diagnoses on the DO NOT MISS list fits.\n- Pending NAAT and cultures have a named person to follow them.\n- Recheck booked with primary care, urology or gynecology within 48 to 72 hours if symptoms continue.\n\n**Return precautions**\nReturn now for fever, flank or back pain, vomiting, confusion or fainting, inability to pass urine, testicular or perineal swelling, pelvic pain or vaginal bleeding, or a painful erection that does not settle. Return if there is no improvement in 48 to 72 hours.\n\n**Do not** prescribe antibiotics for burning with a negative workup and no infection found.',
    recommendation: 'Discharge the well patient with a negative workup only with normal vital signs, clear return precautions and a recheck in 48 to 72 hours.',
    citation: [1],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // ============================================================
  // Module 3 — Rule In / Rule Out
  // ============================================================
  {
    id: 'dys-triage',
    type: 'question',
    module: 3,
    title: 'Rule In / Rule Out — Pick the Diagnosis',
    body: 'Work the dangerous causes first, then the common ones. For each one, use its score, test or exam to reach one of three answers: **ruled out**, **needs more testing**, or **confirmed: treat**. If it is ruled out, come back here and work the next one.',
    options: [
      { label: 'Fever / flank pain / toxic / obstruction risk', description: 'Urosepsis / obstructive pyelonephritis', next: 'dys-urosepsis-entry', urgency: 'critical' },
      { label: 'Discharge / young + sexually active / partner symptoms', description: 'STI / urethritis / cervicitis', next: 'dys-sti-entry', urgency: 'urgent' },
      { label: 'Male + perineal/pelvic pain + tender prostate', description: 'Acute bacterial prostatitis', next: 'dys-prostatitis-entry', urgency: 'urgent' },
      { label: 'Distended painful bladder / can\u2019t void / overflow', description: 'Acute urinary retention', next: 'dys-retention-entry', urgency: 'urgent' },
      { label: 'Persistent painful erection / penile pain', description: 'Priapism (GU emergency)', next: 'dys-priapism-entry', urgency: 'critical' },
      { label: 'Pregnant, pelvic pain, perineal skin pain, testicular pain or another cause', description: 'Differential by findings, with consult links', next: 'dys-ddx', urgency: 'urgent' },
      { label: 'Dysuria + frequency, no discharge, well-appearing', description: 'Uncomplicated cystitis', next: 'dys-cystitis-entry', urgency: 'routine' },
      { label: 'None of these fit, stable: well-appearing, no red flags', description: 'Observe or discharge criteria', next: 'dys-negative' },
    ],
    citation: [1, 9],
    summary: 'Urosepsis, STI, prostatitis, retention, priapism, uncomplicated cystitis.',
  },

  // -------------------- UROSEPSIS / OBSTRUCTIVE PYELONEPHRITIS --------------------
  {
    id: 'dys-urosepsis-entry',
    type: 'question',
    module: 3,
    title: 'Urosepsis / Obstructive Pyelonephritis — Toxicity + Obstruction',
    body: '**Fever + flank pain + systemic toxicity = upper-tract infection until proven otherwise.** The lethal combination is **infection PLUS obstruction** (a stone, stricture, or tumor): the collecting system fills with pus under pressure and the patient decompensates fast. **Screen sepsis with qSOFA** (RR \u226522, SBP \u2264100, altered mentation \u2014 open it in the toolbar) and ask what raises obstruction risk: known stones, single/transplant kidney, prior instrumentation, immunocompromise, pregnancy. Get a UA + culture, CBC, BMP, lactate, blood cultures.',
    options: [
      { label: 'Toxic / qSOFA \u22652 / high obstruction risk', description: 'Resuscitate + urgent decompression', next: 'dys-urosepsis-verdict', urgency: 'critical' },
      { label: 'Afebrile, well, no toxicity or obstruction risk', description: 'Upper-tract sepsis unlikely \u2014 move on', next: 'dys-urosepsis-excluded', urgency: 'routine' },
    ],
    citation: [2, 5],
    summary: 'Fever + flank + toxicity = pyelo; infection + obstruction = urosepsis emergency. qSOFA screens sepsis.',
    safetyLevel: 'critical',
  },
  {
    id: 'dys-urosepsis-verdict',
    type: 'result',
    module: 3,
    title: 'Urosepsis — Resuscitate + Decompress',
    body: 'This is a resuscitation, not a prescription. Run the [Sepsis](#/tree/sepsis) pathway.\n\n**Next steps:**\n- **IV fluids, blood cultures \u00D7 2, lactate, and early broad-spectrum antibiotics** (e.g., ceftriaxone; anti-pseudomonal / broader coverage if healthcare-associated, recent instrumentation, or resistance risk; tailor to local antibiogram and prior cultures).\n- **Imaging to find obstruction: CT abdomen/pelvis (non-contrast shows a stone or the gas of [emphysematous pyelonephritis](#/tree/adult-uti/node/uti-epn); add contrast if abscess suspected)** \u2014 ultrasound if pregnant or to spare radiation.\n- **An obstructed, infected system needs emergent decompression \u2014 urology / IR for ureteral stent or percutaneous nephrostomy.** Source control is the definitive treatment; antibiotics alone will not save an obstructed kidney.\n- Admit; ICU if persistent hypotension / rising lactate.\n- Pyelonephritis without obstruction: [Adult UTI \u2014 pyelonephritis](#/tree/adult-uti/node/uti-pyelonephritis) for antibiotic selection and admission criteria.\n- Stone with infection: [Infected obstructing stone](#/tree/renal-colic/node/renal-colic-infected).',
    recommendation: 'Sepsis bundle + early broad-spectrum abx + CT to find obstruction + EMERGENT urology/IR decompression (stent or nephrostomy). Antibiotics alone will not save an obstructed kidney.',
    citation: [2, 11],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'dys-urosepsis-excluded',
    type: 'result',
    module: 3,
    title: 'Upper-Tract Sepsis — Unlikely',
    body: 'An afebrile, well-appearing patient with no toxicity and no obstruction risk makes obstructive pyelonephritis / urosepsis unlikely right now. **Pyelonephritis can still be present without frank sepsis** \u2014 flank pain + CVA tenderness + fever/pyuria still warrants upper-tract-directed antibiotics and close follow-up (see [Adult UTI](#/tree/adult-uti)). Reassess if fever, rigors, or hemodynamic change develop.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Urosepsis unlikely without toxicity/obstruction; treat pyelonephritis if present and reassess for decompensation.',
    citation: [2],
    next: 'dys-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- STI / URETHRITIS / CERVICITIS --------------------
  {
    id: 'dys-sti-entry',
    type: 'question',
    module: 3,
    title: 'STI / Urethritis / Cervicitis — Discharge + Risk',
    body: '**A normal urinalysis does NOT rule out an STI.** In a young, sexually active patient, dysuria with urethral/vaginal discharge, a new/multiple partners, or a partner with symptoms is gonorrhea / chlamydia (\u00B1 trichomonas, Mycoplasma genitalium) until **NAAT for GC/CT** proves otherwise. **Sterile pyuria** (pyuria without bacteriuria/positive culture) is a classic clue. In women, ascending infection \u2192 PID; in men \u2192 epididymo-orchitis.',
    options: [
      { label: 'Discharge / sterile pyuria / STI risk factors', description: 'Treat as urethritis / STI', next: 'dys-sti-verdict', urgency: 'urgent' },
      { label: 'No discharge, no risk factors, not the picture', description: 'STI unlikely \u2014 move on', next: 'dys-sti-excluded', urgency: 'routine' },
    ],
    citation: [3],
    summary: 'Normal UA does not reassure; discharge / sterile pyuria / risk = NAAT for GC/CT. Missed → PID / epididymo-orchitis.',
    safetyLevel: 'warning',
  },
  {
    id: 'dys-sti-verdict',
    type: 'result',
    module: 3,
    title: 'Urethritis / STI — Test + Empiric Treat',
    body: 'Open [STI Comprehensive](#/tree/sti-comprehensive) for the full workup and treatment; if PID features (lower abdominal/pelvic pain, cervical motion / adnexal tenderness in a woman), run [PID](#/tree/pid).\n\n**Next steps:**\n- **NAAT for gonorrhea + chlamydia** (urine or urethral/vaginal/cervical swab); add trichomonas and consider Mycoplasma genitalium if persistent/recurrent.\n- **Treat empirically at the visit** (do not wait for NAAT if the picture fits) per current CDC STI guidance \u2014 e.g., ceftriaxone for gonorrhea + doxycycline for chlamydia; add metronidazole if trichomonas suspected.\n- **Screen for HIV and syphilis**, offer HBV/HCV as indicated; counsel on partner treatment (expedited partner therapy where allowed) and abstinence until treated.\n- Women with PID features: treat for PID, do not miss tubo-ovarian abscess.\n- Provide follow-up / test-of-cure guidance per guideline.',
    recommendation: 'NAAT GC/CT + empiric CDC-guideline treatment at the visit; screen HIV/syphilis; treat partners. Escalate to PID pathway if pelvic exam positive.',
    citation: [3],
    safetyLevel: 'warning',
    confidence: 'definitive',
  },
  {
    id: 'dys-sti-excluded',
    type: 'result',
    module: 3,
    title: 'STI / Urethritis — Unlikely',
    body: 'No discharge, no risk factors, and a picture that fits lower-tract cystitis makes an STI less likely \u2014 but the threshold to test is low, because a missed STI drives PID and epididymo-orchitis. **If pyuria is present without bacteriuria (sterile pyuria), keep the STI on the list and send NAAT.**\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'STI less likely without discharge/risk; keep a low threshold to send NAAT if sterile pyuria or any risk emerges.',
    citation: [3],
    next: 'dys-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- ACUTE BACTERIAL PROSTATITIS --------------------
  {
    id: 'dys-prostatitis-entry',
    type: 'question',
    module: 3,
    title: 'Acute Bacterial Prostatitis — Male Perineal Pain',
    body: '**A febrile man with dysuria + perineal / pelvic / low-back pain and an exquisitely tender, boggy prostate has acute bacterial prostatitis** \u2014 often with obstructive urinary symptoms or acute retention. **The UA can be normal or only mildly abnormal.** Do a gentle DRE (avoid vigorous prostate massage \u2014 it can precipitate bacteremia). Send UA + culture (gram-negatives, especially E. coli, dominate; consider GC/CT in younger men).',
    options: [
      { label: 'Male + tender prostate + fever / perineal pain', description: 'Treat as acute bacterial prostatitis', next: 'dys-prostatitis-verdict', urgency: 'urgent' },
      { label: 'No prostate tenderness / not the picture', description: 'Prostatitis unlikely \u2014 move on', next: 'dys-prostatitis-excluded', urgency: 'routine' },
    ],
    citation: [1],
    summary: 'Febrile man + perineal pain + tender prostate = acute bacterial prostatitis; UA may be normal. Avoid vigorous massage.',
    safetyLevel: 'warning',
  },
  {
    id: 'dys-prostatitis-verdict',
    type: 'result',
    module: 3,
    title: 'Acute Bacterial Prostatitis — Culture + Prolonged Antibiotics',
    body: '**Acute bacterial prostatitis confirmed or strongly suspected** ([work-up](#/tree/penile-emergencies/node/pen-pros-work), [outpatient antibiotics](#/tree/penile-emergencies/node/pen-pros-outpt), [admitted or septic](#/tree/penile-emergencies/node/pen-pros-inpt)):\n\n- **Send UA + urine culture** before antibiotics; blood cultures if febrile/toxic.\n- **Antibiotics that penetrate prostate tissue for a prolonged course** \u2014 a fluoroquinolone or trimethoprim-sulfamethoxazole for **~2\u20134 weeks** (guided by culture and local resistance). In younger sexually active men, cover GC/CT. IDSA 2025 notes that men with febrile UTI and suspected prostatitis may benefit from 10\u201314 days [6].\n- **Toxic / septic \u2192 admit for IV antibiotics** (e.g., a broad-spectrum beta-lactam \u00B1 aminoglycoside) and resuscitate on the [Sepsis](#/tree/sepsis) pathway.\n- **Watch for acute urinary retention** \u2014 if present, prefer a suprapubic catheter or a gentle small-caliber urethral catheter with urology input; see [Urinary Retention](#/tree/urinary-retention).\n- **Consider a prostatic abscess** (failure to improve, ongoing fever) \u2192 CT/US and urology.',
    recommendation: 'Culture then prolonged prostate-penetrating antibiotics (2\u20134 wk FQ or TMP-SMX); admit + IV if toxic; manage retention; think abscess if not improving.',
    citation: [1, 6],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'dys-prostatitis-excluded',
    type: 'result',
    module: 3,
    title: 'Prostatitis — Unlikely',
    body: 'No prostate tenderness and a picture that does not fit makes acute bacterial prostatitis unlikely. **Keep it on the list for any febrile man with dysuria** \u2014 the UA is unreliable here, so the exam drives the diagnosis.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Prostatitis unlikely without a tender prostate; reconsider in any febrile man with dysuria and a normal UA.',
    citation: [1],
    next: 'dys-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- ACUTE URINARY RETENTION --------------------
  {
    id: 'dys-retention-entry',
    type: 'question',
    module: 3,
    title: 'Acute Urinary Retention — Distended Bladder',
    body: '**Dysuria can be the cause OR the consequence of retention.** A patient who cannot void, has suprapubic distension/pain, or has overflow incontinence needs the bladder assessed \u2014 palpate and confirm with a **bladder scan / bedside ultrasound** (a large post-void residual clinches it). Common drivers: BPH, obstructing stone/clot, prostatitis, medications (anticholinergics, opioids, sympathomimetics), post-op, and neurologic causes (**do not miss cauda equina** \u2014 check for saddle anesthesia, bilateral leg symptoms, fecal incontinence).',
    options: [
      { label: 'Cannot void / distended bladder / high PVR', description: 'Decompress the bladder', next: 'dys-retention-verdict', urgency: 'urgent' },
      { label: 'Voiding normally / no distension', description: 'Retention excluded \u2014 move on', next: 'dys-retention-excluded', urgency: 'routine' },
    ],
    citation: [1],
    summary: 'Can\u2019t void + distended bladder + high PVR = retention; decompress. Screen cauda equina and the underlying cause.',
    safetyLevel: 'warning',
  },
  {
    id: 'dys-retention-verdict',
    type: 'result',
    module: 3,
    title: 'Acute Urinary Retention — Decompress + Find the Cause',
    body: 'Open [Urinary Retention](#/tree/urinary-retention) for the full management pathway.\n\n**Next steps:**\n- **Immediate bladder decompression** with a urethral catheter (suprapubic if urethral fails or is contraindicated). Document the drained volume.\n- **Watch for post-obstructive diuresis** after large-volume drainage \u2014 monitor urine output and replace fluids/electrolytes if brisk.\n- **Check a BMP** for obstructive (post-renal) acute kidney injury and hyperkalemia.\n- **Find and treat the cause:** BPH, obstructing stone/clot, prostatitis (see [prostatitis](#/node/dys-prostatitis-entry)), medications, or a neurologic cause. **If any cauda-equina red flags \u2014 emergent MRI and spine consult.**\n- Urology follow-up; decide catheter removal / trial of void vs discharge with catheter and outpatient plan.',
    recommendation: 'Decompress the bladder now, watch for post-obstructive diuresis, check renal function/K+, find the cause, and rule out cauda equina.',
    citation: [1],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'dys-retention-excluded',
    type: 'result',
    module: 3,
    title: 'Retention — Ruled Out',
    body: 'The patient is voiding, the bladder is not distended, and the post-void residual is low \u2014 acute urinary retention is excluded as the driver of the dysuria.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Retention excluded with normal voiding and low PVR; reassess if the patient stops voiding.',
    citation: [1],
    next: 'dys-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- PRIAPISM --------------------
  {
    id: 'dys-priapism-entry',
    type: 'question',
    module: 3,
    title: 'Priapism — Persistent Erection',
    body: '**A persistent (>4 h), often painful erection unrelated to stimulation is priapism \u2014 a GU emergency.** It can present as "painful urination / penile pain." **Ischemic (low-flow) priapism is the time-critical one** \u2014 rigid, painful corpora, dark aspirate, and it threatens erectile function if not relieved quickly. Sickle cell disease, certain medications (erectile-dysfunction drugs, some psychiatric meds), and cocaine are common triggers; corporal blood gas + Doppler distinguish ischemic from non-ischemic.',
    options: [
      { label: 'Painful rigid erection >4 h / ischemic features', description: 'Emergent detumescence', next: 'dys-priapism-verdict', urgency: 'critical' },
      { label: 'Not priapism / erection resolved', description: 'Priapism excluded \u2014 move on', next: 'dys-priapism-excluded', urgency: 'routine' },
    ],
    citation: [1],
    summary: 'Painful erection >4 h = priapism; ischemic (low-flow) is time-critical. Corporal blood gas / Doppler distinguishes type.',
    safetyLevel: 'critical',
  },
  {
    id: 'dys-priapism-verdict',
    type: 'result',
    module: 3,
    title: 'Priapism — Time-Critical Detumescence',
    body: 'Open [Priapism](#/tree/priapism) for the full pathway \u2014 ischemic priapism is a time-dependent emergency.\n\n**Next steps:**\n- **Confirm ischemic vs non-ischemic** with corporal aspirate blood gas (\u00B1 penile Doppler): ischemic = hypoxic, acidotic, rigid, painful.\n- **Ischemic:** corporal aspiration \u00B1 irrigation, then **intracavernosal phenylephrine** (a diluted alpha-agonist, with cardiovascular monitoring); escalate to surgical shunt if refractory. **Urgent urology consult.**\n- **Treat the trigger:** if sickle-cell related, resuscitate and treat the crisis on the [Sickle Cell](#/tree/sickle-cell) pathway in parallel with local measures.\n- Non-ischemic (high-flow, usually post-traumatic) is not an emergency in the same way \u2014 often observation \u00B1 embolization.\n- Analgesia throughout.',
    recommendation: 'Confirm ischemic type, then corporal aspiration + intracavernosal phenylephrine + urgent urology; treat sickle-cell trigger in parallel. Time-critical for erectile function.',
    citation: [1, 7],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'dys-priapism-excluded',
    type: 'result',
    module: 3,
    title: 'Priapism — Ruled Out',
    body: 'No persistent erection \u2014 priapism is not the driver here.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Priapism excluded; reassess if a persistent painful erection develops.',
    citation: [1],
    next: 'dys-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- UNCOMPLICATED CYSTITIS --------------------
  {
    id: 'dys-cystitis-entry',
    type: 'question',
    module: 3,
    title: 'Uncomplicated Cystitis',
    body: '**Dysuria + urinary frequency + urgency WITHOUT vaginal discharge or irritation makes a UTI highly likely** (the probability of cystitis exceeds ~90% when discharge is absent and internal dysuria is present). "Uncomplicated" means a non-pregnant, otherwise-healthy patient without fever, flank pain, or obstruction. Confirm there are no complicating / upper-tract features and no STI clues before treating as simple cystitis.',
    options: [
      { label: 'Classic cystitis, no complicating features', description: 'Treat as uncomplicated UTI', next: 'dys-cystitis-verdict', urgency: 'routine' },
      { label: 'Child / infant with the picture', description: 'Use the pediatric UTI pathway', next: 'dys-cystitis-peds', urgency: 'urgent' },
      { label: 'Complicating feature emerges (fever, flank, pregnancy, male, discharge)', description: 'Not simple \u2014 reconsider', next: 'dys-cystitis-excluded', urgency: 'urgent' },
    ],
    citation: [1, 4],
    summary: 'Dysuria + frequency, no discharge → >90% UTI. Confirm no complicating/upper-tract/STI features first.',
  },
  {
    id: 'dys-cystitis-verdict',
    type: 'result',
    module: 3,
    title: 'Uncomplicated Cystitis — Short-Course Antibiotics + Discharge',
    body: 'Open [Adult UTI](#/tree/adult-uti) for antibiotic selection and follow-up.\n\n**Next steps:**\n- **First-line short-course antibiotics** per guideline and local resistance \u2014 nitrofurantoin, trimethoprim-sulfamethoxazole (where resistance is low), or fosfomycin; avoid fluoroquinolones for simple cystitis when alternatives exist.\n- **Urine culture is not required for straightforward uncomplicated cystitis** but send it if recurrent, treatment failure, pregnant, or any complicating feature.\n- **Pregnancy changes everything** \u2014 confirm pregnancy status; treat asymptomatic bacteriuria and cystitis with pregnancy-safe agents and get a culture.\n- Symptomatic relief (hydration, \u00B1 phenazopyridine short course), clear return precautions (fever, flank pain, vomiting, no improvement in 48\u201372 h \u2192 return).\n- Discharge home with follow-up.',
    recommendation: 'Short-course guideline antibiotics (nitrofurantoin / TMP-SMX / fosfomycin), culture only if complicated/recurrent/pregnant, return precautions, discharge.',
    citation: [1],
    next: 'dys-disposition',
    confidence: 'definitive',
  },
  {
    id: 'dys-cystitis-peds',
    type: 'result',
    module: 3,
    title: 'Pediatric UTI — Use the Peds Pathway',
    body: 'A child or infant with UTI features is a different workup (age-based catheterized specimen, higher stakes for pyelonephritis and underlying anomaly, fever-source evaluation in the young infant).\n\nOpen [Pediatric UTI](#/tree/uti-peds) for the age-appropriate pathway.',
    recommendation: 'Send children and infants to the pediatric UTI pathway for age-based sampling and workup.',
    citation: [1],
    next: 'dys-triage',
    confidence: 'recommended',
  },
  {
    id: 'dys-cystitis-excluded',
    type: 'result',
    module: 3,
    title: 'Not Simple Cystitis — Reconsider',
    body: 'A complicating feature has surfaced \u2014 fever, flank pain, systemic toxicity, pregnancy, a male patient, discharge/STI clues, or obstruction risk. **This is no longer "uncomplicated cystitis."** Go back to Rule In / Rule Out and work the matching dangerous diagnosis (urosepsis, STI, prostatitis, or retention).\n\nGo back to Rule In / Rule Out and pick the correct diagnosis.',
    recommendation: 'Any complicating feature means it is not simple cystitis \u2014 go back and work up the upper-tract, STI, prostatitis or retention diagnosis.',
    citation: [1],
    next: 'dys-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // ============================================================
  // Module 4 — Initial Bundle / Reassess
  // ============================================================
  {
    id: 'dys-rescue',
    type: 'info',
    module: 4,
    title: 'Initial Bundle',
    body: '**The dysuria work-up bundle (scale to acuity):**\n- **Vitals + qSOFA** if any toxicity; establish IV access and resuscitate the septic patient early.\n- **Urinalysis + urine culture** (culture when complicated, recurrent, male, pregnant, or upper-tract suspected). Remember: a normal UA does NOT exclude an STI or prostatitis.\n- **NAAT for GC/CT** in anyone with discharge, sterile pyuria, or STI risk.\n- **Pregnancy test** in any patient who could be pregnant \u2014 it changes antibiotics and imaging.\n- **Bladder scan / post-void residual** if retention is possible.\n- **BMP + lactate + blood cultures** in the toxic / obstructed patient; add CBC.\n- **Analgesia** and, where appropriate, a short course of a urinary analgesic.',
    citation: [1],
    next: 'dys-reassess',
  },
  {
    id: 'dys-reassess',
    type: 'question',
    module: 4,
    title: 'Reassess After the Bundle',
    body: 'After initial labs, cultures, and any decompression \u2014 where does the patient stand?',
    options: [
      { label: 'Toxic / obstructed / not improving', description: 'Escalate: imaging + source control + admit', next: 'dys-imaging', urgency: 'critical' },
      { label: 'Stable, cause identified, responding', description: 'Move to disposition', next: 'dys-disposition', urgency: 'routine' },
    ],
    citation: [1],
    summary: 'Toxic/obstructed → escalate to imaging + source control; stable + diagnosed → disposition.',
  },

  // ============================================================
  // Module 5 — Imaging
  // ============================================================
  {
    id: 'dys-imaging',
    type: 'info',
    module: 5,
    title: 'Imaging',
    body: '**Match the study to the question:**\n- **Suspected obstruction / stone with infection \u2192 CT abdomen/pelvis** (non-contrast shows a stone or the gas of [emphysematous pyelonephritis](#/tree/adult-uti/node/uti-epn); add contrast if abscess suspected). This is the study that finds the surgical emergency.\n- **Pregnancy or radiation-sparing \u2192 renal/bladder ultrasound** to assess for hydronephrosis and post-void residual.\n- **Retention \u2192 bladder scan / bedside ultrasound** to confirm and quantify.\n- **Prostatic or perinephric abscess (not improving on antibiotics) \u2192 CT/US** and urology.\n- **Priapism \u2192 penile Doppler** to confirm ischemic vs non-ischemic if the aspirate is equivocal.\n- Imaging is generally NOT needed for uncomplicated cystitis or a straightforward STI.',
    citation: [2, 11],
    next: 'dys-disposition',
  },

  // ============================================================
  // Module 6 — Disposition
  // ============================================================
  {
    id: 'dys-disposition',
    type: 'question',
    module: 6,
    title: 'Disposition',
    body: 'Where does this patient go?',
    options: [
      { label: 'Urosepsis / obstruction / toxic / needs decompression', description: 'Admit (ICU if unstable)', next: 'dys-dispo-admit', urgency: 'critical' },
      { label: 'Complicated but stable / borderline / social barriers', description: 'Observe / shared decision', next: 'dys-dispo-observe', urgency: 'urgent' },
      { label: 'Uncomplicated cystitis / STI treated / retention relieved', description: 'Discharge with follow-up', next: 'dys-dispo-discharge', urgency: 'routine' },
    ],
    citation: [1],
    summary: 'Admit urosepsis/obstruction; observe complicated-but-stable; discharge uncomplicated with clear follow-up.',
  },
  {
    id: 'dys-dispo-admit',
    type: 'result',
    module: 6,
    title: 'Admit',
    body: '**Admit** the septic / obstructed / toxic patient.\n\n- IV antibiotics, ongoing resuscitation, and **source control** (ureteral stent / percutaneous nephrostomy for obstructed infection; drainage for abscess).\n- **ICU** for persistent hypotension, rising lactate, or organ dysfunction.\n- Urology (\u00B1 IR) involved for decompression; medicine/hospitalist for sepsis management.\n- Serial reassessment of hemodynamics, urine output, and renal function.',
    recommendation: 'Admit for IV antibiotics + source control; ICU if unstable; urology/IR for decompression.',
    citation: [2],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'dys-dispo-observe',
    type: 'result',
    module: 6,
    title: 'Observe / Shared Decision',
    body: '**Observation / shared decision-making** for the complicated-but-stable patient \u2014 e.g., pyelonephritis tolerating oral intake, a prostatitis patient started on IV who may transition to oral, or borderline vitals.\n\n- A dose of IV/IM antibiotics and a period of observation with a repeat assessment can decide admit vs discharge.\n- Ensure reliable follow-up and a clear plan before any discharge; treat pain and address social barriers.\n- Reassess vitals, ability to tolerate oral intake, and pain control before deciding.',
    recommendation: 'Short observation \u00B1 IV antibiotics, reassess, then admit or discharge with tight follow-up.',
    citation: [1],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'dys-dispo-discharge',
    type: 'result',
    module: 6,
    title: 'Discharge',
    body: '**Discharge** the uncomplicated patient with a clear plan.\n\n- **Uncomplicated cystitis:** short-course guideline antibiotics, hydration, symptomatic relief, and return precautions (fever, flank pain, vomiting, no improvement in 48\u201372 h).\n- **STI:** empiric treatment given, partner therapy counseled, HIV/syphilis screening, follow-up / test-of-cure per guideline.\n- **Retention relieved:** trial of void vs discharge with catheter and urology follow-up; warn about post-obstructive diuresis symptoms.\n- Confirm the pregnancy status and that antibiotics are pregnancy-safe if applicable.\n- Written return precautions and a named follow-up.',
    recommendation: 'Discharge with guideline antibiotics, partner therapy if STI, catheter/void plan if retention, and explicit return precautions + follow-up.',
    citation: [1],
    next: 'dys-negative',
    confidence: 'definitive',
  },
];

export const DYSURIA_HUB_CRITICAL_ACTIONS = [
  { text: 'Sick Check first — do not anchor on "just a UTI"; screen for urosepsis, STI, prostatitis, retention, priapism', nodeId: 'dys-start' },
  { text: 'Fever + flank + toxicity + obstruction risk → treat as urosepsis: sepsis bundle + emergent decompression', nodeId: 'dys-urosepsis-entry' },
  { text: 'A normal urinalysis does NOT rule out an STI — NAAT for GC/CT if discharge / sterile pyuria / risk', nodeId: 'dys-sti-entry' },
  { text: 'Persistent painful erection >4 h → ischemic priapism is time-critical; aspiration + intracavernosal phenylephrine + urology', nodeId: 'dys-priapism-entry' },
];

export const DYSURIA_HUB_CITATIONS: Citation[] = [
  { num: 1, text: 'Michels TC, Sands JE. Dysuria: Evaluation and Differential Diagnosis in Adults. Am Fam Physician. 2015;92(9):778-786. (Updated approach reaffirmed in AFP 2025 dysuria review.)' },
  { num: 2, text: 'Herness J, et al. Acute Pyelonephritis in Adults: Rapid Evidence Review. Am Fam Physician. 2020;102(3):173-180.' },
  { num: 3, text: 'Workowski KA, Bachmann LH, et al. CDC Sexually Transmitted Infections Treatment Guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187' },
  { num: 4, text: 'Bent S, Nallamothu BK, Simel DL, Fihn SD, Saint S. Does this woman have an acute uncomplicated urinary tract infection? JAMA. 2002;287(20):2701-2710. doi:10.1001/jama.287.20.2701. PMID: 12020306.' },
  { num: 5, text: 'Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801-810. doi:10.1001/jama.2016.0287. PMID: 26903338.' },
  { num: 6, text: 'Trautner BW, Cort\u00E9s-Penfield NW, Gupta K, et al. Clinical Practice Guidelines by Infectious Diseases Society of America: 2025 Guidelines on Management and Treatment of Complicated Urinary Tract Infections \u2014 Duration of Antibiotics for Complicated UTI. Clin Infect Dis. 2026;82(Suppl 3):i79-i88. doi:10.1093/cid/ciaf462. PMID: 41419448.' },
  { num: 7, text: 'Bivalacqua TJ, Allen BK, Brock G, et al. Acute Ischemic Priapism: An AUA/SMSNA Guideline. J Urol. 2021;206(5):1114-1121. doi:10.1097/JU.0000000000002236. PMID: 34495686.' },
  { num: 8, text: 'Nicolle LE, Gupta K, Bradley SF, et al. Clinical Practice Guideline for the Management of Asymptomatic Bacteriuria: 2019 Update by the Infectious Diseases Society of America. Clin Infect Dis. 2019;68(10):e83-e110. doi:10.1093/cid/ciy1121. PMID: 30895288.' },
  { num: 9, text: 'European Association of Urology. EAU Guidelines on Paediatric Urology: Acute scrotum. https://uroweb.org/guidelines/paediatric-urology/chapter/acute-scrotum' },
  { num: 10, text: 'Di Saverio S, Podda M, De Simone B, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World J Emerg Surg. 2020;15(1):27. PMID: 32295644.' },
  { num: 11, text: 'Sureka B, Thukral BB. Emphysematous infections of the urinary tract: a radiological perspective. Indian J Nephrol. 2012;22(5):395-397. https://pmc.ncbi.nlm.nih.gov/articles/PMC3544067/' },
];

export const DYSURIA_HUB_NODE_COUNT = DYSURIA_HUB_NODES.length;

export const DYSURIA_HUB_MODULE_LABELS = [
  'Sick Check',
  'Ask & Workup',
  'Rule In / Rule Out',
  'Initial Bundle / Reassess',
  'Imaging',
  'Disposition',
];
