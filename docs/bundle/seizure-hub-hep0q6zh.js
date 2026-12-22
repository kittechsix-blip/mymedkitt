import"./shared-j3pt7ce0.js";var a=[{id:"sz-start",type:"info",module:1,title:"Seizure Hub — Is This Still Seizing?",body:`**⚠️ 5 DO NOT MISS:**
1. **Status epilepticus** — seizing ≥5 min OR back-to-back without recovery. Treat NOW, do not wait.
2. **Hypoglycemia** — check a glucose on EVERY seizing patient before anything else.
3. **Eclampsia** — pregnant or postpartum (up to 6 weeks) + seizure = magnesium, not just benzos.
4. **Intracranial catastrophe** — SAH, ICH, CVST, herpes encephalitis, mass presenting as first seizure.
5. **Toxic / metabolic** — hyponatremia, TCA/INH/bupropion overdose, alcohol withdrawal, serotonin syndrome.

**First 60 seconds — is the patient actively convulsing?**
- **YES, still seizing:** this is (or is becoming) status epilepticus. Go straight to [Status Epilepticus](#/tree/status-epilepticus). Point-of-care glucose, IV access, benzo NOW (do not wait for the 5-minute clock if convulsing on arrival).
- **NO, postictal or recovered:** sort sick vs not-sick, then work the cause below.

**Scan in 30 seconds:** [1]
- **Airway** — postictal patients obstruct; position, suction, jaw thrust, NPA. Do NOT reflexively intubate a self-resolving seizure.
- **Glucose** — fingerstick on EVERYONE. Hypoglycemia is the fastest reversible cause. [Hypoglycemia](#/tree/hypoglycemia)
- **Vitals** — fever (CNS infection, serotonin syndrome, sympathomimetic), hypertension (eclampsia, PRES, ICH), hypoxia, temp.
- **Pregnancy** — any reproductive-age female: could this be [Eclampsia](#/tree/eclampsia)? Magnesium is the drug.
- **Trauma** — tongue laceration, posterior shoulder dislocation, head strike from the fall.
- **Pupils / focal deficit** — asymmetry points to structural cause.

**The 4 questions that change everything:** [1,2]
1. **Known epileptic or first-ever seizure?** (first seizure = broad workup + imaging)
2. **Pregnant / recently postpartum?** (eclampsia until proven otherwise)
3. **Alcohol, drugs, or missed anti-seizure meds?** (withdrawal, tox, non-adherence)
4. **Did they fully return to baseline?** (persistent altered = ongoing (non-convulsive) status, structural, or infectious)`,citation:[1,2],next:"sz-exclusions",summary:"Still seizing = status, go now. Glucose on everyone. Pregnant = eclampsia. Airway-position the postictal patient; do not reflexively intubate a self-resolving seizure.",safetyLevel:"critical"},{id:"sz-exclusions",type:"question",module:2,title:"Time-Critical Exclusions — Pick the One That Fits",body:"Each branch routes to a deep-dive and tells you the next action while you transition.",options:[{label:"Still convulsing ≥5 min OR recurrent without recovery",description:"Status epilepticus — benzo NOW, then load AED",next:"sz-exc-status",urgency:"critical"},{label:"Glucose low on fingerstick",description:"Hypoglycemia — D10/D50 or glucagon immediately",next:"sz-exc-hypoglycemia",urgency:"critical"},{label:"Pregnant or postpartum (up to 6 weeks) + seizure/hypertension",description:"Eclampsia — magnesium sulfate, not just a benzo",next:"sz-exc-eclampsia",urgency:"critical"},{label:"Thunderclap headache, focal deficit, or sudden severe headache before seizure",description:"SAH / ICH / CVST / mass — emergent non-contrast CT head",next:"sz-exc-structural",urgency:"critical"},{label:"Fever + headache / neck stiffness / altered mentation",description:"CNS infection — meningitis / HSV encephalitis; abx + acyclovir, LP",next:"sz-exc-cns-infection",urgency:"critical"},{label:"Overdose, TCA/INH/bupropion, or serotonergic drugs",description:"Toxic seizure — targeted antidote (bicarb, pyridoxine, cooling)",next:"sz-exc-tox",urgency:"critical"},{label:"Alcohol history + tremor / tachycardia / last drink 6-48 h ago",description:"Alcohol withdrawal seizure — benzos, screen for other causes",next:"sz-exc-etoh",urgency:"urgent"},{label:"Known low sodium, marathon, psychogenic polydipsia, recent diuretic",description:"Hyponatremic seizure — hypertonic saline, not free water",next:"sz-exc-sodium",urgency:"critical"},{label:"Non-physiologic features: eyes forced shut, pelvic thrust, no postictal, retained awareness",description:"Consider PNES — but exclude true seizure and hypoglycemia first",next:"sz-exc-pnes"},{label:"None of the above — recovered first or breakthrough seizure, stable",description:"Initial bundle + workup for undifferentiated seizure",next:"sz-rescue"}],citation:[1,2,3],summary:"Pick the most acute hit. Each branch links to its deep-dive + the next action.",safetyLevel:"critical"},{id:"sz-exc-status",type:"result",module:2,title:"Status Epilepticus — Treat the Clock",body:`Open [Status Epilepticus](#/tree/status-epilepticus) for the full timed algorithm (benzo → second-line AED → anesthetic infusion → refractory pathway).

**Definition:** ≥5 min of continuous convulsive activity OR ≥2 seizures without return to baseline between them. Do NOT wait for a "classic" 30-minute definition — neuronal injury and pharmacoresistance start early. [3]

**Next 5 minutes:**
- **Benzodiazepine at a REAL dose NOW** — the most common error is underdosing: lorazepam 0.1 mg/kg IV (usually 4 mg, may repeat once) OR midazolam 10 mg IM/IN if no IV OR diazepam 0.15-0.2 mg/kg IV. [3]
- Point-of-care glucose; give dextrose if low, thiamine 100-500 mg IV if alcohol/malnourished.
- IV × 2, monitor, airway kit at bedside.
- **Second-line AED right after the benzo (do not wait to see if it works):** levetiracetam 60 mg/kg (max 4.5 g) OR fosphenytoin 20 mg PE/kg OR valproate 40 mg/kg. [2,13]
- Labs: CMP, magnesium, calcium, AED levels, tox screen, β-hCG, lactate, VBG.
- If still seizing after benzo + second-line → refractory status: intubate + anesthetic infusion (propofol / midazolam / ketamine), continuous EEG.

\uD83D\uDED1 Do NOT underdose the benzo. \uD83D\uDED1 Do NOT paralyze for intubation without a plan for continuous EEG — paralysis masks ongoing electrical seizure.`,recommendation:"Full-dose benzo NOW, second-line AED immediately after (do not wait). Glucose + thiamine. If refractory: intubate, anesthetic infusion, continuous EEG.",confidence:"definitive",citation:[2,3,13],safetyLevel:"critical"},{id:"sz-exc-hypoglycemia",type:"result",module:2,title:"Hypoglycemic Seizure — Fastest Reversible Cause",body:`Open [Hypoglycemia](#/tree/hypoglycemia) for the full workup (etiology, sulfonylurea/octreotide pathway, refractory management).

**Every seizing patient gets a fingerstick.** A hypoglycemic seizure stops when the sugar is corrected — do not keep escalating anti-seizure meds against a glucose of 30. [4]

**Next 5 minutes:**
- **IV access + D10 or D50:** adults 25 g dextrose IV (50 mL D50 or 250 mL D10); repeat glucose in 15 min.
- **No IV?** glucagon 1 mg IM/SC or 3 mg intranasal (slower, ineffective in glycogen-depleted / alcoholic patients — get IV access).
- **Thiamine 100 mg IV** before or with dextrose in alcoholic/malnourished patients.
- Recheck glucose, then start a dextrose infusion if the cause persists (esp. sulfonylurea — add octreotide, admit).
- Look for the cause: insulin, sulfonylurea, sepsis, adrenal insufficiency, liver failure, missed meals on diabetic meds.

\uD83D\uDED1 A single dextrose bolus is not definitive for sulfonylurea or long-acting insulin — these rebound. Admit and treat the source.`,recommendation:"Dextrose IV now, recheck at 15 min. Thiamine if alcoholic/malnourished. Hunt the cause; sulfonylurea/long-acting insulin needs infusion + admission.",confidence:"definitive",citation:[4],safetyLevel:"critical"},{id:"sz-exc-eclampsia",type:"result",module:2,title:"Eclampsia — Magnesium, Not Just a Benzo",body:`Open [Eclampsia](#/tree/eclampsia) for the full obstetric pathway (magnesium dosing, BP control, delivery planning, HELLP).

**Any seizure in pregnancy or up to 6 weeks postpartum is eclampsia until proven otherwise — even without a documented history of preeclampsia and even with a normal-appearing BP.** [5]

**Next 5 minutes:**
- **Magnesium sulfate 4-6 g IV over 15-20 min, then 1-2 g/h infusion.** This is the anticonvulsant of choice — benzos are adjunct only.
- IV × 2, monitor, left lateral tilt, oxygen, glucose.
- **BP control** if SBP ≥160 or DBP ≥110: IV labetalol or hydralazine, or oral nifedipine (goal ~140-150/90-100, avoid precipitous drop).
- OB consult emergently — definitive treatment is delivery.
- Watch for magnesium toxicity: loss of reflexes, respiratory depression — antidote is calcium gluconate 1 g IV.
- If refractory to magnesium, reconsider structural cause (CVST, ICH, PRES) and image.

\uD83D\uDED1 Do NOT anchor on “no preeclampsia history” — eclampsia can be the first presentation. \uD83D\uDED1 Postpartum eclampsia (up to 6 weeks) is easy to miss.`,recommendation:"Magnesium sulfate is the drug (4-6 g load, then 1-2 g/h). Control severe BP. Emergent OB consult — delivery is definitive. Calcium gluconate for Mg toxicity.",confidence:"definitive",citation:[5],safetyLevel:"critical"},{id:"sz-exc-structural",type:"result",module:2,title:"Structural Catastrophe — Image the Brain",body:`Seizure with thunderclap headache, focal deficit, persistent altered mentation, or trauma = structural cause until imaged.

**The candidates and their consults:**
- **[Subarachnoid Hemorrhage](#/tree/sah)** — worst-headache-of-life before the seizure; non-contrast CT, LP if CT negative and within window.
- **[Intracerebral Hemorrhage](#/tree/ich)** — focal deficit + hypertension; reverse anticoagulation, BP control.
- **[Cerebral Venous Sinus Thrombosis](#/tree/cvst)** — headache + seizure + risk factors (pregnancy/postpartum, OCP, thrombophilia); CT/MR venogram, anticoagulate. [15]
- **[Acute Stroke](#/tree/stroke)** — seizure can be a stroke presentation; do not let it delay the stroke pathway if a deficit persists.
- **Mass / tumor / abscess** — first seizure with focal features; contrast imaging, neurosurgery.

**Next 5 minutes:**
- **Emergent non-contrast CT head** for everyone in this branch; add CTA/CTV or MRI/MRV per suspicion.
- IV access, monitor, treat the seizure (benzo) while arranging imaging.
- BP management is diagnosis-specific — do not lower aggressively in ischemic stroke; do control in ICH/SAH.
- Reverse anticoagulation if hemorrhage confirmed — see [Anticoagulation Reversal](#/tree/anticoag-reversal).
- Neurosurgery / neurology consult early.

\uD83D\uDED1 A first seizure with a persistent focal deficit or failure to return to baseline is NOT “just postictal Todd’s paralysis” until you have imaged.`,recommendation:"Emergent non-contrast CT head; add CTV/MRV for CVST, CTA for SAH/dissection. Diagnosis-specific BP control. Reverse anticoag if bleed. Early neuro/neurosurgery consult.",confidence:"definitive",citation:[2,6,15],safetyLevel:"critical"},{id:"sz-exc-cns-infection",type:"result",module:2,title:"CNS Infection — Do Not Delay Acyclovir",body:`Fever + seizure + headache/neck stiffness/altered mentation = CNS infection until excluded.

**Open [Meningitis](#/tree/meningitis)** for the antibiotic + steroid + LP pathway.

**Next 5 minutes:** [7]
- **Empiric antibiotics WITHIN 1 HOUR — do not wait for the LP or CT:** ceftriaxone 2 g IV + vancomycin; add ampicillin if age >50, immunocompromised, or pregnant (Listeria).
- **Add IV acyclovir 10 mg/kg** if any concern for HSV encephalitis (temporal lobe seizure, personality change, focal features) — the cost of delay is permanent injury. [14]
- **Dexamethasone 0.15 mg/kg** before/with the first antibiotic dose if bacterial meningitis suspected.
- CT head before LP if focal deficit, immunocompromised, papilledema, or persistent altered mentation — but antibiotics/acyclovir come FIRST, before the CT.
- LP: cell count, glucose, protein, Gram stain, culture, HSV PCR, opening pressure.
- Blood cultures × 2, CBC, CMP, lactate, coags.

\uD83D\uDED1 Do NOT delay antibiotics or acyclovir for imaging or LP. \uD83D\uDED1 HSV encephalitis is the classic “missed” febrile seizure in an adult — empiric acyclovir is cheap insurance.`,recommendation:"Antibiotics within 1 h + acyclovir if any HSV concern — BEFORE CT/LP. Dexamethasone if bacterial. LP when safe. Do not delay drugs for imaging.",confidence:"definitive",citation:[7,14],safetyLevel:"critical"},{id:"sz-exc-tox",type:"result",module:2,title:"Toxic Seizure — Targeted Antidote",body:`Drug-induced seizures often do not respond to standard AEDs — they need the antidote and are frequently refractory to phenytoin (avoid phenytoin in tox seizures; it can worsen sodium-channel toxicity).

**Recognize the pattern and open the consult:**
- **TCA / sodium-channel blocker** — wide QRS + seizure + hypotension: [TCA Toxidrome](#/tree/tca-toxidrome). Give **sodium bicarbonate** boluses; benzos for seizure.
- **Isoniazid (INH)** — refractory seizures: **pyridoxine (vitamin B6) gram-for-gram** of INH ingested (empiric 5 g if unknown).
- **Bupropion / sympathomimetics / cocaine** — benzos first-line, cooling, fluids.
- **Serotonin syndrome** — hyperthermia + clonus + rigidity: [Serotonin Syndrome](#/tree/serotonin-syndrome). Benzos, aggressive cooling, cyproheptadine.
- **Toxic alcohols** — [Toxic Alcohols](#/tree/toxic-alcohols) if anion-gap acidosis + osmolar gap.
- **Local anesthetic systemic toxicity (LAST)** — IV lipid emulsion.

**General measures:**
- Benzodiazepines are the universal first-line for tox-induced seizures.
- IV, monitor, glucose, temperature, ECG (QRS/QT).
- Call Poison Control; consider the antidote early.

\uD83D\uDED1 Avoid phenytoin/fosphenytoin in suspected tox seizures — benzos + antidote are the pathway. \uD83D\uDED1 A wide QRS after a seizure is sodium-channel blockade until proven otherwise — give bicarb.`,recommendation:"Benzos first-line + specific antidote (bicarb for TCA/wide-QRS, pyridoxine for INH, cyproheptadine + cooling for serotonin syndrome). Avoid phenytoin. Call Poison Control.",confidence:"definitive",citation:[2,8],safetyLevel:"critical"},{id:"sz-exc-etoh",type:"result",module:2,title:"Alcohol Withdrawal Seizure",body:`Open [Alcohol Withdrawal](#/tree/alcohol-withdrawal) for the full CIWA / benzodiazepine / phenobarbital pathway.

**Typical pattern:** generalized tonic-clonic seizure 6-48 h after the last drink, often in the first 24 h, usually 1-2 brief seizures (“rum fits”). But do NOT reflexively attribute every seizure in a drinker to withdrawal. [9]

**Next 5 minutes:**
- **Benzodiazepines** are the treatment and prevent recurrence: lorazepam or diazepam IV, titrated.
- **Thiamine 100 mg IV** before or with glucose (Wernicke prevention); never delay dextrose for hypoglycemia; replace magnesium and potassium.
- Check glucose — patients with alcohol use disorder are prone to hypoglycemia.
- **Phenytoin does NOT prevent alcohol-withdrawal seizures** — do not reach for it.
- Screen hard for competing causes: head trauma (subdural from a fall), CNS infection, hyponatremia, hypoglycemia, missed epilepsy meds. A drinker with a first-ever seizure or focal features still needs imaging.
- Watch for progression to delirium tremens (autonomic instability, hallucinations) — escalate to phenobarbital / high-dose benzos.

\uD83D\uDED1 First seizure or focal features in a drinker still gets imaging — do not anchor on “withdrawal.” \uD83D\uDED1 Give thiamine before or with dextrose; never delay dextrose for hypoglycemia.`,recommendation:"Benzos treat and prevent recurrence; thiamine before or with glucose (never delay dextrose for hypoglycemia); replace Mg/K. Phenytoin does not work here. Image if first-ever or focal. Watch for DTs.",confidence:"recommended",citation:[9],safetyLevel:"warning"},{id:"sz-exc-sodium",type:"result",module:2,title:"Hyponatremic Seizure — Hypertonic Saline",body:`Open [Sodium Disorders](#/tree/sodium) for the full correction-rate and etiology pathway.

**A seizure from hyponatremia is a neurologic emergency and one of the few indications for rapid, deliberate sodium correction.** [10]

**Next 5 minutes:**
- **Hypertonic saline (3%): 100-150 mL IV bolus over 10 min, may repeat × 1-2** to raise sodium ~4-6 mmol/L acutely and stop the seizure. Do NOT give free water or hypotonic fluids.
- Benzodiazepine as adjunct for the active seizure.
- Send a serum sodium, paired serum + urine osmolality, and urine sodium to sort the cause (SIADH, marathon/exercise-associated, psychogenic polydipsia, thiazide, adrenal, hypothyroid).
- **After the emergency bolus, cap total correction at ~6-8 mmol/L per 24 h** to avoid osmotic demyelination — recheck sodium q2h.
- Admit; involve nephrology/ICU for ongoing correction.

\uD83D\uDED1 Treat the SEIZURE with hypertonic saline, but then throttle back — overcorrection causes osmotic demyelination. \uD83D\uDED1 Do NOT give normal maintenance fluids blindly; check the sodium first.`,recommendation:"3% saline 100-150 mL bolus to break the seizure (may repeat), then cap correction at 6-8 mmol/L/24 h. Recheck Na q2h. Send osmolalities + urine Na. Admit.",confidence:"definitive",citation:[10],safetyLevel:"critical"},{id:"sz-exc-pnes",type:"result",module:2,title:"Consider PNES — But Exclude Real Seizure First",body:`Open [Psychogenic Non-Epileptic Seizures](#/tree/pnes) for the differentiation and management pathway.

**PNES is a diagnosis of caution in the ED, not a snap judgment.** Features that SUGGEST (but never prove) PNES: gradual onset/offset, side-to-side head shaking, forced eye closure with resistance to opening, pelvic thrusting, asynchronous limb movements, retained awareness during bilateral movements, prolonged duration with preserved oxygenation, rapid reorientation without a postictal phase, ictal crying. [11]

**Before you commit:**
- **Check a glucose and full vitals — hypoglycemia and true seizure come first, always.**
- A raised lactate and a true postictal period point toward an epileptic seizure; a normal lactate is suggestive but not diagnostic of PNES.
- Frontal-lobe epilepsy can mimic PNES (bizarre movements, retained awareness) — do not dismiss.
- The definitive diagnosis is video-EEG, not the ED exam.

**Management:**
- Do NOT escalate benzos/AEDs indefinitely against a non-epileptic event — that risks iatrogenic sedation and intubation.
- Compassionate, non-confrontational communication; avoid the word “faking.”
- Neurology referral for outpatient video-EEG; screen for psychiatric comorbidity.

\uD83D\uDED1 Never label PNES without checking glucose and excluding true status — the cost of a missed real seizure is far higher than a missed PNES.`,recommendation:"Suggestive features only — confirm glucose and exclude true seizure/status first. Avoid escalating sedation. Non-confrontational communication; neurology for video-EEG.",confidence:"recommended",citation:[11],safetyLevel:"warning"},{id:"sz-rescue",type:"info",module:3,title:"Initial Bundle — Recovered or Breakthrough Seizure",body:`No active seizing, no immediate life-threat hit. Standard ED bundle while you determine first-vs-breakthrough and hunt the trigger: [1,2]

**THE BUNDLE:**
- **IV access, monitor, continuous SpO2.** Position for airway protection until fully alert.
- **Point-of-care glucose** (again, if not already) — the single most important test.
- **Focused labs:** CMP (sodium, calcium, magnesium, BUN/Cr, glucose), CBC, β-hCG (every reproductive-age female), lactate (a raised lactate that clears supports a true generalized seizure), AED levels if known epileptic, tox screen if indicated, VBG.
- **ECG** — look for long QT (syncope-mimicking-seizure, drug effect), Brugada, ischemia.
- **Thiamine + treat any electrolyte deficit found.**
- **Injury survey:** posterior shoulder dislocation, tongue/cheek laceration, head/C-spine from the fall, aspiration.
- **Medication history:** missed doses, new interacting drug, recent AED change — the most common reason a known epileptic breaks through.

**Reassess:** did they return to baseline? Persistent altered mentation → consider non-convulsive status (get EEG) or a structural/infectious cause and re-enter the exclusions.`,citation:[1,2],next:"sz-rescue-reassess",summary:"IV + glucose + focused labs (Na/Ca/Mg, hCG, lactate, AED levels) + ECG + thiamine + injury survey. Persistent altered = suspect non-convulsive status or structural cause.",safetyLevel:"warning"},{id:"sz-rescue-reassess",type:"question",module:3,title:"Reassess — Back to Baseline?",body:"Re-examine: mental status, focal deficit, vitals, lab results, whether this is a first or breakthrough seizure.",options:[{label:"Fully recovered, known epileptic, single breakthrough, benign workup",description:"Likely subtherapeutic AED or missed dose — discharge pathway",next:"sz-dispo-discharge"},{label:"First-ever seizure, now recovered, no clear reversible cause",description:"Needs imaging + workup before disposition",next:"sz-imaging",urgency:"urgent"},{label:"Persistent altered mentation or new focal deficit",description:"STOP — non-convulsive status or structural/infectious cause; re-enter exclusions",next:"sz-exclusions",urgency:"critical"},{label:"Reversible cause identified and corrected (glucose, sodium, drug)",description:"Treat the cause; disposition follows that pathway",next:"sz-dispo"}],citation:[1,2],summary:"Recovered known epileptic → discharge. First seizure → image + workup. Persistent altered/focal → STOP, re-enter exclusions (non-convulsive status)."},{id:"sz-imaging",type:"info",module:4,title:"Imaging & Workup Decision",body:`Not every seizure needs a scan, but a first seizure and any red flag do. [1,2,12]

**Emergent non-contrast CT head in the ED if ANY of:**
- First-ever seizure (ACEP Level B — image first seizures) [1]
- New focal deficit or failure to return to baseline
- Persistent altered mentation
- Head trauma / fall with the seizure
- Anticoagulated or bleeding risk
- Immunocompromised (HIV, transplant, malignancy)
- Fever with concern for CNS lesion/abscess
- Age >40 with new seizure, or known malignancy
- Suspected SAH/CVST → add CTA/CTV

**Outpatient MRI (higher yield than CT for epileptogenic lesions) is appropriate when:**
- First unprovoked seizure, now at baseline, normal CT, reliable follow-up — MRI + outpatient EEG + neurology within days

**Lumbar puncture if:**
- Fever + seizure, immunocompromised, persistent altered mentation, or concern for SAH with negative CT (after CT clears mass effect)

**Labs to complete the first-seizure workup:**
- CMP, calcium, magnesium, glucose, β-hCG, tox screen (serum prolactin is not reliable for ED decisions)
- AED levels if on therapy

**Do NOT routinely need emergent imaging:**
- Known epileptic with a typical breakthrough seizure, back to baseline, benign exam, identified trigger (missed dose, illness) — unless a red flag is present.`,citation:[1,2,12],next:"sz-dispo",summary:"Emergent CT for first seizure, focal deficit, persistent altered, trauma, anticoag, immunocompromised, age >40. Add CTV/CTA per suspicion. Outpatient MRI + EEG + neuro for a resolved first seizure."},{id:"sz-dispo",type:"question",module:5,title:"Disposition",body:"Match disposition to the cause and the recovery. Defer to the deep-dive consult when a specific diagnosis is committed.",options:[{label:"Discharge — known epileptic, breakthrough, at baseline, benign workup",description:"AED adjustment + neurology follow-up + return precautions",next:"sz-dispo-discharge"},{label:"Observe — first seizure resolved, workup pending, or borderline social/safety",description:"ED obs / short stay for monitoring + workup completion",next:"sz-dispo-observe",urgency:"urgent"},{label:"Admit — status, structural/infectious cause, refractory, unresolved altered",description:"Admit per the deep-dive consult criteria; ICU if status/airway",next:"sz-dispo-admit",urgency:"critical"}],citation:[1,2],summary:"Discharge a recovered known epileptic; observe a resolved first seizure with pending workup; admit status / structural / infectious / refractory."},{id:"sz-dispo-discharge",type:"result",module:5,title:"Discharge — Known Epileptic / Provoked & Corrected",body:`Safe discharge criteria: [1,2,12]

1. **Returned fully to baseline** mental status and neuro exam.
2. **Known cause** — subtherapeutic AED / missed dose, or a provoked seizure whose trigger is corrected (glucose, sodium, fever source treated).
3. **Benign workup** — normal glucose/electrolytes, no red flags, imaging (if indicated) unremarkable.
4. **AED plan** — restart / adjust dose; if new AED started, coordinate with neurology.
5. **Reliable follow-up** — neurology appointment arranged, not just recommended.

**Written return precautions:**
- Recurrent or prolonged seizure (≥5 min — call 911), cluster without recovery
- New weakness, confusion that does not clear, severe/worst headache, fever, stiff neck
- Injury from a fall, chest pain, trouble breathing

**Driving & safety counseling (document it):**
- State-specific driving restriction after a seizure — advise not to drive and to check local law.
- Avoid heights, swimming alone, operating dangerous machinery, unsupervised bathing until cleared.
- Medication adherence; avoid triggers (sleep deprivation, alcohol, missed doses).

**Do NOT discharge if:** first-ever seizure without completed imaging/plan, any persistent deficit, unreliable follow-up, high-risk social situation, or an uncorrected provoking cause.`,recommendation:"Discharge only if at baseline, cause known/corrected, workup benign, AED plan set, neurology follow-up arranged. Document driving/safety counseling and return precautions.",confidence:"definitive",citation:[1,2,12]},{id:"sz-dispo-observe",type:"result",module:5,title:"Observe — Resolved First Seizure / Pending Workup",body:`ED observation / short-stay appropriate when: [2,12]

- First unprovoked seizure, now at baseline, normal CT, but MRI/EEG/neurology not yet completed and same-day outpatient arrangement is not feasible
- Provoked seizure whose cause needs a few hours of monitoring (electrolyte correction, resolving intoxication, fever workup)
- Borderline social/safety situation preventing safe discharge
- Recurrent seizures in the ED that then settle, requiring a window of observation

**Observation protocol:**
- Continuous monitoring, seizure precautions (padded rails, suction, airway kit)
- Serial neuro exams; recheck electrolytes/glucose as indicated
- Complete the workup (labs, imaging, arrange EEG)
- Neurology consult for AED decisions
- Escalate to admission if: another seizure, failure to return to baseline, new deficit, or an unresolved dangerous cause emerges

**Discharge from observation** once at baseline, workup complete or safely deferred to arranged outpatient follow-up, AED plan set, and safety counseling documented.`,recommendation:"Obs/short-stay with seizure precautions + serial neuro exams; complete workup and arrange EEG/neurology. Escalate to admit for recurrence or persistent deficit.",confidence:"recommended",citation:[2,12]},{id:"sz-dispo-admit",type:"result",module:5,title:"Admit",body:`Admit when: [2,3]

- **Status epilepticus** (any) — ICU if refractory, intubated, or on anesthetic infusion; continuous EEG.
- **Structural cause** — SAH, ICH, CVST, stroke, mass, abscess (neuro/neurosurgery service).
- **CNS infection** — meningitis / encephalitis on antibiotics + acyclovir.
- **Eclampsia** — OB service, magnesium infusion, delivery planning.
- **Refractory metabolic cause** — sulfonylurea/long-acting insulin hypoglycemia, severe hyponatremia needing controlled correction.
- **Failure to return to baseline** or persistent focal deficit — rule out non-convulsive status with EEG.
- **Recurrent seizures** in the ED, or breakthrough not controllable with simple AED adjustment.
- **High-risk comorbidity** — pregnancy, immunocompromise, anticoagulation with intracranial concern.

**Service selection:**
- **ICU:** status epilepticus, intubated, anesthetic infusion, hemodynamic instability.
- **Neurology:** first seizure needing inpatient EEG/MRI, breakthrough workup, non-convulsive status.
- **Neurosurgery:** structural hemorrhage/mass requiring intervention.
- **OB:** eclampsia.
- **Medicine/ICU:** refractory metabolic/toxic causes.

**Handoff content:** onset/duration, still-seizing vs resolved, drugs given (benzo dose + time, AED loaded), glucose/electrolytes, imaging + findings, pregnancy status, airway status, continuous-EEG plan.`,recommendation:"Admit status, structural/infectious cause, eclampsia, refractory metabolic cause, or persistent altered/focal exam. ICU for status/airway; EEG to exclude non-convulsive status.",confidence:"recommended",citation:[2,3],safetyLevel:"warning"}],b=[{text:"Still convulsing on arrival or ≥5 min = status epilepticus — full-dose benzo NOW, do not wait for the clock.",nodeId:"sz-exc-status"},{text:"Point-of-care glucose on EVERY seizing patient before anything else; treat hypoglycemia immediately.",nodeId:"sz-exc-hypoglycemia"},{text:"Seizure in pregnancy or up to 6 weeks postpartum = eclampsia; magnesium sulfate is the drug, not just a benzo.",nodeId:"sz-exc-eclampsia"},{text:"Thunderclap headache / focal deficit / persistent altered = structural catastrophe — emergent non-contrast CT head.",nodeId:"sz-exc-structural"},{text:"Fever + seizure = antibiotics within 1 h + acyclovir if any HSV concern, BEFORE CT/LP.",nodeId:"sz-exc-cns-infection"},{text:"Tox seizure: benzos + specific antidote (bicarb for TCA/wide-QRS, pyridoxine for INH). Avoid phenytoin.",nodeId:"sz-exc-tox"},{text:"Hyponatremic seizure: 3% saline 100-150 mL bolus to break it, then cap correction at 6-8 mmol/L/24 h.",nodeId:"sz-exc-sodium"},{text:"Never label PNES without checking glucose and excluding true status first.",nodeId:"sz-exc-pnes"},{text:"Initial bundle: IV + glucose + Na/Ca/Mg + hCG + lactate + AED levels + ECG + injury survey.",nodeId:"sz-rescue"},{text:"Persistent altered mentation after a seizure = suspect non-convulsive status — get EEG, re-enter exclusions.",nodeId:"sz-rescue-reassess"},{text:"First-ever seizure gets emergent CT in the ED; resolved first seizure gets outpatient MRI + EEG + neurology.",nodeId:"sz-imaging"},{text:"Discharge only if at baseline, cause corrected, workup benign, AED plan set, neurology follow-up, driving/safety counseled.",nodeId:"sz-dispo-discharge"}],c=[{num:1,text:"Huff JS, Melnick ER, Tomaszewski CA, et al. Clinical policy: critical issues in the evaluation and management of adult patients presenting to the emergency department with seizures. Ann Emerg Med. 2014;63(4):437-447."},{num:2,text:"American College of Emergency Physicians Clinical Policies Subcommittee (Writing Committee) on Seizures. Clinical Policy: Critical Issues in the Management of Adult Patients Presenting to the Emergency Department With Seizures. Ann Emerg Med. 2024;84(1):e1-e12. DOI: 10.1016/j.annemergmed.2024.02.018. PMID: 38906639. (Level A: treat benzodiazepine-refractory seizures with a second-line agent; fosphenytoin, levetiracetam, or valproate may be used with similar efficacy.)"},{num:3,text:"Glauser T, Shinnar S, Gloss D, et al. Evidence-Based Guideline: Treatment of Convulsive Status Epilepticus in Children and Adults. Epilepsy Curr. 2016;16(1):48-61."},{num:4,text:"Cryer PE, Axelrod L, Grossman AB, et al. Evaluation and management of adult hypoglycemic disorders: an Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2009;94(3):709-728."},{num:5,text:"American College of Obstetricians and Gynecologists. Gestational Hypertension and Preeclampsia: ACOG Practice Bulletin No. 222. Obstet Gynecol. 2020;135(6):e237-e260."},{num:6,text:"Hoh BL, Ko NU, Amin-Hanjani S, et al. 2023 Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage. Stroke. 2023;54(7):e314-e370."},{num:7,text:"Tunkel AR, Hartman BJ, Kaplan SL, et al. Practice guidelines for the management of bacterial meningitis. Clin Infect Dis. 2004;39(9):1267-1284."},{num:8,text:"Chen HY, Albertson TE, Olson KR. Treatment of drug-induced seizures. Br J Clin Pharmacol. 2016;81(3):412-419."},{num:9,text:"Rogawski MA. Update on the neurobiology of alcohol withdrawal seizures. Epilepsy Curr. 2005;5(6):225-230."},{num:10,text:"Spasovski G, Vanholder R, Allolio B, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Nephrol Dial Transplant. 2014;29(Suppl 2):i1-i39."},{num:11,text:"LaFrance WC, Baker GA, Duncan R, et al. Minimum requirements for the diagnosis of psychogenic nonepileptic seizures. Epilepsia. 2013;54(11):2005-2018."},{num:12,text:"Krumholz A, Wiebe S, Gronseth GS, et al. Evidence-based guideline: Management of an unprovoked first seizure in adults. Neurology. 2015;84(16):1705-1713."},{num:13,text:"Kapur J, Elm J, Chamberlain JM, et al. Randomized Trial of Three Anticonvulsant Medications for Status Epilepticus (ESETT). N Engl J Med. 2019;381(22):2103-2113. DOI: 10.1056/NEJMoa1905795. PMID: 31774955. (Trial dosing: levetiracetam 60 mg/kg max 4500 mg, fosphenytoin 20 mg PE/kg max 1500 mg PE, valproate 40 mg/kg max 3000 mg; ~50% seizure cessation at 60 min with each, no efficacy or safety difference.)"},{num:14,text:"Tunkel AR, Glaser CA, Bloch KC, et al. The management of encephalitis: clinical practice guidelines by the Infectious Diseases Society of America. Clin Infect Dis. 2008;47(3):303-327. DOI: 10.1086/589747. PMID: 18582201. (Empiric IV acyclovir pending HSV PCR results in suspected encephalitis.)"},{num:15,text:"Saposnik G, Bushnell C, Coutinho JM, et al. Diagnosis and Management of Cerebral Venous Thrombosis: A Scientific Statement From the American Heart Association. Stroke. 2024;55(3):e77-e90. DOI: 10.1161/STR.0000000000000456. PMID: 38284265. (CT/MR venography for diagnosis; anticoagulation even in the presence of hemorrhagic venous infarction.)"}],d=a.length,e=["Sick Check","Time-Critical Exclusions","Initial Bundle + Reassess","Imaging & Workup","Disposition"];export{d as SEIZURE_HUB_NODE_COUNT,a as SEIZURE_HUB_NODES,e as SEIZURE_HUB_MODULE_LABELS,b as SEIZURE_HUB_CRITICAL_ACTIONS,c as SEIZURE_HUB_CITATIONS};
