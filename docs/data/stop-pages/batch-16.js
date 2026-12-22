// myMedKitt - Stop Pages Batch 16
// Critical pitfalls for the nine Altered Mental Status consults.
export const STOP_PAGES_16 = {
    'opioid-toxicity-stop': {
        id: 'opioid-toxicity-stop',
        title: 'Opioid Toxicity — Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            {
                heading: '🛑 Do NOT give naloxone before supporting breathing',
                body: 'Open the airway and assist ventilation first; naloxone comes second. [1][2] [See airway and ventilation](#/node/opioid-toxicity-airway)',
            },
            {
                heading: '🛑 Do NOT give naloxone in cardiac arrest or to an intubated patient',
                body: 'Hospital use is not recommended in either case. Keep to airway, breathing and circulation, and follow [Cardiac Arrest](#/tree/cardiac-arrest). [1] [See arrest or intubated](#/node/opioid-toxicity-arrest)',
            },
            {
                heading: '🛑 Do NOT titrate naloxone to full waking',
                body: 'Titrate to reversal of respiratory depression. If opioid dependence is suspected, start at 0.04–0.05 mg direct IV. [1] [See the dose in dependence](#/node/opioid-toxicity-dependent-dose)',
            },
            {
                heading: '🛑 Do NOT keep repeating naloxone without questioning the diagnosis',
                body: 'If there is no response after 10 mg in total, consider another diagnosis: check glucose, and think of medetomidine and xylazine. Keep supporting the airway and ventilation. [1][3] [See mimics and adulterants](#/node/opioid-toxicity-mimics)',
            },
            {
                heading: '🛑 Do NOT send home a patient with recurrent toxicity, a naloxone infusion or little response',
                body: 'Naloxone wears off sooner than most opioids. [5] Admit to the ICU or a step-down unit. [See admission](#/node/opioid-toxicity-admit)',
            },
            {
                heading: '🛑 Do NOT use the short observation time after a sustained-release opioid',
                body: 'Observe at least 12 hours, and at least 6 hours after the last IV naloxone dose. Both must be met. [1] [See sustained-release ingestion](#/node/opioid-toxicity-sustained-release)',
            },
            {
                heading: '🛑 Do NOT offer withdrawal management alone for opioid use disorder',
                body: 'Offer buprenorphine or methadone, with take-home naloxone and overdose prevention education. [4] [See treatment and harm reduction](#/node/opioid-toxicity-oud-treatment)',
            },
        ],
        citations: [
            { num: 1, text: 'Naloxone (in-hospital administration), Canadian antidote guide, Sant\u00E9 Qu\u00E9bec Capitale-Nationale. https://www.ciusss-capitalenationale.gouv.qc.ca/en/antidotes/naloxone-hospital-administration' },
            { num: 2, text: 'WHO-UNODC Stop Overdose Safely (S-O-S) initiative: WHO recommendations on community management of opioid overdose. https://www.who.int/initiatives/joint-unodc-who-programme-on-drug-dependence-treatment-and-care/S-O-S-initiative' },
            { num: 3, text: 'CDC Health Alert Network notice 00527: medetomidine (2026). https://www.cdc.gov/han/php/notices/han00527.html' },
            { num: 4, text: 'Management of opioid use disorder: 2024 update to the national clinical practice guideline. https://pmc.ncbi.nlm.nih.gov/articles/PMC11573384/' },
            { num: 5, text: 'A dosing nomogram for continuous infusion intravenous naloxone. https://pubmed.ncbi.nlm.nih.gov/3963538/' },
        ],
    },
    'sedative-hypnotic-toxicity-stop': {
        id: 'sedative-hypnotic-toxicity-stop',
        title: 'Sedative-Hypnotic Toxicity — Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            {
                heading: '🛑 Do NOT give flumazenil routinely',
                body: 'It is contraindicated with a proconvulsive co-ingestant or known epilepsy, and major side effects are seen with chronic high-dose benzodiazepine use. [1][3] Support the airway and breathing instead. [See the flumazenil decision](#/node/sedative-hypnotic-toxicity-flumazenil-check)',
            },
            {
                heading: '🛑 Do NOT delay an intubation that is indicated',
                body: 'If intubation is still indicated despite flumazenil, do it without delay. [1] [See airway and supportive care](#/node/sedative-hypnotic-toxicity-airway)',
            },
            {
                heading: '🛑 Do NOT assume a sedative is the only cause',
                body: 'Check bedside glucose, look for opioid overdose and ask about cyclic antidepressants. [1][5][7] [See mimics and co-ingestants](#/node/sedative-hypnotic-toxicity-mimics)',
            },
            {
                heading: '🛑 Do NOT give activated charcoal with an unprotected airway',
                body: 'Protect the airway first, or leave charcoal out. [1] [See charcoal and dialysis](#/node/sedative-hypnotic-toxicity-decontamination)',
            },
            {
                heading: '🛑 Do NOT discharge because the patient woke up after flumazenil',
                body: 'Resedation occurred in 61% of initial responders. [4] Keep monitoring: flumazenil wears off sooner than many benzodiazepines. [6] [See monitoring for resedation](#/node/sedative-hypnotic-toxicity-post-flumazenil)',
            },
            {
                heading: '🛑 Do NOT stop benzodiazepines abruptly when dependence is likely',
                body: 'Ask about regular use before writing discharge or admission orders. [2] [See withdrawal risk](#/node/sedative-hypnotic-toxicity-withdrawal)',
            },
            {
                heading: '🛑 Do NOT rely on a toxicology screen',
                body: 'Screening tests alone do not establish the diagnosis or the prognosis. [1] Treat the clinical picture, starting with airway and breathing. [See the first checks](#/node/sedative-hypnotic-toxicity-start)',
            },
        ],
        citations: [
            { num: 1, text: 'Management of pharmaceutical and recreational drug poisoning (Ann Intensive Care 2020). https://pmc.ncbi.nlm.nih.gov/articles/PMC7683636/' },
            { num: 2, text: 'Joint Clinical Practice Guideline on Benzodiazepine Tapering: Considerations When Risks Outweigh Benefits (2025). https://pmc.ncbi.nlm.nih.gov/articles/PMC12463801/' },
            { num: 3, text: 'Adverse Events Associated with Flumazenil Treatment for the Management of Suspected Benzodiazepine Intoxication: A Systematic Review with Meta-Analyses of Randomised Trials (2016). https://pubmed.ncbi.nlm.nih.gov/26096314/' },
            { num: 4, text: 'Treatment of benzodiazepine overdose with flumazenil (1992). https://pubmed.ncbi.nlm.nih.gov/1286503/' },
            { num: 5, text: 'Flumazenil and seizures: analysis of 43 cases (1992). https://pubmed.ncbi.nlm.nih.gov/1611650/' },
            { num: 6, text: 'Continuous Flumazenil Infusion and Time to Consciousness Recovery in Benzodiazepine Poisoning: A Retrospective Cohort Study (2025). https://pmc.ncbi.nlm.nih.gov/articles/PMC12429454/' },
            { num: 7, text: 'Hypoglycemia in multiple trauma victims. https://pubmed.ncbi.nlm.nih.gov/9928686/' },
        ],
    },
    'anticholinergic-toxicity-stop': {
        id: 'anticholinergic-toxicity-stop',
        title: 'Anticholinergic Toxicity — Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            {
                heading: '🛑 Do NOT give haloperidol or droperidol for agitation',
                body: 'They may worsen anticholinergic effects. Use a titrated benzodiazepine. [1] [See agitation](#/node/anticholinergic-toxicity-supportive)',
            },
            {
                heading: '🛑 Do NOT give physostigmine in mixed or unknown poisoning',
                body: 'It is contraindicated, particularly with QRS widening or another intraventricular conduction problem. Continue supportive care with benzodiazepines. [2] [See physostigmine contraindications](#/node/anticholinergic-toxicity-screen)',
            },
            {
                heading: '🛑 Do NOT push physostigmine fast',
                body: 'Give it over at least 5 minutes (drug card), never faster than 1 mg/min in an adult or 0.5 mg/min in a child. [2] Keep the patient on a cardiac monitor with atropine at the bedside. [See physostigmine dosing](#/node/anticholinergic-toxicity-physostigmine)',
            },
            {
                heading: '🛑 Do NOT miss a wide QRS',
                body: 'Get a 12-lead ECG. For QRS widening from sodium channel blockade, give sodium bicarbonate. [1][3] [See wide QRS or prolonged QT](#/node/anticholinergic-toxicity-conduction)',
            },
            {
                heading: '🛑 Do NOT treat hyperthermia with antipyretics',
                body: 'They do not help. Use cooling measures. [1] [See hyperthermia](#/node/anticholinergic-toxicity-supportive)',
            },
            {
                heading: '🛑 Do NOT overlook urinary retention',
                body: 'It may add to the agitation. Use a bladder scan to decide on a urinary catheter. [1] [See urinary retention](#/node/anticholinergic-toxicity-supportive)',
            },
            {
                heading: '🛑 Do NOT discharge early after a deliberate or significant ingestion',
                body: 'Observe an asymptomatic patient for at least 6 hours. Discharge needs a normal GCS, a normal ECG and, after a deliberate ingestion, a self-harm risk assessment. [1] [See disposition](#/node/anticholinergic-toxicity-disposition)',
            },
        ],
        citations: [
            { num: 1, text: 'Anticholinergic syndrome, Clinical Practice Guideline, The Royal Children\u2019s Hospital Melbourne. https://www.rch.org.au/clinicalguide/guideline_index/Anticholinergic_syndrome/' },
            { num: 2, text: 'Physostigmine, antidote guidance, Sant\u00e9 Qu\u00e9bec Capitale-Nationale - Universitaire. https://www.ciusss-capitalenationale.gouv.qc.ca/en/antidotes/physostigmine' },
            { num: 3, text: 'Sodium bicarbonate, antidote guidance, Sant\u00e9 Qu\u00e9bec Capitale-Nationale. https://www.ciusss-capitalenationale.gouv.qc.ca/en/antidotes/sodium-bicarbonate' },
        ],
    },
    'alcohol-intoxication-stop': {
        id: 'alcohol-intoxication-stop',
        title: 'Alcohol Intoxication — Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            {
                heading: '🛑 Do NOT intubate on a low GCS alone',
                body: 'Decide from breathing and aspiration risk, such as absent protective reflexes. [1][6][7] [See the intubation decision](#/node/alcohol-intoxication-airway)',
            },
            {
                heading: '🛑 Do NOT blame an altered sensorium on alcohol alone',
                body: 'An occult head injury can look the same. Consider head CT. [1][9] [See occult head injury](#/node/alcohol-intoxication-head)',
            },
            {
                heading: '🛑 Do NOT hold dextrose to wait for thiamine',
                body: 'Treat low glucose now and give thiamine as soon as you can. [2] [See hypoglycemia](#/node/alcohol-intoxication-hypoglycemia)',
            },
            {
                heading: '🛑 Do NOT rule out ethylene glycol on an early normal pH',
                body: 'Acidemia appears after about 3–6 hours, and the osmol gap is a poor screening test. Repeat the blood gas, electrolytes and anion gap. [4] [See the toxic alcohol workup](#/node/alcohol-intoxication-toxic-workup)',
            },
            {
                heading: '🛑 Do NOT rule out withdrawal because the alcohol level is high',
                body: 'Withdrawal can start while the level is falling, even in a patient who is still intoxicated. Look for its signs. [3] [See withdrawal](#/node/alcohol-intoxication-withdrawal)',
            },
            {
                heading: '🛑 Do NOT over-sedate',
                body: 'Start with a calm, non-threatening approach and use sedatives judiciously. [1] Parenteral sedation was associated with critical illness. [5] [See agitation and sedation](#/node/alcohol-intoxication-sedation)',
            },
            {
                heading: '🛑 Do NOT discharge on a blood alcohol number',
                body: 'Re-examine until the patient is clinically sober. The level correlates poorly with clinical features. [8] [See observation](#/node/alcohol-intoxication-observe)',
            },
        ],
        citations: [
            { num: 1, text: 'Clinical Practice Guidelines for Assessment and Management of Patients with Substance Intoxication Presenting to the Emergency Department. https://pmc.ncbi.nlm.nih.gov/articles/PMC10096213/' },
            { num: 2, text: 'Guidelines for the Treatment of Alcohol Problems (Australia): Preventing and Treating Wernicke\u2019s Encephalopathy. https://alcoholtreatmentguidelines.com.au/wernickekorsakoffs-syndrome/preventing-and-treating-wernickes-encephalopathy' },
            { num: 3, text: 'Guidelines for the Treatment of Alcohol Problems (Australia): Onset and Duration of Withdrawal Symptoms. https://alcoholtreatmentguidelines.com.au/chapter-8-alcohol-withdrawal/onset-and-duration-of-withdrawal-symptoms' },
            { num: 4, text: 'Extracorporeal treatment for ethylene glycol poisoning: systematic review and recommendations from the EXTRIP workgroup. https://pmc.ncbi.nlm.nih.gov/articles/PMC9921105/' },
            { num: 5, text: 'Unsuspected Critical Illness Among Emergency Department Patients Presenting for Acute Alcohol Intoxication. https://pubmed.ncbi.nlm.nih.gov/28844504/' },
            { num: 6, text: 'Intubation in acute alcohol intoxications at the emergency department. https://pmc.ncbi.nlm.nih.gov/articles/PMC7011261/' },
            { num: 7, text: 'Aspiration risk in relation to Glasgow Coma Scale score and clinical parameters in patients with severe acute alcohol intoxication: a single-centre, retrospective study. https://pmc.ncbi.nlm.nih.gov/articles/PMC8488741/' },
            { num: 8, text: 'Ethanol elimination rates in an ED population. https://pubmed.ncbi.nlm.nih.gov/7755817/' },
            { num: 9, text: 'Effect of intoxication among blunt trauma patients selected for head computed tomography scanning. https://pubmed.ncbi.nlm.nih.gov/17141144/' },
        ],
    },
    'wernicke-encephalopathy-stop': {
        id: 'wernicke-encephalopathy-stop',
        title: 'Wernicke Encephalopathy — Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            {
                heading: '🛑 Do NOT wait for the full triad',
                body: 'Only 16% of a necropsy-diagnosed series had it. [3] Treat on suspicion with parenteral thiamine. [1] [See recognition](#/node/wernicke-encephalopathy-recognition)',
            },
            {
                heading: '🛑 Do NOT delay glucose in hypoglycemia to give thiamine first',
                body: 'Treat the low glucose now, and give parenteral thiamine immediately as well. [1][5] [See hypoglycemia](#/node/wernicke-encephalopathy-hypoglycemia)',
            },
            {
                heading: '🛑 Do NOT wait for MRI or blood results before treating',
                body: 'MRI can miss cases. [4] If you measure blood thiamine, draw it just before the dose. [1] [See MRI and laboratory testing](#/node/wernicke-encephalopathy-testing)',
            },
            {
                heading: '🛑 Do NOT stop at one dose of thiamine',
                body: 'EFNS: 200 mg three times daily, preferably IV. [1] The thiamine drug card lists a higher regimen. [See thiamine dosing](#/node/wernicke-encephalopathy-treatment)',
            },
            {
                heading: '🛑 Do NOT give IV thiamine without being ready for anaphylaxis',
                body: 'It is uncommon but can cause cardiac arrest. Have treatment and resuscitation facilities available. [6] [See IV thiamine safety](#/node/wernicke-encephalopathy-safety)',
            },
            {
                heading: '🛑 Do NOT give D50W to a child',
                body: 'Give D10W 5 mL/kg IV (0.5 g/kg); in neonates, D10W 2 mL/kg (drug card). [See hypoglycemia in children](#/node/wernicke-encephalopathy-hypoglycemia)',
            },
            {
                heading: '🛑 Do NOT forget magnesium',
                body: 'It is required to convert thiamine to its active form. [2] [See magnesium](#/node/wernicke-encephalopathy-treatment)',
            },
        ],
        citations: [
            { num: 1, text: 'EFNS guidelines for diagnosis, therapy and prevention of Wernicke encephalopathy. https://pubmed.ncbi.nlm.nih.gov/20642790/' },
            { num: 2, text: 'Evidence-based consensus guidelines for the pharmacological management of substance dependence (British Association for Psychopharmacology, 2026). https://pmc.ncbi.nlm.nih.gov/articles/PMC13222391/' },
            { num: 3, text: 'Clinical signs in the Wernicke-Korsakoff complex: a retrospective analysis of 131 cases diagnosed at necropsy. https://pubmed.ncbi.nlm.nih.gov/3701343/' },
            { num: 4, text: 'Wernicke Encephalopathy Related to Hyperemesis Gravidarum: A Retrospective Study of 12 Cases. https://pmc.ncbi.nlm.nih.gov/articles/PMC11824303/' },
            { num: 5, text: 'Prevalence of Wernicke\u2019s Encephalopathy When Receiving Dextrose Before Thiamine: A National Study of Veterans. https://pubmed.ncbi.nlm.nih.gov/40873301/' },
            { num: 6, text: 'Anaphylactic shock and cardiac arrest caused by thiamine infusion. https://pubmed.ncbi.nlm.nih.gov/23853017/' },
        ],
    },
    'hepatic-encephalopathy-stop': {
        id: 'hepatic-encephalopathy-stop',
        title: 'Hepatic Encephalopathy — Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            {
                heading: '🛑 Do NOT call it hepatic encephalopathy before excluding other causes',
                body: 'It is a diagnosis of exclusion. Check glucose and sodium, and look for infection, intracranial bleeding, stroke and nonconvulsive seizures. [1] [See dangerous mimics](#/node/hepatic-encephalopathy-mimics)',
            },
            {
                heading: '🛑 Do NOT rely on ammonia, or repeat it to follow treatment',
                body: 'A normal level does not fully exclude it. [3] Follow mental status, not repeat levels. [1] [See ammonia](#/node/hepatic-encephalopathy-ammonia)',
            },
            {
                heading: '🛑 Do NOT skip paracentesis because of coagulopathy',
                body: 'Coagulopathy is not a contraindication to a diagnostic tap. Tap every patient with decompensated cirrhosis and detectable ascites. [4] [See paracentesis](#/node/hepatic-encephalopathy-paracentesis)',
            },
            {
                heading: '🛑 Do NOT give full-dose sedation for agitation',
                body: 'Sedatives can precipitate encephalopathy. If one is needed, give a reduced dose by slow IV infusion and monitor breathing. [3] [See dangerous agitation](#/node/hepatic-encephalopathy-agitation)',
            },
            {
                heading: '🛑 Do NOT give flumazenil with epilepsy or a proconvulsant co-ingestion',
                body: 'It can cause seizures. Avoid it with chronic high-dose benzodiazepine use as well. [6] Support the airway and breathing. [See flumazenil](#/node/hepatic-encephalopathy-agitation)',
            },
            {
                heading: '🛑 Do NOT intubate for grade 4 without weighing it up',
                body: 'Consider intubation in coma [4], but individualize: ventilation solely for airway protection may be associated with higher mortality. [5] [See airway protection](#/node/hepatic-encephalopathy-airway)',
            },
            {
                heading: '🛑 Do NOT restrict protein long term',
                body: 'It can cause protein catabolism, hepatic dysfunction and sarcopenia. Titrate lactulose to two to three soft stools a day instead. [2] [See preventing recurrence](#/node/hepatic-encephalopathy-discharge)',
            },
        ],
        citations: [
            { num: 1, text: 'Emergency Department Evaluation and Care of Hepatic Encephalopathy: ACEP Expert Panel Recommendations (2026). https://pmc.ncbi.nlm.nih.gov/articles/PMC13660559/' },
            { num: 2, text: 'KASL clinical practice guidelines for liver cirrhosis: Varices, hepatic encephalopathy, and related complications (2020). https://pmc.ncbi.nlm.nih.gov/articles/PMC7160350/' },
            { num: 3, text: 'Chinese Guidelines on the Management of Hepatic Encephalopathy in Cirrhosis (2024). https://pmc.ncbi.nlm.nih.gov/articles/PMC11894390/' },
            { num: 4, text: 'Response to the NCEPOD report: development of a care bundle for patients admitted with decompensated cirrhosis-the first 24 h (2016). https://pmc.ncbi.nlm.nih.gov/articles/PMC4717433/' },
            { num: 5, text: 'Early mechanical ventilation for grade IV hepatic encephalopathy is associated with increased mortality among patients with cirrhosis: an exploratory study (2022). https://pmc.ncbi.nlm.nih.gov/articles/PMC9475156/' },
            { num: 6, text: 'Management of pharmaceutical and recreational drug poisoning (Ann Intensive Care 2020). https://pmc.ncbi.nlm.nih.gov/articles/PMC7683636/' },
        ],
    },
    'hypercapnic-respiratory-failure-stop': {
        id: 'hypercapnic-respiratory-failure-stop',
        title: 'Hypercapnic Respiratory Failure — Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            {
                heading: '🛑 Do NOT trust a normal pulse oximetry reading',
                body: 'It does not remove the need for a blood gas. Get one now. [2] [See the blood gas](#/node/hypercapnic-respiratory-failure-gas)',
            },
            {
                heading: '🛑 Do NOT give uncontrolled high-flow oxygen in COPD',
                body: 'Target SpO₂ 88–92% while awaiting the blood gas. [2] Mortality in presumed COPD exacerbation was 9% with high flow and 4% with titrated oxygen. [4] [See controlled oxygen](#/node/hypercapnic-respiratory-failure-oxygen)',
            },
            {
                heading: '🛑 Do NOT stop oxygen abruptly',
                body: 'Sudden cessation can cause life-threatening rebound hypoxemia. Step it down. [2] [See weaning](#/node/hypercapnic-respiratory-failure-oxygen)',
            },
            {
                heading: '🛑 Do NOT delay NIV for a chest radiograph in severe acidosis',
                body: 'Start NIV, then get the radiograph. [1] [See starting NIV](#/node/hypercapnic-respiratory-failure-niv-start)',
            },
            {
                heading: '🛑 Do NOT let NIV or BiPAP delay intubation in asthma',
                body: 'Involve the attending or ICU now. Give a BiPAP trial with maximal asthma treatment if the patient is alert and protecting the airway; stop and intubate if worsening. The BTS/ICS guideline advises against NIV in acute asthma with hypercapnia. [1] [See asthma with hypercapnia](#/node/hypercapnic-respiratory-failure-asthma)',
            },
            {
                heading: '🛑 Do NOT substitute high-flow nasal cannula for NIV in moderate hypercapnic COPD',
                body: 'It had more treatment failure than NIV. Use NIV as first support. [3] [See high-flow nasal cannula](#/node/hypercapnic-respiratory-failure-niv-start)',
            },
            {
                heading: '🛑 Do NOT persist with NIV that is failing',
                body: 'If there is no improvement after one hour, call the ICU. Persisting pH <7.15 or a falling pH on NIV is an indication for invasive ventilation, within the goals of care. [1] [See NIV not working](#/node/hypercapnic-respiratory-failure-escalate)',
            },
        ],
        citations: [
            { num: 1, text: 'British Thoracic Society/Intensive Care Society Guideline for the ventilatory management of acute hypercapnic respiratory failure in adults (2016). https://pmc.ncbi.nlm.nih.gov/articles/PMC4800170/' },
            { num: 2, text: 'BTS Guideline for oxygen use in adults in healthcare and emergency settings (2017). https://pmc.ncbi.nlm.nih.gov/articles/PMC5531304/' },
            { num: 3, text: 'High flow nasal cannula oxygen therapy versus non-invasive ventilation for acute exacerbations of COPD with acute-moderate hypercapnic respiratory failure: a randomized controlled non-inferiority trial (2024). https://pmc.ncbi.nlm.nih.gov/articles/PMC11264824/' },
            { num: 4, text: 'Effect of high flow oxygen on mortality in chronic obstructive pulmonary disease patients in prehospital setting: randomised controlled trial (2010). https://pubmed.ncbi.nlm.nih.gov/20959284/' },
        ],
    },
    'brain-abscess-stop': {
        id: 'brain-abscess-stop',
        title: 'Brain Abscess — Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            {
                heading: '🛑 Do NOT do a lumbar puncture when brain abscess is suspected',
                body: 'Fatal brain stem herniation has been reported [4], and CSF culture was positive in only 17%. [3] Get an MRI with diffusion imaging. [1] [See lumbar puncture](#/node/brain-abscess-lp)',
            },
            {
                heading: '🛑 Do NOT wait for the triad of fever, headache and focal deficit',
                body: 'Only 20% had all three. [2] Image on suspicion. [See recognition](#/node/brain-abscess-start)',
            },
            {
                heading: '🛑 Do NOT exclude brain abscess on normal inflammatory markers',
                body: 'One third had no raised CRP and one half had no leukocytosis. [3] Go on to MRI. [See looking for a source](#/node/brain-abscess-risk)',
            },
            {
                heading: '🛑 Do NOT rely on CT alone, or on one negative MRI',
                body: 'CT as the first study often delays the diagnosis. [3] MRI misses about 1 in 10. [5] If abscess is still possible, call neurosurgery. [See mimics](#/node/brain-abscess-mimics)',
            },
            {
                heading: '🛑 Do NOT hold antibiotics in severe disease',
                body: 'Give empiric antibiotics now. Wait for surgical samples only without severe disease and with surgery soon, preferably within 24 hours. [1] [See antibiotic timing](#/node/brain-abscess-timing)',
            },
            {
                heading: '🛑 Do NOT withhold glucocorticoids in impending herniation',
                body: 'Give them for impending herniation or severe symptoms from perifocal edema. [1] [See edema and herniation](#/node/brain-abscess-edema)',
            },
            {
                heading: '🛑 Do NOT start primary seizure prophylaxis',
                body: 'It is not recommended. [1] Treat seizures if they occur. [See seizures](#/node/brain-abscess-seizure)',
            },
        ],
        citations: [
            { num: 1, text: 'European Society of Clinical Microbiology and Infectious Diseases guidelines on diagnosis and treatment of brain abscess in children and adults. https://pubmed.ncbi.nlm.nih.gov/37648062/' },
            { num: 2, text: 'Clinical characteristics and outcome of brain abscess: systematic review and meta-analysis. https://pubmed.ncbi.nlm.nih.gov/24477107/' },
            { num: 3, text: 'Pyogenic brain abscess, a 15 year survey. https://pmc.ncbi.nlm.nih.gov/articles/PMC3536615/' },
            { num: 4, text: 'Intracranial abscesses in adults: an analysis of 54 consecutive cases. https://pubmed.ncbi.nlm.nih.gov/3363298/' },
            { num: 5, text: 'Brain Abscess Mimicking Brain Tumors: A Systematic Review of Individual Patient\u2019s Data. https://pmc.ncbi.nlm.nih.gov/articles/PMC12136936/' },
        ],
    },
    'autoimmune-encephalitis-stop': {
        id: 'autoimmune-encephalitis-stop',
        title: 'Autoimmune Encephalitis — Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            {
                heading: '🛑 Do NOT wait for a positive antibody to start immunotherapy',
                body: 'Once infection is ruled out on the basic CSF results, treat. Early immunotherapy is associated with better outcomes. [1] [See first-line immunotherapy](#/node/autoimmune-encephalitis-first-line)',
            },
            {
                heading: '🛑 Do NOT stop acyclovir on one early negative HSV PCR',
                body: 'It can be falsely negative within 24 hours. Repeat the PCR if suspicion remains high. [3] [See infection mimics](#/node/autoimmune-encephalitis-hsv)',
            },
            {
                heading: '🛑 Do NOT give steroids before biopsy when CNS lymphoma is possible',
                body: 'Delay corticosteroids so the pathology is not affected. [1] [See lymphoma](#/node/autoimmune-encephalitis-hsv)',
            },
            {
                heading: '🛑 Do NOT reach for haloperidol',
                body: 'Use extreme caution with antipsychotics in anti-NMDA receptor encephalitis [6], above all high D2 affinity drugs such as haloperidol. [2] For catatonia, benzodiazepines can be used. [2] [See agitation](#/node/autoimmune-encephalitis-agitation)',
            },
            {
                heading: '🛑 Do NOT send serum antibodies alone',
                body: 'Serum was negative in 36 of 250 patients with antibodies in CSF. [5] Send paired CSF and serum. [1] [See paired antibodies](#/node/autoimmune-encephalitis-antibodies)',
            },
            {
                heading: '🛑 Do NOT exclude it on a normal MRI',
                body: 'MRI was abnormal in only 33% with anti-NMDA receptor encephalitis. [4] Go on to CSF and EEG. [See the ED workup](#/node/autoimmune-encephalitis-workup)',
            },
            {
                heading: '🛑 Do NOT skip the EEG in an encephalopathic patient',
                body: 'Obtain one to exclude subclinical status epilepticus. [1] [See EEG](#/node/autoimmune-encephalitis-workup)',
            },
        ],
        citations: [
            { num: 1, text: 'Autoimmune encephalitis: proposed best practice recommendations for diagnosis and acute management (Abboud et al., J Neurol Neurosurg Psychiatry 2021). https://pmc.ncbi.nlm.nih.gov/articles/PMC8223680/' },
            { num: 2, text: 'Canadian Consensus Guidelines for the Diagnosis and Treatment of Autoimmune Encephalitis in Adults (Can J Neurol Sci 2024). https://doi.org/10.1017/cjn.2024.16' },
            { num: 3, text: 'A clinical approach to diagnosis of autoimmune encephalitis (Graus et al., Lancet Neurol 2016). https://pmc.ncbi.nlm.nih.gov/articles/PMC5066574/' },
            { num: 4, text: 'Treatment and prognostic factors for long-term outcome in patients with anti-NMDA receptor encephalitis: an observational cohort study (Titulaer et al., Lancet Neurol 2013). https://pmc.ncbi.nlm.nih.gov/articles/PMC3563251/' },
            { num: 5, text: 'Antibody titres at diagnosis and during follow-up of anti-NMDA receptor encephalitis: a retrospective study (Gresa-Arribas et al., Lancet Neurol 2014). https://pmc.ncbi.nlm.nih.gov/articles/PMC4006368/' },
            { num: 6, text: 'Neuroleptic intolerance in patients with anti-NMDAR encephalitis (Lejuste et al., Neurol Neuroimmunol Neuroinflamm 2016). https://pmc.ncbi.nlm.nih.gov/articles/PMC5004531/' },
        ],
    },
};
