import"./shared-qab3xfew.js";var i=[{text:"Look for anaphylaxis before treating the hives; if present, give IM epinephrine first",nodeId:"urt-start"},{text:"First line is a second-generation H1 antihistamine, not diphenhydramine or hydroxyzine",nodeId:"urt-treat"},{text:"A wheal that lasts over 24 hours, hurts or bruises is not simple urticaria",nodeId:"urt-mimic"}],e=[{id:"urt-start",type:"info",module:1,title:"Hives: Look for Anaphylaxis First",body:`[Urticaria Steps Summary](#/info/urticaria-steps)

**Check before anything else** [2]

• Airway: throat or tongue swelling, hoarse voice, stridor
• Breathing: wheeze, dyspnea, hypoxemia
• Circulation: hypotension, syncope, collapse
• Gut: severe cramping or repeated vomiting

**Any of these with hives is likely anaphylaxis.** [2] Treat it now: [Anaphylaxis](#/tree/anaphylaxis). Criteria: [Anaphylaxis Criteria](#/calculator/anaphylaxis-criteria).

Hypotension, bronchospasm or laryngeal signs after a likely allergen count even with no skin findings. [2]`,citation:[1,2],next:"urt-airway",summary:"Hives with airway, breathing, blood pressure or gut signs is anaphylaxis: epinephrine first",safetyLevel:"critical"},{id:"urt-airway",type:"question",module:1,title:"What comes with the wheals?",body:"A wheal is a raised, itchy swelling with surrounding redness that goes away, usually within 30 minutes to 24 hours. Angioedema is deeper swelling that can take up to 72 hours to resolve. [1]",citation:[1,2],options:[{label:"Signs of anaphylaxis",description:"Airway, breathing, blood pressure or severe gut signs",next:"urt-escalate",urgency:"critical"},{label:"Swelling without any wheals",description:"Lip, tongue, face or bowel swelling alone",next:"urt-escalate",urgency:"urgent"},{label:"Wheals, with or without swelling",description:"Vital signs and airway normal",next:"urt-mimic"}],summary:"Anaphylaxis or swelling without wheals leaves this pathway"},{id:"urt-escalate",type:"result",module:1,title:"Anaphylaxis or Angioedema Alone",body:`**Anaphylaxis** [2]

• IM epinephrine first; dosing is in [Anaphylaxis](#/tree/anaphylaxis)
• Antihistamines and steroids do not replace epinephrine

**Swelling without wheals** [1]

• Think bradykinin: ACE inhibitor, hereditary or acquired C1 inhibitor deficiency
• Follow [Angioedema](#/tree/angioedema)

**Suspected meat allergy:** [Alpha-gal Syndrome](#/tree/alpha-gal-syndrome).`,recommendation:"Treat as anaphylaxis with IM epinephrine, or work up angioedema without wheals on its own pathway.",citation:[1,2],confidence:"definitive",safetyLevel:"critical"},{id:"urt-mimic",type:"question",module:2,title:"Do the lesions behave like urticaria?",body:`Ask how long one spot lasts. [1]

Bring up photos on the phone; wheals are often gone by the time you look. [1]`,citation:[1,4],options:[{label:"Itchy wheals that move and clear within a day",description:"Typical acute urticaria",next:"urt-history"},{label:"One spot lasts over 24 hours, hurts, burns or does not blanch",description:"Possible urticarial vasculitis",next:"urt-vasculitis",urgency:"urgent"},{label:"Joint pain or fever after a new drug, or blisters, mucosal sores or skin pain",description:"Serum sickness-like reaction or drug eruption",next:"urt-drug",urgency:"urgent"}],summary:"Ask how long one wheal lasts; over 24 hours or painful means look for another cause"},{id:"urt-vasculitis",type:"result",module:2,title:"Possible Urticarial Vasculitis",body:`**Clues** [1][4]

• Each wheal lasts more than 24 hours
• Partly or fully non-blanching
• Joint pain or other organ involvement

**Order** [1][4]

• ESR or CRP
• Complement levels, including C3 and C4 (low in the hypocomplementemic form)
• Look for other organ involvement

The diagnosis needs a skin biopsy. [1]`,recommendation:"Do not label this simple urticaria. Check for organ involvement and arrange dermatology or rheumatology for skin biopsy.",citation:[1,4],confidence:"recommended",safetyLevel:"warning",next:"urt-dispo"},{id:"urt-drug",type:"result",module:2,title:"Drug Reaction: Serum Sickness-Like or Severe Eruption",body:`**Blisters, mucosal erosions or skin pain** are not urticaria. See [SJS/TEN](#/tree/sjs-ten).

**Fever, facial edema or organ involvement on a newer drug:** see [DRESS](#/tree/dress-syndrome).

**Serum sickness-like reaction** [5][6]

• Urticarial rash with joint pain, sometimes fever, swelling or gut symptoms
• Mostly described in children, often on amoxicillin
• Viral illness can look the same
• Stop the suspected drug and refer to allergy before anyone labels a lifelong allergy`,recommendation:"Stop the suspected drug. Rule out SJS/TEN and DRESS, and refer a suspected serum sickness-like reaction to allergy for testing.",citation:[5,6],confidence:"consider",safetyLevel:"warning",next:"urt-dispo"},{id:"urt-history",type:"info",module:2,title:"Trigger History, No Routine Labs",body:`**Ask about** [1]

• New drugs, especially NSAIDs and antibiotics
• Food eaten shortly before onset
• Recent infection
• Physical triggers: cold, pressure, heat, sun, exercise
• ACE inhibitor use if there is swelling

**Testing** [1]

Acute urticaria (6 weeks or less) is self-limited and usually needs no workup beyond the history. Test only when a food allergy or drug hypersensitivity is suspected.

More than 6 weeks is chronic urticaria: refer. [1]`,citation:[1],next:"urt-treat",summary:"Take a trigger history; acute urticaria usually needs no labs"},{id:"urt-treat",type:"question",module:3,title:"Who are you treating?",body:`**Guideline steps** [1]

1. Second-generation H1 antihistamine at the standard dose
2. If not controlled, increase up to 4 times the standard dose (off-label)
3. Short oral steroid course only if needed, at most 10 days

Avoid sedating first-generation antihistamines (diphenhydramine, hydroxyzine) as first line. [1]

An H2 blocker is not one of the guideline steps. [1]

**Steroids:** in an ED trial of adults with hives for under 24 hours, prednisone added to levocetirizine did not improve itch, rash or relapse. [3]`,citation:[1,3],options:[{label:"Adult",next:"urt-adult"},{label:"Child",next:"urt-child"},{label:"Pregnant or breastfeeding",next:"urt-preg"}],summary:"Second-generation antihistamine first; up to four times the dose; steroids are not routine"},{id:"urt-adult",type:"result",module:3,title:"Adult Treatment",body:`Dosing: [Cetirizine](#/drug/cetirizine/urticaria), [Loratadine](#/drug/loratadine/urticaria), [Prednisone](#/drug/prednisone/urticaria).

Take it daily until the wheals stop, not only as needed. [1]`,recommendation:"Start a daily second-generation antihistamine. Do not add prednisone routinely.",treatment:{firstLine:{drug:"Cetirizine",dose:"10 mg",route:"PO",frequency:"Once daily",duration:"Until wheals stop",notes:"If not controlled, up to 40 mg per day (four times the standard dose, off-label)."},monitoring:"Sleepiness, especially at higher doses. A short steroid course (10 days at most) is reserved for severe flares."},citation:[1,3],confidence:"recommended",next:"urt-dispo"},{id:"urt-child",type:"result",module:3,title:"Child Treatment",body:`**Cetirizine by age** [7]

| Age | Start | Most per day |
|---|---|---|
| 6 to 11 months | 2.5 mg once daily | 2.5 mg |
| 12 to 23 months | 2.5 mg once daily | 5 mg as 2.5 mg twice daily |
| 2 to 5 years | 2.5 mg once daily | 5 mg |

These label doses are for chronic urticaria. Age 6 and older: see [Cetirizine](#/drug/cetirizine/urticaria).

Use steroids in children only in very restricted cases. [1]`,recommendation:"Give a second-generation antihistamine dosed for age. Avoid sedating first-generation drugs.",treatment:{firstLine:{drug:"Cetirizine",dose:"By age (table above)",route:"PO",frequency:"Daily",duration:"Until wheals stop"},monitoring:"Return for any breathing, voice, vomiting or faintness."},citation:[1,7],confidence:"recommended",next:"urt-dispo"},{id:"urt-preg",type:"result",module:3,title:"Pregnancy and Breastfeeding",body:`**Choice of drug** [1]

• Prefer loratadine; cetirizine is the next choice
• Safety data in pregnancy are limited
• Avoid systemic drugs that are not needed, especially in the first trimester
• All H1 antihistamines pass into breast milk in low amounts; use a second-generation one

Dosing: [Loratadine](#/drug/loratadine/urticaria).`,recommendation:"Use loratadine at the standard dose.",treatment:{firstLine:{drug:"Loratadine",dose:"10 mg",route:"PO",frequency:"Once daily",duration:"Until wheals stop"},monitoring:"Watch a nursing infant for sedation."},citation:[1,8],confidence:"recommended",next:"urt-dispo"},{id:"urt-dispo",type:"result",module:4,title:"Discharge and Referral",body:`**Home when** [1][2]

• Vital signs, airway and breathing are normal
• No sign of anaphylaxis, vasculitis or severe drug eruption

**Tell the patient to return or call 911 for** [2]

• Throat or tongue swelling, hoarse voice, trouble breathing
• Fainting or lightheadedness
• Severe belly pain or repeated vomiting

**Refer to allergy or dermatology** [1]

• Wheals or swelling for more than 6 weeks
• Suspected food or drug trigger
• Poor control despite a higher antihistamine dose

After anaphylaxis, discharge with epinephrine as in [Anaphylaxis](#/tree/anaphylaxis).`,recommendation:"Discharge on a daily antihistamine with anaphylaxis return precautions and primary care follow-up; refer if it lasts beyond 6 weeks.",citation:[1,2],confidence:"recommended"}],n=e.length,t=["Danger Signs","Mimics","Treatment","Disposition"],a=[{num:1,text:"Zuberbier T, Abdul Latiff AH, Abuzakouk M, et al. The international EAACI/GA2LEN/EuroGuiDerm/APAAACI guideline for the definition, classification, diagnosis, and management of urticaria. Allergy. 2022;77(3):734-766. doi:10.1111/all.15090"},{num:2,text:"Cardona V, Ansotegui IJ, Ebisawa M, et al. World Allergy Organization anaphylaxis guidance 2020. World Allergy Organ J. 2020;13(10):100472. https://pmc.ncbi.nlm.nih.gov/articles/PMC7607509/"},{num:3,text:"Barniol C, Dehours E, Mallet J, et al. Levocetirizine and prednisone are not superior to levocetirizine alone for the treatment of acute urticaria: a randomized double-blind clinical trial. Ann Emerg Med. 2018;71(1):125-131. doi:10.1016/j.annemergmed.2017.03.006"},{num:4,text:"Hu W, Zhu Y, Geng S, Cao Z, Peng B. Clinical profile of patients with urticarial vasculitis in China: a retrospective of 142 cases. J Inflamm Res. 2026;19:576374. doi:10.2147/JIR.S576374"},{num:5,text:"Norton AE, Risma K, Ben-Shoshan M. Serum sickness-like reactions in children: is lifelong avoidance indicated? J Allergy Clin Immunol Pract. 2025;13(5):969-977. doi:10.1016/j.jaip.2025.01.041"},{num:6,text:"Delli Colli L, Gabrielli S, Abrams EM, et al. Differentiating between beta-lactam-induced serum sickness-like reactions and viral exanthem in children using a graded oral challenge. J Allergy Clin Immunol Pract. 2021;9(2):916-921. doi:10.1016/j.jaip.2020.08.047"},{num:7,text:"Cetirizine hydrochloride oral solution, prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=05324e41-ee3f-0e4b-e063-6294a90a102c"},{num:8,text:"Loratadine tablets, over-the-counter drug label. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0038bc38-c205-4d8d-ab78-1abbcd76829e"}];export{n as URTICARIA_NODE_COUNT,e as URTICARIA_NODES,t as URTICARIA_MODULE_LABELS,i as URTICARIA_CRITICAL_ACTIONS,a as URTICARIA_CITATIONS};
