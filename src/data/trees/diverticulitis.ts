import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

const AMOXCLAV = '[Amoxicillin-clavulanate](#/drug/amoxicillin-clavulanate/diverticulitis)';
const CIPRO = '[Ciprofloxacin](#/drug/ciprofloxacin/diverticulitis)';
const METRO = '[Metronidazole](#/drug/metronidazole/diverticulitis)';

export const DIVERTICULITIS_NODES: DecisionNode[] = [
  // ───────────── Module 1: Sick Check ─────────────
  {
    id: 'divert-start',
    type: 'question',
    module: 1,
    title: 'Diverticulitis: Is the Patient Sick?',
    body: '[Diverticulitis Steps](#/info/diverticulitis-steps)\n\nLeft lower quadrant pain with tenderness, often with fever or change in bowel habit. Older, immunocompromised and steroid-treated patients can perforate with little fever or guarding.\n\nAge over 50 with sudden abdominal, flank or back pain: exclude [Aortic Aneurysm](#/tree/aortic-aneurysm) first. Pain out of proportion: [Mesenteric Ischemia](#/tree/mesenteric-ischemia). Undifferentiated pain: [Abdominal Pain Hub](#/tree/abdominal-pain-hub).',
    citation: [1, 2],
    options: [
      { label: 'Shock, sepsis or diffuse peritonitis', next: 'divert-unstable', urgency: 'critical' },
      { label: 'Stable', next: 'divert-dx' },
    ],
    summary: 'Sepsis or diffuse peritonitis: resuscitate, start antibiotics and call surgery before anything else.',
    safetyLevel: 'critical',
  },
  {
    id: 'divert-unstable',
    type: 'info',
    module: 1,
    title: 'Resuscitate and Call Surgery',
    body: '1. Large-bore IV, fluids, lactate, blood cultures; [Sepsis](#/tree/sepsis).\n2. IV antibiotics now: [Piperacillin-tazobactam](#/drug/piperacillin-tazobactam/sepsis) 3.375 g every 6 hours (4.5 g every 6 hours in septic shock or if Pseudomonas is a concern), or [Ceftriaxone](#/drug/ceftriaxone/community sepsis) 1 to 2 g every 12 to 24 hours plus ' + METRO + ' 500 mg every 8 to 12 hours. [5]\n3. Surgery now. CT once stable enough; do not delay the operating room for imaging in an unstable patient with a rigid abdomen.\n\nBroaden for resistant organisms if healthcare-associated or recently treated. [1,5]',
    citation: [1, 5],
    next: 'divert-perforation',
    summary: 'Fluids, cultures, IV antibiotics and surgery; imaging must not delay the operating room.',
    safetyLevel: 'critical',
  },

  // ───────────── Module 2: Diagnosis ─────────────
  {
    id: 'divert-dx',
    type: 'info',
    module: 2,
    title: 'Confirm With CT',
    body: '**Order**\n• CBC, CRP, BMP, urinalysis, pregnancy test\n• **CT abdomen and pelvis with IV contrast**, the first-choice study [1]\n\nImage if no prior imaging-proven episode, severe presentation, immunocompromise, or failure to improve. [2] ACP: CT when the diagnosis is uncertain. [3] Ultrasound by an experienced operator is an alternative. [1]\n\nDo not diagnose from the exam alone. [1]',
    citation: [1, 2, 3],
    next: 'divert-ct',
    summary: 'IV-contrast CT confirms the diagnosis and separates complicated from uncomplicated disease.',
  },
  {
    id: 'divert-ct',
    type: 'question',
    module: 2,
    title: 'What Does the CT Show?',
    body: 'Complicated means abscess, gas or fluid outside the colon, fistula, obstruction or peritonitis. [1,2]',
    citation: [1, 2],
    options: [
      { label: 'Uncomplicated (wall thickening, fat stranding)', next: 'divert-uncomp' },
      { label: 'Abscess under 4 to 5 cm, or pericolic gas only', next: 'divert-small' },
      { label: 'Abscess 4 to 5 cm or larger', next: 'divert-large', urgency: 'urgent' },
      { label: 'Free air or fluid, or peritonitis', next: 'divert-perforation', urgency: 'critical' },
      { label: 'Fistula or obstruction', next: 'divert-fistula', urgency: 'urgent' },
    ],
    summary: 'Abscess size and free air decide antibiotics, drainage or surgery.',
  },

  // ───────────── Module 3: Uncomplicated ─────────────
  {
    id: 'divert-uncomp',
    type: 'question',
    module: 3,
    title: 'Uncomplicated: Any Reason for Antibiotics?',
    body: '**Treat with antibiotics if any** [2]\n• Immunocompromised, including steroids or chemotherapy\n• Sepsis or systemic inflammation\n• Comorbidity or frailty\n• Vomiting or symptoms not settling\n• CRP over 140 mg/L or WBC over 15 × 10⁹/L\n• Fluid collection or long inflamed segment on CT\n\nPregnancy: obtain obstetric input.',
    citation: [1, 2],
    options: [
      { label: 'None: well, immunocompetent, drinking', next: 'divert-noabx' },
      { label: 'Has a risk feature, well enough for home', next: 'divert-abx' },
      { label: 'Immunocompromised, septic or cannot take oral', next: 'divert-admit', urgency: 'urgent' },
    ],
    summary: 'Antibiotics are selective: give them for immunocompromise, frailty, vomiting, high CRP or WBC.',
  },
  {
    id: 'divert-noabx',
    type: 'result',
    module: 3,
    title: 'Home Without Antibiotics',
    body: 'Shared decision: select immunocompetent patients with mild uncomplicated disease do as well without antibiotics. [1,2,3]\n\n• Clear liquids, advance as symptoms improve. [2]\n• Acetaminophen for pain; avoid routine NSAID use. [2]\n• Recheck within 7 days, sooner if worse. [1]\n\n[Follow-up and colonoscopy](#/node/divert-followup)',
    citation: [1, 2, 3],
    recommendation: 'Discharge without antibiotics, with a recheck within 7 days and return precautions.',
    confidence: 'recommended',
  },
  {
    id: 'divert-abx',
    type: 'result',
    module: 3,
    title: 'Home on Oral Antibiotics',
    body: AMOXCLAV + ', or ' + CIPRO + ' plus ' + METRO + '. [2,6,7]\n\n875 mg amoxicillin-clavulanate is not for GFR under 30. [6] No alcohol with metronidazole. Weigh fluoroquinolone adverse effects in older patients.\n\nRecheck within 7 days, sooner if worse. [1]\n\n[Follow-up and colonoscopy](#/node/divert-followup)',
    citation: [1, 2, 5, 6, 7],
    recommendation: 'Oral antibiotic covering gram-negatives and anaerobes, with a recheck within 7 days.',
    treatment: {
      firstLine: { drug: 'Amoxicillin-clavulanate', dose: '875/125 mg', route: 'PO', frequency: 'Every 12 hours', duration: 'Set by response at recheck', notes: 'Avoid this strength if GFR under 30.' },
      alternative: { drug: 'Ciprofloxacin + metronidazole', dose: '500 mg + 500 mg', route: 'PO', frequency: 'Every 12 hours (cipro); every 8 hours (metronidazole)', duration: 'Set by response at recheck', notes: 'For penicillin allergy.' },
      monitoring: 'Return for fever, worse pain, vomiting, fainting or a rigid abdomen.',
    },
    confidence: 'recommended',
  },
  {
    id: 'divert-admit',
    type: 'result',
    module: 3,
    title: 'Admit: Uncomplicated but High Risk',
    body: 'Immunocompromised patients fail non-operative care more often: IV antibiotics and early colorectal surgery consult. [1,2] Also admit for sepsis or inability to take oral fluids and medicines.\n\nSwitch to oral as soon as tolerated. [1]',
    citation: [1, 2, 5],
    recommendation: 'Admit on IV antibiotics with surgical consult.',
    treatment: {
      firstLine: { drug: 'Ceftriaxone + metronidazole', dose: '1 to 2 g + 500 mg', route: 'IV', frequency: 'Every 12 to 24 hours (ceftriaxone); every 8 to 12 hours (metronidazole)', duration: 'Set by clinical response' },
      alternative: { drug: 'Piperacillin-tazobactam', dose: '3.375 g', route: 'IV', frequency: 'Every 6 hours', duration: 'Set by clinical response' },
      monitoring: 'Serial abdominal exam, WBC, CRP.',
    },
    confidence: 'recommended',
    safetyLevel: 'warning',
  },

  // ───────────── Module 4: Complicated ─────────────
  {
    id: 'divert-small',
    type: 'result',
    module: 4,
    title: 'Small Abscess or Pericolic Gas: Antibiotics First',
    body: 'Admit for IV antibiotics and surgical consult. Abscess under 4 to 5 cm, or pericolic gas alone, usually gets a trial without an operation. [1]\n\nRepeat imaging if not improving.\n\n[Follow-up and colonoscopy](#/node/divert-followup)',
    citation: [1, 5],
    recommendation: 'Admit, IV antibiotics, surgical consult.',
    treatment: {
      firstLine: { drug: 'Ceftriaxone + metronidazole', dose: '1 to 2 g + 500 mg', route: 'IV', frequency: 'Every 12 to 24 hours (ceftriaxone); every 8 to 12 hours (metronidazole)', duration: 'Set by clinical response' },
      alternative: { drug: 'Piperacillin-tazobactam', dose: '3.375 g', route: 'IV', frequency: 'Every 6 hours', duration: 'Set by clinical response' },
      monitoring: 'Serial exam; repeat CT if worse or not improving.',
    },
    confidence: 'recommended',
    safetyLevel: 'warning',
  },
  {
    id: 'divert-large',
    type: 'result',
    module: 4,
    title: 'Large Abscess: Drain',
    body: 'Abscess 4 to 5 cm or larger: percutaneous drainage plus IV antibiotics. If drainage is not possible, antibiotics alone with close watch, or surgery. [1]\n\nAfter drainage controls the source, about 4 days of antibiotics is enough if the patient is improving. [1]',
    citation: [1, 5],
    recommendation: 'Interventional radiology drainage, IV antibiotics, surgical consult.',
    treatment: {
      firstLine: { drug: 'Ceftriaxone + metronidazole', dose: '1 to 2 g + 500 mg', route: 'IV', frequency: 'Every 12 to 24 hours (ceftriaxone); every 8 to 12 hours (metronidazole)', duration: 'About 4 days after adequate source control' },
      alternative: { drug: 'Piperacillin-tazobactam', dose: '3.375 g', route: 'IV', frequency: 'Every 6 hours', duration: 'About 4 days after adequate source control' },
      monitoring: 'Drain output, fever, WBC.',
    },
    confidence: 'recommended',
    safetyLevel: 'warning',
  },
  {
    id: 'divert-perforation',
    type: 'result',
    module: 4,
    title: 'Perforation or Peritonitis: Operating Room',
    body: 'Diffuse peritonitis: emergent surgery. [1] Keep nothing by mouth, resuscitate, give IV antibiotics.\n\nSelected stable patients with a little distant free gas and no peritonitis or pelvic fluid may be managed without surgery, only with close follow-up. That is the surgeon\'s call. [1]',
    citation: [1, 5],
    recommendation: 'Emergent surgical consult with IV antibiotics and resuscitation.',
    treatment: {
      firstLine: { drug: 'Piperacillin-tazobactam', dose: '3.375 g', route: 'IV', frequency: 'Every 6 hours', duration: 'About 4 days after adequate source control' },
      alternative: { drug: 'Ceftriaxone + metronidazole', dose: '1 to 2 g + 500 mg', route: 'IV', frequency: 'Every 12 to 24 hours; every 8 to 12 hours', duration: 'About 4 days after adequate source control' },
      monitoring: 'Hemodynamics, lactate, urine output.',
    },
    confidence: 'definitive',
    safetyLevel: 'critical',
  },
  {
    id: 'divert-fistula',
    type: 'result',
    module: 4,
    title: 'Fistula or Obstruction',
    body: 'Admit with surgical consult. Pneumaturia or fecaluria suggests colovesical fistula. For obstruction see [Bowel Obstruction](#/tree/bowel-obstruction-volvulus); consider cancer. Antibiotics for any complicated disease. [2]',
    citation: [2, 5],
    recommendation: 'Admit, IV antibiotics, surgical consult.',
    confidence: 'recommended',
    safetyLevel: 'warning',
  },

  // ───────────── Module 5: Follow-up ─────────────
  {
    id: 'divert-followup',
    type: 'result',
    module: 5,
    title: 'Follow-up and Colonoscopy',
    body: '**Colonoscopy** after complicated disease, and after a first uncomplicated episode unless a high-quality one was done within a year. Wait 6 to 8 weeks or until symptoms resolve, sooner for alarm features. [2,4] Cancer can look like diverticulitis. [2]\n\n**Return for:** fever, worsening pain, vomiting, fainting, blood in stool, or urinary gas.',
    citation: [2, 4],
    recommendation: 'Primary care recheck and colonoscopy referral after recovery.',
    confidence: 'recommended',
  },
];

export const DIVERTICULITIS_NODE_COUNT = DIVERTICULITIS_NODES.length;

export const DIVERTICULITIS_MODULE_LABELS = ['Sick Check', 'Diagnosis', 'Uncomplicated', 'Complicated', 'Follow-up'];

export const DIVERTICULITIS_CRITICAL_ACTIONS = [
  { text: 'Sepsis or diffuse peritonitis: IV antibiotics and surgery now.', nodeId: 'divert-unstable' },
  { text: 'Over 50 with sudden abdominal or back pain: exclude ruptured aneurysm.', nodeId: 'divert-start' },
  { text: 'Immunocompromised patients get antibiotics, imaging and a surgeon.', nodeId: 'divert-uncomp' },
];

export const DIVERTICULITIS_CITATIONS: Citation[] = [
  { num: 1, text: 'Sartelli M, Weber DG, Kluger Y, et al. 2020 update of the WSES guidelines for the management of acute colonic diverticulitis in the emergency setting. World J Emerg Surg. 2020;15:32. https://pmc.ncbi.nlm.nih.gov/articles/PMC7206757/' },
  { num: 2, text: 'Peery AF, Shaukat A, Strate LL. AGA Clinical Practice Update on Medical Management of Colonic Diverticulitis: Expert Review. Gastroenterology. 2021;160(3):906-911. https://pmc.ncbi.nlm.nih.gov/articles/PMC7878331/' },
  { num: 3, text: 'Qaseem A, Etxeandia-Ikobaltzeta I, Lin JS, et al. Diagnosis and Management of Acute Left-Sided Colonic Diverticulitis: A Clinical Guideline From the American College of Physicians. Ann Intern Med. 2022;175(3):399-415. https://www.acpjournals.org/doi/10.7326/M21-2710' },
  { num: 4, text: 'Qaseem A, et al. Colonoscopy for Diagnostic Evaluation and Interventions to Prevent Recurrence After Acute Left-Sided Colonic Diverticulitis: A Clinical Guideline From the American College of Physicians. Ann Intern Med. 2022;175(3):416-431. https://www.acpjournals.org/doi/10.7326/M21-2711' },
  { num: 5, text: 'Solomkin JS, Mazuski JE, Bradley JS, et al. Diagnosis and Management of Complicated Intra-abdominal Infection in Adults and Children: Guidelines by the Surgical Infection Society and the Infectious Diseases Society of America. Clin Infect Dis. 2010;50(2):133-164. https://academic.oup.com/cid/article/50/2/133/327316' },
  { num: 6, text: 'AUGMENTIN (amoxicillin and clavulanate potassium) Prescribing Information. FDA, 2024. https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/050564s060,050575s051,050597s052,050720s037,050725s036,050726s027lbl.pdf' },
  { num: 7, text: 'CIPRO (ciprofloxacin hydrochloride) Prescribing Information. FDA, 2016. https://www.accessdata.fda.gov/drugsatfda_docs/label/2016/019537s086lbl.pdf' },
];
