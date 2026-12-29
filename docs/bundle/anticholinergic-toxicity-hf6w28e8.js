import"./shared-qab3xfew.js";var a=[{id:"anticholinergic-toxicity-start",type:"info",module:1,title:"ECG and Glucose First",body:`**Get a 12-lead ECG and a blood glucose now.** Look for seizures and QRS widening.

**Recognize the toxidrome**
The characteristic central feature is agitated delirium. Peripheral signs can include:
• Hot, dry, flushed skin
• Mydriasis
• Tachycardia
• Decreased bowel sounds
• Urinary retention`,citation:[1],next:"anticholinergic-toxicity-mimics"},{id:"anticholinergic-toxicity-mimics",type:"info",module:2,title:"Dangerous Mimics",body:`The differential for suspected anticholinergic syndrome includes:

**Other toxidromes**
• [Serotonin syndrome](#/tree/serotonin-syndrome)
• [Neuroleptic malignant syndrome](#/tree/nms)
• [Malignant hyperthermia](#/tree/hyperthermia-hub)
• [Salicylate toxicity](#/tree/salicylate)

**Non-toxicological causes**
• [Encephalitis](#/tree/meningitis)
• [Sepsis](#/tree/sepsis)
• [Neurotrauma](#/tree/head-trauma)
• [Post-ictal phenomena](#/tree/seizure-hub)
• [Hypoglycemia](#/tree/hypoglycemia)
• [Hyponatremia](#/tree/sodium)
• [Behavioral disturbance](#/tree/organic-vs-psych)`,citation:[1],next:"anticholinergic-toxicity-workup"},{id:"anticholinergic-toxicity-workup",type:"info",module:3,title:"Initial Workup and ECG",body:`In deliberate self-poisoning, obtain:
• 12-lead ECG
• Blood glucose
• Acetaminophen concentration

**Also consider**
• Salicylate concentration if salicylate toxicity is on the differential
• BUN, creatinine, electrolytes and CK
• Concentrations of specific agents if available (for example, carbamazepine)

Severe toxicity can cause cardiac conduction abnormalities, with **QRS widening** and a **prolonged QT interval**.`,citation:[1],next:"anticholinergic-toxicity-danger-check"},{id:"anticholinergic-toxicity-danger-check",type:"question",module:3,title:"Seizure or Conduction Abnormality?",body:"Review for seizure activity and read the ECG for QRS widening and QT prolongation.",citation:[1],options:[{label:"Seizure",next:"anticholinergic-toxicity-seizure",urgency:"critical"},{label:"QRS widening or prolonged QT",next:"anticholinergic-toxicity-conduction",urgency:"critical"},{label:"Neither present",next:"anticholinergic-toxicity-supportive"}]},{id:"anticholinergic-toxicity-seizure",type:"question",module:5,title:"Treat Seizures With Benzodiazepines",body:`Treat seizures with benzodiazepines.

In a diphenhydramine cohort, seizures were the most common severe outcome: 98 ingestions (11.6%).

Then check the ECG again: is there a conduction abnormality?`,citation:[1,6],safetyLevel:"critical",options:[{label:"QRS widening or prolonged QT",next:"anticholinergic-toxicity-conduction",urgency:"critical"},{label:"No conduction abnormality",next:"anticholinergic-toxicity-supportive"}]},{id:"anticholinergic-toxicity-conduction",type:"info",module:5,title:"Wide QRS or Prolonged QT",body:`These are cardiac conduction abnormalities of severe toxicity.

**Physostigmine**
Contraindicated in mixed drug poisoning or poisoning of unknown cause, particularly with QRS widening or another intraventricular conduction problem.

**Sodium bicarbonate**
For QRS widening from sodium channel blockade, as with tricyclic antidepressants, give [sodium bicarbonate](#/drug/sodium-bicarbonate/tca overdose) 1–2 mEq/kg (1–2 mmol/kg) direct IV. Repeat as needed to a blood pH of 7.45–7.55. Under 2 years of age, use the 4.2% solution. In newborns and infants give it by slow IV infusion, not direct IV.

**Wide QRS from a tricyclic:** [TCA Overdose](#/tree/tca-toxidrome)
**Prolonged QT:** [Torsades de pointes](#/tree/torsades-de-pointes)`,citation:[1,2,8],safetyLevel:"critical",next:"anticholinergic-toxicity-supportive"},{id:"anticholinergic-toxicity-supportive",type:"info",module:4,title:"Supportive Care and Agitation",body:`**Agitation (pediatric guideline)**
Titrated [diazepam](#/drug/diazepam) 0.1 mg/kg, to a maximum of 5–10 mg, PO every 30 minutes or IV every 15 minutes, until the child is resting but able to be roused.

Avoid [haloperidol](#/drug/haloperidol) and [droperidol](#/drug/droperidol): they may worsen anticholinergic effects.

**Hyperthermia**
Use cooling measures. Antipyretics do not help.

**Urinary retention**
Retention may contribute to agitation. Use a bladder scan to identify the need for a urinary catheter.

**Hypotension (pediatric guideline)**
Treat initially with a 20 mL/kg crystalloid bolus.`,citation:[1],next:"anticholinergic-toxicity-delirium-check"},{id:"anticholinergic-toxicity-delirium-check",type:"question",module:4,title:"Is Delirium Still Present?",body:`Reassess mental status after supportive care.

In a retrospective comparison, benzodiazepines controlled agitation in 24% of patients and did not reverse delirium.`,citation:[5],options:[{label:"Delirium persists",description:"Screen for physostigmine",next:"anticholinergic-toxicity-screen"},{label:"Delirium absent or resolved",next:"anticholinergic-toxicity-disposition"}]},{id:"anticholinergic-toxicity-screen",type:"question",module:6,title:"Is Physostigmine Contraindicated?",body:`Physostigmine may be indicated after discussion with a toxicology service.

It is contraindicated in mixed drug poisoning or poisoning of unknown cause, particularly with QRS widening or another intraventricular conduction problem.

Check the other contraindications on the [physostigmine card](#/drug/physostigmine/anticholinergic delirium).`,citation:[1,2],safetyLevel:"warning",options:[{label:"Mixed or unknown poisoning, conduction problem or other contraindication",next:"anticholinergic-toxicity-no-antidote",urgency:"critical"},{label:"No contraindication after toxicology discussion",next:"anticholinergic-toxicity-supply"}]},{id:"anticholinergic-toxicity-no-antidote",type:"info",module:6,title:"Withhold Physostigmine",body:"Do not give physostigmine when it is contraindicated. Continue supportive care, with benzodiazepines for agitation and seizures.",citation:[1,2],safetyLevel:"warning",next:"anticholinergic-toxicity-disposition"},{id:"anticholinergic-toxicity-supply",type:"question",module:6,title:"Is Physostigmine Available?",body:"Rivastigmine can also be used to treat anticholinergic delirium.",citation:[2,7],options:[{label:"Physostigmine available",next:"anticholinergic-toxicity-physostigmine"},{label:"Physostigmine unavailable",next:"anticholinergic-toxicity-rivastigmine"}]},{id:"anticholinergic-toxicity-physostigmine",type:"info",module:6,title:"Physostigmine Dosing",body:`[Physostigmine card](#/drug/physostigmine/anticholinergic delirium) (includes adult dosing)

| Item | Detail |
|---|---|
| Pediatric dose | 0.01–0.02 mg/kg IV (maximum 0.5 mg per dose) |
| Adult dose | 0.5 mg IV (drug card: 0.5–1 mg) |
| Repeat | Every 20–30 minutes until the desired effect |
| First-hour limit | Maximum 2 mg |
| Adult injection rate | Over at least 5 minutes (drug card); never faster than 1 mg/min |
| Child injection rate | Over at least 5 minutes (drug card); never faster than 0.5 mg/min |
| Onset (IV) | 5–10 minutes |
| Duration | 30 minutes to 5 hours (drug card: 30–60 minutes); delirium can return |

**Serious adverse effects**
Muscarinic: bradycardia, atrioventricular block, asystole, bronchorrhea and bronchospasm.
Nicotinic: generalized convulsions, muscle weakness and fasciculation.

Keep the patient on a cardiac monitor with atropine at the bedside (drug card). Cholinergic signs (bronchorrhea, miosis) call for a lower dose. If toxicology advises an infusion, check the heart and neurologic status at least hourly.

**Evidence**
• Small randomized trial: delirium after the initial bolus in 44% with physostigmine vs 100% with lorazepam.
• Retrospective comparison: physostigmine controlled agitation in 96% and reversed delirium in 87%.`,citation:[2,4,5],safetyLevel:"warning",next:"anticholinergic-toxicity-disposition"},{id:"anticholinergic-toxicity-rivastigmine",type:"info",module:6,title:"Rivastigmine When Physostigmine Is Unavailable",body:`Rivastigmine can be used to treat anticholinergic delirium.

• A retrospective series included 28 patients treated with oral rivastigmine 6 mg.
• In that case series, oral rivastigmine appeared more effective than transdermal.

Check contraindications and cautions on the [rivastigmine card](#/drug/rivastigmine/anticholinergic delirium) before giving it.`,citation:[7],next:"anticholinergic-toxicity-disposition"},{id:"anticholinergic-toxicity-disposition",type:"question",module:7,title:"Choose the Disposition Group",body:"Delirium can persist for days after an acute ingestion.",citation:[1,3],options:[{label:"Symptomatic child",next:"anticholinergic-toxicity-child-admit"},{label:"Asymptomatic child",description:"Deliberate self-poisoning or significant accidental ingestion",next:"anticholinergic-toxicity-child-observe"},{label:"Diphenhydramine ingestion not yet in the ED",description:"Age 6 years and older",next:"anticholinergic-toxicity-referral"},{label:"Adult in the ED",next:"anticholinergic-toxicity-adult"}]},{id:"anticholinergic-toxicity-child-admit",type:"result",module:7,title:"Admit the Symptomatic Child",body:"Admit symptomatic children for monitoring and any treatment needed. Delirium can persist for days after an acute ingestion.",recommendation:"Admit for monitoring and any treatment needed.",confidence:"recommended",citation:[1]},{id:"anticholinergic-toxicity-child-observe",type:"result",module:7,title:"Observe the Asymptomatic Child",body:`Observe asymptomatic children for 6 hours after deliberate self-poisoning or a significant accidental ingestion.

Before discharge, every child needs a normal GCS, a normal ECG and safe discharge arrangements. After a deliberate ingestion, a risk assessment should show a low risk of further self-harm in the discharge setting: [Suicide risk assessment](#/tree/suicide-risk-assessment).`,recommendation:"Observe for 6 hours.",confidence:"recommended",citation:[1]},{id:"anticholinergic-toxicity-referral",type:"result",module:7,title:"Diphenhydramine: ED Referral Threshold",body:"Refer every patient to an emergency department, whatever the dose, after an ingestion with suicidal intent, intentional abuse or suspected malicious intent, or with symptoms beyond mild drowsiness or stimulation (such as agitation, hallucinations, seizures or respiratory depression). Otherwise, refer patients 6 years of age and older if they ingest at least 7.5 mg/kg or 300 mg of diphenhydramine, whichever is less, and children under 6 years if they ingest at least 7.5 mg/kg (Grade D). This is an out-of-hospital referral threshold. It is not a discharge rule for patients already in the ED.",recommendation:"Refer to an emergency department if the ingestion is at least 7.5 mg per kg or 300 mg of diphenhydramine, whichever is less.",confidence:"recommended",citation:[3]},{id:"anticholinergic-toxicity-adult",type:"result",module:7,title:"Adult Disposition",body:`There is no agreed adult observation time. Use the pediatric guideline as the minimum: admit if symptomatic; if asymptomatic after a deliberate or significant ingestion, observe 6 hours and discharge only with a normal GCS and a normal ECG. Delirium can persist for days after an acute ingestion.

After a deliberate ingestion, assess the risk of further self-harm before discharge: [Suicide risk assessment](#/tree/suicide-risk-assessment).`,recommendation:"Admit if symptomatic. If asymptomatic, observe at least 6 hours; discharge only with a normal GCS, a normal ECG and, after deliberate ingestion, a self-harm risk assessment.",confidence:"consider",citation:[1]}],b=a.length,c=["Recognition","Dangerous mimics","Workup and ECG","Supportive care and agitation","Seizures and wide QRS","Physostigmine and rivastigmine","Disposition"],d=[{text:"Read the ECG for QRS widening and QT prolongation.",nodeId:"anticholinergic-toxicity-workup"},{text:"Treat seizures with benzodiazepines.",nodeId:"anticholinergic-toxicity-seizure"},{text:"Avoid haloperidol and droperidol.",nodeId:"anticholinergic-toxicity-supportive"},{text:"No physostigmine in mixed or unknown poisoning, particularly with a wide QRS.",nodeId:"anticholinergic-toxicity-screen"}],e=[{num:1,text:"Anticholinergic syndrome, Clinical Practice Guideline, The Royal Children’s Hospital Melbourne. https://www.rch.org.au/clinicalguide/guideline_index/Anticholinergic_syndrome/"},{num:2,text:"Physostigmine, antidote guidance, Santé Québec Capitale-Nationale - Universitaire. https://www.ciusss-capitalenationale.gouv.qc.ca/en/antidotes/physostigmine"},{num:3,text:"Diphenhydramine and dimenhydrinate poisoning: an evidence-based consensus guideline for out-of-hospital management. https://pubmed.ncbi.nlm.nih.gov/16749537/"},{num:4,text:"A randomized trial comparing physostigmine vs lorazepam for treatment of antimuscarinic (anticholinergic) toxidrome. https://pubmed.ncbi.nlm.nih.gov/33295809/"},{num:5,text:"A comparison of physostigmine and benzodiazepines for the treatment of anticholinergic poisoning. https://pubmed.ncbi.nlm.nih.gov/10736125/"},{num:6,text:"Clinical and patient characteristics associated with severe outcome in diphenhydramine toxicity. https://pubmed.ncbi.nlm.nih.gov/33666139/"},{num:7,text:"Rivastigmine for the management of anticholinergic delirium. https://pubmed.ncbi.nlm.nih.gov/38465631/"},{num:8,text:"Sodium bicarbonate, antidote guidance, Santé Québec Capitale-Nationale - Universitaire. https://www.ciusss-capitalenationale.gouv.qc.ca/en/antidotes/sodium-bicarbonate"}];export{b as ANTICHOLINERGIC_TOXICITY_NODE_COUNT,a as ANTICHOLINERGIC_TOXICITY_NODES,c as ANTICHOLINERGIC_TOXICITY_MODULE_LABELS,d as ANTICHOLINERGIC_TOXICITY_CRITICAL_ACTIONS,e as ANTICHOLINERGIC_TOXICITY_CITATIONS};
