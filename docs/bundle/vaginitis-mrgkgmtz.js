import"./shared-qab3xfew.js";var n=[{text:"Pregnancy test before choosing a drug",nodeId:"vgn-start"},{text:"Pelvic pain with cervical motion, uterine or adnexal tenderness: treat as PID",nodeId:"vgn-pid"},{text:"Pregnant with yeast: topical azole for 7 days, no fluconazole",nodeId:"vgn-preg-yeast"},{text:"Child with an STI organism: protect the child and report",nodeId:"vgn-child"}],e=[{id:"vgn-start",type:"info",module:1,title:"Vaginitis & Vaginal Discharge",body:`[Vaginitis & Vaginal Discharge Steps Summary](#/info/vaginitis-steps)

**Rule these out first**

• Pregnancy: test before you choose a drug
• [Pelvic inflammatory disease](#/node/vgn-pid): pelvic or lower abdominal pain with tenderness on exam [5]
• Retained tampon or other foreign body: look on speculum exam and remove it
• Bleeding: [Vaginal bleeding](#/tree/vaginal-bleeding-hub)
• Ulcers or vesicles: [Herpes assessment](#/tree/sti-comprehensive/node/sti-hsv-assess)

**History that changes the answer** [1]

• Sex partners and practices, menses
• Douching and other hygiene practices
• Over-the-counter or leftover treatment already used

History alone is not enough to diagnose vaginitis. Examine and test. [1]`,citation:[1,5],next:"vgn-screen",summary:"Test for pregnancy and look for PID before you treat discharge"},{id:"vgn-screen",type:"question",module:1,title:"Which patient is this?",body:"Take the first line that fits.",citation:[1,5],options:[{label:"Pelvic pain or tenderness",description:"Or fever",next:"vgn-pid",urgency:"urgent"},{label:"Child before puberty",next:"vgn-child",urgency:"urgent"},{label:"Pregnant",next:"vgn-pregnancy"},{label:"After menopause",description:"Dryness, burning, painful sex",next:"vgn-atrophic"},{label:"None of these",next:"vgn-tests"}],summary:"Pelvic pain, childhood, pregnancy and menopause each change the workup"},{id:"vgn-pid",type:"result",module:1,title:"Treat as Possible PID",body:`**Start presumptive PID treatment** in a sexually active or at-risk patient with pelvic or lower abdominal pain, no other cause, and any one of: [5]

• Cervical motion tenderness
• Uterine tenderness
• Adnexal tenderness

**Admit** for any of: [5]

• A surgical emergency such as appendicitis cannot be excluded
• Tubo-ovarian abscess
• Pregnancy
• Severe illness, nausea and vomiting, or oral temperature above 38.5°C
• Cannot follow or tolerate an oral regimen
• No response to oral antibiotics

Regimens: [PID](#/tree/pid). Positive pregnancy test with pain: [First-Trimester Emergencies](#/tree/first-trimester).`,recommendation:"Treat for PID now and use the PID consult for regimen and disposition. Still test the discharge.",citation:[5],confidence:"recommended",safetyLevel:"warning"},{id:"vgn-tests",type:"question",module:2,title:"pH and Wet Mount",body:`**Three bedside tests** [1]

1. pH of the discharge on pH paper
2. Saline slide: trichomonads, clue cells, white cells
3. KOH slide: hyphae or budding yeast; a fishy odor suggests BV or trichomonas

| Cause | pH | What you see |
|---|---|---|
| Yeast | Below 4.5 | Yeast or hyphae; curdy discharge, red itchy vulva [2] |
| BV | Above 4.5 | Clue cells, thin milky discharge, fishy odor [3] |
| Trichomonas | Often above 4.5, can be normal | Motile trichomonads; yellow-green discharge [1][4] |

**BV by Amsel criteria: 3 of 4** [3]

• Thin homogeneous discharge coating the walls
• Clue cells
• pH above 4.5
• Fishy odor before or after 10% KOH

**A negative slide does not exclude infection.** Microscopy is about 50% sensitive for trichomonas and yeast. Send a trichomonas nucleic acid test, and a yeast culture if the story fits. [1][2][4]

Also test for gonorrhea, chlamydia and HIV when trichomonas or BV is found. [3][4] White cells without yeast or trichomonads: think [cervicitis](#/tree/sti-comprehensive/node/sti-cervicitis-rx). [1]`,citation:[1,2,3,4],options:[{label:"Yeast",next:"vgn-yeast"},{label:"Bacterial vaginosis",next:"vgn-bv"},{label:"Trichomonas",next:"vgn-trich"},{label:"No organism found",next:"vgn-noninfectious"}],summary:"pH above 4.5 points to BV or trichomonas; yeast keeps a normal pH"},{id:"vgn-yeast",type:"question",module:3,title:"Is the yeast infection complicated?",body:`**Complicated if any one is present** [2]

• 3 or more symptomatic episodes in under 1 year
• Severe: extensive redness, edema, excoriation or fissures
• Species other than *Candida albicans*
• Diabetes, HIV or other immune compromise, or immunosuppressive drugs

The CDC gives women with HIV the same treatment rules as women without HIV. [2]`,citation:[2],options:[{label:"Uncomplicated",next:"vgn-yeast-simple"},{label:"Complicated",next:"vgn-yeast-complex"},{label:"Pregnant",next:"vgn-preg-yeast",urgency:"urgent"}],summary:"Recurrent, severe, non-albicans or immune compromise needs longer treatment"},{id:"vgn-yeast-simple",type:"result",module:3,title:"Uncomplicated Yeast Vaginitis",body:`**Choose one** [2]

• [Fluconazole](#/drug/fluconazole/vulvovaginal-candidiasis-uncomplicated) 150 mg by mouth once
• [Clotrimazole vaginal cream](#/drug/clotrimazole-vaginal/vulvovaginal-candidiasis-uncomplicated) 1% for 7 to 14 days, or 2% for 3 days

Oil-based vaginal creams can weaken latex condoms and diaphragms. Partners do not need treatment. Return if symptoms persist or come back within 2 months. [2]

Check drug interactions before fluconazole. [2]`,recommendation:"Single-dose oral fluconazole or a short course of vaginal azole.",treatment:{firstLine:{drug:"Fluconazole",dose:"150 mg",route:"PO",frequency:"Once",duration:"Single dose"},alternative:{drug:"Clotrimazole 2% vaginal cream",dose:"5 g",route:"Intravaginal",frequency:"Daily",duration:"3 days"},monitoring:"No routine follow-up. Return for persistent or recurrent symptoms."},citation:[2],confidence:"definitive"},{id:"vgn-yeast-complex",type:"result",module:3,title:"Complicated Yeast Vaginitis",body:`**Send a culture or PCR** to confirm and to find non-albicans species. [2]

| Problem | Treatment [2] |
|---|---|
| Severe | Topical azole 7 to 14 days, or fluconazole 150 mg twice, 72 hours apart |
| Recurrent | Topical azole 7 to 14 days, or fluconazole 100, 150 or 200 mg on days 1, 4 and 7; then weekly for 6 months |
| Immune compromise | Topical azole or other conventional therapy for 7 to 14 days |
| Non-albicans | Azole other than fluconazole for 7 to 14 days |

**Non-albicans that recurs:** boric acid 600 mg in a gelatin capsule, vaginally, once daily for 3 weeks. [2]

Drug cards: [Fluconazole](#/drug/fluconazole/vulvovaginal-candidiasis-severe), [Clotrimazole vaginal cream](#/drug/clotrimazole-vaginal/vulvovaginal-candidiasis-complicated).`,recommendation:"Treat longer, culture first, and arrange gynecology follow-up for recurrent or non-albicans disease.",citation:[2],confidence:"recommended"},{id:"vgn-bv",type:"result",module:3,title:"Bacterial Vaginosis",body:`**Treat if symptomatic**, pregnant or not. [3]

Regimens: [BV treatment](#/tree/sti-comprehensive/node/sti-bv-info).

• Abstain or use condoms during treatment; do not douche [3]
• Alcohol does not need to be avoided with metronidazole [3]
• Metronidazole allergy or intolerance: clindamycin vaginal cream is preferred [3]

**Partners.** The 2021 CDC guideline does not recommend routine partner treatment. [3] A 2025 randomized trial in monogamous couples found recurrence at 12 weeks in 35% with male partner oral plus topical treatment and 63% without. [10] Offer it, especially for recurrent BV.`,recommendation:"Treat symptomatic BV with a CDC regimen and discuss partner treatment for recurrence.",citation:[3,10],confidence:"definitive"},{id:"vgn-trich",type:"result",module:3,title:"Trichomoniasis",body:`**Sexually transmitted: treat the patient and every current partner.** [4]

Regimens: [Trichomonas treatment](#/tree/sti-comprehensive/node/sti-trichomonas-rx).

• No sex until patient and partners have finished treatment and have no symptoms [4]
• Test for HIV, syphilis, gonorrhea and chlamydia [4]
• Retest women about 3 months after treatment [4]
• Metronidazole vaginal gel is not recommended for trichomonas [4]
• Pregnant: test and treat if symptomatic at any stage; avoid tinidazole [4]

Partner prescriptions: [Partner management](#/tree/sti-comprehensive/node/sti-partner-mgmt).`,recommendation:"Treat with the CDC regimen, refer partners for treatment and arrange retesting at 3 months.",citation:[4],confidence:"definitive"},{id:"vgn-noninfectious",type:"result",module:3,title:"No Organism Found",body:`**Inflamed vulva or vagina with negative tests:** think mechanical, chemical or allergic irritation. [1]

• Ask about soaps, douches, wipes, vaginal products and over-the-counter antifungals
• Stop the likely irritant
• Send a yeast culture and a trichomonas nucleic acid test if the story still fits [2][4]
• Persistent symptoms with no cause: refer to gynecology [1]

Dysuria with no vaginal cause: [Dysuria](#/tree/dysuria-hub).`,recommendation:"Remove irritants, finish the send-out tests and refer if symptoms persist.",citation:[1,2,4],confidence:"recommended"},{id:"vgn-atrophic",type:"result",module:3,title:"After Menopause",body:`**Genitourinary syndrome of menopause** causes dryness, burning, painful sex and urinary symptoms. It is diagnosed from symptoms after other causes are ruled out. [9]

• Still test for yeast, BV and trichomonas: [pH and wet mount](#/node/vgn-tests)
• Any postmenopausal bleeding needs its own workup: [Vaginal bleeding](#/tree/vaginal-bleeding-hub)
• Local low-dose vaginal estrogen has the strongest evidence among treatments [9]

Refer to primary care or gynecology to choose the product and review history before starting hormones.`,recommendation:"Rule out infection and bleeding, then refer for local low-dose vaginal estrogen.",citation:[9],confidence:"recommended"},{id:"vgn-pregnancy",type:"info",module:2,title:"Discharge in Pregnancy",body:`**Before the vaginal tests**

• Leaking fluid, bleeding, contractions or pain: call obstetrics first
• Early pregnancy with pain or bleeding: [First-Trimester Emergencies](#/tree/first-trimester)

**What changes** [2][3][4]

| Infection | In pregnancy |
|---|---|
| Yeast | Topical azole for 7 days only; no fluconazole |
| BV | Treat all with symptoms; avoid tinidazole |
| Trichomonas | Treat all with symptoms; avoid tinidazole |

Then do the [pH and wet mount](#/node/vgn-tests). For yeast choose Pregnant on the next screen.`,citation:[2,3,4],next:"vgn-tests",summary:"Pregnancy removes fluconazole and tinidazole from your choices",safetyLevel:"warning"},{id:"vgn-preg-yeast",type:"result",module:3,title:"Yeast in Pregnancy",body:`**Topical azole for 7 days.** [2]

• [Clotrimazole vaginal cream](#/drug/clotrimazole-vaginal/vulvovaginal-candidiasis-pregnancy) 1% for 7 days

**Do not give oral fluconazole.** A single 150 mg dose might be associated with miscarriage and congenital anomalies. [2]`,recommendation:"Vaginal azole for 7 days. No oral fluconazole.",treatment:{firstLine:{drug:"Clotrimazole 1% vaginal cream",dose:"5 g",route:"Intravaginal",frequency:"Daily",duration:"7 days"},monitoring:"Obstetric follow-up if symptoms persist."},citation:[2],confidence:"definitive",safetyLevel:"warning"},{id:"vgn-child",type:"result",module:3,title:"Girl Before Puberty",body:`**Common causes** [7]

• Irritation from soaps, bubble bath, detergents, tight or wet clothing
• Poor wiping, constipation or diarrhea
• Streptococcus and other bacteria, yeast
• Pinworms, skin disease, foreign body such as toilet paper

An internal examination is not usually needed. [7] Persistent or recurrent discharge: suspect a foreign body and refer for vaginoscopy. [11]

**Hygiene care** [7][8]

• Plain water or mild unscented soap; dry gently
• Cotton underwear, loose clothing, wipe front to back
• Urinate with legs apart; treat constipation

**Think about abuse.** Gonorrhea, chlamydia, syphilis or trichomonas acquired after birth indicates sexual abuse. [6]

• Test before any antibiotic, with high-specificity tests and an experienced examiner [6]
• Any reasonable suspicion must be reported to child protective services [6]
• Do not give presumptive STI treatment before specimens are collected [6]`,recommendation:"Treat hygiene and irritant causes, test for specific organisms when suspected, and involve a child abuse team for any possible STI.",citation:[6,7,8,11],confidence:"recommended",safetyLevel:"warning"}],t=e.length,i=["Safety","Test","Treat"],a=[{num:1,text:"Workowski KA, Bachmann LH, Chan PA, et al. Sexually Transmitted Infections Treatment Guidelines, 2021: Diseases Characterized by Vulvovaginal Itching, Burning, Irritation, Odor, or Discharge. MMWR Recomm Rep. 2021;70(4):1-187. https://www.cdc.gov/std/treatment-guidelines/vaginal-discharge.htm"},{num:2,text:"CDC. STI Treatment Guidelines 2021: Vulvovaginal Candidiasis. https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm"},{num:3,text:"CDC. STI Treatment Guidelines 2021: Bacterial Vaginosis. https://www.cdc.gov/std/treatment-guidelines/bv.htm"},{num:4,text:"CDC. STI Treatment Guidelines 2021: Trichomoniasis. https://www.cdc.gov/std/treatment-guidelines/trichomoniasis.htm"},{num:5,text:"CDC. STI Treatment Guidelines 2021: Pelvic Inflammatory Disease. https://www.cdc.gov/std/treatment-guidelines/pid.htm"},{num:6,text:"CDC. STI Treatment Guidelines 2021: Sexual Assault or Abuse of Children. https://www.cdc.gov/std/treatment-guidelines/sexual-assault-children.htm"},{num:7,text:"North American Society for Pediatric and Adolescent Gynecology. Prepubertal Vulvovaginitis (patient handout). https://www.naspag.org/assets/docs/prepubertalvulvovaginitis_ap.pdf"},{num:8,text:"Zuckerman A, Romano M. Clinical Recommendation: Vulvovaginitis. J Pediatr Adolesc Gynecol. 2016;29(6):673-679. https://pubmed.ncbi.nlm.nih.gov/27969009/"},{num:9,text:"Kaufman MR, Ackerman AL, Amin KA, et al. The AUA/SUFU/AUGS Guideline on Genitourinary Syndrome of Menopause. J Urol. 2025;214(3):242-250. https://pubmed.ncbi.nlm.nih.gov/40298120/"},{num:10,text:"Vodstrcil LA, Plummer EL, Fairley CK, et al. Male-Partner Treatment to Prevent Recurrence of Bacterial Vaginosis. N Engl J Med. 2025;392(10):947-957. https://pubmed.ncbi.nlm.nih.gov/40043236/"},{num:11,text:"Ekinci S, Karnak İ, Tanyel FC, Çiftçi AÖ. Prepubertal vaginal discharge: vaginoscopy to rule out foreign body. Turk J Pediatr. 2016 (retrospective series of 20 girls). https://doi.org/10.24953/turkjped.2016.02.007"}];export{t as VAGINITIS_NODE_COUNT,e as VAGINITIS_NODES,i as VAGINITIS_MODULE_LABELS,n as VAGINITIS_CRITICAL_ACTIONS,a as VAGINITIS_CITATIONS};
