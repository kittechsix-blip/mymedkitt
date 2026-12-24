import"./shared-qab3xfew.js";var n=[{text:"Thick crusted skin or an immunocompromised host: treat as crusted scabies and use contact precautions",nodeId:"scab-crusted"},{text:"Under 15 kg, pregnant or breastfeeding: use permethrin, not oral ivermectin",nodeId:"scab-treat"},{text:"Examine household and sexual contacts and clean clothing and bedding, or it comes back",nodeId:"scab-contacts"}],e=[{id:"scab-start",type:"info",module:1,title:"Scabies and Lice: Protect Staff First",body:`[Scabies and Lice Steps Summary](#/info/scabies-lice-steps)

**Before you examine** [2]

• Scabies: gown and gloves until 24 hours after treatment starts
• Head lice: gown and gloves until treated
• Body lice: gown and gloves to remove clothing; bag and wash it

**Do not miss**

• Thick scaly crusts: crusted scabies, very contagious [1]
• Spreading redness, pus or fever: [Cellulitis](#/tree/cellulitis), child: [Pediatric SSTI](#/tree/peds-ssti)
• Body lice with headache or leg pain: think *Bartonella quintana*, even without fever [9]`,citation:[1,2,9],next:"scab-type",summary:"Gown and glove, then look for crusted scabies and skin infection",safetyLevel:"warning"},{id:"scab-type",type:"question",module:1,title:"What did you find?",body:`**Scabies** [1][11]

• Itch worse at night, burrows, papules and scratch marks on the trunk and limbs
• Burrows, mites or eggs confirm it; dermoscopy helps
• Skin scraping misses many cases

**Lice**

• Live lice or nits on hair or in clothing seams`,citation:[1,11],options:[{label:"Scabies",next:"scab-crusted"},{label:"Head lice",next:"scab-head"},{label:"Pubic lice",next:"scab-pubic"},{label:"Body lice",description:"Lice or eggs in clothing",next:"scab-body"}],summary:"Night itch and burrows point to scabies; see lice or nits to diagnose lice"},{id:"scab-crusted",type:"question",module:2,title:"Is this crusted scabies?",body:`**Crusted scabies** [1][11]

• Thick, scaly, crusted skin; itch may be mild or absent
• Seen with immunosuppression, systemic or potent topical steroids, transplant, HIV, HTLV-1, blood cancers, debility or malnutrition
• Spreads far more easily than ordinary scabies`,citation:[1,11],options:[{label:"Yes, crusted",next:"scab-crusted-rx",urgency:"urgent"},{label:"No, ordinary scabies",next:"scab-treat"}],summary:"Crusts or immunosuppression mean crusted scabies and combined therapy",safetyLevel:"warning"},{id:"scab-crusted-rx",type:"result",module:2,title:"Crusted Scabies",body:`**Combine a cream and a pill** [1]

• Permethrin 5% cream, whole body, daily for 7 days, then twice a week until cured (benzyl benzoate 25% is the other topical)
• Ivermectin 200 mcg/kg with food on days 1, 2, 8, 9 and 15; severe cases also days 22 and 29

**Also**

• Contact precautions and call infection control [1][2]
• Treat and examine contacts [1]
• Specialist care if immunosuppressed [1]
• No lindane [1]

Dosing: [Ivermectin](#/drug/ivermectin/crusted scabies), [Permethrin](#/drug/permethrin/crusted scabies)`,recommendation:"Admit or arrange specialist care, isolate, and treat with topical permethrin plus repeated oral ivermectin.",treatment:{firstLine:{drug:"Permethrin 5% cream + Ivermectin",dose:"Cream to whole body; ivermectin 200 mcg/kg",route:"Topical and PO",frequency:"Cream daily x 7 days, then twice weekly; ivermectin days 1, 2, 8, 9, 15",duration:"Until cured",notes:"Add ivermectin on days 22 and 29 for severe disease."},monitoring:"Skin until cured; watch for bacterial infection."},citation:[1,2],confidence:"recommended",safetyLevel:"critical",next:"scab-contacts"},{id:"scab-treat",type:"question",module:2,title:"Who are you treating?",body:`**Cure rates for permethrin cream and ivermectin are similar.** [1]

• Oral ivermectin needs a second dose 14 days later because it kills eggs poorly
• Ivermectin safety is not established under 15 kg [1][4]
• Avoid lindane [1]`,citation:[1,4],options:[{label:"Adult or child 15 kg or more, not pregnant",next:"scab-adult"},{label:"Infant or child under 15 kg, pregnant or breastfeeding",next:"scab-permethrin"}],summary:"Permethrin 5% or two doses of ivermectin; permethrin only for the smallest and in pregnancy"},{id:"scab-adult",type:"result",module:2,title:"Ordinary Scabies",body:`**Cream** [1][3]

• Whole body from the neck down to the toes; wash off after 8 to 14 hours
• Older adults: include scalp, temples and forehead
• About 30 g covers an average adult

**Other options**

• Ivermectin 1% lotion, neck down, wash off after 8 to 14 hours; repeat in 1 week if symptoms persist [1]
• Spinosad 0.9% suspension, age 4 and older, neck down, leave on at least 6 hours [5]

Dosing: [Permethrin](#/drug/permethrin/scabies), [Ivermectin](#/drug/ivermectin/scabies)

Ivermectin can interact with other drugs, for example azithromycin, trimethoprim-sulfamethoxazole and cetirizine. [1]`,recommendation:"Treat with permethrin 5% cream, or oral ivermectin 200 mcg/kg repeated in 14 days.",treatment:{firstLine:{drug:"Permethrin 5% cream",dose:"Whole body from the neck down",route:"Topical",frequency:"Once; wash off after 8 to 14 hours",duration:"Retreat if live mites after 14 days"},alternative:{drug:"Ivermectin",dose:"200 mcg/kg with food",route:"PO",frequency:"Day 1 and day 14",duration:"Two doses"},monitoring:"Itch can last 2 weeks or more after cure."},citation:[1,3,5],confidence:"recommended",next:"scab-contacts"},{id:"scab-permethrin",type:"result",module:2,title:"Small Children and Pregnancy",body:`**Permethrin 5% cream** [1][3]

• Labeled from age 2 months
• Infants: include scalp, temples and forehead
• Wash off after 8 to 14 hours

**Under 2 months:** permethrin safety is not established. Ask pediatric dermatology. [3]

**Pregnancy and breastfeeding:** permethrin is preferred. Ivermectin likely poses low risk but data are limited. [1] The ivermectin label advises against use in pregnancy. [4]

Dosing: [Permethrin](#/drug/permethrin/scabies)`,recommendation:"Use permethrin 5% cream.",treatment:{firstLine:{drug:"Permethrin 5% cream",dose:"Whole body; add scalp and face margins in infants",route:"Topical",frequency:"Once; wash off after 8 to 14 hours",duration:"Retreat if live mites after 14 days"},monitoring:"Itch can persist after cure."},citation:[1,3,4],confidence:"recommended",next:"scab-contacts"},{id:"scab-head",type:"result",module:3,title:"Head Lice",body:`**Pick one** (check the age limit)

| Product | Age | How long on | Repeat |
|---|---|---|---|
| Permethrin 1% rinse | 2 months and up | 10 minutes | Live lice at 7 days or later |
| Ivermectin lotion | 6 months and up | 10 minutes | One use |
| Spinosad 0.9% | 6 months and up | 10 minutes | Live lice at 7 days |
| Malathion 0.5% lotion | 6 years and up | 8 to 12 hours | Lice at 7 to 9 days |

Sources: [6][7][5][8]

**Malathion is flammable:** no flame, smoking or hair dryer. Never for neonates or infants. [8]

**Household** [6][5]

• Check everyone and treat those with lice or nits
• Wash recent clothing, hats, bedding, towels and combs in hot water
• Comb out dead lice and nits

Dosing: [Permethrin](#/drug/permethrin/head lice)`,recommendation:"Treat with an age-appropriate pediculicide, check the household and repeat only as the product directs.",treatment:{firstLine:{drug:"Permethrin 1% rinse",dose:"Saturate hair and scalp",route:"Topical",frequency:"10 minutes, then rinse",duration:"Second application if live lice at 7 days or later",notes:"Shampoo without conditioner first; towel dry."},monitoring:"Recheck in 7 days for live lice."},citation:[5,6,7,8],confidence:"recommended",next:"scab-followup"},{id:"scab-pubic",type:"result",module:3,title:"Pubic Lice",body:`**Treatment** [1]

• Permethrin 1% rinse, or pyrethrin with piperonyl butoxide; wash off after 10 minutes
• Other options: malathion 0.5% lotion for 8 to 12 hours, or ivermectin 250 mcg/kg with food, repeated in 7 to 14 days
• Eyelashes: ophthalmic ointment or petroleum jelly to the lid margins twice daily for 10 days
• No lindane

**This is a sexually transmitted infection** [1]

• Test for HIV, syphilis, gonorrhea and chlamydia: [STIs](#/tree/sti-comprehensive)
• Treat partners from the past month
• No sex until both are treated and rechecked

Dosing: [Permethrin](#/drug/permethrin/pubic lice), [Ivermectin](#/drug/ivermectin/pubic lice)`,recommendation:"Treat with permethrin 1%, test for other sexually transmitted infections and treat recent partners.",treatment:{firstLine:{drug:"Permethrin 1% rinse",dose:"Affected areas",route:"Topical",frequency:"Wash off after 10 minutes",duration:"Recheck in 1 week if symptoms persist"},monitoring:"Retreat if lice or eggs at the hair and skin junction; switch drugs if no response."},citation:[1],confidence:"recommended",next:"scab-followup"},{id:"scab-body",type:"result",module:3,title:"Body Lice",body:`**Treatment**

• Remove infested clothing; bag and wash it [2][10]
• Give clean clothes
• Insecticide treatment of clothing is the other mainstay [10]
• In a shelter study, ivermectin 12 mg weekly for 3 doses cut louse counts sharply, but the effect was gone by day 45 [10]

**Look for louse-borne infection** [9]

• *Bartonella quintana* can cause trench fever and endocarditis
• Headache, severe leg pain or low platelets: draw blood cultures, even without fever`,recommendation:"Remove and launder clothing, address hygiene and housing, and draw blood cultures when there are symptoms of louse-borne infection.",citation:[2,9,10],confidence:"recommended",safetyLevel:"warning",next:"scab-followup"},{id:"scab-contacts",type:"info",module:4,title:"Contacts, Laundry and Outbreaks",body:`**Contacts** [1]

• Examine everyone with household, sexual or close contact in the past month; treat those infested
• The European guideline looks back 2 months for partners [11]
• Screen for other STIs when sexually acquired [11]

**Clothing and bedding** [1]

• Machine wash and dry hot, or dry clean
• Or keep away from the body for more than 72 hours
• No need to fumigate the home
• Trim fingernails short

**Nursing home or shelter outbreak** [1]

• Treat everyone at risk, with specialist and infection control help`,citation:[1,11],next:"scab-followup",summary:"Examine close contacts from the past month and wash clothing and bedding hot"},{id:"scab-followup",type:"result",module:4,title:"Itch That Lasts and Follow-Up",body:`**After scabies treatment** [1][3]

• Itch and rash can last up to 2 weeks or longer
• Of those still itching at 2 weeks, about 3 in 4 stopped by 4 weeks [3]
• Retreat if live mites are seen, and consider it if still symptomatic at 2 weeks
• If the first drug fails, use another

**Why it persists** [1]

• Poor application or resistance
• Reinfestation from untreated contacts or laundry
• Dermatitis after successful treatment

**Return for** spreading redness, pus or fever.`,recommendation:"Discharge with written application instructions and follow-up in 2 weeks if symptoms continue.",citation:[1,3],confidence:"recommended"}],t=e.length,i=["Recognize","Scabies","Lice","Contacts"],a=[{num:1,text:"Workowski KA, Bachmann LH, Chan PA, et al. Sexually Transmitted Infections Treatment Guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187. https://pmc.ncbi.nlm.nih.gov/articles/PMC8344968/"},{num:2,text:"Siegel JD, Rhinehart E, Jackson M, Chiarello L. 2007 Guideline for Isolation Precautions: Preventing Transmission of Infectious Agents in Health Care Settings. Am J Infect Control. 2007;35(10 Suppl 2):S65-S164. https://pmc.ncbi.nlm.nih.gov/articles/PMC7119119/"},{num:3,text:"Permethrin cream 5%, prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0c92aca1-0daa-4b24-9348-f9d42fec478a"},{num:4,text:"Ivermectin tablets, prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=014e33e7-c07d-4feb-a2cf-7cd160b1facd"},{num:5,text:"Natroba (spinosad) topical suspension, prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=72cf38f4-9ef4-4b0e-b085-b02f399e2592"},{num:6,text:"Permethrin 1% lice killing creme rinse, over-the-counter drug label. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=056fb377-34dd-4d33-83d7-c895b105f574"},{num:7,text:"Sklice (ivermectin) lotion, drug label. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7579bdfe-a538-4bff-b7c7-df2c4b6f13db"},{num:8,text:"Ovide (malathion) lotion 0.5%, prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=945f46fa-4b79-49fd-a890-477f251e2164"},{num:9,text:"Brouqui P, Lascola B, Roux V, Raoult D. Chronic Bartonella quintana bacteremia in homeless patients. N Engl J Med. 1999;340(3):184-189. doi:10.1056/NEJM199901213400303"},{num:10,text:"Foucault C, Ranque S, Badiaga S, et al. Oral ivermectin in the treatment of body lice. J Infect Dis. 2006;193(3):474-476. doi:10.1086/499279"},{num:11,text:"Salavastru CM, Chosidow O, Boffa MJ, Janier M, Tiplica GS. European guideline for the management of scabies. J Eur Acad Dermatol Venereol. 2017;31(8):1248-1253. doi:10.1111/jdv.14351"}];export{t as SCABIES_LICE_NODE_COUNT,e as SCABIES_LICE_NODES,i as SCABIES_LICE_MODULE_LABELS,n as SCABIES_LICE_CRITICAL_ACTIONS,a as SCABIES_LICE_CITATIONS};
