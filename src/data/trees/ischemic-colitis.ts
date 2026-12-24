// MedKitt — Ischemic Colitis (colon ischemia)
// 4 modules: Recognize → Confirm → Treat → Disposition
// Small bowel ischemia belongs to mesenteric-ischemia.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const ISCHEMIC_COLITIS_CRITICAL_ACTIONS = [
  { text: 'Pain out of proportion or right-sided disease: image the vessels', nodeId: 'isc-ct' },
  { text: 'Peritonitis, pneumatosis or portal venous gas: emergency surgery consult', nodeId: 'isc-surgery' },
  { text: 'No colonoscopy with peritonitis or gangrene', nodeId: 'isc-colonoscopy' },
];

export const ISCHEMIC_COLITIS_NODES: DecisionNode[] = [
  {
    id: 'isc-start',
    type: 'info',
    module: 1,
    title: 'Ischemic Colitis',
    body: '[Ischemic Colitis Steps Summary](#/info/ischemic-colitis-steps)\n\n**Typical story** [1]\n\n• Sudden crampy, mild belly pain\n• Urge to move the bowels\n• Bright red or maroon blood, or bloody diarrhea, within 24 hours\n\n**First minutes**\n\n• Blood pressure and heart rate, two IVs, fluids for hypovolemia [1]\n• Examine for peritonitis\n• **Pain out of proportion, pain without bleeding, or atrial fibrillation:** think [mesenteric ischemia](#/tree/mesenteric-ischemia) [1]\n\n**Who gets it** [1]\n\n• Heart and vascular disease, diabetes, kidney disease, COPD\n• Aortic surgery or other loss of the inferior mesenteric artery\n• Constipation or irritable bowel syndrome\n• Constipating drugs, immunomodulators, cocaine, amphetamines, pseudoephedrine\n• Long-distance running in younger adults',
    citation: [1],
    next: 'isc-ct',
    summary: 'Cramps, urgency, then blood. Exclude small bowel ischemia first',
    safetyLevel: 'warning',
  },
  {
    id: 'isc-ct',
    type: 'info',
    module: 2,
    title: 'CT First',
    body: '**CT abdomen and pelvis with IV and oral contrast** is the first test. It shows how much colon is involved. [1]\n\n• Wall thickening, edema and thumbprinting suggest the diagnosis [1]\n• Pneumatosis or portomesenteric venous gas suggests full-thickness infarction [1]\n\n**Add multiphase CT angiography when** [1]\n\n• Only the right colon is involved\n• Small bowel (acute mesenteric) ischemia cannot be excluded\n\nCT angiography negative but the story still suggests mesenteric ischemia: consider catheter angiography. [1]\n\n**Right-sided disease is different.** In 239 biopsy-proven cases, right-sided disease bled less (45% vs 87%), needed surgery more (61% vs 34%) and had more blocked arteries (26% vs 2%). [2]',
    citation: [1, 2],
    next: 'isc-tests',
    summary: 'CT with contrast; add CT angiography for right-sided disease',
    safetyLevel: 'warning',
  },
  {
    id: 'isc-tests',
    type: 'info',
    module: 2,
    title: 'Blood and Stool Tests',
    body: '**Blood** [1]\n\n• CBC, electrolytes and kidney function\n• Lactate, LDH, CK, amylase, albumin\n\n**Stool** [1]\n\n• Culture, C. difficile toxin, ova and parasites\n\n**Also**\n\n• Type and screen if bleeding is more than trivial\n• ECG: atrial fibrillation raises concern for an embolus [1]\n\nLow hemoglobin, low albumin and metabolic acidosis go with severe disease. [1]\n\nFewer than 5% need transfusion. Severe bleeding points to gangrene, fulminant pancolitis or isolated right colon disease, or another source: [GI Bleed](#/tree/gi-bleed-hub). [1]',
    citation: [1],
    next: 'isc-colonoscopy',
    summary: 'CBC, chemistries, lactate, LDH and stool studies',
  },
  {
    id: 'isc-colonoscopy',
    type: 'info',
    module: 2,
    title: 'Colonoscopy',
    body: '**Early colonoscopy, within 48 hours,** confirms the diagnosis. Ask GI. [1]\n\n• Minimal insufflation, with biopsies unless there is gangrene [1]\n• Severe disease: CT defines the extent; a limited scope only confirms it [1]\n\n**No colonoscopy** with signs of acute peritonitis or of irreversible damage (gangrene, pneumatosis). [1]',
    citation: [1],
    next: 'isc-severity',
    summary: 'Scope within 48 hours, never with peritonitis or gangrene',
    safetyLevel: 'warning',
  },
  {
    id: 'isc-severity',
    type: 'question',
    module: 2,
    title: 'How Bad?',
    body: '**Count the risk factors** [1]\n\n• Male\n• Systolic blood pressure under 90 mm Hg\n• Heart rate over 100\n• Belly pain without rectal bleeding\n• BUN over 20 mg/dL\n• Hemoglobin under 12 g/dL\n• LDH over 350 U/L\n• Sodium under 136 mEq/L\n• WBC over 15 ×10⁹/L\n• Mucosal ulceration on colonoscopy\n\n| Severity | Criteria |\n|---|---|\n| Mild | Segmental colitis, not isolated to the right colon, no risk factors |\n| Moderate | Up to 3 risk factors |\n| Severe | More than 3 risk factors, or peritoneal signs, pneumatosis or portal venous gas, gangrene, pancolonic or isolated right colon disease |',
    citation: [1],
    options: [
      { label: 'Severe', description: 'More than 3 factors or any severe finding', next: 'isc-surgery', urgency: 'critical' },
      { label: 'Moderate', description: '1 to 3 risk factors', next: 'isc-treat', urgency: 'urgent' },
      { label: 'Mild', description: 'No risk factors, not right-sided', next: 'isc-treat' },
    ],
    summary: 'More than 3 risk factors, or right-sided or pancolonic disease, is severe',
  },
  {
    id: 'isc-surgery',
    type: 'info',
    module: 3,
    title: 'Severe: Call Surgery Now',
    body: '**Emergency surgery consult, ICU, fluids and broad-spectrum antibiotics.** [1]\n\n**Operate now for** [1]\n\n• Peritoneal signs\n• Massive bleeding\n• Fulminant colitis, with or without toxic megacolon\n• Pneumatosis or portal venous gas\n• Clinical deterioration\n\nAlso weigh surgery for low blood pressure and tachycardia with pain but no bleeding, isolated right colon or pancolonic disease, and gangrene. [1]',
    citation: [1],
    next: 'isc-treat',
    summary: 'Surgery and ICU now; most severe cases need an operation',
    safetyLevel: 'critical',
  },
  {
    id: 'isc-treat',
    type: 'info',
    module: 3,
    title: 'Treatment',
    body: '**Most cases resolve with supportive care.** [1]\n\n• Bowel rest and IV fluid [1]\n• Correct low blood pressure and other precipitants [1]\n• Stop constipating or vasoconstricting drugs where safe [1]\n• Atrial fibrillation or a possible cardiac embolus: consult cardiology [1]\n• Steroids are not used unless vasculitis is the cause [1]\n\n**Antibiotics: the evidence conflicts**\n\n• The ACG guideline advises them for moderate or severe disease (very low-quality evidence) [1]\n• A cohort of 186 patients found no difference in death, surgery or readmission with or without them [3]\n• A Japanese cohort of 111,750 admissions found more surgery and death with antibiotics; sicker patients may explain it [4]\n\n**If giving them:** an anti-anaerobic drug plus a fluoroquinolone, an aminoglycoside or a third-generation cephalosporin. [1]\n\n• [Metronidazole](#/drug/metronidazole) with [Ceftriaxone](#/drug/ceftriaxone) or [Ciprofloxacin](#/drug/ciprofloxacin)\n• Continue at least 72 hours, then reassess; if better, consider a 7-day course [1]\n\n**Recheck** for new peritonitis, bleeding or instability. Symptoms past 2 to 3 weeks need surgical review. [1]',
    citation: [1, 3, 4],
    next: 'isc-special',
    summary: 'Bowel rest and fluids; antibiotics for moderate or severe disease',
  },
  {
    id: 'isc-special',
    type: 'info',
    module: 3,
    title: 'Special Situations',
    body: '**After aortic aneurysm repair or other loss of the inferior mesenteric artery:** suspect colon ischemia early and tell the operating surgeon. [1]\n\n**Young patient or recurrence:** consider testing for thrombophilia after the acute episode. [1]\n\n**Endurance runner:** reported cases often involve the right colon. [1]\n\n**Sickle cell crisis, vasculitis:** both can cause it. [1]\n\n**Not sure it is ischemia:** consider infection ([Acute Diarrhea](#/tree/diarrhea)) and [inflammatory bowel disease](#/tree/ibd-flare).',
    citation: [1],
    next: 'isc-dispo',
    summary: 'Aortic repair, young or recurrent disease change the workup',
  },
  {
    id: 'isc-dispo',
    type: 'question',
    module: 4,
    title: 'Where Does This Patient Go?',
    body: 'Use the severity you assigned, and reassess before moving.',
    citation: [1],
    options: [
      { label: 'Severe disease', next: 'isc-icu', urgency: 'critical' },
      { label: 'Mild or moderate disease', next: 'isc-admit', urgency: 'urgent' },
    ],
    summary: 'Severe to ICU with surgery; others admitted for observation',
  },
  {
    id: 'isc-icu',
    type: 'result',
    module: 4,
    title: 'ICU With Surgery',
    body: '• Surgeon at the bedside before the patient moves\n• Fluids, broad-spectrum antibiotics, serial exams and lactate\n• Mortality with necrotic bowel and no operation approaches 100% [1]',
    recommendation: 'ICU admission with emergency surgical consultation.',
    citation: [1],
    confidence: 'recommended',
    safetyLevel: 'critical',
  },
  {
    id: 'isc-admit',
    type: 'result',
    module: 4,
    title: 'Admit and Observe',
    body: '• GI for colonoscopy within 48 hours [1]\n• Moderate disease: surgical consult and antibiotics [1]\n• Serial exams, hemoglobin and chemistries\n• Worsening pain, peritonitis or instability: repeat CT and reclassify',
    recommendation: 'Admit for bowel rest, fluids and colonoscopy. Add surgery and antibiotics for moderate disease.',
    citation: [1],
    confidence: 'recommended',
  },
];

export const ISCHEMIC_COLITIS_NODE_COUNT = ISCHEMIC_COLITIS_NODES.length;

export const ISCHEMIC_COLITIS_MODULE_LABELS = ['Recognize', 'Confirm', 'Treat', 'Disposition'];

export const ISCHEMIC_COLITIS_CITATIONS: Citation[] = [
  { num: 1, text: 'Brandt LJ, Feuerstadt P, Longstreth GF, Boley SJ. ACG clinical guideline: epidemiology, risk factors, patterns of presentation, diagnosis, and management of colon ischemia. Am J Gastroenterol. 2015;110(1):18-44. https://acgcdn.gi.org/wp-content/uploads/2018/04/ACG-Colon-Ischemia-Guideline-Summary.pdf' },
  { num: 2, text: 'Ten Heggeler LB, van Dam LJ, Bijlsma A, et al. Colon ischemia: right-sided colon involvement has a different presentation, etiology and worse outcome. Best Pract Res Clin Gastroenterol. 2017;31(1):111-117. https://pubmed.ncbi.nlm.nih.gov/28395782/' },
  { num: 3, text: 'Lee JG, Park JH, Han DS, Lee HL, Park CH, Eun CS. The uncertain effect of antimicrobial therapy in the treatment of patients with ischemic colitis. J Clin Med. 2020;9(7):2182. https://pubmed.ncbi.nlm.nih.gov/32664298/' },
  { num: 4, text: 'Kano Y, Kimura Y, Matsui H, Fushimi K, Yasunaga H. Patient characteristics, antibiotic use, and in-hospital outcomes in patients with ischaemic colitis: a nationwide retrospective cohort study. Colorectal Dis. 2026;28(2):e70385. https://pubmed.ncbi.nlm.nih.gov/41656491/' },
];
