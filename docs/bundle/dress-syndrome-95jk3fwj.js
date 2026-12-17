import"./shared-948kd5gs.js";var e=[{id:"dress-start",type:"question",module:1,title:"DRESS: New Drug, Fever and Spreading Rash?",body:`DRESS (drug reaction with eosinophilia and systemic symptoms) is a delayed drug hypersensitivity with fever, rash and internal organ involvement. It starts a median 22 days after the drug was started (IQR 17 to 31 days in RegiSCAR); reviews give 2 to 6 weeks, or 2 to 8 weeks. Ask about every new drug in that window. [2,3]

First rule out the look-alike that kills fastest: mucosal erosions, blisters, skin pain or a positive Nikolsky sign point to SJS/TEN. [3]

[Steps](#/info/dress-steps) | [Culprit drugs](#/info/dress-culprits) | [RegiSCAR criteria](#/info/dress-regiscar)`,citation:[2,3],options:[{label:"New drug in the last 2 to 8 weeks + fever + spreading rash (suspected DRESS)",next:"dress-recognize"},{label:"Mucosal erosions, blisters, skin pain or Nikolsky positive",next:"dress-differential",urgency:"critical"},{label:"Not sure what this is",next:"dress-differential"}],calculatorLinks:[{id:"sjs-ten",label:"SJS/TEN consult",kind:"tree"}],safetyLevel:"critical",summary:"Drug started 2 to 8 weeks ago plus fever plus rash: think DRESS; mucosal erosions or blisters: think SJS/TEN."},{id:"dress-recognize",type:"info",module:1,title:"DRESS: Recognize It (Features, Latency, Culprits, RegiSCAR)",body:`LATENCY: median 22 days (IQR 17 to 31) in RegiSCAR; 2 to 6 weeks in reviews. [2,3]

FEATURES in 117 validated RegiSCAR cases: eosinophilia 95%, visceral involvement 91%, fever 90%, atypical lymphocytes 67%, mucosal involvement 56%, lymphadenopathy 54%. Facial edema, a widespread rash and liver involvement are common. [2]

CULPRITS in RegiSCAR: antiepileptics 35%, allopurinol 18%, antimicrobial sulfonamides plus dapsone 12%, other antibiotics 11%. Carbamazepine was the most reported drug in one literature review. [2,4] [Culprit list](#/info/dress-culprits)

REGISCAR SCORE BANDS: under 2 no case, 2 to 3 possible, 4 to 5 probable, 6 or more definite. [2] [Criteria](#/info/dress-regiscar)

MORTALITY: about 10% in older reviews, most often from fulminant hepatitis; 2 of 117 died in the acute phase of RegiSCAR. [2,3]

Mucosal involvement does not exclude DRESS (56%), but erosions, blisters or skin pain mean SJS/TEN must be excluded. [2,3] [Differential](#/tree/dress-syndrome/node/dress-differential)`,citation:[2,3,4],next:"dress-workup",summary:"Latency about 3 weeks; fever, rash, eosinophilia, organ involvement; antiepileptics, allopurinol, sulfonamides."},{id:"dress-workup",type:"info",module:2,title:"DRESS: Baseline Labs to Stage Organ Involvement",body:`Send baseline labs to find and stage organ involvement (expert practice; the consensus does not fix a panel): [1,3]
• CBC with differential (eosinophils, atypical lymphocytes)
• CMP including liver tests and creatinine
• Urinalysis
• Lipase
• Troponin and ECG
• TSH baseline

HHV-6 testing is optional; its role is debated. [1]

Liver, kidney and blood involvement drive severity and the steroid decision. Repeat labs, because organ injury can appear or worsen after the drug is stopped. [1,3]`,citation:[1,3],next:"dress-severity",summary:"CBC with differential, CMP and LFTs, creatinine, UA, lipase, troponin, ECG, TSH."},{id:"dress-severity",type:"question",module:2,title:"DRESS: How Severe Is It?",body:`The Delphi consensus grades severity to choose treatment. SEVERE means significant liver, kidney or hematologic involvement, or any other organ damage. [1]

Stop the culprit in every grade. Pick the grade after the baseline labs.`,citation:[1],options:[{label:"Mild: skin and systemic features, no organ involvement",next:"dress-mild"},{label:"Moderate: some organ involvement, not meeting severe",next:"dress-moderate"},{label:"Severe: significant liver, kidney or hematologic involvement, or other organ damage",next:"dress-severe",urgency:"critical"}],summary:"Severe = significant liver, kidney or blood involvement or any other organ damage."},{id:"dress-mild",type:"info",module:3,title:"DRESS Mild: Stop the Culprit and Topical Steroids",body:`1) STOP the culprit and all non-essential drugs started in the suspect window. Record the allergy and avoid the same class. [1]

2) Very-high-potency topical corticosteroids, tapered over 6 weeks to 3 months. [1]

3) Outpatient care only if there is no organ involvement and follow-up is reliable. Repeat labs, because DRESS can progress after the drug is stopped.  (editor guidance) [1,3]

[Follow-up](#/tree/dress-syndrome/node/dress-followup)`,citation:[1],recommendation:"Mild DRESS: stop the culprit; very-high-potency topical steroids tapered over 6 weeks to 3 months; outpatient only with no organ involvement and reliable follow-up.",treatment:{firstLine:{drug:"Very-high-potency topical corticosteroid",dose:"Per product and dermatology; the consensus gives no dose",route:"Topical",frequency:"Per dermatology",duration:"Taper over 6 weeks to 3 months",notes:"Stop the culprit first."},monitoring:"Repeat CBC, liver tests and creatinine; watch for flare as the taper proceeds."},confidence:"recommended",next:"dress-followup"},{id:"dress-moderate",type:"info",module:3,title:"DRESS Moderate: Stop the Culprit, Topical Steroids, Consider Systemic",body:`1) STOP the culprit and all non-essential drugs started in the suspect window. Record the allergy and avoid the same class. [1]

2) Topical corticosteroids; systemic glucocorticoids can be considered. [1]

3) Taper over 6 weeks to 3 months. Dose per dermatology or the inpatient team; the consensus gives no dose. [1]

4) Admit, or arrange close follow-up with repeat labs. Move to the severe pathway if liver, kidney, blood or other organ damage appears. [1] [Severe pathway](#/tree/dress-syndrome/node/dress-severe)

[Follow-up](#/tree/dress-syndrome/node/dress-followup)`,citation:[1],recommendation:"Moderate DRESS: stop the culprit; topical steroids; systemic glucocorticoids can be considered; taper over 6 weeks to 3 months; admit or close follow-up.",treatment:{firstLine:{drug:"Topical corticosteroid; systemic glucocorticoid can be considered",dose:"Dose per dermatology or inpatient team; the consensus gives no dose",route:"Topical / systemic",frequency:"Per team",duration:"Taper over 6 weeks to 3 months",notes:"Stop the culprit first."},monitoring:"Repeat labs; escalate to the severe pathway if organ damage appears."},confidence:"recommended",next:"dress-followup"},{id:"dress-severe",type:"info",module:3,title:"DRESS Steroid Treatment and Slow Taper (Severe DRESS)",body:`1) ADMIT. Use ICU for fulminant hepatitis, myocarditis or renal failure. [1,3]

2) STOP the culprit and all non-essential drugs started in the suspect window. Record the allergy and avoid the same class. [1]

3) START systemic glucocorticoids (the consensus recommends them in all severe cases). Dose per dermatology or the inpatient team; the consensus gives no dose. [1]

4) TAPER SLOWLY OVER 3 TO 6 MONTHS. DRESS flares as the dose drops: about 10 to 15% relapse overall, and 38% (8 of 21) in one series. Do not stop early or taper over days like a routine steroid burst. Flares can occur weeks after the drug is withdrawn. [1,5]

5) REFRACTORY OR STEROID-DEPENDENT (all "can be considered", low-grade evidence, dermatology-led): cyclosporine (3 to 5 mg/kg divided BID, then tapered; about a 14 day course in one series), IVIG (toxicity reported when used without steroids), or anti-IL-5 therapy (mepolizumab, benralizumab; case series). [1,5]

6) WATCH for CMV or HHV reactivation. With a high CMV load, ganciclovir or valganciclovir can be considered. [1]

[Follow-up](#/tree/dress-syndrome/node/dress-followup)`,citation:[1,3,5],recommendation:"Severe DRESS: admit; stop the culprit; systemic glucocorticoids in all; taper slowly over 3 to 6 months because DRESS flares as the dose drops; steroid-sparing agents are dermatology-led.",treatment:{firstLine:{drug:"Systemic glucocorticoid",dose:"Dose per dermatology or inpatient team; the consensus gives no dose",route:"Systemic",frequency:"Per team",duration:"Taper over 3 to 6 months",notes:"Do not taper over days; flares occur as the dose drops."},alternative:{drug:"Cyclosporine, IVIG (with steroids) or anti-IL-5 (mepolizumab, benralizumab)",dose:"Cyclosporine 3 to 5 mg/kg divided BID, then tapered; about a 14 day course (one series)",route:"Per agent",frequency:"Per agent",duration:"Per dermatology",notes:"Refractory or steroid-dependent only; low-grade evidence."},monitoring:"Daily labs while inpatient; CMV load if rising or refractory; flare watch during the whole taper."},confidence:"recommended",safetyLevel:"critical",next:"dress-followup"},{id:"dress-differential",type:"info",module:4,title:"DRESS Differential: SJS/TEN, AGEP, Viral Exanthem and Others",body:`Differential guidance (not a diagnostic rule). [3]
• SJS/TEN: mucosal erosions, blisters, skin pain, Nikolsky positive; shorter latency. If present, go to [SJS/TEN](#/tree/sjs-ten).
• AGEP: acute pustular eruption after a drug.
• Viral exanthem: rash with fever and mild lab changes.
• Hypereosinophilic syndrome and lymphoma: eosinophilia or adenopathy without a drug trigger.

DRESS vs SJS/TEN: latency about 2 to 8 weeks vs usually shorter; mucosa involved in 56% of DRESS but erosive in SJS/TEN; eosinophilia in 95% of DRESS (RegiSCAR); organ involvement 91% of DRESS vs less prominent in SJS/TEN. [2,3]

If unsure and the patient has blisters or mucosal erosions, treat as SJS/TEN until dermatology says otherwise. If the picture fits DRESS, [recognize it](`+"#/tree/dress-syndrome/node/dress-recognize).",citation:[2,3],next:"dress-recognize",safetyLevel:"critical",summary:"SJS/TEN has erosive mucosa, blisters, skin pain; DRESS has eosinophilia and organ involvement."},{id:"dress-followup",type:"info",module:5,title:"DRESS Follow-up: Autoimmune Sequelae and Drug Avoidance",body:`• Visits monthly from month 1 through month 6. [1]
• Screen thyroid function and autoantibodies; thyroiditis and type 1 diabetes can appear months to about 3 years later. [1]
• Offer psychological support. [1]
• Record the culprit as an allergy and avoid it (and its class). [1]
• Relapse can occur on taper or weeks after withdrawal; return for fever, rash or organ symptoms. [1]`,citation:[1],next:"dress-disposition",summary:"Monthly visits to month 6, thyroid and autoantibody screening, allergy label."},{id:"dress-disposition",type:"result",module:5,title:"DRESS Disposition: Admit or Discharge",body:`ADMIT: severe DRESS (liver, kidney, hematologic or other organ damage); ICU for fulminant hepatitis, myocarditis or renal failure. [1,3]

DISCHARGE only with mild disease, no organ involvement, repeat labs arranged and reliable follow-up. Moderate disease: admit or arrange close follow-up (editor guidance; the consensus does not fix disposition).

Return precautions: fever, spreading rash, blisters or mouth sores, yellow eyes, dark urine, chest pain or palpitations. [Do NOT list](#/info/dress-syndrome-stop)`,citation:[1,3],recommendation:"Admit severe DRESS; discharge only mild disease with no organ involvement and reliable follow-up; give return precautions.",confidence:"recommended"}],t=["Recognize","Workup & Severity","Treatment","Differential","Follow-up & Disposition"],o=[{text:"Stop the culprit drug and all non-essential drugs started in the suspect window.",nodeId:"dress-mild"},{text:"Severe DRESS: systemic glucocorticoids, then a slow 3 to 6 month taper; DRESS flares as the dose drops.",nodeId:"dress-severe"},{text:"Check for mucosal involvement and blisters: SJS/TEN overlap.",nodeId:"dress-differential"}],i=[{num:1,text:"Brüggen MC, Walsh S, Ameri MM, et al. Management of Adult Patients With Drug Reaction With Eosinophilia and Systemic Symptoms: A Delphi-Based International Consensus. JAMA Dermatol. 2024;160(1):37-44. doi:10.1001/jamadermatol.2023.4450"},{num:2,text:"Kardaun SH, Sekula P, Valeyrie-Allanore L, et al. Drug reaction with eosinophilia and systemic symptoms (DRESS): an original multisystem adverse drug reaction. Results from the prospective RegiSCAR study. Br J Dermatol. 2013;169(5):1071-1080. doi:10.1111/bjd.12501"},{num:3,text:"Husain Z, Reddy BY, Schwartz RA. DRESS syndrome: Part I. Clinical perspectives. J Am Acad Dermatol. 2013;68(5):693.e1-14. doi:10.1016/j.jaad.2013.01.033"},{num:4,text:"Cacoub P, Musette P, Descamps V, et al. The DRESS syndrome: a literature review. Am J Med. 2011;124(7):588-597. doi:10.1016/j.amjmed.2011.01.017"},{num:5,text:"Nguyen E, Yanes D, Imadojemu S, Kroshinsky D. Evaluation of Cyclosporine for the Treatment of DRESS Syndrome. JAMA Dermatol. 2020;156(6):704-706. doi:10.1001/jamadermatol.2020.0048"}];export{e as DRESS_SYNDROME_NODES,t as DRESS_SYNDROME_MODULE_LABELS,o as DRESS_SYNDROME_CRITICAL_ACTIONS,i as DRESS_SYNDROME_CITATIONS};
