// MedKitt - Abnormal Bleeding / Bruising Hub
// Sick check, can't-miss list, sorting questions, grouped differential, workup,
// and a consult link or first steps for every diagnosis. Nothing is ranked.
export const ABNORMAL_BLEEDING_BRUISING_HUB_CRITICAL_ACTIONS = [
    { text: 'Fever with a non-blanching rash in an ill patient: treat as meningococcal disease and do not wait for results', nodeId: 'abb-start' },
    { text: 'Known hemophilia with a suspected bleed: give factor before any test or scan', nodeId: 'abb-start' },
    { text: 'Drowsy, weak on one side, or a head injury on a blood thinner: CT head now', nodeId: 'abb-start' },
    { text: 'Coughing up blood with breathlessness, chest pain or a fast heart rate: think pulmonary embolism; the deciding test is CT pulmonary angiography', nodeId: 'abb-workup' },
    { text: 'Large-volume hemoptysis: airway first, then CT angiography of the chest, and call interventional radiology', nodeId: 'abb-workup' },
    { text: 'Suspected TTP: draw ADAMTS13 before plasma, and do not wait for the result to treat', nodeId: 'abb-workup' },
    { text: 'Suspected acute promyelocytic leukemia: call hematology and start ATRA on suspicion', nodeId: 'abb-workup' },
    { text: 'Heavy vaginal bleeding days or weeks after delivery: pelvic exam and pelvic ultrasound for retained tissue', nodeId: 'abb-workup' },
    { text: 'Do not discharge an infant with an unexplained bruise', nodeId: 'abb-negative' },
];
export const ABNORMAL_BLEEDING_BRUISING_HUB_NODES = [
    // ---------------------------------------------------------------------
    // MODULE 1 - SICK CHECK
    // ---------------------------------------------------------------------
    {
        id: 'abb-start',
        type: 'info',
        module: 1,
        title: 'Abnormal Bleeding / Bruising: Sick Check First',
        body: `**Sick check**
Check airway, breathing, circulation and mental status. A seriously unwell patient with petechiae or purpura needs urgent assessment and management for sepsis. [3]

**Heavy bleeding or shock:** press on open wounds, and use a tourniquet for life-threatening bleeding from an open limb injury. [10] Open [Massive Transfusion Protocol](#/tree/massive-transfusion); after an injury, also open [ATLS: Trauma Survey](#/tree/atls).

**Drowsy, weak on one side, or a head injury on a blood thinner:** CT head now. [9][10][87] In known hemophilia, give factor first. [13][14] Open [Head Trauma](#/tree/head-trauma) after an injury or [Intracerebral Hemorrhage](#/tree/ich) without one, and [Anticoagulant Reversal](#/tree/anticoag-reversal) if on a blood thinner.

**DO NOT MISS**
- **Meningococcal disease** — Clue: fever with a non-blanching rash, above all purpura in an ill-looking patient · Rule out: blood culture and meningococcal PCR; take the blood culture if it causes no delay, then give antibiotics at once without waiting for results [1][2][3][56]. Shock or sepsis: [Sepsis](#/tree/sepsis); headache or neck stiffness: [Meningitis](#/tree/meningitis)
- **Disseminated intravascular coagulation** — Clue: bleeding or organ failure in a patient with sepsis, cancer, trauma or a pregnancy complication · Rule out: platelets, PT, fibrinogen and D-dimer scored with the ISTH DIC score, then repeated [4][5] [Consult](#/tree/dic)
- **Thrombotic thrombocytopenic purpura** — Clue: low platelets with hemolytic anemia, with or without neurologic signs · Rule out: blood film for schistocytes and an ADAMTS13 level drawn before plasma; do not wait for the result to treat [6][7] [Consult](#/tree/ttp)
- **Acute promyelocytic leukemia** — Clue: new bleeding with cytopenias, or with low fibrinogen · Rule out: blood film for abnormal promyelocytes, then PML-RARA testing; call hematology and start ATRA on suspicion [8] [Consult](#/tree/oncological-emergencies) · [New leukemia or lymphoma](#/tree/new-leukemia-lymphoma)
- **Anticoagulant-associated major bleeding** — Clue: any bleeding, head injury or new headache in a patient taking an anticoagulant · Rule out: PT/INR, anti-Xa and thrombin time, plus imaging of the suspected site [9][10] [Consult](#/tree/anticoag-reversal)
- **Immune thrombocytopenia with severe bleeding** — Clue: petechiae or purpura with an isolated low platelet count; headache or mucosal bleeding means danger · Rule out: CBC and a reviewed blood film with no other cause; CT head for headache or neurologic signs [11][12] [Consult](#/tree/thrombocytopenia)
- **Hemophilia with acute bleeding** — Clue: soft tissue hematoma, joint or muscle bleed, or a head injury in known hemophilia · Rule out: factor VIII and IX activity in a new case; in known hemophilia give factor before any test or scan [13][14] [Consult](#/tree/hemophilia)
- **Acquired hemophilia A** — Clue: new subcutaneous hematomas with an unexplained long aPTT, often in an older or postpartum adult · Rule out: factor VIII activity and an inhibitor level [15] [Consult](#/tree/hemophilia)
- **Child physical abuse** — Clue: any bruise in an infant under 5 months, a patterned bruise, or in a child under 4 years a bruise on the torso, ear, neck, frenulum, angle of jaw, cheek, eyelid or subconjunctiva · Rule out: skeletal survey in young children, neuroimaging in young infants, bleeding tests and a child protection review [16][24][42][57] [Consult](#/tree/nat-screening)
- **Vitamin K deficiency bleeding** — Clue: bruising, bleeding or a drowsy breastfed infant with no vitamin K at birth, or with cholestasis · Rule out: a very long PT that corrects after vitamin K; brain imaging for intracranial bleeding [17] [Consult](#/tree/vkdb)
- **Rocky Mountain spotted fever** — Clue: fever and headache in tick season, then a petechial rash that may reach the palms and soles · Rule out: paired rickettsial IFA titers; an early negative test does not exclude it; start doxycycline on suspicion at any age, including young children, do not wait for laboratory confirmation [21][58] [Work it up](#/node/abb-ddx)
- **Malaria** — Clue: fever after travel to a malaria area; severe disease can cause bleeding and jaundice · Rule out: blood smear for malaria at once [101] [Consult](#/tree/malaria)
- **Acute leukemia** — Clue: petechiae or bruising with pallor, bone pain, fever, weight loss or more than one cell line low · Rule out: CBC and a reviewed blood film for blasts; call hematology [3][56] [Consult](#/tree/oncological-emergencies) · [New leukemia or lymphoma](#/tree/new-leukemia-lymphoma)
- **Ectopic pregnancy** — Clue: vaginal bleeding or abdominal pain in anyone who could be pregnant · Rule out: pregnancy test and transvaginal ultrasound [61][121]; a positive test with no pregnancy seen in the uterus does not rule it out. Free fluid in Morison's pouch on bedside ultrasound: call gynecology for surgery now [122] [Consult](#/tree/first-trimester)
- **Hemolytic uremic syndrome** — Clue: pallor and low urine output after bloody diarrhea, most often in a child · Rule out: CBC, film for schistocytes, creatinine and stool Shiga toxin [31][32][33] [Consult](#/tree/peds-stec-hus)
- **HELLP syndrome** — Clue: pregnant or postpartum with upper abdominal pain, high blood pressure or headache · Rule out: platelets, AST, ALT, LDH and blood film [30] [Consult](#/tree/htn-pregnancy)
- **Bleeding into the psoas or retroperitoneum** — Clue: abdominal, hip, leg or back pain with no injury, most often on a blood thinner · Rule out: CT of the abdomen and pelvis [62] [Consult](#/tree/anticoag-reversal). Age over 60 or known aneurysm, with or without a blood thinner: think ruptured abdominal aortic aneurysm; bedside aortic ultrasound now, and call vascular surgery [117]: [Aortic Aneurysm](#/tree/aortic-aneurysm)
- **Long-acting anticoagulant rodenticide poisoning** — Clue: unexplained bleeding with a very high INR and no warfarin, or synthetic cannabinoid use · Rule out: a normal INR makes it unlikely, but repeat it after a recent ingestion; confirm with a brodifacoum level [22] [Anticoagulant Reversal](#/tree/anticoag-reversal)
- **Gastrointestinal bleeding** — Clue: vomiting blood, black stool or blood from the rectum · Rule out: rectal exam and hemoglobin, then endoscopy [50][51]; severe abdominal pain can be mesenteric ischemia and needs CT angiography [116]. Known or suspected cirrhosis: start a vasoactive drug and antibiotics as soon as possible [115] [Consult](#/tree/gi-bleed-hub)
- **Pulmonary embolism** — Clue: coughing up blood, often only a little, with pleuritic chest pain, breathlessness, a heart rate over 100, a swollen leg or another risk factor for clots [103][104][106] · Rule out: Wells score, with 3 points if PE is the leading diagnosis. More than 4 points: CT pulmonary angiography now. 4 or less: D-dimer, then CT pulmonary angiography if it is positive [103][105]. A normal chest X-ray does not exclude it [104] [Consult](#/tree/pe-treatment). Pregnant: [PE in Pregnancy](#/tree/pe-pregnancy)
- **Large-volume hemoptysis** — Clue: coughing up a large amount of blood, or any amount with trouble breathing · Rule out: control the airway first, then chest X-ray and CT angiography of the chest; call interventional radiology for bronchial artery embolization [107][108]. Thoracic aortic aneurysm or past repair: think of a fistula from the aorta and call vascular surgery [109] [Consult](#/tree/massive-hemoptysis)
- **Assault, partner violence or elder abuse** — Clue: patterned, hidden or different-aged bruises, a story that does not fit, or a fearful patient · Rule out: private interview and a full skin exam; image head and neck if strangled [44][45] [Work it up](#/node/abb-ddx)
- **Aortoenteric fistula** — Clue: gastrointestinal bleeding in a patient with an aortic graft or past aortic repair · Rule out: CT angiography of the abdomen and pelvis; a normal scan does not exclude it, so call vascular surgery [63]. Thoracic aneurysm or past thoracic repair: it can open into the esophagus [109]: add CT angiography of the chest [Consult](#/tree/gi-bleed-hub)
- **Placenta previa** — Clue: vaginal bleeding in the second half of pregnancy, often painless · Rule out: ultrasound through the abdomen, then transvaginal, for the placental site [123]; no vaginal exam until the site is known; call obstetrics [65]. Bleeding at rupture of membranes with an abnormal fetal heart rate can be vasa previa and needs an urgent cesarean [124] [Consult](#/tree/vaginal-bleeding-hub)
- **Acute liver failure** — Clue: new confusion with bruising or bleeding in a patient with no known liver disease · Rule out: INR, liver tests and acetaminophen level [68][69]. Acetaminophen overdose known or possible: [Acetaminophen Overdose](#/tree/acetaminophen); other or unknown cause: [Hepatitis / Elevated Liver Enzymes](#/tree/hepatitis)
- **Infective endocarditis** — Clue: purpura with fever and a heart murmur or known valve disease; it can look like IgA vasculitis · Rule out: blood cultures and echocardiography [70][71] [Consult](#/tree/infectious-endocarditis)
- **Necrotizing soft tissue infection** — Clue: blood-filled blisters over a red, swollen, painful area · Rule out: call surgery on suspicion; imaging must not delay it [72][73] [Consult](#/tree/necrotizing-fasciitis)
- **Placental abruption** — Clue: vaginal bleeding or abdominal pain in the second half of pregnancy; some patients have neither · Rule out: fetal heart rate monitoring and obstetric review; a normal ultrasound does not exclude it [74]. Past cesarean or uterine surgery with sudden pain: think uterine rupture and call obstetrics now [125]. After an injury: [Pregnancy in Trauma](#/tree/pregnancy-trauma); no injury: [Vaginal Bleeding Hub](#/tree/vaginal-bleeding-hub)
- **Postpartum hemorrhage** — Clue: heavy vaginal bleeding after a recent delivery, on the day or weeks later · Rule out: in the first 24 hours, check for poor uterine tone, a genital tract tear, retained placenta and a clotting problem [75]; after 24 hours, pelvic exam and pelvic ultrasound for retained tissue [83][84], and check for fever and a tender uterus [Consult](#/tree/pph). Sudden collapse in labor or just after delivery: [Amniotic Fluid Embolism](#/tree/afe) [126]
- **Bleeding in or around the brain or spinal cord** — Clue: headache, vomiting, drowsiness, seizure, weakness on one side or a head injury, above all on a blood thinner; or back pain with new leg weakness · Rule out: CT head now; after a sudden severe headache, a normal CT done more than 6 hours from onset does not exclude subarachnoid hemorrhage [119], so lumbar puncture is the next test; MRI of the spine and a call to neurosurgery for new leg weakness [9][10][86][87][88]. After an injury: [Head Trauma](#/tree/head-trauma); no injury: [Intracerebral Hemorrhage](#/tree/ich); sudden severe headache: [Subarachnoid Hemorrhage](#/tree/sah); leg weakness: [cord compression, in Acute Transverse Myelitis](#/tree/transverse-myelitis)
- **Hematoma threatening the airway** — Clue: neck pain, pressure or swelling, trouble swallowing or trouble breathing after neck surgery or a neck injury, or on a blood thinner [111][112] · Rule out: a bedside diagnosis; give oxygen and call anesthesia, ENT and surgery now; after neck surgery with a failing airway, open the wound at the bedside before intubation [77]. After neck surgery: [Complications](#/tree/surgical-complications); after an injury: [Neck Trauma](#/tree/neck-trauma); on a blood thinner: [Anticoagulant Reversal](#/tree/anticoag-reversal)
- **Carotid blowout** — Clue: bleeding from the mouth, nose, throat or neck after treatment for head and neck cancer, above all radiation; a small bleed can come before a massive one · Rule out: CT angiography of the head and neck, even if the bleeding has stopped [113][114] [Work it up](#/node/abb-ddx)
- **Bleeding from a tracheostomy** — Clue: any bleeding from the tracheostomy or its tube; a small bleed that has stopped can come before a massive one · Rule out: call ENT and a surgeon to examine the airway before the patient leaves the department [91] [Consult](#/tree/tracheo-innominate-fistula)
- **Viral hemorrhagic fever** — Clue: fever with unexplained bleeding or bruising within 21 days of travel to an outbreak area or contact with a case · Rule out: isolate in a single room first, then call the health department to arrange testing [102] [Work it up](#/node/abb-ddx)`,
        citation: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 21, 22, 24, 30, 31, 32, 33, 42, 44, 45, 50, 51, 56, 57, 58, 61, 62, 63, 65, 68, 69, 70, 71, 72, 73, 74, 75, 77, 83, 84, 86, 87, 88, 91, 101, 102, 103, 104, 105, 106, 107, 108, 109, 111, 112, 113, 114, 115, 116, 117, 119, 121, 122, 123, 124, 125, 126],
        calculatorLinks: [
            { kind: 'tree', id: 'abnormal-bleeding-bruising-hub', node: 'abb-triage', label: 'Skip to the diagnosis list' },
        ],
        next: 'abb-ask',
        safetyLevel: 'critical',
    },
    // ---------------------------------------------------------------------
    // MODULE 2 - ASK, DIFFERENTIAL, WORKUP
    // ---------------------------------------------------------------------
    {
        id: 'abb-ask',
        type: 'info',
        module: 2,
        title: 'Ask: Five Sorting Questions',
        body: `1. **Is the patient unwell: fever, shock, confusion or a rapidly spreading purple rash?**
- Yes, fever, shock or spreading purpura → **Unwell or septic with purpura**
- Yes, confusion or new neurologic signs, with or without fever, pallor or jaundice → also open **Low platelets or marrow problem** [6]; with jaundice or a possible acetaminophen overdose, also open **Clotting or platelet-function problem**
- Yes, drowsy, weak on one side or after a head injury, above all on a blood thinner: CT head now → **Bleeding from one site**
- Yes, coughing up blood with breathlessness, chest pain or a fast heart rate: think pulmonary embolism [103] → **Bleeding from one site**
- No, looks well → go on to question 2; looking well does not exclude low platelets or a clotting problem

2. **What does the bleeding look like?**
- Pinpoint petechiae, mouth blood blisters, gum or nose bleeding → **Low platelets or marrow problem**
- Large deep hematoma, or a swollen joint or muscle → **Clotting or platelet-function problem**
- Raised purpura on the legs and buttocks, or bruises only with a normal platelet count, PT and aPTT → **Skin, vessel or injury cause**
- Bleeding from a single place only, such as the nose, mouth, neck, ear, eye, lungs, bowel, urine, vagina, a joint or a wound → **Bleeding from one site**

3. **Any blood thinner, new medicine, poison, synthetic cannabinoid or bite?**
- Anticoagulant, aspirin, clopidogrel or NSAID → **Medicine, toxin or bite**; if one site is bleeding, also open **Bleeding from one site**
- Synthetic cannabinoid, rat poison or snakebite → **Medicine, toxin or bite**
- Heparin in recent days or weeks, or a new drug followed by petechiae → **Low platelets or marrow problem** [18][29]

4. **Has the patient or family always bled easily?**
- Yes, since childhood, after dental work or surgery, or with heavy periods → **Clotting or platelet-function problem**
- No, new bleeding or bruising in an older or postpartum adult → **Clotting or platelet-function problem**
- No, vaginal bleeding alone, including after delivery or after menopause → **Bleeding from one site**
- No, new bleeding with fatigue, weight loss, bone pain or infections → **Low platelets or marrow problem**

5. **Does the injury story fit the bruises?**
- No, or the patient is an infant, a dependent adult or afraid of someone → **Skin, vessel or injury cause**
- Yes, a clear minor injury in a well patient → **Skin, vessel or injury cause**
- Bleeding is far more than the injury explains → **Clotting or platelet-function problem**`,
        citation: [6, 18, 29, 103],
        next: 'abb-ddx',
    },
    {
        id: 'abb-ddx',
        type: 'info',
        module: 2,
        title: 'Differential: Grouped by Findings',
        body: `## Unwell or septic with purpura
- **Dengue with bleeding** — Clue: fever, body aches and petechiae after travel to a dengue area · Rule out: dengue NS1 antigen or PCR, with serial hematocrit and platelets [25][26] [Consult](#/tree/traveler-infections)
- **Disseminated intravascular coagulation** — Clue: bleeding or organ failure with sepsis, cancer, trauma or a pregnancy complication · Rule out: platelets, PT, fibrinogen and D-dimer scored with the ISTH DIC score, then repeated [4][5] [Consult](#/tree/dic)
- **Infective endocarditis** — Clue: purpura with fever and a heart murmur or known valve disease; it can look like IgA vasculitis · Rule out: blood cultures and echocardiography [70][71] [Consult](#/tree/infectious-endocarditis)
- **Malaria** — Clue: fever after travel to a malaria area; severe disease can cause bleeding and jaundice · Rule out: blood smear for malaria at once [101] [Consult](#/tree/malaria)
- **Meningococcal disease** — Clue: fever with a non-blanching rash, above all purpura in an ill-looking patient · Rule out: blood culture and meningococcal PCR; take the blood culture if it causes no delay, then give antibiotics at once without waiting for results [1][2][3][56]. Shock or sepsis: [Sepsis](#/tree/sepsis); headache or neck stiffness: [Meningitis](#/tree/meningitis)
- **Necrotizing soft tissue infection** — Clue: blood-filled blisters over a red, swollen, painful area · Rule out: call surgery on suspicion; imaging must not delay it [72][73] [Consult](#/tree/necrotizing-fasciitis)
- **Rocky Mountain spotted fever** — Clue: fever and headache in tick season, then a petechial rash that may reach the palms and soles · Rule out: paired rickettsial IFA titers; an early negative test does not exclude it [21]. First steps: start doxycycline on suspicion at any age, do not wait for laboratory confirmation, send CBC, sodium, liver tests and the first IFA titer, and admit if unwell. [21] · [Consult](#/tree/tickborne-rickettsial)
- **Viral hemorrhagic fever** — Clue: fever with unexplained bleeding or bruising within 21 days of travel to an outbreak area or contact with a case · Rule out: isolate in a single room first, then call the health department to arrange testing [102]. No consult yet — first steps: isolate, use protective equipment, notify the health department, and ask them which tests to send. [102]

## Low platelets or marrow problem
- **Acute leukemia** — Clue: petechiae or bruising with pallor, bone pain, fever, weight loss or more than one cell line low · Rule out: CBC and a reviewed blood film for blasts; call hematology [3][56] [Consult](#/tree/oncological-emergencies) · [New leukemia or lymphoma](#/tree/new-leukemia-lymphoma)
- **Acute promyelocytic leukemia** — Clue: new bleeding with cytopenias, or with low fibrinogen · Rule out: blood film for abnormal promyelocytes, then PML-RARA testing; call hematology and start ATRA on suspicion [8] [Consult](#/tree/oncological-emergencies) · [New leukemia or lymphoma](#/tree/new-leukemia-lymphoma)
- **Aplastic anemia** — Clue: bruising, fatigue and infections with all cell lines low · Rule out: CBC, reticulocyte count and film, then bone marrow biopsy [27][28]. First steps: repeat the CBC with film and reticulocytes and call hematology. [27] [Consult](#/tree/thrombocytopenia) · [Pancytopenia](#/tree/anemia-workup/node/anemia-danger)
- **Drug-induced thrombocytopenia** — Clue: sudden petechiae after starting a new drug such as an antibiotic, quinine or an anticonvulsant · Rule out: platelet recovery after stopping the drug, with a film that shows no other cause [29] [Consult](#/tree/thrombocytopenia)
- **HELLP syndrome** — Clue: pregnant or postpartum with upper abdominal pain, high blood pressure or headache · Rule out: platelets, AST, ALT, LDH and blood film [30] [Consult](#/tree/htn-pregnancy)
- **Hemolytic uremic syndrome** — Clue: pallor and low urine output after bloody diarrhea, most often in a child · Rule out: CBC, film for schistocytes, creatinine and stool Shiga toxin [31][32][33] [Consult](#/tree/peds-stec-hus)
- **Heparin-induced thrombocytopenia** — Clue: platelet fall after recent heparin; new clots are more typical than bleeding · Rule out: a low 4Ts score; otherwise PF4 antibody testing [18] [Consult](#/tree/thrombocytopenia)
- **Immune thrombocytopenia with severe bleeding** — Clue: petechiae or purpura with an isolated low platelet count; headache or mucosal bleeding means danger · Rule out: CBC and a reviewed blood film with no other cause [11][12] [Consult](#/tree/thrombocytopenia)
- **Thrombotic thrombocytopenic purpura** — Clue: low platelets with hemolytic anemia, with or without neurologic signs · Rule out: film for schistocytes and an ADAMTS13 level drawn before plasma; do not wait for the result to treat [6][7] [Consult](#/tree/ttp)

## Clotting or platelet-function problem
- **Acquired hemophilia A** — Clue: new subcutaneous hematomas with an unexplained long aPTT, often in an older or postpartum adult · Rule out: factor VIII activity and an inhibitor level [15] [Consult](#/tree/hemophilia)
- **Acute liver failure** — Clue: new confusion with bruising or bleeding in a patient with no known liver disease · Rule out: INR, liver tests and acetaminophen level [68][69]. Acetaminophen overdose known or possible: [Acetaminophen Overdose](#/tree/acetaminophen); other or unknown cause: [Hepatitis / Elevated Liver Enzymes](#/tree/hepatitis)
- **Hemophilia with acute bleeding** — Clue: soft tissue hematoma, joint or muscle bleed, or a head injury in known hemophilia · Rule out: factor VIII and IX activity in a new case; in known hemophilia give factor before any test or scan [13][14] [Consult](#/tree/hemophilia)
- **Hypothyroidism with acquired von Willebrand syndrome** — Clue: new gum bleeding, heavy periods or easy bruising with weight gain, cold intolerance or a slow pulse · Rule out: TSH, with VWF antigen and VWF activity [66] [Consult](#/tree/thyroid)
- **Inherited platelet function disorder** — Clue: lifelong mucosal bleeding with a normal platelet count, PT and aPTT · Rule out: platelet function testing in a hematology clinic after von Willebrand tests [34][35]. No consult yet — first steps: take a bleeding and family history, send von Willebrand tests and refer to hematology for platelet function testing. [34][35]
- **Liver disease coagulopathy** — Clue: bruising with jaundice, ascites or known cirrhosis · Rule out: PT/INR, platelets, bilirubin, albumin and fibrinogen [36]. Add aPTT. Abnormal results alone do not show who will bleed. [36] [Consult](#/tree/decompensated-cirrhosis)
- **Uremic platelet dysfunction** — Clue: oozing or bruising in advanced kidney disease with a near-normal platelet count · Rule out: creatinine and urea, with other causes excluded [37][38] [Consult](#/tree/hd-emergencies)
- **Vitamin K deficiency bleeding** — Clue: bruising, bleeding or a drowsy breastfed infant with no vitamin K at birth, or with cholestasis · Rule out: a very long PT that corrects after vitamin K; brain imaging for intracranial bleeding [17] [Consult](#/tree/vkdb)
- **Von Willebrand disease** — Clue: nosebleeds, heavy periods, easy bruising or bleeding after dental work, often in the family · Rule out: VWF antigen, VWF activity and factor VIII; a normal PT and aPTT do not exclude it [19] [Consult](#/tree/hemophilia)

## Medicine, toxin or bite
- **Anticoagulant-associated major bleeding** — Clue: any bleeding, head injury or new headache in a patient taking an anticoagulant · Rule out: PT/INR, anti-Xa and thrombin time, plus imaging of the suspected site [9][10] [Consult](#/tree/anticoag-reversal). Head injury, drowsiness or weakness on one side: CT head now, then also [Head Trauma](#/tree/head-trauma) or [Intracerebral Hemorrhage](#/tree/ich)
- **Antiplatelet or NSAID bruising** — Clue: easy bruising on aspirin, clopidogrel, an NSAID or an SSRI · Rule out: medicine history with a normal CBC, PT and aPTT [39]. No consult yet — first steps: review every medicine and the reason for it, and send CBC, PT, aPTT, fibrinogen and a von Willebrand screen. [39]
- **Bleeding into the psoas or retroperitoneum** — Clue: abdominal, hip, leg or back pain with no injury, most often on a blood thinner · Rule out: CT of the abdomen and pelvis [62] [Consult](#/tree/anticoag-reversal). Age over 60 or known aneurysm, with or without a blood thinner: think ruptured abdominal aortic aneurysm; bedside aortic ultrasound now, and call vascular surgery [117]: [Aortic Aneurysm](#/tree/aortic-aneurysm)
- **Long-acting anticoagulant rodenticide poisoning** — Clue: unexplained bleeding with a very high INR and no warfarin, or synthetic cannabinoid use · Rule out: a normal INR makes it unlikely, but repeat it after a recent ingestion; confirm with a brodifacoum level [22]. First steps: check the INR, send a brodifacoum level and call poison control. [22] For reversal: [Anticoagulant Reversal](#/tree/anticoag-reversal)
- **Snakebite coagulopathy** — Clue: bite wound with swelling, bruising or oozing · Rule out: serial platelets, PT/INR and fibrinogen [40] [Consult](#/tree/snake-envenomation)

## Skin, vessel or injury cause
- **Accidental bruising** — Clue: bruises over bony points in a well, mobile patient with a story that fits; a bruise over the abdomen, lower ribs or flank after a blow is not this, see Open wound or injury · Rule out: a matching history and a full skin exam with no red flags [41][42]. No consult yet — first steps: examine all the skin, document the bruises, and skip blood tests if the story fits and there are no red flags. [41][42]
- **Actinic (senile) purpura** — Clue: flat purple patches on thin, sun-damaged forearm skin in an older adult · Rule out: typical look and site, with no bleeding elsewhere [43]. No consult yet — first steps: review the history and current medicines, and ask about falls and safety at home. [43]
- **Assault, partner violence or elder abuse** — Clue: patterned, hidden or different-aged bruises, a story that does not fit, or a fearful patient · Rule out: private interview and a full skin exam [44][45]. First steps: interview alone, treat injuries, image head and neck if strangled, record the location, size and color of each injury without estimating its age, involve social work and follow local reporting law. [45] Sexual assault: [Drug-Facilitated Sexual Assault](#/tree/dfsa-workup); strangled: [Neck Trauma](#/tree/neck-trauma); older adult: [Elder Abuse and Neglect](#/tree/elder-mistreatment)
- **Child physical abuse** — Clue: any bruise in an infant under 5 months, a patterned bruise, or in a child under 4 years a bruise on the torso, ear, neck, frenulum, angle of jaw, cheek, eyelid or subconjunctiva · Rule out: skeletal survey in young children, neuroimaging in young infants, bleeding tests and a child protection review [16][24][42][57] [Consult](#/tree/nat-screening)
- **IgA vasculitis** — Clue: purpura mainly on the legs, with joint pain, abdominal pain or blood in the urine · Rule out: a clinical diagnosis with a normal platelet count; check blood pressure and urinalysis [20] [Consult](#/tree/systemic-vasculitis)
- **Mechanical petechiae** — Clue: petechiae only above the nipple line after coughing or vomiting, or under a pressure point · Rule out: a well patient with no fever, no purpura and no spread; ask about strangulation [3]. No consult yet — first steps: mark the edge of the rash, recheck for spread, and send CBC and clotting tests if there is any doubt. [3]
- **Scurvy** — Clue: bruising, gum bleeding or leg pain with a very limited diet, alcohol use or malabsorption · Rule out: a low serum vitamin C level [23]. No consult yet — first steps: take a diet history, send a vitamin C level and arrange nutrition follow-up. [23]

## Bleeding from one site
- **Acute mesenteric ischemia** — Clue: severe abdominal pain out of proportion to the exam, sometimes with red or maroon blood in the stool · Rule out: CT angiography of the abdomen and pelvis as soon as possible, even with kidney failure [116] [Consult](#/tree/mesenteric-ischemia)
- **Aortoenteric fistula** — Clue: gastrointestinal bleeding in a patient with an aortic graft or past aortic repair · Rule out: CT angiography of the abdomen and pelvis; a normal scan does not exclude it, so call vascular surgery [63]. Thoracic aneurysm or past thoracic repair: it can open into the esophagus [109]: add CT angiography of the chest [Consult](#/tree/gi-bleed-hub)
- **Bleeding after menopause** — Clue: any vaginal bleeding after menopause, even one episode of spotting that has stopped · Rule out: pelvic exam to find the source, then transvaginal ultrasound or endometrial sampling as the first test; a lining of 4 mm or less makes endometrial cancer very unlikely, but bleeding that persists or recurs still needs sampling, so arrange prompt gynecology review [54][100] [Consult](#/tree/aub)
- **Bleeding after surgery or a procedure** — Clue: bleeding or a growing hematoma at the operative site in the days or weeks after a procedure, including in patients on an anticoagulant · Rule out: examine the site, send CBC and clotting tests, and call the operating team [76]. Groin puncture with low blood pressure or abdominal, groin or back pain: CT of the abdomen and pelvis for a retroperitoneal hematoma [62][128]. After pancreas surgery, a small bleed from a drain or the bowel can come before a massive one: call the surgeon for emergency angiography [129] [Consult](#/tree/surgical-complications)
- **Bleeding dialysis fistula or graft** — Clue: bleeding from a dialysis access site · Rule out: direct exam of the access for a visible bleeding point, ulcer or aneurysm; an ulcer, a scab or fast growth means it can rupture, so call the access surgeon [46] [Consult](#/tree/bleeding-av-fistula)
- **Bleeding from a tracheostomy** — Clue: any bleeding from the tracheostomy or its tube; a small bleed that has stopped can come before a massive one · Rule out: call ENT and a surgeon to examine the airway before the patient leaves the department [91] [Consult](#/tree/tracheo-innominate-fistula)
- **Bleeding from the ear** — Clue: blood from the ear canal, above all after a head or jaw injury · Rule out: after an injury, CT head for a skull base fracture and check for a broken jaw; blood behind the eardrum needs CT within 1 hour [85][120] [Head Trauma](#/tree/head-trauma). No injury: look for infection, a torn eardrum or an object: [Ear Infection](#/tree/ear-infection); [Ear Foreign Body](#/tree/ear-fb)
- **Bleeding in a newborn** — Clue: bleeding from the umbilical cord or a circumcision, or a soft, spreading scalp swelling after a vacuum or forceps delivery · Rule out: CBC, PT, aPTT and fibrinogen, then factor VIII and IX [13]; late bleeding from the cord also needs a factor XIII level [132]. Scalp swelling can be a subgaleal bleed with shock: call neonatology now [133]. No vitamin K at birth, or a long PT: [Vitamin K deficiency bleeding](#/tree/vkdb); circumcision bleeding or a long aPTT: [Hemophilia](#/tree/hemophilia)
- **Bleeding in or around the brain or spinal cord** — Clue: headache, vomiting, drowsiness, seizure, weakness on one side or a head injury, above all on a blood thinner; or back pain with new leg weakness · Rule out: CT head now; after a sudden severe headache, a normal CT done more than 6 hours from onset does not exclude subarachnoid hemorrhage [119], so lumbar puncture is the next test; MRI of the spine and a call to neurosurgery for new leg weakness [9][10][86][87][88]. After an injury: [Head Trauma](#/tree/head-trauma); no injury: [Intracerebral Hemorrhage](#/tree/ich); sudden severe headache: [Subarachnoid Hemorrhage](#/tree/sah); on a blood thinner, also [Anticoagulant Reversal](#/tree/anticoag-reversal); leg weakness: [cord compression, in Acute Transverse Myelitis](#/tree/transverse-myelitis)
- **Bleeding in or around the eye** — Clue: blood on the white of the eye or in front of the iris, a tense bulging eye, or new floaters or vision loss · Rule out: visual acuity, pupils and eye movements, then slit lamp and eye pressure; if the globe may be open, stop, shield the eye and call ophthalmology [89][98]: [Open Globe Injury](#/tree/globe-rupture). Injury: [Ocular Trauma](#/tree/ocular-trauma); tense bulging eye with vision loss: [Lateral Canthotomy](#/tree/lateral-canthotomy); floaters or vision loss with no injury: [Monocular Vision Loss Hub](#/tree/monocular-vision-loss-hub)
- **Blood in the urine** — Clue: red or brown urine · Rule out: urinalysis with microscopy; 3 or more red blood cells per high power field confirms blood [67]. Dipstick positive for blood but no red blood cells: send CK, creatinine and potassium, and do an ECG, above all with muscle pain or weakness, a statin, a crush injury or a long time on the floor [137]: [Rhabdomyolysis](#/tree/rhabdomyolysis). Also think of [Hemolytic Anemia](#/tree/hemolytic-anemia), above all if CK is normal. Dipstick negative and no red blood cells: look for a food or medicine that colors urine, and if the patient is well go to [observe or discharge](#/node/abb-negative). Dysuria, frequency or fever [80]: [UTI-Adult](#/tree/adult-uti); colicky flank pain: [Renal Colic](#/tree/renal-colic); cannot pass urine: [Acute Urinary Retention](#/tree/urinary-retention). After an injury: CT of the abdomen and pelvis with contrast and a delayed phase; with a pelvic fracture, add a retrograde cystogram, and if the urethra may be torn, a retrograde urethrogram before any catheter [118]: [Pelvic Fracture](#/tree/pelvic-fracture). New abdominal or back pain over age 60: think ruptured aortic aneurysm [117]: [Aortic Aneurysm](#/tree/aortic-aneurysm). Visible blood with no clear cause needs urology review for cancer, above all at age 45 or over, even if it stops [95]
- **Carotid blowout** — Clue: bleeding from the mouth, nose, throat or neck after treatment for head and neck cancer, above all radiation; a small bleed can come before a massive one [113][114] · Rule out: CT angiography of the head and neck, even if the bleeding has stopped [113][114]. No consult yet — first steps: secure the airway, press on any bleeding you can see, replace blood loss ([Massive Transfusion Protocol](#/tree/massive-transfusion)), and call ENT, vascular surgery and interventional radiology now.
- **Cervicitis or bleeding after intercourse** — Clue: bleeding after intercourse or between periods, with or without vaginal discharge · Rule out: pregnancy test, then speculum and bimanual exam for pus at the cervix, a cervix that bleeds when touched, a tear or a mass; send chlamydia and gonorrhea NAAT, and test for trichomoniasis and bacterial vaginosis [82] [Consult](#/tree/sti-comprehensive). Low abdominal pain or pain during sex: [Pelvic Inflammatory Disease](#/tree/pid). A cervical polyp, or bleeding that continues: [Abnormal Uterine Bleeding](#/tree/aub) and gynecology review. A cervix that looks like cancer: urgent gynecology referral [95]
- **Dental extraction bleeding** — Clue: oozing socket after a tooth extraction · Rule out: mouth exam; clotting tests if it persists after firm pressure [47][48] [Consult](#/tree/dental-extraction-complications)
- **Ectopic pregnancy** — Clue: vaginal bleeding or abdominal pain in anyone who could be pregnant · Rule out: pregnancy test and transvaginal ultrasound [61][121]; a positive test with no pregnancy seen in the uterus does not rule out ectopic pregnancy. Free fluid in Morison's pouch on bedside ultrasound: call gynecology for surgery now [122] [Consult](#/tree/first-trimester). If the pregnancy is in the uterus, think miscarriage; the same consult covers it
- **Epistaxis** — Clue: nosebleed with no bleeding or bruising elsewhere · Rule out: nasal exam after pressure and a vasoconstrictor; if the bleeding point cannot be seen because bleeding is heavy or far back, call ENT [49] [Consult](#/tree/epistaxis)
- **Gastrointestinal bleeding in a child** — Clue: blood in vomit or stool; ask about colicky pain and a swallowed battery · Rule out: abdominal and rectal exam; ultrasound for intussusception [92]; X-ray at once if a button battery may have been swallowed, because a small bleed can warn of a fistula into a major vessel [93]. Bilious (green) vomiting is bowel obstruction until proven otherwise: call pediatric surgery now [134]. Rectal bleeding with no other cause: Meckel scan [135]. [GI Bleed Hub](#/tree/gi-bleed-hub); [Intussusception](#/tree/intussusception); [Button Battery Ingestion](#/tree/button-battery)
- **Heavy or irregular periods, not pregnant** — Clue: heavy, long or irregular periods with a negative pregnancy test · Rule out: pregnancy test first, then pelvic exam (rarely needed in adolescents) and pelvic ultrasound [54][55] [Consult](#/tree/aub)
- **Hematoma threatening the airway** — Clue: neck pain, pressure or swelling, trouble swallowing or trouble breathing after neck surgery or a neck injury, or on a blood thinner [111][112] · Rule out: a bedside diagnosis; give oxygen and call anesthesia, ENT and surgery now; after neck surgery with a failing airway, open the wound at the bedside before intubation [77]. After neck surgery: [Complications](#/tree/surgical-complications); after an injury: [Neck Trauma](#/tree/neck-trauma); on a blood thinner: [Anticoagulant Reversal](#/tree/anticoag-reversal)
- **Hemoptysis** — Clue: coughing up blood · Rule out: first decide if this could be pulmonary embolism, which needs CT pulmonary angiography [103][104]; otherwise chest X-ray, then CT chest with contrast [52][107] [Consult](#/tree/hemoptysis-hub). Large volume or trouble breathing: [Massive Hemoptysis](#/tree/massive-hemoptysis). Suspected tuberculosis: single room [110] with airborne precautions and an N95 for staff, before the workup: [Tuberculosis](#/tree/tuberculosis). Age 40 or over with no clear cause: refer for lung cancer [95]
- **Large-volume hemoptysis** — Clue: coughing up a large amount of blood, or any amount with trouble breathing · Rule out: control the airway first, then chest X-ray and CT angiography of the chest; call interventional radiology for bronchial artery embolization [107][108]. Thoracic aortic aneurysm or past repair: think of a fistula from the aorta and call vascular surgery [109] [Consult](#/tree/massive-hemoptysis)
- **Lower gastrointestinal bleeding** — Clue: red or maroon blood from the rectum · Rule out: rectal exam and hemoglobin; CT angiography of the abdomen and pelvis for severe or ongoing bleeding, otherwise colonoscopy [51][64]. Red blood from the rectum with shock can come from an upper source and needs upper endoscopy [99]. Blood only on wiping is most often from hemorrhoids or a fissure, but cancer and colitis are possible [78]. Severe pain: think mesenteric ischemia [116]. Blood only on wiping, or a lump or pain at the anus: [Rectal Bleeding Hub](#/tree/anorectal-bleeding-hub); heavier bleeding: [Lower GI Bleed](#/tree/lower-gi-bleed)
- **Open wound or injury with heavy bleeding** — Clue: a wound that keeps bleeding, or shock after an injury with no bleeding to see · Rule out: press on the wound, with a tourniquet for life-threatening limb bleeding, then check pulses, sensation and movement beyond it; CT angiography of the limb if an artery may be injured [131]. Chest or abdominal injury, including pain over the lower ribs or flank: FAST. Blood pressure normal or responding to resuscitation: CT of the abdomen and pelvis with IV contrast [136], plus CT of the chest if it was injured. Shock that is not responding: no CT; operating room or angiography, with only the imaging needed to direct it. A negative FAST does not exclude bleeding in the abdomen or behind it [10][130]. Suspected pelvic fracture: pelvic binder [10]. [ATLS: Trauma Survey](#/tree/atls); shock: [Massive Transfusion Protocol](#/tree/massive-transfusion); wound care: [Laceration Repair](#/tree/laceration-repair)
- **Other vaginal bleeding** — Clue: bleeding after a genital injury, with a forgotten tampon or other object, after a miscarriage, abortion or gynecologic procedure, or in a child before puberty · Rule out: pregnancy test, then pelvic exam and pelvic ultrasound guided by the cause [54][55]. Before puberty, look for injury, an object, early puberty and signs of sexual abuse, and do not do an internal exam [94]. Fever after a miscarriage or abortion can become septic shock [127]: [Sepsis](#/tree/sepsis) [Consult](#/tree/vaginal-bleeding-hub)
- **Pelvic inflammatory disease** — Clue: abnormal vaginal bleeding with low abdominal pain or pain during sex, sometimes in the first 3 weeks after an IUD is placed · Rule out: pregnancy test, then bimanual pelvic exam, and chlamydia and gonorrhea NAAT. In a sexually active patient with pelvic or low abdominal pain and no other cause, a tender cervix, uterus or adnexa is enough to treat; do not wait for test results [139] [Consult](#/tree/pid)
- **Placenta previa** — Clue: vaginal bleeding in the second half of pregnancy, often painless · Rule out: ultrasound through the abdomen, then transvaginal, for the placental site [123]; no vaginal exam until the site is known; call obstetrics [65]. Bleeding at rupture of membranes with an abnormal fetal heart rate can be vasa previa and needs an urgent cesarean [124] [Consult](#/tree/vaginal-bleeding-hub) [Placenta previa](#/tree/placental-disorders/node/plac-previa)
- **Placental abruption** — Clue: vaginal bleeding or abdominal pain in the second half of pregnancy; some patients have neither · Rule out: fetal heart rate monitoring and obstetric review; a normal ultrasound does not exclude it [74]. Past cesarean or uterine surgery with sudden pain: think uterine rupture and call obstetrics now [125]. After an injury: [Pregnancy in Trauma](#/tree/pregnancy-trauma); no injury: [Vaginal Bleeding Hub](#/tree/vaginal-bleeding-hub). [Placental abruption](#/tree/placental-disorders/node/plac-abruption)
- **Post-tonsillectomy hemorrhage** — Clue: mouth bleeding or repeated swallowing in the days after tonsil surgery · Rule out: throat exam and ENT review, even if the bleeding has stopped [53] [Consult](#/tree/post-tonsillectomy-bleed)
- **Postpartum hemorrhage** — Clue: heavy vaginal bleeding after a recent delivery, on the day or weeks later · Rule out: in the first 24 hours, check for poor uterine tone, a genital tract tear, retained placenta and a clotting problem [75]; after 24 hours, pelvic exam and pelvic ultrasound (abdominal and transvaginal with Doppler) for retained tissue [83][84], and check for fever and a tender uterus [Consult](#/tree/pph). Sudden collapse in labor or just after delivery: [Amniotic Fluid Embolism](#/tree/afe) [126]
- **Pulmonary embolism** — Clue: coughing up blood, often only a little, with pleuritic chest pain, breathlessness, a heart rate over 100, a swollen leg, cancer, or surgery or immobility in the last 4 weeks [103][104][106] · Rule out: Wells score, with 3 points if PE is the leading diagnosis. More than 4 points: CT pulmonary angiography now. 4 or less: D-dimer, then CT pulmonary angiography if it is positive [103][105]. A normal chest X-ray does not exclude it [104] [Consult](#/tree/pe-treatment). Pregnant: [PE in Pregnancy](#/tree/pe-pregnancy)
- **Swollen joint or tense muscle** — Clue: a painful swollen joint or a tense, swollen limb after an injury or on a blood thinner · Rule out: X-ray for a fracture, and joint aspiration if the cause is unclear [90][96]; a tense, very painful limb can be compartment syndrome even with no fracture [97]. Known hemophilia: give factor first [14] and open [Hemophilia](#/tree/hemophilia). [Acute Monoarthritis Hub](#/tree/acute-monoarthritis-hub); tense limb: [Compartment Syndrome](#/tree/compartment-syndrome)
- **Upper gastrointestinal bleeding** — Clue: vomiting blood or black stool · Rule out: rectal exam and hemoglobin, then endoscopy [50] [Consult](#/tree/upper-gi-bleed)
- **Variceal bleeding** — Clue: vomiting blood or black stool with known or suspected cirrhosis · Rule out: start a vasoactive drug and antibiotics as soon as possible, then upper endoscopy within 12 hours, sooner if unstable [115] [Consult](#/tree/upper-gi-bleed)`,
        citation: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 80, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 139],
        next: 'abb-workup',
    },
    {
        id: 'abb-workup',
        type: 'info',
        module: 2,
        title: 'Workup',
        body: `**For everyone**
- Check airway, breathing, circulation and mental status, and look for visible bleeding.
- Undress the patient and check all skin, mouth, eyes, joints, abdomen, spleen and lymph nodes. [42]
- Ask about medicines, toxins, diet, travel, pregnancy, family bleeding and injury. [39]
- Send CBC with platelet count and blood film, PT/INR and aPTT, unless this is clear minor bruising in a well patient. [12][39]
- Send creatinine and liver tests, and a pregnancy test in anyone who could be pregnant. Send a type and screen for significant bleeding.
- Find every bleeding site and examine it, even if the patient looks well. Normal blood tests do not explain bleeding from one site.

**By group**
- **Unwell or septic with purpura:** give antibiotics at once; take blood cultures first only if this causes no delay. Send meningococcal PCR, lactate, fibrinogen and D-dimer. [3][5]
- **Low platelets or marrow problem:** ask the laboratory to review the blood film now for schistocytes, blasts and platelet clumps. Send fibrinogen, D-dimer, LDH, bilirubin, haptoglobin, reticulocytes and a direct antiglobulin test. [4][5][6][12]
- **Clotting or platelet-function problem:** send fibrinogen and D-dimer with the PT and aPTT if the bleeding is new and has no clear cause. [4][5] Long aPTT: factor VIII, IX and XI activity and an inhibitor screen. Normal screening tests: VWF antigen, VWF activity and factor VIII. [15][19]
- **Medicine, toxin or bite:** record the drug, dose, last dose time and kidney function. INR for warfarin, calibrated anti-Xa for factor Xa inhibitors, thrombin time for dabigatran. [10]
- **Skin, vessel or injury cause:** for palpable purpura, check blood pressure, urinalysis and creatinine. [20]
- **Bleeding from one site:** find the site below. Add clotting tests if bleeding is prolonged, recurrent or on a blood thinner.

**By bleeding site**
- **Head:** CT head for headache or neurologic signs with low platelets, and for a head injury or new headache on a blood thinner. [9][10][11][12] Also CT for drowsiness, a seizure or weakness on one side [86][87]; after a head injury at age 16 or over, a GCS of 12 or less or a focal deficit needs it within 1 hour. [85] Blood behind the eardrum or around both eyes suggests a basal skull fracture. [85]
- **Ear:** after a head or jaw injury, CT head for a skull base fracture and check for a broken jaw. [85][120] No injury: look for infection, a torn eardrum or an object.
- **Sudden severe headache:** CT head now. A normal CT done more than 6 hours from onset does not exclude subarachnoid hemorrhage [119], so lumbar puncture is the next test. A normal CT within 6 hours, read by a radiologist, does not routinely need one. [119] Open [Subarachnoid Hemorrhage](#/tree/sah).
- **Head bleed on CT:** no injury: [Intracerebral Hemorrhage](#/tree/ich); after an injury: [Head Trauma](#/tree/head-trauma); on a blood thinner, also [Anticoagulant Reversal](#/tree/anticoag-reversal)
- **Spine:** MRI and a call to neurosurgery for back pain with new leg weakness, above all on a blood thinner. [88]
- **Eye:** visual acuity, pupils and eye movements, then slit lamp and eye pressure if the globe is intact. [98] If the back edge of a red patch cannot be seen after an injury, think orbital or skull base fracture. In an infant, a red patch can be a sign of abuse. [89]
- **Psoas or retroperitoneum:** CT of the abdomen and pelvis for abdominal, hip, leg or back pain with no injury on a blood thinner. [62] Age over 60, known aneurysm or collapse: think ruptured abdominal aortic aneurysm. Bedside aortic ultrasound now and call vascular surgery; CT angiography only if stable and being evaluated for repair. [117] Open [Aortic Aneurysm](#/tree/aortic-aneurysm).
- **Lower gastrointestinal:** rectal exam and hemoglobin. CT angiography of the abdomen and pelvis for severe or ongoing bleeding, otherwise colonoscopy. [51][64] Red blood from the rectum with shock can come from an upper source and needs upper endoscopy. [99] Severe pain out of proportion to the exam: CT angiography as soon as possible [116] and open [Mesenteric Ischemia](#/tree/mesenteric-ischemia); known colitis: [IBD Flare](#/tree/ibd-flare).
- **Upper gastrointestinal:** rectal exam and hemoglobin, then endoscopy. [50] Known or suspected cirrhosis: treat as variceal bleeding, with a vasoactive drug and antibiotics as soon as possible and endoscopy within 12 hours, sooner if unstable. [115]
- **Gastrointestinal, child:** abdominal and rectal exam, and ultrasound for intussusception. [92] If a button battery may have been swallowed, X-ray the neck, chest and abdomen at once. [93] Bilious (green) vomiting: call pediatric surgery now. [134] Rectal bleeding with no other cause: Meckel scan. [135]
- **Any gastrointestinal bleed after aortic repair:** CT angiography of the abdomen and pelvis, and call vascular surgery. [63] Thoracic aneurysm or past thoracic repair: add CT angiography of the chest. [109]
- **Vaginal, with pain or a possible pregnancy:** pregnancy test and transvaginal ultrasound for ectopic pregnancy. [61][121] A positive test with no pregnancy seen in the uterus does not rule it out. In shock, look for free fluid in Morison's pouch at the bedside and call gynecology for surgery. [122]
- **Vaginal, second half of pregnancy:** ultrasound through the abdomen, then transvaginal, for the placental site before any vaginal exam. [65][123] Send CBC, type and screen, PT/INR and fibrinogen, put on fetal heart monitoring and call obstetrics. [65] An abnormal fetal heart rate can mean abruption, vasa previa [124] or, after a past cesarean, uterine rupture [125].
- **Vaginal, after delivery:** measure the blood loss; 1,000 mL or more, or any loss with signs of low volume, within 24 hours of birth is postpartum hemorrhage. [75] After 24 hours and for weeks after delivery: pelvic exam and pelvic ultrasound (abdominal and transvaginal with Doppler) for retained tissue, with CBC and type and screen. [83][84] If bleeding goes on and the source is unclear, consider CT angiography of the abdomen and pelvis. [83] Open [Postpartum Hemorrhage](#/tree/pph) for both.
- **Vaginal, not pregnant:** pregnancy test first, then pelvic exam (rarely needed in adolescents) and pelvic ultrasound. [54][55]
- **Vaginal, after intercourse or between periods:** speculum and bimanual exam; send chlamydia and gonorrhea NAAT from the vagina, cervix or urine, and test for trichomoniasis and bacterial vaginosis. [82] Infection found or suspected: [STI Comprehensive](#/tree/sti-comprehensive). A cervical polyp, or bleeding that continues: [Abnormal Uterine Bleeding](#/tree/aub) and gynecology review. A cervix that looks like cancer: urgent gynecology referral [95].
- **Vaginal, with low abdominal pain or pain during sex:** pregnancy test, then bimanual pelvic exam. A tender cervix, uterus or adnexa with no other cause: treat as pelvic inflammatory disease without waiting for test results. [139] Open [Pelvic Inflammatory Disease](#/tree/pid).
- **Vaginal, after menopause:** pelvic exam, transvaginal ultrasound and gynecology review, even if the bleeding has stopped. [54]
- **Vaginal, before puberty:** look at the outside for injury, an object or signs of abuse; do not do an internal exam. [94]
- **Urine:** urinalysis with microscopy before calling red urine bleeding. [67] Dark urine with muscle pain or weakness, a statin (clarithromycin or erythromycin raises the risk with simvastatin, lovastatin or atorvastatin [138]), a crush injury or a long time on the floor, or a positive dipstick with no red cells: send CK, creatinine and potassium, and do an ECG. [137] Open [Rhabdomyolysis](#/tree/rhabdomyolysis). Also think of [Hemolytic Anemia](#/tree/hemolytic-anemia), above all if CK is normal. High blood pressure, edema or protein in the urine: send creatinine and look for kidney disease. [80] After an injury: CT of the abdomen and pelvis with contrast and a delayed phase; with a pelvic fracture, add a retrograde cystogram. [118] Clots with retention: [Continuous Bladder Irrigation](#/tree/continuous-bladder-irrigation). Blood at the tip of the penis: after an injury, retrograde urethrogram before any catheter [118]; [Penile Emergencies](#/tree/penile-emergencies).
- **Lungs, possible pulmonary embolism:** any hemoptysis with pleuritic chest pain, breathlessness, a heart rate over 100, a swollen leg, cancer, or surgery or immobility in the last 4 weeks. [103][106] Wells score, with 3 points if PE is the leading diagnosis. More than 4 points: CT pulmonary angiography now. 4 or less: D-dimer, then CT pulmonary angiography if it is positive. [103][105] A normal chest X-ray does not exclude it. [104] Open [Pulmonary Embolism](#/tree/pe-treatment); pregnant: [PE in Pregnancy](#/tree/pe-pregnancy).
- **Lungs, large volume or trouble breathing:** control the airway first, then chest X-ray and CT angiography of the chest, not a plain CT. Call interventional radiology for bronchial artery embolization. [107][108] Open [Massive Hemoptysis](#/tree/massive-hemoptysis).
- **Lungs, small volume and PE unlikely:** chest X-ray, then CT chest with contrast. [52][107] Suspected tuberculosis: single room first [110], with airborne precautions and an N95 for staff. With blood in the urine or kidney injury: [Systemic Vasculitis](#/tree/systemic-vasculitis).
- **Tracheostomy:** ENT and a surgeon examine the airway for any bleed, even a small one that has stopped. [91]
- **Nose:** nasal exam after pressure and a vasoconstrictor. If the bleeding point cannot be seen, call ENT. [49]
- **Nose, mouth, throat or neck after head and neck cancer treatment:** CT angiography of the head and neck for carotid blowout, even if the bleeding has stopped. Call ENT, vascular surgery and interventional radiology. [113][114]
- **Mouth or gums:** examine the gums, tongue, palate and throat for a wound, blood blisters or swollen gums, and send a CBC and film if there is no local cause. After an injury: [Dental Trauma](#/tree/dental-trauma).
- **Throat after tonsil surgery:** throat exam and ENT review, even if the bleeding has stopped. [53]
- **Neck:** a hematoma after neck surgery, an injury or on a blood thinner can block the airway. [77][112] Call anesthesia, ENT and surgery now. After surgery, open [Complications](#/tree/surgical-complications); after an injury, [Neck Trauma](#/tree/neck-trauma).
- **After a groin puncture:** low blood pressure or abdominal, groin or back pain needs CT of the abdomen and pelvis for a retroperitoneal hematoma. [62][128]
- **Tooth socket:** mouth exam; clotting tests if bleeding persists after firm pressure. [47][48]
- **Dialysis access:** examine for a visible bleeding point, ulcer or aneurysm. An ulcer, a scab or fast growth means it can rupture: call the access surgeon. [46]
- **Newborn:** CBC, PT, aPTT and fibrinogen, then factor VIII and IX; factor XIII for late bleeding from the umbilical cord. [13][132] Soft, spreading scalp swelling: call neonatology for a subgaleal bleed. [133]
- **Joint or muscle:** X-ray for a fracture, and joint aspiration if the cause is unclear. [96] Check a tense, painful limb for compartment syndrome. [97]
- **Wound or injury:** find the bleeding point and check pulses, sensation and movement beyond it; CT angiography of the limb if an artery may be injured. [131] Chest or abdominal injury, including pain over the lower ribs or flank: FAST. Blood pressure normal or responding to resuscitation: CT of the abdomen and pelvis with IV contrast [136], plus CT of the chest if it was injured. Shock that is not responding: no CT; operating room or angiography, with only the imaging needed to direct it. A negative FAST does not exclude bleeding in the abdomen or behind it. [10][130]

**By suspected diagnosis**
- **DIC:** platelets, PT, fibrinogen and D-dimer, scored with the ISTH DIC score, then repeated. [4][5]
- **Endocarditis:** blood cultures and echocardiography. [71]
- **TTP:** ADAMTS13 before plasma, and call hematology; patients need urgent plasma exchange. [6][7]
- **Acute leukemia:** blood film for blasts, and call hematology. [3][56]
- **Promyelocytic leukemia:** call hematology now and start ATRA on suspicion. Send PT, aPTT, fibrinogen and PML-RARA testing. [4][8]
- **HUS:** creatinine, film for schistocytes and stool Shiga toxin. [31][32][33]
- **HELLP:** platelets, AST, ALT, LDH and film. [30]
- **Platelet fall after heparin:** score the 4Ts; send PF4 antibody testing unless the score is low. [18]
- **Platelet fall after another new drug:** check that the count recovers after stopping the drug. [29]
- **Aplastic anemia:** reticulocytes with the film; bone marrow biopsy confirms it. [27][28]
- **Known hemophilia:** give factor before any test or scan, including a head CT. [13][14]
- **Lifelong mucosal bleeding:** von Willebrand tests, then platelet function testing in a hematology clinic. [34][35]
- **Hypothyroidism:** TSH for new mucosal bleeding with weight gain, cold intolerance or a slow pulse. [66]
- **Infant with a long PT:** brain imaging, and open [Vitamin K deficiency bleeding](#/tree/vkdb). [17]
- **Acute liver failure:** INR, liver tests, glucose and acetaminophen level. New confusion with an INR of 1.5 or more fits. [68][69]
- **Liver or kidney disease:** PT/INR, platelets, bilirubin, albumin and fibrinogen; creatinine and urea. [36][37][38]
- **Rodenticide:** INR, brodifacoum level and poison control. Repeat a normal INR after a recent ingestion. [22]
- **Snakebite:** platelets, PT/INR and fibrinogen, then repeat them. [40]
- **Necrotizing soft tissue infection:** call surgery on suspicion; do not wait for imaging. [73]
- **Spotted fever:** start doxycycline on suspicion. Send CBC, sodium, liver tests and a first rickettsial IFA titer; an early negative test does not exclude it. [21]
- **Fever after travel to a malaria area:** blood smear for malaria at once. [101] Open [Malaria](#/tree/malaria).
- **Dengue:** NS1 antigen or PCR, with serial hematocrit and platelets. [25][26]
- **Child abuse:** bleeding tests and a child protection review, with a skeletal survey in young children and neuroimaging in young infants. [16][24][42]
- **Assault or abuse of an adult:** interview alone, examine all the skin, and image head and neck if strangled. [44][45]
- **Scurvy:** vitamin C level. [23]
- **Mechanical petechiae:** CBC and clotting tests if there is any doubt. [3]

**What results mean**
- Well-appearing, no red flags, normal tests and every bleeding site examined: go to the [negative workup](#/node/abb-negative).
- Low platelets with a normal PT and aPTT: think immune, drug-induced, marrow disease or TTP. The film decides. [6][11][12]
- Low platelets with schistocytes and a normal PT: treat as TTP until proven otherwise; after bloody diarrhea in a child think HUS, and in pregnancy or postpartum think HELLP. [6][7][30][31][32][33]
- Low platelets with hemolysis and a positive direct antiglobulin test: think Evans syndrome [79] and open [Hemolytic Anemia](#/tree/hemolytic-anemia).
- Low platelets with a long PT and low fibrinogen: think DIC, promyelocytic leukemia or liver failure. [4][8][36] If the ISTH DIC score fits, open [DIC](#/tree/dic). [5]
- Long aPTT alone: think heparin, hemophilia, acquired hemophilia or von Willebrand disease. [15][19]
- Long PT, alone or with a long aPTT, and normal platelets: think warfarin, vitamin K deficiency, rodenticide or early liver disease. In an adult with a very high INR and no warfarin, open [Medicine, toxin or bite](#/node/abb-g-medicine) and work up rodenticide poisoning. [17][22]
- Normal platelets, PT and aPTT: think von Willebrand disease, platelet function, vasculitis, scurvy or injury. Normal tests do not exclude a bleeding disorder. [19][34]
- A normal PT or aPTT does not exclude a direct oral anticoagulant. [10]`,
        citation: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 42, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 61, 62, 63, 64, 65, 66, 67, 68, 69, 71, 73, 75, 77, 79, 80, 82, 83, 84, 85, 86, 87, 88, 89, 91, 92, 93, 94, 95, 96, 97, 98, 99, 101, 103, 104, 105, 106, 107, 108, 109, 110, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 128, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139],
        next: 'abb-triage',
    },
    // ---------------------------------------------------------------------
    // MODULE 3 - DIAGNOSIS LIST
    // ---------------------------------------------------------------------
    {
        id: 'abb-triage',
        type: 'question',
        module: 3,
        title: 'Diagnosis List: Which Group Fits?',
        body: 'Pick the group that matches the findings. More than one can apply.',
        options: [
            { label: 'Unwell or septic with purpura', description: 'Fever, shock, confusion or a fast-spreading purpuric rash with bleeding', next: 'abb-g-unwell', urgency: 'critical' },
            { label: 'Low platelets or marrow problem', description: 'Petechiae, wet purpura in the mouth, gum or nose bleeding, low platelet count', next: 'abb-g-platelets', urgency: 'urgent' },
            { label: 'Clotting or platelet-function problem', description: 'Deep hematoma, joint or muscle bleed, lifelong or family bleeding, long PT or aPTT, or mucosal bleeding with a normal platelet count', next: 'abb-g-clotting', urgency: 'urgent' },
            { label: 'Medicine, toxin or bite', description: 'Anticoagulant, antiplatelet, rodenticide, synthetic cannabinoid or snakebite exposure', next: 'abb-g-medicine', urgency: 'urgent' },
            { label: 'Skin, vessel or injury cause', description: 'Bruises or purpura with a normal platelet count, PT and aPTT', next: 'abb-g-skin' },
            { label: 'Bleeding from one site', description: 'One bleeding source with no bruising or bleeding elsewhere: brain, eye, ear, nose, mouth, neck, lungs, bowel, urine, vaginal, joint or wound', next: 'abb-g-site' },
            { label: 'Well-appearing with no red flags and every bleeding site examined: none of these fit, or a harmless cause with normal tests', description: 'Observe or discharge criteria, return precautions and follow-up', next: 'abb-negative' },
        ],
        citation: [3, 11, 19, 20],
    },
    {
        id: 'abb-g-unwell',
        type: 'info',
        module: 3,
        title: 'Unwell or Septic With Purpura',
        body: `Manage urgently as sepsis. [3] See the [Workup](#/node/abb-workup).

- Dengue with bleeding: [Consult](#/tree/traveler-infections)
- Disseminated intravascular coagulation: [Consult](#/tree/dic)
- Infective endocarditis: [Consult](#/tree/infectious-endocarditis)
- Malaria (fever after travel to a malaria area; blood smear at once) [101]: [Consult](#/tree/malaria)
- Meningococcal disease: shock or sepsis: [Sepsis](#/tree/sepsis); headache or neck stiffness: [Meningitis](#/tree/meningitis)
- Necrotizing soft tissue infection: [Consult](#/tree/necrotizing-fasciitis)
- Rocky Mountain spotted fever: [Work it up](#/node/abb-ddx)
- Viral hemorrhagic fever (outbreak travel or contact within 21 days): isolate and call the health department [102]: [Work it up](#/node/abb-ddx)

**Act now**
- Fever with a non-blanching rash in an ill patient: take a blood culture if it causes no delay, then give antibiotics at once without waiting for results. [1][2][3][56]
- Possible spotted fever: start doxycycline on suspicion at any age. [21]

**Also check: not every unwell patient is septic**
- Low platelets with hemolytic anemia, with or without neurologic signs (draw ADAMTS13 before plasma and do not wait for the result to treat): [Thrombotic thrombocytopenic purpura](#/tree/ttp) [6][7]
- New bleeding with cytopenias or low fibrinogen (call hematology and start ATRA on suspicion): [Acute promyelocytic leukemia](#/tree/oncological-emergencies) [8]
- Fever, pallor, bone pain or more than one cell line low: [Acute leukemia](#/tree/oncological-emergencies) [3][56]
- Pallor and low urine output after bloody diarrhea: [Hemolytic uremic syndrome](#/tree/peds-stec-hus) [31][32][33]
- Pregnant or postpartum with upper abdominal pain, high blood pressure or headache: [HELLP syndrome](#/tree/htn-pregnancy) [30]
- Bleeding on a blood thinner: [Anticoagulant-associated major bleeding](#/tree/anticoag-reversal) [9][10]
- Abdominal, hip, leg or back pain with no injury: [Bleeding into the psoas or retroperitoneum](#/tree/anticoag-reversal) [62]; age over 60 or known aneurysm (bedside aortic ultrasound now) [117]: [Aortic Aneurysm](#/tree/aortic-aneurysm)
- Anyone who could be pregnant, with vaginal bleeding or abdominal pain: [Ectopic pregnancy](#/tree/first-trimester) [61]
- Coughing up blood with breathlessness, chest pain or a fast heart rate (CT pulmonary angiography): [Pulmonary embolism](#/tree/pe-treatment) [103][105]
- Coughing up a large amount of blood (airway first, then CT angiography of the chest): [Massive Hemoptysis](#/tree/massive-hemoptysis) [107]
- Neck swelling with trouble swallowing or breathing (call anesthesia, ENT and surgery now): [Hematoma threatening the airway](#/node/abb-ddx) [77][111]
- Vomiting blood, black stool or blood from the rectum: [Gastrointestinal bleeding](#/tree/gi-bleed-hub) [50][51]
- New confusion with a high INR and no known liver disease: [Acute liver failure](#/node/abb-ddx)
- Heavy vaginal bleeding: late pregnancy: [Vaginal Bleeding Hub](#/tree/vaginal-bleeding-hub); after delivery, even weeks later: [Postpartum Hemorrhage](#/tree/pph)
- Drowsy, weak on one side or a head injury (CT head now): after an injury: [Head Trauma](#/tree/head-trauma); no injury: [Intracerebral Hemorrhage](#/tree/ich); on a blood thinner, also [Anticoagulant Reversal](#/tree/anticoag-reversal) [9][10][87]
- Shock after an injury, or a wound that keeps bleeding: [ATLS: Trauma Survey](#/tree/atls) and [Massive Transfusion Protocol](#/tree/massive-transfusion)
- Any bleeding from a tracheostomy: [Tracheo-Innominate Fistula](#/tree/tracheo-innominate-fistula) [91]
- Known hemophilia (give factor before any test or scan): [Hemophilia with acute bleeding](#/tree/hemophilia) [13][14]`,
        citation: [1, 2, 3, 6, 7, 8, 9, 10, 13, 14, 21, 30, 31, 32, 33, 50, 51, 56, 61, 62, 77, 87, 91, 101, 102, 103, 105, 107, 111, 117],
        next: 'abb-triage',
        safetyLevel: 'critical',
    },
    {
        id: 'abb-g-platelets',
        type: 'info',
        module: 3,
        title: 'Low Platelets or Marrow Problem',
        body: `Have the blood film reviewed. [12] See the [Workup](#/node/abb-workup).

**Act now**
- Suspected TTP: draw ADAMTS13 before plasma, call hematology and do not wait for the result to treat; patients need urgent plasma exchange. [6][7]
- Suspected acute promyelocytic leukemia: call hematology and start ATRA on suspicion. [8]
- Headache or neurologic signs with low platelets: CT the head. [11][12]

- Acute leukemia: [Consult](#/tree/oncological-emergencies)
- Acute promyelocytic leukemia: [Consult](#/tree/oncological-emergencies)
- Aplastic anemia: [Consult](#/tree/thrombocytopenia)
- Drug-induced thrombocytopenia: [Consult](#/tree/thrombocytopenia)
- HELLP syndrome: [Consult](#/tree/htn-pregnancy)
- Hemolytic uremic syndrome: [Consult](#/tree/peds-stec-hus)
- Heparin-induced thrombocytopenia: [Consult](#/tree/thrombocytopenia) [18]
- Immune thrombocytopenia with severe bleeding: [Consult](#/tree/thrombocytopenia)
- Thrombotic thrombocytopenic purpura: [Consult](#/tree/ttp)`,
        citation: [6, 7, 8, 11, 12, 18],
        next: 'abb-triage',
    },
    {
        id: 'abb-g-clotting',
        type: 'info',
        module: 3,
        title: 'Clotting or Platelet-Function Problem',
        body: `In known hemophilia, give factor before tests or imaging. [14] See the [Workup](#/node/abb-workup).

- Acquired hemophilia A (long aPTT alone) [15]: [Consult](#/tree/hemophilia)
- Acute liver failure: acetaminophen overdose known or possible [68]: [Acetaminophen Overdose](#/tree/acetaminophen); other or unknown cause: [Hepatitis / Elevated Liver Enzymes](#/tree/hepatitis)
- Hemophilia with acute bleeding (long aPTT alone): [Consult](#/tree/hemophilia)
- Hypothyroidism with acquired von Willebrand syndrome: [Consult](#/tree/thyroid)
- Inherited platelet function disorder: [Work it up](#/node/abb-ddx)
- Liver disease coagulopathy: [Work it up](#/node/abb-ddx)
- Long-acting anticoagulant rodenticide poisoning (long PT, often with a long aPTT, and no warfarin): [Anticoagulant Reversal](#/tree/anticoag-reversal) and [first steps](#/node/abb-ddx) [22]
- Uremic platelet dysfunction: [Consult](#/tree/hd-emergencies)
- Vitamin K deficiency bleeding: [Consult](#/tree/vkdb)
- Von Willebrand disease: [Consult](#/tree/hemophilia)`,
        citation: [14, 15, 22, 68],
        next: 'abb-triage',
    },
    {
        id: 'abb-g-medicine',
        type: 'info',
        module: 3,
        title: 'Medicine, Toxin or Bite',
        body: `Record the drug, dose and last dose time. See the [Workup](#/node/abb-workup).

On a blood thinner, image the suspected bleeding site, including the head after injury or with new headache. [9][10] Drowsy, weak on one side or a head injury: CT head now, and open [Anticoagulant Reversal](#/tree/anticoag-reversal) with [Head Trauma](#/tree/head-trauma) or, with no injury, [Intracerebral Hemorrhage](#/tree/ich).

- Anticoagulant-associated major bleeding: [Consult](#/tree/anticoag-reversal)
- Antiplatelet or NSAID bruising: [Work it up](#/node/abb-ddx)
- Bleeding into the psoas or retroperitoneum: [Consult](#/tree/anticoag-reversal); age over 60 or known aneurysm (bedside aortic ultrasound now) [117]: [Aortic Aneurysm](#/tree/aortic-aneurysm)
- Long-acting anticoagulant rodenticide poisoning: [Anticoagulant Reversal](#/tree/anticoag-reversal) and [first steps](#/node/abb-ddx) [22]
- Snakebite coagulopathy: [Consult](#/tree/snake-envenomation)`,
        citation: [9, 10, 22, 117],
        next: 'abb-triage',
    },
    {
        id: 'abb-g-skin',
        type: 'question',
        module: 3,
        title: 'Skin, Vessel or Injury Cause',
        body: `Ask whether the story explains the bruises. [42]

- Accidental bruising: [First steps](#/node/abb-ddx), then [observe or discharge](#/node/abb-negative)
- Actinic (senile) purpura: [First steps](#/node/abb-ddx), then [observe or discharge](#/node/abb-negative)
- Assault, partner violence or elder abuse: [Work it up](#/node/abb-ddx); sexual assault: [Drug-Facilitated Sexual Assault](#/tree/dfsa-workup); strangled: [Neck Trauma](#/tree/neck-trauma)
- Child physical abuse: [Consult](#/tree/nat-screening)
- IgA vasculitis: [Consult](#/tree/systemic-vasculitis)
- Mechanical petechiae: [Work it up](#/node/abb-ddx)
- Scurvy: [Work it up](#/node/abb-ddx)`,
        options: [
            { label: 'Well-appearing with no red flags and every bleeding site examined: none of these fit, or a harmless cause with normal tests', next: 'abb-negative' },
            { label: 'Back to the diagnosis list', next: 'abb-triage' },
        ],
        citation: [42],
    },
    {
        id: 'abb-g-site',
        type: 'question',
        module: 3,
        title: 'Bleeding From One Site',
        body: `Examine the site first, then open its consult. The exam and tests for each site are in the [Workup](#/node/abb-workup).

- Acute mesenteric ischemia (CT angiography) [116]: [Consult](#/tree/mesenteric-ischemia)
- Aortoenteric fistula: [Consult](#/tree/gi-bleed-hub)
- Bleeding after menopause: [Consult](#/tree/aub) [54]
- Bleeding after surgery or a procedure: [Consult](#/tree/surgical-complications)
- Bleeding dialysis fistula or graft: [Consult](#/tree/bleeding-av-fistula)
- Bleeding from a tracheostomy: [Consult](#/tree/tracheo-innominate-fistula) [91]
- Bleeding from the ear: after an injury: [Head Trauma](#/tree/head-trauma); no injury: [Ear Infection](#/tree/ear-infection); [Ear Foreign Body](#/tree/ear-fb)
- Bleeding in a newborn: [Vitamin K deficiency bleeding](#/tree/vkdb); [Hemophilia](#/tree/hemophilia); scalp swelling after delivery: [Work it up](#/node/abb-ddx) [133]
- Bleeding in or around the brain or spinal cord: after an injury: [Head Trauma](#/tree/head-trauma); no injury: [Intracerebral Hemorrhage](#/tree/ich); sudden severe headache: [Subarachnoid Hemorrhage](#/tree/sah); on a blood thinner, also [Anticoagulant Reversal](#/tree/anticoag-reversal); new leg weakness (MRI of the spine and call neurosurgery) [88]: [cord compression, in Acute Transverse Myelitis](#/tree/transverse-myelitis)
- Bleeding in or around the eye: injury: [Ocular Trauma](#/tree/ocular-trauma); open globe: [Open Globe Injury](#/tree/globe-rupture); tense bulging eye with vision loss: [Lateral Canthotomy](#/tree/lateral-canthotomy); no injury: [Monocular Vision Loss Hub](#/tree/monocular-vision-loss-hub)
- Blood in the urine: dark urine with muscle pain, or a positive dipstick with no red cells (send CK) [137]: [Rhabdomyolysis](#/tree/rhabdomyolysis); dysuria, frequency or fever: [UTI-Adult](#/tree/adult-uti); colicky flank pain: [Renal Colic](#/tree/renal-colic); cannot pass urine: [Acute Urinary Retention](#/tree/urinary-retention); injury or none of these: [Work it up](#/node/abb-ddx)
- Carotid blowout, after treatment for head and neck cancer (CT angiography of the head and neck) [113]: [Work it up](#/node/abb-ddx)
- Cervicitis or bleeding after intercourse: [STI Comprehensive](#/tree/sti-comprehensive) [82]; cervical polyp, or bleeding that continues: [Abnormal Uterine Bleeding](#/tree/aub); a cervix that looks like cancer: urgent gynecology referral [95]
- Dental extraction bleeding: [Consult](#/tree/dental-extraction-complications)
- Ectopic pregnancy or miscarriage: [Consult](#/tree/first-trimester)
- Epistaxis: [Consult](#/tree/epistaxis)
- Gastrointestinal bleeding in a child: [GI Bleed Hub](#/tree/gi-bleed-hub); colicky pain: [Intussusception](#/tree/intussusception); possible swallowed battery: [Button Battery Ingestion](#/tree/button-battery)
- Heavy or irregular periods, not pregnant: [Consult](#/tree/aub)
- Hematoma threatening the airway (call anesthesia, ENT and surgery now) [77]: after neck surgery: [Complications](#/tree/surgical-complications); after an injury: [Neck Trauma](#/tree/neck-trauma); on a blood thinner: [Anticoagulant Reversal](#/tree/anticoag-reversal)
- Hemoptysis, small volume and PE unlikely: [Consult](#/tree/hemoptysis-hub); suspected tuberculosis: [Tuberculosis](#/tree/tuberculosis)
- Large-volume hemoptysis (CT angiography of the chest) [107]: [Consult](#/tree/massive-hemoptysis)
- Lower gastrointestinal bleeding: blood only on wiping, or a lump or pain at the anus: [Rectal Bleeding Hub](#/tree/anorectal-bleeding-hub); heavier bleeding: [Lower GI Bleed](#/tree/lower-gi-bleed)
- Open wound or injury with heavy bleeding: [ATLS: Trauma Survey](#/tree/atls); shock: [Massive Transfusion Protocol](#/tree/massive-transfusion); [Laceration Repair](#/tree/laceration-repair)
- Other vaginal bleeding: [Consult](#/tree/vaginal-bleeding-hub)
- Pelvic inflammatory disease (tender cervix, uterus or adnexa on bimanual exam) [139]: [Consult](#/tree/pid)
- Placenta previa: [Consult](#/tree/vaginal-bleeding-hub)
- Placental abruption: after an injury: [Pregnancy in Trauma](#/tree/pregnancy-trauma); no injury: [Vaginal Bleeding Hub](#/tree/vaginal-bleeding-hub)
- Post-tonsillectomy hemorrhage: [Consult](#/tree/post-tonsillectomy-bleed)
- Postpartum hemorrhage, on the day or weeks later: [Consult](#/tree/pph)
- Pulmonary embolism (CT pulmonary angiography) [103][105]: [Consult](#/tree/pe-treatment); pregnant: [PE in Pregnancy](#/tree/pe-pregnancy)
- Swollen joint or tense muscle: [Acute Monoarthritis Hub](#/tree/acute-monoarthritis-hub); tense limb: [Compartment Syndrome](#/tree/compartment-syndrome)
- Upper gastrointestinal bleeding: [Consult](#/tree/upper-gi-bleed)
- Variceal bleeding [115]: [Consult](#/tree/upper-gi-bleed)`,
        options: [
            { label: 'Well-appearing with no red flags and every bleeding site examined: none of these fit, or a harmless cause with normal tests', next: 'abb-negative' },
            { label: 'Back to the diagnosis list', next: 'abb-triage' },
        ],
        citation: [54, 77, 82, 88, 91, 95, 103, 105, 107, 113, 115, 116, 133, 137, 139],
    },
    // ---------------------------------------------------------------------
    // MODULE 4 - DISPOSITION
    // ---------------------------------------------------------------------
    {
        id: 'abb-negative',
        type: 'result',
        module: 4,
        title: 'Negative Workup: Observe or Discharge',
        body: `**Discharge**
Discharge only if all of these are true:
- The patient looks well with normal vital signs.
- Bleeding has stopped.
- Every bleeding site has been examined and tested as listed below, and the cause is found or follow-up is booked.
- There is no headache, neurologic sign, fever or spreading rash, and no mucosal bleeding apart from one examined site that has stopped.
- The platelet count, film, PT and aPTT are normal or not needed.
- The injury story fits and home is safe.

**Do not discharge until the bleeding site is examined**
- Vaginal: pregnancy test and pelvic exam (rarely needed in adolescents; no internal exam before puberty). [54][55][94] A positive pregnancy test needs transvaginal ultrasound before discharge; no pregnancy seen in the uterus does not rule out ectopic pregnancy. [61][121] After intercourse or between periods, also send STI tests. [82] After delivery, also pelvic ultrasound. [83]
- Rectal: rectal exam and hemoglobin. [51]
- Urine: urinalysis with microscopy. [67] Positive dipstick with no red cells: not home until CK is back and rhabdomyolysis and hemolysis are excluded. [137]
- Coughed-up blood: chest X-ray [52], and, if pulmonary embolism is possible, it is ruled out with the Wells score and D-dimer, or CT pulmonary angiography; in pregnancy use [PE in Pregnancy](#/tree/pe-pregnancy). A normal chest X-ray does not exclude it. [103][104]
- Neck swelling after surgery, an injury or on a blood thinner: airway examined. [77][112]
- Mouth, nose, throat or neck after head and neck cancer treatment: ENT review, with CT angiography of the head and neck if carotid blowout is possible, even if the bleeding has stopped. [113][114]
- Ear after an injury: CT head for a skull base fracture. [85][120]
- Nose, mouth or eye: look at the bleeding point, and check visual acuity for the eye. [49][89]
- Joint or limb injury: X-ray, and check pulses, sensation and movement.
- Chest or abdominal injury with lower rib, flank or abdominal pain: CT of the abdomen and pelvis with IV contrast before discharge. [136]

**Observe and recheck**
- Petechiae are new.
- Fever is present.
- A poison may have been taken.
- The patient takes an anticoagulant and hit their head, after imaging as set out under Anticoagulant-associated major bleeding.

Do not discharge an infant with an unexplained bruise. [16][41]

**Return at once for**
- Bleeding that does not stop with firm pressure.
- Black stool, or blood in vomit or urine.
- Coughing up blood again, chest pain or trouble breathing.
- A new purple or spreading rash, or fever.
- Severe headache, confusion or fainting.
- A swollen painful joint, or any head injury.
- Becoming more unwell, or any new concern. [3]

**Follow-up**
- Primary care review within 1 week, with a repeat CBC if petechiae were present or any count was borderline.
- Refer to hematology for repeated bleeding, a family history, bleeding after dental work or surgery, or heavy periods, even when screening tests are normal. [19][34]
- Bleeding after menopause: prompt gynecology review, even if it has stopped. [54]
- Visible blood in the urine with no clear cause: urology review, above all at age 45 or over. [95]
- Hemoptysis with no clear cause at age 40 or over: urgent lung cancer referral. [95]
- Suggested timing is clinical judgment; adapt to local practice.`,
        recommendation: 'Discharge the well patient with no red flags, stopped bleeding, an examined bleeding site and a safe home. Observe if any concern remains.',
        citation: [3, 16, 19, 34, 41, 49, 51, 52, 54, 55, 61, 67, 77, 82, 83, 85, 89, 94, 95, 103, 104, 112, 113, 114, 120, 121, 136, 137],
        safetyLevel: 'warning',
        confidence: 'recommended',
    },
];
export const ABNORMAL_BLEEDING_BRUISING_HUB_NODE_COUNT = ABNORMAL_BLEEDING_BRUISING_HUB_NODES.length;
export const ABNORMAL_BLEEDING_BRUISING_HUB_MODULE_LABELS = [
    'Sick Check',
    'Ask and Workup',
    'Diagnosis List',
    'Disposition',
];
export const ABNORMAL_BLEEDING_BRUISING_HUB_CITATIONS = [
    { num: 1, text: "The 'Petechiae in children' (PiC) study: evaluating potential clinical decision rules for the management of feverish children with non-blanching rashes (study protocol, prospective diagnostic accuracy study). https://pmc.ncbi.nlm.nih.gov/articles/PMC6065062/" },
    { num: 2, text: 'Incidence of bacteremia in infants and children with fever and petechiae. https://pubmed.ncbi.nlm.nih.gov/9329416/' },
    { num: 3, text: "Royal Children's Hospital Melbourne Clinical Practice Guideline: Fever and petechiae/purpura. https://www.rch.org.au/clinicalguide/guideline_index/fever_and_petechiae_purpura/" },
    { num: 4, text: 'Updated definition and scoring of disseminated intravascular coagulation in 2025: communication from the ISTH SSC Subcommittee on Disseminated Intravascular Coagulation. https://pubmed.ncbi.nlm.nih.gov/40216223/' },
    { num: 5, text: 'Guidelines for the diagnosis and management of disseminated intravascular coagulation. British Committee for Standards in Haematology. https://pubmed.ncbi.nlm.nih.gov/19222477/' },
    { num: 6, text: 'ISTH guidelines for the diagnosis of thrombotic thrombocytopenic purpura. https://pubmed.ncbi.nlm.nih.gov/32914582/' },
    { num: 7, text: 'Derivation and external validation of the PLASMIC score for rapid assessment of adults with thrombotic microangiopathies: a cohort study. https://pubmed.ncbi.nlm.nih.gov/28259520/' },
    { num: 8, text: 'Analysis of factors affecting hemorrhagic diathesis and overall survival in patients with acute promyelocytic leukemia. https://pmc.ncbi.nlm.nih.gov/articles/PMC4642018/' },
    { num: 9, text: 'Anticoagulant Reversal Strategies in the Emergency Department Setting: Recommendations of a Multidisciplinary Expert Panel. https://pubmed.ncbi.nlm.nih.gov/31732375/' },
    { num: 10, text: 'The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. https://pmc.ncbi.nlm.nih.gov/articles/PMC9977110/' },
    { num: 11, text: 'Reference guide for the diagnosis of adult primary immune thrombocytopenia, 2023 edition. https://pmc.ncbi.nlm.nih.gov/articles/PMC10770234/' },
    { num: 12, text: "Royal Children's Hospital Melbourne Clinical Practice Guideline: Immune thrombocytopenic purpura. https://www.rch.org.au/clinicalguide/guideline_index/immune_thrombocytopenic_purpura/" },
    { num: 13, text: 'Complications of haemophilia in babies (first two years of life): a report from the Centers for Disease Control and Prevention Universal Data Collection System. https://pmc.ncbi.nlm.nih.gov/articles/PMC5354941/' },
    { num: 14, text: 'MASAC Document 257: Guidelines for Emergency Department Management of Individuals with Hemophilia and Other Bleeding Disorders. https://bleeding.org/healthcare-professionals/guidelines-on-care/masac-documents/masac-document-257-guidelines-for-emergency-department-management-of-individuals-with-hemophilia-and-other-bleeding-disorders' },
    { num: 15, text: 'International recommendations on the diagnosis and treatment of acquired hemophilia A. https://pmc.ncbi.nlm.nih.gov/articles/PMC7327664/' },
    { num: 16, text: 'Validation of a Clinical Decision Rule to Predict Abuse in Young Children Based on Bruising Characteristics. https://pmc.ncbi.nlm.nih.gov/articles/PMC8047759/' },
    { num: 17, text: 'Increasing the dose of oral vitamin K prophylaxis and its effect on bleeding risk. https://pmc.ncbi.nlm.nih.gov/articles/PMC6565637/' },
    { num: 18, text: 'American Society of Hematology 2018 guidelines for management of venous thromboembolism: heparin-induced thrombocytopenia. https://pubmed.ncbi.nlm.nih.gov/30482768/' },
    { num: 19, text: 'ASH ISTH NHF WFH 2021 guidelines on the diagnosis of von Willebrand disease. https://pubmed.ncbi.nlm.nih.gov/33570651/' },
    { num: 20, text: "Royal Children's Hospital Melbourne Clinical Practice Guideline: IgA vasculitis (Henoch-Schonlein purpura). https://www.rch.org.au/clinicalguide/guideline_index/HenochSchonlein_Purpura/" },
    { num: 21, text: 'Diagnosis and Management of Tickborne Rickettsial Diseases: Rocky Mountain Spotted Fever and Other Spotted Fever Group Rickettsioses, Ehrlichioses, and Anaplasmosis - United States (MMWR Recommendations and Reports). https://www.cdc.gov/mmwr/volumes/65/rr/rr6502a1.htm' },
    { num: 22, text: 'Notes from the Field: Coagulopathy Associated with Brodifacoum Poisoning - Florida, December 2021. https://www.cdc.gov/mmwr/volumes/71/wr/mm7140a5.htm' },
    { num: 23, text: "Scurvy, an old story in a new time: The hematologist's experience. https://pubmed.ncbi.nlm.nih.gov/30704850/" },
    { num: 24, text: 'Prevalence and distribution of occult fractures on skeletal surveys in children with suspected non-accidental trauma imaged or reviewed in a tertiary Dutch hospital. https://pmc.ncbi.nlm.nih.gov/articles/PMC7385004/' },
    { num: 25, text: 'CDC Yellow Book: Dengue. https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/dengue.html' },
    { num: 26, text: 'Clinical Care of Dengue. https://www.cdc.gov/dengue/hcp/clinical-care/index.html' },
    { num: 27, text: 'Survival Outcomes and Treatment Modalities in Aplastic Anaemia Patients: A Six-Year Retrospective Study at Muhimbili National Hospital, Tanzania. https://pmc.ncbi.nlm.nih.gov/articles/PMC13854801/' },
    { num: 28, text: 'A decade of acquired aplastic anemia: insights from a Central South African Center. https://pmc.ncbi.nlm.nih.gov/articles/PMC12271873/' },
    { num: 29, text: 'Incidence and risk factors of Vancomycin-induced thrombocytopenia: a six-year real-world study. https://pmc.ncbi.nlm.nih.gov/articles/PMC11697819/' },
    { num: 30, text: 'Diagnosis of HELLP Syndrome: A 10-Year Survey in a Perinatology Centre. https://pmc.ncbi.nlm.nih.gov/articles/PMC6339138/' },
    { num: 31, text: 'Hemolytic uremic syndrome caused by Shiga toxin–producing Escherichia coli in children: incidence, risk factors, and clinical outcome. https://pmc.ncbi.nlm.nih.gov/articles/PMC7385025/' },
    { num: 32, text: 'Risk Factors for Short- and Long-Term Outcomes in Children With STEC-HUS/D+ HUS: A Single-Center Experience. https://pmc.ncbi.nlm.nih.gov/articles/PMC6287298/' },
    { num: 33, text: 'Inter-society consensus on the management of acute bloody diarrhea and shiga toxin-producing Escherichia coli infection in the molecular microbiology era. https://pmc.ncbi.nlm.nih.gov/articles/PMC13270685/' },
    { num: 34, text: 'Bleeding phenotype and diagnostic characterization of patients with congenital platelet defects. https://pmc.ncbi.nlm.nih.gov/articles/PMC7540397/' },
    { num: 35, text: 'Diagnostic utility of the ISTH bleeding assessment tool in patients with suspected platelet function disorders. https://pmc.ncbi.nlm.nih.gov/articles/PMC6852182/' },
    { num: 36, text: 'Coagulopathy is not predictive of bleeding in patients with acute decompensation of cirrhosis and acute-on-chronic liver failure. https://pmc.ncbi.nlm.nih.gov/articles/PMC8518681/' },
    { num: 37, text: 'Coexistence of Elevated Mean Platelet Volume and Bleeding Symptoms in Chronic Kidney Disease: A Discordant Hemostatic Profile. https://pmc.ncbi.nlm.nih.gov/articles/PMC13395475/' },
    { num: 38, text: 'Whole Blood Platelet Aggregation and Release Reaction Testing in Uremic Patients. https://pmc.ncbi.nlm.nih.gov/articles/PMC3708384/' },
    { num: 39, text: 'P1631: A retrospective study of patients with bruising referred to a clotting disorders clinic in a district general hospital in UK. https://pmc.ncbi.nlm.nih.gov/articles/PMC10429868/' },
    { num: 40, text: 'Unified treatment algorithm for the management of crotaline snakebite in the United States: results of an evidence-informed consensus workshop. https://pmc.ncbi.nlm.nih.gov/articles/PMC3042971/' },
    { num: 41, text: 'Patterns of bruising in preschool children with inherited bleeding disorders: a longitudinal study. https://pmc.ncbi.nlm.nih.gov/articles/PMC5754865/' },
    { num: 42, text: "Royal Children's Hospital Melbourne Clinical Practice Guideline: Child abuse. https://www.rch.org.au/clinicalguide/guideline_index/Child_Abuse/" },
    { num: 43, text: 'Senile Purpura: Clinical Features and Related Factors. https://pmc.ncbi.nlm.nih.gov/articles/PMC7992766/' },
    { num: 44, text: 'Identifying Injury Patterns Associated with Physical Elder Abuse: Analysis of Legally Adjudicated Cases. https://pmc.ncbi.nlm.nih.gov/articles/PMC7924666/' },
    { num: 45, text: 'CAEP Position Statement Executive Summary: Where is the love? Intimate partner violence (IPV) in the Emergency Department (ED). https://pmc.ncbi.nlm.nih.gov/articles/PMC9579564/' },
    { num: 46, text: 'UK Kidney Association Clinical Practice Guideline on vascular access for haemodialysis. https://pmc.ncbi.nlm.nih.gov/articles/PMC12351868/' },
    { num: 47, text: 'Post-extraction bleeding in patients on direct oral anticoagulants. https://pmc.ncbi.nlm.nih.gov/articles/PMC11372225/' },
    { num: 48, text: 'Analysis of Risk Factors for Post-Extraction Bleeding and Study on Emergency Intervention Strategies. https://pmc.ncbi.nlm.nih.gov/articles/PMC11108756/' },
    { num: 49, text: "Royal Children's Hospital Melbourne Clinical Practice Guideline: Epistaxis. https://www.rch.org.au/clinicalguide/guideline_index/Epistaxis/" },
    { num: 50, text: 'Guidelines for Nonvariceal Upper Gastrointestinal Bleeding. https://pmc.ncbi.nlm.nih.gov/articles/PMC7492499/' },
    { num: 51, text: 'Management of Patients with Acute Lower Gastrointestinal Bleeding. https://pmc.ncbi.nlm.nih.gov/articles/PMC5099081/' },
    { num: 52, text: '2018 Korean Clinical Imaging Guideline for Hemoptysis. https://pmc.ncbi.nlm.nih.gov/articles/PMC6082761/' },
    { num: 53, text: "Perth Children's Hospital Emergency Department Guideline: Post tonsillectomy haemorrhage. https://pch.health.wa.gov.au/For-health-professionals/Emergency-Department-Guidelines/Post-tonsillectomy-haemorrhage" },
    { num: 54, text: 'Visually directed hysteroscopic biopsy in the evaluation of abnormal uterine bleeding and postmenopausal bleeding: a Joint Society Practice Guideline. https://pmc.ncbi.nlm.nih.gov/articles/PMC13575355/' },
    { num: 55, text: "Royal Children's Hospital Melbourne Clinical Practice Guideline: Adolescent gynaecology - heavy menstrual bleeding. https://www.rch.org.au/clinicalguide/guideline_index/Adolescent_Gynaecology_-_Heavy_Menstrual_Bleeding/" },
    { num: 56, text: 'RCH Clinical Practice Guideline: Fever and petechiae / purpura. https://www.rch.org.au/clinicalguide/guideline_index/fever_and_petechiae_purpura/' },
    { num: 57, text: 'Pierce MC et al. Validation of a Clinical Decision Rule to Predict Abuse in Young Children Based on Bruising Characteristics. JAMA Netw Open 2021. https://pmc.ncbi.nlm.nih.gov/articles/PMC8047759/' },
    { num: 58, text: 'CDC MMWR 2016;65(RR-2): Diagnosis and Management of Tickborne Rickettsial Diseases. https://www.cdc.gov/mmwr/volumes/65/rr/rr6502a1.htm' },
    { num: 61, text: 'Beta-human chorionic gonadotropin levels and the likelihood of ectopic pregnancy in emergency department patients with abdominal pain or vaginal bleeding. https://pubmed.ncbi.nlm.nih.gov/12574008/' },
    { num: 62, text: 'Spontaneous retroperitoneal hematoma: etiology, characteristics, management, and outcome. https://pubmed.ncbi.nlm.nih.gov/21911282/' },
    { num: 63, text: 'Aortoenteric fistula and perigraft infection: evaluation with CT. https://pubmed.ncbi.nlm.nih.gov/2315475/' },
    { num: 64, text: 'Management of Patients With Acute Lower Gastrointestinal Bleeding: An Updated ACG Guideline. https://pubmed.ncbi.nlm.nih.gov/36735555/' },
    { num: 65, text: 'Antepartum haemorrhage (APH) guideline, NHS Greater Glasgow and Clyde. https://rightdecisions.scot.nhs.uk/ggc-clinical-guidelines/maternity/common-obstetric-problems-maternity-assessment/antepartum-haemorrhage-aph-1036' },
    { num: 66, text: 'Acquired von Willebrand syndrome in patients with overt hypothyroidism: a prospective cohort study. https://pubmed.ncbi.nlm.nih.gov/24118466/' },
    { num: 67, text: 'Microhematuria: AUA/SUFU Guideline. https://pubmed.ncbi.nlm.nih.gov/32698717/' },
    { num: 68, text: 'Development of a Model to Predict Transplant-free Survival of Patients With Acute Liver Failure. https://pubmed.ncbi.nlm.nih.gov/27085756/' },
    { num: 69, text: 'Association of Acetaminophen (Paracetamol) Use With Severity and Outcomes in Patients With Viral Hepatitis-Associated Acute Liver Failure. https://pubmed.ncbi.nlm.nih.gov/38994834/' },
    { num: 70, text: 'Infective Endocarditis-Associated Purpura and Glomerulonephritis Mimicking IgA Vasculitis: A Diagnostic Pitfall. https://pubmed.ncbi.nlm.nih.gov/34343512/' },
    { num: 71, text: 'ACR Appropriateness Criteria Infective Endocarditis. https://pubmed.ncbi.nlm.nih.gov/33958118/' },
    { num: 72, text: 'Bullous skin signs and laboratory surgical indicators can quickly and effectively differentiate necrotizing fasciitis from cellulitis. https://pubmed.ncbi.nlm.nih.gov/36521588/' },
    { num: 73, text: '2018 WSES/SIS-E consensus conference: recommendations for the management of skin and soft-tissue infections. https://pmc.ncbi.nlm.nih.gov/articles/PMC6295010/' },
    { num: 74, text: 'Clinical presentation and risk factors of placental abruption. https://pubmed.ncbi.nlm.nih.gov/16752262/' },
    { num: 75, text: 'FIGO recommendations on the management of postpartum hemorrhage 2022. https://pmc.ncbi.nlm.nih.gov/articles/PMC9313855/' },
    { num: 76, text: 'Perioperative Management of Patients With Atrial Fibrillation Receiving a Direct Oral Anticoagulant. https://pubmed.ncbi.nlm.nih.gov/31380891/' },
    { num: 77, text: 'Management of haematoma after thyroid surgery: systematic review and multidisciplinary consensus guidelines (Difficult Airway Society, BAETS, ENT UK). https://pubmed.ncbi.nlm.nih.gov/34545943/' },
    { num: 78, text: 'Colonoscopic evaluation of minimal rectal bleeding in average-risk patients for colorectal cancer. https://pubmed.ncbi.nlm.nih.gov/19030208/' },
    { num: 79, text: 'Evans syndrome in adults - incidence, prevalence, and survival in a nationwide cohort. https://pubmed.ncbi.nlm.nih.gov/31292991/' },
    { num: 80, text: 'Royal Children\'s Hospital Melbourne Clinical Practice Guideline: Haematuria. https://www.rch.org.au/clinicalguide/guideline_index/Haematuria/' },
    { num: 81, text: 'CDC Yellow Book: Malaria. https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/malaria.html' },
    { num: 82, text: 'CDC Sexually Transmitted Infections Treatment Guidelines, 2021: Urethritis and Cervicitis. https://www.cdc.gov/std/treatment-guidelines/urethritis-and-cervicitis.htm' },
    { num: 83, text: 'ACR Appropriateness Criteria: Postpartum Hemorrhage. https://pubmed.ncbi.nlm.nih.gov/33153557/' },
    { num: 84, text: 'Medical management of secondary postpartum haemorrhage: a prospective cohort study. https://pubmed.ncbi.nlm.nih.gov/35699126/' },
    { num: 85, text: 'NICE guideline NG232: Head injury: assessment and early management. https://www.nice.org.uk/guidance/ng232/chapter/Recommendations' },
    { num: 86, text: 'ACR Appropriateness Criteria: Cerebrovascular Disease. https://pubmed.ncbi.nlm.nih.gov/28473091/' },
    { num: 87, text: 'ACR Appropriateness Criteria: Head Trauma, 2021 Update. https://pubmed.ncbi.nlm.nih.gov/33958108/' },
    { num: 88, text: 'Spontaneous Spinal Epidural Hematoma: Correlation of Timing of Surgical Decompression and MRI Findings with Functional Neurological Outcome. https://pubmed.ncbi.nlm.nih.gov/30336292/' },
    { num: 89, text: 'Royal Children\'s Hospital Melbourne Clinical Practice Guideline: Acute eye injury. https://www.rch.org.au/clinicalguide/guideline_index/Acute_eye_injury/' },
    { num: 90, text: 'MRI findings in adolescent patients with acute traumatic knee hemarthrosis. https://pubmed.ncbi.nlm.nih.gov/23147616/' },
    { num: 91, text: 'Tracheo-innominate artery fistula: diagnosis and surgical management. https://pubmed.ncbi.nlm.nih.gov/23345194/' },
    { num: 92, text: 'Royal Children\'s Hospital Melbourne Clinical Practice Guideline: Intussusception. https://www.rch.org.au/clinicalguide/guideline_index/Intussusception/' },
    { num: 93, text: 'National Capital Poison Center: Button Battery Ingestion Triage and Treatment Guideline. https://www.poison.org/battery/guideline' },
    { num: 94, text: 'Royal Children\'s Hospital Melbourne Clinical Practice Guideline: Vulval and vaginal conditions. https://www.rch.org.au/clinicalguide/guideline_index/Vulval_and_vaginal_conditions/' },
    { num: 95, text: 'NICE guideline NG12: Suspected cancer: recognition and referral. https://www.nice.org.uk/guidance/ng12/chapter/Recommendations-organised-by-site-of-cancer' },
    { num: 96, text: 'Traumatic hemarthrosis of the knee joint: clinical significance of nuclear magnetic resonance tomography. https://pubmed.ncbi.nlm.nih.gov/9005578/' },
    { num: 97, text: 'Acute compartment syndrome. Who is at risk? https://pubmed.ncbi.nlm.nih.gov/10755426/' },
    { num: 98, text: 'Retrobulbar Hematoma: Presentation, Management, and Visual Outcomes. https://pubmed.ncbi.nlm.nih.gov/39704540/' },
    { num: 99, text: 'ACG Clinical Guideline: Management of Patients With Acute Lower Gastrointestinal Bleeding. https://pubmed.ncbi.nlm.nih.gov/26925883/' },
    { num: 100, text: 'ACOG Committee Opinion No. 734: The Role of Transvaginal Ultrasonography in Evaluating the Endometrium of Women With Postmenopausal Bleeding. https://pubmed.ncbi.nlm.nih.gov/29683909/' },
    { num: 101, text: 'CDC Yellow Book: Malaria. https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/malaria.html' },
    { num: 102, text: 'CDC: Viral Hemorrhagic Fevers, clinical screening and diagnosis for healthcare providers. https://www.cdc.gov/viral-hemorrhagic-fevers/hcp/diagnosis-testing/index.html' },
    { num: 103, text: "NICE guideline NG158: Venous thromboembolic diseases: diagnosis, management and thrombophilia testing. https://www.nice.org.uk/guidance/ng158/chapter/Recommendations" },
    { num: 104, text: "A prospective evaluation of hemoptysis cases in a tertiary referral hospital. https://pubmed.ncbi.nlm.nih.gov/20565491/" },
    { num: 105, text: "ACR Appropriateness Criteria: Suspected Pulmonary Embolism, 2022 Update. https://pubmed.ncbi.nlm.nih.gov/36436972/" },
    { num: 106, text: "History and physical examination in acute pulmonary embolism in patients without preexisting cardiac or pulmonary disease. https://pubmed.ncbi.nlm.nih.gov/7468469/" },
    { num: 107, text: "ACR Appropriateness Criteria: Hemoptysis. https://pubmed.ncbi.nlm.nih.gov/32370959/" },
    { num: 108, text: "Severe hemoptysis of pulmonary arterial origin: signs and role of multidetector row CT angiography. https://pubmed.ncbi.nlm.nih.gov/17989162/" },
    { num: 109, text: "Acute management of aortobronchial and aortoesophageal fistulas using thoracic endovascular aortic repair. https://pubmed.ncbi.nlm.nih.gov/19481408/" },
    { num: 110, text: "NICE guideline NG33: Tuberculosis. https://www.nice.org.uk/guidance/ng33/chapter/Recommendations" },
    { num: 111, text: "Post-thyroidectomy cervical hematoma. https://pubmed.ncbi.nlm.nih.gov/15902052/" },
    { num: 112, text: "Management of Spontaneous Neck Hematoma in Patients on Anticoagulant Therapy: Our Experience from a Tertiary Care Center. https://pubmed.ncbi.nlm.nih.gov/35437479/" },
    { num: 113, text: "CT angiography findings in carotid blowout syndrome and its role as a predictor of 1-year survival. https://pubmed.ncbi.nlm.nih.gov/23969344/" },
    { num: 114, text: "Retrospective analysis of massive epistaxis and pseudoaneurysms in nasopharyngeal carcinoma after radiotherapy. https://pubmed.ncbi.nlm.nih.gov/34623497/" },
    { num: 115, text: "Baveno VII - Renewing consensus in portal hypertension. https://pmc.ncbi.nlm.nih.gov/articles/PMC11090185/" },
    { num: 116, text: "Acute mesenteric ischemia: guidelines of the World Society of Emergency Surgery. https://pmc.ncbi.nlm.nih.gov/articles/PMC5545843/" },
    { num: 117, text: "NICE guideline NG156: Abdominal aortic aneurysm: diagnosis and management. https://www.nice.org.uk/guidance/ng156/chapter/Recommendations" },
    { num: 118, text: "Kidney and uro-trauma: WSES-AAST guidelines. https://pmc.ncbi.nlm.nih.gov/articles/PMC6886230/" },
    { num: 119, text: "NICE guideline NG228: Subarachnoid haemorrhage caused by a ruptured aneurysm: diagnosis and management. https://www.nice.org.uk/guidance/ng228/chapter/Recommendations" },
    { num: 120, text: "Which craniofacial fractures are associated with external auditory canal bleeding? https://pubmed.ncbi.nlm.nih.gov/24075233/" },
    { num: 121, text: "The accuracy of transvaginal ultrasonography for the diagnosis of ectopic pregnancy prior to surgery. https://pubmed.ncbi.nlm.nih.gov/15695311/" },
    { num: 122, text: "Free fluid in Morison's pouch on bedside ultrasound predicts need for operative intervention in suspected ectopic pregnancy. https://pubmed.ncbi.nlm.nih.gov/17554008/" },
    { num: 123, text: "ACR Appropriateness Criteria: Second and Third Trimester Vaginal Bleeding. https://pubmed.ncbi.nlm.nih.gov/33153560/" },
    { num: 124, text: "Guidelines for the management of vasa previa. Society of Obstetricians and Gynaecologists of Canada. https://pubmed.ncbi.nlm.nih.gov/19772710/" },
    { num: 125, text: "Incidence, Risk Factors, and Outcomes of Complete Uterine Rupture: A 10-Year Single-Center Retrospective Study. https://pubmed.ncbi.nlm.nih.gov/41161685/" },
    { num: 126, text: "Amniotic fluid embolism: diagnosis and management. Society for Maternal-Fetal Medicine. https://pubmed.ncbi.nlm.nih.gov/26987420/" },
    { num: 127, text: "The outcome of septic abortion: a tertiary care hospital experience. https://pubmed.ncbi.nlm.nih.gov/25136172/" },
    { num: 128, text: "Risk factors for the development of retroperitoneal hematoma after percutaneous coronary intervention in the era of glycoprotein IIb/IIIa inhibitors and vascular closure devices. https://pubmed.ncbi.nlm.nih.gov/15680713/" },
    { num: 129, text: "Sentinel bleeding after pancreaticoduodenectomy: a disregarded sign. https://pubmed.ncbi.nlm.nih.gov/17952516/" },
    { num: 130, text: "NICE guideline NG39: Major trauma: assessment and initial management. https://www.nice.org.uk/guidance/ng39/chapter/Recommendations" },
    { num: 131, text: "Evaluation and management of penetrating lower extremity arterial trauma: an Eastern Association for the Surgery of Trauma practice management guideline. https://pubmed.ncbi.nlm.nih.gov/23114487/" },
    { num: 132, text: "International registry on factor XIII deficiency: a basis formed mostly on European data. https://pubmed.ncbi.nlm.nih.gov/17549292/" },
    { num: 133, text: "Subgaleal hemorrhage: risk factors and outcomes. https://pubmed.ncbi.nlm.nih.gov/21995823/" },
    { num: 134, text: "Royal Children's Hospital Melbourne Clinical Practice Guideline: Vomiting. https://www.rch.org.au/clinicalguide/guideline_index/Vomiting/" },
    { num: 135, text: "Bleeding meckel's diverticulum: A study of the accuracy of pertechnetate scintigraphy as a diagnostic tool. https://pubmed.ncbi.nlm.nih.gov/29103471/" },
    { num: 136, text: "Selective nonoperative management of blunt splenic injury: an Eastern Association for the Surgery of Trauma practice management guideline. https://pubmed.ncbi.nlm.nih.gov/23114484/" },
    { num: 137, text: "Rhabdomyolysis: an American Association for the Surgery of Trauma Critical Care Committee Clinical Consensus Document. https://pmc.ncbi.nlm.nih.gov/articles/PMC8804685/" },
    { num: 138, text: "Statin toxicity from macrolide antibiotic coprescription: a population-based cohort study. https://pubmed.ncbi.nlm.nih.gov/23778904/" },
    { num: 139, text: "CDC Sexually Transmitted Infections Treatment Guidelines, 2021: Pelvic Inflammatory Disease. https://www.cdc.gov/std/treatment-guidelines/pid.htm" },
];
