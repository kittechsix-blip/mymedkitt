// MedKitt - Bradycardia Hub (six-step chief-complaint hub)
//
// Sick check, sorting questions, grouped (never ranked) differential with a consult on every
// line, workup, negative workup, then short first-minute screens. No drug doses are copied here:
// the drug entries and consults hold them.
//
// BASIS DISCLOSURE (FDA CDS Prong 4): recommendation nodes carry citation[] into
// BRADYCARDIA_HUB_CITATIONS. This hub does not analyze patient-specific images or signals.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

const c = (id: string) => `[Consult](#/tree/${id})`;
const at = (id: string, node: string) => `[Consult](#/tree/${id}/node/${node})`;
const dx = (name: string, clue: string, ruleOut: string, link: string) => `- **${name}** \u2014 Clue: ${clue} \u00B7 Rule out: ${ruleOut} \u00B7 ${link}`;

const DDX_BODY = [
  'Grouped by what you find. Alphabetical within each group, not ranked. More than one can be true.',
  '',
  '## Heart: conduction, ischemia or device',
  dx('Atrial fibrillation with a slow rate', 'irregular slow rhythm with no P waves', '12-lead ECG; review rate-slowing drugs and digoxin', at('heart-block', 'hb-af')),
  dx('Heart block (Mobitz II, high grade or complete)', 'dropped or unrelated P waves, fainting', '12-lead ECG with a long rhythm strip [1]', at('heart-block', 'hb-ecg')),
  dx('Heart transplant recipient', 'denervated heart; rejection or graft problem', 'ECG and call the transplant team; no atropine without reinnervation [1]', at('transplant-patient-ed', 'tpe-heart-brady')),
  dx('Inferior myocardial infarction', 'chest pain, nausea, ST changes in II, III, aVF [1]', 'serial ECGs with right-sided leads, troponin', c('stemi')),
  dx('Lyme carditis', 'endemic area, tick exposure, rash, high-grade AV block [1]', 'Lyme serology; treat without waiting when block is high grade', at('lyme-disease', 'lyme-carditis-recognize')),
  dx('Myocarditis', 'recent viral illness, chest pain, heart failure', 'troponin, echocardiogram', c('myocarditis')),
  dx('Pacemaker failure', 'device patient with a rate below the programmed rate', 'ECG, chest film, device check', at('pacemaker', 'pm-malfunction-start')),
  dx('Sick sinus syndrome', 'sinus pauses or alternating fast and slow rhythm, often older', 'monitoring that links symptoms to the rhythm [1]', at('heart-block', 'hb-sinus')),
  dx('Valve infection with an abscess', 'fever, new murmur, new AV block or longer PR [1]', 'blood cultures, echocardiogram', at('infectious-endocarditis', 'ie-complications')),
  '',
  '## Drug or poison',
  dx('Beta-blocker toxicity', 'ingestion or dose change, hypotension, low glucose possible', 'history, pill count, ECG', c('beta-blocker-od')),
  dx('Calcium-channel blocker toxicity', 'ingestion or dose change, hypotension, high glucose', 'history, pill count, ECG', c('ccb-od')),
  dx('Ciguatera fish poisoning', 'reef fish meal, gut symptoms, tingling, temperature reversal', 'meal history; clinical diagnosis', c('ciguatera')),
  dx('Clonidine or guanfacine overdose', 'sleepy child or adult, small pupils, hypotension [4]', 'medication and household drug history [4]', c('clonidine-toxicity')),
  dx('Dexmedetomidine', 'slow rate during sedation', 'review the infusion and other sedatives', at('dexmedetomidine', 'dex-bradycardia')),
  dx('Digoxin or plant glycoside', 'digoxin use, kidney injury, visual symptoms, plant or toad ingestion', 'digoxin level, potassium, ECG', c('digoxin-toxicity')),
  dx('First dose of an MS drug (fingolimod type)', 'new multiple sclerosis drug within the past day', 'medication history, ECG', at('multiple-sclerosis', 'ms-fingolimod-cardiac')),
  dx('Lithium toxicity', 'lithium use, tremor, confusion, kidney injury', 'lithium level, sodium, creatinine', c('lithium-toxicity')),
  dx('Opioid toxicity', 'slow breathing, small pupils, reduced consciousness', 'breathing and response to naloxone', c('opioid-toxicity')),
  dx('Organophosphate or cholinergic toxicity', 'secretions, wheeze, vomiting, small pupils, pesticide exposure', 'exposure history; treat on the clinical picture', c('cholinergic-toxicity')),
  dx('Xylazine or medetomidine', 'sedation from street opioids that persists after naloxone, skin wounds', 'substance history; clinical diagnosis', at('xylazine-toxicity', 'xyl-bradycardia')),
  '',
  '## Potassium, hormone or temperature',
  dx('BRASH syndrome', 'AV nodal blocker plus kidney injury and potassium that may be only mildly high [2][3]', 'potassium, creatinine, medication list [2]', c('brash-syndrome')),
  dx('Eating disorder', 'low weight, restriction or purging', 'electrolytes including phosphate and magnesium, ECG', c('eating-disorders')),
  dx('High magnesium', 'kidney disease or magnesium infusion, lost reflexes, weakness', 'magnesium level', at('magnesium-disorders', 'mg-hyper-toxic')),
  dx('Hyperkalemia', 'dialysis or kidney disease, wide or bizarre rhythm, weakness', 'potassium and ECG now', at('potassium', 'k-hyper-ecg')),
  dx('Hypothermia', 'cold exposure, older or intoxicated, low core temperature [1]', 'core temperature, ECG', c('hypothermia')),
  dx('Severe hypothyroidism', 'slow mentation, low temperature, missed thyroid medicine [1]', 'TSH and free T4', at('thyroid', 'thyroid-hypo-confirm')),
  '',
  '## Brain, spinal cord or reflex',
  dx('Autonomic dysreflexia', 'spinal cord injury, pounding headache, high blood pressure', 'blood pressure; search bladder, bowel and skin', c('autonomic-dysreflexia')),
  dx('Carotid sinus hypersensitivity', 'older adult who faints with neck turning or a tight collar', 'history, ECG; supervised carotid massage only when safe', at('syncope', 'sync-carotid-massage')),
  dx('Internal bleeding with a paradoxically slow pulse', 'hypotension with trauma, pregnancy or abdominal pain', 'FAST or pelvic ultrasound, hemoglobin', at('hypotension-workup', 'shock-hemorrhagic')),
  dx('Neurogenic shock', 'spinal injury, hypotension, warm skin', 'spine exam and imaging after excluding bleeding', c('neurogenic-shock')),
  dx('Raised intracranial pressure', 'high blood pressure with a slow pulse, headache, reduced consciousness', 'CT head', c('brain-herniation')),
  dx('Trapped eye muscle in a child with an orbital fracture', 'eye trauma, nausea, pain on upgaze, little bruising', 'eye movements, CT orbits', at('facial-fractures', 'ffx-webof')),
  dx('Vasovagal faint', 'clear trigger, warning symptoms, quick recovery', 'history and a normal ECG', at('syncope', 'sync-vasovagal')),
  '',
  '## Infant or child',
  dx('Congenital heart block', 'newborn or child with a persistent slow rate; maternal lupus or Sjogren [6]', '12-lead ECG, maternal antibody history [6]', at('pediatric-bradycardia', 'pbr-congenital')),
  dx('Inflicted head injury', 'infant with vomiting, seizure or altered behavior and no clear story', 'full exam, head imaging', c('nat-screening')),
  dx('Low oxygen or airway trouble in a newborn', 'newborn who is not breathing well', 'ventilate first and recheck the heart rate', c('neonatal-resus')),
  dx('Slow pulse with poor perfusion in a child', 'pale, mottled, drowsy child', 'oxygenation and breathing first; then ECG, glucose, temperature', c('pediatric-bradycardia')),
  '',
  '## Healthy slow pulse',
  dx('Athlete, sleep or normal variant', 'fit or asleep, no symptoms, normal ECG apart from the rate [1]', 'history and 12-lead ECG [1]', `${at('heart-block', 'hb-sinus')} \u00B7 [Work it up](#/node/brdy-negative)`),
  dx('Sleep apnea with night pauses', 'snoring, obesity, pauses only during sleep [1]', 'symptom screen, then sleep study [1]', at('heart-block', 'hb-sinus')),
].join('\n');

export const BRADYCARDIA_HUB_NODES: DecisionNode[] = [
  // ============================================================
  // Module 1 - Sick Check
  // ============================================================
  {
    id: 'brdy-start',
    type: 'info',
    module: 1,
    title: 'Bradycardia \u2014 Sick or Not Sick',
    body: '[Bradycardia Steps Summary](#/info/brdy-steps)\n\n[Skip to the diagnosis list](#/node/brdy-triage)\n\n**First minutes:**\n- Monitor, blood pressure, SpO\u2082, glucose, temperature, IV access, pacing pads nearby.\n- 12-lead ECG and a long rhythm strip: [read the strip](#/node/brdy-rhythm).\n- **Hypotension, shock, chest pain, heart failure, fainting or confusion from the slow rate:** [treat now](#/node/brdy-unstable).\n- **No pulse, or about to arrest:** [Bradycardic Arrest](#/tree/bradycardic-arrest).\n- Low oxygen is a reversible cause: fix airway and breathing first. [1]\n- A sinus rate below 50 counts as sinus bradycardia. [1] Treat the patient, not the number.\n\n**\u26A0\uFE0F DO NOT MISS**\n1. **Beta-blocker overdose** \u2014 Clue: ingestion or dose change, hypotension \u00B7 Rule out: medication history, pill count, ECG \u00B7 [Consult](#/tree/beta-blocker-od)\n2. **BRASH syndrome** \u2014 Clue: AV nodal blocker, kidney injury, potassium even mildly high \u00B7 Rule out: potassium and creatinine [2] \u00B7 [Consult](#/tree/brash-syndrome)\n3. **Calcium-channel blocker overdose** \u2014 Clue: hypotension with high glucose \u00B7 Rule out: medication history, ECG \u00B7 [Consult](#/tree/ccb-od)\n4. **Complete or high-grade heart block** \u2014 Clue: P waves not conducting, fainting \u00B7 Rule out: 12-lead ECG and monitoring [1] \u00B7 [Consult](#/tree/heart-block)\n5. **Digoxin toxicity** \u2014 Clue: digoxin use, kidney injury, ectopy with block \u00B7 Rule out: digoxin level and potassium \u00B7 [Consult](#/tree/digoxin-toxicity)\n6. **Hyperkalemia** \u2014 Clue: kidney disease or dialysis, wide slow rhythm \u00B7 Rule out: potassium and ECG now \u00B7 [Consult](#/tree/potassium)\n7. **Inferior myocardial infarction** \u2014 Clue: chest pain, nausea, ST changes in II, III, aVF \u00B7 Rule out: serial ECGs and troponin \u00B7 [Consult](#/tree/stemi)\n8. **Pacemaker failure** \u2014 Clue: device patient with a rate below the programmed rate \u00B7 Rule out: ECG, chest film, device check \u00B7 [Consult](#/tree/pacemaker/node/pm-malfunction-start)\n9. **Raised intracranial pressure** \u2014 Clue: high blood pressure, slow pulse, reduced consciousness \u00B7 Rule out: CT head \u00B7 [Consult](#/tree/brain-herniation)',
    citation: [1, 2],
    calculatorLinks: [{ kind: 'tree', id: 'bradycardia-hub', node: 'brdy-triage', label: 'Skip to the diagnosis list' }],
    safetyLevel: 'critical',
    next: 'brdy-ask',
  },

  // ============================================================
  // Module 2 - Ask, Differential, Workup
  // ============================================================
  {
    id: 'brdy-ask',
    type: 'info',
    module: 2,
    title: 'Bradycardia \u2014 Five Questions',
    body: 'Slow, forceful beats that the patient mainly feels as palpitations: see [Palpitations](#/tree/palpitations-hub).\n\n1. **Low blood pressure, chest pain, heart failure, fainting or confusion because of the slow rate?**\n- Yes: [treat now](#/node/brdy-unstable), then find the cause \u2192 **Heart: conduction, ischemia or device**\n\n2. **Which drugs, eye drops, pesticides or overdoses?**\n- A rate-slowing drug, opioid, sedative or poison \u2192 **Drug or poison**\n\n3. **Kidney disease, dialysis, cold, slow thyroid or starvation?**\n- Yes \u2192 **Potassium, hormone or temperature**\n\n4. **Headache, high blood pressure with a slow pulse, spinal injury, or a faint with a clear trigger?**\n- Yes \u2192 **Brain, spinal cord or reflex**\n\n5. **Baby or child? Or a fit adult with no symptoms?**\n- Baby or child \u2192 **Infant or child**\n- Fit, asleep or an athlete, with a normal ECG apart from the rate \u2192 **Healthy slow pulse**',
    citation: [1],
    next: 'brdy-ddx',
  },
  {
    id: 'brdy-rhythm',
    type: 'info',
    module: 2,
    title: 'Read the Strip',
    summary: 'Match P waves to QRS. Pads on for Mobitz II, high grade or complete block; atropine mainly helps block at the AV node.',
    body: '**What you see**\n\n| Rhythm | On the strip |\n|---|---|\n| Sinus bradycardia | Sinus rate under 50 [1] |\n| Junctional | Regular, narrow QRS; P absent or inverted; escape rate 40 to 60 [9][10] |\n| First degree | PR over 200 ms; every P conducts [1] |\n| Mobitz I | Single dropped beat; PR not constant around it [1] |\n| Mobitz II | Single dropped beat; PR constant around it [1] |\n| High grade | 2 or more P waves in a row not conducted; some conduction remains [1] |\n| Complete | No AV conduction [1] |\n| Slow atrial fibrillation | No P waves; irregular, slow. Slow and regular suggests AV conduction disease or drugs [1] |\n\n**What it means for treatment** (only when the slow rate is causing harm)\n\n| Rhythm | Atropine | Pacing |\n|---|---|---|\n| Sinus bradycardia | Reasonable [1] | Temporary, if severe and drugs fail [1] |\n| Junctional | As for sinus node disease [1] | Temporary, if severe and drugs fail [1] |\n| First degree | Not needed without symptoms; look for another cause | Not without symptoms [1] |\n| Mobitz I | Reasonable [1] | Temporary, if drugs fail [1] |\n| Mobitz II | Do not count on it; block is usually below the AV node [1] | Pads on; transvenous if drugs fail [1] |\n| High grade or complete | Only for block thought to be at the AV node [1] | Pads on; transvenous if drugs fail [1] |\n| Slow atrial fibrillation | No specific advice; treat drugs, potassium, thyroid | Temporary, if unstable and drugs fail [1] |\n\n2:1 block cannot be called Mobitz I or II from the dropped beats alone. [1]\n\nDigoxin toxicity: antibody fragments before pacing. Heart transplant without reinnervation: no atropine. [1][8]\n\n**Go to**\n- [Sinus bradycardia or junctional rhythm](#/tree/heart-block/node/hb-sinus)\n- [First degree or Mobitz I](#/tree/heart-block/node/hb-nodal)\n- [2:1 block](#/tree/heart-block/node/hb-two-one)\n- [Mobitz II, high grade or complete block](#/tree/heart-block/node/hb-high)\n- [Slow atrial fibrillation](#/tree/heart-block/node/hb-af)',
    images: [
      { src: 'images/bradycardia-hub/sinus-bradycardia.jpg', alt: '12-lead ECG of sinus bradycardia', caption: 'Sinus bradycardia, 49/min: an upright P wave in lead II before every QRS. Image: Ewingdo / Wikimedia Commons, CC BY-SA 4.0.', sourceUrl: 'https://commons.wikimedia.org/wiki/File:ECG_Sinus_Bradycardia_49_bpm.jpg', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      { src: 'images/bradycardia-hub/junctional-rhythm.jpg', alt: '12-lead ECG of a junctional rhythm', caption: 'Junctional rhythm: slow, regular, narrow QRS with no visible P waves before the complexes. Image: Dhaval Desai, MD, MPH, CC BY-SA 4.0, converted to JPEG.', sourceUrl: 'https://commons.wikimedia.org/wiki/File:ECG_of_Junctional_Rhythm.png', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      { src: 'images/bradycardia-hub/mobitz-1.jpg', alt: 'Rhythm strips of Mobitz I second degree AV block', caption: 'Mobitz I (Wenckebach). Top strip: the PR lengthens, then a P wave is dropped (3:2 conduction). Where only every other P wave conducts (2:1), that stretch alone cannot tell Mobitz I from Mobitz II. Image: Michael Rosengarten / ECGpedia, CC BY-SA 3.0, resized.', sourceUrl: 'https://commons.wikimedia.org/wiki/File:E267_(CardioNetworks_ECGpedia).jpg', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      { src: 'images/bradycardia-hub/mobitz-2.jpg', alt: 'Rhythm strips of 2:1 block and Mobitz II block', caption: 'Top: 2:1 block, so Mobitz I and Mobitz II cannot be told apart. Bottom: Mobitz II. After three conducted beats a P wave is dropped, and the PR is the same just before and just after it. The QRS is narrow here; in Mobitz II it is often wide. Image: Michael Rosengarten / ECGpedia, CC BY-SA 3.0, resized.', sourceUrl: 'https://commons.wikimedia.org/wiki/File:E000738_(CardioNetworks_ECGpedia).jpg', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
      { src: 'images/bradycardia-hub/complete-heart-block-12lead.jpg', alt: '12-lead ECG of complete heart block', caption: 'Complete heart block, ventricular rate about 41/min. The QRS complexes are regular, but the PR changes from beat to beat because the P waves are not conducted. Easiest to see in the lead II strip at the bottom. Image: Michael Rosengarten / ECGpedia, with permission from the site of Dr. Dean Jenkins, CC BY-SA 3.0, resized, compressed.', sourceUrl: 'https://commons.wikimedia.org/wiki/File:E312_(CardioNetworks_ECGpedia).jpg', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
    ],
    citation: [1, 8, 9, 10],
    safetyLevel: 'warning',
    next: 'brdy-ddx',
  },
  {
    id: 'brdy-ddx',
    type: 'info',
    module: 2,
    title: 'Bradycardia \u2014 Differential',
    body: DDX_BODY,
    citation: [1, 2, 3, 4, 5, 6],
    next: 'brdy-workup',
  },
  {
    id: 'brdy-workup',
    type: 'info',
    module: 2,
    title: 'Bradycardia \u2014 Workup',
    body: '**For everyone**\n- 12-lead ECG with a long rhythm strip; compare with old tracings.\n- Name the rhythm: [read the strip](#/node/brdy-rhythm).\n- Blood pressure and perfusion, glucose, potassium, creatinine, temperature.\n- Full medication list, including eye drops, supplements and recent dose changes.\n\n**By group**\n\n| Finding | Add |\n|---|---|\n| Ischemic symptoms or ST changes | Serial ECGs, right-sided leads, troponin |\n| Drug or poison | Digoxin or lithium level, other levels as the history fits |\n| Unexplained or high-grade block | TSH, magnesium, blood gas; Lyme serology where Lyme is possible [1] |\n| Slow pulse with high blood pressure or reduced consciousness | CT head |\n| Pacemaker or defibrillator | Chest film and device check |\n\n**What results mean**\n- Treat a wide or bizarre slow rhythm as possible hyperkalemia until the potassium is back.\n- A mildly raised potassium does not exclude BRASH syndrome. [2][3]\n- Mobitz II, high-grade and complete block need a monitored bed even without symptoms; without a reversible cause they need a permanent pacemaker. [1]\n- A normal ECG now does not exclude an intermittent rhythm: a patient with symptoms still needs monitoring. [1]\n- Cause unclear after these and the patient is well: [negative workup](#/node/brdy-negative).',
    citation: [1, 2, 3],
    next: 'brdy-triage',
  },
  {
    id: 'brdy-negative',
    type: 'result',
    module: 2,
    title: 'Negative Workup \u2014 Observe or Discharge',
    body: '**Observe or admit**\n- Symptoms from the slow rate, fainting, hypotension or heart failure.\n- Mobitz II, high-grade or complete block, or a new block you cannot explain.\n- An overdose, a long-acting drug, kidney injury or an abnormal potassium.\n\n**Discharge only when**\n- No symptoms from the rate, and blood pressure and mental status are normal.\n- The ECG shows sinus bradycardia or a benign vagal pattern, with no high-risk block.\n- Potassium, kidney function and temperature are normal when checked, and no toxic exposure.\n\nSinus bradycardia or pauses from high vagal tone or sleep, without symptoms, do not need a pacemaker. [1]\n\n**Return precautions**\nReturn now for fainting, near-fainting, chest pain, breathlessness, new confusion or unusual tiredness.\n\n**Follow-up:** primary care or cardiology within 1 week, with ambulatory monitoring if symptoms recur.',
    recommendation: 'Discharge only a patient without symptoms, with a normal blood pressure and no high-risk block, toxin or electrolyte cause, with follow-up within 1 week.',
    citation: [1],
    safetyLevel: 'warning',
    confidence: 'consider',
  },

  // ============================================================
  // Module 3 - Next Step
  // ============================================================
  {
    id: 'brdy-triage',
    type: 'question',
    module: 3,
    title: 'Bradycardia \u2014 What Fits Best?',
    body: 'Take the most dangerous problem first. If it is ruled out, come back and take the next one.',
    options: [
      { label: 'Unstable from the slow rate', description: 'Hypotension, shock, chest pain, heart failure or confusion', next: 'brdy-unstable', urgency: 'critical' },
      { label: 'Kidney disease, wide QRS or high potassium', description: 'Hyperkalemia or BRASH syndrome', next: 'brdy-potassium', urgency: 'critical' },
      { label: 'Drug or poison', description: 'Overdose, dose change or exposure', next: 'brdy-drug', urgency: 'critical' },
      { label: 'Infant or child', description: 'Oxygenation and perfusion first', next: 'brdy-child', urgency: 'urgent' },
      { label: 'Stable: pick a diagnosis', description: 'Differential by findings, with consults', next: 'brdy-ddx' },
      { label: 'None of these fit, stable: well-appearing, no red flags', description: 'Observe or discharge criteria', next: 'brdy-negative' },
    ],
    citation: [1],
    safetyLevel: 'critical',
  },
  {
    id: 'brdy-unstable',
    type: 'result',
    module: 3,
    title: 'Unstable Bradycardia \u2014 Treat Now',
    body: 'Doses are in the drug entries.\n\n1. Fix airway, oxygenation and breathing; put on pacing pads.\n2. [Atropine](#/drug/atropine/bradycardia).\n3. No response: infusion of [Epinephrine](#/drug/epinephrine/symptomatic bradycardia) or [Dopamine](#/drug/dopamine/bradycardia), and transcutaneous pacing.\n4. Arrange transvenous pacing and call cardiology.\n\nPacing step by step: [Emergency Pacing](#/tree/emergency-pacing).\n\n**Digoxin or plant glycoside is the exception to pacing**\n- Give [digoxin antibody fragments](#/tree/digoxin-toxicity) first. Pacing can trigger ventricular fibrillation. Wait until the fragments are in unless the patient is failing; if you must pace, use the lowest output that captures. [8]\n\n**Atropine may not work**\n- It acts at the AV node: Mobitz II or complete block with a wide QRS is usually below it, so do not delay pacing. [1]\n- **Heart transplant:** do not use atropine without evidence of reinnervation. [1]\n\nLook for the cause at the same time: potassium, ischemia, drugs, temperature, oxygen. [1]\n\nNo pulse, or about to arrest: [Bradycardic Arrest](#/tree/bradycardic-arrest).',
    recommendation: 'Atropine, then an epinephrine or dopamine infusion and pacing. Do not wait on atropine when the block is below the AV node. Digoxin toxicity: antibody fragments before pacing.',
    citation: [1, 8],
    safetyLevel: 'critical',
    confidence: 'recommended',
    next: 'brdy-ddx',
  },
  {
    id: 'brdy-potassium',
    type: 'result',
    module: 3,
    title: 'Potassium or BRASH \u2014 Treat the Membrane First',
    body: '- ECG and an urgent potassium, ideally on a blood gas.\n- Wide or bizarre rhythm with kidney disease: give calcium and lower potassium without waiting for the laboratory: [Hyperkalemia](#/tree/potassium/node/k-hyper-step1).\n- On a beta-blocker, diltiazem or verapamil with kidney injury: treat potassium, volume and rate together: [BRASH Syndrome drips](#/tree/brash-syndrome/node/brash-drips). [2]\n- Call early for dialysis if potassium will not come down or the kidneys are not working.',
    recommendation: 'Calcium and potassium-lowering therapy for a wide slow rhythm; treat BRASH syndrome as one problem, not two.',
    images: [
      { src: 'images/bradycardia-hub/hyperkalemia-wide-slow.jpg', alt: '12-lead ECG with a slow wide rhythm and peaked T waves in hyperkalemia', caption: 'Hyperkalemia with BRASH, potassium 8.6 mmol/L. Slow and wide (39/min, QRS 173 ms) with tall, narrow, peaked T waves. The authors read complete heart block with a ventricular escape; P waves are hard to see on this copy. Image: Diribe N, Le J. West J Emerg Med: Clin Pract Cases Emerg Med 2019, CC BY 4.0.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6682249/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
    ],
    citation: [2, 3],
    safetyLevel: 'critical',
    confidence: 'recommended',
    next: 'brdy-ddx',
  },
  {
    id: 'brdy-drug',
    type: 'result',
    module: 3,
    title: 'Drug or Poison \u2014 Antidote First, Pacing Ready',
    body: 'Call the poison center. If symptoms are severe, have pacing ready while the antidote goes in. Digoxin is the exception. [1]\n\n- [Beta-blocker overdose](#/tree/beta-blocker-od): glucagon, high-dose insulin. [1]\n- [Calcium-channel blocker overdose](#/tree/ccb-od): calcium, high-dose insulin. [1]\n- [Digoxin or plant glycoside](#/tree/digoxin-toxicity): digoxin antibody fragments first. Pacing can trigger ventricular fibrillation in digoxin toxicity. Wait until the fragments are in unless the patient is failing; if you must pace, use the lowest output that captures. [1][8]\n- [Organophosphate or cholinergic](#/tree/cholinergic-toxicity): decontaminate, atropine, pralidoxime.\n- [Opioid](#/tree/opioid-toxicity): ventilate and give naloxone.\n- [Clonidine or guanfacine](#/tree/clonidine-toxicity): airway and breathing first, stimulation, fluids; atropine if unstable (response may be brief); naloxone is often tried; monitored bed. [4][5]\n\nDoses are in each consult. Adult doses do not apply to children. For a child with a calcium-channel blocker, use the [pediatric doses](#/tree/ccb-od/node/ccb-pediatric).',
    recommendation: 'Match the antidote to the drug and have pacing ready. In digoxin toxicity, give antibody fragments before pacing.',
    images: [
      { src: 'images/digoxin-toxicity/digoxin-ecg.jpg', alt: '12-lead ECG with scooped ST depression from digoxin', caption: 'Digoxin effect: scooped ST depression in I, II, III, aVF, V5 and V6, with sinus bradycardia about 45/min and a long PR (about 0.3 s, best seen in V1 and V2). Scooped ST segments show digoxin use; they do not by themselves mean toxicity. Image: James Heilman, MD, CC BY-SA 3.0.', sourceUrl: 'https://commons.wikimedia.org/wiki/File:DigToxCrop.jpg', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
    ],
    citation: [1, 4, 5, 8],
    safetyLevel: 'critical',
    confidence: 'recommended',
    next: 'brdy-ddx',
  },
  {
    id: 'brdy-child',
    type: 'result',
    module: 3,
    title: 'Slow Pulse in a Child \u2014 Breathe for Them First',
    body: '- Full pathway: [Pediatric Bradycardia](#/tree/pediatric-bradycardia).\n- In a child, think low oxygen and poor ventilation first. Open the airway and ventilate.\n- Heart rate still below 60 with poor perfusion after oxygen and ventilation: start chest compressions, then epinephrine. Atropine is for a vagal cause or primary AV block. [7]\n- Check perfusion, glucose and temperature.\n- Newborn: [Neonatal Resuscitation](#/tree/neonatal-resus).\n- Poor perfusion or weight-based numbers: [Pediatric Resuscitation Numbers](#/tree/pedi-resus-numbers).\n- Think about swallowed pills, head injury (including inflicted) and congenital heart block: [abuse screen](#/tree/nat-screening).\n- Swallowed a calcium-channel blocker (diltiazem, verapamil, amlodipine): adult doses do not apply. Use the [pediatric doses](#/tree/ccb-od/node/ccb-pediatric).',
    recommendation: 'Oxygenate and ventilate first, then look for the cause; use pediatric weight-based numbers.',
    citation: [7],
    safetyLevel: 'critical',
    confidence: 'recommended',
    next: 'brdy-ddx',
  },
];

export const BRADYCARDIA_HUB_CRITICAL_ACTIONS = [
  { text: 'Unstable bradycardia: atropine, then epinephrine or dopamine infusion and pacing; do not delay pacing when atropine fails. Digoxin toxicity is the exception: antibody fragments before pacing.', nodeId: 'brdy-unstable' },
  { text: 'Wide slow rhythm with kidney disease: treat as hyperkalemia until the potassium is back.', nodeId: 'brdy-potassium' },
  { text: 'Heart transplant without reinnervation: do not use atropine.', nodeId: 'brdy-unstable' },
  { text: 'Child with a slow pulse: oxygenate and ventilate first.', nodeId: 'brdy-child' },
];

export const BRADYCARDIA_HUB_NODE_COUNT = BRADYCARDIA_HUB_NODES.length;

export const BRADYCARDIA_HUB_MODULE_LABELS = ['Sick Check', 'Ask & Workup', 'Next Step'];

export const BRADYCARDIA_HUB_CITATIONS: Citation[] = [
  { num: 1, text: 'Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay: Executive Summary. Circulation. 2019;140:e333-e381. doi:10.1161/CIR.0000000000000627.' },
  { num: 2, text: 'Farkas JD, Long B, Koyfman A, Menson K. BRASH syndrome: bradycardia, renal failure, AV blockade, shock, and hyperkalemia. J Emerg Med. 2020;59(2):216-223. PMID 32565167.' },
  { num: 3, text: 'Majeed H, Khan U, Khan AM, et al. BRASH syndrome: a systematic review of reported cases. Curr Probl Cardiol. 2023;48(6):101663. PMID 36842470.' },
  { num: 4, text: 'Vaid RA, Shakeri S, Conners GP. Pediatric clonidine toxicity: a review. Pediatr Emerg Care. 2025;41(12):969-975. PMID 41292070.' },
  { num: 5, text: 'Duong C, Lovett C, Downes MA, Isbister GK. Reality of clonidine poisoning in children and adolescents. J Paediatr Child Health. 2023;59(6):827-832. PMID 37036115.' },
  { num: 6, text: 'Huang Y, Deng J, Liu J, et al. Autoimmune congenital heart block: a case report and review of the literature related to pathogenesis and pregnancy management. Arthritis Res Ther. 2024;26(1):8. PMID 38167489.' },
  { num: 7, text: 'Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(suppl 2):S479-S537. doi:10.1161/CIR.0000000000001368' },
  { num: 8, text: 'Taboulet P, Baud FJ, Bismuth C, Vicaut E. Acute digitalis intoxication: is pacing still appropriate? J Toxicol Clin Toxicol. 1993;31(2):261-273. PMID: 8492339.' },
  { num: 9, text: 'Da Costa D, Brady WJ, Edhouse J. Bradycardias and atrioventricular conduction block. BMJ. 2002;324(7336):535-538. doi:10.1136/bmj.324.7336.535. https://pmc.ncbi.nlm.nih.gov/articles/PMC1122450/' },
  { num: 10, text: 'Kim GS, Uhm JS, Kim TH, et al. Junctional bradycardia is a potential risk factor of stroke. BMC Neurol. 2016;16:113. doi:10.1186/s12883-016-0645-9. https://pmc.ncbi.nlm.nih.gov/articles/PMC4959053/' },
];
