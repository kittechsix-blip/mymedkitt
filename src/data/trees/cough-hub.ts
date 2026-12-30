// myMedKitt: Cough Hub (six-step chief-complaint hub).
// Sick check, sorting questions, grouped (never ranked) differential with a consult link on every line,
// workup, negative workup, and short first-action screens. The consults hold doses and detail.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const COUGH_HUB_CRITICAL_ACTIONS = [
  { text: 'Mask the patient at the door; airborne isolation if TB or measles is possible.', nodeId: 'cough-isolate' },
  { text: 'Stridor, choking, drooling or exhaustion: airway before diagnosis.', nodeId: 'cough-airway' },
  { text: 'Infant with cough: watch for apnea; it may be the only sign of pertussis.', nodeId: 'cough-child' },
  { text: 'A normal chest film does not exclude embolism, TB in HIV, cancer or an inhaled foreign body.', nodeId: 'cough-workup' },
];

export const COUGH_HUB_NODES: DecisionNode[] = [
  {
    id: 'cough-start',
    type: 'info',
    module: 1,
    title: 'Cough — Sick or Not Sick',
    body: '[Skip to the diagnosis list](#/node/cough-triage)\n\n**First minutes:**\n- Count the respiratory rate and check SpO₂. Look at work of breathing and mental status.\n- Mask the patient at the door. Airborne isolation if TB or measles is possible. [15]\n- **Stridor, choking, drooling or exhaustion:** [airway first](#/node/cough-airway).\n- **Infant with cough:** watch for apnea. It may be the only sign of pertussis [6], and apnea with bronchiolitis is a risk in term infants under 1 month and preterm infants under 48 weeks postconception. [7] [Child with cough](#/node/cough-child)\n\n**⚠️ DO NOT MISS**\n1. **Upper airway obstruction or foreign body** — Clue: stridor, choking, drooling, sudden onset · Rule out: look, keep calm and upright, airway team; a normal chest film does not exclude a foreign body [13] · [Consult](#/tree/peds-foreign-body)\n2. **Pulmonary embolism** — Clue: dyspnea, pleuritic pain, tachycardia, leg swelling · Rule out: high pretest probability goes straight to CT angiography; low or intermediate, D-dimer first [21]; a normal chest film does not exclude it [11]. Pregnant or recently delivered: do not use Wells or the usual D-dimer cutoff [22] · [Consult](#/tree/pe-treatment)\n3. **Pneumonia with sepsis** — Clue: fever, fast breathing, low oxygen, confusion or hypotension · Rule out: vital signs, lung exam, chest film, lactate and cultures · [Consult](#/tree/pneumonia)\n4. **Tuberculosis** — Clue: weeks of cough, night sweats, weight loss, exposure · Rule out: mask and isolate, chest film, sputum testing; a normal film does not exclude it in HIV [12] · [Consult](#/tree/tuberculosis)\n5. **Heart failure** — Clue: orthopnea, edema, crackles · Rule out: BNP, chest film, ultrasound · [Consult](#/tree/chf-exacerbation)\n6. **Pertussis in an infant** — Clue: apnea, which may be the only sign, with little or no cough [6] · Rule out: PCR or culture; admit and monitor while testing · [Consult](#/tree/pertussis)\n7. **Pneumothorax** — Clue: sudden pleuritic pain, one-sided breath sounds · Rule out: lung ultrasound or chest film · [Consult](#/tree/pneumothorax)\n8. **Lung cancer** — Clue: smoker, weight loss, blood, new or changed cough · Rule out: CT chest; a normal chest film does not exclude it [14] · [Consult](#/tree/lung-mass)\n\nPregnant or recently delivered with possible embolism: [PE in pregnancy](#/tree/pe-pregnancy). [22]',
    citation: [1, 6, 7, 11, 12, 13, 14, 15, 21, 22],
    calculatorLinks: [{ kind: 'tree', id: 'cough-hub', node: 'cough-triage', label: 'Skip to the diagnosis list' }],
    safetyLevel: 'critical',
    next: 'cough-ask',
  },
  {
    id: 'cough-ask',
    type: 'info',
    module: 2,
    title: 'Cough — Four Questions',
    body: '1. **Noisy breathing, choking, wheeze or breathlessness?**\n- Yes → **Airway, wheeze or breathless**\n\n2. **Fever, sputum, sick contacts, travel or low immunity?** Mask and isolate if TB, measles or pertussis is possible.\n- Yes → **Infection**\n\n3. **Chest pain, blood in the sputum, leg swelling or weight loss?**\n- Yes → **Chest pain, blood or weight loss**\n\n4. **How long has it lasted?**\n- More than three weeks, or a new drug → **Cough that lasts**',
    citation: [2],
    next: 'cough-ddx',
  },
  {
    id: 'cough-ddx',
    type: 'info',
    module: 2,
    title: 'Cough — Differential',
    body: 'Grouped by what you find. Alphabetical within each group, not ranked. More than one can be true.\n\n## Airway, wheeze or breathless\n- **Anaphylaxis** — Clue: sudden cough or wheeze after an exposure, hives, hypotension · Rule out: clinical diagnosis; give epinephrine on suspicion · [Consult](#/tree/anaphylaxis)\n- **Asthma** — Clue: wheeze, known asthma, night symptoms · Rule out: exam and peak flow · [Consult](#/tree/asthma-exacerbation)\n- **Asthma in a child** — Clue: wheeze, prior attacks, atopy · Rule out: exam and response to bronchodilator · [Consult](#/tree/peds-asthma-exacerbation)\n- **Bacterial tracheitis** — Clue: toxic child with croup that does not respond · Rule out: airway visualization · No consult yet — first steps: call anesthesia and ENT, IV antibiotics that cover staph, intensive care\n- **Bronchiolitis** — Clue: infant with coryza, wheeze and crackles · Rule out: clinical diagnosis; watch for apnea [7] · [Consult](#/tree/bronchiolitis)\n- **COPD flare** — Clue: smoker with more dyspnea, sputum volume or purulence · Rule out: exam, blood gas, chest film · [Consult](#/tree/copd-exacerbation)\n- **Croup** — Clue: barking cough, stridor, young child · Rule out: clinical diagnosis · [Consult](#/tree/croup)\n- **Epiglottitis** — Clue: severe sore throat, drooling, muffled voice · Rule out: do not force a throat exam; airway team, visualization · [Consult](#/tree/epiglottitis)\n- **Heart failure** — Clue: orthopnea, edema, crackles; in late pregnancy or months after birth, think peripartum cardiomyopathy · Rule out: BNP, chest film, ultrasound · [Consult](#/tree/chf-exacerbation)\n- **Inhaled foreign body in a child** — Clue: choking episode, one-sided wheeze · Rule out: a normal film does not exclude it; bronchoscopy · [Consult](#/tree/peds-foreign-body)\n- **Inhaled foreign body in an adult** — Clue: dementia, intoxication, dental work, facial trauma; often no choking [13] · Rule out: a chest film often does not show the object [13]; CT, bronchoscopy · No consult yet — first steps: ask about choking, chest film, CT, call pulmonology for bronchoscopy\n- **Peripartum cardiomyopathy** — Clue: late pregnancy or months after birth with dyspnea, orthopnea or edema · Rule out: echo; obstetrics and cardiology; no ACE inhibitor or ARB while pregnant [23] · [Consult](#/tree/peripartum-cardiomyopathy)\n- **Smoke inhalation** — Clue: fire exposure, soot, hoarseness, stridor [19] · Rule out: airway exam; co-oximetry for carbon monoxide · [Consult](#/tree/burns/node/burn-inhalation-screen)\n- **Vaping lung injury** — Clue: recent vaping, dyspnea, fever [16] · Rule out: exclude infection; chest film or CT · No consult yet — first steps: oxygen, chest film or CT, exclude infection, stop the exposure, admit if hypoxemic [16]\n\n## Infection\n- **Acute bronchitis** — Clue: cough under 3 weeks [2], clear lungs, normal vital signs · Rule out: normal vital signs and lung exam make pneumonia very unlikely [1] · [Consult](#/tree/acute-bronchitis)\n- **Acute chest syndrome in sickle cell disease** — Clue: fever, chest pain, hypoxia in sickle cell disease · Rule out: chest film · [Consult](#/tree/sickle-cell/node/scd-acs-start)\n- **Aspiration pneumonia** — Clue: swallowing trouble, reduced consciousness, vomiting · Rule out: chest film · [Consult](#/tree/pneumonia/node/pna-aspiration)\n- **Empyema** — Clue: pneumonia not improving, pleuritic pain · Rule out: ultrasound and pleural fluid sampling · [Consult](#/tree/pneumonia/node/pna-empyema)\n- **Fungal lung infection from the soil** — Clue: travel or dust exposure, weeks of illness · Rule out: antigen or serology · No consult yet — first steps: ask about travel and dust, chest film, antigen or serology, tell the laboratory, infectious disease\n- **Influenza or COVID-19** — Clue: fever, myalgia, community spread · Rule out: viral testing, oxygen saturation · [Consult](#/tree/influenza-covid)\n- **Lung abscess** — Clue: foul sputum, poor teeth, aspiration risk · Rule out: chest film or CT showing a cavity · [Consult](#/tree/pneumonia/node/pna-abscess)\n- **Measles** — Clue: coryza, conjunctivitis, then rash · Rule out: airborne isolation, public health testing · [Consult](#/tree/measles)\n- **MERS or avian influenza** — Clue: travel or bird and animal contact · Rule out: isolate, call public health · [Consult](#/tree/traveler-infections/node/ti-mers-avian)\n- **Pertussis** — Clue: coughing fits, whoop, vomiting after cough; apnea in infants [6] · Rule out: PCR or culture · [Consult](#/tree/pertussis)\n- **Pneumocystis pneumonia** — Clue: HIV or immunosuppression, dry cough, exertional hypoxia · Rule out: saturation with walking, imaging, sputum testing · [Consult](#/tree/hiv/node/hiv-pulm-oi)\n- **Pneumonia** — Clue: fever, fast breathing, focal lung findings; older adults may only be confused · Rule out: chest film · [Consult](#/tree/pneumonia)\n- **Tuberculosis** — Clue: chronic cough, night sweats, weight loss, exposure · Rule out: airborne isolation, chest film, sputum testing · [Consult](#/tree/tuberculosis)\n\n## Chest pain, blood or weight loss\n- **Coughing up blood, cause not clear** — Clue: blood in the sputum · Rule out: chest film, CBC, then CT for risk features · [Consult](#/tree/hemoptysis-hub)\n- **Lung cancer** — Clue: smoker, weight loss, hoarseness, blood · Rule out: CT chest; a normal chest film does not exclude it [14] · [Consult](#/tree/lung-mass)\n- **Mediastinal mass** — Clue: orthopnea, face or arm swelling [18] · Rule out: chest film before lying flat or sedating · [Consult](#/tree/new-leukemia-lymphoma/node/leuk-mediastinal)\n- **Pericarditis** — Clue: sharp positional pain, rub · Rule out: ECG, ultrasound for effusion · [Consult](#/tree/pericarditis)\n- **Pleural effusion** — Clue: dull base, reduced breath sounds · Rule out: ultrasound, then fluid sampling · No consult yet — first steps: ultrasound, tap when new and unexplained, drain if infected or breathless\n- **Pleural effusion with pneumonia** — Clue: fever, dull base, pneumonia not settling · Rule out: ultrasound, then fluid sampling · [Consult](#/tree/pneumonia/node/pna-effusion-assess)\n- **Pneumothorax** — Clue: sudden pleuritic pain, one-sided breath sounds · Rule out: lung ultrasound or chest film · [Consult](#/tree/pneumothorax)\n- **Pulmonary embolism** — Clue: dyspnea, pleuritic pain, tachycardia, leg swelling · Rule out: high pretest probability goes straight to CT angiography; low or intermediate, D-dimer first [21]. Pregnant or recently delivered: do not use Wells or the usual D-dimer cutoff [22] · [Consult](#/tree/pe-treatment)\n- **Pulmonary embolism in pregnancy or after delivery** — Clue: pregnant or recently delivered with dyspnea, chest pain or leg swelling · Rule out: do not use Wells or the usual D-dimer cutoff [22] · [Consult](#/tree/pe-pregnancy)\n- **Vasculitis with lung bleeding** — Clue: hypoxemia, infiltrates, blood or protein in the urine · Rule out: urinalysis, ANCA, anti-GBM · [Consult](#/tree/systemic-vasculitis/node/vasc-lung)\n\n## Cough that lasts\n- **ACE inhibitor cough** — Clue: dry cough on an ACE inhibitor, starting hours to months after the first dose [10] · Rule out: stop the drug; usually resolves in 1 to 4 weeks, sometimes up to 3 months [10] · [Consult](#/tree/acute-bronchitis/node/bron-ace)\n- **Bronchiectasis or cystic fibrosis** — Clue: daily sputum for months, repeated infections · Rule out: CT chest · No consult yet — first steps: sputum culture, chest film then CT, treat the flare to culture, pulmonary clinic\n- **Cancer drug lung injury** — Clue: new cough or dyspnea on immunotherapy or chemotherapy · Rule out: CT chest, exclude infection · [Consult](#/tree/oncological-emergencies/node/onc-ici-pneumonitis)\n- **Chronic cough in a child** — Clue: cough for more than 4 weeks, age 14 or under [20] · Rule out: a full pediatric chronic cough workup [20] · No consult yet — first steps: ask about choking, wet cough and weight loss, chest film, refer for follow-up\n- **Interstitial lung disease** — Clue: dry crackles, clubbing, desaturation with walking · Rule out: high-resolution CT · No consult yet — first steps: saturation with walking, high-resolution CT, stop suspect drugs, pulmonary referral\n- **Post-infectious or upper airway cough** — Clue: 3 to 8 weeks after a cold, postnasal drip [2] · Rule out: a diagnosis after red flags are excluded · [Consult](#/tree/acute-bronchitis/node/bron-persistent)\n- **Reflux** — Clue: heartburn, worse lying flat or after meals · Rule out: history; a diagnosis after red flags are excluded · [Consult](#/tree/peptic-ulcer-disease/node/pud-gerd)',
    citation: [1, 2, 6, 7, 10, 13, 14, 16, 18, 19, 20, 21, 22, 23],
    next: 'cough-workup',
  },
  {
    id: 'cough-workup',
    type: 'info',
    module: 2,
    title: 'Cough — Workup',
    body: '**For everyone**\n- SpO₂, a counted respiratory rate, temperature, heart rate and a lung exam.\n- Drug list (ACE inhibitor, immunotherapy), smoking and vaping, vaccines, travel and contacts.\n- Mask the patient.\n\n**By group**\n\n| Picture | Add |\n|---|---|\n| Abnormal vital signs or lung exam | Chest film [1] |\n| Low immunity, frail, or cough that is not settling | Chest film at a lower threshold |\n| Result would change treatment | Influenza and COVID-19 test |\n| Coughing fits, whoop, or infant contact | Pertussis PCR or culture |\n| Possible TB | Airborne isolation, sputum testing [15] |\n| Heart or clot possible | ECG, BNP, PE pretest probability: high, CT angiography without D-dimer; low or intermediate, D-dimer first (none if low and PERC negative) [21]. Pregnant or recently delivered: do not use Wells or the usual D-dimer cutoff, [PE in pregnancy](#/tree/pe-pregnancy) [22] |\n| Choking or possible inhaled object | Chest film; a normal film does not exclude it [13]; call for bronchoscopy |\n\n**What results mean**\n- Normal vital signs and a normal lung exam make pneumonia very unlikely in an adult with an acute respiratory infection (negative likelihood ratio 0.10). [1]\n- Green or yellow sputum does not mean bacteria (specificity 46% in adults without chronic lung disease). [3]\n- A normal chest film does not exclude embolism [11], TB in HIV [12], cancer [14] or an inhaled foreign body [13].\n- [CURB-65](#/calculator/curb-65) grades severity after pneumonia is confirmed; it does not diagnose it. [8][9]\n- Nothing dangerous found and the patient is well: [negative workup](#/node/cough-negative).',
    citation: [1, 3, 8, 9, 11, 12, 13, 14, 15, 21, 22],
    next: 'cough-triage',
  },
  {
    id: 'cough-negative',
    type: 'result',
    module: 2,
    title: 'Negative Workup — Observe or Discharge',
    body: '**Observe or admit**\n- Any low oxygen reading, fast breathing, fever with a toxic appearance, or abnormal vital signs that do not correct.\n- Young infant, any apnea, low immunity, or a frail patient without support.\n\n**Discharge only when**\n- Vital signs, oxygen saturation and lung exam are normal or explained.\n- None of the DO NOT MISS diagnoses fits.\n- Isolation advice is given if TB, measles or pertussis testing is pending, and someone will follow the result.\n\n**Return precautions**\nReturn now for trouble breathing, blue lips, pauses in breathing, chest pain, coughing up blood, fainting, confusion, poor feeding in a baby, or new fever.\n\n**Follow-up**\nBefore discharge, tell the patient to see primary care if the cough reaches 3 weeks, when it is no longer acute [2]. Past 8 weeks it is chronic and needs a full workup. [2][17]',
    citation: [1, 2, 17],
    recommendation: 'Discharge only the well patient with normal or explained vital signs, no dangerous diagnosis left open and a clear plan to return.',
    confidence: 'recommended',
    safetyLevel: 'warning',
  },
  {
    id: 'cough-triage',
    type: 'question',
    module: 3,
    title: 'Cough — What Fits Best?',
    body: 'Start with the most dangerous diagnosis that fits. If it is ruled out, come back and work the next one.',
    citation: [1, 2],
    options: [
      { label: 'Stridor, choking, severe wheeze or breathing hard', description: 'Airway and breathing first', next: 'cough-airway', urgency: 'critical' },
      { label: 'Possible TB, measles or pertussis', description: 'Isolate, then test', next: 'cough-isolate', urgency: 'critical' },
      { label: 'Infant or child', description: 'Apnea, airway and medicines to avoid', next: 'cough-child', urgency: 'urgent' },
      { label: 'Chest pain, blood, leg swelling or weight loss', description: 'Embolism, pneumothorax, cancer and others', next: 'cough-ddx', urgency: 'urgent' },
      { label: 'Fever, sputum or low immunity', description: 'What to test', next: 'cough-workup', urgency: 'urgent' },
      { label: 'More than three weeks, or a new drug', description: 'Cough that lasts', next: 'cough-chronic' },
      { label: 'None of these fit, stable: well-appearing, no red flags', description: 'Observe or discharge criteria', next: 'cough-negative' },
    ],
    safetyLevel: 'critical',
  },
  {
    id: 'cough-airway',
    type: 'info',
    module: 3,
    title: 'Noisy or Hard Breathing',
    body: '**Now**\n- Sit the patient up, oxygen, monitor. Call for the airway team early. Do not upset a child with stridor.\n\n**Then by cause**\n- Hives, swelling or hypotension after an exposure: [Anaphylaxis](#/tree/anaphylaxis)\n- Choking: [Foreign body](#/tree/peds-foreign-body)\n- Barking cough: [Croup](#/tree/croup)\n- Drooling, muffled voice: [Epiglottitis](#/tree/epiglottitis)\n- Wheeze: [Asthma](#/tree/asthma-exacerbation), [COPD](#/tree/copd-exacerbation), [Bronchiolitis](#/tree/bronchiolitis)\n- Crackles, edema: [Heart failure](#/tree/chf-exacerbation)\n- Late pregnancy or months after birth: [Peripartum cardiomyopathy](#/tree/peripartum-cardiomyopathy). Echo, obstetrics and cardiology; no ACE inhibitor or ARB while pregnant. [23]\n- Breathless with no clear cause: [Shortness of Breath](#/tree/dyspnea-hub)',
    citation: [13, 23],
    next: 'cough-triage',
  },
  {
    id: 'cough-isolate',
    type: 'info',
    module: 3,
    title: 'Isolate First',
    body: '**Mask the patient and isolate before testing.**\n\n| Possible cause | Precautions | How long |\n|---|---|---|\n| Tuberculosis | Airborne plus standard | Until infection control clears it |\n| Measles | Airborne plus standard | 4 days after rash onset; the whole illness if immunocompromised |\n| Pertussis | Droplet plus standard | 5 days after effective antibiotic starts |\n\n[15]\n\n- [Tuberculosis](#/tree/tuberculosis) · [Measles](#/tree/measles) · [Pertussis](#/tree/pertussis)\n- MERS or avian influenza after travel or animal contact: [traveler workup](#/tree/traveler-infections/node/ti-mers-avian) and call public health.',
    citation: [15],
    next: 'cough-triage',
  },
  {
    id: 'cough-child',
    type: 'info',
    module: 3,
    title: 'Infant or Child With Cough',
    body: '**Infant**\n- Apnea may be the only sign of pertussis, with little or no cough. [6] [Pertussis in infants](#/tree/pertussis/node/pert-infant)\n- With bronchiolitis, term infants under 1 month and preterm infants under 48 weeks postconception are at higher risk of apnea. [7] [Bronchiolitis](#/tree/bronchiolitis)\n\n**Any child**\n- Cough for more than 4 weeks in a child 14 or under is chronic and needs a full workup. [20]\n- Sudden choking or one-sided wheeze: think foreign body. [Foreign body](#/tree/peds-foreign-body)\n- Barking cough and stridor: [Croup](#/tree/croup)\n- Wheeze: [Pediatric asthma](#/tree/peds-asthma-exacerbation)\n- Fever: [Fever Hub](#/tree/fever-hub)\n\n**Cough medicines**\n- No prescription codeine or hydrocodone cough medicine under 18 years. [4]\n- No cough and cold product with a decongestant or antihistamine under 2 years; manufacturers label them not for use under 4 years. [5]',
    citation: [4, 5, 6, 7, 20],
    next: 'cough-triage',
  },
  {
    id: 'cough-chronic',
    type: 'info',
    module: 3,
    title: 'More Than Three Weeks of Cough',
    body: '**Duration**\n\n| Cough | Length |\n|---|---|\n| Acute | Less than 3 weeks |\n| Subacute | 3 to 8 weeks |\n| Chronic | More than 8 weeks |\n\n[2]\n\n**In the ED**\n- Look for red flags: blood, weight loss, night sweats, breathlessness, low immunity, heavy smoking.\n- Chest film for a cough that lasts without a clear cause.\n- Stop an ACE inhibitor. It is the only reliably effective treatment for that cough; an ARB does not carry the same excess risk. [10] [ACE inhibitor cough](#/tree/acute-bronchitis/node/bron-ace)\n- After a cold: [lingering cough](#/tree/acute-bronchitis/node/bron-persistent)\n- Refer for a full chronic cough workup. [17]',
    citation: [2, 10, 17],
    next: 'cough-negative',
  },
];

export const COUGH_HUB_NODE_COUNT = COUGH_HUB_NODES.length;

export const COUGH_HUB_MODULE_LABELS = [
  'Sick Check',
  'Ask & Workup',
  'Rule In & First Steps',
];

export const COUGH_HUB_CITATIONS: Citation[] = [
  { num: 1, text: 'Marchello CS, Ebell MH, Dale AP, et al. Signs and Symptoms That Rule out Community-Acquired Pneumonia in Outpatient Adults: A Systematic Review and Meta-Analysis. J Am Board Fam Med. 2019;32(2):234-247. doi:10.3122/jabfm.2019.02.180219. PMID: 30850460.' },
  { num: 2, text: 'Irwin RS, French CL, Chang AB, et al. Classification of Cough as a Symptom in Adults and Management Algorithms: CHEST Guideline and Expert Panel Report. Chest. 2018;153(1):196-209. doi:10.1016/j.chest.2017.10.016. PMID: 29080708.' },
  { num: 3, text: 'Altiner A, Wilm S, Daubener W, et al. Sputum colour for diagnosis of a bacterial infection in patients with acute cough. Scand J Prim Health Care. 2009;27(2):70-73. doi:10.1080/02813430902759663. PMID: 19242860.' },
  { num: 4, text: 'U.S. Food and Drug Administration. Drug Safety Communication: labeling changes for prescription opioid cough and cold medicines to limit their use to adults 18 years and older. January 11, 2018. https://www.fda.gov/media/110565/download' },
  { num: 5, text: 'U.S. Food and Drug Administration. Use Caution When Giving Cough and Cold Products to Kids. https://www.fda.gov/drugs/special-features/use-caution-when-giving-cough-and-cold-products-kids' },
  { num: 6, text: 'Centers for Disease Control and Prevention. Clinical Features of Pertussis. https://www.cdc.gov/pertussis/hcp/clinical-signs/index.html' },
  { num: 7, text: 'Willwerth BM, Harper MB, Greenes DS. Identifying hospitalized infants who have bronchiolitis and are at high risk for apnea. Ann Emerg Med. 2006;48(4):441-447. doi:10.1016/j.annemergmed.2006.03.021. PMID: 16997681.' },
  { num: 8, text: 'Lim WS, van der Eerden MM, Laing R, et al. Defining community acquired pneumonia severity on presentation to hospital: an international derivation and validation study. Thorax. 2003;58(5):377-382. doi:10.1136/thorax.58.5.377. PMID: 12728155.' },
  { num: 9, text: 'Metlay JP, Waterer GW, Long AC, et al. Diagnosis and Treatment of Adults with Community-acquired Pneumonia. An Official Clinical Practice Guideline of the ATS and IDSA. Am J Respir Crit Care Med. 2019;200(7):e45-e67. doi:10.1164/rccm.201908-1581ST. PMID: 31573350.' },
  { num: 10, text: 'Dicpinigaitis PV. Angiotensin-converting enzyme inhibitor-induced cough: ACCP evidence-based clinical practice guidelines. Chest. 2006;129(1 Suppl):169S-173S. doi:10.1378/chest.129.1_suppl.169S. PMID: 16428706.' },
  { num: 11, text: 'Stein PD, Alavi A, Gottschalk A, et al. Usefulness of noninvasive diagnostic tools for diagnosis of acute pulmonary embolism in patients with a normal chest radiograph. Am J Cardiol. 1991;67(13):1117-1120. doi:10.1016/0002-9149(91)90875-l. PMID: 2024602.' },
  { num: 12, text: 'Palmieri F, Girardi E, Pellicelli AM, et al. Pulmonary tuberculosis in HIV-infected patients presenting with normal chest radiograph and negative sputum smear. Infection. 2002;30(2):68-74. doi:10.1007/s15010-002-2062-9. PMID: 12018472.' },
  { num: 13, text: 'Chen CH, Lai CL, Tsai TT, et al. Foreign body aspiration into the lower airway in Chinese adults. Chest. 1997;112(1):129-133. doi:10.1378/chest.112.1.129. PMID: 9228368.' },
  { num: 14, text: 'Colice GL. Detecting lung cancer as a cause of hemoptysis in patients with a normal chest radiograph: bronchoscopy vs CT. Chest. 1997;111(4):877-884. doi:10.1378/chest.111.4.877. PMID: 9106564.' },
  { num: 15, text: 'Siegel JD, Rhinehart E, Jackson M, et al. 2007 Guideline for Isolation Precautions, Appendix A: Type and Duration of Precautions. Centers for Disease Control and Prevention. https://www.cdc.gov/infection-control/hcp/isolation-precautions/appendix-a-type-duration.html' },
  { num: 16, text: 'Evans ME, Twentyman E, Click ES, et al. Update: Interim Guidance for Health Care Professionals Evaluating and Caring for Patients with Suspected E-cigarette, or Vaping, Product Use-Associated Lung Injury. MMWR Morb Mortal Wkly Rep. 2020;68(5152):1189-1194. doi:10.15585/mmwr.mm685152e2. PMID: 31895915.' },
  { num: 17, text: 'Morice AH, Millqvist E, Bieksiene K, et al. ERS guidelines on the diagnosis and treatment of chronic cough in adults and children. Eur Respir J. 2020;55(1):1901136. doi:10.1183/13993003.01136-2019. PMID: 31515408.' },
  { num: 18, text: 'Anghelescu DL, Burgoyne LL, Liu T, et al. Clinical and diagnostic imaging findings predict anesthetic complications in children presenting with malignant mediastinal masses. Paediatr Anaesth. 2007;17(11):1090-1098. PMID: 17897276.' },
  { num: 19, text: 'Shrinath V, Tyagi R, Marwah V, et al. "Scorched air": a narrative review of inhalational injuries in fire onboard ships. Lung India. 2026;43(5):583-589. PMID: 42671417.' },
  { num: 20, text: 'Chang AB, Oppenheimer JJ, Irwin RS; CHEST Expert Cough Panel. Managing chronic cough as a symptom in children and management algorithms: CHEST guideline and expert panel report. Chest. 2020;158(1):303-329. PMID: 32179109.' },
  { num: 21, text: 'Raja AS, Greenberg JO, Qaseem A, et al. Evaluation of Patients With Suspected Acute Pulmonary Embolism: Best Practice Advice From the Clinical Guidelines Committee of the American College of Physicians. Ann Intern Med. 2015;163(9):701-711. PMID: 26414967.' },
  { num: 22, text: 'van der Pol LM, Tromeur C, Bistervels IM, et al. Pregnancy-Adapted YEARS Algorithm for Diagnosis of Suspected Pulmonary Embolism. N Engl J Med. 2019;380(12):1139-1149. PMID: 30893534.' },
  { num: 23, text: 'Bauersachs J, König T, van der Meer P, et al. Pathophysiology, diagnosis and management of peripartum cardiomyopathy: a position statement from the Heart Failure Association of the European Society of Cardiology Study Group on peripartum cardiomyopathy. Eur J Heart Fail. 2019;21(7):827-843. PMID: 31243866.' },
];
