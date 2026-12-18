import"./shared-y27br542.js";var a=[{text:"Ask about compulsive hot water bathing (90% of CHS patients)",nodeId:"chs-presentation"},{text:"Confirm chronic cannabis use (daily or near-daily for months/years)",nodeId:"chs-presentation"},{text:"Screen for Boerhaave syndrome after forceful vomiting (chest pain, subcutaneous emphysema)",nodeId:"chs-hyperemetic"},{text:"Rule out organic causes: pregnancy, appendicitis, cholecystitis, pancreatitis",nodeId:"chs-organic-workup"},{text:"Send a pregnancy test on all women of reproductive age",nodeId:"chs-labs"},{text:"Obtain ECG BEFORE administering butyrophenones — check baseline QTc",nodeId:"chs-labs"},{text:"If QTc >500ms, avoid butyrophenones and use olanzapine instead",nodeId:"chs-ecg"},{text:"Give NS bolus 20 mL/kg for volume repletion",nodeId:"chs-iv-access"},{text:"AVOID opioids and benzodiazepines (GRACE-4 Good Practice Statement)",nodeId:"chs-iv-access"},{text:"Use butyrophenones (haloperidol, droperidol) as first-line antiemetic",nodeId:"chs-first-line"},{text:"Repeat ECG after butyrophenone dosing to monitor QTc",nodeId:"chs-haloperidol"},{text:"Apply topical capsaicin cream 0.1% to abdomen for symptom relief",nodeId:"chs-capsaicin"},{text:"Wear gloves during capsaicin application; avoid contact with eyes, nose, mouth",nodeId:"chs-capsaicin-apply"},{text:"Do NOT apply a heating pad over capsaicin",nodeId:"chs-capsaicin-apply"},{text:"Avoid ondansetron (usually fails in CHS)",nodeId:"chs-first-line"},{text:"Reassess response at 30-60 minutes after butyrophenone + capsaicin",nodeId:"chs-response"},{text:"Do NOT escalate to opioids or benzodiazepines if refractory",nodeId:"chs-refractory"},{text:"Do NOT combine olanzapine with parenteral (IM/IV) benzodiazepines",nodeId:"chs-olanzapine"},{text:"Counsel on cannabis cessation as definitive treatment",nodeId:"chs-disposition"},{text:"Discharge with anti-emetics and capsaicin prescription",nodeId:"chs-disposition"}],b=[{id:"chs-start",type:"info",module:1,title:"Cannabinoid Hyperemesis Syndrome",body:`[CHS Steps Summary](#/info/chs-summary)

CHS is a clinical syndrome in chronic cannabis users characterized by cyclic nausea/vomiting and compulsive hot water bathing (~90% of patients). Traditional antiemetics (ondansetron) usually **FAIL**. GRACE-4 guidelines recommend butyrophenones as first-line therapy. Definitive treatment is cannabis cessation.

*Basis:* Syndrome description derives from the original Allen 2004 case series (n=9) and the Simonetto 2012 Mayo series (n=98) [1,9]; treatment framing derives from SAEM GRACE-4 (2024) recommendations 3a and 3b, both graded **very low certainty of evidence** [2]. Note the hot-water-bathing figure: in Simonetto the behaviour was documented in 57/98 patients, and 52 of those 57 (91%) reported relief — the ~90% figure is the relief rate among those documented, not the prevalence in all CHS patients (52/98 = 53%) [1].`,citation:[1,2,9],next:"chs-presentation",summary:"CHS: cyclic vomiting in chronic cannabis users — ondansetron usually FAILS, use butyrophenones"},{id:"chs-presentation",type:"question",module:1,title:"Clinical Phase",body:`Which phase is the patient presenting in?

**Prodromal:** Morning nausea, food aversion, vague abdominal discomfort
**Hyperemetic:** Intense nausea/vomiting, compulsive hot bathing, significant dehydration
**Recovery:** Resolving symptoms with cannabis abstinence

*Basis:* The three-phase construct (prodromal / hyperemetic / recovery) is a descriptive framework from narrative and systematic reviews of case series [1,6,7]; it is **not a validated staging instrument** and has no prospectively tested inter-rater reliability or outcome linkage. Phase assignment is clinical judgement.`,citation:[1,6,7],options:[{label:"Prodromal",description:"Morning nausea, food aversion, mild symptoms",next:"chs-diagnostic-criteria"},{label:"Hyperemetic",description:"Intense vomiting, hot water bathing, dehydration",urgency:"urgent",next:"chs-hyperemetic"},{label:"Recovery / Follow-up",description:"Symptom resolution with abstinence",next:"chs-diagnostic-criteria"}],summary:"Identify phase: prodromal (morning nausea), hyperemetic (profuse vomiting), or recovery (abstinent)"},{id:"chs-hyperemetic",type:"info",module:1,title:"Hyperemetic Phase",body:`Profuse vomiting (often >7 episodes/day), diffuse abdominal pain, compulsive hot water bathing for relief, significant volume depletion.

**Complications to screen for:**
• AKI from dehydration
• Electrolyte abnormalities (hypokalemia, hyponatremia, hypomagnesemia)
• Mallory-Weiss tear (hematemesis)
• Boerhaave syndrome (rare but life-threatening — chest pain, subcutaneous emphysema after forceful vomiting)

Weight loss common with recurrent episodes.

*Basis:* Complication list is compiled from CHS case series and narrative reviews [1,6,7] plus a forensic series of fatal CHS cases in which dehydration, electrolyte derangement and cardiac arrest were the mechanisms of death [11]. There is **no prospective cohort quantifying the incidence** of AKI, Mallory-Weiss tear or Boerhaave syndrome in CHS; these are recognised sequelae of severe protracted vomiting from any cause, applied here by mechanism rather than by CHS-specific data. The ">7 episodes/day" figure is descriptive of published series, not a diagnostic threshold [1,6].`,citation:[1,6,7,11],next:"chs-diagnostic-criteria",summary:"Screen for complications: AKI, electrolyte abnormalities, Mallory-Weiss tear, Boerhaave"},{id:"chs-diagnostic-criteria",type:"info",module:1,title:"Diagnostic Criteria",body:`**CHS is a clinical diagnosis of exclusion.** No standardized ED diagnostic criteria exist.

**Simonetto Criteria (2012):**
1. Long-term cannabis use (usually daily, >1 year)
2. Cyclic nausea and vomiting
3. Symptom resolution with cannabis cessation
4. No alternative diagnosis

**Supportive features:**
• Compulsive hot water bathing (~90%)
• Age <50 at onset
• Morning predominance of nausea
• Weight loss >5 kg
• Cannabis use ≥weekly for ≥1 year

**Key distinction from Cyclic Vomiting Syndrome (CVS):** [Differential Diagnosis](#/info/chs-ddx)

*Basis:* The criteria above are the major/supportive criteria **proposed** by Simonetto et al. from a retrospective single-centre series of 98 patients [1]. They have never been prospectively validated and carry no published sensitivity or specificity. Two figures warrant care when quoting them at the bedside: Simonetto documented cannabis use **more than once weekly** in 71/75 (95%) and use for **more than 2 years** in 25/37 (68%) — "daily, >1 year" is a paraphrase, not the reported denominator; and the hot-water-bathing figure is the relief rate (52/57, 91%) among patients in whom the behaviour was recorded, not the prevalence across the cohort [1]. The CHS-versus-CVS distinction follows the ANMS/CVSA supplement [14] and the systematic review by Sorensen et al. [6].`,citation:[1,6,14],next:"chs-red-flags",summary:"Clinical diagnosis of exclusion — daily cannabis >1 year, cyclic vomiting, hot water bathing relief",skippable:!0},{id:"chs-red-flags",type:"question",module:2,title:"Red Flags Present?",body:`Screen for features suggesting an alternative diagnosis:
• Hematemesis or melena
• Severe localized abdominal pain (RUQ, RLQ, epigastric)
• Peritoneal signs (guarding, rigidity, rebound)
• Bilious emesis
• Fever >38.5°C
• Jaundice
• Age of first episode >50
• No cannabis use history

[Differential Diagnosis](#/info/chs-ddx)

*Basis:* This is a **consensus red-flag list**, not a validated decision rule — no published instrument stratifies risk of an alternative diagnosis in suspected CHS, and none of these features has a reported likelihood ratio in this population. The individual features are drawn from the CHS diagnosis-of-exclusion literature [6,7] and the 2025 Emergency Medicine Practice review of cannabis-related emergencies [3]. Absence of red flags does not exclude organic disease; CHS remains a diagnosis of exclusion [6].`,citation:[3,6,7],options:[{label:"Red flags present",description:"Features suggest alternative diagnosis",urgency:"urgent",next:"chs-organic-workup"},{label:"No red flags",description:"Clinical picture consistent with CHS",next:"chs-labs"}],summary:"Screen for red flags: hematemesis, localized pain, peritoneal signs, fever, jaundice, age >50"},{id:"chs-organic-workup",type:"info",module:2,title:"Alternative Diagnosis Workup",body:`Red flags present — pursue targeted workup:

**Differential Diagnosis:**
• **Cyclic Vomiting Syndrome** — no cannabis association, may respond to triptans
• **Gastroparesis** — worse postprandially, delayed gastric emptying study
• **Cannabis withdrawal** — occurs AFTER cessation, not during use
• **Biliary disease** — RUQ pain, Murphy sign, check LFTs/RUQ US
• **Pancreatitis** — epigastric radiating to back, check lipase
• **Bowel obstruction** — distension, absent bowel sounds, imaging
• **Pregnancy** — check hCG
• **Adrenal insufficiency** — morning nausea overlap, check cortisol

Order imaging and labs as clinically indicated.

*Basis:* The differential list is compiled from the CHS systematic review by Sorensen et al. [6], the ANMS/CVSA cyclic-vomiting supplement that separates CVS from CHS [14], and the 2025 Emergency Medicine Practice cannabis review [3]; long-term management and gastroparesis overlap follow Gajendran et al. [20]. **No CHS-specific diagnostic yield data exist** for any of these tests — "order imaging and labs as clinically indicated" is a good-practice statement based on the pretest probability of the alternative diagnosis you are entertaining, not on a CHS-derived rule.`,citation:[3,6,14,20],next:"chs-organic-found",summary:"Red flags: pursue targeted workup — biliary, pancreatitis, SBO, pregnancy, adrenal insufficiency",skippable:!0},{id:"chs-organic-found",type:"result",module:2,title:"Alternative Diagnosis Found",body:`Workup reveals an alternative etiology for the patient's symptoms.

*Basis:* "Diagnosis of exclusion" is the defining framing of CHS in the systematic review by Sorensen et al. [6] and in Richards' ED-focused review [7]; the same framing is carried in the 2025 Emergency Medicine Practice review [3]. There is **no published rule** for how much workup is enough before labelling a patient CHS, and no study of the misdiagnosis rate when an alternative cause is found. Treat the identified cause on its own merits, not on CHS pathways.`,recommendation:"Treat the underlying cause. CHS remains a diagnosis of exclusion — if no alternative diagnosis is identified on repeat evaluation, reconsider CHS.",confidence:"consider",citation:[3,6,7],summary:"Alternative diagnosis found — treat underlying cause, reconsider CHS if no alternative identified"},{id:"chs-labs",type:"info",module:2,title:"Lab Panel & ECG",body:`**Order baseline labs:**
• **BMP** — Cr (AKI screening), electrolytes (hypokalemia, hyponatremia)
• **Magnesium** — often depleted with prolonged vomiting
• **Lipase** — rule out pancreatitis
• **Urine drug screen** — confirms cannabis use
• **Pregnancy test** — all women of reproductive age
• **Lactate** — if severe dehydration/hypoperfusion

**ECG** — obtain BEFORE administering butyrophenones (haloperidol, droperidol). Check baseline QTc.

**Note:** Ondansetron is typically ineffective in CHS — do not rely on it as first-line therapy.

*Basis:* This is a **consensus panel, not an evidence-derived one** — no study has tested the diagnostic yield or outcome impact of any of these tests in CHS. Individual items trace to the ED-focused reviews by Richards [7] and Gajendran et al. [20] and the 2025 Emergency Medicine Practice review [3]. The pre-treatment ECG requirement is label-driven: the droperidol FDA label directs that **all patients undergo a 12-lead ECG prior to administration** [17], and the haloperidol injection label warns that QTc-prolongation and torsades risk rises with IV administration and higher doses [22]. The ondansetron statement reflects the HaVOC randomised trial, in which haloperidol outperformed ondansetron 8 mg IV [4]; it does **not** mean ondansetron should be withheld — GRACE-4 positions butyrophenones as an addition to usual care including serotonin antagonists [2].`,citation:[3,4,7,17,20,22],next:"chs-ecg",summary:"BMP, Mg, lipase, UDS, pregnancy test — get ECG BEFORE butyrophenones for baseline QTc"},{id:"chs-ecg",type:"question",module:2,title:"QTc Assessment",body:`Is the baseline QTc prolonged (>500ms)?

Butyrophenones (haloperidol, droperidol) carry QTc prolongation risk. If QTc >500ms, avoid butyrophenones and use olanzapine instead.

*Basis:* The 500 ms figure comes from the haloperidol injection FDA label, which states that **a QTc exceeding 500 msec is associated with an increased risk of Torsades de Pointes** [22]. It is a pharmacovigilance-derived threshold, **not a prospectively validated CHS cut-off** — no CHS study has tested outcomes above versus below any QTc value. Scope limitation clinicians must know: the droperidol label uses a **lower** trigger, defining prolongation as QTc >440 msec in males and >450 msec in females and advising against use if the ECG is prolonged [17]; the AAEM position statement reviews the evidence behind droperidol's boxed warning and supports ED use at low doses with ECG screening [15]. The olanzapine alternative is supported by the ZYPREXA label, which reports no significant difference from placebo in potentially important QT/QTc changes [18].`,citation:[15,17,18,22],options:[{label:"QTc >500ms",description:"Avoid butyrophenones",urgency:"urgent",next:"chs-qtc-prolonged"},{label:"QTc normal (<500ms)",description:"Safe to use butyrophenones",next:"chs-iv-access"}],summary:"QTc >500ms: avoid butyrophenones, use olanzapine instead — no significant QTc prolongation",safetyLevel:"warning"},{id:"chs-iv-access",type:"info",module:3,title:"Initial Resuscitation",body:`**Immediate interventions:**
• IV access — 2 large-bore IVs if severe dehydration
• **NS bolus 20 mL/kg** for volume repletion
• NPO (nothing by mouth until vomiting controlled)
• Cardiac monitor

**GRACE-4 Good Practice Statement:**
⚠️ **AVOID opioids and benzodiazepines** — opioids worsen gastroparesis, benzodiazepines are ineffective for CHS nausea, and both create dependence risk in this population.

Proceed to first-line antiemetic therapy.

*Basis:* The opioid/benzodiazepine avoidance statement is a **GRACE-4 Good Practice Statement** — by GRADE convention these are issued without a formal certainty rating because the supporting evidence was not systematically graded [2]; supporting rationale appears in the EMCrit IBCC cannabis chapter [8] and the 2025 Emergency Medicine Practice review [3]. Independent supporting signal: droperidol use in CHS was associated with markedly reduced opioid administration in a two-centre cohort [16]. The **20 mL/kg NS bolus is extrapolated general resuscitation practice** — no CHS trial has compared fluid volumes, rates or crystalloid type, and no CHS-specific endpoint supports this number. Titrate to perfusion and comorbidity (cardiac, renal) rather than to the stated figure.`,citation:[2,3,8,16],next:"chs-first-line",summary:"NS bolus 20 mL/kg — AVOID opioids and benzodiazepines (worsen gastroparesis, create dependence)",safetyLevel:"warning"},{id:"chs-first-line",type:"question",module:3,title:"First-Line Antiemetic — Butyrophenone Choice",body:`**GRACE-4 Recommendation 1:** Suggest butyrophenones over 5-HT3 antagonists (ondansetron) for CHS (conditional, low certainty evidence).

The **HaVOC Trial** (2021) demonstrated haloperidol 0.05 mg/kg IV achieved greater nausea VAS reduction at 2 hours compared to ondansetron 4mg IV.

Choose butyrophenone:

*Basis (read before applying):* The primary source is **GRACE-4 recommendation 3a**, whose published wording is: "in adult ED patients (over the age of 18) presenting to the ED with CHS we suggest the use of haloperidol or droperidol (**in addition to** usual care/serotonin antagonists, e.g., ondansetron) to help with symptom management [**very low** certainty of evidence]" [2]. Read the guideline text directly before treating ondansetron as contraindicated. The HaVOC trial [4] randomised 33 subjects (30 treated) to haloperidol — with a nested randomisation to **0.05 or 0.1 mg/kg** — versus **ondansetron 8 mg IV**; the primary outcome was the combined reduction in **abdominal pain and nausea** on 10-cm VAS at 2 hours. Haloperidol **at either dose, pooled** was superior (difference 2.3 cm, 95% CI 0.6 to 4.0; P=.01); the trial was **not powered to separate the two haloperidol doses**. Two return visits for acute dystonia occurred, both in the 0.1 mg/kg group. Droperidol has no CHS randomised trial; its use rests on GRACE-4 class-level reasoning [2] and a retrospective two-centre cohort showing reduced length of stay [16].`,citation:[2,4,10,16],options:[{label:"Haloperidol",description:"HaVOC trial dose: 0.05 mg/kg IV",next:"chs-haloperidol"},{label:"Droperidol",description:"0.625-2.5 mg IV — faster onset",next:"chs-droperidol"}],summary:"GRACE-4: butyrophenones over ondansetron — HaVOC trial showed haloperidol superior"},{id:"chs-haloperidol",type:"info",module:3,title:"Haloperidol Protocol",body:`[Haloperidol](#/drug/haloperidol/chs) **0.05 mg/kg IV** over 5 minutes (max 5 mg)

**HaVOC Trial Evidence:**
• Greater nausea VAS reduction at 2 hours vs ondansetron 4mg IV
• More patients achieved adequate relief
• Dose is LOWER than standard agitation dosing (0.1 mg/kg)

**May repeat once** at 30 min if inadequate response

**Monitor:** QTc (repeat ECG after dosing), EPS (treat dystonia with diphenhydramine 50mg IV/IM)

*Basis:* Dose derives from the HaVOC randomised trial, which used a nested randomisation to haloperidol **0.05 or 0.1 mg/kg IV** against **ondansetron 8 mg IV**, with a primary outcome of combined abdominal-pain-and-nausea VAS reduction at 2 hours; haloperidol at either dose pooled was superior, and the trial was not powered to separate the two doses [4]. Both acute-dystonia return visits occurred in the 0.1 mg/kg arm [4]. **Regulatory scope limitation clinicians must know:** the haloperidol injection FDA label states plainly that **haloperidol injection is NOT approved for intravenous administration**, and that IV administration and higher-than-recommended doses carry a higher risk of QTc prolongation and Torsades de Pointes; if given IV, the label directs ECG monitoring for QTc prolongation and arrhythmia [22]. IV use for CHS is therefore **off-label**, supported by trial evidence [4] and guideline endorsement [2] rather than by FDA labelling. The 5 mg cap, the 30-minute repeat interval and the diphenhydramine rescue dose are conventional ED practice [3,10] and were **not** protocolised endpoints in HaVOC.`,citation:[2,3,4,10,22],next:"chs-capsaicin",summary:"Haloperidol 0.05 mg/kg IV — LOWER dose than agitation dosing, may repeat once at 30 min",skippable:!0},{id:"chs-droperidol",type:"info",module:3,title:"Droperidol Protocol",body:`[Droperidol](#/drug/droperidol/chs) **0.625-2.5 mg IV**

• **Faster onset** than haloperidol (3-10 min vs 10-20 min)
• GRACE-4 recommends butyrophenones as a class for CHS
• More sedating than haloperidol (greater H1/5-HT2A activity)

**May repeat once** at 15-20 min if inadequate response

**Monitor:** QTc (repeat ECG after dosing), blood pressure (alpha-1 blockade can cause hypotension)

*Basis:* **There is no randomised trial of droperidol in CHS.** The recommendation is class-level: GRACE-4 3a names haloperidol *or* droperidol, in addition to usual care, at **very low certainty of evidence** [2]. The strongest direct data are a retrospective two-centre cohort of 211 CHS encounters in which droperidol (median dose **1.25 mg**) was associated with shorter length of stay (409 vs 641 min; adjusted mean ratio 0.76, 95% CI 0.62-0.94), less total medication use and less opioid use, with two mild adverse drug reactions and no dysrhythmias [16] — retrospective, unblinded, and hypothesis-generating, with the authors themselves calling for a randomised dosing trial. The **3-10 minute onset figure is taken from the droperidol FDA label** ("the onset of action of single intramuscular and intravenous doses is from three to ten minutes"); the label also sets a maximum recommended **initial** dose of 2.5 mg IM or slow IV with additional 1.25 mg doses given cautiously [17]. **Droperidol carries an FDA boxed warning** for QT prolongation and torsades at or below recommended doses, some cases fatal, and the label directs a 12-lead ECG in all patients before administration [17]; the AAEM position statement reviews the data behind that warning and supports low-dose ED use [15]. No head-to-head trial has compared droperidol with haloperidol for CHS, so the onset and sedation comparisons above are pharmacologic, not outcome-based.`,citation:[2,3,10,15,16,17],next:"chs-capsaicin",summary:"Droperidol 0.625-2.5 mg IV — faster onset than haloperidol, more sedating"},{id:"chs-qtc-prolonged",type:"info",module:3,title:"QTc >500ms — Avoid Butyrophenones",body:`QTc >500ms — **haloperidol and droperidol are contraindicated.**

Use [Olanzapine](#/drug/olanzapine/chs) instead:
• **No significant QTc prolongation** — major advantage
• 5-10 mg IM or PO
• Do NOT combine with parenteral benzodiazepines

Also apply topical capsaicin as adjunct.`,citation:[2,3],next:"chs-olanzapine",summary:"QTc >500ms: olanzapine 5-10 mg IM/PO — do NOT combine with parenteral benzodiazepines"},{id:"chs-capsaicin",type:"info",module:4,title:"Topical Capsaicin Protocol",body:`**GRACE-4 Recommendation 2:** Suggest capsaicin in addition to standard antiemetics (conditional, very low certainty evidence).

[Capsaicin 0.075% Cream](#/drug/capsaicin-topical/chs)

**Mechanism:** TRPV1 (transient receptor potential vanilloid 1) receptor agonist — the **same pathway activated by hot water bathing**, which is why CHS patients instinctively seek hot showers. Capsaicin provides targeted activation without the dehydration risk of prolonged hot showers.

Multiple RCTs and systematic reviews support adjunctive use.`,citation:[2,5,12,13],next:"chs-capsaicin-apply",summary:"Capsaicin activates same TRPV1 pathway as hot water bathing — targeted relief without dehydration",skippable:!0},{id:"chs-capsaicin-apply",type:"info",module:4,title:"Capsaicin Application Technique",body:`**Application:**
• Use 0.075% cream (e.g., Zostrix, Capzasin-HP)
• Apply ~1 inch ribbon to periumbilical area (~15 cm diameter)
• **Wear gloves** during application
• Reapply every 6-8 hours as needed

**Patient counseling:**
• Initial burning sensation is expected and temporary
• Avoid contact with eyes, nose, mouth
• Do NOT apply heating pad over capsaicin
• Wash hands thoroughly if gloves not used`,citation:[5,12,13],next:"chs-response",summary:"Apply 0.075% cream to periumbilical area — wear gloves, initial burning is expected and temporary"},{id:"chs-response",type:"question",module:5,title:"Response to Initial Treatment?",body:`Reassess at 30-60 minutes after butyrophenone + capsaicin.

Assess:
• Nausea/vomiting frequency and severity
• Ability to tolerate PO fluids
• Vital sign improvement
• Patient-reported symptom relief`,citation:[2,3],options:[{label:"Symptoms improving",description:"Tolerating PO, nausea improving",next:"chs-improved"},{label:"Refractory",description:"Persistent vomiting despite treatment",urgency:"urgent",next:"chs-refractory"}],summary:"Reassess 30-60 min after butyrophenone + capsaicin — ability to tolerate PO fluids is key"},{id:"chs-improved",type:"info",module:5,title:"Symptoms Improving",body:`**Continue supportive care:**
• Complete IV fluid resuscitation
• Trial PO fluids — start with small sips of clear liquids
• Recheck electrolytes if initially abnormal
• Continue capsaicin application

If tolerating PO, proceed to disposition planning.`,citation:[2],next:"chs-disposition",summary:"Continue supportive care — trial PO fluids, recheck electrolytes, proceed to disposition"},{id:"chs-refractory",type:"info",module:5,title:"Refractory — Escalation Options",body:`Persistent vomiting despite butyrophenone + capsaicin.

**Escalation options:**
1. **Repeat butyrophenone dose** if first dose was subtherapeutic
2. [Olanzapine](#/drug/olanzapine/chs second-line) 5-10 mg IM/PO as second-line agent
3. Reassess for alternative diagnoses if truly refractory
4. Consider admission for continued IV antiemetics

⚠️ Do NOT escalate to opioids or benzodiazepines.`,citation:[2,3],next:"chs-olanzapine",summary:"Repeat butyrophenone or add olanzapine — do NOT escalate to opioids or benzodiazepines"},{id:"chs-olanzapine",type:"info",module:5,title:"Olanzapine — Second-Line",body:`[Olanzapine](#/drug/olanzapine/chs) **5-10 mg IM or PO**

**Advantages:**
• No significant QTc prolongation
• No dystonia risk
• Effective antiemetic with D2, 5-HT2A, 5-HT3, H1 receptor blockade

**⚠️ DO NOT combine with parenteral (IM/IV) benzodiazepines** — risk of respiratory depression and death.

Used when:
• Butyrophenones contraindicated (QTc >500ms)
• Refractory to butyrophenone therapy
• Patient preference for IM/PO vs IV`,citation:[2,3],next:"chs-avoid",summary:"Olanzapine 5-10 mg IM/PO — no QTc risk, no dystonia — avoid with parenteral benzos"},{id:"chs-avoid",type:"info",module:5,title:"Medications to AVOID",body:`**GRACE-4 Good Practice Statement:**

❌ **Opioids** — worsen gastroparesis, promote dependence, do not treat underlying CHS nausea

❌ **Benzodiazepines** — ineffective for CHS nausea, cause sedation without antiemetic benefit

❌ **Ondansetron as sole therapy** — typically fails in CHS. The HaVOC trial showed butyrophenones are superior. May use as adjunct but should not be first-line.

❌ **IV cannabinoids (dronabinol)** — paradoxically worsens CHS despite being a cannabinoid

⚠️ Many CHS patients receive multiple ED visits with ondansetron and opioids before diagnosis — break this cycle.`,citation:[2,3,8],next:"chs-disposition",summary:"Avoid opioids, benzos, ondansetron alone, and dronabinol — break the cycle of ineffective treatment",safetyLevel:"warning"},{id:"chs-disposition",type:"question",module:6,title:"Disposition",body:`Assess discharge readiness:

**Discharge criteria:**
• Vomiting controlled
• Tolerating PO fluids
• Adequate rehydration (normal Cr, improved UOP)
• Electrolytes corrected or stable
• Cannabis cessation counseling provided

**Admission criteria:**
• Persistent vomiting despite antiemetics
• AKI (elevated creatinine)
• Severe electrolyte derangements
• Mallory-Weiss tear or concern for Boerhaave
• Unable to tolerate PO`,citation:[2,3],options:[{label:"Discharge criteria met",description:"Symptoms controlled, tolerating PO",next:"chs-discharge"},{label:"Admission criteria met",description:"Refractory, AKI, or complications",urgency:"urgent",next:"chs-admit"}],summary:"Discharge if tolerating PO, adequate rehydration, electrolytes corrected; admit if refractory or AKI"},{id:"chs-admit",type:"result",module:6,title:"Admission",body:`**Admit for:**
• Continued IV hydration and electrolyte repletion
• Serial labs (BMP, Mg q6-8h)
• IV antiemetic management (scheduled butyrophenone + capsaicin)
• Nephrology consult if AKI does not improve with hydration
• GI consult if concern for Boerhaave (CT chest/abdomen with PO contrast)
• Social work/addiction medicine for cessation support`,recommendation:"Admit to medicine/observation for IV hydration, antiemetic management, and electrolyte monitoring.",confidence:"recommended",citation:[2,3,11],summary:"Admit for IV hydration, scheduled butyrophenone + capsaicin, serial labs, GI consult if Boerhaave concern"},{id:"chs-discharge",type:"result",module:6,title:"Discharge with Counseling",body:`[CHS Discharge Instructions](#/info/chs-discharge-instructions)

**Prescriptions:**
• OTC capsaicin cream 0.075% (Zostrix) — apply to abdomen during episodes
• Consider amitriptyline 25-50 mg qhs for prophylaxis (limited evidence)

**Counseling:**
• [Cannabis Cessation Counseling](#/node/chs-cessation) — cannabis cessation is the ONLY definitive cure
• Symptoms will recur with resumed cannabis use
• Refer to primary care within 1 week
• Substance use counseling resources

**Return precautions:** Inability to keep fluids down, hematemesis, severe abdominal pain, decreased urine output`,recommendation:"Discharge with cannabis cessation counseling, OTC capsaicin cream, and close follow-up.",confidence:"definitive",citation:[2,3,6],summary:"Discharge with OTC capsaicin cream, cessation counseling — cannabis cessation is the ONLY cure"},{id:"chs-cessation",type:"info",module:6,title:"Cannabis Cessation Counseling",body:`**Cannabis cessation is the ONLY definitive cure for CHS.**

**Key counseling points:**
• Symptoms typically resolve within **days to weeks** of complete abstinence
• Recurrence is expected with ANY resumed cannabis use — even reduced amounts
• Synthetic cannabinoids (K2/Spice) can also cause CHS
• CBD products may contain enough THC to trigger symptoms

**Support resources:**
• SAMHSA National Helpline: 1-800-662-4357 (free, 24/7)
• Marijuana Anonymous: www.marijuana-anonymous.org
• Primary care follow-up for ongoing support
• Consider cognitive behavioral therapy (CBT)

**Prophylaxis (limited evidence):**
• Amitriptyline 25-50 mg qhs — may reduce episode frequency in patients not yet abstinent
• Not a substitute for cessation`,citation:[1,6,9],next:void 0,summary:"Cannabis cessation: symptoms resolve within days to weeks — recurrence with ANY resumed use"}],c=["Clinical Recognition & Diagnosis","Rule Out Organic Causes","Acute Antiemetic Management","Capsaicin Adjunct","Treatment Response & Escalation","Disposition & Discharge Counseling"],d=[{num:1,text:"Simonetto DA et al. Cannabinoid hyperemesis: a case series of 98 patients. Mayo Clin Proc. 2012;87(2):114-119."},{num:2,text:"Borgundvaag B et al. GRACE-4: SAEM Guidelines for CHS in ED. Acad Emerg Med. 2024;31(5):425-455."},{num:3,text:"Williams K, Byerrum J. Cannabis-Related Emergencies. EBMedicine. Dec 2025."},{num:4,text:"Ruberto AJ et al. HaVOC Trial: Haloperidol vs ondansetron for CHS. Ann Emerg Med. 2021;77(6):613-619."},{num:5,text:"Dean DJ et al. Topical capsaicin in CHS: A systematic review. Am J Emerg Med. 2020;38(4):846-851."},{num:6,text:"Sorensen CJ et al. CHS: diagnosis, pathophysiology, and treatment. BMJ. 2017;356:j1446."},{num:7,text:"Richards JR. CHS: pathophysiology and treatment in the ED. J Emerg Med. 2018;54(3):354-363."},{num:8,text:"Farkas J. Cannabis use & complications. EMCrit IBCC. 2025."},{num:9,text:"Allen JH et al. Cannabinoid hyperemesis: cyclical hyperemesis in association with chronic cannabis abuse. Gut. 2004;53(11):1566-1570."},{num:10,text:"Westafer L. Drugs for Immediate Relief of CHS. ACEP Now. 2021."},{num:11,text:"Nourbakhsh M et al. CHS: reports of fatal cases. J Forensic Sci. 2019;64(1):270-274."},{num:12,text:"Lapoint J et al. CHS: potential mechanisms for the benefit of capsaicin. Clin Toxicol. 2018;56(1):15-16."},{num:13,text:"Moon AM et al. Capsaicin cream for CHS: a systematic review. Pharmacotherapy. 2021;41(4):380-393."},{num:14,text:"Venkatesan T, Levinthal DJ, Li BUK, et al. Role of chronic cannabis use: cyclic vomiting syndrome vs cannabinoid hyperemesis syndrome. Neurogastroenterol Motil. 2019;31 Suppl 2:e13606. doi:10.1111/nmo.13606. PMID: 31241817. [CORRECTED 2026-08-04: the locator previously recorded here (2020;32(6):e13853) points at nmo.13853, an unrelated vagus-nerve-stimulation paper. Same wrong-article failure class this audit exists to catch — found while repairing the dangling refs in this file, and live in production until now.]"},{num:15,text:"Perkins J et al. American Academy of Emergency Medicine position statement: safety of droperidol use in the emergency department. J Emerg Med. 2015;49(1):91-97. Concluded droperidol is effective and safe for nausea, headache and agitation; the literature did not support mandating an ECG or telemetry monitoring for doses <2.5 mg IM or IV."},{num:16,text:"Kelly GS et al. Droperidol is associated with reduced length of stay in the treatment of CHS. Clin Toxicol (Phila). 2025;63(8):550-555."},{num:17,text:"Droperidol injection, USP: US prescribing information. American Regent, Inc.; revised 2023. DailyMed SPL setid 147e033d-d997-4ef6-8bb5-a9ba372590b2. Boxed warning: QT prolongation and/or torsade de pointes reported at or below recommended doses, some cases fatal. All patients should undergo a 12-lead ECG prior to administration (prolonged = QTc >440 msec males, >450 msec females); if prolonged, droperidol should NOT be administered. Onset of single IM and IV doses three to ten minutes. Maximum recommended initial dose 2.5 mg IM or slow IV, with additional 1.25 mg doses given with caution. Use in CHS is off-label."},{num:18,text:"ZYPREXA (olanzapine) tablet, ZYPREXA ZYDIS (olanzapine) orally disintegrating tablet, ZYPREXA IntraMuscular (olanzapine) injection: US prescribing information. H2-Pharma LLC; 2026. DailyMed SPL setid b418946a-1ab4-4d89-a012-d94fc361a3c4. ECG Changes: in pooled studies of adults and of adolescents there were no significant differences between olanzapine and placebo in the proportions of patients experiencing potentially important changes in ECG parameters, including QT, QTc (Fridericia corrected) and PR intervals. IM dose for agitation 10 mg (5 mg or 7.5 mg when clinically warranted). Boxed warning: increased mortality in elderly patients with dementia-related psychosis. Use in CHS is off-label."},{num:20,text:"Gajendran M et al. CHS: definition, pathophysiology, clinical spectrum, insights into acute and long-term management. J Investig Med. 2020;68(8):1309-1316."},{num:22,text:"Haloperidol injection, USP (haloperidol lactate) 5 mg/mL: US prescribing information. Hikma Pharmaceuticals USA Inc.; revised 2024. DailyMed SPL setid 8397a841-f240-4767-9dcd-781e6d3f7c7f. Label states that haloperidol injection is NOT approved for intravenous administration; that higher than recommended doses of any formulation and intravenous administration appear to be associated with a higher risk of QTc prolongation and Torsades de Pointes; that a QTc interval exceeding 500 msec is associated with an increased risk of Torsades de Pointes; and that if haloperidol is administered intravenously the ECG should be monitored for QTc prolongation and arrhythmias. Boxed warning: increased mortality in elderly patients with dementia-related psychosis. IV use in CHS is off-label."}];export{b as CHS_NODES,c as CHS_MODULE_LABELS,a as CHS_CRITICAL_ACTIONS,d as CHS_CITATIONS};
