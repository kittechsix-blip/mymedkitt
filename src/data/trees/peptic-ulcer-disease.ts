// MedKitt: Peptic Ulcer, Gastritis & Reflux
// 3 modules: Exclude Danger → Cause → Treat and Discharge
// H. pylori testing and regimens live in h-pylori; bleeding lives in upper-gi-bleed.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const PEPTIC_ULCER_DISEASE_CRITICAL_ACTIONS = [
  { text: 'ECG before calling epigastric pain reflux', nodeId: 'pud-start' },
  { text: 'Sudden severe pain or a rigid abdomen: CT and a surgeon', nodeId: 'pud-perf' },
  { text: 'Black stool or vomiting blood: run the upper GI bleed consult', nodeId: 'pud-gib' },
  { text: 'Age 60 or older with new dyspepsia: endoscopy', nodeId: 'pud-alarm' },
];

export const PEPTIC_ULCER_DISEASE_NODES: DecisionNode[] = [
  {
    id: 'pud-start',
    type: 'info',
    module: 1,
    title: 'Peptic Ulcer, Gastritis & Reflux',
    body: '[Peptic Ulcer, Gastritis & Reflux Steps Summary](#/info/peptic-ulcer-disease-steps)\n\n**Rule out the dangerous causes first.** Relief from an antacid does not exclude any of them.\n\n| Think of | Look with |\n|---|---|\n| [ACS](#/tree/nstemi) | ECG and troponin |\n| [Aortic dissection](#/tree/aortic-dissection) or [aneurysm](#/tree/aortic-aneurysm) | Pulses, ultrasound, CT |\n| [Perforated viscus](#/tree/perforated-viscus) | Abdomen exam, CT |\n| [Pancreatitis](#/tree/acute-pancreatitis) | Lipase |\n| [Gallbladder disease](#/tree/gallbladder) | Right upper quadrant ultrasound |\n\nChest pain without heartburn needs a heart workup before anyone calls it reflux. [2]',
    citation: [2],
    next: 'pud-danger',
    summary: 'Heart, aorta, perforation, pancreas and gallbladder before acid',
    safetyLevel: 'warning',
  },
  {
    id: 'pud-danger',
    type: 'question',
    module: 1,
    title: 'Bleeding or perforation?',
    body: 'Check vital signs, stool color, vomitus and the abdominal exam.',
    citation: [3],
    options: [
      { label: 'Sudden severe pain, rigid abdomen or free air', next: 'pud-perf', urgency: 'critical' },
      { label: 'Vomiting blood, coffee grounds or black stool', next: 'pud-gib', urgency: 'critical' },
      { label: 'Neither', next: 'pud-alarm' },
    ],
    summary: 'Perforation and bleeding are emergencies, not dyspepsia',
  },
  {
    id: 'pud-perf',
    type: 'result',
    module: 1,
    title: 'Suspected Perforated Ulcer',
    body: '**Now** [3]\n\n• Resuscitate; aim for MAP 65 or higher\n• CT of the abdomen; upright chest and abdominal films if CT is not promptly available\n• No free air but high suspicion: add water-soluble oral contrast\n• Broad-spectrum antibiotics covering gram-negatives, gram-positives and anaerobes\n• Surgeon at once: surgery as soon as possible, above all if delayed or older than 70\n\nContinue in [Perforated Viscus](#/tree/perforated-viscus).',
    recommendation: 'Emergent surgical consult with resuscitation and broad-spectrum antibiotics.',
    citation: [3],
    confidence: 'definitive',
    safetyLevel: 'critical',
  },
  {
    id: 'pud-gib',
    type: 'result',
    module: 1,
    title: 'Upper GI Bleeding',
    body: '**Run the bleeding consult**\n\n• [Upper GI Bleed](#/tree/upper-gi-bleed): resuscitation, PPI, transfusion, endoscopy timing\n• Risk score: [Glasgow-Blatchford](#/calculator/gbs)\n• Every bleeding ulcer needs H. pylori testing [3]',
    recommendation: 'Manage as upper GI bleeding.',
    citation: [3],
    confidence: 'definitive',
    safetyLevel: 'critical',
  },
  {
    id: 'pud-alarm',
    type: 'question',
    module: 1,
    title: 'Alarm signs or age 60 and older?',
    body: '**Endoscopy first** [1][2]\n\n• Age 60 or older with new dyspepsia\n• Trouble swallowing\n• Weight loss\n• Any GI bleeding\n\n**Also weigh, case by case, under 60** [1]\n\n• Anemia, persistent vomiting, or a mass\n• Family history of upper GI cancer, or childhood in a high-risk region for gastric cancer\n\nLow hemoglobin: [Anemia Workup](#/tree/anemia-workup)\n\nCannot swallow saliva: [food bolus](#/tree/esophageal-food-bolus).',
    citation: [1, 2],
    options: [
      { label: 'Yes', next: 'pud-scope', urgency: 'urgent' },
      { label: 'No, stable', next: 'pud-cause' },
    ],
    summary: 'Age 60 or an alarm sign means endoscopy, not just a prescription',
  },
  {
    id: 'pud-scope',
    type: 'result',
    module: 1,
    title: 'Arrange Endoscopy',
    body: '**Before the patient leaves**\n\n• CBC for anemia\n• Imaging if there is a mass, weight loss or persistent vomiting\n• Gastroenterology referral with a date; admit if unable to eat or drink, bleeding or unstable\n• Acid suppression can start while waiting: [omeprazole](#/drug/omeprazole/peptic)\n\nA PPI can hide an H. pylori infection on testing. See [testing rules](#/tree/h-pylori/node/hp-testing-basics).',
    recommendation: 'Refer for upper endoscopy; do not discharge on acid suppression alone.',
    citation: [1, 2],
    confidence: 'recommended',
    safetyLevel: 'warning',
  },
  {
    id: 'pud-cause',
    type: 'question',
    module: 2,
    title: 'What fits best?',
    body: 'Ask about NSAIDs, aspirin, steroids, anticoagulants, alcohol and smoking.',
    citation: [1, 2, 4],
    options: [
      { label: 'Taking an NSAID or aspirin', next: 'pud-nsaid', urgency: 'urgent' },
      { label: 'Heartburn and regurgitation', next: 'pud-gerd' },
      { label: 'Epigastric pain or burning, no NSAID', next: 'pud-hp' },
    ],
    summary: 'NSAIDs, reflux and H. pylori are the causes to sort',
  },
  {
    id: 'pud-nsaid',
    type: 'info',
    module: 2,
    title: 'NSAID and Aspirin Injury',
    body: '**Stop the NSAID** if you can. Serious ulcer, bleeding and perforation can occur without warning symptoms. [4]\n\n**Higher bleeding risk** [4]\n\n• Prior ulcer or GI bleed (more than 10-fold)\n• Oral steroid or anticoagulant\n• Older age or poor health\n• Longer NSAID use, smoking, alcohol\n\nDo not stop aspirin or an anticoagulant prescribed for the heart, a stent or a clot without talking to the prescriber.\n\nIf the NSAID must continue, or aspirin is needed, add a PPI. [3]\n\nTest for H. pylori: [who to test](#/tree/h-pylori/node/hp-test-candidates).',
    citation: [3, 4],
    next: 'pud-acid',
    summary: 'Stop the NSAID; if it must continue, cover with a PPI',
    safetyLevel: 'warning',
  },
  {
    id: 'pud-gerd',
    type: 'info',
    module: 2,
    title: 'Reflux Disease',
    body: '**Typical symptoms, no alarm signs** [2]\n\n• PPI once a day, 30 to 60 minutes before a meal, for 8 weeks\n• Then try stopping it if symptoms have resolved\n• Not better: endoscopy\n\nCough, hoarseness or throat symptoms alone are not enough to call it reflux: refer for testing.\n\n**Drugs:** [omeprazole](#/drug/omeprazole/gerd), [famotidine](#/drug/famotidine/gerd) for milder symptoms.',
    citation: [2],
    next: 'pud-acid',
    summary: 'Give an 8 week PPI trial, then try to stop',
  },
  {
    id: 'pud-hp',
    type: 'info',
    module: 2,
    title: 'Dyspepsia Under 60: Test and Treat',
    body: '**Under 60 without alarm signs** [1]\n\n1. Noninvasive H. pylori test (breath or stool), and treat if positive\n2. Negative, or still symptomatic after eradication: PPI trial\n3. Still symptomatic: primary care or gastroenterology\n\n**Which test and which regimen:** [H. pylori](#/tree/h-pylori). A PPI can cause a false negative test: see [testing rules](#/tree/h-pylori/node/hp-testing-basics).',
    citation: [1],
    next: 'pud-acid',
    summary: 'Test for H. pylori, treat if positive, then try a PPI',
  },
  {
    id: 'pud-acid',
    type: 'info',
    module: 3,
    title: 'Acid Suppression',
    body: '**Adult oral doses, label** [5][6]\n\n| Use | Omeprazole | Famotidine |\n|---|---|---|\n| Duodenal ulcer | 20 mg daily for 4 weeks | 40 mg daily or 20 mg twice daily, up to 8 weeks |\n| Gastric ulcer | 40 mg daily for 4 to 8 weeks | 40 mg daily, up to 8 weeks |\n| Reflux without erosions | 20 mg daily up to 4 weeks | 20 mg twice daily, up to 6 weeks |\n\nThe reflux guideline gives an 8 week PPI trial, longer than the omeprazole label. [2]\n\n**Famotidine needs a lower dose** when creatinine clearance is 60 mL/min or less. [6]\n\n**Drugs:** [omeprazole](#/drug/omeprazole/peptic), [famotidine](#/drug/famotidine/peptic), [pantoprazole](#/drug/pantoprazole/gerd).',
    citation: [2, 5, 6],
    next: 'pud-home',
    summary: 'PPI first; dose famotidine down for kidney disease',
  },
  {
    id: 'pud-home',
    type: 'result',
    module: 3,
    title: 'Discharge Plan',
    body: '**Before discharge**\n\n• Dangerous causes considered and documented\n• Tolerating fluids, stable vital signs\n• NSAIDs stopped or covered\n• H. pylori test ordered or planned\n• Primary care follow-up to recheck symptoms\n\n**Return now** for black stool, vomiting blood or coffee grounds, sudden severe or spreading belly pain, chest pain or shortness of breath, fainting, or trouble swallowing.',
    recommendation: 'Discharge on acid suppression with H. pylori testing, follow-up and clear return precautions.',
    treatment: {
      firstLine: {
        drug: 'Omeprazole',
        dose: '20 mg',
        route: 'PO',
        frequency: 'Once daily before a meal',
        duration: '4 to 8 weeks by cause',
        notes: 'Gastric ulcer: 40 mg daily.',
      },
      alternative: {
        drug: 'Famotidine',
        dose: '20 mg',
        route: 'PO',
        frequency: 'Twice daily',
        duration: 'Up to 6 weeks',
        notes: 'Lower dose for creatinine clearance 60 mL/min or less.',
      },
      monitoring: 'Recheck symptoms at follow-up; confirm H. pylori cure if treated.',
    },
    citation: [1, 2, 5, 6],
    confidence: 'recommended',
  },
];

export const PEPTIC_ULCER_DISEASE_NODE_COUNT = PEPTIC_ULCER_DISEASE_NODES.length;

export const PEPTIC_ULCER_DISEASE_MODULE_LABELS = ['Danger', 'Cause', 'Treatment'];

export const PEPTIC_ULCER_DISEASE_CITATIONS: Citation[] = [
  { num: 1, text: 'Moayyedi P, Lacy BE, Andrews CN, et al. ACG and CAG clinical guideline: management of dyspepsia. Am J Gastroenterol. 2017;112(7):988-1013. https://pubmed.ncbi.nlm.nih.gov/28631728/' },
  { num: 2, text: 'Katz PO, Dunbar KB, Schnoll-Sussman FH, et al. ACG clinical guideline for the diagnosis and management of gastroesophageal reflux disease. Am J Gastroenterol. 2022;117(1):27-56. https://pmc.ncbi.nlm.nih.gov/articles/PMC8754510/' },
  { num: 3, text: 'Tarasconi A, Coccolini F, Biffl WL, et al. Perforated and bleeding peptic ulcer: WSES guidelines. World J Emerg Surg. 2020;15:3. https://pmc.ncbi.nlm.nih.gov/articles/PMC6947898/' },
  { num: 4, text: 'Ibuprofen tablets US prescribing information, gastrointestinal risk of NSAIDs. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1c28af16-7246-4e4c-a1be-939655c37242' },
  { num: 5, text: 'Omeprazole delayed-release capsules US prescribing information. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4b1a6f05-ae3e-4f29-bc2d-8e9f51e5fe3e' },
  { num: 6, text: 'Famotidine tablets US prescribing information. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cdd5dfb7-4efb-4235-8023-5ce145c09038' },
];
