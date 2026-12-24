import"./shared-ejajptqh.js";var b=[{text:"Give 100% O2 immediately (pulse ox is falsely normal)",nodeId:"co-start"},{text:"Obtain venous or arterial COHb level (not from pulse ox)",nodeId:"co-workup"},{text:"Check for household cluster: multiple patients with headache/nausea",nodeId:"co-start"},{text:"Consider cyanide co-exposure in fire/smoke inhalation victims",nodeId:"co-fire"},{text:"Arrange hyperbaric oxygen (HBO) for severe cases: AMS, loss of consciousness, pregnancy, COHb >25%",nodeId:"co-hbo-criteria"},{text:"Give normobaric 100% O2 for minimum 6 hours if HBO not available",nodeId:"co-nbo-protocol"},{text:"Assess for delayed neurologic sequelae at 2-6 weeks follow-up",nodeId:"co-dns"},{text:"Notify fire department/housing authority for source investigation",nodeId:"co-disposition"}],a=[{id:"co-start",type:"question",module:1,title:"Carbon Monoxide Toxicity — Recognition",body:`**CO Toxicity Overview**

Carbon monoxide (CO) is a colorless, odorless gas that binds hemoglobin with **240× greater affinity than oxygen**. CO poisoning causes ~50,000 ED visits and ~400 deaths annually in the US. [1][2]

**Common sources:**
• Fires and smoke inhalation
• Furnaces, water heaters, space heaters (especially in winter)
• Portable generators (garage, enclosed space)
• Car exhaust in enclosed spaces
• Charcoal grills/hibachis used indoors
• Hookah smoking

**Seasonal pattern:** More common in winter months due to heating systems and generator use during power outages. [2]

⚠️ **"Occult CO" cluster:** Multiple patients from the same household presenting with headache, nausea, or "flu-like" symptoms — **think CO poisoning!** [1]

What is the clinical presentation?`,citation:[1,2],calculatorLinks:[{id:"co-level",label:"COHb Level Interpretation"},{id:"co-hbo",label:"HBO Criteria Checker"},{id:"co-half-life",label:"COHb Half-Life Calculator"},{id:"co-pregnancy",label:"Pregnancy-Specific Guidance"},{id:"co-cyanide",label:"Cyanide Co-Exposure Checklist"}],options:[{label:"Mild Symptoms",description:"Headache, nausea, dizziness, fatigue — alert and oriented",next:"co-mild"},{label:"Moderate Symptoms",description:"Confusion, syncope, chest pain, dyspnea, tachycardia",next:"co-moderate",urgency:"urgent"},{label:"Severe / Critical",description:"Seizures, coma, arrhythmias, cardiac ischemia",next:"co-severe",urgency:"critical"},{label:"Asymptomatic / Incidental Finding",description:"Elevated COHb on routine labs, no symptoms",next:"co-asymptomatic"},{label:"Pregnant Patient",description:"Any CO exposure in pregnancy — special considerations",next:"co-pregnancy",urgency:"urgent"},{label:"Fire / Smoke Inhalation",description:"Consider cyanide co-intoxication",next:"co-fire",urgency:"urgent"}],summary:"Pulse ox is FALSELY NORMAL — must use co-oximetry; think CO for household cluster with flu symptoms",safetyLevel:"warning"},{id:"co-recognition",type:"info",module:1,title:"Clinical Recognition — Key Pitfalls",body:`**Classic triad:** Headache, nausea, dizziness — but these are **nonspecific!** CO poisoning is frequently missed because symptoms mimic viral illness, migraine, or food poisoning. [1]

**Cherry red skin:** This finding is **RARE** and usually seen **postmortem**. Do NOT rely on this for diagnosis. [2]

⚠️ **Pulse oximetry is FALSELY NORMAL** — standard pulse ox cannot distinguish carboxyhemoglobin (COHb) from oxyhemoglobin (O2Hb). A patient with severe CO poisoning will have SpO2 reading 98-100%! [1][3]

**High-risk scenarios that should trigger CO testing:**
• Headache that improves when patient leaves home/workplace
• Multiple family members or coworkers with similar symptoms
• Symptoms in winter with gas heating
• Symptoms after generator use, fire exposure, or car in garage
• Suicide attempt in enclosed space with running vehicle [2]`,images:[{src:"images/co-toxicity/co-symptoms.jpg",alt:"Diagram listing carbon monoxide poisoning symptom severity by carboxyhemoglobin level from mild to fatal",caption:"CO poisoning symptom spectrum by COHb level — headache/nausea at low levels progressing to seizure/coma. SpO2 is FALSELY NORMAL. (Public domain/CC0)"}],citation:[1,2,3],next:"co-workup",summary:"Cherry red skin is RARE and usually postmortem — nonspecific symptoms mimic viral illness",safetyLevel:"warning"},{id:"co-mild",type:"info",module:2,title:"Mild CO Toxicity (COHb 10-20%)",body:`**Typical symptoms:**
• Headache (most common complaint, often described as "throbbing")
• Nausea and vomiting
• Dizziness, lightheadedness
• Fatigue, malaise
• Difficulty concentrating

**Physical exam:** Usually unremarkable. Patient is alert and oriented. Vital signs may be normal or show mild tachycardia.

⚠️ **Important:** COHb level does NOT correlate well with symptoms or prognosis. A patient with COHb of 15% may be more symptomatic than one with 25%. More important prognostic factors: [2][3]
• **Duration of exposure**
• **Loss of consciousness** (even briefly)
• **Neurologic symptoms** (confusion, ataxia)
• **Age >36 years**

Mild symptoms with no LOC and no neurologic findings carry lower risk, not zero risk: in a randomized trial of mild to moderate poisoning without LOC, 7 of 30 patients (23%) treated with normobaric oxygen developed delayed neurologic sequelae. Warn every patient about delayed symptoms and arrange follow-up.`,citation:[2,3],next:"co-workup",summary:"COHb 10-20%: headache/nausea — level does NOT correlate with prognosis, LOC is more predictive"},{id:"co-moderate",type:"info",module:2,title:"Moderate CO Toxicity (COHb 20-40%)",body:`**Symptoms:**
• Confusion, disorientation, impaired judgment
• Syncope or near-syncope
• Chest pain (myocardium is highly sensitive to hypoxia)
• Dyspnea, tachypnea
• Tachycardia, palpitations
• Visual disturbances
• Ataxia, weakness

**Physical exam:**
• Altered mental status (GCS may be decreased)
• Tachycardia
• Tachypnea
• May have ECG changes (ischemia, arrhythmias)

⚠️ **Any loss of consciousness — even transient — is an indication for HBO evaluation.** [3][4]

**Cardiac effects:** CO causes direct myocardial toxicity AND reduces oxygen delivery. Troponin elevation is common and correlates with worse outcomes. [2]`,citation:[2,3,4],next:"co-workup",summary:"Any LOC (even transient) = HBO evaluation — troponin elevation correlates with worse outcomes",safetyLevel:"warning"},{id:"co-severe",type:"info",module:2,title:"Severe CO Toxicity (COHb >40%)",body:`**⚠️ CRITICAL — Immediate intervention required**

**Symptoms:**
• Seizures
• Coma (GCS ≤8)
• Cardiac arrhythmias (VT, VF, heart block)
• Myocardial infarction
• Cardiovascular collapse
• Respiratory failure
• Death

**Immediate actions:**
1. **100% O2 via NRB or BVM** — do not wait for COHb confirmation
2. **Intubate** if GCS ≤8 or airway compromise
3. **Cardiac monitoring** — treat arrhythmias per ACLS
4. **12-lead ECG** — look for ischemia
5. **Contact hyperbaric center immediately**

⚠️ **COHb level may be misleadingly low** if significant time has elapsed since exposure or if patient received O2 en route. Treat based on clinical presentation, NOT just COHb level. [1][3]

**HBO is strongly indicated** for severe toxicity. Begin transfer arrangements early.`,citation:[1,3],next:"co-workup",summary:"Seizures/coma/arrhythmias: immediate 100% O2, intubate if GCS ≤8, contact hyperbaric center NOW",safetyLevel:"critical"},{id:"co-asymptomatic",type:"info",module:2,title:"Asymptomatic / Incidental Elevated COHb",body:`**Incidentally elevated COHb without symptoms:**

**Normal COHb levels:**
• Non-smoker: <3%
• Smoker: up to 10% (can be higher in heavy smokers)
• Urban environment: may have slightly elevated baseline [1]

**If COHb is elevated but patient is asymptomatic:**
1. Confirm no subtle neurologic symptoms (formal cognitive testing)
2. Identify and remove from CO source
3. Apply 100% O2 via NRB
4. Repeat COHb in 2-4 hours to confirm declining
5. ECG and troponin to assess cardiac effects

**Low-risk if:**
• No symptoms
• No LOC history
• COHb <10% in non-smoker
• Normal ECG and troponin
• Clear source identified and eliminated

**Still need observation** until COHb normalizes (<3%) and asymptomatic.`,citation:[1],next:"co-workup",summary:"Incidental elevated COHb: confirm no subtle neuro symptoms, identify source, 100% O2 until <3%"},{id:"co-workup",type:"info",module:3,title:"Diagnostic Workup",body:`**Essential labs:**

**COHb level (co-oximetry):**
• **Venous or arterial — both are accurate** (venous is easier)
• Standard ABG and pulse ox CANNOT detect CO — must use co-oximetry [1][3]
• Normal non-smoker: <3%
• Smoker: up to 10%
• Symptomatic: usually >10%

**Cardiac:**
• **ECG:** Ischemia (ST changes, TWI), arrhythmias — myocardium is highly sensitive to hypoxia
• **Troponin:** Elevated troponin = worse prognosis, consider HBO even with lower COHb [2][3]

**Metabolic:**
• **BMP:** Check for metabolic acidosis, lactate elevation
• **Lactate:** Elevated lactate indicates tissue hypoxia, correlates with severity
• **VBG/ABG:** pH, lactate; PaO2 will be NORMAL (O2 dissolved in plasma unaffected)

**Additional:**
• **Pregnancy test** in women of childbearing age — fetal Hb has higher CO affinity
• **Salicylate level** if coingestant concern

⚠️ **Fire/smoke victims:** Consider cyanide co-exposure.`,citation:[1,2,3],calculatorLinks:[{id:"co-level",label:"COHb Level Interpretation"}],next:"co-treatment-start",summary:"Venous COHb (co-oximetry), ECG, troponin, BMP, lactate — pregnancy test in women of childbearing age"},{id:"co-treatment-start",type:"question",module:4,title:"Initial Treatment — 100% Oxygen",body:`**Immediate treatment for ALL suspected CO poisoning:**

**100% O2 via non-rebreather mask (NRB) or BVM** — start immediately, do not wait for lab confirmation. [1][3]

**COHb half-life:** [1][2]
• Room air (21% O2): **4-6 hours**
• 100% O2 via NRB: **60-90 minutes**
• HBO at 2.5-3 ATA: **20-30 minutes**

**Continue 100% O2 until:**
• COHb <5% AND
• Completely asymptomatic

**Intubation indications:**
• GCS ≤8
• Respiratory distress/failure
• Airway compromise
• Need for airway protection (vomiting, secretions)

Does this patient meet HBO criteria?`,citation:[1,2,3],calculatorLinks:[{id:"co-half-life",label:"COHb Half-Life Calculator"}],options:[{label:"Assess for HBO Indications",description:"Evaluate criteria for hyperbaric oxygen therapy",next:"co-hbo-criteria"},{label:"Mild Case — NBO Adequate",description:"No LOC, no neuro symptoms, no cardiac involvement, COHb <25%",next:"co-nbo-protocol"},{label:"Needs Intubation",description:"GCS ≤8, respiratory failure, or airway compromise",next:"co-intubation",urgency:"critical"}],summary:"Start 100% O2 immediately — half-life drops from 4-6h (room air) to 60-90min (NRB) to 20-30min (HBO)"},{id:"co-nbo-protocol",type:"info",module:4,title:"Normobaric Oxygen (NBO) Protocol",body:`**NBO therapy for mild CO poisoning without HBO indications:**

**100% O2 via non-rebreather mask (NRB)** at 15 L/min to maintain reservoir bag inflation.

**Duration:** Continue until:
• COHb <5% (or <3% ideally) AND
• Completely asymptomatic

**Monitoring:**
• Repeat COHb every 2-4 hours until normalized
• Serial neuro checks
• Cardiac monitoring (telemetry)
• Repeat ECG if any cardiac symptoms

**Expected timeline:**
• COHb should decrease by ~50% every 60-90 minutes on 100% O2
• Most patients clear CO within 4-6 hours on NBO

**If symptoms persist or worsen despite 4-6 hours of NBO → reassess for HBO.** [1][3]

⚠️ Do not discharge until COHb <5%, asymptomatic, and source addressed.`,citation:[1,3],treatment:{firstLine:{drug:"Oxygen",dose:"100%",route:"Inhalation via NRB",frequency:"Continuous",duration:"Until COHb <5% AND asymptomatic",notes:"Flow rate 15 L/min to maintain reservoir bag inflation. Expected COHb half-life 60-90 minutes."},monitoring:"COHb q2-4h, continuous cardiac monitoring, serial neuro checks, ECG if cardiac symptoms."},next:"co-disposition",summary:"NRB 15 L/min until COHb <5% AND asymptomatic — reassess for HBO if symptoms persist at 4-6h"},{id:"co-intubation",type:"info",module:4,title:"Intubation — Airway Management",body:`**Intubation indications:**
• GCS ≤8
• Respiratory failure (hypoxemia, hypercarbia, fatigue)
• Airway compromise (secretions, vomiting, burns)
• Unable to tolerate NRB mask
• Need for transfer to HBO facility

**Post-intubation:**
• **FiO2 100%** — continue high-flow oxygen
• Ventilator settings: target normal PaCO2 (avoid hyperventilation)
• PEEP as needed for oxygenation

**If fire/smoke inhalation:**
• Assess for thermal airway injury (singed nasal hairs, facial burns, carbonaceous sputum)
• Early intubation for airway edema concern
• Consider bronchoscopy if significant inhalation injury

**HBO while intubated:**
• Intubation is NOT a contraindication to HBO
• Most HBO chambers can accommodate intubated patients
• Contact receiving hyperbaric facility early [3][4]`,citation:[3,4],next:"co-hbo-criteria",summary:"Intubate for GCS ≤8 or respiratory failure — continue FiO2 100%, HBO is NOT contraindicated while intubated"},{id:"co-hbo-criteria",type:"question",module:5,title:"HBO Criteria — Does Patient Qualify?",body:`**HBO Criteria Overview**

**HBO accelerates CO elimination** (half-life ~20-30 min at 2.5-3 ATA) and may reduce delayed neurologic sequelae (DNS). [3][4]

**Indications for HBO (ANY ONE of the following):**

✓ **Loss of consciousness** at any time (even transient)
✓ **COHb >25%** (some sources say >25-40%)
✓ **Pregnancy** with CO poisoning, regardless of COHb level or symptoms
✓ **Neurologic symptoms:** confusion, ataxia, seizure, focal deficits
✓ **Cardiac ischemia or arrhythmia:** chest pain, troponin elevation, ECG changes
✓ **Persistent symptoms** despite 4-6 hours of NBO
✓ **Severe metabolic acidosis** (pH <7.1)

**Weiss Criteria (commonly used):** [4]
• LOC
• COHb >25%
• Metabolic acidosis (base deficit >2)
• Age >36 years`,citation:[3,4],calculatorLinks:[{id:"co-hbo",label:"HBO Criteria Checker"}],options:[{label:"HBO Indicated — Arrange Transfer",description:"Patient meets one or more HBO criteria",next:"co-hbo-protocol",urgency:"urgent"},{label:"HBO Not Indicated — Continue NBO",description:"No LOC, no neuro symptoms, no cardiac involvement, COHb <25%",next:"co-nbo-protocol"},{label:"Pregnant Patient",description:"Lower threshold for HBO in pregnancy",next:"co-pregnancy",urgency:"urgent"},{label:"Uncertain — Contact Hyperbaric Center",description:"Discuss with hyperbaric medicine specialist",next:"co-hbo-contact"}],summary:"HBO if: LOC, COHb >25%, neuro symptoms, cardiac ischemia, pregnancy COHb >15%, persistent symptoms"},{id:"co-hbo-protocol",type:"info",module:5,title:"HBO Protocol & Transfer",body:`**HBO mechanism:** [3][4]
• Accelerates CO elimination (half-life ~20-30 min)
• Increases dissolved O2 in plasma
• Reduces cerebral edema
• May prevent/reduce delayed neurologic sequelae (DNS)

**Standard HBO protocol:**
• Pressure: **2.5-3 ATA**
• Duration: **90-120 minutes** per session
• Sessions: **1-3 treatments** (controversial; some give single treatment, others repeat x3)

**Timing matters:**
• **Most effective within 6 hours** of exposure
• **May still help up to 24 hours** after exposure
• Beyond 24 hours: benefit uncertain but may still consider for severe cases [4]

**Relative contraindications:**
• Untreated pneumothorax (absolute)
• Active bleomycin or doxorubicin chemotherapy
• Severe COPD with CO2 retention
• Claustrophobia (can sedate)

**Continue 100% O2** during transport to HBO facility.`,citation:[3,4],next:"co-hbo-contact",summary:"HBO at 2.5-3 ATA for 90-120 min — most effective within 6h, may help up to 24h",skippable:!0},{id:"co-hbo-contact",type:"info",module:5,title:"Contacting Hyperbaric Center",body:`**Contact hyperbaric center EARLY** — transfer arrangements take time.

**Information to provide:**
• Patient age, weight
• Time and source of CO exposure
• Peak COHb level and current level
• Any loss of consciousness
• Neurologic symptoms
• Cardiac involvement (troponin, ECG)
• Pregnancy status
• Metabolic acidosis (pH, lactate)
• Airway status (intubated?)
• Time since exposure began

**Hyperbaric center locator:**
• **Divers Alert Network (DAN):** 1-919-684-9111 (24/7)
• **Undersea & Hyperbaric Medical Society:** www.uhms.org
• Contact your regional poison control: **1-800-222-1222**

⚠️ **Do not delay transfer** — continue 100% O2 during transport. HBO benefit decreases with time since exposure.`,citation:[4],next:"co-dns",summary:"DAN hotline 1-919-684-9111 (24/7) — provide COHb, LOC history, neuro and cardiac status"},{id:"co-pregnancy",type:"info",module:6,title:"CO Toxicity in Pregnancy",body:`**⚠️ PREGNANCY = HIGH RISK**

**Fetal vulnerability:** [2][3]
• Fetal hemoglobin (HbF) binds CO **more tightly** than adult Hb
• Fetal COHb levels are **10-15% higher** than maternal levels
• Fetal COHb elimination takes **~5× longer** than maternal
• CO crosses placenta freely

**Risks:**
• Fetal hypoxia even with mild maternal symptoms
• Fetal demise
• Developmental abnormalities (with early exposure)
• Neurologic injury

**Lower HBO threshold in pregnancy:**
• **Any CO poisoning in pregnancy: discuss HBO with a hyperbaric center regardless of COHb level or symptoms** (do not wait for COHb >15%)
• **Any loss of consciousness**
• **Any fetal distress** (abnormal FHR, decelerations)
• **Any neurologic symptoms**

**HBO is safe in pregnancy** and may be fetal-protective. The risk of NOT treating outweighs HBO risks.

**OB consultation** for fetal monitoring. Continue 100% O2 until both mother AND fetus are cleared.`,citation:[2,3],calculatorLinks:[{id:"co-pregnancy",label:"Pregnancy-Specific Guidance"}],next:"co-hbo-criteria"},{id:"co-fire",type:"info",module:6,title:"Fire / Smoke Inhalation — Cyanide Co-Exposure",body:`**⚠️ Fire victims: Consider cyanide (CN) co-intoxication**

Cyanide is produced by combustion of synthetic materials (plastics, wool, silk, nylon). CN and CO are synergistically toxic. [1][2]

**Suspect cyanide if:**
• Enclosed space fire
• Soot in airway/carbonaceous sputum
• Altered mental status out of proportion to COHb
• Hypotension
• Severe lactic acidosis (**lactate >10 mmol/L** is highly suggestive)
• Cardiovascular collapse

**Empiric treatment with Hydroxocobalamin (Cyanokit):**
• **Dose:** 5g IV over 15 minutes
• **Indications:** Smoke inhalation + (AMS OR hypotension OR lactate >10)
• Can give **concurrently with O2 therapy** — does not interfere with CO treatment
• Safe empiric use; low side effect profile

⚠️ **Hydroxocobalamin interferes with CO-oximetry.** The error depends on the analyzer and can go either way: measured COHb may read falsely LOW (dose-dependent, worst at true COHb 30-50%) or falsely high. **Do not exclude CO poisoning on a COHb drawn after hydroxocobalamin.** Draw COHb BEFORE giving hydroxocobalamin if possible, without delaying the antidote, and tell the lab it was given.`,citation:[1,2],calculatorLinks:[{id:"co-cyanide",label:"Cyanide Co-Exposure Checklist"}],treatment:{firstLine:{drug:"Hydroxocobalamin (Cyanokit)",dose:"5g IV",route:"IV",frequency:"Over 15 minutes",duration:"Single dose; may repeat 5g if needed",notes:"Empiric for smoke inhalation + AMS/hypotension/lactate >10. Interferes with CO-oximetry for ~24h."},monitoring:"Lactate (should decrease after treatment), blood pressure, mental status. COHb unreliable for ~24h post-administration."},next:"co-hbo-criteria",summary:"Suspect cyanide if smoke + AMS/hypotension/lactate >10 — hydroxocobalamin 5g IV empirically",safetyLevel:"critical"},{id:"co-dns",type:"info",module:7,title:"Delayed Neurologic Sequelae (DNS)",body:`**DNS occurs in 10-30% of patients** with significant CO exposure. [2][3]

**Timeline:** Symptoms appear **2-40 days** after apparent recovery (most within 2-3 weeks).

**Manifestations:**
• Cognitive impairment (memory, concentration, executive function)
• Personality changes (irritability, apathy, depression)
• Movement disorders (parkinsonism, chorea)
• Gait disturbances
• Incontinence
• Dementia-like syndrome

**Risk factors for DNS:**
• Loss of consciousness during exposure
• Age >36 years
• Prolonged exposure
• Higher COHb levels
• Metabolic acidosis
• Delay in treatment

**HBO may reduce DNS risk** — this is one of the primary rationales for HBO therapy, though evidence remains somewhat controversial. Weaver 2002 trial showed HBO reduced cognitive sequelae at 6 weeks and 12 months. [4]

**Follow-up:** Neuropsychological testing recommended for patients with significant exposures. Symptoms may be permanent but some patients recover over months.`,citation:[2,3,4],next:"co-disposition",summary:"Delayed neurologic sequelae in 10-30% at 2-40 days — cognitive, personality, movement disorders",safetyLevel:"warning"},{id:"co-disposition",type:"question",module:8,title:"Disposition Decision",body:`**Assess for safe discharge vs admission:**

**Discharge criteria (ALL must be met):**
• Asymptomatic
• COHb <3% (and at least 6 hours of 100% O2 if the patient was symptomatic)
• Normal ECG
• Normal troponin
• No history of LOC
• No neurologic symptoms
• CO source identified and eliminated
• Safe environment to return to

**Admit if:**
• Persistent symptoms
• Any cardiac involvement (troponin elevation, ECG changes)
• Pregnancy
• LOC at any time (even if now resolved)
• Social concerns (intentional exposure, unsafe home)
• Unable to confirm CO source eliminated

**HBO referral:**
• If HBO indicated, patient goes to hyperbaric center
• Post-HBO: typically observe 4-6 hours, then reassess`,citation:[1,3],options:[{label:"Safe to Discharge",description:"All discharge criteria met",next:"co-discharge"},{label:"Admit for Observation",description:"Persistent symptoms, cardiac involvement, or social concerns",next:"co-admit"},{label:"Transfer for HBO",description:"HBO indicated — contact hyperbaric center",next:"co-hbo-protocol",urgency:"urgent"}],summary:"Discharge only if COHb <5%, asymptomatic, normal ECG/troponin, no LOC, source eliminated"},{id:"co-discharge",type:"result",module:8,title:"Discharge Criteria Met",body:`**Safe to discharge if ALL criteria met:**

✅ Asymptomatic (no headache, nausea, dizziness, confusion)
✅ COHb <3%
✅ At least 6 hours of 100% O2 completed if the patient was symptomatic
✅ Normal ECG
✅ Normal or negative troponin
✅ No history of LOC
✅ No neurologic symptoms
✅ CO source identified and eliminated

**Discharge instructions:**

**1. Do NOT return to the source** until inspected by fire department or utility company and declared safe.

**2. Install CO detectors** on every level of home, especially near bedrooms.

**3. Return precautions — seek care immediately for:**
• Headache, dizziness, confusion
• Chest pain
• Memory problems or personality changes (may occur 2-4 weeks later)

**4. Follow-up:** PCP within 1 week. Consider neuropsychological testing if significant exposure.

**5. Report to public health** if source is a shared dwelling (apartment building).

**Poison Control: 1-800-222-1222**`,recommendation:"Discharge with CO detector counseling and return precautions for delayed neurologic symptoms.",confidence:"recommended",citation:[1,3],summary:"Install CO detectors, do NOT return home until inspected — return for headache, confusion, memory changes"},{id:"co-admit",type:"result",module:8,title:"Admission for Observation",body:`**Admit for:**
• Persistent symptoms despite NBO
• Cardiac involvement (elevated troponin, ECG changes)
• Pregnancy (OB co-management)
• History of LOC (monitor for DNS)
• Social concerns (intentional exposure, unsafe home)
• Inability to confirm CO source eliminated

**Admission orders:**
• Continue 100% O2 until COHb <5% and asymptomatic
• Telemetry monitoring
• Serial COHb q4-6h until normalized
• Serial troponin if cardiac concern
• Neuro checks q4h
• Repeat ECG if symptoms change

**If post-HBO:**
• Observe minimum 4-6 hours
• May need repeat HBO treatment (discuss with hyperbaric medicine)
• Discharge when asymptomatic with normal labs

**Psychiatric evaluation** if intentional exposure (suicide attempt).

**Social work consultation** if unsafe home environment.`,recommendation:"Admit for continued oxygen therapy, cardiac monitoring, and serial COHb levels.",confidence:"recommended",citation:[1,3],summary:"Admit for persistent symptoms, cardiac involvement, LOC history, or social concerns (intentional)"},{id:"co-summary",type:"info",module:8,title:"CO Toxicity — Key Takeaways",body:`**Critical points to remember:**

**1. Pulse ox is FALSELY NORMAL** — must use co-oximetry.

**2. Classic symptoms are nonspecific** — headache, nausea, dizziness mimic many conditions.

**3. "Occult CO"** — think CO when multiple household members have flu-like symptoms.

**4. Start 100% O2 immediately** — do not wait for labs.

**5. COHb level does NOT correlate with prognosis** — LOC and neuro symptoms are more predictive.

**6. HBO indications:** LOC, COHb >25%, neurologic symptoms, cardiac involvement, pregnancy (regardless of COHb level), persistent symptoms after 4-6h NBO.

**7. Pregnancy = lower threshold** — fetal Hb binds CO more tightly, elimination takes 5× longer.

**8. Fire victims** — consider cyanide co-intoxication (hydroxocobalamin 5g IV if AMS/hypotension/lactate >10).

**9. DNS occurs in 10-30%** — warn patients about delayed cognitive/personality changes at 2-40 days.

**10. Prevention:** CO detectors save lives.`,citation:[1,2,3,4],next:"co-start",summary:"Critical: pulse ox falsely normal, start O2 immediately, HBO for LOC/COHb >25%/neuro/cardiac/pregnancy"}],c=a.length,d=["Recognition & Epidemiology","Clinical Severity","Diagnostic Workup","Oxygen Therapy","HBO Therapy","Special Populations","Delayed Neurologic Sequelae","Disposition"],e=[{num:1,text:"Weaver LK. Carbon monoxide poisoning. N Engl J Med. 2009;360(12):1217-1225. PMID 19297574"},{num:2,text:"Rose JJ, et al. Carbon Monoxide Poisoning: Pathogenesis, Management, and Future Directions of Therapy. Am J Respir Crit Care Med. 2017;195(5):596-606. PMID 27753502"},{num:3,text:"Wolf SJ, et al. Clinical Policy: Critical Issues in the Evaluation and Management of Adult Patients Presenting to the Emergency Department With Acute Carbon Monoxide Poisoning. Ann Emerg Med. 2017;69(1):98-107.e6. PMID 28040282"},{num:4,text:"Hampson NB, et al. Practice Recommendations in the Diagnosis, Management, and Prevention of Carbon Monoxide Poisoning. Am J Respir Crit Care Med. 2012;186(11):1095-1101. PMID 23087025"}];export{c as CO_TOXICITY_NODE_COUNT,a as CO_TOXICITY_NODES,d as CO_TOXICITY_MODULE_LABELS,b as CO_TOXICITY_CRITICAL_ACTIONS,e as CO_TOXICITY_CITATIONS};
