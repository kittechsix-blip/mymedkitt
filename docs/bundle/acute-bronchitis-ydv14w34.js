import"./shared-ak41wf4b.js";var n=[{text:"Abnormal vital signs or focal lung findings: look for pneumonia",nodeId:"bron-xray"},{text:"No pneumonia: do not prescribe an antibiotic",nodeId:"bron-treat"},{text:"Ask about ACE inhibitors in any lingering cough",nodeId:"bron-ace"},{text:"Hemoptysis, weight loss or a smoker with a new cough: image and follow up",nodeId:"bron-danger"}],e=[{id:"bron-start",type:"info",module:1,title:"Acute Bronchitis & Lingering Cough",body:`[Acute Bronchitis Steps Summary](#/info/acute-bronchitis-steps)

**This is for an adult with cough and no known pneumonia.** Acute bronchitis is mainly cough, with or without sputum, for up to 3 weeks, with no other explanation. [1]

**First look**

• Heart rate, respiratory rate, temperature, pulse oximetry, lung exam
• Low oxygen, respiratory distress or sepsis: treat that first

**Go elsewhere for**

• Infant with cough: [Bronchiolitis](#/tree/bronchiolitis)
• Coughing fits, whoop or vomiting after cough: [Pertussis](#/tree/pertussis) [11]
• Wheeze with known disease: [Asthma](#/tree/asthma-exacerbation) or [COPD](#/tree/copd-exacerbation)
• Blood in the sputum: [Hemoptysis](#/tree/hemoptysis-hub)
• Influenza or COVID-19 season: [Influenza and COVID-19](#/tree/influenza-covid)`,citation:[1,11],next:"bron-xray",summary:"Look for pneumonia and the other causes before calling it bronchitis"},{id:"bron-xray",type:"question",module:1,title:"Does this patient need a chest film?",body:`Pneumonia is uncommon in healthy adults with **all** of these normal: [3]

• Heart rate under 100
• Respiratory rate under 24
• Oral temperature under 38 °C
• Lung exam: no focal consolidation, egophony or abnormal fremitus

No vital sign abnormality and a clear chest lower the likelihood enough that further testing may be unnecessary. No single finding rules pneumonia in. [4] Colored sputum does not mean bacteria. [3]`,citation:[3,4],options:[{label:"Any abnormal vital sign or focal lung finding",next:"bron-film",urgency:"urgent"},{label:"Hemoptysis, weight loss, or a smoker with a new or changed cough",next:"bron-danger",urgency:"urgent"},{label:"Cough for more than 3 weeks",next:"bron-persistent"},{label:"All normal, cough 3 weeks or less",next:"bron-treat"}],summary:"Image for abnormal vital signs or lung exam; otherwise usually not"},{id:"bron-film",type:"info",module:1,title:"Chest Film",body:`**Get a chest film.** [3][4]

• Pneumonia on film: [Pneumonia](#/tree/pneumonia) for severity, antibiotic and disposition. CURB-65 is for confirmed pneumonia, not for cough
• Film clear but the patient looks ill: consider influenza, COVID-19, pulmonary embolism and heart failure: [PE](#/tree/pe-treatment), [Heart Failure](#/tree/chf-exacerbation)
• Film clear and patient well: treat as acute bronchitis: [Treatment](#/node/bron-treat)`,citation:[3,4],next:"bron-dispo",summary:"Pneumonia on film: treat as pneumonia. Clear film in a sick patient: look for another cause"},{id:"bron-treat",type:"info",module:2,title:"Treat the Cough, Not With Antibiotics",body:`**No routine tests and no routine antibiotic.** [1][2][3] This holds however long the cough has lasted, unless pneumonia or another cause is found. [3]

| Treatment | What trials show |
|---|---|
| Antibiotic | About half a day less cough; more side effects [5] |
| Amoxicillin | No shorter illness, even age 60 and over [6] |
| Oral steroid, no asthma | No benefit; do not give [7] |
| Beta-agonist | Little benefit; tremor. May help if wheezing [8] |
| Over-the-counter cough medicines | No good evidence for or against [9] |

**Symptom options:** a cough suppressant such as dextromethorphan, with the evidence limited. [3]

**Tell the patient**

• Cough lasts about 18 days on average. Most people expect about a week. [10]
• Colored sputum does not mean an antibiotic is needed [3]
• Come back if it gets worse or does not settle [1]`,citation:[1,2,3,5,6,7,8,9,10],next:"bron-dispo",summary:"No antibiotic; tell them the cough often lasts almost 3 weeks"},{id:"bron-danger",type:"info",module:3,title:"Findings That Need More Than Reassurance",body:`**Look for cancer, infection, an inhaled foreign body or a drug cause.** [12]

• Get a chest film [12]
• Blood in the sputum: [Hemoptysis](#/tree/hemoptysis-hub)
• Smoker with a new or changed cough, or weight loss: [Lung Mass](#/tree/lung-mass), even if the film is clear, with clinic follow-up for possible CT
• Fever, night sweats, travel or low immunity: mask and consider [Tuberculosis](#/tree/tuberculosis)`,citation:[12],next:"bron-dispo",summary:"Film now, and a named follow-up for cancer or tuberculosis concern",safetyLevel:"warning"},{id:"bron-persistent",type:"info",module:3,title:"Cough for 3 to 8 Weeks",body:`**Start with a chest film.** A normal film and a cough after a cold or flu-like illness fits post-infectious cough, which usually resolves by itself. [11]

**Check for these**

• Coughing fits, vomiting after cough or whoop: [Pertussis](#/tree/pertussis) [11]
• ACE inhibitor: [ACE inhibitor cough](#/node/bron-ace)
• Postnasal drip, rhinitis or sinusitis: upper airway cough [14]
• Wheeze or night cough: asthma
• Heartburn or regurgitation: reflux
• Cancer signs: [Red flags](#/node/bron-danger)

**Treatment**

• No antibiotic, except for bacterial sinusitis or early pertussis [11]
• Inhaled ipratropium may help [11]

**More than 8 weeks:** [Chronic cough](#/node/bron-chronic)`,citation:[11,14],next:"bron-chronic",summary:"Film, then look for pertussis, ACE inhibitor, nose, asthma and reflux"},{id:"bron-chronic",type:"info",module:3,title:"Cough Beyond 8 Weeks",body:`**Every patient gets a recent chest film and spirometry.** [12] CT is not routine if the film and exam are normal. [12]

**Common causes** [16]

| Cause | First step |
|---|---|
| Upper airway cough | First-generation antihistamine with decongestant [12][14] |
| Asthma or eosinophilic bronchitis | Trial of inhaled steroid for 2 to 4 weeks [12] |
| Reflux | Diet and weight loss; an acid blocker alone did not help [15] |
| ACE inhibitor | [Stop it](#/node/bron-ace) [13] |

Smoker: advise stopping. New or changed cough in a smoker: [Red flags](#/node/bron-danger).

An exam alone cannot confirm or exclude upper airway cough. [14] Reflux details: [Reflux](#/tree/peptic-ulcer-disease/node/pud-gerd).

**Still coughing:** pulmonary clinic.`,citation:[12,13,14,15,16],next:"bron-dispo",summary:"Film and spirometry, then treat the likely cause in turn"},{id:"bron-ace",type:"info",module:3,title:"ACE Inhibitor Cough",body:`**Consider it in any lingering cough**, whenever the drug was started. [13]

• Occurs in 5 to 35% of patients [13]
• Begins hours to months after the first dose [13]
• Stopping the drug is the only treatment that works reliably [13]
• Usually gone in 1 to 4 weeks; can take up to 3 months [13]
• An angiotensin receptor blocker causes cough about as often as placebo or the comparison drug [13]

Arrange the replacement blood pressure or heart drug with the prescriber. Lip, tongue or throat swelling is not this cough: [Angioedema](#/tree/angioedema).`,citation:[13],next:"bron-dispo",summary:"Stop the ACE inhibitor; cough usually clears in 1 to 4 weeks"},{id:"bron-dispo",type:"question",module:4,title:"Where does this patient go?",body:"Admit or escalate for the cause you found, not for the cough.",citation:[1,3],options:[{label:"Hypoxemia, distress, sepsis or unstable vital signs",next:"bron-admit",urgency:"critical"},{label:"Red flags, or cough beyond 3 weeks",next:"bron-clinic",urgency:"urgent"},{label:"Well, acute cough, no pneumonia",next:"bron-home"}],summary:"Well patients go home; lingering or worrying cough needs a clinic"},{id:"bron-admit",type:"result",module:4,title:"Admit and Find the Cause",body:"This is not uncomplicated bronchitis. Work up [Pneumonia](#/tree/pneumonia), [Pulmonary Embolism](#/tree/pe-treatment), [Heart Failure](#/tree/chf-exacerbation), [Asthma](#/tree/asthma-exacerbation) and [COPD](#/tree/copd-exacerbation).",recommendation:"Admit or observe, and treat the underlying cause.",citation:[1,3],confidence:"recommended",safetyLevel:"warning"},{id:"bron-clinic",type:"result",module:4,title:"Home With a Named Follow-Up",body:`• Send the chest film result and the drug list to primary care
• Red flags: early follow-up, with pulmonary or CT as needed
• Lingering cough: primary care to check the response to treatment

**Return now** for blood in the sputum, breathing difficulty, chest pain or fever.`,recommendation:"Discharge if stable, with a chest film done and a named clinic follow-up.",citation:[11,12],confidence:"consider"},{id:"bron-home",type:"result",module:4,title:"Discharge: Acute Bronchitis",body:`**Instructions**

• No antibiotic, and why [1][3]
• Cough often lasts about 18 days [10]
• Stop smoking

**Return** for breathing difficulty, fever, blood in the sputum, chest pain, or cough that is worse or lasts past 3 weeks. [1]`,recommendation:"Discharge without an antibiotic. Explain the expected course and when to return.",citation:[1,3,10],confidence:"recommended"}],t=e.length,o=["Pneumonia Check","Acute Cough","Lingering Cough","Disposition"],i=[{num:1,text:"Smith MP, Lown M, Singh S, et al. Acute cough due to acute bronchitis in immunocompetent adult outpatients: CHEST Expert Panel Report. Chest. 2020;157(5):1256-1265. https://pubmed.ncbi.nlm.nih.gov/32092323/"},{num:2,text:"Harris AM, Hicks LA, Qaseem A. Appropriate antibiotic use for acute respiratory tract infection in adults: advice for high-value care from the ACP and CDC. Ann Intern Med. 2016;164(6):425-434. https://pubmed.ncbi.nlm.nih.gov/26785402/"},{num:3,text:"Centers for Disease Control and Prevention. Adult Outpatient Treatment Recommendations: acute uncomplicated bronchitis. https://www.cdc.gov/antibiotic-use/hcp/clinical-care/adult-outpatient.html"},{num:4,text:"Metlay JP, Kapoor WN, Fine MJ. Does this patient have community-acquired pneumonia? Diagnosing pneumonia by history and physical examination. JAMA. 1997;278(17):1440-1445. https://pubmed.ncbi.nlm.nih.gov/9356004/"},{num:5,text:"Smith SM, Fahey T, Smucny J, Becker LA. Antibiotics for acute bronchitis. Cochrane Database Syst Rev. 2017;6:CD000245. https://pubmed.ncbi.nlm.nih.gov/28626858/"},{num:6,text:"Little P, Stuart B, Moore M, et al. Amoxicillin for acute lower-respiratory-tract infection in primary care when pneumonia is not suspected: a 12-country, randomised, placebo-controlled trial. Lancet Infect Dis. 2013;13(2):123-129. https://pubmed.ncbi.nlm.nih.gov/23265995/"},{num:7,text:"Hay AD, Little P, Harnden A, et al. Effect of oral prednisolone on symptom duration and severity in nonasthmatic adults with acute lower respiratory tract infection. JAMA. 2017;318(8):721-730. https://pubmed.ncbi.nlm.nih.gov/28829884/"},{num:8,text:"Becker LA, Hom J, Villasis-Keever M, van der Wouden JC. Beta2-agonists for acute cough or a clinical diagnosis of acute bronchitis. Cochrane Database Syst Rev. 2015;(9):CD001726. https://pubmed.ncbi.nlm.nih.gov/26333656/"},{num:9,text:"Smith SM, Schroeder K, Fahey T. Over-the-counter (OTC) medications for acute cough in children and adults in community settings. Cochrane Database Syst Rev. 2014;(11):CD001831. https://pubmed.ncbi.nlm.nih.gov/25420096/"},{num:10,text:"Ebell MH, Lundgren J, Youngpairoj S. How long does a cough last? Comparing patients' expectations with data from a systematic review of the literature. Ann Fam Med. 2013;11(1):5-13. https://pubmed.ncbi.nlm.nih.gov/23319500/"},{num:11,text:"Braman SS. Postinfectious cough: ACCP evidence-based clinical practice guidelines. Chest. 2006;129(1 Suppl):138S-146S. https://pubmed.ncbi.nlm.nih.gov/16428703/"},{num:12,text:"Morice AH, Millqvist E, Bieksiene K, et al. ERS guidelines on the diagnosis and treatment of chronic cough in adults and children. Eur Respir J. 2020;55(1):1901136. https://pmc.ncbi.nlm.nih.gov/articles/PMC6942543/"},{num:13,text:"Dicpinigaitis PV. Angiotensin-converting enzyme inhibitor-induced cough: ACCP evidence-based clinical practice guidelines. Chest. 2006;129(1 Suppl):169S-173S. https://pubmed.ncbi.nlm.nih.gov/16428706/"},{num:14,text:"Pratter MR. Chronic upper airway cough syndrome secondary to rhinosinus diseases: ACCP evidence-based clinical practice guidelines. Chest. 2006;129(1 Suppl):63S-71S. https://pubmed.ncbi.nlm.nih.gov/16428694/"},{num:15,text:"Kahrilas PJ, Altman KW, Chang AB, et al. Chronic cough due to gastroesophageal reflux in adults: CHEST Guideline and Expert Panel Report. Chest. 2016;150(6):1341-1360. https://pubmed.ncbi.nlm.nih.gov/27614002/"},{num:16,text:"Irwin RS, French CL, Chang AB, Altman KW. Classification of cough as a symptom in adults and management algorithms: CHEST Guideline and Expert Panel Report. Chest. 2018;153(1):196-209. https://pubmed.ncbi.nlm.nih.gov/29080708/"}];export{t as ACUTE_BRONCHITIS_NODE_COUNT,e as ACUTE_BRONCHITIS_NODES,o as ACUTE_BRONCHITIS_MODULE_LABELS,n as ACUTE_BRONCHITIS_CRITICAL_ACTIONS,i as ACUTE_BRONCHITIS_CITATIONS};
