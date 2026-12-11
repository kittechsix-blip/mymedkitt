/**
 * Clinical and drug synonyms for the Home search. Pure data (no imports) so the
 * Node gold-set test builds exactly the same documents as the app.
 */

/** Alternative names that should resolve directly in the Home title lookup. */
export const CONSULT_TITLE_ALIASES: Record<string, string[]> = {
  'pyloric-stenosis': ['pyloric stenosis', 'IHPS', 'HPS', 'infantile hypertrophic pyloric stenosis', 'hypertrophic pyloric stenosis', 'projectile vomiting infant', 'projectile vomiting in an infant', 'olive sign', 'hypochloremic alkalosis infant', 'pyloromyotomy', 'pyloric olive'],
  'valproate-toxicity': ['valproate', 'valproic acid', 'vpa', 'depakote', 'divalproex', 'depakene', 'depacon', 'valproate overdose', 'depakote overdose', 'depakote toxicity', 'valproate antidote', 'valproate hyperammonemia', 'vhe'],
  'pulmonary-hypertension': ['pulmonary hypertension', 'PH', 'PAH', 'pulmonary arterial hypertension', 'decompensated pulmonary hypertension', 'PAH crisis', 'pulmonary hypertensive crisis', 'RV failure pulmonary hypertension', 'epoprostenol', 'Flolan', 'Veletri', 'treprostinil', 'Remodulin', 'prostacyclin pump', 'home prostacyclin', 'PH pump'],
  'bursitis': ['bursa', 'bursae', 'olecranon bursitis', 'prepatellar bursitis', 'septic bursitis', 'septic olecranon bursitis', "housemaid's knee", "student's elbow", 'trochanteric bursitis', 'greater trochanteric pain syndrome', 'GTPS', 'pes anserine bursitis'],
  'head-trauma': ['head injury', 'head trauma', 'traumatic brain injury', 'TBI', 'skull fracture', 'basilar skull fracture', 'intracranial hemorrhage trauma', 'blown pupil', 'new orleans criteria', 'canadian ct head rule', 'battle sign', 'raccoon eyes'],
  'first-trimester': ['early pregnancy loss', 'miscarriage', 'missed miscarriage', 'incomplete miscarriage', 'failed pregnancy'],
  'renal-colic': ['kidney stone', 'kidney stones', 'ureteral stone', 'ureteric colic', 'nephrolithiasis', 'urolithiasis', 'ureterolithiasis'],
  'bell-palsy': ['Bell palsy', "Bell's palsy", 'Bells palsy', 'idiopathic facial paralysis'],
  'hypertension': ['high blood pressure', 'HTN', 'elevated blood pressure', 'asymptomatic hypertension', 'blood pressure medication'],
  'dress-syndrome': ['DRESS', 'drug reaction with eosinophilia and systemic symptoms', 'DIHS', 'drug induced hypersensitivity syndrome'],
  'lyme-disease': ['Lyme', 'borreliosis', 'Borrelia', 'erythema migrans', 'tick bite'],
  'sudden-hearing-loss': ['SSNHL', 'sudden sensorineural hearing loss', 'sudden deafness'],
  'radiculopathies': [
    'radiculoapthies', 'radiculopathy', 'cervical radiculopathy', 'thoracic radiculopathy',
    'lumbar radiculopathy', 'sacral radiculopathy', 'lumbosacral radiculopathy',
    'coccygeal radiculopathy', 'sciatica', 'dermatomes', 'myotomes',
  ],
};

/** Clinical synonyms for common queries */
export const CLINICAL_SYNONYMS: Record<string, string[]> = {
  'pyloric-stenosis': [...CONSULT_TITLE_ALIASES['pyloric-stenosis'], 'pyloric stenosis electrolytes', 'pyloric ultrasound criteria', 'pyloric stenosis fluids', 'pyloric stenosis fluid bolus', 'pyloric stenosis pre-op bicarbonate', 'pyloric stenosis macrolide', 'azithromycin pyloric stenosis', 'bilious vomiting infant', 'infant vomiting after feeds hungry', 'infant projectile vomiting 4 weeks'],
  'valproate-toxicity': [...CONSULT_TITLE_ALIASES['valproate-toxicity'], 'depakote toxicity', 'valproate overdose antidote', 'depakote overdose', 'valproate hyperammonemia', 'L-carnitine valproate', 'levocarnitine'],
  'pulmonary-hypertension': [...CONSULT_TITLE_ALIASES['pulmonary-hypertension'], 'epoprostenol pump stopped', 'flolan line broken', 'pulmonary hypertension intubation', 'rv failure pressor', 'treprostinil half life', 'pulmonary hypertension do not', 'prostacyclin pump interrupted', 'pump alarm pulmonary hypertension', 'PAH pump failure', 'never stop epoprostenol', 'sildenafil nitrates contraindicated', 'intubating pulmonary hypertension'],
  'bursitis': [...CONSULT_TITLE_ALIASES['bursitis'], 'septic olecranon bursitis workup', 'prepatellar bursitis antibiotics', 'bursitis steroid injection', 'who needs bursectomy', 'bursa aspiration', 'bursal fluid analysis', 'olecranon bursitis vs septic arthritis', 'bursitis septic or aseptic'],
  'head-trauma': [...CONSULT_TITLE_ALIASES['head-trauma'], 'who needs head ct', 'blown pupil head injury', 'reverse warfarin head bleed', 'mannitol dose head injury', 'hypertonic saline head injury', 'herniation syndromes', 'uncal herniation', 'Kernohan notch', 'CRASH-3 tranexamic acid head injury', 'head injury anticoagulated CT', 'GCS calculator', 'glasgow coma scale', 'depressed skull fracture'],
  'first-trimester': [...CONSULT_TITLE_ALIASES['first-trimester'], 'pregnancy viability ultrasound criteria', 'serial hCG pregnancy loss', 'miscarriage treatment options', 'expectant miscarriage', 'mifepristone misoprostol miscarriage', 'suction aspiration miscarriage', 'D&C miscarriage', 'miscarriage recovery', 'pregnancy of unknown location'],
  'renal-colic': [...CONSULT_TITLE_ALIASES['renal-colic'], 'renal colic NSAID contraindications', 'kidney stone pain', 'refractory renal colic', 'infected obstructed stone', 'tamsulosin stone', 'when admit kidney stone', 'ureteroscopy', 'lithotripsy', 'renal colic ketorolac', 'renal colic prevention', 'forniceal rupture', 'medical expulsive therapy'],
  'bell-palsy': ['Bell palsy', "Bell's palsy", 'Bells palsy', 'Bell palsy steroid dose', 'Bell palsy prednisone', 'Bell palsy prednisolone', 'facial paralysis', 'facial weakness', 'peripheral facial palsy', 'bilateral facial palsy', 'Bell palsy eye protection', 'Bell palsy prognosis', 'Bell palsy diabetes', 'Bell palsy Lyme testing', 'Bell palsy antivirals', 'Bell palsy surgery'],
  'dress-syndrome': ['DRESS', 'DRESS syndrome', 'drug reaction with eosinophilia and systemic symptoms', 'drug reaction with eosinophilia', 'DIHS', 'drug induced hypersensitivity syndrome', 'drug rash with eosinophilia', 'DRESS steroid taper', 'RegiSCAR'],
  'lyme-disease': ['Lyme', 'borrelia', 'borreliosis', 'erythema migrans', 'bull\'s eye rash', 'bullseye rash', 'deer tick', 'blacklegged tick', 'ixodes', 'tick bite', 'tick bite prophylaxis', 'Lyme carditis', 'Lyme facial palsy', 'Lyme arthritis', 'SILC score'],
  'sudden-hearing-loss': ['sudden sensorineural hearing loss', 'SSNHL', 'sudden deafness', 'idiopathic hearing loss', 'sudden hearing loss first line treatment', 'Weber', 'Rinne', 'Rhrine', 'tuning fork', 'conductive versus sensorineural', 'blocked ear normal otoscopy', 'urgent audiometry', 'hearing loss steroids'],
  'acute-keratitis': ['keratitis', 'corneal ulcer', 'contact lens infection', 'dendritic ulcer', 'HSV keratitis', 'pseudodendrite', 'herpes zoster ophthalmicus', 'photokeratitis', 'welding flash', 'Acanthamoeba keratitis', 'fungal keratitis', 'fluorescein uptake patterns'],
  'radiculopathies': [...CONSULT_TITLE_ALIASES['radiculopathies'], 'pinched nerve', 'nerve root localization'],
  'primary-care-screening': ['health screening', 'ED health screening', 'primary care screening', 'vaccine', 'vaccines', 'CDC vaccines all ages', 'childhood immunization', 'vaccine calculator', 'catch up vaccines', 'preventive care', 'health maintenance', 'screening guidelines', 'USPSTF', 'what is my patient due for', 'vaccines due', 'adult immunization schedule', 'cancer screening', 'colonoscopy age', 'mammogram age', 'pap smear interval', 'lung cancer screening', 'PSA screening', 'no primary care', 'safety net', 'wellness visit'],
  'decompression-sickness': ['decompression illness', 'DCS', 'DCI', 'scuba diving', 'diving injury', 'diver', 'bends', 'caisson disease', 'rapid ascent', 'fast ascent', 'spinal decompression sickness', 'arterial gas embolism', 'recompression', 'hyperbaric oxygen', 'weakness urinary retention after scuba'],
  'thyroid': ['myxedema coma', 'myxoedema coma', 'decompensated hypothyroidism'],
  'paracentesis': ['sbp', 'spontaneous bacterial peritonitis', 'infected ascites', 'cirrhosis fever', 'sbp albumin'],
  'onc-drug-side-effects': ['chemo side effects', 'chemo side-effects', 'chemotherapy side effects', 'oncology drugs', 'oncology drug side effects', 'cancer drug', 'cancer drugs', 'cancer drug side effects', 'immunotherapy side effects', 'drug toxicity cancer'],
  'oncological-emergencies': ['neutropenia', 'neutropenic', 'chemo', 'chemotherapy', 'anc', 'absolute neutrophil count'],
  'alcohol-withdrawal': ['delirium tremens', 'dts', 'alcohol detox', 'etoh withdrawal', 'ciwa', 'alcohol withdrawal seizure'],
  'afib-rvr': ['afib', 'a-fib', 'atrial fibrillation', 'rvr', 'rapid ventricular', 'rate control', 'cardioversion'],
  'dvt': ['negative ultrasound swollen leg', 'iliac vein thrombosis', 'pelvic DVT', 'CT venogram', 'MR venogram', 'whole leg swelling', 'deep vein thrombosis', 'anticoagulation contraindicated', 'unable to anticoagulate', 'both contraindicated', 'ivc filter', 'iliofemoral', 'iliocaval', 'phlegmasia', 'dell seton dvt', 'mechanical thrombectomy', 'calf dvt surveillance'],
  'pe-treatment': ['pe', 'pulmonary embolism', 'dvt', 'anticoagulation', 'clot', 'thrombus'],
  'pneumothorax': ['pneumo', 'ptx', 'collapsed lung', 'chest tube', 'needle decompression'],
  'burns': ['burn', 'thermal burn', 'scald', 'flame burn', 'eschar', 'escharotomy', 'circumferential burn', 'compartment syndrome', 'inhalation injury', 'carbon monoxide', 'cyanide', 'tbsa', 'parkland', 'rule of nines', 'hydrofluoric acid', 'hydroflouric acid', 'hydrofloric acid', 'hf burn', 'hf acid', 'fluoride burn', 'calcium gluconate burn', 'chemical burn', 'burn center'],
  'sepsis': ['septic', 'infection', 'bacteremia', 'lactate', 'qsofa', 'sofa'],
  'stroke': ['cva', 'tpa', 'thrombectomy', 'nihss', 'ischemic', 'hemorrhagic'],
  'stemi': ['mi', 'myocardial infarction', 'heart attack', 'pci', 'cath lab'],
  'nstemi': ['mi', 'acs', 'acute coronary', 'troponin'],
  'intubation': ['rsi', 'airway', 'etomidate', 'rocuronium', 'tube'],
  'dka': ['diabetic ketoacidosis', 'hyperglycemia', 'insulin', 'bicarb'],
  'hypoglycemia': ['low blood sugar', 'low glucose', 'dextrose', 'd50', 'd10', 'glucagon', 'sulfonylurea', 'glipizide', 'glyburide', 'glimepiride', 'octreotide', 'insulin overdose', 'recurrent hypoglycemia', 'diabetes', 'endocrine', 'critical sample'],
  'dementia': ['memory loss', 'memory problem', 'cognitive decline', 'cognitive impairment', 'new dementia', 'suspected dementia', 'major neurocognitive disorder', 'mild cognitive impairment', 'mci', 'alzheimer', 'alzheimers', 'alzheimer disease', 'vascular dementia', 'lewy body', 'frontotemporal dementia', 'nph', 'wandering', 'caregiver', 'caregiver failure', 'unsafe home', 'delirium first', 'confusion chronic', 'agitation dementia'],
  'dementia-agitation': ['dementia agitation', 'agitated dementia', 'behavior crisis dementia', 'lewy body agitation', 'parkinson dementia agitation', 'capacity dementia', 'wandering agitation', 'sundowning'],
  'thrombocytopenia': ['low platelets', 'platelets low', 'platelet count', 'thrombocytopaenia', 'petechiae', 'purpura', 'mucosal bleeding', 'itp', 'immune thrombocytopenia', 'ttp', 'thrombotic thrombocytopenic purpura', 'tma', 'thrombotic microangiopathy', 'schistocytes', 'plasmic', 'dic', 'disseminated intravascular coagulation', 'hit', 'heparin induced thrombocytopenia', '4ts', 'platelet transfusion', 'drug induced thrombocytopenia', 'pseudothrombocytopenia', 'hellp', 'acute leukemia', 'marrow failure'],
  'unilateral-facial-pain-hub': ['facial pain-unilateral', 'facial pain unilateral', 'facial pain', 'unilateral facial pain', 'face pain', 'jaw pain', 'cheek pain', 'temple pain', 'orbital pain', 'eye pain', 'trigeminal neuralgia', 'tic douloureux', 'cluster headache', 'tac', 'trigeminal autonomic cephalalgia', 'dental pain', 'tooth pain', 'odontogenic infection', 'sinus pain', 'rhinosinusitis', 'zoster', 'hzo', 'herpes zoster ophthalmicus', 'ramsay hunt', 'tmj', 'temporal arteritis', 'giant cell arteritis', 'gca', 'carotid dissection', 'vertebral dissection', 'horner', 'red eye', 'aacg'],
  'dental-extraction-complications': ['dental extraction', 'tooth extraction', 'post extraction', 'post-extraction', 'post extraction bleeding', 'socket bleeding', 'dry socket', 'alveolar osteitis', 'oral bleeding', 'post extraction infection', 'odontogenic infection', 'gelfoam', 'surgicel', 'tranexamic acid', 'txa', 'tea bag', 'oroantral communication', 'sinus communication', 'dental box', 'extraction complications'],
  'syncope': ['passed out', 'fainted', 'loss of consciousness', 'loc'],
  'meningitis': ['meningeal', 'lumbar puncture', 'lp', 'csf'],
  'nat-screening': ['sentinel injury', 'sentinel injuries'],
  'syphilis': ['neurosyphilis', 'treponemal', 'rpr', 'vdrl'],
  'status-epilepticus': ['seizure', 'convulsion', 'epilepsy', 'benzodiazepine'],
};

/** Drug synonyms */
export const DRUG_SYNONYMS: Record<string, string[]> = {
  'metoprolol': ['lopressor', 'beta blocker', 'bb'],
  'diltiazem': ['cardizem', 'calcium channel blocker', 'ccb'],
  'amiodarone': ['cordarone', 'antiarrhythmic'],
  'heparin': ['anticoagulant', 'blood thinner'],
  'enoxaparin': ['lovenox', 'lmwh', 'anticoagulant'],
  'fentanyl': ['pain', 'opioid', 'narcotic', 'sedation'],
  'ketamine': ['sedation', 'dissociative', 'psi'],
  'propofol': ['diprivan', 'sedation', 'induction'],
  'rocuronium': ['paralytic', 'nmb', 'rsi'],
  'succinylcholine': ['sux', 'paralytic', 'depolarizing'],
  'norepinephrine': ['levophed', 'norepi', 'pressor', 'vasopressor'],
  'epinephrine': ['epi', 'adrenaline', 'pressor'],
  'magnesium': ['mag', 'torsades', 'eclampsia'],
};
