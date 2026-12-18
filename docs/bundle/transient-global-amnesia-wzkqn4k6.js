import"./shared-y27br542.js";var a=[{id:"tga-start",type:"question",module:1,title:"TGA — ED Evaluation",body:`[Steps Summary](#/info/tga-steps)

**Classic Presentation:**
• Sudden onset anterograde amnesia
• Repetitive questioning ("What day is it?" "Why am I here?")
• Personal identity preserved
• No focal neurologic deficits
• Resolves within 24 hours

**Key History (from witness):**
• Exact onset time
• Precipitating event (physical exertion, emotional stress, Valsalva, water immersion)
• Witnessed seizure activity?
• Recent head trauma?

**Is this classic TGA?** [1][2]

*Basis: Hodges & Warlow transient-amnesia diagnostic criteria and classification [3]; German Society of Neurology (DGN) S1 guideline on Transient Global Amnesia [12]; peer-reviewed reviews [1][2].*`,options:[{label:"Classic presentation",description:"Anterograde amnesia, repetitive questions, no deficits",next:"tga-criteria"},{label:"Focal neurologic signs present",description:"Weakness, speech difficulty, visual changes",next:"tga-stroke-workup",urgency:"critical"},{label:"Seizure witnessed or post-ictal",description:"Convulsions, tongue biting, incontinence",next:"tga-tep"},{label:"Recent head trauma",description:"Post-traumatic amnesia",next:"tga-trauma"}],citation:[1,2,3,12],calculatorLinks:[{id:"weight-dose",label:"Weight Calculator"}]},{id:"tga-criteria",type:"question",module:2,title:"TGA — Diagnostic Criteria",body:`**Hodges & Warlow Diagnostic Criteria (1990):**

**ALL must be present:**
1. ✓ Attack witnessed by capable observer
2. ✓ Clear-cut anterograde amnesia during attack
3. ✓ No clouding of consciousness or loss of personal identity
4. ✓ No focal neurologic signs during or after attack
5. ✓ No epileptic features
6. ✓ No recent head injury
7. ✓ Resolution within 24 hours

**Supportive features:**
• Age typically 50-80 years
• Precipitant often identified
• Repetitive questioning is hallmark
• Retrograde amnesia variable (usually hours to days)

**Does patient meet ALL criteria?** [1][3]

*Basis: criteria as published in Hodges JR, Warlow CP. J Neurol Neurosurg Psychiatry. 1990;53(10):834-843 [3], with the companion Brain 1990 case-control cohort of 114 criteria-fulfilling cases [8]. The DGN S1 guideline states the diagnosis of TGA should be made clinically [12].*`,options:[{label:"Meets all criteria",description:"Classic TGA",next:"tga-confirmed"},{label:"Episode >24 hours",description:"Not TGA — further workup needed",next:"tga-stroke-workup"},{label:"Focal signs present",description:"Not TGA — stroke workup",next:"tga-stroke-workup",urgency:"critical"},{label:"Recurrent episodes",description:"Atypical — consider TEP",next:"tga-tep"}],citation:[1,3,8,12]},{id:"tga-confirmed",type:"info",module:2,title:"TGA Confirmed — Pathophysiology",body:`**Transient Global Amnesia — Confirmed:**

**Epidemiology:**
• Incidence: 3-8 per 100,000/year
• Peak age: 50-70 years
• Rare <40 years (consider epilepsy)
• Slight female predominance

**Proposed mechanisms:**
• Transient hippocampal dysfunction
• Venous congestion (Valsalva, jugular reflux)
• Cortical spreading depression
• NOT ischemic stroke (despite DWI lesions)

**Common triggers:**
• Physical exertion
• Emotional stress
• Pain
• Sexual intercourse
• Water immersion (hot/cold)
• Medical procedures

**DWI-MRI:**
• May show punctate hippocampal lesions
• Best seen 24-72h after onset
• Not required for diagnosis [1][2][4]

*Basis: incidence 3-8 per 100,000/year and 50-70 year predominance are stated in the DGN S1 TGA guideline [12] and the 142-case Quinette series [9]; CA1 hippocampal lesion biology from Bartsch, Science 2010 [4]; the 24-72h DWI detection window from Sedlaczek, Neurology 2004 [11] and [12]; "not required for diagnosis" from the DGN statement that TGA is a clinical diagnosis [12].*`,next:"tga-workup",citation:[1,2,4,9,11,12]},{id:"tga-stroke-workup",type:"info",module:3,title:"Stroke Workup — TGA Mimic",body:`**Posterior Circulation Stroke vs TGA:**

**Red flags for stroke:**
• Focal neurologic deficits (even transient)
• Vertigo, diplopia, dysarthria
• Visual field cut
• Ataxia
• Duration >24 hours
• Vascular risk factors prominent

**Thalamic/PCA stroke can cause:**
• Anterograde amnesia (similar to TGA)
• But usually has other posterior circulation signs

**Workup:**
• Non-contrast CT head (rule out hemorrhage)
• MRI with DWI (preferred, can show acute infarct)
• CTA head/neck
• ECG, telemetry
• Labs: glucose, CBC, BMP, lipids, A1c

**If stroke confirmed:** Follow stroke protocol.

**If negative workup and resolving:** May still be TGA. [2][5]

*Basis: TIA definition and required evaluation from the AHA/ASA scientific statement [14]; vascular workup elements (CTA, telemetry, lipids, A1c) from the AHA/ASA 2021 stroke/TIA secondary-prevention guideline [15]; acute ischemic stroke pathway from the AHA/ASA 2026 early-management guideline [16]; DWI change outside the hippocampus should prompt vascular evaluation per the DGN S1 guideline [12]; TGA-vs-cerebrovascular-disease imaging comparison from Enzinger, Stroke 2008 [5].*`,next:"tga-workup",citation:[2,5,12,14,15,16],safetyLevel:"warning"},{id:"tga-tep",type:"info",module:3,title:"Transient Epileptic Amnesia",body:`**Transient Epileptic Amnesia (TEA) vs TGA:**

**Suspect TEA if:**
• Episodes <1 hour (TGA usually 4-8 hours)
• Recurrent episodes (TGA rarely recurs)
• Occurs upon waking
• Subtle automatisms or lip smacking
• History of epilepsy
• Younger patient (<50)

**TEA features:**
• Brief episodes of isolated amnesia
• May be only seizure manifestation
• Often temporal lobe origin
• Responds to antiepileptics

**Workup:**
• EEG (may need prolonged/sleep-deprived)
• MRI brain with epilepsy protocol
• Neurology referral

**Treatment:**
• Antiepileptic drugs (levetiracetam, lamotrigine)
• Driving restrictions per state law [1][6]

*Basis: TEA phenotype (brief, recurrent, on waking) from Zeman, J Neurol Neurosurg Psychiatry 1998 [6] and the 50-case Butler series, Ann Neurol 2007 [13]; EEG to differentiate rare amnestic epileptic attacks, especially when recurrent, per the DGN S1 TGA guideline [12]. Driving restrictions are set by state statute, not by these sources.*`,next:"tga-workup",citation:[1,6,12,13]},{id:"tga-trauma",type:"info",module:3,title:"Post-Traumatic Amnesia",body:`**Post-Traumatic Amnesia vs TGA:**

**Key difference:** Recent head injury

**Post-traumatic amnesia (PTA):**
• Occurs after head trauma
• Duration correlates with injury severity
• May have retrograde + anterograde components
• Often associated with other TBI findings

**Assessment:**
• CT head per Canadian CT Head Rule or PECARN
• GCS monitoring
• Repeated neuro exams
• Consider MRI if persistent deficits

**Management:**
• Treat underlying TBI
• Cognitive rest
• Return precautions
• Neurology/neurosurgery as needed

**Do NOT diagnose TGA if recent head trauma.** [1]

*Basis: recent head injury is an explicit exclusion in the Hodges & Warlow diagnostic criteria [3]. The CT decision rules named here are the Canadian CT Head Rule (Stiell, Lancet 2001) [17] and PECARN (Kuppermann, Lancet 2009) [18].*`,next:"tga-disposition",citation:[1,3,17,18]},{id:"tga-other-mimics",type:"info",module:3,title:"Other TGA Mimics",body:`**Differential Diagnosis:**

**Vascular:**
• Posterior circulation TIA/stroke
• Thalamic infarct
• Subarachnoid hemorrhage

**Epileptic:**
• Transient epileptic amnesia
• Post-ictal confusion
• Complex partial status

**Toxic/Metabolic:**
• Hypoglycemia
• Wernicke encephalopathy
• Drug intoxication (benzodiazepines, anticholinergics)
• Carbon monoxide

**Psychiatric:**
• Dissociative amnesia (psychogenic)
• Malingering

**Infectious:**
• Herpes encephalitis (usually more confused, febrile)

**Structural:**
• Tumor (gradual, not transient)
• Hydrocephalus

**Key:** TGA is a diagnosis of exclusion. Consider workup if atypical. [1][2]

*Basis: differential per [1][2]; the DGN S1 TGA guideline directs that when the presentation is atypical or a differential diagnosis is suspected, further diagnostics should be performed immediately [12]. Hodges & Warlow showed that patients presenting with transient amnesia who do NOT meet the criteria have a significantly worse prognosis with a high incidence of major vascular events [3].*`,next:"tga-workup",citation:[1,2,3,12]},{id:"tga-workup",type:"question",module:4,title:"TGA — Workup Strategy",body:`**ED Workup for TGA:**

**Minimal workup (classic presentation):**
• Fingerstick glucose
• Basic labs if indicated (CBC, BMP)
• ECG (atrial fibrillation screening)

**Extended workup (atypical features):**
• CT head (rule out hemorrhage, mass)
• MRI with DWI (posterior circulation stroke, hippocampal lesions)
• EEG (if seizure suspected)
• CTA (vascular risk factors)

**MRI findings in TGA:**
• Small punctate DWI lesions in hippocampus
• Best seen 24-72h after onset
• Present in ~80% of cases
• NOT diagnostic requirement

**What is the clinical picture?** [1][4]

*Basis: hippocampal DWI yield and the 24-72h detection window from Sedlaczek, Neurology 2004 [11] and the DGN S1 TGA guideline [12]; CA1 lesion localisation from Bartsch, Science 2010 [4]. "NOT diagnostic requirement" rests on Hodges & Warlow, who classify criteria-fulfilling attacks of more than one hour as not requiring detailed investigation [3], and on the DGN statement that the diagnosis of TGA should be made clinically [12].*`,options:[{label:"Classic TGA, resolving",description:"Minimal workup sufficient",next:"tga-prognosis"},{label:"Atypical features",description:"CT, consider MRI/EEG",next:"tga-imaging"},{label:"Concerned for stroke",description:"Full stroke workup",next:"tga-stroke-workup",urgency:"urgent"},{label:"Concerned for seizure",description:"EEG, neurology consult",next:"tga-tep"}],citation:[1,3,4,11,12]},{id:"tga-imaging",type:"info",module:4,title:"TGA — Imaging",body:`**Imaging in TGA:**

**CT Head:**
• Usually normal in TGA
• Rules out hemorrhage, mass
• Reasonable first-line for atypical cases

**MRI Brain (DWI):**
• Gold standard if obtained
• Small hippocampal DWI lesions in 70-80%
• Best seen 24-72 hours after symptom onset
• CA1 region of hippocampus most affected
• Lesions resolve without infarction

**Timing of MRI:**
• If needed, can do in ED or within 24-72h outpatient
• Very early MRI may be negative
• NOT required if classic presentation

**CTA/MRA:**
• Only if stroke concern
• TGA is not a vascular event

**When to image:**
• Focal deficits
• Duration >24h
• Recurrent episodes
• Young patient
• High vascular risk [4][5]

*Basis: CA1 hippocampal lesion localisation from Bartsch, Science 2010 [4]; delayed lesion detection at 24-72h — and the fact that very early MRI is frequently negative — from Sedlaczek, Neurology 2004 [11] and the DGN S1 TGA guideline [12]. "NOT required if classic presentation" rests specifically on Hodges & Warlow, whose classification states that criteria-fulfilling attacks of more than one hour duration do not require detailed investigation [3], and on the DGN statement that the diagnosis of TGA should be made clinically [12]. Extrahippocampal DWI change should redirect to vascular evaluation [12][5].*`,next:"tga-prognosis",citation:[3,4,5,11,12]},{id:"tga-prognosis",type:"info",module:5,title:"TGA — Prognosis",body:`**Excellent Prognosis:**

**Natural history:**
• Complete resolution within 24 hours (usually 4-8h)
• Dense amnesia for the event itself persists
• Retrograde amnesia for hours-days before event
• Full cognitive recovery otherwise

**Recurrence:**
• Annual recurrence rate: 2-3%
• Lifetime recurrence: 6-10%
• If frequent recurrence: reconsider diagnosis (TEP?)

**Long-term outcomes:**
• NO increased stroke risk
• NO increased dementia risk
• NO increased mortality
• Quality of life unaffected

**Reassurance is key:**
• Patients often frightened by experience
• Family may think it was stroke
• Explain benign nature
• Amnesia for the event is normal [1][2][7]

*Basis: the absence of increased long-term risk of cerebrovascular events, seizures, cognitive impairment or death comes from the Olmsted County population-based study — 221 TGA patients vs 221 age- and sex-matched controls, mean 12-year follow-up, no significant difference in any endpoint (Arena, Mayo Clin Proc 2017) [10] — and is concordant with the DGN S1 guideline conclusion that there is no evidence for chronic sequelae with respect to cerebral ischemia, chronic memory impairment, or dementia [12]. Recurrence source data, for independent review: pooled meta-analysis of 4,514 TGA cases reports 12.73% recurrence overall (Hernández, Neurol Clin Pract 2022) [19]; the Olmsted County cohort reports 5.4% at median 4.2 years [10]; Quinette 142-case series [9].*`,next:"tga-disposition",citation:[1,2,7,9,10,12,19]},{id:"tga-disposition",type:"question",module:6,title:"Disposition",body:`**Disposition considerations:**

**Admit if:**
• Persistent deficits >24 hours
• Focal neurologic signs
• Stroke on imaging
• Recurrent episodes needing EEG
• Diagnostic uncertainty

**Discharge if:**
• Classic TGA criteria met
• Symptoms resolving or resolved
• No focal deficits
• Safe home environment
• Reliable follow-up

**What is the clinical status?**

*Basis: the admit triggers listed (duration >24 hours, focal signs, recurrent episodes, diagnostic uncertainty) are the Hodges & Warlow exclusion criteria [3], reinforced by the DGN S1 guideline direction to perform further diagnostics immediately for atypical presentations or suspected differential diagnoses [12]. The discharge arm rests on the benign long-term course documented in the Olmsted County matched-cohort study [10].*`,options:[{label:"Classic TGA, resolved",description:"Safe for discharge",next:"tga-discharge"},{label:"Still symptomatic",description:"Observe, may need admission",next:"tga-observe"},{label:"Stroke identified",description:"Admit stroke service",next:"tga-admit-stroke"},{label:"Diagnostic uncertainty",description:"Admit for workup",next:"tga-admit-workup"}],citation:[1,3,10,12]},{id:"tga-observe",type:"info",module:6,title:"TGA — Observation",body:`**Observation Protocol:**

**If symptoms ongoing:**
• Serial neuro exams q1-2h
• Monitor for resolution
• Most resolve within 4-8 hours
• Max duration by definition: 24 hours

**Reassess at 4-6 hours:**
• Improving → continue observation, plan discharge
• Worsening or focal signs → CT/MRI, neuro consult

**Reassess at 24 hours:**
• Resolved → discharge with follow-up
• NOT resolved → no longer TGA, admit for workup

**During observation:**
• Keep patient calm (repetitive questioning is distressing)
• Family at bedside for support
• Simple, repeated orientation
• Written information (patient won't remember your explanations)

**Document:** Time of onset, duration, resolution time. [1]

*Basis: attack duration of one hour to a maximum of 24 hours with an average of 6-8 hours is stated in the DGN S1 TGA guideline [12] and the 142-case Quinette series [9]; resolution within 24 hours is Hodges & Warlow criterion 7, so failure to resolve by 24 hours removes the diagnosis [3].*`,next:"tga-disposition",citation:[1,3,9,12]},{id:"tga-discharge",type:"result",module:6,title:"Discharge — TGA Resolved",body:`**Discharge — Classic TGA:**

**Criteria:**
• Symptoms fully resolved
• No focal deficits
• Normal mental status
• Able to form new memories
• Safe home environment with observer

**Instructions:**
• TGA is benign, NOT a stroke
• Patient will NOT remember the episode
• This is normal and expected
• Low recurrence risk (2-3%/year)
• No specific treatment needed

**Activity:**
• No driving for 24-48 hours (patient discretion)
• No legal/financial decisions for 24 hours
• Avoid triggers if identified

**Follow-up:**
• PCP within 1-2 weeks
• Neurology if recurrent or atypical
• MRI outpatient if desired (not required)

**Return for:**
• New episode
• Focal weakness or numbness
• Speech difficulty
• Severe headache

*Basis for this discharge decision, for independent review: "TGA is benign, NOT a stroke" and the absence of increased long-term stroke, seizure, cognitive-impairment or mortality risk rest on the Olmsted County population-based matched-cohort study, 221 TGA cases vs 221 controls, mean 12-year follow-up (Arena, Mayo Clin Proc 2017) [10], and on the DGN S1 guideline conclusion that there is no evidence for chronic sequelae [12]. "MRI outpatient if desired (not required)" rests on Hodges & Warlow — criteria-fulfilling attacks of more than one hour do not require detailed investigation [3] — and on the DGN statement that TGA is a clinical diagnosis [12]. Recurrence source data: 12.73% pooled across 4,514 cases [19]; 5.4% at median 4.2 years in the population-based cohort [10]. The "no driving for 24-48 hours" and "no legal/financial decisions for 24 hours" intervals are expert-consensus practice; no trial or guideline instrument in this reference list establishes those specific time windows.*`,recommendation:"Discharge home. Classic TGA, benign prognosis. No driving 24-48h. PCP follow-up 1-2 weeks. Return for new symptoms.",citation:[1,3,7,10,12,19]},{id:"tga-admit-stroke",type:"result",module:6,title:"Admit — Stroke Identified",body:`**Admission for Stroke:**

**If stroke identified on workup:**
• This is NOT TGA
• Follow standard stroke protocols
• Admit to stroke service/neuro ICU

**Standard stroke workup:**
• MRI DWI if not done
• CTA head/neck
• Echo (TTE or TEE)
• Telemetry
• Lipids, A1c
• Hypercoagulability workup if young

**Treatment:**
• Antiplatelet therapy
• Statin
• Risk factor modification
• Consider thrombolysis if within window and deficit present

**Posterior circulation stroke note:**
• Can present with isolated amnesia
• Usually has other brainstem/cerebellar signs
• Higher stroke risk than TGA

*Basis: antiplatelet therapy, statin and risk-factor modification are per the AHA/ASA 2021 Guideline for the Prevention of Stroke in Patients With Stroke and TIA [15]; thrombolysis eligibility, time windows and acute inpatient stroke management are per the AHA/ASA 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke [16]; the TIA definition and required evaluation are per the AHA/ASA scientific statement [14]; the TGA-versus-cerebrovascular-disease comparison is from Enzinger, Stroke 2008 [5].*`,recommendation:"Admit stroke service. This is NOT TGA. Follow stroke protocol.",citation:[5,14,15,16]},{id:"tga-admit-workup",type:"result",module:6,title:"Admit — Diagnostic Uncertainty",body:`**Admission for Workup:**

**Indications:**
• Symptoms >24 hours
• Recurrent episodes
• Atypical features
• Cannot rule out stroke/seizure
• Young patient (<50)

**Workup:**
• MRI brain with DWI
• EEG (routine or prolonged)
• Continuous telemetry
• Neurology consult

**If TEA suspected:**
• EEG (may need sleep-deprived)
• Trial of antiepileptic

**If vascular concern:**
• Complete stroke workup
• Echo, CTA

**Observation:**
• Serial neuro exams
• Document resolution time
• Memory testing

**Most will still be TGA** — but workup needed for atypical cases.

*Basis: the DGN S1 TGA guideline states that TGA in patients under 50 years of age is a rarity and that it is mandatory to rapidly search for other causes in younger patients, and that EEG may help differentiate TGA from rare amnestic epileptic attacks, especially when attacks are recurrent [12]. EEG and antiepileptic trial for suspected transient epileptic amnesia are per Butler, Ann Neurol 2007 [13] and Zeman, J Neurol Neurosurg Psychiatry 1998 [6]. Symptoms beyond 24 hours exclude TGA by Hodges & Warlow criterion 7 [3]; Hodges & Warlow further showed that transient-amnesia patients who fail the criteria carry a significantly worse prognosis with a high incidence of major vascular events [3].*`,recommendation:"Admit for observation and workup. MRI, EEG, neuro consult. Monitor for resolution.",citation:[1,3,6,12,13]}],b=[{text:"Fingerstick glucose",nodeId:"tga-workup"},{text:"TGA is a diagnosis of exclusion. Consider workup if atypical.",nodeId:"tga-other-mimics"},{text:"Do NOT diagnose TGA if recent head trauma.",nodeId:"tga-trauma"},{text:"Non-contrast CT head (rule out hemorrhage)",nodeId:"tga-stroke-workup"},{text:"MRI with DWI (preferred, can show acute infarct)",nodeId:"tga-stroke-workup"},{text:"NOT ischemic stroke (despite DWI lesions)",nodeId:"tga-confirmed"},{text:"Very early MRI may be negative",nodeId:"tga-imaging"},{text:"NOT resolved → no longer TGA, admit for workup",nodeId:"tga-observe"},{text:"Written information (patient won't remember your explanations)",nodeId:"tga-observe"},{text:"Consider thrombolysis if within window and deficit present",nodeId:"tga-admit-stroke"},{text:"Driving restrictions per state law",nodeId:"tga-tep"},{text:"Safe home environment with observer",nodeId:"tga-discharge"},{text:"No driving for 24-48 hours (patient discretion)",nodeId:"tga-discharge"}],c=["Assessment","Diagnostic Criteria","Mimics","Workup","Prognosis","Disposition"],d=[{num:1,text:"Arena JE, Rabinstein AA. Transient global amnesia. Mayo Clin Proc. 2015;90(2):264-272. PMID 25659242."},{num:2,text:"Bartsch T, Deuschl G. Transient global amnesia: functional anatomy and clinical implications. Lancet Neurol. 2010;9(2):205-214. PMID 20129169."},{num:3,text:"Hodges JR, Warlow CP. Syndromes of transient amnesia: towards a classification. A study of 153 cases. J Neurol Neurosurg Psychiatry. 1990;53(10):834-843. PMID 2266362. doi:10.1136/jnnp.53.10.834. [Source of the diagnostic criteria and of the statement that criteria-fulfilling attacks of more than one hour do not require detailed investigation.]"},{num:4,text:"Bartsch T, et al. Focal lesions of human hippocampal CA1 neurons in transient global amnesia impair place memory. Science. 2010;328(5984):1412-1415. PMID 20538952."},{num:5,text:"Enzinger C, et al. Transient global amnesia: diffusion-weighted imaging lesions and cerebrovascular disease. Stroke. 2008;39(8):2219-2225. PMID 18583561."},{num:6,text:"Zeman AZ, et al. Transient epileptic amnesia: a description of the clinical and neuropsychological features in 10 cases and a review of the literature. J Neurol Neurosurg Psychiatry. 1998;64(4):435-443. PMID 9576532."},{num:7,text:"Pantoni L, et al. Transient global amnesia: a review emphasizing pathogenic aspects. Acta Neurol Scand. 2000;102(5):275-283. PMID 11083503."},{num:8,text:"Hodges JR, Warlow CP. The aetiology of transient global amnesia. A case-control study of 114 cases with prospective follow-up. Brain. 1990;113(Pt 3):639-657. PMID 2194627."},{num:9,text:"Quinette P, Guillery-Girard B, Dayan J, et al. What does transient global amnesia really mean? Review of the literature and thorough study of 142 cases. Brain. 2006;129(Pt 7):1640-1658. PMID 16670178."},{num:10,text:"Arena JE, Brown RD, Mandrekar J, Rabinstein AA. Long-term outcome in patients with transient global amnesia: a population-based study. Mayo Clin Proc. 2017;92(3):399-405. PMID 28185658. doi:10.1016/j.mayocp.2016.11.015. [221 TGA patients vs 221 matched controls, mean 12-year follow-up: no significant difference in cerebrovascular events, seizures, cognitive impairment or death; recurrence 5.4% at median 4.21 years.]"},{num:11,text:"Sedlaczek O, Hirsch JG, Grips E, et al. Detection of delayed focal MR changes in the lateral hippocampus in transient global amnesia. Neurology. 2004;62(12):2165-2170. PMID 15210876."},{num:12,text:'Sander D, Bartsch T, Connolly F, et al. Guideline "Transient Global Amnesia (TGA)" of the German Society of Neurology (Deutsche Gesellschaft fuer Neurologie): S1-guideline. Neurol Res Pract. 2023;5(1):15. PMID 37076927. doi:10.1186/s42466-023-00240-0. [Erratum: Neurol Res Pract. 2023;5(1):64. PMID 37941049.]'},{num:13,text:"Butler CR, Graham KS, Hodges JR, et al. The syndrome of transient epileptic amnesia. Ann Neurol. 2007;61(6):587-598. PMID 17444534."},{num:14,text:"Easton JD, Saver JL, Albers GW, et al. Definition and evaluation of transient ischemic attack: a scientific statement for healthcare professionals from the American Heart Association/American Stroke Association. Stroke. 2009;40(6):2276-2293. PMID 19423857."},{num:15,text:"Kleindorfer DO, Towfighi A, Chaturvedi S, et al. 2021 Guideline for the Prevention of Stroke in Patients With Stroke and Transient Ischemic Attack: a guideline from the American Heart Association/American Stroke Association. Stroke. 2021;52(7):e364-e467. PMID 34024117."},{num:16,text:"Prabhakaran S, Gonzalez NR, Zachrison KS, et al. 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke: a guideline from the American Heart Association/American Stroke Association. Stroke. 2026;57(8):e316-e436. PMID 41582814. [Correction: Stroke. 2026;57(8):e461-e467. PMID 42507797.]"},{num:17,text:"Stiell IG, Wells GA, Vandemheen K, et al. The Canadian CT Head Rule for patients with minor head injury. Lancet. 2001;357(9266):1391-1396. PMID 11356436."},{num:18,text:"Kuppermann N, Holmes JF, Dayan PS, et al. Identification of children at very low risk of clinically-important brain injuries after head trauma: a prospective cohort study. Lancet. 2009;374(9696):1160-1170. PMID 19758692."},{num:19,text:"Hernandez MA, Arena JE, Alessandro L, Allegri RF, Calandri IL. Transient global amnesia recurrence: prevalence and risk factor meta-analysis. Neurol Clin Pract. 2022;12(4):e35-e48. PMID 36382126. doi:10.1212/CPJ.0000000000001181. [36 studies, 4,514 TGA cases, 544 recurrence events = 12.73%.]"}];export{a as TRANSIENT_GLOBAL_AMNESIA_NODES,c as TRANSIENT_GLOBAL_AMNESIA_MODULE_LABELS,b as TRANSIENT_GLOBAL_AMNESIA_CRITICAL_ACTIONS,d as TRANSIENT_GLOBAL_AMNESIA_CITATIONS};
