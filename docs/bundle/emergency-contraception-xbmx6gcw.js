import"./shared-y27br542.js";var a=[{text:"Copper IUD is MOST effective EC (>99%) — offer to all eligible patients",nodeId:"ec-iud"},{text:"Ulipristal (ella) maintains efficacy 72-120h — preferred if >72h or weight >165 lbs",nodeId:"ec-ulipristal"},{text:"Levonorgestrel (Plan B) efficacy drops significantly after 72h and with higher weight",nodeId:"ec-levonorgestrel"},{text:"EC will NOT harm existing pregnancy — safe if inadvertently taken",nodeId:"ec-pregnancy-test"},{text:"NO absolute medical contraindications to EC (ACOG/CDC)",nodeId:"ec-contraindications"},{text:"Enzyme inducers (phenytoin, rifampin) reduce pill EC efficacy — double LNG dose or use IUD",nodeId:"ec-drug-interactions"},{text:"In Texas: Plan B OTC, ella Rx, Cu-IUD all LEGAL — FDA labeled non-abortifacient",nodeId:"ec-legal-overview"}],b=["Initial Assessment","Method Selection","Oral EC Options","Copper IUD","Special Populations","Disposition"],c=[{id:"ec-start",type:"info",module:1,title:"Emergency Contraception",body:`**Emergency contraception (EC)** prevents pregnancy after unprotected intercourse or contraceptive failure.

**Key principles:**
• EC works by **preventing ovulation** — NOT by disrupting implantation
• **FDA-labeled as non-abortifacient** (Dec 2022 label update)
• Safe, effective, and legal in all 50 states
• No absolute medical contraindications (ACOG/CDC)

**EC options by efficacy:**
1. **Copper IUD** — >99% effective, up to 5 days
2. **Ulipristal (ella)** — 85-95% effective, up to 5 days
3. **Levonorgestrel (Plan B)** — 75-89% effective, best within 72h
4. **Yuzpe method** — 56-86% effective, backup option only

**Time is critical** — efficacy decreases with delay for all methods except Cu-IUD. [1,2]`,citation:[1,2],next:"ec-pregnancy-test",summary:"EC prevents ovulation; FDA-labeled non-abortifacient; no absolute contraindications; time-sensitive"},{id:"ec-pregnancy-test",type:"info",module:1,title:"Pregnancy Testing",body:`**Pregnancy test is NOT required** before EC if timing is appropriate.

**When to test:**
• If last menstrual period (LMP) was >4 weeks ago
• If patient has had multiple unprotected events
• If considering IUD insertion

**If pregnancy test is positive:**
• EC will NOT work (already pregnant)
• EC will NOT harm existing pregnancy
• No teratogenic effects documented
• Counsel on pregnancy options

**Safe to give EC if pregnancy status unknown** — will simply be ineffective if already pregnant. [2,3]`,citation:[2,3],next:"ec-timing-assessment",summary:"Pregnancy test not required; EC will not harm existing pregnancy; safe if status unknown"},{id:"ec-timing-assessment",type:"question",module:1,title:"Time Since Intercourse",body:`**Time since unprotected intercourse** determines optimal EC method.

If **multiple events** over several days, calculate from the **earliest** unprotected intercourse.

Note: LMP and ovulation timing can extend window if intercourse occurred before ovulation.`,citation:[1,2],options:[{label:"0-24 hours",description:"Maximum efficacy window — all methods highly effective",next:"ec-method-early"},{label:"24-72 hours",description:"Standard EC window — LNG and UPA both effective",next:"ec-method-standard"},{label:"72-120 hours (3-5 days)",description:"Extended window — UPA or Cu-IUD preferred",next:"ec-method-late"},{label:">120 hours (>5 days)",description:"Only Cu-IUD may work (up to 5 days post-ovulation)",next:"ec-method-very-late"}],summary:"Calculate from earliest unprotected intercourse; timing determines optimal method"},{id:"ec-method-early",type:"question",module:2,title:"Method Selection: 0-24 Hours",body:`**Best efficacy window** — all methods highly effective.

**Decision factors:**
• **Long-term contraception desired?** → Cu-IUD
• **Weight >165 lbs or BMI >25?** → Ulipristal or Cu-IUD
• **Need OTC access now?** → Levonorgestrel
• **On enzyme-inducing meds?** → Cu-IUD or double-dose LNG

**Efficacy at 0-24h:**
• Cu-IUD: >99%
• Ulipristal: 94% (65% better than LNG)
• Levonorgestrel: 91%`,citation:[1,2,4],options:[{label:"Copper IUD",description:"Most effective + long-term contraception",next:"ec-iud"},{label:"Ulipristal (ella)",description:"Best oral option; Rx required",next:"ec-ulipristal"},{label:"Levonorgestrel (Plan B)",description:"OTC, immediate access",next:"ec-levonorgestrel"},{label:"Weight or drug interaction concerns",description:"Need special considerations",next:"ec-weight-check"}]},{id:"ec-method-standard",type:"question",module:2,title:"Method Selection: 24-72 Hours",body:`**Standard EC window** — all oral methods still effective.

**At 24-72h, efficacy:**
• Cu-IUD: >99%
• Ulipristal: 95% (42% better than LNG)
• Levonorgestrel: 87-90%

**Consider ulipristal over levonorgestrel if:**
• Weight >165 lbs or BMI >25
• Approaching 72h mark
• Want highest oral efficacy

**Levonorgestrel advantages:**
• OTC (no prescription wait)
• Lower cost (~$40 vs ~$50)`,citation:[1,2,4],options:[{label:"Copper IUD",description:"Most effective option",next:"ec-iud"},{label:"Ulipristal (ella)",description:"Better than LNG, especially near 72h",next:"ec-ulipristal"},{label:"Levonorgestrel (Plan B)",description:"OTC, effective if <72h",next:"ec-levonorgestrel"},{label:"Weight or drug interaction concerns",description:"Need special considerations",next:"ec-weight-check"}]},{id:"ec-method-late",type:"question",module:2,title:"Method Selection: 72-120 Hours",body:`**Extended window (3-5 days)** — levonorgestrel efficacy significantly reduced.

**At 72-120h, efficacy:**
• Cu-IUD: >99%
• Ulipristal: ~95% (maintains effectiveness)
• Levonorgestrel: 72-87% (declining)

**Ulipristal is PREFERRED** over levonorgestrel in this window — maintains efficacy while LNG drops significantly. [2,4]

**If ulipristal unavailable:**
• LNG is still better than nothing
• Consider double dose (3 mg) if weight >165 lbs`,citation:[2,4],options:[{label:"Copper IUD",description:"Gold standard — unaffected by timing",next:"ec-iud"},{label:"Ulipristal (ella)",description:"Maintains efficacy — preferred oral option",next:"ec-ulipristal"},{label:"Levonorgestrel only available",description:"Reduced efficacy but still reasonable",next:"ec-levonorgestrel"}]},{id:"ec-method-very-late",type:"info",module:2,title:"Method Selection: >120 Hours",body:`**Beyond 5 days** — limited options.

**Copper IUD may still work** if:
• Within 5 days of **ovulation** (not intercourse)
• Can determine ovulation timing from LMP/cycle
• Example: Intercourse day 7, ovulation day 14 → IUD on day 13 still effective

**If cycle timing uncertain:**
• Cu-IUD can still be placed if negative pregnancy test
• Efficacy less certain but still reasonable option

**Oral EC NOT effective** after 120 hours — do not offer LNG or UPA.

**Counsel on:**
• Pregnancy test in 2-3 weeks if period does not arrive
• Pregnancy options if test positive [2]`,citation:[2],next:"ec-iud",summary:"Only Cu-IUD may work beyond 5 days; oral EC not effective; counsel on pregnancy test timing"},{id:"ec-levonorgestrel",type:"info",module:3,title:"Levonorgestrel (Plan B)",body:`**Levonorgestrel 1.5 mg** — single dose oral EC.

**Brands:** Plan B One-Step, Take Action, My Way, AfterPill, others

**Dosing:**
• **Standard:** 1.5 mg x1 (or 2 × 0.75 mg tablets at once)
• **High-risk:** 3 mg x1 if on enzyme inducers OR weight >165 lbs

**Timing:**
| Window | Pregnancy Rate | Efficacy |
|--------|----------------|----------|
| <24h | 0.5% | 91% |
| <72h | 0.8% | 87-90% |
| 72-96h | 1.2% | 75-80% |
| 96-120h | 1.8% | 72-87% |

**Access:** OTC — no prescription, no age limit
**Cost:** ~$40-50

**Mechanism:** Inhibits/delays ovulation. Does NOT prevent implantation or harm existing pregnancy. [1,2]`,citation:[1,2],next:"ec-lng-counseling",summary:"LNG 1.5 mg x1; OTC no age limit; efficacy drops after 72h and with higher weight; double dose if enzyme inducers"},{id:"ec-lng-counseling",type:"info",module:3,title:"Levonorgestrel: Counseling Points",body:`**Patient counseling for levonorgestrel:**

**Expected effects:**
• Nausea (15-23%) — antiemetic usually not needed
• If vomiting within 2 hours, repeat dose
• Menstrual changes — period may come early or late
• Spotting or irregular bleeding common

**Return precautions:**
• Period >7 days late → pregnancy test
• Severe abdominal pain → evaluate for ectopic

**Contraception timing:**
• Can resume hormonal contraception **immediately** after LNG
• Use backup method (condom) for 7 days

**Weight considerations:**
• Efficacy may be reduced if weight >165 lbs or BMI >25
• Consider ulipristal or IUD if available
• LNG still better than nothing at any weight [2,4]`,citation:[2,4],next:"ec-disposition",summary:"Nausea 15-23%; repeat if vomit <2h; can resume hormonal contraception immediately; backup x7 days"},{id:"ec-ulipristal",type:"info",module:3,title:"Ulipristal Acetate (ella)",body:`**Ulipristal acetate 30 mg** — selective progesterone receptor modulator.

**Brand:** ella

**Dosing:** 30 mg x1 (no dose escalation for weight)

**Timing — maintains efficacy throughout window:**
| Window | Pregnancy Rate | vs LNG |
|--------|----------------|--------|
| <24h | 0.4-0.6% | 65% better |
| <72h | 0.9-1.8% | 42% better |
| 72-120h | Stable ~1% | Significantly better |

**Access:** Prescription required
**Cost:** ~$50 (insurance often covers)

**Advantages over LNG:**
• Maintains efficacy 72-120h (LNG declines)
• Better for weight >165 lbs
• More effective near ovulation

**Mechanism:** Delays ovulation even when LH surge has begun. [2,4,5]`,citation:[2,4,5],next:"ec-upa-counseling",summary:"UPA 30 mg x1; Rx only; maintains efficacy 72-120h; better for higher weight; 42-65% better than LNG"},{id:"ec-upa-counseling",type:"info",module:3,title:"Ulipristal: Counseling Points",body:`**Patient counseling for ulipristal:**

**Expected effects:**
• Similar side effects to LNG (nausea, headache, fatigue)
• If vomiting within 3 hours, repeat dose
• Menstrual changes common

**CRITICAL — Hormonal contraception timing:**
• **Wait 5 days** before starting hormonal contraception
• UPA blocks progesterone receptors — concurrent hormones reduce efficacy
• Use **barrier method only** for 5 days after UPA
• Then start hormonal method + backup for 7 more days

**Contraindications:**
• Current use of CYP3A4 inducers (phenytoin, rifampin, carbamazepine)
• If on enzyme inducers → use Cu-IUD or double-dose LNG instead

**Return precautions:**
• Same as LNG — late period, severe pain [2,5]`,citation:[2,5],next:"ec-disposition",summary:"WAIT 5 DAYS before hormonal contraception; barrier only for 5 days; contraindicated with enzyme inducers",safetyLevel:"warning"},{id:"ec-yuzpe",type:"info",module:3,title:"Yuzpe Method (Backup Option)",body:`**Yuzpe regimen** — combined estrogen-progestin EC.

**Use ONLY if LNG, UPA, and IUD unavailable.**

**Regimen:**
• **Dose 1:** 100 mcg ethinyl estradiol + 0.5 mg levonorgestrel
• **Dose 2:** Repeat in 12 hours

**Using COCs (example):**
• Lo Loestrin: N/A (EE too low)
• Levora, Nordette: 4 pills x2 (12h apart)
• Alesse, Levlite: 5 pills x2 (12h apart)
• Consult package insert for other brands

**Efficacy:** 56-86% (inferior to progestin-only methods)

**Side effects:**
• Nausea (54%), vomiting (16%)
• **Give antiemetic 1 hour before** (ondansetron 4 mg or meclizine 25 mg)

**Timing:** Within 72 hours; some efficacy to 120 hours [1,6]`,citation:[1,6],next:"ec-disposition",summary:"Backup option only; 100 mcg EE + 0.5 mg LNG x2 (12h apart); give antiemetic prophylaxis; 56-86% effective"},{id:"ec-iud",type:"info",module:4,title:"Copper IUD: Most Effective EC",body:`**Copper IUD (ParaGard)** — gold standard for emergency contraception.

**Efficacy:** >99% (pregnancy rate 0.1%)

**Timing:**
• Within 5 days of unprotected intercourse, OR
• Within 5 days of ovulation (if determinable)
• Can insert any time in cycle if pregnancy test negative

**Advantages:**
• **Highest efficacy** of any EC method
• **Unaffected by weight** or body habitus
• **Unaffected by timing** within window
• **Unaffected by medications** (enzyme inducers)
• **Long-term contraception** (up to 10 years)

**Mechanism:** Affects sperm motility and creates hostile uterine environment. Does NOT prevent implantation of fertilized egg — NOT an abortifacient. [2,7,8]`,citation:[2,7,8],next:"ec-iud-eligibility",summary:"Cu-IUD >99% effective; unaffected by weight/timing/meds; up to 5 days; provides long-term contraception"},{id:"ec-iud-eligibility",type:"question",module:4,title:"Copper IUD Eligibility",body:`**Screen for IUD eligibility:**

**Can insert in ED if:**
• Trained provider available
• Equipment available
• Patient desires IUD for EC + ongoing contraception

**Contraindications (CDC MEC Category 4):**
• Current pregnancy
• Current purulent cervicitis or PID
• Unexplained vaginal bleeding (until evaluated)
• Cervical/endometrial cancer
• Uterine cavity distortion (fibroids, anomaly)
• Wilson disease (copper overload)

**NOT contraindications:**
• Nulliparity
• Prior ectopic pregnancy
• STI risk factors
• Breastfeeding [7]`,citation:[7],options:[{label:"Eligible — proceed with insertion",description:"No contraindications, patient desires",next:"ec-iud-insertion"},{label:"Not eligible or not desired",description:"Contraindication or patient declines",next:"ec-method-early"},{label:"Refer to OB/GYN for insertion",description:"ED unable to insert, patient wants IUD",next:"ec-iud-referral"}]},{id:"ec-iud-insertion",type:"info",module:4,title:"Copper IUD Insertion",body:`**ED IUD insertion for EC:**

**Pre-procedure:**
• Pregnancy test (if not done)
• Bimanual exam for uterine position
• STI testing if high-risk (can insert before results)
• NSAIDs for pain (ibuprofen 400-600 mg)

**Procedure:**
• Standard IUD insertion technique
• Confirm string visibility and length
• Document string length in chart

**Post-procedure:**
• Cramping and spotting expected
• NSAIDs PRN for cramping
• String check in 4-6 weeks

**Counseling:**
• Heavier, longer periods for first 3-6 months
• Can remain in place up to 10 years
• Return if fever, severe pain, abnormal discharge, string changes [7]`,citation:[7],next:"ec-disposition",summary:"Standard insertion technique; NSAIDs for pain; string check 4-6 weeks; heavier periods first 3-6 months"},{id:"ec-iud-referral",type:"info",module:4,title:"IUD Referral",body:`**If unable to insert IUD in ED:**

**Urgent referral options:**
• OB/GYN clinic (next day if possible)
• Family planning clinic (Planned Parenthood)
• Primary care if trained

**Bridge therapy:**
• Give oral EC NOW (ulipristal or levonorgestrel)
• Oral EC can "bridge" until IUD placed
• IUD can still be placed within 5 days of intercourse

**Important timing:**
• If >72h since intercourse, use ulipristal (not LNG)
• Schedule IUD insertion ASAP
• Patient should abstain or use barrier until IUD placed

**Document:** Referral made, bridge EC provided, timing discussed [2]`,citation:[2],next:"ec-disposition",summary:"Give oral EC as bridge; schedule IUD ASAP; UPA preferred if >72h; abstain/barrier until IUD placed"},{id:"ec-weight-check",type:"question",module:5,title:"Weight Considerations",body:`**Weight affects oral EC efficacy** — levonorgestrel more than ulipristal.

**Evidence-based thresholds:**
• **>165 lbs (~75 kg) or BMI >25:** LNG efficacy reduced
• **>195 lbs (~89 kg) or BMI >30:** Both LNG and UPA efficacy reduced
• **Cu-IUD unaffected by weight**

**Recommendations by weight:**

| Weight | First Choice | Second Choice |
|--------|--------------|---------------|
| <165 lbs | Any method | — |
| 165-195 lbs | Cu-IUD or UPA | LNG (reduced efficacy) |
| >195 lbs | Cu-IUD | UPA (better than LNG) |

**Note:** LNG is still better than nothing at any weight. Do NOT withhold EC based on weight. [4,9]`,citation:[4,9],options:[{label:"<165 lbs — standard dosing",description:"All methods equally effective",next:"ec-method-early"},{label:"165-195 lbs — prefer UPA or IUD",description:"LNG efficacy reduced",next:"ec-ulipristal"},{label:">195 lbs — prefer Cu-IUD",description:"Best option for higher weights",next:"ec-iud"},{label:"Check drug interactions first",description:"On enzyme-inducing medications",next:"ec-drug-interactions"}]},{id:"ec-drug-interactions",type:"info",module:5,title:"Drug Interactions",body:`**CYP3A4 enzyme inducers** significantly reduce oral EC efficacy.

**Medications that reduce EC efficacy:**

**Anticonvulsants:**
• Phenytoin (Dilantin)
• Carbamazepine (Tegretol)
• Phenobarbital
• Oxcarbazepine
• Topiramate (>200 mg/day)

**Antibiotics:**
• Rifampin (most potent)
• Rifabutin

**Antiretrovirals:**
• Efavirenz, nevirapine
• Some protease inhibitors

**Other:**
• St. John's Wort
• Griseofulvin

**Management:**
• **Ulipristal:** Contraindicated — do NOT use
• **Levonorgestrel:** Double dose to 3 mg
• **Copper IUD:** Unaffected — preferred option

**Duration:** Effect persists 4 weeks after stopping inducer [2,10]`,citation:[2,10],next:"ec-drug-interaction-choice",summary:"Enzyme inducers reduce oral EC efficacy; UPA contraindicated; double LNG to 3 mg; Cu-IUD unaffected",safetyLevel:"warning"},{id:"ec-drug-interaction-choice",type:"question",module:5,title:"EC Choice with Drug Interactions",body:`**Patient on enzyme-inducing medication:**

Choose the best option based on availability and patient preference.`,citation:[2,10],options:[{label:"Copper IUD",description:"Unaffected by enzyme inducers — best option",next:"ec-iud"},{label:"Levonorgestrel 3 mg (double dose)",description:"If IUD unavailable; reduced but present efficacy",next:"ec-lng-high-dose"}]},{id:"ec-lng-high-dose",type:"info",module:5,title:"High-Dose Levonorgestrel",body:`**Levonorgestrel 3 mg** — for enzyme inducers or weight >165 lbs.

**Dosing:** 3 mg x1 (double the standard dose)

**How to give:**
• Two 1.5 mg tablets (Plan B) at once, OR
• Four 0.75 mg tablets at once

**Evidence:**
• UK FSRH recommends doubling for enzyme inducers
• Mixed evidence for weight-based doubling (2024 study showed no clear benefit)
• Reasonable to offer when Cu-IUD or UPA unavailable

**Side effects:** Same as standard dose — may have slightly more nausea

**Counseling:** Same as standard LNG — backup method for 7 days [2,10]`,citation:[2,10],next:"ec-lng-counseling",summary:"LNG 3 mg x1 for enzyme inducers or high weight; give 2 × 1.5 mg tablets; same counseling as standard dose"},{id:"ec-contraindications",type:"info",module:5,title:"Contraindications & Safety",body:`**ACOG/CDC: "No absolute medical contraindications to EC."**

**NOT contraindications to oral EC:**
• Existing pregnancy (won't work, but won't harm)
• History of ectopic pregnancy
• Breastfeeding (safe for infant)
• History of VTE/thromboembolism
• Migraine with aura
• Liver disease
• Cardiovascular disease

**Ulipristal-specific:**
• Avoid if on enzyme-inducing medications
• Avoid in severe hepatic impairment (theoretical)

**Copper IUD contraindications:**
• Current pregnancy
• Active PID/cervicitis
• Wilson disease
• Uterine cavity distortion

**Yuzpe-specific:**
• May avoid in migraine with aura (estrogen component)
• Single-dose estrogen exposure is minimal risk [2,3,7]`,citation:[2,3,7],next:"ec-legal-overview",summary:"No absolute contraindications to oral EC; IUD has standard IUD contraindications; safe in pregnancy (ineffective but not harmful)"},{id:"ec-legal-overview",type:"info",module:5,title:"Legal Status Overview",body:`**Emergency contraception is LEGAL in all 50 states.**

**FDA classification:**
• EC is a **contraceptive**, NOT an abortifacient
• Dec 2022 label update: "does not terminate pregnancy"
• Mechanism: prevents ovulation, does NOT disrupt implantation

**Access by method:**

| Method | Access | Age Limit |
|--------|--------|----------|
| Plan B | OTC | None |
| ella | Rx | None |
| Cu-IUD | Provider | None |

**Restrictive states (TX, ID, OK, LA, AR):**
• Plan B: Legal, OTC, no restrictions
• ella: Legal with prescription
• Cu-IUD: Legal, standard of care

**See [Legal Considerations tool](#/info/ec-legal-guide) for state-specific details.** [11]`,citation:[11],next:"ec-disposition",summary:"EC legal in all states; FDA labeled non-abortifacient; Plan B OTC no age limit; ella Rx; Cu-IUD standard of care"},{id:"ec-disposition",type:"result",module:6,title:"EC Disposition & Follow-up",body:`**Discharge instructions:**

**Expected effects:**
• Nausea, headache, fatigue — usually mild
• Menstrual changes — period may be early or late
• Spotting or irregular bleeding

**Return precautions:**
• Period >7 days late → pregnancy test
• Severe abdominal pain → evaluate for ectopic
• Heavy bleeding → evaluate

**Ongoing contraception:**
• **After LNG:** Start hormonal method immediately + backup x7 days
• **After UPA:** Wait 5 days, then start hormonal + backup x7 days
• **After Cu-IUD:** Already protected; no additional method needed

**Follow-up:**
• PCP or OB/GYN for contraception counseling
• If IUD placed: string check 4-6 weeks
• STI testing if indicated [2]`,recommendation:"Provide EC immediately. Counsel on expected effects and return precautions. Discuss ongoing contraception. Follow up with PCP/OB-GYN.",confidence:"definitive",citation:[2]},{id:"ec-assault-considerations",type:"info",module:6,title:"Sexual Assault Considerations",body:`**EC in sexual assault cases:**

**Standard of care:**
• Offer EC to ALL sexual assault survivors
• Should be offered regardless of patient's stated desire for pregnancy
• Patient may accept or decline

**Hospital requirements (most states):**
• Must provide information about EC
• May be required to offer or dispense EC
• Some states require direct dispensing

**Texas:**
• Must provide information about EC
• NOT required to dispense (patient may go to pharmacy)
• Plan B available OTC at pharmacy

**Catholic/Ascension hospitals:**
• Require **serum LH testing** before Plan B
• Plan B given only if LH **outside 19.18-103.03 mIU/mL**
• ella, Cu-IUD NOT permitted
• [See Catholic Hospital Protocol](#/info/ec-catholic-protocol) for full algorithm

**Documentation:**
• Offer documented in chart
• Patient acceptance or refusal documented
• If declined, offer to revisit decision before discharge

**See SANE/SAFE protocol for complete assault evaluation.** [12,13]`,citation:[12,13],next:"ec-disposition",summary:"Offer EC to all assault survivors; Catholic hospitals require LH testing; document offer and decision"}],d=[{num:1,text:"ACOG Practice Bulletin No. 152: Emergency Contraception. Obstet Gynecol. 2015;126(3):e1-e11. Reaffirmed 2023."},{num:2,text:"Curtis KM et al. U.S. Selected Practice Recommendations for Contraceptive Use, 2024. MMWR. 2024;73(RR-3):1-77."},{num:3,text:"Cleland K et al. The efficacy of intrauterine devices for emergency contraception: a systematic review. Hum Reprod. 2012;27(7):1994-2000."},{num:4,text:"Glasier A et al. Ulipristal acetate versus levonorgestrel for emergency contraception: a randomised non-inferiority trial and meta-analysis. Lancet. 2010;375(9714):555-562."},{num:5,text:"Brache V et al. Ulipristal acetate prevents ovulation more effectively than levonorgestrel. Contraception. 2013;88(5):611-618."},{num:6,text:"Task Force on Postovulatory Methods of Fertility Regulation. Randomised controlled trial of levonorgestrel versus the Yuzpe regimen of combined oral contraceptives for emergency contraception. Lancet. 1998;352(9126):428-433."},{num:7,text:"Curtis KM et al. U.S. Medical Eligibility Criteria for Contraceptive Use, 2024. MMWR. 2024;73(RR-4):1-126."},{num:8,text:"Turok DK et al. Copper IUD for Emergency Contraception: Clinical Practice and Mechanisms of Action. Semin Reprod Med. 2021;39(1-2):47-53."},{num:9,text:"Kapp N et al. Effect of body weight and BMI on the efficacy of levonorgestrel emergency contraception. Contraception. 2015;91(6):497-499."},{num:10,text:"Faculty of Sexual and Reproductive Healthcare. Drug Interactions with Hormonal Contraception. FSRH Clinical Guideline. 2024."},{num:11,text:"Guttmacher Institute. Emergency Contraception: State Laws and Policies. 2024."},{num:12,text:"ACEP Clinical Policy: Management of the Adult Patient After Sexual Assault. Ann Emerg Med. 2019."},{num:13,text:"Ascension Texas Sexual Assault EC Protocol. Rev. 2.20.25. Per Ethical and Religious Directives for Catholic Health Care Services (Directive 36)."}];export{c as EMERGENCY_CONTRACEPTION_NODES,b as EMERGENCY_CONTRACEPTION_MODULE_LABELS,a as EMERGENCY_CONTRACEPTION_CRITICAL_ACTIONS,d as EMERGENCY_CONTRACEPTION_CITATIONS};
