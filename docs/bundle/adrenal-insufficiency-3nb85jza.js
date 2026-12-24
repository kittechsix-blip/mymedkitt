import"./shared-ejajptqh.js";var a=[{text:"Hydrocortisone 100 mg IV immediately for crisis",nodeId:"ai-crisis-steroid"},{text:"1L NS bolus, add D5 if hypoglycemic",nodeId:"ai-crisis-fluids"},{text:"Draw cortisol and ACTH BEFORE steroids if possible",nodeId:"ai-crisis-fluids"},{text:"Random cortisol <18 mcg/dL during stress suggests AI",nodeId:"ai-crisis-fluids"},{text:"Stress dosing: 2-3x maintenance dose for illness",nodeId:"ai-stress-dose"},{text:"Cosyntropin 250 mcg for diagnostic testing",nodeId:"ai-cosyntropin"},{text:"Admit all adrenal crises to ICU",nodeId:"ai-dispo-icu"}],b=[{id:"ai-start",type:"question",module:1,title:"Adrenal Insufficiency — Presentation",body:`[Adrenal Insufficiency Steps Summary](#/info/ai-summary)

**Adrenal crisis is a medical emergency.** Defined as acute hemodynamic deterioration (SBP ≤100 mmHg or ≥20 mmHg below baseline) that resolves within 1-2 hours of parenteral hydrocortisone. Mortality rate: 0.5 per 100 patient-years in known AI patients. [2][4]

Adrenal crisis can be the first presentation of previously undiagnosed AI in up to 50% of cases. Maintain high clinical suspicion in unexplained shock refractory to fluids and vasopressors.`,images:[{src:"images/adrenal-insufficiency/addisons-hyperpigmentation.jpg",alt:"Lower extremities of a patient with Addison's disease showing diffuse bronze-brown hyperpigmentation from elevated ACTH stimulating melanocortin receptors",caption:"Addison's disease — bronze hyperpigmentation from ACTH-driven MSH stimulation. Found in PRIMARY AI (elevated ACTH); ABSENT in secondary AI (low ACTH). Adrenal crisis can occur WITHOUT hyperpigmentation — maintain suspicion in unexplained refractory shock. (CC BY-SA 4.0, James Heilman MD)"}],citation:[2,4,7],calculatorLinks:[{id:"bsa",label:"BSA Calculator"}],options:[{label:"Suspected Adrenal Crisis",description:"Hemodynamic instability, shock refractory to fluids/pressors",next:"ai-crisis-confirm",urgency:"critical"},{label:"Known AI — Acute Illness",description:"Established diagnosis requiring stress dosing",next:"ai-stress-dose"},{label:"Suspected Chronic AI — New Diagnosis",description:"Fatigue, weight loss, hyperpigmentation, electrolyte abnormalities",next:"ai-type-classify"}],summary:"Adrenal crisis = hemodynamic deterioration resolving with IV hydrocortisone; 50% present as first diagnosis"},{id:"ai-crisis-confirm",type:"question",module:1,title:"Confirm Crisis Features",body:`**Classic adrenal crisis presentation:**
• Hemodynamic collapse — SBP ≤100 mmHg or ≥20 mmHg below baseline
• Hyponatremia (84% of cases)
• Hypoglycemia
• Hyperkalemia (PAI only — mineralocorticoid deficiency)
• Unexplained fever, abdominal pain, nausea/vomiting
• Altered mental status, confusion, lethargy
• Hypercalcemia (rare but described)

**Common precipitants:**
• Infection (#1 cause — viral in children, bacterial in adults)
• Trauma or surgery without stress dosing
• Abrupt steroid withdrawal
• CYP3A4 inducers (rifampin, phenytoin, carbamazepine)
• GI illness with vomiting preventing oral steroid intake

[Precipitating Factors & Differential Diagnosis](#/info/ai-precipitants)`,citation:[2,3,7],options:[{label:"Crisis Confirmed — Treat Immediately",next:"ai-crisis-fluids",urgency:"critical"},{label:"Not in Crisis — Evaluate for Chronic AI",next:"ai-type-classify"}],summary:"Classic crisis: SBP ≤100, hyponatremia 84%, hypoglycemia, hyperK (PAI only) — infection is #1 trigger"},{id:"ai-crisis-fluids",type:"info",module:1,title:"Immediate Resuscitation",body:`**Simultaneous actions — do NOT delay treatment for diagnostics.**

**IV Access + Fluids:**
• **Adults:** 1L NS bolus, repeat PRN. Add D5 (or [D50](#/drug/dextrose/hypoglycemia) bolus) if hypoglycemic.
• **Pediatrics:** 20 mL/kg NS bolus, repeat PRN up to 60 mL/kg in first hour. [D10](#/drug/dextrose/hypoglycemia) 2-5 mL/kg for hypoglycemia.

**Draw crisis labs BEFORE steroids if possible — but do NOT delay treatment:**
• Random cortisol (most important single test)
• ACTH level (distinguishes primary vs secondary)
• BMP (Na, K, glucose, Cr)
• CBC with differential
• Lactate
• Renin and aldosterone

[Lab Findings by AI Type](#/info/ai-lab-findings)

**KEY:** No validated random cortisol cut-off confirms or excludes adrenal insufficiency in acute illness. A low value in a shocked patient supports the diagnosis (the SCCM/ESICM critical-illness guideline says a random cortisol <10 μg/dL may be used), but interpret it with ACTH and the clinical picture, and never wait for the result before giving hydrocortisone. [1][2]`,citation:[1,2,7],next:"ai-crisis-steroid",summary:"NS bolus + draw cortisol/ACTH BEFORE steroids (but do NOT delay treatment) — cortisol <18 during stress = AI",safetyLevel:"critical"},{id:"ai-crisis-steroid",type:"info",module:1,title:"Emergency Steroid Replacement",body:`**Hydrocortisone — first-line for adrenal crisis:**

**Adults:**
• [Hydrocortisone](#/drug/hydrocortisone/adrenal crisis) 100 mg IV/IM bolus immediately
• Then 200 mg/24h as continuous infusion (preferred) or 50 mg IV q6h
• Taper to oral over 1-3 days as hemodynamics stabilize

**Pediatrics:**
• [Hydrocortisone](#/drug/hydrocortisone/pediatric adrenal crisis) 50 mg/m² IV bolus (max 100 mg)
• Then 50-100 mg/m²/day as continuous infusion or divided q6h
• BSA required → use toolbar BSA calculator

**If hydrocortisone unavailable:**
• Prednisolone 25 mg bolus, then two further 25 mg doses in the first 24 h, then 50 mg q24h (Endocrine Society's suggested alternative)
• [Dexamethasone](#/drug/dexamethasone/adrenal crisis) 4 mg IV q24h — least-preferred; use only if no other glucocorticoid is available. No mineralocorticoid activity (matters in primary AI). Does NOT interfere with cortisol assay
• [Methylprednisolone](#/drug/methylprednisolone/adrenal crisis) 40 mg IV

**KEY:** At hydrocortisone doses ≥50 mg/day, mineralocorticoid activity is sufficient — [fludrocortisone](#/drug/fludrocortisone/adrenal maintenance) is NOT needed during acute crisis management. [1][2]`,citation:[1,2,5,6,17,18],treatment:{firstLine:{drug:"Hydrocortisone",dose:"100 mg",route:"IV or IM",frequency:"Bolus, then 200 mg/24h (continuous infusion or 50 mg q6h)",duration:"Until hemodynamically stable, then taper over 1-3 days",notes:"Pediatrics: 50 mg/m² IV bolus (max 100 mg), then 50-100 mg/m²/day divided q6-8h"},alternative:{drug:"Dexamethasone",dose:"4 mg",route:"IV",frequency:"Once",duration:"Every 24 hours until hydrocortisone is available",notes:"Does NOT interfere with cortisol assay. Alternative: Methylprednisolone 40 mg IV"},monitoring:"Hemodynamics q15-30 min until stable. Glucose q1-2h. Electrolytes q4-6h. Expected BP improvement within 1-2 hours."},next:"ai-crisis-response",summary:"Hydrocortisone 100mg IV stat, then 200mg/24h — at ≥50mg/day no fludrocortisone needed; dex if diagnosis uncertain",safetyLevel:"critical"},{id:"ai-crisis-response",type:"question",module:1,title:"Response Assessment (1-2 Hours)",body:`**Adrenal crisis should show hemodynamic improvement within 1-2 hours of parenteral hydrocortisone.** [2]

**Expected response:**
• Blood pressure improves
• Mental status clears
• Vasopressor requirements decrease
• Glucose stabilizes

**If no improvement:**
• Reassess diagnosis — is this truly adrenal crisis?
• Ensure adequate volume resuscitation
• Consider other shock etiologies (septic, cardiogenic, hypovolemic)
• Random cortisol >18 μg/dL during acute stress makes AI very unlikely`,citation:[2,7],options:[{label:"Improving — Continue Crisis Management",next:"ai-crisis-ongoing"},{label:"No Improvement — Reassess Diagnosis",next:"ai-crisis-refractory"}],summary:"Hemodynamic improvement expected within 1-2h of IV hydrocortisone — no improvement suggests alternate diagnosis"},{id:"ai-crisis-ongoing",type:"info",module:2,title:"Ongoing Crisis Management",body:`**Continue first 24-48 hours:**
• [Hydrocortisone](#/drug/hydrocortisone/adrenal crisis) 200 mg/24h (continuous infusion preferred, or 50 mg IV q6h) [5]
• Aggressive IV fluids — NS ± dextrose
• Monitor glucose q1-2h (hypoglycemia common)
• Treat precipitating cause aggressively

**Tapering (day 2-3):**
• Once hemodynamically stable, halve hydrocortisone dose daily
• Transition to oral when tolerating PO
• Resume maintenance dose + fludrocortisone (if PAI) once at baseline

**Electrolytes:**
• Na and K normalize with hydrocortisone at stress doses (mineralocorticoid effect adequate at ≥50 mg/day)
• Avoid aggressive potassium correction in PAI — K will drop with steroid replacement [2][6]`,citation:[2,5,6],treatment:{firstLine:{drug:"Hydrocortisone",dose:"200 mg/24h",route:"IV",frequency:"Continuous infusion (preferred) or 50 mg q6h",duration:"24-48 hours, then halve dose daily until at maintenance",notes:"Transition to oral when tolerating PO. Resume fludrocortisone (if PAI) once at maintenance."},monitoring:"Glucose q1-2h. Electrolytes (Na, K) q4-6h. Hemodynamics. Avoid aggressive K correction in PAI."},next:"ai-precipitant-workup",summary:"Continue 200mg/24h hydrocortisone, halve daily when stable — avoid aggressive K correction in PAI"},{id:"ai-crisis-refractory",type:"result",module:2,title:"Refractory Shock — Broaden Differential",body:`**If hemodynamics do not improve within 1-2 hours of hydrocortisone 100 mg IV + aggressive fluids:**

**Reassess for alternative diagnoses:**
• Septic shock (most common crisis precipitant — may need independent treatment)
• Hypovolemic shock (hemorrhage, GI losses)
• Cardiogenic shock
• Other endocrine emergency (thyroid storm, myxedema coma)

**Management:**
• Vasopressors — norepinephrine first-line
• Broad-spectrum antibiotics if infection cannot be excluded
• Check TSH for concomitant hypothyroidism (polyglandular autoimmune syndrome)

**Diagnostic clue:** Random cortisol >18 μg/dL drawn during acute physiologic stress makes adrenal insufficiency very unlikely as the primary cause of shock. [2][7]`,recommendation:"ICU admission mandatory. Continue stress-dose steroids while investigating alternative diagnoses. Endocrine consultation.",citation:[2,4,7]},{id:"ai-precipitant-workup",type:"question",module:2,title:"Identify & Treat Precipitant",body:`**Infection is the #1 trigger** — viral in children, bacterial in adults. [Precipitating Factors & Differential Diagnosis](#/info/ai-precipitants)

**Common triggers:**
• Infection/sepsis (most common)
• GI illness with vomiting (cannot take oral steroids)
• Trauma or surgery without stress dosing
• Abrupt steroid discontinuation
• CYP3A4 inducers (rifampin, phenytoin, carbamazepine)
• Adrenal hemorrhage (anticoagulation, meningococcemia)

~10% of crises have no identifiable precipitant. [3][7]`,citation:[2,3,7],options:[{label:"Infection / Sepsis",next:"ai-crisis-infection"},{label:"Medication-Related",description:"Steroid withdrawal, CYP3A4 inducers, checkpoint inhibitors",next:"ai-med-related"},{label:"Other / Unknown — Stabilized",next:"ai-type-classify"}],summary:"Infection is #1 trigger — also steroid withdrawal, CYP3A4 inducers, adrenal hemorrhage; ~10% no identifiable cause"},{id:"ai-crisis-infection",type:"info",module:2,title:"Infection-Precipitated Crisis",body:`**Treat BOTH the infection AND the crisis simultaneously.**

• Continue stress-dose [Hydrocortisone](#/drug/hydrocortisone/adrenal crisis) throughout active infection
• Broad-spectrum antibiotics per sepsis protocol
• Blood and urine cultures, CXR, procalcitonin
• Do NOT taper steroids until infection is controlled
• Stress-dose steroids may mask fever — monitor WBC and procalcitonin trends instead

**Waterhouse-Friderichsen syndrome:**
• Bilateral adrenal hemorrhage in meningococcal sepsis
• Also seen with DIC, heparin-induced thrombocytopenia, antiphospholipid syndrome
• CT abdomen shows enlarged hemorrhagic adrenals
• Irreversible PAI — lifelong glucocorticoid + mineralocorticoid replacement required [2][7]`,citation:[2,4,7],next:"ai-disposition",summary:"Treat BOTH infection and crisis simultaneously — Waterhouse-Friderichsen = bilateral adrenal hemorrhage, permanent PAI",safetyLevel:"warning"},{id:"ai-type-classify",type:"question",module:3,title:"AI Type Classification",body:`**Classification guides workup and long-term management.** [Lab Findings by AI Type](#/info/ai-lab-findings)

**Primary AI (PAI):** Direct adrenal gland destruction — autoimmune (Addison disease, 80% in developed countries), infectious (TB #1 worldwide), hemorrhagic, infiltrative, bilateral adrenalectomy.

**Secondary AI (SAI):** Pituitary ACTH deficiency — tumors, surgery, radiation, Sheehan syndrome, immune checkpoint inhibitors.

**Tertiary AI (TAI):** HPA axis suppression from exogenous steroids — **most common cause of AI overall.** Any patient on ≥prednisone 5 mg/day (or equivalent) for ≥3 weeks. [1][5]`,citation:[1,2,5],options:[{label:"Primary AI (Addison's)",description:"Hyperpigmentation, hyperkalemia, high ACTH",next:"ai-pai-workup"},{label:"Secondary AI (Pituitary)",description:"No hyperpigmentation, no hyperK, pituitary deficits",next:"ai-sai-workup"},{label:"Tertiary AI (Steroid-Induced)",description:"History of chronic exogenous steroid use",next:"ai-tai-workup"},{label:"Unknown — Need Diagnostic Workup",next:"ai-diagnostic-labs"}],summary:"PAI = adrenal destruction (high ACTH, hyperK); SAI = pituitary (low ACTH, no hyperK); TAI = exogenous steroids (most common)"},{id:"ai-pai-workup",type:"info",module:3,title:"Primary AI (Addison's Disease)",body:`**Hallmarks distinguishing PAI from other types:**
• **Hyperpigmentation** — ACTH-driven melanocyte stimulation. Look for palmar creases, buccal mucosa, scars, areolae, sun-exposed areas.
• **Hyperkalemia** — aldosterone deficiency (unique to PAI)
• Salt craving, postural hypotension, weight loss
• Low cortisol + elevated ACTH (>2× upper limit of normal)

**Etiologic workup:**
• 21-hydroxylase antibodies (positive in ~85% of autoimmune PAI)
• CT adrenals — TB: calcified/enlarged; hemorrhage: enlarged with high density; metastases
• If antibodies negative: TB testing (PPD/IGRA), fungal (histoplasmosis, coccidioidomycosis), HIV, metastatic disease (lung, breast, melanoma)

**Polyglandular autoimmune syndromes:**
• **Type 1 (APS-1):** AI + hypoparathyroidism + chronic mucocutaneous candidiasis (AIRE gene mutation)
• **Type 2 (Schmidt syndrome):** AI + autoimmune thyroid disease ± type 1 diabetes
• → Check TSH in all PAI patients

**CRITICAL:** Treat cortisol BEFORE thyroxine — levothyroxine accelerates cortisol clearance and can precipitate adrenal crisis in untreated AI. [1][5][8]`,citation:[1,5,8,9],next:"ai-maintenance",summary:"Hyperpigmentation + hyperK = PAI; check 21-OH Ab, CT adrenals, TSH — treat cortisol BEFORE thyroxine",safetyLevel:"warning"},{id:"ai-sai-workup",type:"info",module:3,title:"Secondary AI (Pituitary)",body:`**Key differences from PAI:**
• **No hyperpigmentation** (ACTH is LOW, not high)
• **No hyperkalemia** (aldosterone preserved — RAAS axis intact)
• May have other pituitary hormone deficiencies (TSH, LH/FSH, GH, prolactin)

**Common causes:**
• Pituitary adenoma (most common structural cause)
• Post-pituitary surgery or radiation
• Sheehan syndrome (postpartum pituitary necrosis — history of severe postpartum hemorrhage)
• Lymphocytic hypophysitis
• Immune checkpoint inhibitors: ipilimumab (anti-CTLA-4) > pembrolizumab/nivolumab (anti-PD-1) [5][9]

**Workup:**
• MRI pituitary with contrast
• Full anterior pituitary panel: LH/FSH, TSH/fT4, GH/IGF-1, prolactin
• Low or inappropriately normal ACTH + low cortisol confirms SAI

**[Fludrocortisone](#/drug/fludrocortisone/adrenal maintenance) is NOT needed** in SAI — mineralocorticoid pathway (RAAS) is intact. [1][5]`,citation:[1,5,9],next:"ai-maintenance",summary:"No hyperpigmentation, no hyperK (RAAS intact) — MRI pituitary, full anterior pituitary panel; no fludrocortisone needed"},{id:"ai-tai-workup",type:"info",module:3,title:"Tertiary AI (Steroid-Induced)",body:`**Most common form of adrenal insufficiency overall.** [Corticosteroid Equivalency & Alternatives](#/info/ai-steroid-equivalency)

**Risk factors for HPA suppression:**
• ≥Prednisone 5 mg/day (or equivalent) for ≥3 weeks
• Any dose for ≥3 weeks with Cushingoid features
• Repeated high-potency inhaled, topical, or intra-articular steroids
  — Meta-analysis: 4.2% intranasal, 6.8% inhaled, 52.2% intra-articular [11]
• Chronic opioid use — prevalence of AI ~15% among chronic opioid users [12]

**Recovery timeline:**
• HPA axis recovery is highly variable: a few months to as long as 2-4 years after steroid discontinuation [13]
• During recovery period: stress dosing still needed for illness/surgery

**Taper guidance:**
• Reduce to physiologic replacement ([hydrocortisone](#/drug/hydrocortisone/maintenance) 15-20 mg/day) first
• Then slow taper: reduce by 1-2.5 mg prednisone equivalent every 1-2 weeks
• Check AM cortisol after holding replacement for 24 hours — if >18 μg/dL, HPA axis has recovered

[Special Populations](#/info/ai-special-populations) [1][11][12][13]`,citation:[1,11,12,13],next:"ai-maintenance",summary:"Most common AI overall — risk with ≥pred 5mg/day for ≥3 weeks; HPA recovery takes 6-12 months after stopping"},{id:"ai-diagnostic-labs",type:"info",module:4,title:"Diagnostic Laboratory Evaluation",body:`[Lab Findings by AI Type](#/info/ai-lab-findings)

**Step 1 — Morning Cortisol + ACTH (draw at 8-9 AM):**
• AM cortisol <3 μg/dL → AI virtually confirmed
• AM cortisol >15 μg/dL → AI unlikely (some guidelines use 18 μg/dL)
• AM cortisol 3-15 μg/dL → indeterminate, needs cosyntropin stimulation test

**Step 2 — ACTH level distinguishes type:**
• ACTH >2× upper limit of normal → Primary AI
• ACTH low or inappropriately normal → Secondary or Tertiary AI

**Additional labs:**
• BMP: hyponatremia (84%), hyperkalemia (PAI only), hypoglycemia
• Renin + aldosterone: elevated renin + low aldosterone = PAI
• TSH, anti-TPO antibodies: screen for polyglandular autoimmune syndrome
• 21-hydroxylase antibodies if PAI suspected
• DHEA-S: low in both PAI and SAI (not useful for distinguishing type) [1][5][8]`,citation:[1,5,8],next:"ai-cosyntropin",summary:"AM cortisol <3 = confirmed AI, >15 = unlikely; ACTH high = PAI, low = SAI/TAI; check Na, K, renin, aldosterone"},{id:"ai-cosyntropin",type:"info",module:4,title:"Cosyntropin (ACTH) Stimulation Test",body:`**Gold standard for diagnosing PRIMARY AI.**

**Protocol:**
1. Draw baseline cortisol
2. Administer cosyntropin 250 μg IV or IM
3. Draw cortisol at 30 and 60 minutes

**Interpretation:**
• Peak cortisol ≥18 μg/dL → normal response, rules out PAI
• Peak cortisol <18 μg/dL on older assays (assay dependent: about 14-15 μg/dL on newer specific immunoassays and LC-MS/MS; use your lab's cut-off) → indicates adrenal insufficiency

**Limitations:**
• Does NOT reliably detect SAI or recent-onset PAI (adrenals may still respond to supraphysiologic exogenous ACTH early in secondary disease)
• If SAI suspected with normal stimulation test → endocrine referral for insulin tolerance test (ITT) or metyrapone test

**ED tip:** If adrenal crisis is suspected, draw cortisol + ACTH, then give hydrocortisone immediately. Pre-treatment cortisol + ACTH are usually sufficient for diagnosis. Formal stimulation test can be done after stabilization.

**Dexamethasone advantage:** Does NOT cross-react with cortisol immunoassays — allows meaningful cortisol measurement during active treatment. [1][14]`,citation:[1,5,14],next:"ai-cosyntropin-result",summary:"Cosyntropin 250mcg IV/IM, peak cortisol ≥18 = normal — does NOT reliably detect SAI or recent-onset PAI"},{id:"ai-cosyntropin-result",type:"question",module:4,title:"Stimulation Test Result",body:"What was the peak cortisol after cosyntropin administration?",citation:[1,14],options:[{label:"Peak ≥18 μg/dL — Normal Response",description:"PAI excluded. If SAI still suspected → endocrine referral",next:"ai-stim-normal"},{label:"Peak below lab cut-off (<18 μg/dL older assays; <14-15 μg/dL newer assays) — Abnormal",description:"Adrenal insufficiency confirmed — classify type",next:"ai-type-classify"}],summary:"Peak ≥18 excludes PAI; <18 confirms AI — classify type with ACTH level"},{id:"ai-stim-normal",type:"result",module:4,title:"Normal Stimulation Test",body:`A normal cosyntropin stimulation test **excludes primary AI** but does NOT exclude secondary AI (especially early or partial).

**If clinical suspicion for SAI remains high:**
• Endocrine referral for insulin tolerance test (ITT) or metyrapone test
• ITT is the gold standard for SAI diagnosis but contraindicated in patients with seizure history, cardiovascular disease, or elderly

**If low clinical suspicion:**
• No further AI workup needed
• Consider alternative diagnoses: hypothyroidism, depression, chronic fatigue syndrome, anemia, fibromyalgia [1][14]`,recommendation:"Normal cosyntropin stimulation test excludes primary AI. If secondary AI still suspected, refer to endocrinology for insulin tolerance test.",citation:[1,14]},{id:"ai-maintenance",type:"info",module:5,title:"Maintenance Replacement Therapy",body:`[Corticosteroid Equivalency & Alternatives](#/info/ai-steroid-equivalency)

**Glucocorticoid replacement (ALL types):**
• [Hydrocortisone](#/drug/hydrocortisone/maintenance) 15-25 mg PO daily, divided BID or TID
• Give 2/3 of dose AM upon waking, 1/3 early afternoon
• Last dose >6 hours before bedtime to avoid insomnia
• Typical regimen: 15 mg AM + 5 mg at 2 PM [1]
• Alternative: [Prednisolone](#/drug/prednisolone/adrenal maintenance) 3-5 mg PO daily (once or twice daily). Avoid dexamethasone for replacement (Cushingoid side effects, dose cannot be titrated finely) [1]

**Pediatrics:**
• [Hydrocortisone](#/drug/hydrocortisone/pediatric maintenance) 6-10 mg/m²/day divided TID (preferred — shortest half-life, least growth suppression)

**Mineralocorticoid (PAI ONLY):**
• [Fludrocortisone](#/drug/fludrocortisone/adrenal maintenance) 50-200 μg PO daily
• NOT needed in SAI or TAI (RAAS axis intact)
• Monitor BP, K+, and plasma renin activity to guide dosing

**Dose adjustment clues:**
• Underdosing: fatigue, hypotension, nausea, salt craving, hyponatremia
• Overdosing: weight gain, hyperglycemia, osteoporosis, Cushingoid features [1][5][6]`,citation:[1,5,6],treatment:{firstLine:{drug:"Hydrocortisone",dose:"15-25 mg/day",route:"PO",frequency:"Divided BID or TID (2/3 AM, 1/3 early afternoon)",duration:"Lifelong replacement",notes:"Typical: 15 mg AM + 5 mg at 2 PM. Last dose >6 hours before bedtime. Pediatrics: 6-10 mg/m²/day divided TID."},alternative:{drug:"Prednisolone",dose:"3-5 mg/day",route:"PO",frequency:"Daily (AM)",duration:"Lifelong replacement",notes:"Alternative: Dexamethasone 0.25-0.5 mg PO daily. PAI requires fludrocortisone 50-200 mcg PO daily in addition."},monitoring:"BP, K+, plasma renin activity for fludrocortisone dosing. Watch for under/overdosing signs. Endocrine follow-up q3-6 months."},next:"ai-stress-dose",summary:"Hydrocortisone 15-25mg/day (2/3 AM, 1/3 PM); PAI also needs fludrocortisone 50-200mcg; SAI/TAI no fludro needed"},{id:"ai-stress-dose",type:"info",module:5,title:"Sick-Day Rules & Stress Dosing",body:`**The #1 cause of adrenal crisis is failure to increase steroids during physiologic stress.** [3]

[Sick-Day Rules & Stress Dosing Guide](#/info/ai-sick-day-rules)

**Minor illness (cold, mild gastroenteritis):**
• **Double** oral hydrocortisone dose if fever >38°C (100.4°F)
• **Triple** oral hydrocortisone dose if fever >39°C (102.2°F)
• Continue increased dose until recovery, then resume baseline

**Moderate illness/injury:**
• [Hydrocortisone](#/drug/hydrocortisone/stress dose) 50 mg PO BID (or equivalent)
• Taper over 2-3 days as illness resolves

**Major surgery / critical illness:**
• [Hydrocortisone](#/drug/hydrocortisone/adrenal crisis) 100 mg IV preop → 200 mg/24h → taper to maintenance over 2-3 days

**Vomiting / unable to take PO:**
• Emergency IM injection — [Hydrocortisone](#/drug/hydrocortisone/emergency IM) 100 mg IM → come to ED immediately
• All AI patients must carry an emergency injection kit

**Pediatric stress dosing:**
• Illness: 30-50 mg/m²/day divided q6-8h
• Major surgery: 50-100 mg/m² IV bolus → 50-100 mg/m²/day [1][15]`,citation:[1,2,3,15],treatment:{firstLine:{drug:"Hydrocortisone",dose:"50 mg BID (moderate illness) or 100 mg IV bolus (major surgery/critical illness)",route:"PO or IV",frequency:"BID for moderate illness; preop bolus then 200 mg/24h for major surgery",duration:"Until illness resolves, then taper over 2-3 days",notes:"Minor illness: double dose if fever >38C, triple if >39C. If vomiting: 100 mg IM then ED. Pediatrics: 30-50 mg/m²/day (illness), 50-100 mg/m² bolus (surgery)."},monitoring:"Clinical status, hemodynamics, glucose. Resume maintenance dose once illness resolved and patient stable."},next:"ai-prevention",summary:"#1 crisis cause is failure to stress dose — double for fever >38C, triple for >39C, 100mg IM if vomiting then ED",safetyLevel:"critical"},{id:"ai-med-related",type:"info",module:5,title:"Medication-Related Crisis",body:`**Abrupt steroid withdrawal:**
• Most common cause of TAI crisis
• Risk with ≥prednisone 5 mg/day for ≥3 weeks
• Management: resume steroids at previous dose, then taper slowly

**CYP3A4 inducers** (accelerate cortisol metabolism):
• Rifampin, phenytoin, carbamazepine, phenobarbital, St. John's wort
• May need to double hydrocortisone maintenance dose while on CYP3A4 inducer [11]

**CYP3A4 inhibitors** (can mask AI, then crisis when stopped):
• Ketoconazole, itraconazole, fluconazole, ritonavir

**Immune checkpoint inhibitors:**
• Ipilimumab (anti-CTLA-4) → hypophysitis → SAI (highest risk)
• Pembrolizumab/nivolumab (anti-PD-1) → primary adrenalitis → PAI
• Usually irreversible — lifelong replacement needed
• Adrenal crisis is a grade 3-4 endocrinopathy: withhold the checkpoint inhibitor until clinically stable on steroid replacement (permanent discontinuation depends on severity); restarting is the oncologist's decision. AI controlled on replacement is not by itself a reason to stop immunotherapy for good

**Chronic opioids:**
• Suppress hypothalamic CRH → TAI
• Prevalence ~15% of chronic opioid users
• Higher risk with higher doses and longer duration
• No patient on <20 MME/day developed opioid-induced AI in meta-analysis [12]
• Screen with AM cortisol if unexplained fatigue or hypotension`,citation:[9,11,12,13],next:"ai-maintenance",summary:"Steroid withdrawal, CYP3A4 inducers (double dose), checkpoint inhibitors (often irreversible), chronic opioids (~15%)"},{id:"ai-prevention",type:"info",module:5,title:"Crisis Prevention & Patient Education",body:`**Every AI patient must have ALL of the following:** [16]

**1. Medical Alert Identification**
• MedicAlert bracelet or necklace stating: "Adrenal Insufficiency — Requires Stress-Dose Steroids"

**2. Emergency Injection Kit**
• [Hydrocortisone](#/drug/hydrocortisone/emergency IM) 100 mg for IM self-injection (lateral thigh)
• Patient AND family/caregivers trained in injection technique
• Replace before expiration date
• In a study, only 44% of patients in adrenal emergency received their emergency injection before arriving at a medical facility [15]

**3. Steroid Emergency Card**
• Wallet card with diagnosis, medications, dosing, emergency contact, and instructions for first responders

**4. Written Sick-Day Action Plan**
• [Sick-Day Rules & Stress Dosing Guide](#/info/ai-sick-day-rules)

**5. Education Topics:**
• Never stop steroids abruptly
• Increase dose when ill (sick-day rules)
• Use IM injection if unable to keep oral steroids down
• Go to ED immediately after IM injection
• Inform ALL healthcare providers of diagnosis
• Wear medical alert identification at all times

Group education sessions improved patient confidence in emergency injection from 68% to 91%. [16]`,citation:[1,10,15,16],next:"ai-disposition",summary:"Every AI patient needs: MedicAlert ID, IM hydrocortisone kit, steroid card, written sick-day plan, trained caregivers"},{id:"ai-disposition",type:"question",module:6,title:"Disposition",body:"Disposition depends on clinical severity, treatment response, and ability to tolerate oral medications.",citation:[2,7],options:[{label:"Adrenal Crisis / Hemodynamic Instability",next:"ai-dispo-icu",urgency:"critical"},{label:"Acute Illness with Known AI",description:"Cannot tolerate PO, needs IV steroids, or new diagnosis",next:"ai-dispo-admit"},{label:"Mild Presentation / Stable",description:"Tolerating PO, hemodynamically stable, controlled symptoms",next:"ai-dispo-discharge"}],summary:"ICU for active crisis, floor for unable-to-take-PO or new diagnosis, discharge if stable on oral steroids"},{id:"ai-dispo-icu",type:"result",module:6,title:"ICU Admission",body:`**ICU admission criteria:**
• Active adrenal crisis requiring IV hydrocortisone and vasopressors
• Persistent hemodynamic instability despite fluid resuscitation
• Altered mental status
• Precipitating illness requiring ICU-level care (sepsis, major surgery)

**ICU orders:**
• [Hydrocortisone](#/drug/hydrocortisone/adrenal crisis) 200 mg/24h — continuous infusion preferred or 50 mg IV q6h
• Aggressive IV fluids — NS ± D5
• Glucose monitoring q1-2h (hypoglycemia common)
• Electrolyte monitoring q4-6h (Na, K)
• Treat precipitating cause
• Endocrine consultation

In-hospital adrenal crisis mortality is approximately 2-6% even with prompt treatment (2.4% in a cohort of 799 hospitalized crisis patients, higher in elderly and pediatric series), and rises significantly with delayed recognition. [2][4]`,recommendation:"Admit to ICU. Hydrocortisone 200 mg/24h continuous or 50 mg IV q6h. Treat precipitant. Endocrine consultation. Taper steroids as hemodynamics stabilize.",citation:[2,4,7],treatment:{firstLine:{drug:"Hydrocortisone",dose:"200 mg/24h",route:"IV",frequency:"Continuous infusion (preferred) or 50 mg q6h",duration:"Until hemodynamically stable, then taper to maintenance over 2-3 days",notes:"Add aggressive IV fluids (NS +/- D5). Treat precipitating cause. Endocrine consultation."},monitoring:"Glucose q1-2h. Electrolytes (Na, K) q4-6h. Hemodynamics continuously. Taper steroids as patient stabilizes."}},{id:"ai-dispo-admit",type:"result",module:6,title:"Admit to Floor",body:`**Floor admission criteria:**
• Known AI with acute illness preventing oral intake
• New AI diagnosis requiring inpatient workup
• Stress-dose steroids needed but hemodynamically stable

**Floor orders:**
• [Hydrocortisone](#/drug/hydrocortisone/stress dose) 50 mg IV/PO q8h, taper to maintenance over 2-3 days
• IV fluids until tolerating PO
• Treat precipitating illness
• Endocrine consultation for all new diagnoses
• Education before discharge: sick-day rules, emergency injection kit, MedicAlert identification [1][2]`,recommendation:"Admit to floor. Stress-dose hydrocortisone with taper to maintenance. Endocrine consultation if new diagnosis. Ensure patient education and crisis prevention kit before discharge.",citation:[1,2,7],treatment:{firstLine:{drug:"Hydrocortisone",dose:"50 mg",route:"IV or PO",frequency:"q8h",duration:"Taper to maintenance over 2-3 days",notes:"IV fluids until tolerating PO. Endocrine consultation for new diagnoses. Discharge education required."},monitoring:"Clinical improvement, ability to tolerate PO. Electrolytes, glucose. Ensure sick-day rules, emergency kit, MedicAlert before discharge."}},{id:"ai-dispo-discharge",type:"result",module:6,title:"Discharge with Follow-Up",body:`**ALL criteria must be met for discharge:**
• Hemodynamically stable
• Tolerating oral medications and fluids
• Precipitating illness resolved or stable
• Adequate steroid supply at home
• Emergency injection kit available (or prescribed)
• Patient understands sick-day rules

**Discharge plan:**
• Resume [Hydrocortisone](#/drug/hydrocortisone/maintenance) at maintenance dose (or increase to stress dose if illness ongoing)
• [Fludrocortisone](#/drug/fludrocortisone/adrenal maintenance) if PAI (continue home dose)
• Written sick-day action plan — [Sick-Day Rules & Stress Dosing Guide](#/info/ai-sick-day-rules)
• Endocrine follow-up within 1-2 weeks
• MedicAlert bracelet ordered if not already worn
• Emergency hydrocortisone injection kit prescribed

**Return precautions:**
• Fever not responding to sick-day dosing
• Persistent vomiting (>2 episodes — cannot take oral steroids)
• Dizziness or lightheadedness despite increased steroid dose
• Confusion or altered mental status
• Inability to take oral steroids for any reason [1][15]`,recommendation:"Discharge on maintenance steroids with sick-day rules handout. Ensure emergency injection kit. Endocrine follow-up in 1-2 weeks.",citation:[1,15,16],treatment:{firstLine:{drug:"Hydrocortisone",dose:"15-25 mg/day (maintenance) or stress dose if illness ongoing",route:"PO",frequency:"Divided BID or TID (2/3 AM, 1/3 early afternoon)",duration:"Lifelong replacement",notes:"PAI: add fludrocortisone 50-200 mcg PO daily. Prescribe emergency IM hydrocortisone 100 mg kit."},alternative:{drug:"Fludrocortisone",dose:"50-200 mcg",route:"PO",frequency:"Daily",duration:"Lifelong (PAI only)",notes:"Not needed in SAI or TAI. Monitor BP, K+, plasma renin activity."},monitoring:"Endocrine follow-up in 1-2 weeks. Ensure MedicAlert bracelet, emergency injection kit, written sick-day action plan."}},{id:"ai-adrenal-hemorrhage",type:"info",module:6,title:"Adrenal Hemorrhage",body:`**Waterhouse-Friderichsen syndrome:**
• Bilateral adrenal hemorrhage, classically with meningococcal sepsis
• Also seen with DIC, antiphospholipid syndrome, heparin-induced thrombocytopenia
• CT abdomen: enlarged adrenals with hemorrhage (high-density on non-contrast CT)
• Irreversible PAI — lifelong glucocorticoid + mineralocorticoid replacement

**Anticoagulation-associated adrenal hemorrhage:**
• Risk factors: heparin (including LMWH), HIT, warfarin, DOACs + critical illness
• Presents as unexplained hemodynamic instability, flank/abdominal/back pain
• CT abdomen is diagnostic
• Management: hold or reverse anticoagulation if possible
• Immediate [Hydrocortisone](#/drug/hydrocortisone/adrenal crisis) 100 mg IV
• Often bilateral → permanent PAI requiring lifelong replacement [2][4]`,citation:[2,4,7],treatment:{firstLine:{drug:"Hydrocortisone",dose:"100 mg",route:"IV",frequency:"Bolus immediately, then 200 mg/24h",duration:"Crisis dosing, then transition to lifelong maintenance",notes:"Hold/reverse anticoagulation if possible. Bilateral hemorrhage = permanent PAI requiring lifelong glucocorticoid + mineralocorticoid."},monitoring:"Hemodynamics, coagulation status. CT abdomen diagnostic. Lifelong endocrine follow-up required."},next:"ai-disposition",summary:"Bilateral adrenal hemorrhage from DIC, HIT, anticoagulation — CT diagnostic, irreversible lifelong PAI",safetyLevel:"critical"},{id:"ai-polyglandular",type:"info",module:6,title:"Polyglandular Autoimmune Syndromes",body:`**Screen all autoimmune PAI patients for associated conditions:**

**Type 1 (APS-1 / APECED):**
• AI + hypoparathyroidism + chronic mucocutaneous candidiasis
• AIRE gene mutation, childhood onset
• Check: calcium, PTH, oral exam for candidiasis

**Type 2 (Schmidt syndrome — most common polyglandular syndrome):**
• AI + autoimmune thyroid disease (Hashimoto or Graves — most common association)
• ± Type 1 diabetes, vitiligo, pernicious anemia, celiac disease, premature ovarian failure
• Check: TSH, anti-TPO, HbA1c, vitamin B12

**CRITICAL:** Treat cortisol BEFORE thyroid hormone — starting levothyroxine in untreated AI precipitates adrenal crisis because thyroxine accelerates cortisol clearance. Always establish glucocorticoid replacement first, then add levothyroxine. [1][5][8]`,citation:[1,5,8],next:"ai-maintenance",summary:"Screen all PAI for thyroid/diabetes — CRITICAL: treat cortisol BEFORE thyroxine to avoid precipitating crisis",safetyLevel:"critical"}],c=["Initial Assessment","Crisis Treatment","Type Classification","Diagnostic Workup","Maintenance & Stress Dosing","Disposition"],d=[{num:1,text:"Bornstein SR, Allolio B, Arlt W, et al. Diagnosis and Treatment of Primary Adrenal Insufficiency: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2016;101(2):364-389."},{num:2,text:"Rushworth RL, Torpy DJ, Falhammar H. Adrenal Crisis. N Engl J Med. 2019;381(9):852-861."},{num:3,text:"Hahner S, Spinnler C, Fassnacht M, et al. High Incidence of Adrenal Crisis in Educated Patients With Chronic Adrenal Insufficiency: A Prospective Study. J Clin Endocrinol Metab. 2015;100(2):407-416."},{num:4,text:"Puar TH, Stikkelbroeck NM, Smans LC, et al. Adrenal Crisis: Still a Deadly Event in the 21st Century. Am J Med. 2016;129(3):339.e1-339.e9."},{num:5,text:"Husebye ES, Pearce SH, Krone NP, Kämpe O. Adrenal Insufficiency. Lancet. 2021;397(10274):613-629."},{num:6,text:"Vaidya A, Findling J, Bancos I. Adrenal Insufficiency in Adults. JAMA. 2025;334(8):714-725."},{num:7,text:"Lentz S, Collier KC, Willis G, et al. Diagnosis and Management of Adrenal Insufficiency and Adrenal Crisis in the Emergency Department. J Emerg Med. 2022;63(2):212-220."},{num:8,text:"Dong J, Hahner S, Bancos I, Tomlinson JW. Clinical Features, Investigation, and Management of Addison's Disease. Lancet Diabetes Endocrinol. 2026;S2213-8587(25)00393-6."},{num:9,text:"Hahner S, Ross RJ, Arlt W, et al. Adrenal Insufficiency. Nat Rev Dis Primers. 2021;7(1):19."},{num:10,text:"Simpson H, Tomlinson J, Wass J, et al. Guidance for the Prevention and Emergency Management of Adult Patients With Adrenal Insufficiency. Clin Med (Lond). 2020;20(4):371-378."},{num:11,text:"Broersen LH, Pereira AM, Jorgensen JO, Dekkers OM. Adrenal Insufficiency in Corticosteroid Use: Systematic Review and Meta-Analysis. J Clin Endocrinol Metab. 2015;100(6):2171-2180."},{num:12,text:"de Vries F, Bruin M, Lobatto DJ, et al. Opioids and Their Endocrine Effects: A Systematic Review and Meta-Analysis. J Clin Endocrinol Metab. 2020;105(3):1020-1029."},{num:13,text:"Beuschlein F, Else T, Bancos I, et al. European Society of Endocrinology and Endocrine Society Joint Clinical Guideline: Diagnosis and Therapy of Glucocorticoid-Induced Adrenal Insufficiency. J Clin Endocrinol Metab. 2024;109(7):1657-1683."},{num:14,text:"Ospina NS, Al Nofal A, Bancos I, et al. ACTH Stimulation Tests for the Diagnosis of Adrenal Insufficiency: Systematic Review and Meta-Analysis. J Clin Endocrinol Metab. 2016;101(2):427-434."},{num:15,text:"Burger-Stritt S, Kardonski P, Pulzer A, et al. Management of Adrenal Emergencies in Educated Patients With Adrenal Insufficiency — A Prospective Study. Clin Endocrinol (Oxf). 2018;89(1):22-29."},{num:16,text:"Burger-Stritt S, Eff A, Quinkler M, et al. Standardised Patient Education in Adrenal Insufficiency: A Prospective Multi-Centre Evaluation. Eur J Endocrinol. 2020;183(2):119-127."},{num:17,text:"Bosch NA, Teja B, Law AC, et al. Comparative Effectiveness of Fludrocortisone and Hydrocortisone vs Hydrocortisone Alone Among Patients With Septic Shock. JAMA Intern Med. 2023;183(5):451-459."},{num:18,text:"Mosteller RD. Simplified Calculation of Body-Surface Area. N Engl J Med. 1987;317(17):1098."}];export{b as ADRENAL_INSUFFICIENCY_NODES,c as ADRENAL_INSUFFICIENCY_MODULE_LABELS,a as ADRENAL_INSUFFICIENCY_CRITICAL_ACTIONS,d as ADRENAL_INSUFFICIENCY_CITATIONS};
