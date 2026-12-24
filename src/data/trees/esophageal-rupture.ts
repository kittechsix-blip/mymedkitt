// MedKitt — Esophageal Rupture (Boerhaave and other perforation), adult
// 4 modules: Resuscitate → Confirm → Treat → Disposition
// Caustic ingestion, button battery and food bolus keep their own consults.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const ESOPHAGEAL_RUPTURE_CRITICAL_ACTIONS = [
  { text: 'Chest pain after vomiting or a procedure: get CT with contrast swallow', nodeId: 'esr-imaging' },
  { text: 'Nothing by mouth and broad-spectrum antibiotics at once', nodeId: 'esr-resus' },
  { text: 'Drain pleural collections', nodeId: 'esr-drain' },
  { text: 'Call thoracic surgery or transfer early; delay past 24 hours raises mortality', nodeId: 'esr-surgery' },
];

export const ESOPHAGEAL_RUPTURE_NODES: DecisionNode[] = [
  {
    id: 'esr-start',
    type: 'info',
    module: 1,
    title: 'Esophageal Rupture: Think of It Early',
    body: '[Esophageal Rupture Steps Summary](#/info/esophageal-rupture-steps)\n\n**When to think of it** [1]\n\n• Severe chest, back or epigastric pain after retching or vomiting (Boerhaave)\n• Pain, fever or breathing trouble after endoscopy or dilation, the commonest cause\n• Swallowed bone or other object, chest or neck trauma\n• Neck crepitus, pleural effusion, pneumomediastinum or sepsis\n\nThere is no specific presentation, and more than half are diagnosed late. [1]\n\n**Do not wait for every sign.** A plain chest film may show effusion, pneumomediastinum, pneumothorax or subcutaneous air. [1]\n\nSpecific causes: [Caustic Ingestion](#/tree/caustic-ingestion), [Button Battery](#/tree/button-battery), [Food Bolus](#/tree/esophageal-food-bolus), [GI Foreign Body](#/tree/gi-foreign-body).',
    citation: [1],
    next: 'esr-resus',
    summary: 'Pain after vomiting or a procedure is a perforation until CT says otherwise',
    safetyLevel: 'critical',
  },
  {
    id: 'esr-resus',
    type: 'info',
    module: 1,
    title: 'Treat Before the CT Result',
    body: '**Orders**\n\n• Nothing by mouth [1]\n• Two large IVs, lactate, blood gas, blood cultures, CBC, chemistry, liver tests [1]\n• Broad-spectrum antibiotics with anaerobic cover: [Antibiotics](#/node/esr-antibiotics) [1]\n• IV proton pump inhibitor: [Pantoprazole](#/drug/pantoprazole/esophageal perforation) [1]\n• Oxygen and airway watch; treat pain and vomiting\n\n**Shock**\n\n• At least 30 mL/kg IV crystalloid in the first 3 hours, reassessing [2]\n• [Norepinephrine](#/drug/norepinephrine) first; target MAP 65 mmHg [2]\n• [Shock Index](#/calculator/shock-index)\n\nDo not pass a stomach tube blindly; if one is needed, it is placed with endoscopy. [1]',
    citation: [1, 2, 4],
    next: 'esr-imaging',
    summary: 'Nothing by mouth, antibiotics, acid suppression and fluids while you image',
    safetyLevel: 'critical',
  },
  {
    id: 'esr-imaging',
    type: 'question',
    module: 2,
    title: 'What does the CT show?',
    body: '**CT chest (include upper abdomen; neck if symptoms) with water-soluble contrast swallow** [1]\n\n• IV contrast CT plus CT esophagogram is the test of choice; CT sensitivity 92-100%\n• Look for leaking contrast, mediastinal air or fluid, pleural effusion, abdominal air\n• It also looks for aortic dissection and other mimics\n• A fluoroscopic contrast swallow can show the site and whether the leak is contained\n\nStable enough to scan: go. Unstable: resuscitate, portable chest film and surgeon at the same time.',
    citation: [1],
    options: [
      { label: 'Perforation seen', description: 'Leak, mediastinal air or fluid', next: 'esr-antibiotics', urgency: 'critical' },
      { label: 'Equivocal, suspicion remains', description: 'Contrast swallow or careful endoscopy', next: 'esr-doubt', urgency: 'urgent' },
      { label: 'Hole seen during endoscopy', description: 'Recognized during the procedure', next: 'esr-endoscopic', urgency: 'urgent' },
      { label: 'No perforation', next: 'esr-excluded' },
    ],
    summary: 'CT with oral water-soluble contrast is the test; drinking contrast needs a safe airway',
    safetyLevel: 'critical',
  },
  {
    id: 'esr-doubt',
    type: 'question',
    module: 2,
    title: 'Still unsure: what next?',
    body: '• Contrast esophagogram [1]\n• Endoscopy for doubtful CT, by an experienced endoscopist: it can enlarge the hole, so it is not the first test [1]\n• Admit, keep nothing by mouth, continue antibiotics and repeat CT if the patient worsens',
    citation: [1],
    options: [
      { label: 'Perforation found', next: 'esr-antibiotics', urgency: 'critical' },
      { label: 'No perforation', next: 'esr-excluded' },
    ],
    summary: 'Doubtful CT: contrast study or expert endoscopy, not discharge',
  },
  {
    id: 'esr-antibiotics',
    type: 'info',
    module: 3,
    title: 'Antibiotics and Antifungal',
    body: 'Broad-spectrum cover for aerobic and anaerobic bacteria, at once and within 1 hour in septic shock. No trial has defined the best regimen or duration. [1][2]\n\n• [Piperacillin-tazobactam](#/drug/piperacillin-tazobactam/esophageal perforation) 4.5 g IV every 6 hours if critically ill [3]\n• Beta-lactam allergy or resistant organisms: choose with pharmacy\n\n**Antifungal**\n\nThe esophageal guideline does not call for routine antifungal therapy. Decide with surgery and infectious disease; consider it for immunocompromise, critical illness, late presentation or no improvement. [1]\n\n• Critically ill: an echinocandin [5]\n• Not critically ill, no azole exposure: [Fluconazole](#/drug/fluconazole/esophageal perforation) 800 mg, then 400 mg daily [5]',
    citation: [1, 2, 3, 5],
    next: 'esr-drain',
    summary: 'Broad aerobic and anaerobic cover now; antifungal for the high-risk patient',
    safetyLevel: 'critical',
  },
  {
    id: 'esr-drain',
    type: 'info',
    module: 3,
    title: 'Drain the Pleura and Collections',
    body: '• Effusion, empyema or hydropneumothorax: [Chest Tube](#/tree/chest-tube) [1]\n• Tension or compressive pneumothorax: decompress at once\n• Collections near the esophagus: drainage by interventional radiology or thoracoscopy [1]\n\nDrainage is not definitive care. Do not let it delay the surgeon or transfer.',
    citation: [1],
    next: 'esr-surgery',
    summary: 'Drain pleural collections early, without delaying surgery or transfer',
  },
  {
    id: 'esr-surgery',
    type: 'question',
    module: 3,
    title: 'Surgeon or transfer: which care?',
    body: 'Call thoracic or esophageal surgery now. No expert team with surgery, interventional radiology and endoscopy around the clock: transfer. [1]\n\nMortality is under 10% when managed within 24 hours and about 30% after. [1]\n\n**Nonoperative care needs all of these** [1]\n\n| Feature | Required |\n|---|---|\n| Time | Early, under 24 hours |\n| Sepsis | None |\n| Site | Neck or chest |\n| Leak | Contained, minimal, drains back into the esophagus |\n| Pleura | No massive contamination |\n| Esophagus | No prior esophageal disease |\n| Team | Expert close watching available |',
    citation: [1],
    options: [
      { label: 'Does not meet every criterion', description: 'Operate or repair as soon as possible', next: 'esr-operate', urgency: 'critical' },
      { label: 'Meets every criterion', description: 'Specialist team may treat without surgery', next: 'esr-nonop', urgency: 'urgent' },
    ],
    summary: 'Expert center now; anything short of every nonoperative criterion needs intervention',
    safetyLevel: 'critical',
  },
  {
    id: 'esr-operate',
    type: 'result',
    module: 4,
    title: 'Operate or Transfer Now',
    body: '**Surgery** repairs or diverts, debrides and drains, as soon as possible. [1]\n\n**Endoscopic stents, clips or vacuum therapy** are options chosen by the specialist team; be cautious with them as first treatment for Boerhaave with sepsis. [1]\n\n**Send with the patient**: symptom onset time, cause, images, antibiotics and time, fluids, pressors, chest tube output.\n\n**For the flight or ride**: secure the airway if needed, chest tube in place for pleural collections, nothing by mouth.',
    recommendation: 'Emergency surgical or specialist repair and ICU. Transfer at once if the team is not here.',
    citation: [1],
    confidence: 'definitive',
    safetyLevel: 'critical',
  },
  {
    id: 'esr-nonop',
    type: 'result',
    module: 4,
    title: 'Nonoperative Care in an Expert Center',
    body: '• Nothing by mouth [1]\n• Broad-spectrum antibiotics and a proton pump inhibitor [1]\n• Stomach tube placed with endoscopy [1]\n• Early enteral or IV nutrition [1]\n• Drain collections [1]\n• ICU watching; fever, sepsis or worse CT means intervention\n\nA Pittsburgh perforation score of 2 or less has been suggested as another guide. [1]',
    recommendation: 'ICU admission under an esophageal surgery team, with a low threshold to operate.',
    citation: [1],
    confidence: 'consider',
    safetyLevel: 'warning',
  },
  {
    id: 'esr-endoscopic',
    type: 'result',
    module: 4,
    title: 'Perforation Seen at Endoscopy',
    body: 'Close it endoscopically in the same sitting when possible. [1]\n\n• Clips for small holes, under 2 cm\n• Covered stent for larger defects\n\nThen nothing by mouth, antibiotics, CT, and surgery aware. Drain collections. [1]',
    recommendation: 'Endoscopic closure by the endoscopist, then admission with surgical backup.',
    citation: [1],
    confidence: 'recommended',
    safetyLevel: 'warning',
  },
  {
    id: 'esr-excluded',
    type: 'result',
    module: 4,
    title: 'No Perforation',
    body: '**Still to exclude**: [STEMI](#/tree/stemi), [Aortic Dissection](#/tree/aortic-dissection), [Acute Pancreatitis](#/tree/acute-pancreatitis), [Upper GI Bleed](#/tree/upper-gi-bleed).\n\n**Discharge only if** pain is resolving, vital signs are normal, swallowing is comfortable and there is no effusion or air.\n\n**Return now** for chest or neck pain, trouble breathing or swallowing, fever, vomiting blood or neck swelling. See again within 24 hours if pain persists.',
    recommendation: 'Look for the other cause. Admit and repeat imaging if pain or abnormal vital signs persist.',
    citation: [1],
    confidence: 'consider',
  },
];

export const ESOPHAGEAL_RUPTURE_NODE_COUNT = ESOPHAGEAL_RUPTURE_NODES.length;

export const ESOPHAGEAL_RUPTURE_MODULE_LABELS = ['Resuscitate', 'Confirm', 'Treat', 'Disposition'];

export const ESOPHAGEAL_RUPTURE_CITATIONS: Citation[] = [
  { num: 1, text: 'Chirica M, Kelly MD, Siboni S, et al. Esophageal emergencies: WSES guidelines. World J Emerg Surg. 2019;14:26. https://pmc.ncbi.nlm.nih.gov/articles/PMC6544956/' },
  { num: 2, text: 'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Intensive Care Med. 2021;47:1181-1247. https://pmc.ncbi.nlm.nih.gov/articles/PMC8486643/' },
  { num: 3, text: 'Sartelli M, Chichom-Mefire A, Labricciosa FM, et al. The management of intra-abdominal infections from a global perspective: 2017 WSES guidelines. World J Emerg Surg. 2017;12:29. https://pmc.ncbi.nlm.nih.gov/articles/PMC5504840/' },
  { num: 4, text: 'Pantoprazole sodium for injection, prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=014f9762-6948-46b7-8659-5c89f35ad8bf' },
  { num: 5, text: 'Pappas PG, Kauffman CA, Andes DR, et al. Clinical practice guideline for the management of candidiasis: 2016 update by IDSA. Clin Infect Dis. 2016;62:e1-e50. https://www.idsociety.org/practice-guideline/candidiasis/' },
];
