import"./shared-ejajptqh.js";var b=[{text:"Antibiotics + Dexamethasone within 1 HOUR of suspicion - do NOT delay for LP or CT",nodeId:"mening-empiric-timing"},{text:"Dexamethasone 0.15 mg/kg WITH or 15-20 min BEFORE first antibiotic dose",nodeId:"mening-steroids"},{text:"Start antibiotics BEFORE CT if any delay expected - culture sensitivity drops but PCR remains reliable",nodeId:"mening-abx-then-ct"},{text:"Acyclovir 10 mg/kg q8h for ALL encephalitis features - HSV mortality 70% → 9% with treatment",nodeId:"mening-encephalitis-pathway"},{text:"CT before LP only if: GCS ≤12, papilledema, focal deficits, seizures, or severe immunocompromise",nodeId:"mening-ct-decision"},{text:"Add Ampicillin 2g q4h if age ≥50, pregnant, or immunocompromised (Listeria coverage)",nodeId:"mening-tx-expanded"},{text:"Absence of ALL 4 (headache, fever, stiff neck, AMS) effectively rules out meningitis (99% NPV)",nodeId:"mening-clinical"},{text:"STOP dexamethasone immediately if Listeria or Cryptococcus identified (worse outcomes)",nodeId:"mening-steroids"}],a=[{id:"mening-start",type:"info",module:1,title:"Meningitis & Encephalitis",body:`[Meningitis/Encephalitis Steps Summary](#/info/mening-steps-summary) — quick reference.

Infectious meningitis and encephalitis are life-threatening conditions requiring **time-critical empiric treatment**. Untreated bacterial meningitis approaches **100% mortality**; even with therapy, mortality is **14–25%**. [1,3,4,5]

Herpes simplex encephalitis mortality was **70%** prior to antiviral therapy; now **~9%** with treatment. [7,15]

• **Meningitis** = inflammation of meninges and subarachnoid space
• **Encephalitis** = inflammation of brain parenchyma itself
• Focal neurological deficits indicate brain tissue involvement (encephalitis) [8]

**Key principle:** Empiric antimicrobials must be given **within 1 hour** of suspicion — do NOT delay for imaging or LP. [1,19]`,citation:[1,3,4,5,7,8,15,19],next:"mening-clinical",summary:"Untreated = 100% mortality — abx within 1 HOUR",safetyLevel:"critical"},{id:"mening-clinical",type:"info",module:1,title:"Clinical Suspicion",body:`The classic triad of **fever, neck stiffness, and altered mental status** is present in only **44–66%** of bacterial meningitis cases. [3,5]

However, when **headache** is added as a 4th symptom:
• At least **2 of 4** symptoms are present in **95%** of cases [5]
• At least **1 of 4** is present in **99–100%** of cases [5]

**Stated differently:** Absence of ALL 4 symptoms (headache, fever, neck stiffness, altered mental status) effectively **rules out** meningitis/encephalitis. [9]

**Individual symptom frequencies in ABM:**
• Headache: 84–87%
• Fever: 78%
• Neck stiffness: 73–83%
• Altered mental status (GCS <14): 79–80% [5]

**Risk factors to elicit:** Immunocompromise (HIV, transplant, immunosuppressants), recent neurosurgery, CSF leaks, basilar skull fracture, recent otitis/sinusitis, herpes history, travel/geographic exposure, animal/insect contact, vaccination status. [9,22,25,27]`,citation:[3,5,9,22,25,27],next:"mening-exam",summary:"ALL 4 absent = 99% rules out meningitis"},{id:"mening-exam",type:"info",module:1,title:"Physical Examination",body:`**Kernig and Brudzinski signs:**
• Sensitivity: only **2%** (essentially useless for ruling out) [13]
• Specificity: **97–98%** (useful when positive, but rarely positive) [13]

**Jolt accentuation of headache:**
• Originally reported sensitivity 65–97%, but subsequent studies show only **21% sensitivity**, 82% specificity [13]
• Inadequate to confirm or refute diagnosis

**Key exam findings suggesting specific etiologies:**
• Petechial rash (palms/soles) → *N. meningitidis* (also other bacterial causes) [9]
• Dermatomal vesicular rash → VZV meningitis/encephalitis [6]
• Swollen parotid glands (unvaccinated) → mumps [6]

**Findings suggesting encephalitis (brain parenchyma involvement):**
• Motor weakness / hemiparesis
• Aphasia
• Personality changes, hallucinations, psychosis
• Dysautonomia
• Seizures [8]`,images:[{src:"images/meningitis/meningococcemia-petechiae.jpg",alt:"Hand showing non-blanching petechial and purpuric rash of meningococcemia",caption:"Meningococcemia — non-blanching petechiae/purpura. Presence mandates immediate antibiotics before LP. (Public domain)"}],citation:[6,8,9,13],next:"mening-focal-deficits",summary:"Kernig/Brudzinski 2% sens — petechiae = meningococcus"},{id:"mening-focal-deficits",type:"question",module:1,title:"Focal Neurological Deficits?",body:`Focal deficits (hemiparesis, aphasia, personality changes, seizures) indicate **brain parenchyma involvement** and the presence of **encephalitis** rather than isolated meningitis. [8]

This distinction guides both the diagnostic workup (MRI utility) and empiric treatment (acyclovir).`,citation:[8],options:[{label:"Yes — encephalitis features",description:"Focal deficits, seizures, personality changes, or neuropsychiatric symptoms",next:"mening-encephalitis-pathway",urgency:"critical"},{label:"No focal deficits",description:"Meningeal signs without focal neurological findings",next:"mening-ct-decision"}],summary:"Focal = encephalitis — acyclovir + CT before LP"},{id:"mening-encephalitis-pathway",type:"info",module:2,title:"Encephalitis Suspected",body:`**Immediately start empiric treatment:**
• [Acyclovir](#/drug/acyclovir/encephalitis) 10 mg/kg IV q8h (HSV-1 most common endemic cause) [7,29]
• PLUS empiric bacterial meningitis coverage (see next steps) [1,27]

**CT is indicated** in all patients with focal deficits (mass lesion must be excluded before LP). [12,18,27]

**MRI** is superior to CT for detecting encephalitis and can distinguish subtypes (e.g., HSV → temporal lobe involvement), but should not delay treatment. [8,29]

Herpes simplex encephalitis mortality: **70% untreated → 9% with acyclovir**. [7,15]`,citation:[1,7,8,12,15,18,27,29],treatment:{firstLine:{drug:"Acyclovir",dose:"10 mg/kg",route:"IV",frequency:"q8h",duration:"14-21 days",notes:"HSV-1 empiric coverage; continue pending PCR results"},monitoring:"Renal function (BUN/Cr) daily; ensure adequate hydration to prevent crystalluria"},next:"mening-abx-then-ct",summary:"Acyclovir 10mg/kg q8h — HSV 70% vs 9% treated",safetyLevel:"critical"},{id:"mening-ct-decision",type:"question",module:2,title:"CT Before Lumbar Puncture?",body:`[CT Before LP Criteria](#/info/mening-ct-criteria) — international guideline comparison.

CT is NOT needed before LP in most patients. CT is insensitive for meningitis/encephalitis. [12]

Herniation after LP is rare: Herniation after LP is rare: only **0.1%** deteriorated within 1 hour, and 43 of the 47 patients (**91%**) with deterioration possibly related to LP had already had a CT before LP (raters agreed on a CT contraindication in only 14% of them), so a prior CT does not reliably predict deterioration. [18]

**CT IS indicated before LP if ANY of the following:** [12,18,27]`,citation:[12,18,27],options:[{label:"CT indicated",description:"GCS ≤12, papilledema, uncontrolled seizures, new focal deficits, severely immunocompromised with new seizures",next:"mening-abx-then-ct",urgency:"urgent"},{label:"No CT indications",description:"Alert patient, no focal deficits, no papilledema, no uncontrolled seizures",next:"mening-lp-direct"}],summary:"CT before LP only GCS<=12, papilledema, focal, seizures"},{id:"mening-abx-then-ct",type:"info",module:2,title:"Start Antibiotics → CT → LP",body:`**CRITICAL:** Start empiric antibiotics and [Dexamethasone](#/drug/dexamethasone/meningitis) BEFORE CT imaging. Do NOT delay treatment for any diagnostic test. [1,19,20,27]

Delayed antibiotics correlate with disease progression and **increased mortality**. [19,20]

**Diagnostic tradeoff (basis for treating first):** antibiotics given before LP reduce CSF culture sensitivity, but CSF PCR remains reliable for days afterward — so the diagnosis is not lost by treating first. [11,12]

After CT:
• If no mass lesion or contraindication → proceed to LP
• If mass lesion found → neurosurgical consultation; continue empiric treatment

**Blood cultures** should be drawn before antibiotics when possible (66% yield in ABM). [5]`,citation:[1,5,11,12,19,20,27],next:"mening-lp-technique",summary:"Abx + dexa BEFORE CT — never delay for diagnostics",safetyLevel:"critical"},{id:"mening-lp-direct",type:"info",module:2,title:"Proceed to Lumbar Puncture",body:`No indications for CT before LP — proceed directly.

**Start empiric antibiotics within 1 hour** of suspicion, ideally immediately after LP. [1]

If LP will be delayed for any reason, start antibiotics **first** — never wait. Antibiotics before LP reduce culture sensitivity but PCR remains reliable for days. [11,12]

**Blood cultures** should be drawn before antibiotics (66% yield in ABM). [5]`,citation:[1,5,11,12],next:"mening-lp-technique",summary:"No CT needed — LP directly, abx within 1 hour"},{id:"mening-lp-technique",type:"info",module:2,title:"Lumbar Puncture & CSF Collection",body:`[CSF Interpretation Guide](#/info/mening-csf-guide) — reference for interpreting results.

**Position:** Lateral decubitus if opening pressure measurement desired.

**Collect 4 tubes (up to 15 mL safely):** [12,14,23]
• **Tube 1:** WBC and RBC count
• **Tube 2:** Protein, glucose, lactate, PCR
• **Tube 3:** Gram stain, cultures, antigen tests, additional PCR
• **Tube 4:** WBC and RBC count (compare to Tube 1 for traumatic tap)

**Larger volumes increase sensitivity** of diagnostic tests. CSF is produced at 22 mL/hr. [14]

**Traumatic tap?** Use the [CSF Traumatic Tap Correction](#/calculator/csf-correction) calculator to determine predicted WBC from RBC contamination.

**Opening pressure:**
• Normal: <20 cm H₂O
• Elevated in bacterial meningitis; >40 cm H₂O in 39% of ABM cases [5,14]

**Pre-LP platelet floor:** Transfuse platelets before LP only if count **<20,000/µL** (AABB/ICTMG 2025, strong recommendation — restrictive threshold lowered from prior <50,000; spinal-hematoma risk near-zero above this). Never delay antibiotics for platelet correction. [26]`,citation:[5,12,14,23,26],calculatorLinks:[{id:"csf-correction",label:"CSF Traumatic Tap Correction"}],next:"mening-empiric-timing",summary:"4 tubes up to 15mL — larger volumes improve yield"},{id:"mening-empiric-timing",type:"info",module:3,title:"Time-Critical Empiric Treatment",body:`[Empiric Antimicrobial Table](#/info/mening-abx-table) — full regimens by risk category.

**Antibiotics within 1 HOUR of suspicion.** [1]

A retrospective study of 269 ABM episodes over 25 years demonstrated that delayed antibiotics correlated with **disease progression and increased mortality**. [19]

Another study of 119 ABM patients showed an **incremental association** between longer delays to antimicrobials and mortality. [20]

**For ALL suspected bacterial meningitis:**
• [Dexamethasone](#/drug/dexamethasone/meningitis) 0.15 mg/kg IV q6h × 2–4 days — give WITH or up to 15–20 min BEFORE first antibiotic dose [1,21,27]
• Add [Acyclovir](#/drug/acyclovir/encephalitis) 10 mg/kg IV q8h if ANY encephalitis features [7,29]`,citation:[1,7,19,20,21,27,29],next:"mening-risk-stratify",summary:"Delayed abx = mortality — dexa WITH or BEFORE 1st dose",safetyLevel:"critical"},{id:"mening-risk-stratify",type:"question",module:3,title:"Patient Risk Category",body:"Select based on age, immune status, and clinical context to determine empiric antimicrobial regimen. [1,24,27]",citation:[1,24,27],options:[{label:"Immunocompetent adult <50y",description:"No immunocompromise, age <50, community-acquired",next:"mening-tx-standard"},{label:"Age ≥50, pregnant, or immunocompromised",description:"Increased risk for Listeria monocytogenes",next:"mening-tx-expanded",urgency:"urgent"},{label:"Post-neurosurgical / healthcare-associated",description:"Recent neurosurgery, shunts/drains, CSF leak, basilar skull fracture",next:"mening-tx-nosocomial",urgency:"urgent"},{label:"HIV/AIDS with subacute presentation",description:"Weeks of evolving symptoms, suspected cryptococcal meningitis",next:"mening-tx-crypto",urgency:"critical"}],summary:">=50, pregnant, immunocomp = add ampicillin Listeria"},{id:"mening-tx-standard",type:"info",module:3,title:"Empiric: Immunocompetent <50y",body:`**Targets:** *S. pneumoniae* (most common), *N. meningitidis* [2]

**Regimen:**
• [Ceftriaxone](#/drug/ceftriaxone/adult meningitis) 2g IV q12h (higher dose for CNS penetration) [1,24,27]
• [Vancomycin](#/drug/vancomycin/meningitic adult) 15–20 mg/kg IV q8–12h (for cephalosporin-resistant pneumococci) [1,24,27]
• [Dexamethasone](#/drug/dexamethasone/meningitis) 0.15 mg/kg IV q6h × 2–4 days [1,21,27]

**Alternative:** [Meropenem](#/drug/meropenem/meningitis) 2g IV q8h if cephalosporin allergy or concern for multidrug-resistant organisms. [25,27]

**Add [Acyclovir](#/drug/acyclovir/encephalitis)** 10 mg/kg IV q8h if ANY encephalitis features. [7,29]`,citation:[1,2,7,21,24,25,27,29],treatment:{firstLine:{drug:"Ceftriaxone + Vancomycin + Dexamethasone",dose:"Ceftriaxone 2g; Vancomycin 15-20 mg/kg; Dexamethasone 0.15 mg/kg",route:"IV",frequency:"Ceftriaxone q12h; Vancomycin q8-12h; Dexamethasone q6h",duration:"Antibiotics 10-14 days; Dexamethasone 2-4 days",notes:"Give dexamethasone WITH or 15-20 min BEFORE first antibiotic dose"},alternative:{drug:"Meropenem + Vancomycin + Dexamethasone",dose:"Meropenem 2g; Vancomycin 15-20 mg/kg; Dexamethasone 0.15 mg/kg",route:"IV",frequency:"Meropenem q8h; Vancomycin q8-12h; Dexamethasone q6h",duration:"Antibiotics 10-14 days; Dexamethasone 2-4 days",notes:"Use if cephalosporin allergy or MDR concern"},monitoring:"Vancomycin trough levels (goal 15-20 mcg/mL); renal function; daily neuro checks"},next:"mening-blood-tests",summary:"Ceftriaxone + vanc + dexa 0.15mg/kg q6h"},{id:"mening-tx-expanded",type:"info",module:3,title:"Empiric: Listeria Coverage",body:`**Age ≥50, pregnant, or immunocompromised** patients are at increased risk for *L. monocytogenes* meningitis (mortality **17–30%**). [1,24]

Pregnant women are **10–20× more likely** to contract listerial infections. Infection during pregnancy is often devastating for the fetus. [24]

**Regimen:**
• [Ceftriaxone](#/drug/ceftriaxone/adult meningitis) 2g IV q12h [1,27]
• [Vancomycin](#/drug/vancomycin/meningitic adult) 15–20 mg/kg IV q8–12h [1,27]
• [Ampicillin](#/drug/ampicillin/adult meningitis) 2g IV q4h (Listeria coverage) [1,24,27]
• [Dexamethasone](#/drug/dexamethasone/meningitis) 0.15 mg/kg IV q6h × 2–4 days [21,27]

**Note:** [Meropenem](#/drug/meropenem/meningitis) has activity against *L. monocytogenes* — if used, ampicillin may be omitted. [1,27]

**Add [Acyclovir](#/drug/acyclovir/encephalitis)** if encephalitis features present. [7,29]`,citation:[1,7,21,24,27,29],treatment:{firstLine:{drug:"Ceftriaxone + Vancomycin + Ampicillin + Dexamethasone",dose:"Ceftriaxone 2g; Vancomycin 15-20 mg/kg; Ampicillin 2g; Dexamethasone 0.15 mg/kg",route:"IV",frequency:"Ceftriaxone q12h; Vancomycin q8-12h; Ampicillin q4h; Dexamethasone q6h",duration:"Antibiotics 14-21 days for Listeria; Dexamethasone 2-4 days",notes:"Ampicillin provides Listeria coverage; discontinue dexamethasone if Listeria confirmed"},alternative:{drug:"Meropenem + Vancomycin + Dexamethasone",dose:"Meropenem 2g; Vancomycin 15-20 mg/kg; Dexamethasone 0.15 mg/kg",route:"IV",frequency:"Meropenem q8h; Vancomycin q8-12h; Dexamethasone q6h",duration:"Antibiotics 14-21 days; Dexamethasone 2-4 days",notes:"Meropenem has Listeria activity; can omit ampicillin if meropenem used"},monitoring:"Vancomycin trough levels (goal 15-20 mcg/mL); renal function; daily neuro checks"},next:"mening-blood-tests",summary:"Add ampicillin 2g q4h — >=50, pregnant, immunocomp",safetyLevel:"warning"},{id:"mening-tx-nosocomial",type:"info",module:3,title:"Empiric: Healthcare-Associated",body:`**Risk factors:** Neurosurgical procedures, shunts/drains, CSF leaks, basilar skull fractures. [25,28]

**Common pathogens:** Gram-negative bacilli (*P. aeruginosa*, *A. baumannii*), gram-positive skin flora (*Staphylococcus* spp including MRSA). Mortality: **16–41%**. [25,28]

**Regimen:**
• [Vancomycin](#/drug/vancomycin/meningitic adult) 15–20 mg/kg IV q8–12h (MRSA coverage) [25,28]
• [Meropenem](#/drug/meropenem/meningitis) 2g IV q8h (broad gram-negative + Pseudomonas coverage) [25,28]
• OR [Cefepime](#/drug/cefepime/adult meningitis) 2g IV q8h as alternative to meropenem [25,28]

**CSF lactate** may be useful as an adjunct (IDSA 2017, weak recommendation): at a 4 mmol/L cut-off it was 88% sensitive and 98% specific in one post-neurosurgical cohort. It is NOT reliable alone: subarachnoid hemorrhage and brain injury raise CSF lactate without infection, sedatives can lower it, and a 4 mmol/L cut-off missed almost half of shunt infections. A normal lactate does not exclude infection. [28]

Consider Infectious Disease consultation for second-/third-line agents (linezolid). [25,28]`,citation:[25,28],treatment:{firstLine:{drug:"Vancomycin + Meropenem",dose:"Vancomycin 15-20 mg/kg; Meropenem 2g",route:"IV",frequency:"Vancomycin q8-12h; Meropenem q8h",duration:"10-21 days depending on source control and clinical response",notes:"Covers MRSA and Pseudomonas/gram-negatives; consult ID for complex cases"},alternative:{drug:"Vancomycin + Cefepime",dose:"Vancomycin 15-20 mg/kg; Cefepime 2g",route:"IV",frequency:"Vancomycin q8-12h; Cefepime q8h",duration:"10-21 days depending on source control and clinical response",notes:"Alternative if meropenem unavailable; good Pseudomonas coverage"},monitoring:"Vancomycin trough levels (goal 15-20 mcg/mL); renal function; repeat LP if poor response"},next:"mening-blood-tests",summary:"Post-neurosurg: vanc + cefepime/meropenem"},{id:"mening-tx-crypto",type:"info",module:3,title:"Empiric: Suspected Cryptococcal",body:`**Cryptococcal meningitis** is the 2nd highest cause of mortality in HIV/AIDS patients. *C. neoformans* causes ~1 million cases/year in HIV/AIDS, with ~600,000 annual deaths. [17]

Typically subacute: weeks of evolving headache, neck stiffness, malaise.

**Serum cryptococcal antigen (CrAg):** 99.7% sensitive, 94.1% specific — send immediately. [17]

**Empiric antifungal regimen (after ID consultation):**
• [Amphotericin B liposomal](#/drug/amphotericin-b/cryptococcal meningitis) 3–4 mg/kg/day IV [22,30]
• [Flucytosine](#/drug/flucytosine/cryptococcal meningitis) 25 mg/kg PO q6h [22,30]
• Induction × at least 2 weeks (until clinical improvement and negative CSF culture), then [Fluconazole](#/drug/fluconazole/cryptococcal meningitis) 400–800 mg/day for at least 8 weeks [30]

**ALSO give empiric bacterial coverage** (Ceftriaxone + Vancomycin + Ampicillin) until CSF results available. [1,27]

**⚠️ Do NOT give corticosteroids** — associated with worsened outcomes in cryptococcal meningitis. [1,30,31]`,citation:[1,17,21,22,27,30,31],treatment:{firstLine:{drug:"Amphotericin B liposomal + Flucytosine",dose:"Amphotericin B 3-4 mg/kg/day; Flucytosine 25 mg/kg",route:"Amphotericin B IV; Flucytosine PO",frequency:"Amphotericin B daily; Flucytosine q6h",duration:"Induction at least 2 weeks, then consolidation with Fluconazole 400-800 mg/day for at least 8 weeks",notes:"NO corticosteroids - worsened outcomes; ID consultation required"},monitoring:"Renal function and electrolytes daily (amphotericin nephrotoxicity); flucytosine levels if available; serial LPs for elevated ICP"},next:"mening-blood-tests",summary:"HIV subacute: ampho + flucytosine — check OP",safetyLevel:"critical"},{id:"mening-blood-tests",type:"info",module:4,title:"Adjunctive Blood & Serum Studies",body:`No blood test can substitute for CSF analysis. Useful adjuncts:

**Blood cultures:** Up to **66% yield** in ABM — collect before antibiotics. [5]

**Serum procalcitonin (PCT):** Most discriminating biomarker for bacterial vs viral meningitis. [10,16]
• PCT >0.25–0.5 ng/mL: **90–95% sensitivity, 98–100% specificity** for ABM [16]
• More sensitive than any CSF marker for this purpose
• Limited by availability in many EDs

**C-reactive protein (CRP):**
• CRP >37 mg/L: 85% sensitivity, 84% specificity for bacterial vs viral [10]
• Reduced utility in elderly/immunocompromised

**Serum cryptococcal antigen:** 99.7% sensitive for cryptococcal meningitis in immunocompromised patients. [17]

**CBC:** Average WBC 17,500 in ABM vs 11,096 in viral — poor discriminatory value. [10]`,citation:[5,10,16,17],next:"mening-csf-pattern"},{id:"mening-csf-pattern",type:"question",module:4,title:"CSF Results Pattern",body:`[CSF Interpretation Guide](#/info/mening-csf-guide) — detailed reference with normal values and patterns.

Compare CSF results to expected patterns. **Note:** 6% of culture-proven ABM cases lack elevated WBC, and 10% have lymphocyte-predominant differentials. Early bacterial meningitis may mimic viral patterns. [1,14]`,citation:[1,14],calculatorLinks:[{id:"csf-correction",label:"CSF Traumatic Tap Correction"}],options:[{label:"Bacterial pattern",description:"WBC >100 (neutrophils), CSF:serum glucose <0.36, protein >135, lactate >35 mg/dL",next:"mening-bacterial-mgmt",urgency:"critical"},{label:"Viral pattern",description:"WBC 5–1000 (lymphocytes), normal–mild glucose decrease, protein ~56 mg/dL",next:"mening-viral-branch"},{label:"Fungal / subacute pattern",description:"Lymphocytes, very low glucose, immunocompromised, subacute course",next:"mening-fungal-mgmt",urgency:"urgent"},{label:"Equivocal / borderline",description:"Results do not clearly fit one pattern, or early presentation",next:"mening-equivocal",urgency:"urgent"}]},{id:"mening-bacterial-mgmt",type:"info",module:4,title:"Bacterial Meningitis — Tailored Management",body:`**Continue empiric antibiotics.** Await Gram stain, culture, and PCR for pathogen identification.

**CSF Gram stain:** 60–99% sensitivity, 97–100% specificity. Sensitivity reduced after antibiotics. Negative Gram stain does NOT exclude bacterial meningitis. [5,14]

**CSF culture:** Definitive diagnosis + antibiotic sensitivities. Sensitivity reduced **>30%** if LP performed >4 hours after antibiotics. *N. meningitidis* cultures may sterilize within 2 hours of antibiotics. [14]

**CSF PCR:** Detects bacterial DNA even days after antibiotics — 87–100% sensitivity, 98–100% specificity. [12]

**CSF lactate >35.1 mg/dL:** 93% sensitivity, 97% specificity for bacterial meningitis (when obtained before antibiotics). Particularly useful in healthcare-associated infections. [11]

[Corticosteroid Guide](#/info/mening-steroid-guide) — continue dexamethasone for pneumococcal meningitis; discontinue if *Listeria* or *Cryptococcus* identified. [21][31]`,citation:[5,11,12,14,21,31],next:"mening-steroids"},{id:"mening-viral-branch",type:"question",module:4,title:"Viral CSF Pattern — Assess for Encephalitis",body:`Viral meningitis is generally self-limited with lower morbidity than bacterial. However, viral **encephalitis** (especially HSV-1) has high mortality without treatment. [6,7]

**Most common causes:** Non-polio enteroviruses (23–61%), HSV-2, arthropod-borne viruses. [6]

Assess for encephalitis features:`,citation:[6,7],options:[{label:"Encephalitis features present",description:"Focal deficits, seizures, personality changes, neuropsychiatric symptoms",next:"mening-encephalitis-tx",urgency:"critical"},{label:"Mild viral meningitis",description:"No focal deficits, symptoms controlled, nontoxic appearance",next:"mening-viral-mgmt"},{label:"Severe symptoms despite viral pattern",description:"Viral CSF but significant systemic illness or diagnostic uncertainty",next:"mening-equivocal",urgency:"urgent"}]},{id:"mening-encephalitis-tx",type:"info",module:4,title:"Viral Encephalitis Treatment",body:`**HSV-1 is the most common endemic cause** of viral encephalitis in the Western world. [7]

**[Acyclovir](#/drug/acyclovir/encephalitis) 10 mg/kg IV q8h** — continue for all suspected encephalitis. [7,29]
• In the landmark RCT (208 randomized, 69 biopsy-proven): mortality was **28% with acyclovir vs 54% with vidarabine** [7]
• Contemporary mortality with acyclovir + ICU care: **~9%** [15]

**If HSV-1 PCR negative but high clinical suspicion:**
• Continue acyclovir — false-negative PCR is possible in the first **72 hours** [29]
• Repeat PCR at **3–7 days** [29]

**MRI findings:** Temporal lobe involvement is characteristic of HSV encephalitis. [8,29]

**VZV encephalitis:** More common in immunocompromised patients. Continue acyclovir if VZV identified. [6,29]

**⚠️ Corticosteroids** are NOT indicated for viral encephalitis (unlike bacterial meningitis). Consider if autoimmune encephalitis suspected (relapse weeks after initial infection — consult neurology). [1,29]`,citation:[1,6,7,8,15,29],treatment:{firstLine:{drug:"Acyclovir",dose:"10 mg/kg",route:"IV",frequency:"q8h",duration:"14-21 days",notes:"Continue even if initial HSV PCR negative - repeat PCR at 3-7 days; NO corticosteroids for viral encephalitis"},monitoring:"Renal function (BUN/Cr) daily; ensure adequate hydration; serial neuro exams; repeat PCR if negative at 72h"},next:"mening-dispo"},{id:"mening-viral-mgmt",type:"info",module:4,title:"Viral Meningitis Management",body:`Viral meningitis is generally **self-limited** with lower mortality and fewer long-term complications than bacterial causes. [6]

**Management:**
• Supportive care: IV fluids, antiemetics, analgesics
• No directed antiviral therapy has proven to affect outcomes for most viral causes [6]

**Important caveats:**
• Early bacterial meningitis may mimic viral patterns — 25% of *L. monocytogenes* cases have normal or near-normal CSF [1]
• If ANY diagnostic uncertainty, continue empiric antibiotics and admit [14]
• Patients with severe symptoms (refractory headache, persistent vomiting) may still require admission even with viral etiology

**Disposition:** Some low-risk patients may be appropriate for discharge. See disposition criteria. [23]`,citation:[1,6,14,23],next:"mening-dispo"},{id:"mening-fungal-mgmt",type:"info",module:4,title:"Fungal Meningitis Management",body:`Fungal meningitis is primarily a disease of **immunocompromised** populations. Most cases present **subacutely** with weeks of evolving symptoms. [8]

**Most common cause:** *Cryptococcus neoformans* (~1 million cases/year in HIV/AIDS). [17]

Other causes: *Histoplasma*, *Coccidioides*, *Candida* species.

**Treatment (requires ID consultation):**
• **Induction (at least 2 weeks, until clinical improvement and negative CSF culture):** [Amphotericin B liposomal](#/drug/amphotericin-b/cryptococcal meningitis) 3–4 mg/kg/day IV + [Flucytosine](#/drug/flucytosine/cryptococcal meningitis) 25 mg/kg PO q6h [22,30]
• **Consolidation:** [Fluconazole](#/drug/fluconazole/cryptococcal meningitis) 400–800 mg/day PO for at least 8 weeks [30]

**⚠️ Do NOT give corticosteroids** — dexamethasone is associated with **worsened outcomes** in cryptococcal and listerial meningitis. Discontinue immediately if either pathogen identified. [1,21,30,31]`,citation:[1,8,17,21,22,30,31],treatment:{firstLine:{drug:"Amphotericin B liposomal + Flucytosine",dose:"Amphotericin B 3-4 mg/kg/day; Flucytosine 25 mg/kg",route:"Amphotericin B IV; Flucytosine PO",frequency:"Amphotericin B daily; Flucytosine q6h",duration:"Induction at least 2 weeks, then consolidation with Fluconazole 400-800 mg/day PO for at least 8 weeks",notes:"ID consultation required; NO corticosteroids - discontinue if started empirically"},monitoring:"Renal function and electrolytes daily; flucytosine levels if available; serial LPs for elevated ICP management"},next:"mening-dispo"},{id:"mening-equivocal",type:"info",module:4,title:"Equivocal CSF Results",body:`**When in doubt, treat as bacterial meningitis.**

**Key pitfalls with equivocal CSF:**
• **6%** of culture-proven ABM cases have NO elevated WBC count [1,14]
• **10%** of ABM cases have lymphocyte-predominant (not neutrophil) differentials [1,14]
• **25%** of *L. monocytogenes* cases have normal or near-normal CSF findings [1]
• Early in disease course, bacterial patterns may be incomplete
• Prior antibiotic administration alters CSF findings

**Management:**
• Continue full empiric antibiotic regimen
• Continue [Dexamethasone](#/drug/dexamethasone/meningitis) pending pathogen identification [21]
• Admit for monitoring and repeat assessment
• Await cultures, PCR, and repeat CSF if needed

**CSF lactate >35.1 mg/dL** favors bacterial cause (93% sensitivity, 97% specificity pre-antibiotics). [11]
**Serum PCT >0.25–0.5 ng/mL** strongly favors bacterial etiology (90–95% sensitivity). [16]`,citation:[1,11,14,16,21],next:"mening-steroids"},{id:"mening-steroids",type:"info",module:5,title:"Adjunctive Corticosteroids",body:`[Corticosteroid Guide](#/info/mening-steroid-guide) — detailed evidence and dosing.

**[Dexamethasone](#/drug/dexamethasone/meningitis) 0.15 mg/kg IV q6h × 2–4 days** [1,21,27]

Give WITH or up to **15–20 minutes BEFORE** first antibiotic dose. [1,27]

**Evidence (Cochrane 2015, 25 studies, 4121 patients):**
• Overall ABM: nonsignificant mortality reduction (17.8% vs 19.9%) [21]
• **Pneumococcal meningitis:** mortality reduced (RR 0.84, 95% CI 0.72-0.98) [21]
• **High-income countries:** reduced hearing loss and short-term neurological sequelae; no benefit shown in low-income countries [21]
• **TB meningitis:** corticosteroids reduced mortality by ~25% at 18 months [21]

**⚠️ STOP corticosteroids if pathogen is NOT *S. pneumoniae* or *M. tuberculosis*:**
• *L. monocytogenes:* nonsignificant trend toward **worse outcomes** with corticosteroids [21]
• *C. neoformans:* corticosteroids associated with **worsened outcomes** [1]

[Postexposure Prophylaxis Guide](#/info/mening-pep-guide) — regimens for contacts of *N. meningitidis* and *H. influenzae*.`,citation:[1,21,27],treatment:{firstLine:{drug:"Dexamethasone",dose:"0.15 mg/kg (max 10 mg)",route:"IV",frequency:"q6h",duration:"2-4 days",notes:"Give WITH or 15-20 min BEFORE first antibiotic; STOP if Listeria or Cryptococcus identified"},monitoring:"Blood glucose (steroid-induced hyperglycemia); GI bleeding risk; reassess when pathogen identified"},next:"mening-dispo",summary:"Dexa q6h 2-4d — STOP if Listeria or Crypto",safetyLevel:"warning"},{id:"mening-dispo",type:"question",module:5,title:"Disposition",body:`[Disposition Criteria](#/info/mening-dispo-criteria) — discharge vs ward vs ICU criteria.

Most patients with meningitis and encephalitis will be admitted. Determine appropriate level of care: [1,23]`,citation:[1,23],options:[{label:"Discharge — low-risk viral meningitis",description:"Nontoxic, symptoms controlled, reliable follow-up, meets all discharge criteria",next:"mening-discharge"},{label:"Medical ward admission",description:"Stable vitals, alert, continued IV antibiotics pending results",next:"mening-ward",urgency:"urgent"},{label:"ICU admission",description:"GCS ≤8, hemodynamic instability, seizures, severe encephalitis",next:"mening-icu",urgency:"critical"}]},{id:"mening-discharge",type:"result",module:5,title:"Discharge — Low-Risk Viral Meningitis",body:`**Discharge criteria (extrapolated from pediatric data, use clinical judgment):** [23]
• Nontoxic clinical appearance
• Normal serum WBC count
• Mild CSF pleocytosis only
• Negative CSF Gram stain
• Adequate symptom control (headache, nausea, vomiting)
• Reliable support system and follow-up capability

**Return precautions — discuss thoroughly:**
• Worsening headache
• Vomiting
• Confusion or behavioral changes
• Seizures
• Fever >38.5°C
• Neck stiffness worsening

**Follow-up:** Primary care within **3 days** for reassessment. [23]

[Discharge Instructions](#/info/meningitis-discharge) — shareable patient handout`,recommendation:"Outpatient management of low-risk viral meningitis with strict return precautions and 3-day follow-up. Review [Discharge Instructions](#/info/meningitis-discharge) with patient.",confidence:"consider",citation:[23]},{id:"mening-ward",type:"result",module:5,title:"Medical Ward Admission",body:`**Indications:**
• Alert enough to maintain airway
• Stable vital signs
• Not receiving titratable medications
• Does not require close neurological monitoring

**Ward management:**
• Continue IV antibiotics pending CSF analysis results
• Tailor antimicrobial therapy once causative agent identified
• Continue dexamethasone if bacterial meningitis suspected (discontinue if not *S. pneumoniae* or TB) [1,21,27]
• Patients with viral meningitis who have severe symptoms (refractory headache, persistent vomiting) should be admitted for symptom management
• Serial neurological assessments`,recommendation:"Ward admission for IV antibiotics, neurological monitoring, and tailored therapy based on CSF results",confidence:"recommended",citation:[1,21,27]},{id:"mening-icu",type:"result",module:5,title:"ICU Admission",body:`**Indications:**
• GCS score ≤8 — consider advanced airway management [8]
• Hemodynamic instability requiring vasopressors
• Seizure activity or focal neurological deficits
• All cases of **severe encephalitis** [29]
• Rapidly declining level of consciousness

**ICU capabilities required:**
• Continuous electroencephalographic (EEG) monitoring
• Intracranial pressure (ICP) monitoring capability
• Frequent neurological reassessment
• Advanced airway management
• Titratable IV medications

**⚠️ Osmotic agents and therapeutic hypothermia** are NOT recommended — studies stopped early due to concerns for increased mortality in treatment groups. [1]`,recommendation:"ICU admission for continuous neurological monitoring, possible advanced airway, and aggressive treatment with specialist involvement",confidence:"definitive",citation:[1,8,29]}],c=a.length,d=["Recognition","Workup","Empiric Treatment","CSF & Tailored Therapy","Disposition"],e=[{num:1,text:"van de Beek D, Cabellos C, Dzupova O, et al. ESCMID guideline: diagnosis and treatment of acute bacterial meningitis. Clin Microbiol Infect. 2016;22(Suppl 3):S37-S62. doi:10.1016/j.cmi.2016.01.007. PMID 27062097."},{num:2,text:"Brouwer MC, van de Beek D. Epidemiology of community-acquired bacterial meningitis. Curr Opin Infect Dis. 2018;31(1):78-84. doi:10.1097/QCO.0000000000000417. PMID 29176349."},{num:3,text:"Durand ML, Calderwood SB, Weber DJ, et al. Acute bacterial meningitis in adults. A review of 493 episodes. N Engl J Med. 1993;328(1):21-28. doi:10.1056/NEJM199301073280104. PMID 8416268."},{num:4,text:"Bijlsma MW, Brouwer MC, Kasanmoentalib ES, et al. Community-acquired bacterial meningitis in adults in the Netherlands, 2006-14: a prospective cohort study. Lancet Infect Dis. 2016;16(3):339-347. doi:10.1016/S1473-3099(15)00430-2. PMID 26652862."},{num:5,text:"van de Beek D, de Gans J, Spanjaard L, et al. Clinical features and prognostic factors in adults with bacterial meningitis. N Engl J Med. 2004;351(18):1849-1859. doi:10.1056/NEJMoa040845. PMID 15509818."},{num:6,text:"Wright WF, Pinto CN, Palisoc K, Baghli S. Viral (aseptic) meningitis: a review. J Neurol Sci. 2019;398:176-183. doi:10.1016/j.jns.2019.01.050. PMID 30731305."},{num:7,text:"Whitley RJ, Alford CA, Hirsch MS, et al. Vidarabine versus acyclovir therapy in herpes simplex encephalitis. N Engl J Med. 1986;314(3):144-149. doi:10.1056/NEJM198601163140303. PMID 3001520."},{num:8,text:"Venkatesan A, Tunkel AR, Bloch KC, et al. Case definitions, diagnostic algorithms, and priorities in encephalitis: consensus statement of the International Encephalitis Consortium. Clin Infect Dis. 2013;57(8):1114-1128. doi:10.1093/cid/cit458. PMID 23861361."},{num:9,text:"Attia J, Hatala R, Cook DJ, Wong JG. The rational clinical examination. Does this adult patient have acute meningitis? JAMA. 1999;282(2):175-181. doi:10.1001/jama.282.2.175. PMID 10411200."},{num:10,text:"Julián-Jiménez A, Morales-Casado MI. Usefulness of blood and cerebrospinal fluid laboratory testing to predict bacterial meningitis in the emergency department. Neurologia (Engl Ed). 2019;34(2):105-113. doi:10.1016/j.nrl.2016.05.009. PMID 27469578."},{num:11,text:"Sakushima K, Hayashino Y, Kawaguchi T, et al. Diagnostic accuracy of cerebrospinal fluid lactate for differentiating bacterial meningitis from aseptic meningitis: a meta-analysis. J Infect. 2011;62(4):255-262. doi:10.1016/j.jinf.2011.02.010. PMID 21382412."},{num:12,text:"McGill F, Heyderman RS, Michael BD, et al. The UK joint specialist societies guideline on the diagnosis and management of acute meningitis and meningococcal sepsis in immunocompetent adults. J Infect. 2016;72(4):405-438. doi:10.1016/j.jinf.2016.01.007. PMID 26845731. (Corrigendum: J Infect. 2016;72(6):768-769.)"},{num:13,text:"Nakao JH, Jafri FN, Shah K, Newman DH. Jolt accentuation of headache and other clinical signs: poor predictors of meningitis in adults. Am J Emerg Med. 2014;32(1):24-28. doi:10.1016/j.ajem.2013.09.012. PMID 24139448."},{num:14,text:"Costerus JM, Brouwer MC, Bijlsma MW, van de Beek D. Community-acquired bacterial meningitis. Curr Opin Infect Dis. 2017;30(1):135-141. doi:10.1097/QCO.0000000000000335. PMID 27828810."},{num:15,text:"George BP, Schneider EB, Venkatesan A. Encephalitis hospitalization rates and inpatient mortality in the United States, 2000-2010. PLoS One. 2014;9(9):e104169. doi:10.1371/journal.pone.0104169. PMID 25192177."},{num:16,text:"Vikse J, Henry BM, Roy J, et al. The role of serum procalcitonin in the diagnosis of bacterial meningitis in adults: a systematic review and meta-analysis. Int J Infect Dis. 2015;38:68-76. doi:10.1016/j.ijid.2015.07.011. PMID 26188130."},{num:17,text:"Temfack E, Rim JJB, Spijker R, et al. Cryptococcal antigen in serum and cerebrospinal fluid for detecting cryptococcal meningitis in adults living with HIV: systematic review and meta-analysis of diagnostic test accuracy studies. Clin Infect Dis. 2021;72(7):1268-1278. doi:10.1093/cid/ciaa1243. PMID 32829406."},{num:18,text:"Costerus JM, Brouwer MC, Sprengers MES, et al. Cranial computed tomography, lumbar puncture, and clinical deterioration in bacterial meningitis: a nationwide cohort study. Clin Infect Dis. 2018;67(6):920-926. doi:10.1093/cid/ciy200. PMID 29522090."},{num:19,text:"Aronin SI, Peduzzi P, Quagliarello VJ. Community-acquired bacterial meningitis: risk stratification for adverse clinical outcome and effect of antibiotic timing. Ann Intern Med. 1998;129(11):862-869. doi:10.7326/0003-4819-129-11_part_1-199812010-00004. PMID 9867727."},{num:20,text:"Proulx N, Fréchette D, Toye B, et al. Delays in the administration of antibiotics are associated with mortality from adult acute bacterial meningitis. QJM. 2005;98(4):291-298. doi:10.1093/qjmed/hci047. PMID 15760921."},{num:21,text:"Brouwer MC, McIntyre P, Prasad K, van de Beek D. Corticosteroids for acute bacterial meningitis. Cochrane Database Syst Rev. 2015;2015(9):CD004405. doi:10.1002/14651858.CD004405.pub5. PMID 26362566."},{num:22,text:"Tenforde MW, Shapiro AE, Rouse B, et al. Treatment for HIV-associated cryptococcal meningitis. Cochrane Database Syst Rev. 2018;7(7):CD005647. doi:10.1002/14651858.CD005647.pub3. PMID 30045416."},{num:23,text:"Nigrovic LE, Kuppermann N, Macias CG, et al. Clinical prediction rule for identifying children with cerebrospinal fluid pleocytosis at very low risk of bacterial meningitis. JAMA. 2007;297(1):52-60. doi:10.1001/jama.297.1.52. PMID 17200475."},{num:24,text:"Hasbun R. Update and advances in community acquired bacterial meningitis. Curr Opin Infect Dis. 2019;32(3):233-238. doi:10.1097/QCO.0000000000000543. PMID 31021955."},{num:25,text:"Bardak-Ozcem S, Sipahi OR. An updated approach to healthcare-associated meningitis. Expert Rev Anti Infect Ther. 2014;12(3):333-342. doi:10.1586/14787210.2014.890049. PMID 24512210."},{num:26,text:"Metcalf RA, Nahirniak S, Guyatt G, et al. Platelet transfusion: 2025 AABB and ICTMG international clinical practice guidelines. JAMA. 2025;334(7):606-617. doi:10.1001/jama.2025.7529. PMID 40440268. Recommendation 1.3: pre-lumbar-puncture platelet transfusion threshold <20,000/uL (strong recommendation, moderate-certainty evidence)."},{num:27,text:"Tunkel AR, Hartman BJ, Kaplan SL, et al. Practice guidelines for the management of bacterial meningitis. Clin Infect Dis. 2004;39(9):1267-1284. doi:10.1086/425368. PMID 15494903. (IDSA — source for empiric agent selection, adult IV dosing, and CT-before-LP criteria.)"},{num:28,text:"Tunkel AR, Hasbun R, Bhimraj A, et al. 2017 Infectious Diseases Society of America's clinical practice guidelines for healthcare-associated ventriculitis and meningitis. Clin Infect Dis. 2017;64(6):e34-e65. doi:10.1093/cid/ciw861. PMID 28203777."},{num:29,text:"Tunkel AR, Glaser CA, Bloch KC, et al. The management of encephalitis: clinical practice guidelines by the Infectious Diseases Society of America. Clin Infect Dis. 2008;47(3):303-327. doi:10.1086/589747. PMID 18582201."},{num:30,text:"Perfect JR, Dismukes WE, Dromer F, et al. Clinical practice guidelines for the management of cryptococcal disease: 2010 update by the Infectious Diseases Society of America. Clin Infect Dis. 2010;50(3):291-322. doi:10.1086/649858. PMID 20047480."},{num:31,text:"Beardsley J, Wolbers M, Kibengo FM, et al. Adjunctive Dexamethasone in HIV-Associated Cryptococcal Meningitis (CryptoDex). N Engl J Med. 2016;374(6):542-554. doi:10.1056/NEJMoa1509024. PMID 26863355."}];export{c as MENINGITIS_NODE_COUNT,a as MENINGITIS_NODES,d as MENINGITIS_MODULE_LABELS,b as MENINGITIS_CRITICAL_ACTIONS,e as MENINGITIS_CITATIONS};
