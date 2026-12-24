import"./shared-ejajptqh.js";var a=[{id:"hepatic-encephalopathy-start",type:"question",module:1,title:"Glucose, Trigger and Grade",body:`**Check glucose now, and look for the trigger:** infection, GI bleeding, electrolyte abnormalities, constipation or sedatives [1][4]. [Precipitants](#/node/hepatic-encephalopathy-precipitants)

Consider hepatic encephalopathy (HE) in any patient with altered mental status [1]. Overt HE is a diagnosis of exclusion [1].

**West Haven criteria (grades 0–4)** [3]

| Grade | Features |
|---|---|
| 1 | Trivial clinical signs: mild cognitive impairment, decreased attention span; counted as covert HE [3] [1] |
| 2 | Lethargy or apathy, personality change, mild disorientation to time or place [3] |
| 3 | Apparent disorientation to time or place, abnormal behavior, semi-stupor to stupor but responsive [3] |
| 4 | Coma: no response to verbal or external stimuli [3] |

What needs attention first?`,citation:[1,3,4],options:[{label:"Coma (West Haven grade 4)",description:"Address the airway, then continue the workup",next:"hepatic-encephalopathy-airway",urgency:"critical"},{label:"Dangerous agitation",description:"Control symptoms, then continue the workup",next:"hepatic-encephalopathy-agitation",urgency:"urgent"},{label:"Neither: continue the workup",next:"hepatic-encephalopathy-mimics"}]},{id:"hepatic-encephalopathy-airway",type:"info",module:6,title:"Airway Protection in Coma",body:`In grade 4 HE (coma), consider orotracheal intubation [4].

**Individualize the decision.** Observational data suggest that ventilation solely for airway protection in grade IV HE may be associated with higher in-hospital mortality. This does not prove harm [7].

Continue the search for mimics and precipitants.`,citation:[4,7],safetyLevel:"critical",next:"hepatic-encephalopathy-mimics"},{id:"hepatic-encephalopathy-agitation",type:"info",module:6,title:"Sedation for Dangerous Agitation",body:`For dangerous agitation, a benzodiazepine or [propofol](#/drug/propofol) can be used to control symptoms [3].

If a sedative is needed, give a **reduced dose by slow IV infusion** [3]. Sedatives can themselves precipitate HE; with propofol, monitor oxygen saturation and respiratory rate for respiratory depression [3].

**Flumazenil**
It can be used when a benzodiazepine caused the HE [2], but it can cause seizures. Do not give it to a patient with epilepsy or a proconvulsant co-ingestion [9]. Avoid it with chronic high-dose benzodiazepine use: seizures and ventricular arrhythmias are seen mainly in that group and with tricyclic co-ingestion [9]. Decision and dose: [Sedative-Hypnotic Toxicity](#/tree/sedative-hypnotic-toxicity/node/sedative-hypnotic-toxicity-flumazenil-check)

[Alcohol withdrawal: HE caution](#/tree/alcohol-withdrawal/node/aw-he-warning)`,citation:[2,3,9],safetyLevel:"warning",next:"hepatic-encephalopathy-mimics"},{id:"hepatic-encephalopathy-mimics",type:"info",module:2,title:"Exclude Dangerous Mimics",body:`Diagnosing overt HE requires excluding other causes of altered mental status [1].

**Metabolic** [1]
• [Hypoglycemia](#/tree/hypoglycemia), [hyponatremia](#/tree/sodium), [hypercalcemia](#/tree/calcium-disorders), uremia: measure and exclude each
• Hypercapnia: assess and exclude

**Infection** [1]
• [Sepsis](#/tree/sepsis) and [CNS infection](#/tree/meningitis): evaluate for each

**Neurologic** [1]
• [Intracranial bleeding](#/tree/ich) or [stroke](#/tree/stroke): see head CT on the next card
• [Nonconvulsive seizures](#/tree/status-epilepticus): evaluate and exclude

**Toxic and psychiatric** [1]
• Alcohol intoxication or [withdrawal](#/tree/alcohol-withdrawal)
• Medication adverse effects
• Psychiatric disorders

[Altered mental status hub](#/tree/altered-mental-status-hub)`,citation:[1],next:"hepatic-encephalopathy-ct"},{id:"hepatic-encephalopathy-ct",type:"info",module:2,title:"Head CT: When to Image",body:`Consider head CT when confusion is unexplained, to exclude intracranial pathology such as subdural hematoma [4].

**One retrospective study of cirrhosis with HE** [6]

| Indication | Head CTs per acute finding |
|---|---|
| High-risk: trauma or fall, syncope, focal neurological deficit, headache | 14 |
| Low-risk | 82 |

Aspirin use before presentation was also associated with acute intracranial pathology (adjusted odds ratio 4.6) [6].`,citation:[4,6],next:"hepatic-encephalopathy-ammonia"},{id:"hepatic-encephalopathy-ammonia",type:"info",module:3,title:"Ammonia: What It Can and Cannot Tell You",body:`• A normal ammonia level does not fully exclude HE [3].
• If ammonia is normal in suspected HE, look for another diagnosis [2].
• Do not trend ammonia: repeat levels are neither predictive nor cost-effective [1].
• In a retrospective inpatient study, lactulose dose did not correlate with ammonia level [8].`,citation:[1,2,3,8],next:"hepatic-encephalopathy-precipitants"},{id:"hepatic-encephalopathy-precipitants",type:"info",module:4,title:"Find and Treat the Precipitant",body:`Finding and treating the precipitant is essential: nearly 90% of patients improve when precipitating factors are corrected [1].

**Look for**
• Infection, including spontaneous bacterial peritonitis (SBP) and urinary tract infection [1]
• GI bleeding, electrolyte abnormalities, acute kidney injury, hypovolemia [1]
• Constipation and sedative drugs [4]

**Correct** potassium and sodium disturbances: hypokalemia, hyperkalemia, hyponatremia, hypernatremia [3].

[Upper GI bleed](#/tree/upper-gi-bleed) | [Sepsis](#/tree/sepsis)`,citation:[1,3,4],next:"hepatic-encephalopathy-ascites"},{id:"hepatic-encephalopathy-ascites",type:"question",module:4,title:"Is There Clinically Detectable Ascites?",body:"Perform a diagnostic paracentesis in every patient with decompensated cirrhosis and clinically detectable ascites [4]. Up to 10% of patients with overt HE also have SBP [1].",citation:[1,4],options:[{label:"Ascites detectable",description:"Paracentesis for SBP",next:"hepatic-encephalopathy-paracentesis",urgency:"urgent"},{label:"No clinically detectable ascites",next:"hepatic-encephalopathy-route"}]},{id:"hepatic-encephalopathy-paracentesis",type:"info",module:4,title:"Diagnostic Paracentesis for SBP",body:`Diagnose SBP when ascitic fluid polymorphonuclear (PMN) cells exceed 250/mm³ [4].

Coagulopathy is not a contraindication to diagnostic paracentesis [4].

[Paracentesis](#/tree/paracentesis)`,citation:[4],next:"hepatic-encephalopathy-route"},{id:"hepatic-encephalopathy-route",type:"question",module:5,title:"Choose the Lactulose Route",body:"Oral dosing is for overt HE [2]. If the patient is intubated, give lactulose by nasogastric tube [1]. Rectal dosing is advised for severe HE in a patient who is not intubated [1].",citation:[1,2],options:[{label:"Can take lactulose by mouth, or intubated with a nasogastric tube",next:"hepatic-encephalopathy-lactulose-oral"},{label:"Rectal route: severe HE, not intubated",next:"hepatic-encephalopathy-lactulose-rectal"}]},{id:"hepatic-encephalopathy-lactulose-oral",type:"info",module:5,title:"Oral Lactulose",body:`| Drug | Dose | Interval |
|---|---|---|
| Lactulose PO | 30–45 mL (20–30 g) | Every 1–2 hours until at least 2 bowel movements a day [2] |

If the patient is intubated, give lactulose 30–45 mL (20–30 g) by nasogastric tube every 1–2 hours until mental status improves [1].`,citation:[1,2],next:"hepatic-encephalopathy-peg"},{id:"hepatic-encephalopathy-lactulose-rectal",type:"info",module:5,title:"Rectal Lactulose",body:`| Source | Regimen | Frequency |
|---|---|---|
| ACEP panel: severe HE, not intubated [1] | Lactulose 200 g rectally | Every hour until mental status improves |
| Korean guideline [2] | Enema: 300 mL lactulose in 700 mL water | 3–4 times per day |

Retain the enema for at least 30 minutes [2].

Recommended frequency varies, as shown.`,citation:[1,2],next:"hepatic-encephalopathy-peg"},{id:"hepatic-encephalopathy-peg",type:"info",module:5,title:"PEG 3350: Alternative or Adjunct",body:`In severe HE (grade 4 or obtunded), PEG-3350 4 L by nasogastric tube can be added to lactulose as adjunctive therapy [1].

**HELP randomized trial** [5]
• PEG was given as a single dose over 4 hours
• Median time to HE resolution: 1 day with PEG, 2 days with standard lactulose therapy

**Monitor potassium** during cathartic therapy: six patients in each group developed potassium below 3.5 mEq/L (3.5 mmol/L) [5].`,citation:[1,5],next:"hepatic-encephalopathy-rifaximin"},{id:"hepatic-encephalopathy-rifaximin",type:"info",module:5,title:"Rifaximin Add-On",body:"Once the patient can take oral medication, consider adding **rifaximin 550 mg BID** to prevent recurrence [1].",citation:[1],next:"hepatic-encephalopathy-disposition"},{id:"hepatic-encephalopathy-disposition",type:"question",module:7,title:"Disposition by Grade and Complications",body:"Match West Haven grade, mental status, and metabolic disarray or complications [1].",citation:[1],options:[{label:"Grade 4, obtundation, or severe metabolic disarray or complication",next:"hepatic-encephalopathy-icu",urgency:"critical"},{label:"Grade 2–3, arousable and redirectable, minimal or moderate disarray or complications",next:"hepatic-encephalopathy-admit",urgency:"urgent"},{label:"Known HE, grade 2, near-normal mental status and/or mild disarray or complications; or grade 1 with barriers to follow-up",next:"hepatic-encephalopathy-observation"},{label:"Covert HE, grade 1, no metabolic disarray or complications",next:"hepatic-encephalopathy-discharge"}]},{id:"hepatic-encephalopathy-icu",type:"result",module:7,title:"ICU Admission",body:"ICU criteria: West Haven grade 4, obtundation, and severe metabolic disarray or complication [1].",citation:[1],recommendation:"Admit to the ICU.",safetyLevel:"critical",confidence:"recommended"},{id:"hepatic-encephalopathy-admit",type:"result",module:7,title:"Inpatient Admission",body:`Admission criteria: West Haven grade 2–3, arousable and redirectable, with minimal or moderate metabolic disarray or complications [1].

Continue treating the precipitant [1].`,citation:[1],recommendation:"Admit to an inpatient bed.",confidence:"recommended"},{id:"hepatic-encephalopathy-observation",type:"result",module:7,title:"Observation",body:"Observation status can suit known HE at West Haven grade 2 with near-normal mental status and/or mild metabolic disarray or complications, or West Haven grade 1 with barriers to follow-up [1].",citation:[1],recommendation:"Consider observation status.",confidence:"consider"},{id:"hepatic-encephalopathy-discharge",type:"result",module:7,title:"Discharge and Prevent Recurrence",body:`Discharge can suit covert HE at West Haven grade 1 with no metabolic disarray or complications [1].

**Follow-up**
• If covert HE is related to the ED visit, arrange gastroenterology or hepatology follow-up within 7 days, if available [1]
• If covert HE is related to the ED visit, consider a discharge prescription for rifaximin 550 mg BID [1]
• If covert HE is unrelated to the ED visit, arrange primary care follow-up within 14 days [1]

**Maintenance**
• Titrate lactulose to two to three soft stools per day [2]
• Educate the patient and caregivers to reduce recurrence of overt HE [2]
• Avoid long-term protein restriction: it can cause protein catabolism, hepatic dysfunction and sarcopenia [2]`,citation:[1,2],recommendation:"Discharge can suit covert HE (grade 1) without metabolic disarray or complications.",confidence:"recommended"}],b=a.length,c=["Recognition","Mimics / CT","Ammonia","Precipitants","Lactulose / PEG","Airway / Agitation","Disposition"],d=[{text:"Exclude other causes of altered mental status before calling it overt HE.",nodeId:"hepatic-encephalopathy-mimics"},{text:"Find and treat the precipitant.",nodeId:"hepatic-encephalopathy-precipitants"},{text:"Perform paracentesis for clinically detectable ascites in decompensated cirrhosis.",nodeId:"hepatic-encephalopathy-ascites"},{text:"In coma, consider intubation and individualize the decision.",nodeId:"hepatic-encephalopathy-airway"}],e=[{num:1,text:"Emergency Department Evaluation and Care of Hepatic Encephalopathy: ACEP Expert Panel Recommendations (2026). https://pmc.ncbi.nlm.nih.gov/articles/PMC13660559/"},{num:2,text:"KASL clinical practice guidelines for liver cirrhosis: Varices, hepatic encephalopathy, and related complications (2020). https://pmc.ncbi.nlm.nih.gov/articles/PMC7160350/"},{num:3,text:"Chinese Guidelines on the Management of Hepatic Encephalopathy in Cirrhosis (2024). https://pmc.ncbi.nlm.nih.gov/articles/PMC11894390/"},{num:4,text:"Response to the NCEPOD report: development of a care bundle for patients admitted with decompensated cirrhosis-the first 24 h (2016). https://pmc.ncbi.nlm.nih.gov/articles/PMC4717433/"},{num:5,text:"Lactulose vs polyethylene glycol 3350-electrolyte solution for treatment of overt hepatic encephalopathy: the HELP randomized clinical trial (2014). https://pmc.ncbi.nlm.nih.gov/articles/PMC5609454/"},{num:6,text:"Low yield of head CT in cirrhotic patients presenting with hepatic encephalopathy (2021). https://pmc.ncbi.nlm.nih.gov/articles/PMC8174513/"},{num:7,text:"Early mechanical ventilation for grade IV hepatic encephalopathy is associated with increased mortality among patients with cirrhosis: an exploratory study (2022). https://pmc.ncbi.nlm.nih.gov/articles/PMC9475156/"},{num:8,text:"Ammonia Levels Do Not Guide Clinical Management of Patients With Hepatic Encephalopathy Caused by Cirrhosis (2020). https://pubmed.ncbi.nlm.nih.gov/31658104/"},{num:9,text:"Management of pharmaceutical and recreational drug poisoning (Ann Intensive Care 2020). https://pmc.ncbi.nlm.nih.gov/articles/PMC7683636/"}];export{b as HEPATIC_ENCEPHALOPATHY_NODE_COUNT,a as HEPATIC_ENCEPHALOPATHY_NODES,c as HEPATIC_ENCEPHALOPATHY_MODULE_LABELS,d as HEPATIC_ENCEPHALOPATHY_CRITICAL_ACTIONS,e as HEPATIC_ENCEPHALOPATHY_CITATIONS};
