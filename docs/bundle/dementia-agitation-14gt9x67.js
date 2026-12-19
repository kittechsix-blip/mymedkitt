import"./shared-eyvtjz05.js";var e=[{id:"demagit-start",type:"question",module:1,title:"Dementia & Agitation",body:`[Dementia Agitation Steps](#/info/demagit-steps)

Agitation in dementia is a medical, neurologic, ethical, and legal problem. Do not default to a psychiatric hold before screening for delirium, pain, medication toxicity, infection, urinary retention, constipation, trauma, hypoxia, hypoglycemia, and caregiver/environmental triggers.

Core ED questions:
- Is there immediate danger requiring rescue sedation or restraint?
- Is this delirium or a reversible medical trigger on top of dementia?
- Does the patient have decision-specific capacity for the current decision?
- Is this a Texas mental-health emergency detention case, or a medical incapacity/surrogate-consent case?
- What is the least restrictive safe plan?`,citation:[1,2,6,7,8],options:[{label:"Immediate danger",description:"Threat to patient/staff, cannot provide essential care safely.",next:"demagit-immediate-danger",urgency:"critical"},{label:"Agitated but redirectable",description:"Can engage, examine, and obtain collateral.",next:"demagit-stabilize-context"},{label:"Refusing care / wants to leave",description:"Capacity, surrogate, medical hold, or legal detention question.",next:"demagit-capacity-trigger",urgency:"urgent"},{label:"Requested psych hold / placement issue",description:"Clarify Texas mental-health vs medical incapacity pathway.",next:"demagit-texas-screen",urgency:"urgent"}],summary:"Start with safety, medical triggers, decision-specific capacity, and the correct Texas legal pathway.",safetyLevel:"critical"},{id:"demagit-immediate-danger",type:"info",module:1,title:"Immediate Safety",body:`Use a safety-first, least-restrictive approach.

Immediate actions:
1. Call adequate staff/security; remove weapons, sharps, cords, and excess equipment.
2. One calm lead communicator; reduce stimulation; avoid crowding or arguing.
3. Check glucose, oxygenation, temperature, vitals, obvious trauma/pain, and medication exposure while de-escalating.
4. If danger prevents essential care: use targeted rescue medication and/or restraint.
5. Continue the medical workup in parallel after the patient is safe.

If restraint is required, follow CMS/hospital policy: immediate physical safety indication, least restrictive effective method, time-limited order, monitoring, reassessment, and discontinuation as soon as possible.`,citation:[1,5],next:"demagit-rescue-choice",summary:"Safety first; de-escalate, correct immediate medical threats, and use restraint only for immediate safety.",safetyLevel:"critical"},{id:"demagit-rescue-choice",type:"question",module:1,title:"Rescue Medication Route",body:`[Medication Guide](#/info/demagit-med-guide)

Choose the least sedating route that achieves safety. Medication is justified when the patient is dangerous, severely distressed, or agitation blocks urgent evaluation/treatment.

Avoid routine benzodiazepines in older adults with dementia or delirium unless withdrawal, seizure, catatonia, severe stimulant toxicity, or a specific anxiety/panic indication is driving the agitation.`,citation:[1,2,3,4],options:[{label:"Accepts PO / ODT",description:"Use low-dose oral antipsychotic when medication is needed.",next:"demagit-po-meds"},{label:"Needs IM/IV rescue",description:"Immediate danger or unable to take PO safely.",next:"demagit-im-meds",urgency:"critical"},{label:"Lewy body / Parkinson dementia",description:"High neuroleptic sensitivity risk.",next:"demagit-lewy-parkinson",urgency:"urgent"},{label:"No medication needed after de-escalation",description:"Proceed to trigger evaluation.",next:"demagit-stabilize-context"}],summary:"Use the lowest effective route/dose; avoid benzodiazepines unless a specific indication exists."},{id:"demagit-po-meds",type:"info",module:2,title:"Oral Medication Options",body:`For a semi-cooperative patient who still requires medication:

- [Quetiapine](#/drug/quetiapine/dementia agitation): 12.5-25 mg PO for frail elderly or Parkinson/Lewy body concern; slower onset, less EPS.
- [Risperidone](#/drug/risperidone/dementia agitation): 0.25-0.5 mg PO/ODT when mild antipsychotic effect is needed and no Parkinson/Lewy body concern.
- [Olanzapine](#/drug/olanzapine/dementia agitation): 2.5-5 mg PO/ODT when more sedation is needed; avoid parenteral benzodiazepines near IM olanzapine.

Before giving antipsychotics when feasible: assess QTc/EKG risk, Parkinson/Lewy body dementia, prior adverse reactions, falls risk, aspiration risk, anticholinergic burden, and goals of care.

All antipsychotics carry mortality warnings in elderly patients with dementia-related psychosis; use when symptoms are dangerous, severe, or cause significant distress after nonpharmacologic steps are inadequate.`,citation:[1,2,3,4],next:"demagit-trigger-screen",summary:"For PO rescue, use low-dose quetiapine, risperidone, or olanzapine based on EPS and sedation needs."},{id:"demagit-im-meds",type:"info",module:2,title:"IM/IV Rescue Medication",body:`Use the lowest effective dose and reassess frequently.

Common ED options:
- [Haloperidol](#/drug/haloperidol/dementia agitation rescue): 0.5-1 mg IM/IV; may repeat cautiously. Avoid or use extreme caution with Parkinson/Lewy body dementia, prolonged QTc, severe EPS history.
- [Olanzapine](#/drug/olanzapine/dementia agitation rescue): 2.5-5 mg IM. Avoid parenteral benzodiazepines near IM olanzapine because of respiratory/hypotension risk.
- [Lorazepam](#/drug/lorazepam/withdrawal or seizure agitation): reserve for alcohol/benzodiazepine withdrawal, seizure, catatonia, or specific severe anxiety/stimulant indications; otherwise benzodiazepines can worsen delirium, falls, and respiratory depression.

After sedation: continuous safety observation, airway/aspiration precautions, repeat vitals, reassess pain/urinary retention/trauma, and restart the diagnostic pathway.`,citation:[1,2,4,5],next:"demagit-trigger-screen",summary:"IM/IV rescue is for danger or blocked essential care; dose low and reassess for complications.",safetyLevel:"critical"},{id:"demagit-lewy-parkinson",type:"info",module:2,title:"Lewy Body / Parkinson Dementia",body:`Suspect Lewy body/Parkinson dementia if visual hallucinations, fluctuating cognition, REM sleep behavior disorder, parkinsonism, or known diagnosis.

Avoid or use extreme caution:
- Haloperidol, droperidol, risperidone, high-potency D2 blockade
- Metoclopramide and prochlorperazine

Preferred if medication is unavoidable:
- Verbal/environmental control first
- [Quetiapine](#/drug/quetiapine/Lewy body dementia agitation) 12.5-25 mg PO if cooperative
- Low-dose [Olanzapine](#/drug/olanzapine/dementia agitation rescue) only with caution if IM rescue is necessary and benefits outweigh motor/neuroleptic sensitivity risk

If severe rigidity, fever, autonomic instability, or recent dopamine-blocker exposure: consider [NMS](#/tree/nms) or malignant catatonia and stop dopamine blockers.`,citation:[1,2,10],next:"demagit-trigger-screen",summary:"Lewy body/Parkinson dementia has high neuroleptic sensitivity; prefer nonpharm and quetiapine when possible.",safetyLevel:"critical"},{id:"demagit-stabilize-context",type:"info",module:2,title:"Context Before Labeling Behavior",body:`Obtain collateral before calling this baseline dementia behavior.

Ask family/caregiver/facility:
- What is baseline cognition, function, speech, gait, sleep, and behavior?
- When did this change start? Acute/fluctuating suggests delirium until proven otherwise.
- Any pain, fall/head strike, fever, poor intake, missed dialysis, hypoxia, new meds, anticholinergics, opioids, benzodiazepines, steroids, antibiotics, or withdrawal risk?
- What usually calms the patient? Hearing aids/glasses? Familiar person? Language needs?
- Any caregiver burnout, neglect, abuse, unsafe home, wandering, weapons, or medication mismanagement?

If the agitation is acute, fluctuating, inattentive, or off baseline, treat as delirium/medical illness superimposed on dementia.`,citation:[1,9],next:"demagit-trigger-screen",summary:"Collateral defines baseline; acute or fluctuating change is delirium until proven otherwise."},{id:"demagit-trigger-screen",type:"question",module:3,title:"Reversible Trigger Screen",body:`[Trigger Checklist](#/info/demagit-triggers)

The common error is treating the behavior while missing the driver. Which pathway best fits?`,citation:[1,9],options:[{label:"Pain / retention / constipation",description:"Common occult drivers in dementia.",next:"demagit-pain-retention"},{label:"Infection / metabolic / hypoxia",description:"Broad medical trigger workup.",next:"demagit-medical-workup"},{label:"Medication / intox / withdrawal",description:"Anticholinergics, sedatives, opioids, steroids, alcohol/benzo withdrawal.",next:"demagit-medication-review"},{label:"Trauma / neuro event",description:"Fall, anticoagulation, focal deficit, seizure, severe headache.",next:"demagit-neuro-workup",urgency:"urgent"},{label:"No reversible trigger found",description:"Proceed to dementia behavior/disposition plan.",next:"demagit-behavior-plan"}],summary:"Screen for reversible drivers before labeling dementia as the sole cause."},{id:"demagit-pain-retention",type:"info",module:3,title:"Pain, Retention, Constipation",body:`High-yield dementia agitation triggers:

Pain:
- Fracture/fall, pressure injury, dental pain, urinary infection, abdominal pathology, arthritis, wound infection
- Treat pain directly; avoid undertreating because the patient cannot describe it

Urinary retention:
- Bladder scan early, especially after anticholinergics, opioids, constipation, BPH, immobility
- Decompress if significant retention and clinically appropriate

Constipation/fecal impaction:
- Rectal exam when indicated, abdominal exam, bowel regimen/disimpaction as needed

Reassess agitation after treating these triggers before escalating psychiatric medication.`,citation:[1,9],next:"demagit-capacity-trigger",summary:"Occult pain, urinary retention, and constipation are common fixable drivers of agitation."},{id:"demagit-medical-workup",type:"info",module:3,title:"Medical Workup",body:`Tailor testing to the patient, but do not under-evaluate acute agitation off baseline.

Minimum rapid checks:
- Fingerstick glucose, SpO2, temperature, vitals, EKG/QTc if antipsychotic likely
- Medication reconciliation and recent changes

Common ED labs/tests when acute change or unclear baseline:
- CBC, CMP including sodium/calcium/renal function, Mg, UA/culture when urinary symptoms or no source, CXR when respiratory signs, VBG/ABG if hypercarbia/hypoxia concern
- Consider troponin/EKG, TSH, B12, drug levels, ethanol/toxicology, or cultures based on context

See also: [Delirium](#/tree/delirium) and [Organic vs Psychiatric Emergency](#/tree/organic-vs-psych).`,citation:[1,9],next:"demagit-capacity-trigger",summary:"Work up acute agitation as a medical change until reversible causes are reasonably excluded."},{id:"demagit-medication-review",type:"info",module:3,title:"Medication / Toxic Review",body:`Look for medication causes before adding more sedating drugs.

High-risk culprits:
- Anticholinergics: diphenhydramine, promethazine, hydroxyzine, oxybutynin, TCAs, scopolamine
- Sedatives: benzodiazepines, Z-drugs, barbiturates
- Opioids, especially dose escalation or renal accumulation
- Steroids, fluoroquinolones, dopamine agonists, antiepileptics, polypharmacy
- Alcohol or benzodiazepine withdrawal

Actions:
- Stop nonessential deliriogenic drugs
- Treat withdrawal specifically when present
- Avoid adding benzodiazepines unless indicated
- Consider pharmacy/geriatrics review for discharge medication simplification`,citation:[1,2,9],next:"demagit-capacity-trigger",summary:"Medication toxicity and withdrawal are frequent, treatable contributors to agitation."},{id:"demagit-neuro-workup",type:"info",module:3,title:"Trauma / Neurologic Event",body:`Do not assume agitation is psychiatric or dementia progression when neurologic red flags exist.

Consider head CT/neurology pathway for:
- Fall/head strike, anticoagulation, new headache, vomiting, seizure, focal deficit, severe hypertension, new gait inability, or unexplained depressed consciousness
- Subdural hematoma can present subtly in dementia
- Nonconvulsive seizure can present as persistent altered behavior or fluctuating awareness

Consider relevant consults:
- [ICH](#/tree/ich)
- [Subarachnoid Hemorrhage](#/tree/sah)
- [Status Epilepticus](#/tree/status-epilepticus)
- [Cervical Spine](#/tree/cervical-spine) if trauma/fall risk`,citation:[1,9],next:"demagit-capacity-trigger",summary:"Falls, anticoagulation, focal deficits, seizure, and headache should redirect toward neurologic evaluation.",safetyLevel:"critical"},{id:"demagit-capacity-trigger",type:"question",module:4,title:"Capacity / Consent Decision",body:`[Capacity Tool](#/info/demagit-capacity)

Capacity is decision-specific and can fluctuate. Dementia diagnosis alone does not remove capacity; agitation alone does not prove incapacity.

Identify the exact decision now: leaving, refusing test/treatment, accepting medication, transfer, discharge plan, or consent for procedure.`,citation:[6,11],options:[{label:"Clearly has capacity",description:"Understands, appreciates, reasons, and communicates a stable choice.",next:"demagit-has-capacity"},{label:"Clearly lacks capacity",description:"Decision-relevant deficit prevents informed choice.",next:"demagit-lacks-capacity",urgency:"urgent"},{label:"Unclear / fluctuating",description:"Treat reversible causes, reassess, involve family/consults.",next:"demagit-borderline-capacity"},{label:"Question is legal detention",description:"Texas emergency detention vs medical incapacity.",next:"demagit-texas-screen"}],summary:"Capacity is for this decision now; dementia diagnosis alone is not enough."},{id:"demagit-has-capacity",type:"result",module:4,title:"Has Capacity",body:`If the patient has capacity for the specific decision:
- Respect the decision, even if it is medically unwise
- Provide informed refusal: risks, benefits, alternatives, return precautions
- Offer a safer alternative plan: caregiver transport, follow-up, prescriptions, social work, crisis resources
- Do not use dementia diagnosis alone to override refusal
- Do not use a Texas mental-health hold unless statutory mental illness criteria and danger criteria are independently met

Document the four abilities and the actual patient responses.`,recommendation:"Respect autonomous refusal/choice when decision-specific capacity is intact.",confidence:"recommended",citation:[6,11],summary:"If capacity is intact, respect the decision and document informed refusal or consent."},{id:"demagit-lacks-capacity",type:"info",module:4,title:"Lacks Capacity",body:`If the patient lacks capacity for the current medical decision:

Immediate medical emergency:
- Treat under implied emergency consent when delay risks serious harm
- Use least restrictive means needed to prevent elopement or injury

Non-emergent or ongoing care:
- Look for medical power of attorney, guardian, advance directive, or surrogate
- Texas Health & Safety Code Chapter 313 allows listed adult surrogates for incapacitated hospital patients when no guardian/medical POA is reasonably available: spouse, adult children, parents, nearest living relative; if none available, another uninvolved physician may concur with treatment
- Surrogate consent under Chapter 313 does not authorize voluntary inpatient mental-health services or ECT

If conflict or no safe surrogate: involve social work, case management, ethics, legal/risk, APS, guardianship pathway as appropriate.`,citation:[7,11],next:"demagit-surrogate-dispo",summary:"Medical incapacity uses emergency consent or surrogate consent; it is not automatically a psychiatric hold.",safetyLevel:"critical"},{id:"demagit-borderline-capacity",type:"info",module:4,title:"Borderline / Fluctuating Capacity",body:`When capacity is unclear:
- Treat reversible causes first when the decision can safely wait
- Reassess after pain control, hydration, retention relief, glucose/oxygen correction, medication washout, or sleep
- Use interpreters, hearing aids, glasses, family/caregiver support, and simple repeated explanations
- Raise the rigor for high-stakes decisions such as refusal of admission, surgery, imaging for head bleed, dialysis, or safe discharge
- Consider [Capacity Assessment](#/tree/capacity-assessment), psychiatry, neurology, geriatrics, ethics, or legal/risk consultation

Do not force a high-risk discharge decision during a reversible delirium window if the patient lacks decision-making ability.`,citation:[6,11],next:"demagit-texas-screen",summary:"Treat reversible causes and reassess; high-stakes refusal requires higher confidence in capacity."},{id:"demagit-texas-screen",type:"question",module:5,title:"Texas Legal Pathway",body:`[Texas Legal Tool](#/info/demagit-texas-law)

Texas mental-health emergency detention requires a mental illness plus substantial risk of serious harm because of that mental illness and insufficient time for a warrant. Texas Health & Safety Code definition of mental illness excludes dementia.

Therefore, dementia agitation alone is usually a medical incapacity/safety/surrogate problem, not a Chapter 573 psychiatric detention problem. A separate qualifying mental illness may coexist and can change the pathway.`,citation:[7,8],options:[{label:"Dementia/neurocognitive disorder only",description:"Medical incapacity/surrogate/safety pathway.",next:"demagit-medical-legal-pathway"},{label:"Coexisting mental illness + danger",description:"May meet Texas emergency detention criteria.",next:"demagit-emergency-detention",urgency:"critical"},{label:"Neglect, abuse, exploitation, unsafe home",description:"APS/social work/guardianship pathway.",next:"demagit-aps-ethics",urgency:"urgent"},{label:"Transfer or refusal issue",description:"EMTALA/capacity/stabilization documentation.",next:"demagit-federal-overlay"}],summary:"Texas Chapter 573 is for mental illness danger; dementia alone generally belongs on the medical incapacity pathway.",safetyLevel:"critical"},{id:"demagit-medical-legal-pathway",type:"info",module:5,title:"Medical Incapacity Pathway",body:`Use this pathway when the problem is dementia, delirium, intoxication, brain injury, metabolic illness, or another medical/neurocognitive condition without separate Texas mental illness criteria.

Actions:
- Continue EMTALA medical screening/stabilizing evaluation
- If lacks capacity and unsafe to leave: document medical incapacity for the specific decision and why leaving creates serious medical risk
- Use sitter, family, security, elopement precautions, and least-restrictive restraint only if immediate safety requires it
- Identify surrogate/guardian/medical POA
- Treat reversible drivers and reassess capacity
- Admit medical/neurology/geriatrics, arrange safe discharge, or transfer to a facility able to meet medical needs

Do not label this as a psychiatric hold unless Chapter 573 criteria are independently met.`,citation:[5,7,8,12],next:"demagit-surrogate-dispo",summary:"Medical incapacity allows emergency stabilization and surrogate consent; it is separate from psychiatric detention.",safetyLevel:"critical"},{id:"demagit-emergency-detention",type:"info",module:5,title:"Texas Emergency Detention",body:`Texas Chapter 573 emergency detention may apply only if:
- The person has qualifying mental illness, and
- Because of that mental illness, there is substantial risk of serious harm to self or others unless immediately restrained, and
- There is insufficient time to obtain a warrant

Examples that may qualify if danger criteria are met:
- Dementia plus separate acute psychosis, mania, severe depression with suicidal intent, or other qualifying mental illness
- Dangerous command hallucinations or delusions not explained solely by dementia/delirium

Dementia/neurocognitive disorder alone is excluded from the Texas statutory mental illness definition. If the danger is from dementia/delirium/medical incapacity, use the medical incapacity pathway and hospital safety procedures instead.

Always follow local hospital legal/risk and law-enforcement workflow.`,citation:[7,8],next:"demagit-federal-overlay",summary:"Chapter 573 requires qualifying mental illness plus danger because of that illness; dementia alone does not satisfy this definition.",safetyLevel:"critical"},{id:"demagit-federal-overlay",type:"info",module:5,title:"Federal Overlay",body:`Federal rules do not create a generic dementia hold. They set ED duties and patient-rights boundaries.

EMTALA:
- Provide a medical screening exam for agitation/AMS
- Stabilize emergency medical conditions within capability or arrange appropriate transfer
- Do not transfer an unstabilized emergency condition unless EMTALA transfer requirements are met

CMS restraints/seclusion:
- Only for immediate physical safety when less restrictive interventions are ineffective
- Least restrictive effective method
- Not standing/PRN orders
- Discontinue at the earliest possible time
- Monitor and document behavior, alternatives attempted, rationale, response, and ongoing need

Antipsychotics used only to restrict movement/behavior can count as chemical restraint unless they are standard treatment/dosage for the condition.`,citation:[5,12],next:"demagit-documentation",summary:"Federal law centers on MSE/stabilization, appropriate transfer, and strict restraint/seclusion requirements."},{id:"demagit-behavior-plan",type:"info",module:6,title:"Behavioral Plan",body:`If no emergency medical trigger is found and agitation is likely dementia-related:

Nonpharmacologic first:
- Reduce noise/light/crowding; move to quieter area if feasible
- Family/caregiver at bedside when safe
- Hearing aids, glasses, interpreter, familiar objects
- Food, fluids, toileting, warm blanket, sleep protection
- Validate distress; avoid arguing with delusions when redirection works
- Maintain mobility/supervision rather than tying the patient down when possible

Medication is reserved for danger, severe distress, or inability to provide necessary care. For chronic outpatient treatment, brexpiprazole and dextromethorphan-bupropion have FDA approvals for agitation associated with dementia due to Alzheimer disease, but they are not ED rescue sedatives and require outpatient prescribing/monitoring context.`,citation:[1,3,4,13,14],next:"demagit-surrogate-dispo",summary:"Use nonpharmacologic dementia care first; chronic FDA-approved agents are not ED rescue medications."},{id:"demagit-surrogate-dispo",type:"question",module:6,title:"Disposition / Safe Plan",body:`[Ethics / Disposition Tool](#/info/demagit-ethics)

Disposition should match medical risk, capacity, caregiver capability, and legal pathway. The safest plan may be medical admission even when psychiatry is not the right destination.`,citation:[1,5,7,12],options:[{label:"Medical trigger or delirium present",description:"Admit/treat medical cause; avoid psych-only disposition.",next:"demagit-admit-medical",urgency:"urgent"},{label:"Unsafe home / caregiver failure",description:"Social work, APS, case management, possible admission.",next:"demagit-aps-ethics",urgency:"urgent"},{label:"True psychiatric detention pathway",description:"Follow Chapter 573/local mental-health process.",next:"demagit-emergency-detention",urgency:"critical"},{label:"Low-risk return with support",description:"Return to facility/home with clear plan and follow-up.",next:"demagit-discharge"}],summary:"Disposition depends on medical trigger, capacity, safe caregiving, and the correct legal route."},{id:"demagit-admit-medical",type:"result",module:6,title:"Medical Admission",body:`Admit medically when:
- Delirium or reversible medical trigger is suspected or confirmed
- Medication/restraint was needed and ongoing monitoring is required
- Unsafe elopement risk with lack of capacity
- No safe surrogate/caregiver plan
- Need ongoing pain, infection, retention, metabolic, trauma, seizure, or medication-toxicity management
- Facility refuses return due to behavior without medical stabilization plan

Use neurology, geriatrics, psychiatry, palliative care, ethics, case management, and legal/risk selectively based on the problem.`,recommendation:"Admit medically when agitation is driven by delirium/medical illness, incapacity, unsafe disposition, or need for monitoring.",confidence:"recommended",citation:[1,5,12],summary:"Medical admission is appropriate when the driver is medical, capacity is absent, or safe discharge is not achievable."},{id:"demagit-aps-ethics",type:"info",module:6,title:"APS / Ethics / Guardianship",body:`Escalate beyond ED medication when the environment is unsafe.

Triggers:
- Suspected abuse, neglect, exploitation, abandonment, medication theft, unsafe restraint at home/facility
- Recurrent ED visits for agitation because care needs exceed home/facility capacity
- No surrogate, family conflict, refusal of necessary placement, or high-risk discharge disagreement
- Patient lacks capacity and no safe decision-maker or plan exists

Actions:
- Social work/case management early
- Adult Protective Services report when abuse/neglect/exploitation/self-neglect concern exists per local policy
- Ethics consult for best-interest conflicts
- Legal/risk and guardianship pathway when ongoing incapacity prevents safe care decisions
- Document objective facts, not only impressions`,citation:[7,11],next:"demagit-documentation",summary:"Unsafe caregiving or no decision-maker requires social work, APS/ethics, and possible guardianship pathway."},{id:"demagit-discharge",type:"result",module:6,title:"Supported Discharge",body:`Discharge may be reasonable only when:
- No untreated emergency medical trigger is suspected
- Agitation is controlled without unsafe sedation or unresolved restraint need
- Capacity is intact for the discharge decision, or a valid surrogate accepts the plan
- Responsible caregiver/facility can supervise, administer meds, remove hazards, and return if worse
- Medication changes are conservative and communicated
- Clear follow-up: PCP/geriatrics/neurology/memory clinic/psychiatry as appropriate

Return precautions:
- Fever, fall/head strike, worsening confusion, new focal deficit, seizure, chest pain/dyspnea, urinary retention, inability to eat/drink, violence, caregiver unable to keep patient safe, medication adverse effects.`,recommendation:"Discharge only with controlled symptoms, no emergency trigger, valid decision-maker, and reliable supervision.",confidence:"recommended",citation:[1,6,7],summary:"Safe discharge requires controlled symptoms, decision-making authority, and reliable caregiver/facility support."},{id:"demagit-documentation",type:"info",module:6,title:"Documentation",body:`Document the clinical and legal reasoning.

Include:
- Baseline mental status source and acute change timeline
- Reversible trigger assessment and treatments given
- Safety behaviors observed: objective threats, elopement attempts, violence, self-harm risk
- Capacity assessment for the exact decision using understanding, appreciation, reasoning, communication
- Legal pathway: medical incapacity/surrogate vs Texas Chapter 573 criteria if used
- Surrogate/guardian/POA contacted and rationale for decisions
- Medication indication, dose, response, adverse-effect monitoring, boxed-warning risk/benefit when antipsychotic used for dementia-related symptoms
- Restraint/seclusion indication, alternatives attempted, order/monitoring, reassessments, and time discontinued
- Disposition safety plan and who accepted responsibility`,citation:[1,5,6,7,8,12],next:"demagit-surrogate-dispo",summary:"Documentation should make clear what was medical, what was capacity, what was legal, and what was safety."}],i=["Safety","Medication","Triggers","Capacity","Law","Disposition"],a=[{num:1,text:"Shenvi C, Kennedy M, Austin CA, Wilson MP, Gerardi M, Schneider S. Managing delirium and agitation in the older emergency department patient: the ADEPT tool. Ann Emerg Med. 2020;75(2):136-145. doi:10.1016/j.annemergmed.2019.07.023."},{num:2,text:"American Geriatrics Society 2023 updated AGS Beers Criteria for potentially inappropriate medication use in older adults. J Am Geriatr Soc. 2023;71(7):2052-2081. doi:10.1111/jgs.18372."},{num:3,text:"Reus VI, Fochtmann LJ, Eyler AE, et al. The American Psychiatric Association practice guideline on the use of antipsychotics to treat agitation or psychosis in patients with dementia. Am J Psychiatry. 2016;173(5):543-546."},{num:4,text:"U.S. Food and Drug Administration. Boxed warning and safety communications: increased mortality in elderly patients with dementia-related psychosis treated with antipsychotic drugs."},{num:5,text:"42 CFR 482.13. Conditions of participation for hospitals: patient rights; restraint and seclusion requirements."},{num:6,text:"Appelbaum PS. Assessment of patients competence to consent to treatment. N Engl J Med. 2007;357:1834-1840. doi:10.1056/NEJMcp074045."},{num:7,text:"Texas Health & Safety Code Chapter 313, Consent to Medical Treatment Act, including Sec. 313.004 surrogate consent for incapacitated adult patients."},{num:8,text:"Texas Health & Safety Code Sec. 571.003 and Sec. 573.001. Mental illness definition and emergency detention criteria."},{num:9,text:"EMCrit/IBCC. Delirium and antipsychotic pharmacology. Accessed 2026."},{num:10,text:"McKeith IG, Boeve BF, Dickson DW, et al. Diagnosis and management of dementia with Lewy bodies: fourth consensus report. Neurology. 2017;89(1):88-100."},{num:11,text:"Grisso T, Appelbaum PS. Assessing Competence to Consent to Treatment: A Guide for Physicians and Other Health Professionals. Oxford University Press; 1998."},{num:12,text:"42 USC 1395dd. EMTALA medical screening, stabilization, and transfer requirements."},{num:13,text:"U.S. Food and Drug Administration. FDA approves Rexulti (brexpiprazole) for agitation associated with dementia due to Alzheimer disease. May 2023."},{num:14,text:"U.S. Food and Drug Administration. FDA approves Auvelity (dextromethorphan/bupropion) for agitation associated with dementia due to Alzheimer disease. April 2026."}],t=[{text:"Do not default dementia agitation to psychiatric detention; screen for delirium and reversible medical triggers first.",nodeId:"demagit-start"},{text:"Dementia diagnosis alone does not remove capacity; capacity is decision-specific and time-specific.",nodeId:"demagit-capacity-trigger"},{text:"Texas Chapter 573 emergency detention requires qualifying mental illness plus danger; dementia is excluded from the statutory mental illness definition.",nodeId:"demagit-texas-screen"},{text:"Use antipsychotics only when danger, severe distress, or blocked essential care justifies risk; avoid routine benzodiazepines.",nodeId:"demagit-rescue-choice"},{text:"Restraints/seclusion require immediate safety indication, least restrictive method, monitoring, reassessment, and earliest discontinuation.",nodeId:"demagit-immediate-danger"}],n=e.length;export{n as DEMENTIA_AGITATION_NODE_COUNT,e as DEMENTIA_AGITATION_NODES,i as DEMENTIA_AGITATION_MODULE_LABELS,t as DEMENTIA_AGITATION_CRITICAL_ACTIONS,a as DEMENTIA_AGITATION_CITATIONS};
