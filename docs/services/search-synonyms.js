/**
 * Clinical and drug synonyms for the Home search. No runtime imports so the
 * Node gold-set test builds exactly the same documents as the app.
 */
/** Alternative names that should resolve directly in the Home title lookup. */
export const CONSULT_TITLE_ALIASES = {
    'binocular-vision-loss-hub': ['binocular vision loss', 'vision loss in both eyes', 'blind in both eyes', 'homonymous hemianopia', 'field cut', 'cortical blindness'],
    'double-vision-hub': ['double vision', 'seeing double', 'seeing two', 'binocular diplopia', 'monocular diplopia'],
    'anemia-workup': ['anemia', 'low hemoglobin', 'low H&H', 'low hematocrit', 'microcytic anemia', 'macrocytic anemia', 'normocytic anemia', 'iron deficiency', 'iron deficiency anemia', 'IDA', 'B12 deficiency', 'pernicious anemia', 'thalassemia trait', 'Mentzer', 'Ganzoni', 'IV iron', 'ferritin', 'TSAT', 'pancytopenia workup'],
    'clonidine-toxicity': ['clonidine overdose', 'guanfacine overdose', 'clonidine ingestion', 'guanfacine ingestion', 'Catapres', 'Intuniv'],
    'pediatric-bradycardia': ['pediatric bradycardia', 'bradycardia in a child', 'infant bradycardia', 'congenital heart block'],
    'emergency-pacing': ['transcutaneous pacing', 'transvenous pacing', 'temporary pacer', 'pacing wire', 'TCP', 'TVP'],
    'lung-mass': ['lung cancer', 'pulmonary nodule', 'lung nodule', 'lung mass'],
    'postpartum-psychosis': ['puerperal psychosis', 'postpartum mania'],
    'new-leukemia-lymphoma': ['new leukemia', 'new lymphoma', 'acute leukemia', 'blasts on smear'],
    'acute-lymphadenitis': ['lymphadenitis', 'cat scratch disease', 'cat scratch fever', 'swollen gland'],
    'bone-metastasis': ['Bone metastasis', 'Pathologic fracture', 'Pathological fracture', 'Mirels'],
    'scfe': ['SCFE', 'Slipped capital femoral epiphysis', 'Perthes', 'Legg-Calve-Perthes'],
    'psoas-abscess': ['iliopsoas abscess', 'pyomyositis', 'muscle abscess'],
    'superficial-vein-thrombosis': ['superficial thrombophlebitis', 'superficial venous thrombosis', 'arm DVT', 'upper extremity DVT', 'phlebitis'],
    'basilar-occlusion': ['basilar artery occlusion', 'posterior circulation stroke', 'BAO', 'occipital stroke', 'cerebellar stroke'],
    'pres': ['PRES', 'posterior reversible encephalopathy syndrome', 'RPLS'],
    'ischemic-colitis': ['colon ischemia', 'colonic ischemia'],
    'peds-gastroenteritis': ['pediatric gastroenteritis', 'stomach flu child'],
    'acute-bronchitis': ['bronchitis', 'chest cold', 'lingering cough'],
    'pertussis': ['whooping cough', 'pertussis'],
    'malignant-hyperthermia': ['MH', 'malignant hyperpyrexia', 'anesthesia fever'],
    'cholinergic-toxicity': ['organophosphate poisoning', 'pesticide poisoning', 'nerve agent', 'SLUDGE', 'cholinergic crisis', 'carbamate poisoning'],
    'brash-syndrome': ['BRASH', 'bradycardia renal failure AV blocker shock hyperkalemia'],
    'heart-block': ['AV block', 'atrioventricular block', 'bradycardia with a pulse', 'sick sinus syndrome'],
    'placental-disorders': ['placental disorders', 'placenta', 'placenta previa', 'low lying placenta', 'placental abruption', 'abruptio placentae', 'concealed abruption', 'vasa previa', 'placenta accreta', 'increta percreta', 'placenta accreta spectrum', 'retained placenta', 'manual removal of placenta', 'subchorionic hematoma', 'subchorionic hemorrhage', 'fetomaternal hemorrhage', 'velamentous cord insertion', 'succenturiate lobe', 'circumvallate placenta', 'chorioangioma', 'cesarean scar pregnancy', 'placental insufficiency'],
    'etco2': ['ETCO2', 'EtCO2', 'end tidal', 'end-tidal CO2', 'end tidal CO2', 'capnography', 'capnogram', 'capnograph', 'waveform capnography', 'PETCO2', 'shark fin', 'curare cleft', 'no trace wrong place', 'CO2 detector', 'colorimetric CO2 detector'],
    'atls': ['ATLS', 'ATLS trauma', 'advanced trauma life support', 'trauma survey', 'xABCDE', 'ABCDE trauma', 'primary survey', 'secondary survey', 'trauma activation', 'trauma resuscitation', 'trauma numbers', 'Gustilo', 'Gustilo Anderson', 'open fracture grade', 'hemorrhage class', 'shock class', 'revised trauma score', 'injury severity score', 'neck zones'],
    'molar-pregnancy': ['molar pregnancy', 'hydatidiform mole', 'mole pregnancy', 'complete mole', 'partial mole', 'gestational trophoblastic disease', 'GTD', 'gestational trophoblastic neoplasia', 'GTN', 'invasive mole', 'choriocarcinoma'],
    'ivf': ['IVF', 'IVF complications', 'in vitro fertilization', 'in vitro fertilisation', 'fertility treatment', 'fertility treatment complications', 'egg retrieval', 'oocyte retrieval', 'embryo transfer', 'ART', 'assisted reproduction', 'assisted reproductive technology', 'IUI', 'ovarian stimulation', 'hCG trigger', 'progesterone in oil', 'heterotopic', 'heterotopic pregnancy'],
    'hypertrophic-cardiomyopathy': ['hcm', 'hocm', 'hypertrophic obstructive cardiomyopathy', 'obstructive hcm'],
    'dialysis-complications': ['dialysis complications', 'dialysis disequilibrium', 'dialysis disequilibrium syndrome', 'DDS', 'intradialytic hypotension', 'sent from dialysis'],
    'hantavirus-pulmonary-syndrome': ['hantavirus', 'hantavirus pulmonary syndrome', 'hantavirus cardiopulmonary syndrome', 'HPS', 'hps', 'HCPS', 'Sin Nombre virus', 'Andes virus'],
    'boxers-fracture': ['boxer fracture', 'boxers fracture', "boxer's fracture", '5th metacarpal neck fracture', 'fifth metacarpal neck fracture', '5th metacarpal fracture', 'fifth metacarpal fracture', 'metacarpal neck fracture', 'Jahss'],
    'extrapyramidal-symptoms': ['EPS', 'extrapyramidal side effects', 'akathisia', 'akathesia', 'tardive dyskinesia', 'drug induced parkinsonism'],
    'peg-g-tube': ['PEG', 'G tube', 'GTUBE', 'gastrostomy tube', 'feeding tube'],
    'calciphylaxis': ['calcific uremic arteriolopathy', 'calcific uraemic arteriolopathy', 'CUA'],
    'drug-packer-stuffer': ['stuffer', 'packer', 'drug mule', 'body packer', 'body stuffer'],
    'pituitary-emergencies': ['pituitary emergencies', 'pituitary', 'pituitary gland', 'pituitary apoplexy', 'hypopituitarism', 'panhypopituitarism', 'hypophysitis', 'AVP deficiency', 'central diabetes insipidus', 'Sheehan syndrome', 'after pituitary surgery', 'delayed hyponatremia after pituitary surgery', 'checkpoint inhibitor hypophysitis'],
    'penile-emergencies': ['penile emergencies', 'penis emergencies', 'paraphimosis', 'penile fracture', 'broken penis', 'penile strangulation', 'ring stuck on penis', 'hair tourniquet penis', 'balanitis', 'balanoposthitis', 'phimosis', 'penile amputation', 'Mondor disease', 'penile prosthesis infection', 'bleeding after circumcision', 'acute prostatitis'],
    'autonomic-dysreflexia': ['autonomic dysreflexia', 'autonomic hyperreflexia', 'dysreflexia', 'spinal cord injury headache high blood pressure', 'blocked catheter spinal cord injury', 'T6 injury hypertension', 'AD nitropaste tadalafil'],
    'fpies': ['FPIES', 'food protein induced enterocolitis', 'food protein-induced enterocolitis syndrome', 'vomiting after oat cereal', 'vomiting after rice cereal', 'pale limp infant vomiting', 'infant food reaction delayed vomiting'],
    'pyloric-stenosis': ['pyloric stenosis', 'IHPS', 'HPS', 'infantile hypertrophic pyloric stenosis', 'hypertrophic pyloric stenosis', 'projectile vomiting infant', 'projectile vomiting in an infant', 'olive sign', 'hypochloremic alkalosis infant', 'pyloromyotomy', 'pyloric olive'],
    'valproate-toxicity': ['valproate', 'valproic acid', 'vpa', 'depakote', 'divalproex', 'depakene', 'depacon', 'valproate overdose', 'depakote overdose', 'depakote toxicity', 'valproate antidote', 'valproate hyperammonemia', 'vhe'],
    'pulmonary-hypertension': ['pulmonary hypertension', 'PH', 'PAH', 'pulmonary arterial hypertension', 'decompensated pulmonary hypertension', 'PAH crisis', 'pulmonary hypertensive crisis', 'RV failure pulmonary hypertension', 'epoprostenol', 'Flolan', 'Veletri', 'treprostinil', 'Remodulin', 'prostacyclin pump', 'home prostacyclin', 'PH pump'],
    'hemorrhoids': ['hemorrhoid', 'hemorrhoids', 'haemorrhoids', 'thrombosed hemorrhoid', 'thrombosed external hemorrhoid', 'thrombosed external hemorrhoid management', 'external hemorrhoid', 'internal hemorrhoid', 'perianal hematoma', 'perianal thrombosis', 'painful anal lump', 'piles', 'thrombosed piles', 'prolapsed hemorrhoid'],
    'bursitis': ['bursa', 'bursae', 'olecranon bursitis', 'prepatellar bursitis', 'septic bursitis', 'septic olecranon bursitis', "housemaid's knee", "student's elbow", 'trochanteric bursitis', 'greater trochanteric pain syndrome', 'GTPS', 'pes anserine bursitis'],
    'facial-swelling-hub': ['facial swelling', 'swollen face', 'face swelling', 'puffy face', 'facial edema', 'cheek swelling', 'swollen cheek', 'forehead swelling', 'swollen eye', 'swollen jaw', 'facial cellulitis', 'nasal furuncle', 'dacryocystitis'],
    'mucormycosis': ['mucor', 'mucor sinusitis', 'mucormycosis', 'mucorales', 'rhizopus', 'zygomycosis', 'rhino-orbital-cerebral mucormycosis', 'ROCM', 'invasive fungal sinusitis', 'black turbinate', 'black eschar nose', 'palate eschar'],
    'sinusitis-complications': ['sinusitis', 'sinus infection', 'acute bacterial rhinosinusitis', 'ABRS', 'rhinosinusitis', 'Pott puffy tumor', 'Pott\'s puffy tumor', 'frontal osteomyelitis', 'subdural empyema', 'epidural abscess from sinusitis'],
    'facial-fractures': ['facial fracture', 'face fracture', 'broken nose', 'nasal fracture', 'septal hematoma', 'mandible fracture', 'broken jaw', 'zygoma fracture', 'ZMC fracture', 'orbital floor fracture', 'blowout fracture', 'white eyed blowout', 'NOE fracture', 'frontal sinus fracture', 'tongue blade test'],
    'odontogenic-infection': ['dental abscess', 'tooth abscess', 'odontogenic infection', 'facial space infection', 'buccal space', 'canine space', 'submandibular space infection', 'periapical abscess', 'tooth infection'],
    'parotitis-mumps': ['parotitis', 'mumps', 'parotid swelling', 'suppurative parotitis', 'bacterial parotitis', 'parotid abscess', 'mumps isolation', 'mumps test'],
    'compartment-syndrome': ['compartment syndrome', 'acute compartment syndrome', 'ACS', 'compartment pressure', 'compartment pressure measurement', 'delta p', 'delta-P', 'delta pressure', 'fasciotomy', 'pain out of proportion', 'pain out of proportion leg', 'tense swollen leg', 'tibial fracture compartment syndrome', 'forearm compartment syndrome', 'Volkmann contracture', 'Volkmann ischemic contracture', 'tight cast'],
    'head-trauma': ['head injury', 'head trauma', 'traumatic brain injury', 'TBI', 'skull fracture', 'basilar skull fracture', 'intracranial hemorrhage trauma', 'blown pupil', 'new orleans criteria', 'canadian ct head rule', 'battle sign', 'raccoon eyes'],
    'first-trimester': ['early pregnancy loss', 'miscarriage', 'missed miscarriage', 'incomplete miscarriage', 'failed pregnancy'],
    'renal-colic': ['kidney stone', 'kidney stones', 'ureteral stone', 'ureteric colic', 'nephrolithiasis', 'urolithiasis', 'ureterolithiasis'],
    'bell-palsy': ['Bell palsy', "Bell's palsy", 'Bells palsy', 'idiopathic facial paralysis'],
    'hypertension': ['high blood pressure', 'HTN', 'elevated blood pressure', 'asymptomatic hypertension', 'blood pressure medication'],
    'dress-syndrome': ['DRESS', 'drug reaction with eosinophilia and systemic symptoms', 'DIHS', 'drug induced hypersensitivity syndrome'],
    'lyme-disease': ['Lyme', 'borreliosis', 'Borrelia', 'erythema migrans', 'tick bite'],
    'sudden-hearing-loss': ['SSNHL', 'sudden sensorineural hearing loss', 'sudden deafness'],
    'giant-cell-arteritis-pmr': ['gca', 'pmr', 'temporal arteritis', 'giant cell arteritis', 'polymyalgia rheumatica', 'polymyalgia'],
    'systemic-lupus-erythematosus': ['lupus', 'sle', 'lupus flare', 'sle flare', 'lupus nephritis', 'lupus cerebritis', 'lupus serositis'],
    'systemic-vasculitis': ['vasculitis', 'anca vasculitis', 'gpa', 'mpa', 'egpa', 'granulomatosis with polyangiitis', 'microscopic polyangiitis', 'eosinophilic granulomatosis with polyangiitis', 'iga vasculitis', 'polyarteritis nodosa', 'pulmonary renal syndrome'],
    'systemic-sclerosis': ['scleroderma', 'systemic scleroderma', 'scleroderma renal crisis', 'crest syndrome', 'diffuse cutaneous systemic sclerosis', 'limited cutaneous systemic sclerosis'],
    'antiphospholipid-syndrome': ['aps', 'caps', 'catastrophic antiphospholipid syndrome', 'antiphospholipid antibody syndrome', 'hughes syndrome', 'lupus anticoagulant'],
    'inflammatory-myopathies': ['inflammatory myopathy', 'autoimmune myositis', 'dermatomyositis', 'polymyositis', 'antisynthetase syndrome', 'inclusion body myositis', 'immune mediated necrotizing myopathy', 'statin autoimmune myopathy', 'steroid myopathy'],
    'rheumatoid-arthritis': ['ra', 'ra flare', 'rheumatoid', 'felty syndrome', 'seronegative ra', 'rheumatoid vasculitis', 'palindromic rheumatism'],
    'radiculopathies': [
        'radiculoapthies', 'radiculopathy', 'cervical radiculopathy', 'thoracic radiculopathy',
        'lumbar radiculopathy', 'sacral radiculopathy', 'lumbosacral radiculopathy',
        'coccygeal radiculopathy', 'sciatica', 'dermatomes', 'myotomes',
    ],
    'endophthalmitis': ['endophthalmitis', 'hypopyon', 'infection inside the eye', 'post cataract eye infection', 'pain after eye injection', 'endogenous endophthalmitis', 'Candida eye', 'bleb infection', 'vitreous tap'],
    'retinal-detachment': ['retinal detachment', 'retinal tear', 'flashes', 'floaters', 'curtain over vision', 'posterior vitreous detachment', 'PVD', 'vitreous hemorrhage', 'macula on', 'macula off'],
    'anterior-uveitis': ['uveitis', 'iritis', 'iridocyclitis', 'ciliary flush', 'cell and flare', 'HLA-B27'],
    'hyphema': ['hyphema', 'microhyphema', 'eight ball hyphema', 'blood in the eye', 'sickle hyphema'],
    'febrile-neutropenia': ['neutropenic fever', 'neutropenic sepsis', 'chemo fever', 'fever after chemotherapy', 'low ANC', 'MASCC', 'CISNE'],
    'spinal-epidural-abscess': ['SEA', 'epidural abscess', 'vertebral osteomyelitis', 'discitis', 'spondylodiscitis', 'spine infection'],
    'cellulitis': ['skin abscess', 'erysipelas', 'SSTI', 'boil', 'furuncle', 'carbuncle', 'I&D', 'MRSA skin infection'],
    'influenza-covid': ['influenza', 'flu', 'covid', 'covid-19', 'coronavirus', 'sars-cov-2', 'tamiflu', 'oseltamivir', 'baloxavir', 'paxlovid', 'nirmatrelvir', 'remdesivir'],
    'tickborne-rickettsial': ['rmsf', 'rocky mountain spotted fever', 'ehrlichiosis', 'anaplasmosis', 'rickettsia', 'tick fever', 'tick bite fever', 'babesia', 'eschar'],
    'diverticulitis': ['diverticulitis', 'diverticular abscess', 'hinchey', 'perforated diverticulum'],
    'epiglottitis': ['epiglottitis', 'supraglottitis', 'thumb sign', 'drooling', 'tripod position', 'hot potato voice'],
    'ovarian-torsion': ['ovarian torsion', 'adnexal torsion', 'twisted ovary', 'ovarian Doppler'],
    'peripartum-infection': ['chorioamnionitis', 'chorio', 'intraamniotic infection', 'endometritis', 'postpartum fever', 'maternal fever', 'septic pelvic thrombophlebitis', 'puerperal infection'],
    'fever-hub': ['fever', 'febrile', 'pyrexia', 'fever differential', 'fever workup', 'fever in adult', 'fever of unclear source', 'rigors', 'fever and rash', 'fever returned traveler'],
    'acute-cyanosis-hypoxemia-hub': ['blue patient', 'low oxygen saturation'],
    'acute-jaundice-hub': ['jaundice', 'yellow skin', 'hyperbilirubinemia'],
    'acute-kidney-injury': ['AKI', 'acute renal failure'],
    'acute-monoarthritis-hub': ['hot swollen joint', 'one swollen joint'],
    'behavior-change-hub': ['not acting right'],
    'decompensated-cirrhosis': ['cirrhosis', 'liver cirrhosis', 'end stage liver disease', 'ESLD'],
    'dental-pain-hub': ['toothache', 'dental pain', 'tooth pain'],
    'eczema-contact-dermatitis': ['eczema', 'contact dermatitis', 'atopic dermatitis'],
    'elder-mistreatment': ['elder abuse', 'elder neglect', 'elder mistreatment'],
    'esophageal-rupture': ['Boerhaave', 'esophageal perforation', 'oesophageal rupture'],
    'herpes-zoster': ['shingles', 'zoster', 'herpes zoster ophthalmicus'],
    'hip-fracture': ['broken hip', 'femoral neck fracture', 'intertrochanteric fracture'],
    'neonatal-jaundice': ['newborn jaundice', 'hyperbilirubinemia', 'yellow baby'],
    'peptic-ulcer-disease': ['PUD', 'GERD', 'gastritis', 'acid reflux', 'dyspepsia'],
    'perforated-viscus': ['perforated ulcer', 'bowel perforation', 'free air'],
    'pregnancy-liver-disease': ['cholestasis of pregnancy', 'acute fatty liver of pregnancy', 'pregnancy itch', 'liver disease in pregnancy'],
    'scabies-lice': ['scabies', 'head lice', 'pubic lice', 'crabs', 'body lice', 'pediculosis'],
    'stimulant-toxicity': ['cocaine toxicity', 'methamphetamine intoxication', 'MDMA toxicity', 'sympathomimetic toxidrome'],
    'tmj-disorder': ['jaw dislocation', 'TMJ', 'locked jaw', 'temporomandibular disorder'],
    'unilateral-facial-pain-hub': ['facial pain'],
    'urticaria': ['hives', 'urticaria', 'wheals', 'welts'],
    'vaginitis': ['vaginitis', 'vaginal discharge', 'yeast infection', 'vulvovaginitis'],
};
/** Clinical synonyms for common queries */
/** Whole queries that name a calculator, matched exactly (lower case, single spaces) so partial typing is untouched. */
export const CALCULATOR_TITLE_ALIASES = {
    'ob-calculator': ['gravida para', 'grava para', 'g p', 'gtpal', 'tpal', 'gestational age', 'gestational age calculator', 'due date', 'due date calculator', 'edd', 'edc', 'lmp', 'last menstrual period', 'how many weeks pregnant', 'weeks pregnant', 'pregnancy calculator', 'pregnancy wheel', 'ob wheel'],
};
export const CLINICAL_SYNONYMS = {
    'clonidine-toxicity': [...CONSULT_TITLE_ALIASES['clonidine-toxicity'], 'clonidine overdose child', 'guanfacine ingestion', 'naloxone for clonidine'],
    'pediatric-bradycardia': [...CONSULT_TITLE_ALIASES['pediatric-bradycardia'], 'child heart rate 50 poor perfusion', 'congenital heart block newborn'],
    'emergency-pacing': [...CONSULT_TITLE_ALIASES['emergency-pacing'], 'transvenous pacer settings', 'pacer not capturing', 'how to pace through the skin'],
    'post-lytic-bleed': ['ICH after TNK', 'post tPA bleed', 'post thrombolysis ICH', 'post thrombolysis ICB', 'ICB after TNK', 'brain bleed after tPA', 'tPA reversal', 'TNK reversal', 'lytic reversal', 'alteplase bleeding reversal', 'bleeding after thrombolysis', 'bleeding after lytics for PE', 'symptomatic ICH after alteplase', 'hemorrhagic conversion', 'post thrombolysis hemorrhage dosing', 'headache after tPA', 'neuro change after TNK', 'TNK bleed dose'],
    'lung-mass': [...CONSULT_TITLE_ALIASES['lung-mass'], 'incidental nodule on CT', 'Fleischner', 'spot on lung', 'coin lesion', 'central airway obstruction', '7 mm lung nodule on CT what follow up', 'new lung mass in smoker what to order', 'Fleischner guidelines'],
    'postpartum-psychosis': [...CONSULT_TITLE_ALIASES['postpartum-psychosis'], 'psychosis after birth', 'mania after delivery', 'intrusive thoughts of harming baby', 'postpartum depression', 'not sleeping after baby', 'manic episode', 'new mom not sleeping and saying strange things about the baby', 'can she breastfeed on lithium', 'thoughts of harming her baby'],
    'new-leukemia-lymphoma': [...CONSULT_TITLE_ALIASES['new-leukemia-lymphoma'], 'APL', 'acute promyelocytic leukemia', 'AML', 'ALL', 'mediastinal mass', 'B symptoms', 'steroids before biopsy', 'blasts on smear new patient what do I do', 'when to start ATRA', 'steroids before lymph node biopsy lymphoma'],
    'acute-lymphadenitis': [...CONSULT_TITLE_ALIASES['acute-lymphadenitis'], 'bartonella', 'suppurative lymph node', 'lymphangitis', 'red streak', 'mycobacterial adenitis', 'cervical adenitis', 'neck node', 'cat scratch azithromycin dose child', 'red streak up arm with tender node', 'child painless purple neck node for weeks'],
    'bone-metastasis': [...CONSULT_TITLE_ALIASES['bone-metastasis'], 'lytic lesion', 'bone mets', 'impending fracture', 'cancer hip pain', 'lytic lesion femur will it break', 'new lytic bone lesion no known cancer', 'mirels score'],
    'scfe': [...CONSULT_TITLE_ALIASES['scfe'], 'slipped epiphysis', 'limping child knee pain', 'obese teen hip pain', 'frog leg lateral', 'Klein line', 'teenager with knee pain and normal knee exam', 'which xray views for slipped capital femoral epiphysis', 'child 6 with limp for weeks perthes'],
    'psoas-abscess': [...CONSULT_TITLE_ALIASES['psoas-abscess'], 'psoas sign', 'fever hip pain IV drug use', 'iliacus abscess', 'deep muscle infection', 'fever flank pain pain on hip extension', 'psoas abscess empiric antibiotics', 'does a small iliopsoas abscess need drainage'],
    'superficial-vein-thrombosis': [...CONSULT_TITLE_ALIASES['superficial-vein-thrombosis'], 'tender cord', 'IV site phlebitis', 'Paget-Schroetter', 'effort thrombosis', 'PICC clot', 'suppurative thrombophlebitis', 'superficial thrombophlebitis in the leg do I anticoagulate', 'PICC line arm clot do I pull the line', 'fondaparinux dose superficial vein clot'],
    'basilar-occlusion': [...CONSULT_TITLE_ALIASES['basilar-occlusion'], 'locked-in syndrome', 'crossed signs', 'hemianopia', 'brainstem stroke', 'vertebrobasilar', 'basilar occlusion thrombectomy time window', 'cerebellar stroke getting drowsy', 'NIHSS 0 can it still be a stroke ataxia'],
    'pres': [...CONSULT_TITLE_ALIASES['pres'], 'hypertensive encephalopathy', 'cortical blindness', 'tacrolimus neurotoxicity', 'reversible posterior leukoencephalopathy', 'does a normal CT rule out PRES', 'seizure and blurred vision on tacrolimus', 'what triggers PRES'],
    'ischemic-colitis': [...CONSULT_TITLE_ALIASES['ischemic-colitis'], 'ischemic colitis', 'right colon ischemia', 'bloody diarrhea elderly', 'thumbprinting', 'ischemic colitis antibiotics', 'crampy pain then maroon stool older patient colon ischemia', 'when does colon ischemia need surgery'],
    'peds-gastroenteritis': [...CONSULT_TITLE_ALIASES['peds-gastroenteritis'], 'dehydration', 'vomiting and diarrhea child', 'oral rehydration', 'ORS', 'ondansetron child', 'how much oral rehydration for a dehydrated child', 'ondansetron dose by weight child vomiting', 'clinical dehydration scale'],
    'acute-bronchitis': [...CONSULT_TITLE_ALIASES['acute-bronchitis'], 'subacute cough', 'chronic cough', 'post-viral cough', 'ACE inhibitor cough', 'antibiotics for cough', 'does bronchitis need antibiotics', 'lisinopril cough how long to resolve'],
    'pertussis': [...CONSULT_TITLE_ALIASES['pertussis'], 'paroxysmal cough', 'inspiratory whoop', 'post-tussive vomiting', 'pertussis prophylaxis', 'bordetella', 'whooping cough azithromycin dose infant', 'who needs prophylaxis after pertussis exposure'],
    'malignant-hyperthermia': [...CONSULT_TITLE_ALIASES['malignant-hyperthermia'], 'dantrolene', 'succinylcholine rigidity', 'masseter spasm', 'rising end-tidal CO2', 'Ryanodex', 'dantrolene dose malignant hyperthermia', 'masseter spasm after succinylcholine', 'dantrolene 20 mg vial how much water'],
    'cholinergic-toxicity': [...CONSULT_TITLE_ALIASES['cholinergic-toxicity'], 'organophosphate', 'atropine pralidoxime', 'miosis bronchorrhea', 'intermediate syndrome', 'muscarinic mushroom', 'organophosphate poisoning atropine endpoint', 'pralidoxime carbamate', 'nerve agent vapor exposure discharge'],
    'brash-syndrome': [...CONSULT_TITLE_ALIASES['brash-syndrome'], 'beta blocker bradycardia kidney injury', 'verapamil hyperkalemia shock', 'diltiazem AKI bradycardia', 'brash syndrome', 'bradycardic on metoprolol with AKI and potassium 6', 'brash atropine not working what drip'],
    'heart-block': [...CONSULT_TITLE_ALIASES['heart-block'], 'Mobitz', 'Wenckebach', 'complete heart block', 'third degree block', '2:1 block', 'sinus pause', 'slow atrial fibrillation', 'mobitz 2 does it need a pacemaker', 'symptomatic bradycardia drip after atropine', 'first degree av block can they go home'],
    'etco2': [...CONSULT_TITLE_ALIASES['etco2'], 'etco2 cardiac arrest', 'etco2 cpr quality', 'etco2 rosc', 'etco2 dka', 'etco2 and dka', 'capnography dka', 'etco2 sedation', 'capnography sedation', 'etco2 tube confirmation', 'confirm endotracheal tube', 'flat capnography after intubation', 'esophageal intubation', 'oesophageal intubation', 'sustained exhaled CO2', 'etco2 pulmonary embolism', 'etco2 sepsis', 'etco2 trauma', 'etco2 asthma', 'alpha angle', 'capnography waveform', 'ETCO2 PaCO2 gap', 'dead space fraction', 'cardiogenic oscillations', 'rebreathing waveform', 'etco2 head injury', 'etco2 target 35 to 45'],
    'peds-submersion': ['drowning', 'nonfatal drowning', 'non-fatal drowning'],
    'dfsa-workup': ['sexual assault antibiotics', 'sexual assault STI treatment'],
    'atls': [...CONSULT_TITLE_ALIASES['atls'], 'hemorrhage class', 'hemorrhagic shock class', 'shock class', 'blood loss class', 'class I II III IV hemorrhage', 'Gustilo', 'Gustilo Anderson', 'open fracture grade', 'open fracture classification', 'neurogenic shock vs spinal shock', 'neurogenic vs spinal shock', 'spinal shock', 'cord syndromes', 'central cord syndrome', 'anterior cord syndrome', 'Brown-Sequard', 'ASIA grade', 'ASIA impairment scale', 'thoracotomy indications', 'who gets a thoracotomy', 'ED thoracotomy', 'resuscitative thoracotomy', 'EAST thoracotomy', 'WTA thoracotomy', 'chest tube size', 'needle decompression site', 'tension pneumothorax needle site', 'triangle of safety', 'neck zones', 'zones of the neck', 'penetrating neck hard signs', 'hard signs of vascular injury', 'arterial pressure index', 'ankle brachial index trauma', 'revised trauma score', 'RTS', 'injury severity score', 'ISS', 'shock index trauma', 'SIPA', 'permissive hypotension', 'GCS-P', 'GCS grid', 'Glasgow coma scale bands', 'pelvic binder', 'Young-Burgess', 'TXA timing', 'CRASH-2', 'massive transfusion triggers', 'critical administration threshold', 'FAST accuracy', 'eFAST sensitivity', 'tetanus prophylaxis table', 'field triage criteria', 'CDC triage', 'hypothermia in trauma', 'lethal triad', 'trauma mean arterial pressure spinal cord'],
    'pituitary-emergencies': [...CONSULT_TITLE_ALIASES['pituitary-emergencies'], 'steroids before levothyroxine', 'pituitary panel', 'desmopressin never omit', 'transsphenoidal', 'prolactinoma cabergoline CSF leak', 'incidental pituitary mass', 'apoplexy steroid dose'],
    'penile-emergencies': [...CONSULT_TITLE_ALIASES['penile-emergencies'], 'penile block', 'dorsal slit', 'lidocaine max dose penis', 'foreskin stuck', 'ring removal penis', 'amputated penis', 'urethral foreign body'],
    'autonomic-dysreflexia': [...CONSULT_TITLE_ALIASES['autonomic-dysreflexia'], 'autonomic dysreflexia next step after positioning', 'autonomic dysreflexia next step in management', 'autonomic dysreflexia blood pressure medication contraindications', 'autonomic dysreflexia management algorithm', 'quadriplegic pounding headache', 'paraplegic high blood pressure sweating', 'suprapubic catheter not draining hypertension'],
    'fpies': [...CONSULT_TITLE_ALIASES['fpies'], 'FPIES acute reaction first line treatment', 'acute FPIES first line treatment', 'severe FPIES emergency management', 'FPIES disposition and discharge criteria', 'FPIES ondansetron dose', 'FPIES vs anaphylaxis'],
    'pyloric-stenosis': [...CONSULT_TITLE_ALIASES['pyloric-stenosis'], 'pyloric stenosis electrolytes', 'pyloric ultrasound criteria', 'pyloric stenosis fluids', 'pyloric stenosis fluid bolus', 'pyloric stenosis pre-op bicarbonate', 'pyloric stenosis macrolide', 'azithromycin pyloric stenosis', 'bilious vomiting infant', 'infant vomiting after feeds hungry', 'infant projectile vomiting 4 weeks'],
    'valproate-toxicity': [...CONSULT_TITLE_ALIASES['valproate-toxicity'], 'depakote toxicity', 'valproate overdose antidote', 'depakote overdose', 'valproate hyperammonemia', 'L-carnitine valproate', 'levocarnitine'],
    'pulmonary-hypertension': [...CONSULT_TITLE_ALIASES['pulmonary-hypertension'], 'epoprostenol pump stopped', 'flolan line broken', 'pulmonary hypertension intubation', 'rv failure pressor', 'treprostinil half life', 'pulmonary hypertension do not', 'prostacyclin pump interrupted', 'pump alarm pulmonary hypertension', 'PAH pump failure', 'never stop epoprostenol', 'sildenafil nitrates contraindicated', 'intubating pulmonary hypertension'],
    'bursitis': [...CONSULT_TITLE_ALIASES['bursitis'], 'septic olecranon bursitis workup', 'prepatellar bursitis antibiotics', 'bursitis steroid injection', 'who needs bursectomy', 'bursa aspiration', 'bursal fluid analysis', 'olecranon bursitis vs septic arthritis', 'bursitis septic or aseptic'],
    'facial-swelling-hub': [...CONSULT_TITLE_ALIASES['facial-swelling-hub'], 'facial swelling differential', 'causes of facial swelling by location', 'unilateral facial swelling', 'whats causing this swollen face'],
    'mucormycosis': [...CONSULT_TITLE_ALIASES['mucormycosis'], 'mucor treatment', 'amphotericin dose mucormycosis', 'dka black nose', 'diabetic with black turbinate', 'isavuconazole mucormycosis dose', 'mucor mri or ct'],
    'sinusitis-complications': [...CONSULT_TITLE_ALIASES['sinusitis-complications'], 'sinusitis antibiotics', 'when to treat sinusitis', 'forehead swelling after sinusitis', 'sinusitis with headache and vomiting'],
    'facial-fractures': [...CONSULT_TITLE_ALIASES['facial-fractures'], 'how to drain septal hematoma', 'antibiotics for mandible fracture', 'when to repair orbital floor fracture', 'child cannot look up after eye injury'],
    'odontogenic-infection': [...CONSULT_TITLE_ALIASES['odontogenic-infection'], 'dental abscess antibiotics', 'antibiotics for tooth abscess', 'tooth abscess penicillin allergy', 'trismus dental infection'],
    'parotitis-mumps': [...CONSULT_TITLE_ALIASES['parotitis-mumps'], 'how long to isolate mumps', 'mumps swab timing', 'mumps exposure health care worker', 'pus from stensen duct', 'parotitis antibiotics'],
    'compartment-syndrome': [...CONSULT_TITLE_ALIASES['compartment-syndrome'], 'how to measure compartment pressure', 'compartment pressure needle sites', 'delta p calculator', 'diastolic minus compartment pressure', 'palpable pulses do not exclude compartment syndrome', 'is it compartment syndrome', 'fasciotomy indications', 'four compartment fasciotomy', 'compartment syndrome causes', 'compartment syndrome tibial fracture', 'cast too tight compartment syndrome'],
    'head-trauma': [...CONSULT_TITLE_ALIASES['head-trauma'], 'who needs head ct', 'blown pupil head injury', 'reverse warfarin head bleed', 'mannitol dose head injury', 'hypertonic saline head injury', 'herniation syndromes', 'uncal herniation', 'Kernohan notch', 'CRASH-3 tranexamic acid head injury', 'head injury anticoagulated CT', 'GCS calculator', 'glasgow coma scale', 'depressed skull fracture'],
    'first-trimester': [...CONSULT_TITLE_ALIASES['first-trimester'], 'pregnancy viability ultrasound criteria', 'serial hCG pregnancy loss', 'miscarriage treatment options', 'expectant miscarriage', 'mifepristone misoprostol miscarriage', 'suction aspiration miscarriage', 'D&C miscarriage', 'miscarriage recovery', 'pregnancy of unknown location'],
    'renal-colic': [...CONSULT_TITLE_ALIASES['renal-colic'], 'renal colic NSAID contraindications', 'kidney stone pain', 'refractory renal colic', 'infected obstructed stone', 'tamsulosin stone', 'when admit kidney stone', 'ureteroscopy', 'lithotripsy', 'renal colic ketorolac', 'renal colic prevention', 'forniceal rupture', 'medical expulsive therapy'],
    'bell-palsy': ['Bell palsy', "Bell's palsy", 'Bells palsy', 'Bell palsy steroid dose', 'Bell palsy prednisone', 'Bell palsy prednisolone', 'facial paralysis', 'facial weakness', 'peripheral facial palsy', 'bilateral facial palsy', 'Bell palsy eye protection', 'Bell palsy prognosis', 'Bell palsy diabetes', 'Bell palsy Lyme testing', 'Bell palsy antivirals', 'Bell palsy surgery'],
    'dress-syndrome': ['DRESS', 'DRESS syndrome', 'drug reaction with eosinophilia and systemic symptoms', 'drug reaction with eosinophilia', 'DIHS', 'drug induced hypersensitivity syndrome', 'drug rash with eosinophilia', 'DRESS steroid taper', 'RegiSCAR'],
    'lyme-disease': ['Lyme', 'borrelia', 'borreliosis', 'erythema migrans', 'bull\'s eye rash', 'bullseye rash', 'deer tick', 'blacklegged tick', 'ixodes', 'tick bite', 'tick bite prophylaxis', 'Lyme carditis', 'Lyme facial palsy', 'Lyme arthritis', 'SILC score'],
    'sudden-hearing-loss': ['sudden sensorineural hearing loss', 'SSNHL', 'sudden deafness', 'idiopathic hearing loss', 'sudden hearing loss first line treatment', 'Weber', 'Rinne', 'Rhrine', 'tuning fork', 'conductive versus sensorineural', 'blocked ear normal otoscopy', 'urgent audiometry', 'hearing loss steroids'],
    'placental-disorders': [...CONSULT_TITLE_ALIASES['placental-disorders'], 'third trimester bleeding', 'painless vaginal bleeding third trimester', 'bleeding after 20 weeks', 'antepartum hemorrhage', 'mesenchymal dysplasia'],
    'molar-pregnancy': [...CONSULT_TITLE_ALIASES['molar-pregnancy'], 'hCG over 100,000', 'very high hCG', 'very high hCG no IUP', 'hook effect', 'hook effect hCG', 'preeclampsia before 20 weeks', 'uterus large for dates', 'grape like vesicles', 'bleeding after molar pregnancy'],
    'ivf': [...CONSULT_TITLE_ALIASES['ivf'], 'egg retrieval bleeding', 'bleeding after egg retrieval', 'pain after embryo transfer', 'embryo transfer pain', 'IVF pregnancy bleeding', 'IVF ectopic', 'fertility drugs side effects', 'progesterone injection', 'PIO', 'frozen embryo transfer', 'FET', 'fresh transfer', 'luteal support', 'trigger shot', 'false positive pregnancy test hCG trigger', 'clomiphene', 'letrozole fertility', 'gonadotropins', 'Menopur', 'ganirelix', 'cetrorelix', 'ovarian torsion IVF', 'OHSS timing', 'IVF clot', 'IVF stroke'],
    'hypertrophic-cardiomyopathy': [...CONSULT_TITLE_ALIASES['hypertrophic-cardiomyopathy'], 'LVOTO', 'LVOT obstruction', 'systolic anterior motion', 'IHSS', 'septal hypertrophy', 'exertional syncope', 'HCM shock', 'HCM ECG'],
    'dialysis-complications': [...CONSULT_TITLE_ALIASES['dialysis-complications'], 'post dialysis seizure', 'dialyzer reaction', 'hemolysis dialysis', 'air embolism dialysis', 'dialysis catheter fever'],
    'hantavirus-pulmonary-syndrome': [...CONSULT_TITLE_ALIASES['hantavirus-pulmonary-syndrome'], 'deer mouse', 'rodent exposure pulmonary edema', 'rodent droppings fever short of breath'],
    'boxers-fracture': [...CONSULT_TITLE_ALIASES['boxers-fracture'], 'ulnar gutter', 'metacarpal reduction', 'punched a wall', 'punched a wall hand', 'punch injury hand'],
    'extrapyramidal-symptoms': [...CONSULT_TITLE_ALIASES['extrapyramidal-symptoms'], 'tardive dystonia', 'oculogyric crisis', 'antipsychotic movement disorders'],
    'peg-g-tube': [...CONSULT_TITLE_ALIASES['peg-g-tube'], 'PEG dislodgement', 'blocked feeding tube', 'buried bumper', 'tube fell out'],
    'calciphylaxis': [...CONSULT_TITLE_ALIASES['calciphylaxis'], 'retiform purpura', 'dialysis skin necrosis', 'sodium thiosulfate'],
    'drug-packer-stuffer': [...CONSULT_TITLE_ALIASES['drug-packer-stuffer'], 'body stuffing', 'body packing', 'packet rupture', 'swallowed drugs', 'body pusher'],
    'maoi-tyramine': ['MAOI crisis', 'MAOI hypertensive crisis drugs to avoid', 'MAO tyramine', 'tyramine reaction', 'cheese reaction', 'phenelzine', 'Nardil', 'aged cheese', 'tap beer', 'draft beer', 'monoamine oxidase inhibitor', 'phentolamine'],
    'high-pressure-injection': ['high pressure injection injury management', 'high pressure injection injury', 'high pressure hand injury', 'injection injury', 'paint gun', 'paint gun injury', 'paint sprayer injury', 'airless sprayer', 'grease gun', 'grease gun injury', 'hydraulic injection', 'hydraulic line injury', 'pressure washer injury', 'paint injection finger'],
    'alpha-gal-syndrome': ['alpha gal', 'alpha-gal', 'alphagal', 'AGS', 'red meat allergy', 'delayed anaphylaxis', 'lone star tick', 'mammalian meat allergy', 'galactose-alpha-1,3-galactose', 'pork allergy', 'beef allergy', 'nighttime anaphylaxis'],
    'psychogenic-polydipsia': ['psychogenic polydypsia', 'primary polydipsia', 'water intoxication', 'compulsive water drinking', 'water poisoning', 'polydipsia', 'excess water intake'],
    'hemorrhoids': [...CONSULT_TITLE_ALIASES['hemorrhoids'], 'thrombosed external hemorrhoid management', 'thrombosed external hemorrhoid', 'hemorrhoid excision', 'hemorrhoid vs abscess', 'hemorrhoid or perianal abscess', 'hemorrhoid banding', 'rubber band ligation hemorrhoid', 'hemorrhoids pregnancy', 'hemorrhoids in pregnancy', 'elliptical excision hemorrhoid', 'excise thrombosed hemorrhoid under local', 'hemorrhoid 72 hours', 'hemorrhoid grades', 'goligher grade', 'internal hemorrhoid grade', 'sitz bath hemorrhoid', 'nifedipine lidocaine hemorrhoid', 'strangulated hemorrhoid', 'prolapsed hemorrhoid reduction', 'hemorrhoid colonoscopy', 'hemorrhoid anticoagulation', 'dentate line'],
    'acute-keratitis': ['keratitis', 'corneal ulcer', 'contact lens infection', 'dendritic ulcer', 'HSV keratitis', 'pseudodendrite', 'herpes zoster ophthalmicus', 'photokeratitis', 'welding flash', 'Acanthamoeba keratitis', 'fungal keratitis', 'fluorescein uptake patterns'],
    'giant-cell-arteritis-pmr': [...CONSULT_TITLE_ALIASES['giant-cell-arteritis-pmr'], 'jaw claudication', 'temporal artery biopsy', 'scalp tenderness', 'girdle stiffness', 'arteritic optic neuropathy'],
    'systemic-lupus-erythematosus': [...CONSULT_TITLE_ALIASES['systemic-lupus-erythematosus'], 'flare vs infection', 'anti dsdna', 'malar rash', 'lupus pleuritis', 'lupus pericarditis', 'catastrophic antiphospholipid syndrome'],
    'systemic-vasculitis': [...CONSULT_TITLE_ALIASES['systemic-vasculitis'], 'wegener', 'churg strauss', 'henoch schonlein', 'palpable purpura', 'mononeuritis multiplex', 'cryoglobulinemia', 'takayasu', 'diffuse alveolar hemorrhage', 'anti gbm', 'rpgn'],
    'systemic-sclerosis': [...CONSULT_TITLE_ALIASES['systemic-sclerosis'], 'raynaud phenomenon', 'raynauds', 'digital ischemia', 'digital ulcers', 'scl 70', 'anti centromere', 'rna polymerase iii', 'normotensive renal crisis'],
    'antiphospholipid-syndrome': [...CONSULT_TITLE_ALIASES['antiphospholipid-syndrome'], 'recurrent thrombosis', 'recurrent pregnancy loss', 'anticardiolipin', 'triple positive'],
    'inflammatory-myopathies': [...CONSULT_TITLE_ALIASES['inflammatory-myopathies'], 'gottron papules', 'heliotrope rash', 'anti hmgcr', 'anti mda5', 'anti jo 1', 'mechanics hands', 'myositis antibodies', 'imnm', 'amyopathic dermatomyositis', 'statin associated autoimmune myopathy'],
    'rheumatoid-arthritis': [...CONSULT_TITLE_ALIASES['rheumatoid-arthritis'], 'methotrexate toxicity', 'dmard', 'atlantoaxial instability', 'cricoarytenoid arthritis', 'anti ccp'],
    'radiculopathies': [...CONSULT_TITLE_ALIASES['radiculopathies'], 'pinched nerve', 'nerve root localization'],
    'primary-care-screening': ['health screening', 'ED health screening', 'primary care screening', 'vaccine', 'vaccines', 'CDC vaccines all ages', 'childhood immunization', 'vaccine calculator', 'catch up vaccines', 'preventive care', 'health maintenance', 'screening guidelines', 'USPSTF', 'what is my patient due for', 'vaccines due', 'adult immunization schedule', 'cancer screening', 'colonoscopy age', 'mammogram age', 'pap smear interval', 'lung cancer screening', 'PSA screening', 'no primary care', 'safety net', 'wellness visit'],
    'decompression-sickness': ['decompression illness', 'DCS', 'DCI', 'scuba diving', 'diving injury', 'diver', 'bends', 'caisson disease', 'rapid ascent', 'fast ascent', 'spinal decompression sickness', 'arterial gas embolism', 'recompression', 'hyperbaric oxygen', 'weakness urinary retention after scuba'],
    'thyroid': ['myxedema coma', 'myxoedema coma', 'decompensated hypothyroidism'],
    'paracentesis': ['sbp', 'spontaneous bacterial peritonitis', 'infected ascites', 'cirrhosis fever', 'sbp albumin'],
    'onc-drug-side-effects': ['chemo side effects', 'chemo side-effects', 'chemotherapy side effects', 'oncology drugs', 'oncology drug side effects', 'cancer drug', 'cancer drugs', 'cancer drug side effects', 'immunotherapy side effects', 'drug toxicity cancer'],
    'oncological-emergencies': ['neutropenia', 'neutropenic', 'chemo', 'chemotherapy', 'anc', 'absolute neutrophil count'],
    'opioid-toxicity': ['opioid overdose', 'opiate overdose', 'heroin overdose', 'fentanyl overdose', 'narcan', 'oxycodone overdose'],
    'sedative-hypnotic-toxicity': ['benzo overdose', 'benzodiazepine overdose', 'xanax overdose', 'barbiturate overdose', 'ghb', 'zolpidem overdose'],
    'anticholinergic-toxicity': ['benadryl overdose', 'diphenhydramine overdose', 'anticholinergic delirium', 'jimson weed', 'antimuscarinic'],
    'alcohol-intoxication': ['drunk', 'intoxicated', 'etoh intoxication', 'ethanol intoxication', 'alcohol poisoning', 'acute alcohol'],
    'wernicke-encephalopathy': ['wernicke korsakoff', 'thiamine deficiency', 'korsakoff'],
    'hepatic-encephalopathy': ['ammonia', 'asterixis', 'cirrhosis confusion', 'hyperammonemia'],
    'hypercapnic-respiratory-failure': ['co2 narcosis', 'hypercapnia', 'hypercarbia', 'co2 retention', 'carbon dioxide retention'],
    'brain-abscess': ['cerebral abscess', 'intracranial abscess'],
    'autoimmune-encephalitis': ['nmda encephalitis', 'anti nmda receptor encephalitis', 'limbic encephalitis'],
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
    'anemia-workup': [...CONSULT_TITLE_ALIASES['anemia-workup']],
    'thrombocytopenia': ['low platelets', 'platelets low', 'platelet count', 'thrombocytopaenia', 'petechiae', 'purpura', 'mucosal bleeding', 'itp', 'immune thrombocytopenia', 'ttp', 'thrombotic thrombocytopenic purpura', 'tma', 'thrombotic microangiopathy', 'schistocytes', 'plasmic', 'dic', 'disseminated intravascular coagulation', 'hit', 'heparin induced thrombocytopenia', '4ts', 'platelet transfusion', 'drug induced thrombocytopenia', 'pseudothrombocytopenia', 'hellp', 'acute leukemia', 'marrow failure'],
    'unilateral-facial-pain-hub': ['facial pain-unilateral', 'facial pain unilateral', 'facial pain', 'unilateral facial pain', 'face pain', 'jaw pain', 'cheek pain', 'temple pain', 'orbital pain', 'eye pain', 'trigeminal neuralgia', 'tic douloureux', 'cluster headache', 'tac', 'trigeminal autonomic cephalalgia', 'dental pain', 'tooth pain', 'odontogenic infection', 'sinus pain', 'rhinosinusitis', 'zoster', 'hzo', 'herpes zoster ophthalmicus', 'ramsay hunt', 'tmj', 'temporal arteritis', 'giant cell arteritis', 'gca', 'carotid dissection', 'vertebral dissection', 'horner', 'red eye', 'aacg', 'one sided face pain', 'TMJ', 'shingles on face', 'one sided face pain differential', 'facial pain can\'t miss'],
    'dental-extraction-complications': ['dental extraction', 'tooth extraction', 'post extraction', 'post-extraction', 'post extraction bleeding', 'socket bleeding', 'dry socket', 'alveolar osteitis', 'oral bleeding', 'post extraction infection', 'odontogenic infection', 'gelfoam', 'surgicel', 'tranexamic acid', 'txa', 'tea bag', 'oroantral communication', 'sinus communication', 'dental box', 'extraction complications'],
    'syncope': ['passed out', 'fainted', 'loss of consciousness', 'loc'],
    'meningitis': ['meningeal', 'lumbar puncture', 'lp', 'csf'],
    'nat-screening': ['sentinel injury', 'sentinel injuries'],
    'syphilis': ['neurosyphilis', 'treponemal', 'rpr', 'vdrl'],
    'status-epilepticus': ['seizure', 'convulsion', 'epilepsy', 'benzodiazepine'],
    'endophthalmitis': [...CONSULT_TITLE_ALIASES['endophthalmitis']],
    'retinal-detachment': [...CONSULT_TITLE_ALIASES['retinal-detachment']],
    'anterior-uveitis': [...CONSULT_TITLE_ALIASES['anterior-uveitis']],
    'hyphema': [...CONSULT_TITLE_ALIASES['hyphema']],
    'febrile-neutropenia': [...CONSULT_TITLE_ALIASES['febrile-neutropenia']],
    'spinal-epidural-abscess': [...CONSULT_TITLE_ALIASES['spinal-epidural-abscess']],
    'cellulitis': [...CONSULT_TITLE_ALIASES['cellulitis']],
    'influenza-covid': [...CONSULT_TITLE_ALIASES['influenza-covid']],
    'tickborne-rickettsial': [...CONSULT_TITLE_ALIASES['tickborne-rickettsial']],
    'diverticulitis': [...CONSULT_TITLE_ALIASES['diverticulitis']],
    'epiglottitis': [...CONSULT_TITLE_ALIASES['epiglottitis']],
    'ovarian-torsion': [...CONSULT_TITLE_ALIASES['ovarian-torsion']],
    'peripartum-infection': [...CONSULT_TITLE_ALIASES['peripartum-infection']],
    'fever-hub': [...CONSULT_TITLE_ALIASES['fever-hub']],
    'acute-cyanosis-hypoxemia-hub': [...CONSULT_TITLE_ALIASES['acute-cyanosis-hypoxemia-hub'], 'cyanosis', 'hypoxemia', 'hypoxia', 'saturation gap', 'patient is blue with low sats what do I check'],
    'acute-jaundice-hub': [...CONSULT_TITLE_ALIASES['acute-jaundice-hub'], 'yellow eyes', 'scleral icterus', 'high bilirubin', 'adult with yellow eyes what is the differential'],
    'acute-kidney-injury': [...CONSULT_TITLE_ALIASES['acute-kidney-injury'], 'creatinine up', 'low urine output', 'oliguria', 'anuria', 'KDIGO', 'urgent dialysis', 'creatinine doubled what stage', 'AKI when to dialyze', 'new renal failure in the elderly'],
    'acute-monoarthritis-hub': [...CONSULT_TITLE_ALIASES['acute-monoarthritis-hub'], 'monoarthritis', 'hot joint', 'swollen knee', 'septic joint', 'one hot swollen joint where do I start'],
    'behavior-change-hub': [...CONSULT_TITLE_ALIASES['behavior-change-hub'], 'acting strange', 'new behavior change', 'medical clearance', 'new agitation', 'not acting right differential', 'medical causes of new behavior change'],
    'decompensated-cirrhosis': [...CONSULT_TITLE_ALIASES['decompensated-cirrhosis'], 'ascites', 'hepatorenal syndrome', 'HRS', 'MELD', 'Child-Pugh', 'cirrhotic', 'jaundice with ascites', 'cirrhotic with rising creatinine', 'hepatorenal syndrome treatment', 'do I need FFP before paracentesis in cirrhosis'],
    'dental-pain-hub': [...CONSULT_TITLE_ALIASES['dental-pain-hub'], 'jaw pain', 'gum swelling', 'tooth abscess', 'toothache with facial swelling what can\'t I miss'],
    'dysuria-hub': ['burning urination', 'painful urination', 'burning when peeing with flank pain'],
    'eczema-contact-dermatitis': [...CONSULT_TITLE_ALIASES['eczema-contact-dermatitis'], 'eczema herpeticum', 'poison ivy', 'poison oak', 'erythroderma', 'topical steroid potency', 'fingertip unit', 'infected eczema', 'itchy rash', 'eczema herpeticum acyclovir dose', 'poison ivy prednisone taper', 'which topical steroid for the face'],
    'elder-mistreatment': [...CONSULT_TITLE_ALIASES['elder-mistreatment'], 'adult protective services', 'APS report', 'caregiver abuse', 'self-neglect', 'vulnerable adult', 'EASI', 'financial exploitation', 'nursing home abuse', 'how do I report elder abuse in Texas', 'elder abuse screening questions', 'bruises on an elderly patient caregiver neglect'],
    'esophageal-rupture': [...CONSULT_TITLE_ALIASES['esophageal-rupture'], 'mediastinitis', 'pneumomediastinum', 'chest pain after vomiting', 'Mackler triad', 'chest pain after forceful vomiting', 'nonoperative criteria esophageal perforation'],
    'herpes-zoster': [...CONSULT_TITLE_ALIASES['herpes-zoster'], 'dermatomal rash', 'VZV', 'postherpetic neuralgia', 'Hutchinson sign', 'chickenpox exposure', 'disseminated zoster', 'shingles valacyclovir dose kidney', 'does shingles need airborne precautions', 'shingles more than 72 hours still treat'],
    'hip-fracture': [...CONSULT_TITLE_ALIASES['hip-fracture'], 'occult hip fracture', 'fascia iliaca', 'femoral nerve block', 'elderly fall cannot walk', 'subtrochanteric', 'atypical femur fracture', 'hip xray normal but cannot walk', 'femoral nerve block dose hip fracture', 'hip fracture on eliquis surgery delay'],
    'neonatal-jaundice': [...CONSULT_TITLE_ALIASES['neonatal-jaundice'], 'bilirubin', 'phototherapy', 'exchange transfusion', 'kernicterus', 'biliary atresia', 'pale stool', 'yellow newborn when to start phototherapy', '3 week old jaundiced with pale stool'],
    'nonspecific-unwell-elderly-hub': ['not himself', 'off legs', 'weak elderly', 'elderly patient just not right'],
    'peptic-ulcer-disease': [...CONSULT_TITLE_ALIASES['peptic-ulcer-disease'], 'heartburn', 'epigastric burning', 'stomach ulcer', 'NSAID gastropathy', 'indigestion', 'heartburn discharge PPI how long', 'dyspepsia age 60 endoscopy', 'perforated ulcer antibiotics'],
    'perforated-viscus': [...CONSULT_TITLE_ALIASES['perforated-viscus'], 'pneumoperitoneum', 'perforated peptic ulcer', 'colonoscopy perforation', 'rigid abdomen', 'free air under the diaphragm what next', 'antibiotics for perforated ulcer'],
    'pregnancy-liver-disease': [...CONSULT_TITLE_ALIASES['pregnancy-liver-disease'], 'bile acids', 'AFLP', 'ICP', 'Swansea criteria', 'jaundice in pregnancy', 'ursodiol', 'itching palms soles pregnant', 'pregnant itching palms and soles bile acids when to deliver', 'third trimester vomiting jaundice low glucose pregnancy'],
    'scabies-lice': [...CONSULT_TITLE_ALIASES['scabies-lice'], 'nits', 'burrows', 'night itch', 'crusted scabies', 'Norwegian scabies', 'permethrin', 'ivermectin', 'ivermectin dose for scabies', 'head lice treatment in a toddler', 'crusted scabies regimen'],
    'stimulant-toxicity': [...CONSULT_TITLE_ALIASES['stimulant-toxicity'], 'meth', 'ecstasy', 'molly', 'bath salts', 'cathinone', 'crack', 'cocaine chest pain', 'cocaine chest pain how long to observe', 'meth overdose temperature 41'],
    'tmj-disorder': [...CONSULT_TITLE_ALIASES['tmj-disorder'], 'jaw stuck open', 'clicking jaw', 'syringe technique', 'wrist pivot', 'mandible dislocation', 'trismus', 'bruxism', 'jaw stuck open how to reduce', 'syringe technique jaw dislocation', 'after jaw reduction instructions'],
    'urticaria': [...CONSULT_TITLE_ALIASES['urticaria'], 'allergic rash', 'itchy welts', 'serum sickness-like reaction', 'urticarial vasculitis', 'acute hives treatment dose', 'do hives need steroids', 'hives in pregnancy which antihistamine'],
    'vaginitis': [...CONSULT_TITLE_ALIASES['vaginitis'], 'vaginal itching', 'vaginal odor', 'candidiasis', 'bacterial vaginosis', 'trichomonas', 'clue cells', 'wet mount', 'prepubertal discharge', 'atrophic vaginitis', 'pregnant with a yeast infection can I give fluconazole', 'vaginal discharge pH above 4.5 clue cells'],
};
// A consult's alternative names must reach question search too, not only the Home title lookup.
// Consults with their own list above already choose what it holds.
for (const [id, names] of Object.entries(CONSULT_TITLE_ALIASES))
    CLINICAL_SYNONYMS[id] ?? (CLINICAL_SYNONYMS[id] = [...names]);
/** Drug synonyms */
export const DRUG_SYNONYMS = {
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
// Distinguish survivor assessment and disposition from active cardiac arrest.
const NONFATAL_SUBMERSION = new Set([
    'submersion-asymptomatic', 'submersion-observation-ed', 'submersion-observation-admit',
    'submersion-resp-treatment', 'submersion-icu-monitoring', 'submersion-disposition-critical',
]);
const EPN_SEARCH_WORDS = {
    'uti-epn': ['EPN', 'gas in kidney', 'gas in kidney on CT', 'kidney gas', 'renal gas', 'renal gas diabetic'],
    'uti-epn-ct': ['Huang Tseng classification', 'Wan classification'],
    'uti-epn-treat': ['emphysematous pyelonephritis treatment', 'EPN treatment', 'percutaneous drainage kidney infection'],
    'uti-gas-mimics': ['emphysematous cystitis', 'emphysematous pyelitis', 'gas in bladder', 'gas in bladder wall'],
};
/** Standard bedside abbreviations, added to any page that spells out the long form. */
function standardAbbreviations(text) {
    const out = [];
    if (/right lower quadrant/i.test(text))
        out.push('RLQ');
    if (/electrolyte/i.test(text))
        out.push('lytes');
    if (/\bLPs?\b/.test(text))
        out.push('lumbar puncture');
    if (/intramuscular/i.test(text) || /\bIM\b/.test(text))
        out.push('IM', 'intramuscular');
    return out;
}
/**
 * A card that says "start" also answers to "starting" ("starting dose", "starting rate").
 * Scoped to questions that type the word, so no other question's ranking or word weights move.
 */
function startingForm(text) {
    return /\bstart\b/i.test(text) ? { keywords: ['starting'], whenAny: ['starting'] } : undefined;
}
/**
 * A push-dose card is also asked for as a "bolus" dose. Scoped to questions that type the word,
 * so no other question's ranking or word weights move.
 */
function bolusForm(title, other) {
    if (!/\bpush[- ]dose\b/i.test(title))
        return other;
    return { keywords: [...(other?.keywords ?? []), 'bolus'], whenAny: [...(other?.whenAny ?? []), 'bolus'] };
}
/**
 * "Bitten" and "stung" are how a patient with a bite, sting or envenomation is described: a card that
 * says bite or sting, or is titled as an envenomation, answers to them. Scoped to questions that type
 * the word, so no other question's ranking or word weights move.
 */
function injuryForms(title, text, other) {
    const envenomation = /\benvenomation\b/i.test(title);
    const forms = [];
    if (envenomation || /\bbites?\b/i.test(title + ' ' + text))
        forms.push('bitten');
    if (envenomation || /\bstings?\b/i.test(title + ' ' + text))
        forms.push('stung');
    if (!forms.length)
        return other;
    return { ...other, keywords: [...(other?.keywords ?? []), ...forms], whenAny: [...(other?.whenAny ?? []), ...forms] };
}
/** Carry the same vocabulary into offline Home search and exported search replays. */
export function withSearchVocabulary(input) {
    const searchTerms = {};
    const bloodstreamTerms = ['meningococcemia', 'meningococcaemia'];
    const contactTerms = { scoped: {
            keywords: bloodstreamTerms,
            whenAny: ['prophylaxis', 'chemoprophylaxis', 'PEP', 'exposure', 'contact'],
        } };
    // Acute renal failure is the older standard name for acute kidney injury: every card of such a consult answers to it.
    const akiConsults = new Set(input.consults.filter(c => /acute kidney injury/i.test(c.title)).map(c => c.id));
    for (const n of input.nodes) {
        const keywords = [];
        if (akiConsults.has(n.treeId))
            keywords.push('acute renal failure');
        if (n.treeId === 'peds-submersion' && NONFATAL_SUBMERSION.has(n.id))
            keywords.push('nonfatal drowning');
        // The bedside words for the AFib oral step: none of them is how the card itself is written.
        if (n.treeId === 'afib-rvr' && n.id === 'afib-oral-preserved')
            keywords.push('oral load', 'IV to PO', 'drip to oral', 'oral diltiazem', 'oral metoprolol', 'AFib RVR PO');
        // Post-assault STI prophylaxis, by the words typed at the bedside.
        if ((n.treeId === 'dfsa-workup' && n.id === 'dfsa-sti-prophylaxis') || (n.treeId === 'sti-comprehensive' && n.id === 'sti-sexual-assault'))
            keywords.push('sexual assault antibiotics', 'sexual assault STI treatment');
        const text = [n.title, n.summary, n.body, n.recommendation].join(' ');
        // Emphysematous pyelonephritis, by the words typed with the CT open: none of them is how the card titles are written.
        if (n.treeId === 'adult-uti' && EPN_SEARCH_WORDS[n.id])
            keywords.push(...EPN_SEARCH_WORDS[n.id]);
        // Question search only: a plain "snowstorm" keeps opening the eye page it opens today.
        // Expand standalone abbreviations across conditions, keeping the named condition in the question.
        if (/\bBP\b/.test(text))
            keywords.push('blood pressure');
        // PJP and Pneumocystis pneumonia are the two standard names; PCP is the older abbreviation still typed at the bedside.
        if (/\bPJP\b|pneumocystis/i.test(n.title + ' ' + n.summary))
            keywords.push('PCP', 'Pneumocystis pneumonia');
        // Red man syndrome, vancomycin flushing syndrome and vancomycin infusion reaction are the same condition.
        if (/red man syndrome|vancomycin flushing syndrome|vancomycin infusion reaction/i.test(text)) {
            keywords.push('red man syndrome', 'vancomycin flushing syndrome', 'vancomycin infusion reaction');
        }
        keywords.push(...standardAbbreviations(text));
        const moduleTerms = /meningococcal sepsis/i.test(text) && /Waterhouse.Friderichsen/i.test(text)
            ? bloodstreamTerms : undefined;
        const scoped = injuryForms(n.title, text, moduleTerms ? { moduleTerms, whenAny: ['complication', 'sequela', 'sequelae'] } : bolusForm(n.title, startingForm(text)));
        if (keywords.length || scoped)
            searchTerms[`node:${n.treeId}/${n.id}`] = { keywords, scoped };
    }
    // Keep sibling prophylaxis sections for other organisms distinct.
    for (const p of input.pages ?? []) {
        if (/prophylaxis/i.test(p.t) && /\b(meningococcal|meningitidis)\b/i.test(p.t + ' ' + p.s)) {
            searchTerms[`info:page:${p.p}`] = contactTerms;
        }
    }
    for (const section of input.info) {
        // Question search only: a plain "snowstorm" keeps opening the eye page it opens today.
        if (section.p === 'molar-us' && section.a === 'trick-cluster-of-cysts')
            searchTerms[`info:${section.p}#${section.a}`] = { keywords: ['snowstorm ultrasound uterus'] };
        const abbrevs = standardAbbreviations(section.h + ' ' + section.t);
        if (abbrevs.length) {
            const key = `info:${section.p}#${section.a}`;
            searchTerms[key] = { ...searchTerms[key], keywords: [...(searchTerms[key]?.keywords ?? []), ...abbrevs] };
        }
        if (/prophylaxis/i.test(section.h) && /\b(meningococcal|meningitidis)\b/i.test(section.h)) {
            searchTerms[`info:${section.p}#${section.a}`] = contactTerms;
        }
        const forms = injuryForms(section.h, section.t, bolusForm(section.h, startingForm(section.h + ' ' + section.t)));
        const key = `info:${section.p}#${section.a}`;
        if (forms && !searchTerms[key]?.scoped)
            searchTerms[key] = { ...searchTerms[key], scoped: forms };
    }
    searchTerms['calc:ob-calculator'] = { keywords: CALCULATOR_TITLE_ALIASES['ob-calculator'] };
    // Re-expansion pulmonary edema: typed with and without the hyphen, and by what was just done to the chest.
    searchTerms['info:page:reexpansion-pulmonary-edema'] = { keywords: [
            'reexpansion', 're-expansion', 'RPE', 'first line treatment', 'cough after chest tube', 'hypoxia after chest tube',
            'frothy sputum after chest tube',
        ] };
    return { ...input, searchTerms };
}
