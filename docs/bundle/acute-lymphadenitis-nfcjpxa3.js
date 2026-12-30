import"./shared-yfkerqfw.js";var n=[{text:"Check the airway and look for deep neck spread",nodeId:"lnad-start"},{text:"Ultrasound a fluctuant or doubtful node before cutting",nodeId:"lnad-drain"},{text:"Purple node for weeks in a child: do not incise it",nodeId:"lnad-ntm"},{text:"A node that does not settle needs a biopsy plan",nodeId:"lnad-persist"}],e=[{id:"lnad-start",type:"info",module:1,title:"Infected Lymph Node",body:`[Lymph Node Infection Steps Summary](#/info/acute-lymphadenitis-steps)

**Act now**

• Drooling, stridor, muffled voice, trismus, neck stiffness or swelling of the floor of mouth: [Deep Neck Infection](#/tree/deep-neck-infection)
• Hypotension or looks septic: [Sepsis](#/tree/sepsis)
• Pain out of proportion, dusky or blistered skin: [Necrotizing Fasciitis](#/tree/necrotizing-fasciitis)
• Groin node with a genital ulcer: [STI](#/tree/sti-comprehensive)
• Child with days of fever plus red eyes, red lips, rash or swollen hands: [Kawasaki](#/tree/kawasaki)

**Ask:** how long, cat or kitten, bite or scratch, tick or animal handling, sore tooth or throat, TB risk, HIV risk, night sweats and weight loss.`,citation:[1],next:"lnad-type",summary:"Rule out an airway or deep neck problem, then find the source",safetyLevel:"warning"},{id:"lnad-type",type:"question",module:2,title:"What Are You Looking At?",body:"Examine the whole area the node drains: scalp, teeth, throat, hands, feet and skin.",citation:[1],options:[{label:"Hot, tender, enlarged node",next:"lnad-drain"},{label:"Red streak up a limb",next:"lnad-streak",urgency:"urgent"},{label:"Cat or kitten exposure, papule, late node",next:"lnad-cat"},{label:"Child, painless or purple node for weeks",next:"lnad-ntm"},{label:"Hard, not tender, or not settling",next:"lnad-persist",urgency:"urgent"}],summary:"Sort by look and time course before choosing an antibiotic"},{id:"lnad-drain",type:"question",module:3,title:"Ultrasound: Is There Pus?",body:`Scan any node that is fluctuant, very swollen or not responding.

In children with skin and soft tissue infection, point-of-care ultrasound found abscess with sensitivity 90% and specificity 80%, against 84% and 69% for exam alone. [3] These studies were of skin infection, not lymph nodes.`,citation:[3],options:[{label:"No drainable collection",next:"lnad-abx"},{label:"Liquid collection",next:"lnad-pus",urgency:"urgent"},{label:"Looks like mycobacterial infection",description:"Child, weeks of painless or purple swelling",next:"lnad-ntm"}],summary:"Scan before you cut: pus changes the plan"},{id:"lnad-pus",type:"info",module:3,title:"Drain or Needle",body:`**Before you touch it**

• Neck: know where the vessels and nerves are. Deep, parotid or submandibular collections go to ENT
• Weeks of painless or purple swelling in a child: stop, [do not incise](#/node/lnad-ntm)

**Choices**

• **Skin abscess:** incision and drainage. In a trial of skin abscesses, not nodes, ultrasound-guided needle aspiration worked in only 25% [1]
• **Suppurative neck node in a child:** needle aspiration is an option. In a series of 38 children, one puncture each, 2 re-accumulated [4]
• **Stable child, small collection:** IV antibiotics first worked as well as surgery in a matched series of 20 pairs; aspirate with image guidance if not improving [5]

Send pus for Gram stain and culture. Ask for mycobacterial stain and culture if the story is slow.`,citation:[1,4,5],next:"lnad-abx",summary:"Drain skin abscesses; a child with a pus-filled node can be aspirated"},{id:"lnad-abx",type:"info",module:3,title:"Antibiotics",body:`Cover **streptococci and S. aureus** for a hot, tender node with a skin or throat source. [1]

| Situation | What to do |
|---|---|
| Skin or scalp source | Cephalexin: [adult](#/drug/cephalexin/cellulitis), [Cellulitis](#/tree/cellulitis) |
| Child | Dose from [Pediatric Skin Infection](#/tree/peds-ssti) |
| MRSA risk or SIRS | Add MRSA cover: [Cellulitis](#/tree/cellulitis) [1] |
| Tooth source | [Dental Infection](#/tree/odontogenic-infection) |
| Sore throat source | [Pharyngitis](#/tree/adult-pharyngitis) |
| Cat or dog bite | Amoxicillin-clavulanate: [Bites](#/tree/mammalian-bite) [1] |
| Cat scratch disease | [Azithromycin](#/node/lnad-cat) [1] |

**MRSA risk** [1]: penetrating trauma, MRSA elsewhere or nasal carriage, injection drug use, SIRS.

**After drainage of a skin abscess** add an antibiotic when there is SIRS. [1]

Arrange a recheck. A node that is no better needs a scan, a new look for pus and a second thought about the cause.`,citation:[1],next:"lnad-dispo",summary:"Cover strep and staph, and add MRSA cover when the risks are there"},{id:"lnad-streak",type:"info",module:3,title:"Red Streak Up the Limb",body:`Lymphangitis with a tender node often travels with cellulitis. [1]

**Do**

• Find the portal: web space, nail fold, puncture, bite
• Mark the edge of the redness and the top of the streak with the time
• Check temperature, pulse, breathing rate and mental status for sepsis
• Treat as cellulitis with streptococcal cover: [Cellulitis](#/tree/cellulitis) [1]
• After a cat or dog bite, think of Pasteurella: [Bites](#/tree/mammalian-bite) [1]
• Hand source: look for tendon sheath and deep space infection: [Hand Infections](#/tree/hand-infections)

**Admit** for concern about a deeper or necrotizing infection, severe immune compromise, poor ability to take treatment, or failure as an outpatient. [1]`,citation:[1],next:"lnad-dispo",summary:"Find the entry point, mark it, and treat for strep",safetyLevel:"warning"},{id:"lnad-cat",type:"info",module:3,title:"Cat-Scratch Disease",body:`**Picture** [1]

• Papule or pustule 3 to 30 days after a scratch or bite
• Draining node enlarges about 3 weeks after inoculation
• About 10% of nodes suppurate
• Usually settles in 1 to 6 months

**Test:** Bartonella serology supports the diagnosis but cross-reacts. PCR is an option. [1]

**Treat with azithromycin** [1]: [dosing](#/drug/azithromycin/cat-scratch)

| Weight | Day 1 | Days 2 to 5 |
|---|---|---|
| Over 45 kg | 500 mg | 250 mg daily |
| Under 45 kg | 10 mg/kg | 5 mg/kg daily |

In a placebo-controlled trial of 29 patients, the node shrank by 80% within 30 days in 7 of 14 treated and 1 of 15 untreated. After 30 days there was no difference. [2]

**Look further** for fever that persists, eye, brain, liver, spleen, bone or lung findings. These occur in 2% or fewer. [1]

**Immunocompromised:** think of bacillary angiomatosis and call infectious disease. [1]`,citation:[1,2],next:"lnad-dispo",summary:"Azithromycin for 5 days shrinks the node faster"},{id:"lnad-ntm",type:"info",module:3,title:"Child With a Slow, Painless Node",body:`**Think of nontuberculous mycobacteria** [6][7]

• Painless, one-sided swelling, usually without fever [7]
• Skin turns violet, becomes fluctuant and may open to the surface [6]

**Do not do a simple incision and drainage.** Without curettage it was followed by prolonged wound discharge and thick scarring. [8]

**Do**

• Refer to pediatric ENT or surgery and infectious disease
• Consider TB and test for it: [Tuberculosis](#/tree/tuberculosis)
• Ultrasound is the usual first imaging [6]

**What the specialists weigh**

• Complete excision cured 96%, against 66% with 12 weeks of antibiotics, in a trial of 100 children [9]
• Surgery carried wound infection and facial nerve risk [9]
• Watchful waiting healed about as fast as antibiotics (40 and 36 weeks) in advanced disease [10]`,citation:[6,7,8,9,10],next:"lnad-dispo",summary:"Do not incise it: refer for excision or observation",safetyLevel:"warning"},{id:"lnad-persist",type:"info",module:2,title:"Node That Does Not Settle",body:`**Treat as possible cancer** in an adult with a persistent neck mass and no clear infection. Most persistent adult neck masses are neoplasms. [11]

**Get biopsy arranged**

• Excisional biopsy is preferred when lymphoma is possible. Core needle if excision is not possible [12]
• Fine needle aspiration is not enough to diagnose lymphoma [12]
• For a suspected head and neck cancer, ENT decides the biopsy
• Hold steroids unless hematology asks for them: [why](#/tree/new-leukemia-lymphoma/node/leuk-nodes)

**Also consider**

• [Tuberculosis](#/tree/tuberculosis), [HIV](#/tree/hiv)
• Tick or animal handling with an ulcer: tularemia. Serology, and warn the laboratory [1]
• Sweats, weight loss or abnormal counts: [New Leukemia or Lymphoma](#/tree/new-leukemia-lymphoma)
• Full differential: [Lymphadenopathy](#/tree/lymphadenopathy-hub)`,citation:[1,11,12],next:"lnad-dispo",summary:"Arrange a tissue diagnosis instead of another antibiotic course",safetyLevel:"warning"},{id:"lnad-dispo",type:"question",module:4,title:"Home or Admit?",body:"Admit for airway or deep neck concern, sepsis, altered mental status, suspected necrotizing infection, severe immune compromise, inability to take oral antibiotics, or failure of outpatient treatment. [1]",citation:[1],options:[{label:"Well, can take medicine, follow-up possible",next:"lnad-home"},{label:"Any admission reason",next:"lnad-admit",urgency:"urgent"}],summary:"Admit the septic, the airway worry and the outpatient failure"},{id:"lnad-home",type:"result",module:4,title:"Home With a Recheck",body:`**Return now** for trouble breathing or swallowing, drooling, stiff neck, spreading redness, fever that continues, or a node that grows.

**Follow-up**

• Recheck within a few days if on an antibiotic for a hot node or streak
• Cat-scratch node: recheck within a few weeks
• Any node that has not gone down when the infection has cleared needs a biopsy plan: [persistent node](#/node/lnad-persist)`,recommendation:"Discharge with the source treated, return precautions and a booked recheck.",citation:[1],confidence:"recommended"},{id:"lnad-admit",type:"result",module:4,title:"Admit",body:`• Blood cultures if septic or immunocompromised
• IV antibiotic by source, with MRSA cover for the risks listed under [Antibiotics](#/node/lnad-abx)
• ENT or surgery for any collection
• Repeat imaging if not improving`,recommendation:"Admit for IV antibiotics and surgical review of any collection.",citation:[1],confidence:"recommended"}],t=e.length,i=["Assess","Identify","Treat","Disposition"],o=[{num:1,text:"Stevens DL, Bisno AL, Chambers HF, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America. Clin Infect Dis. 2014;59(2):e10-e52. https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"},{num:2,text:"Bass JW, Freitas BC, Freitas AD, et al. Prospective randomized double blind placebo-controlled evaluation of azithromycin for treatment of cat-scratch disease. Pediatr Infect Dis J. 1998;17(6):447-452. https://pubmed.ncbi.nlm.nih.gov/9655532/"},{num:3,text:"Wu J, Ge L, Wang X, Jin Y. Role of point-of-care ultrasound in the diagnosis of an abscess in paediatric skin and soft tissue infections: a systematic review and meta-analysis. Med Ultrason. 2022;24(3):339-347. https://pubmed.ncbi.nlm.nih.gov/34379709/"},{num:4,text:"Baek MY, Park KH, We JH, Park SE. Needle aspiration as therapeutic management for suppurative cervical lymphadenitis in children. Korean J Pediatr. 2010;53(8):801-804. https://pubmed.ncbi.nlm.nih.gov/21189978/"},{num:5,text:"Kwon M, Seo JH, Cho KJ, et al. Suggested protocol for managing acute suppurative cervical lymphadenitis in children to reduce unnecessary surgical interventions. Ann Otol Rhinol Laryngol. 2016;125(12):953-958. https://pubmed.ncbi.nlm.nih.gov/27553593/"},{num:6,text:"Redaelli de Zinis LO, Bazzana T, Migliorati S, et al. Complete surgical excision of cervicofacial nontuberculous mycobacterial lymphadenitis in children. Children (Basel). 2026;13(11):1480. https://pubmed.ncbi.nlm.nih.gov/43089613/"},{num:7,text:"Roohani C, Evans AS, Chorney SR, Liu CC. Observation-only management of cervicofacial nontuberculous mycobacterial lymphadenitis in children. Laryngoscope. 2026;136(2):977-982. https://pubmed.ncbi.nlm.nih.gov/40787804/"},{num:8,text:"Mandell DL, Wald ER, Michaels MG, Dohar JE. Management of nontuberculous mycobacterial cervical lymphadenitis. Arch Otolaryngol Head Neck Surg. 2003;129(3):341-344. https://pubmed.ncbi.nlm.nih.gov/12622546/"},{num:9,text:"Lindeboom JA, Kuijper EJ, Bruijnesteijn van Coppenraet ES, et al. Surgical excision versus antibiotic treatment for nontuberculous mycobacterial cervicofacial lymphadenitis in children: a multicenter, randomized, controlled trial. Clin Infect Dis. 2007;44(8):1057-1064. https://pubmed.ncbi.nlm.nih.gov/17366449/"},{num:10,text:"Lindeboom JA. Conservative wait-and-see therapy versus antibiotic treatment for nontuberculous mycobacterial cervicofacial lymphadenitis in children. Clin Infect Dis. 2011;52(2):180-184. https://pubmed.ncbi.nlm.nih.gov/21288841/"},{num:11,text:"Pynnonen MA, Gillespie MB, Roman B, et al. Clinical practice guideline: evaluation of the neck mass in adults. Otolaryngol Head Neck Surg. 2017;157(2 Suppl):S1-S30. https://pubmed.ncbi.nlm.nih.gov/28891406/"},{num:12,text:"Cheson BD, Fisher RI, Barrington SF, et al. Recommendations for initial evaluation, staging, and response assessment of Hodgkin and non-Hodgkin lymphoma: the Lugano classification. J Clin Oncol. 2014;32(27):3059-3068. https://pmc.ncbi.nlm.nih.gov/articles/PMC4979083/"}];export{t as ACUTE_LYMPHADENITIS_NODE_COUNT,e as ACUTE_LYMPHADENITIS_NODES,i as ACUTE_LYMPHADENITIS_MODULE_LABELS,n as ACUTE_LYMPHADENITIS_CRITICAL_ACTIONS,o as ACUTE_LYMPHADENITIS_CITATIONS};
