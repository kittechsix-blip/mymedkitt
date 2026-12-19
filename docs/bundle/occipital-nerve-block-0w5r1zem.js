import"./shared-6bmb288d.js";var a=[{id:"onb-start",type:"info",module:1,title:"Greater Occipital Nerve Block — ED Procedure",body:`Bedside peripheral block for cluster headache rescue, occipital neuralgia, cervicogenic headache, post-traumatic headache, hemicrania continua, and refractory status migrainosus.

Open first:
- [Procedure Steps Summary](#/info/onb-steps)
- [Anatomy Reference](#/node/onb-anatomy-ref)
- [Stop / Pitfalls](#/info/onb-stop)

Return to [Headache Hub](#/tree/headache-hub) for the broader workup if diagnosis is uncertain.`,citation:[1,2],next:"onb-indication",summary:"Peripheral block: 5-15 min onset, 4-6 h LA duration, ~78% acute cluster response.",safetyLevel:"warning"},{id:"onb-indication",type:"question",module:1,title:"Why Are You Blocking?",body:"Confirm a benign headache phenotype has been worked up. Secondary causes (SAH, dissection, CVST, AACG, hypertensive emergency, meningitis) MUST be excluded first.",options:[{label:"Cluster headache — acute attack",description:"Severe unilateral periorbital/temporal pain with autonomic features; failed O2 + SQ triptan or contraindication",next:"onb-contra",urgency:"urgent"},{label:"Cluster headache — bridge therapy",description:"Active cluster bout; transitioning to verapamil prophylaxis; oral steroid contraindicated",next:"onb-contra",urgency:"urgent"},{label:"Occipital neuralgia",description:"Paroxysmal sharp shooting pain in GON distribution; tender over GON; reproducible on palpation",next:"onb-contra",urgency:"routine"},{label:"Cervicogenic / post-traumatic HA",description:"Unilateral headache with cervical movement triggers, or persistent post-traumatic occipital pain",next:"onb-contra",urgency:"routine"},{label:"Status migrainosus — refractory",description:"Migraine >72 h refractory to IV cocktail (Metoclopramide + Diphenhydramine + Ketorolac + Dexamethasone + IVF) and DHE",next:"onb-contra",urgency:"urgent"},{label:"Diagnosis unclear — return to hub",description:"Send back through the Headache Hub red-flag screener first",next:"onb-no-indication"}],citation:[1,2,3,5],summary:"Cluster (acute + bridge), occipital neuralgia, cervicogenic, post-traumatic, refractory status migrainosus."},{id:"onb-no-indication",type:"result",module:1,title:"Return to Headache Hub for Workup",body:`No clear indication for occipital block. Re-screen for red flags + complete diagnostic workup before considering a procedural option.

Open [Headache Hub](#/tree/headache-hub).`,recommendation:"Do not perform ONB without a defined indication.",confidence:"definitive",citation:[1,3],safetyLevel:"warning"},{id:"onb-contra",type:"info",module:2,title:"Contraindications + Pre-procedure Checks",body:`Absolute:
- Overlying skin infection at injection site
- Known allergy to local anesthetic class (amide LA cross-reactivity is rare; ester allergy is more common)
- Patient refusal

Relative — escalate / consult:
- Therapeutic anticoagulation (INR >3, new DOAC dose <24 h, unfractionated heparin gtt) — per ASRA 2018 deep peripheral block guidance, ONB is superficial and bleeding risk is low, but document risk/benefit
- Prior skull defect / craniectomy at injection site (palpate carefully, ultrasound if available)
- Active occipital scalp pathology (alopecia areata in injection field, cellulitis, prior infection)
- Pregnancy: LA is generally safe; AVOID steroid adjunct (use LA-only)

Confirm:
1. Informed verbal/written consent (vasovagal, transient numbness, alopecia at site if steroid used, intra-arterial injection risk)
2. Allergies (LA, latex, antiseptic)
3. Anticoagulation status + last dose
4. IV access if vasovagal-prone or anxious patient
5. Monitor in place for 15 min post-procedure`,citation:[2,4,14,15],next:"onb-anatomy-ref",summary:"No skin infection, no LA allergy, document anticoag risk/benefit; no steroid in pregnancy.",safetyLevel:"critical"},{id:"onb-anatomy-ref",type:"info",module:2,title:"Greater occipital nerve • Surface landmarks",body:`Greater Occipital Nerve (GON):
- Origin: medial branch of C2 dorsal ramus
- Emerges through trapezius/semispinalis capitis ~2-3 cm lateral to midline at the level of the superior nuchal line
- Landmark: ~1/3 of the distance from external occipital protuberance (inion) to the mastoid process
- Usually lies just medial to the occipital artery (palpate the artery to avoid intra-arterial injection)

Lesser Occipital Nerve (LON):
- Origin: C2-C3 (cervical plexus, sensory)
- Located lateral to GON, approximately 2/3 of the way from inion to mastoid along the superior nuchal line

Clinical pearl: when targeting cluster headache, blocking GON alone is often sufficient (78% acute response). For occipital neuralgia or post-traumatic HA, consider a combined GON + LON block on the symptomatic side.`,images:[{src:"images/occipital-nerve-block/surface-gon.jpg",alt:"Posterior scalp, patient right. The greater occipital nerve target is about one-third from the midline occipital prominence toward the mastoid behind the ear. The pulse marker lies just lateral in this example.",caption:"Teal ring = approximate greater occipital nerve (GON) target. Red diamond = example pulse location. Palpate each patient and avoid the artery. Mirror for the left side. AI illustration · myMedKitt."}],citation:[6,7,17,18,19],next:"onb-setup",summary:"Start at the midline occipital prominence (inion). Mark about one-third toward the mastoid behind the ear."},{id:"onb-setup",type:"info",module:3,title:"Setup — Patient + Equipment",body:`Patient position:
- Seated with head flexed forward, forehead resting on a pillow (preferred), OR
- Prone if cluster patient cannot tolerate sitting up

Equipment:
- 3 mL syringe
- 25-27 gauge needle (1-1.5 inch / 25-38 mm)
- Chlorhexidine or alcohol prep
- Sterile gloves (clean technique acceptable; full sterile is overkill for a superficial peripheral block)
- 2x2 gauze for hemostasis
- Adhesive bandage

Medications — choose one:
- [Bupivacaine 0.5%](#/drug/bupivacaine/occipital nerve block) 2-3 mL PLAIN (no epinephrine — risk of vasoconstriction near vertebral system)
- [Lidocaine 1-2%](#/drug/lidocaine/occipital nerve block) 2-3 mL PLAIN if bupivacaine unavailable or shorter duration desired

Optional steroid adjunct — case-dependent:
- [Methylprednisolone depot](#/drug/methylprednisolone/occipital nerve block) 40 mg mixed with LA, OR
- [Dexamethasone](#/drug/dexamethasone/occipital nerve block) 4 mg mixed with LA

Evidence note: RCTs (Ashkenazi 2008, Cuadrado 2017) show steroid does NOT add benefit beyond LA-alone for cluster. Steroid adjunct is reasonable for cervicogenic headache and hemicrania continua only. Avoid steroid in pregnancy and in repeated blocks (alopecia, Cushingoid features).`,citation:[2,8,9,10],next:"onb-mark",summary:"Seated head-down or prone; 25-27 ga needle; bupivacaine 0.5% PLAIN 2-3 mL; steroid only for cervicogenic."},{id:"onb-mark",type:"info",module:3,title:"Step 1 • Mark the injection site",body:`1. Palpate the **inion**, the midline bony prominence on the back of the skull.
2. Find the **mastoid process** just behind the ear on the side to be blocked.
3. Trace the line from the inion to the mastoid. Mark the **first third** for the greater occipital nerve (GON).
4. Palpate for the occipital artery near the mark. The GON usually lies just medial to the pulse, toward the midline. Anatomy varies. Avoid the artery. If landmarks are uncertain, pause and obtain ultrasound guidance or assistance.
5. For a separate lesser occipital nerve (LON) block, the approximate target is **two-thirds** from the inion toward the mastoid.
6. Prep skin with chlorhexidine or alcohol and let dry.`,images:[{src:"images/occipital-nerve-block/surface-gon.jpg",alt:"Posterior scalp, patient right. The greater occipital nerve target is about one-third from the midline occipital prominence toward the mastoid behind the ear. The pulse marker lies just lateral in this example.",caption:"Teal ring = approximate greater occipital nerve (GON) target. Red diamond = example pulse location. Palpate each patient and avoid the artery. Mirror for the left side. AI illustration · myMedKitt."}],citation:[6,7,8,17,18,19],next:"onb-inject",summary:"GON ≈ ⅓ from inion toward mastoid. Palpate the artery and avoid its pulse."},{id:"onb-inject",type:"info",module:3,title:"Step 2 — Inject",body:`1. Hold the syringe perpendicular to the skull.
2. Advance the needle slowly until you contact bone (skull is the safety stop — prevents intracranial penetration).
3. Withdraw 1-2 mm off bone.
4. **ASPIRATE** before injecting. If blood returns → withdraw, redirect 1-2 mm medially, re-aspirate. Intra-arterial injection into the occipital artery (which feeds into the vertebral system via collaterals) can cause seizure or transient neurologic symptoms.
5. Inject 2-3 mL of LA (± steroid adjunct) in a slow, steady manner over ~30 seconds. Patient may report referred pressure or transient sharp pain — normal.
6. Withdraw needle, apply pressure with gauze for 1-2 min, place bandage.
7. Repeat on contralateral side ONLY if bilateral indication (cluster is unilateral — only block the symptomatic side; bilateral block for migraine variants is acceptable per AHS).

**Maximum safe LA dose:** Bupivacaine plain ~2 mg/kg (e.g., 14 mg for 70 kg = ~3 mL of 0.5%); Lidocaine plain ~4.5 mg/kg.`,citation:[8,9,16],next:"onb-aspirate-positive",summary:"Contact bone, withdraw 1-2 mm, ASPIRATE, inject 2-3 mL slowly.",safetyLevel:"critical"},{id:"onb-aspirate-positive",type:"question",module:3,title:"Aspirate Returned Blood — What Now?",body:"You aspirated before injecting (good) and got blood return. The occipital artery runs near the GON target. Do NOT inject at this position.",options:[{label:"Withdraw and redirect medially 1-2 mm",description:"GON usually lies just medial to the artery. Re-aspirate. Inject only if dry.",next:"onb-post-procedure",urgency:"urgent"},{label:"Abort the procedure",description:"If unable to redirect to a dry pocket after 2 attempts, do not proceed. Discuss alternative (sphenopalatine block, pharmacologic) with patient.",next:"onb-post-procedure"}],citation:[8,15],safetyLevel:"critical"},{id:"onb-post-procedure",type:"info",module:4,title:"Post-procedure Care",body:`Immediate:
- Observe for 15 min for vasovagal syncope (1-3% incidence)
- Document baseline + post-procedure neuro exam (especially the GON sensory distribution — occiput, vertex, posterior scalp)
- Onset of relief: 5-15 minutes for cluster
- LA-only duration: 4-6 hours (bupivacaine) or 1-2 hours (lidocaine)
- LA + steroid duration: weeks to months (for cervicogenic / hemicrania continua)

Discharge instructions:
- Numbness in occipital distribution is expected for 4-6 h (or longer with steroid)
- Mild local soreness for 1-2 days is normal
- Return precautions: severe new headache, fever, expanding hematoma, neurologic deficit beyond expected numbness, signs of infection at injection site
- Follow-up with neurology / headache specialist within 1-2 weeks for outpatient prophylaxis planning
- If this was a CLUSTER acute block: also discharge with verapamil-bridge plan (see [Cluster Headache](#/tree/cluster-headache))`,citation:[12,13,19],next:"onb-complications",summary:"Observe 15 min, document neuro exam, onset 5-15 min, LA 4-6h, return for fever/deficit/expanding hematoma."},{id:"onb-complications",type:"info",module:4,title:"Complications + Recognition",body:`Common (1-5%):
- Vasovagal syncope — preventable with supine positioning post-procedure + 15 min observation
- Local soreness 1-2 days
- Transient occipital numbness extending beyond intended duration

Uncommon but serious:
- **Intra-arterial injection (occipital artery → vertebral collateral)** — can cause seizure, transient neurologic deficit, or stroke. PREVENT by aspirating before every injection.
- Infection at injection site (rare with clean technique; treat as cellulitis if it occurs)
- Persistent neuropathic pain or paresthesia in GON distribution (rare; usually self-limited)
- Alopecia at injection site (with steroid use; usually patchy and reversible)
- Cushingoid features with repeated steroid blocks (limit to ≤4 per year)
- Allergic reaction (rare; amide LA cross-reactivity is uncommon)

**Action if complication suspected:**
- Seizure / neuro deficit → immediate stroke workup ([SAH](#/tree/sah) / [ICH](#/tree/ich) protocol depending on findings)
- Infection → standard cellulitis workup + treatment
- Expanding hematoma → direct pressure, observation, ultrasound if concerning`,citation:[11,12,15],next:"onb-doc",summary:"Vasovagal 1-3%, intra-arterial → seizure/deficit, alopecia/Cushingoid with steroid.",safetyLevel:"warning"},{id:"onb-doc",type:"result",module:4,title:"Procedure Note Template",body:`**Procedure:** Greater occipital nerve block, [right/left/bilateral]
**Indication:** [Cluster headache acute attack / Cluster bridge / Occipital neuralgia / Cervicogenic HA / Post-traumatic HA / Status migrainosus refractory]
**Consent:** Verbal informed consent obtained; risks of vasovagal, transient numbness, intra-arterial injection, infection, alopecia (if steroid) discussed; patient agrees to proceed.
**Landmarks:** Inion and mastoid palpated; injection point marked 1/3 distance from inion to mastoid along superior nuchal line; artery assessment and final injection site: [document findings].
**Prep:** Chlorhexidine prep × 1; sterile technique.
**Agent:** [Bupivacaine 0.5% 2-3 mL plain / Lidocaine 1-2% 2-3 mL plain] [± Methylprednisolone 40 mg / Dexamethasone 4 mg].
**Technique:** 25-gauge needle advanced perpendicular to bone, withdrawn 1-2 mm, negative aspiration, slow injection over 30 sec.
**Tolerance:** Patient tolerated well; no complications.
**Post-procedure:** Onset of numbness at [X] min; pain relief at [X] min (cluster); observed 15 min; no vasovagal symptoms; discharged with return precautions and [follow-up plan].`,recommendation:"Document indication, landmarks, agent, aspiration, response, and disposition.",confidence:"definitive",citation:[12,13,19],summary:"Procedure note must capture: indication, consent, landmarks, agent, aspiration, response, observation, dispo."}],b=[{text:"Exclude SAH, dissection, CVST, AACG, meningitis before performing ONB for any headache complaint.",nodeId:"onb-indication"},{text:"No skin infection, no LA allergy; document anticoagulation risk/benefit.",nodeId:"onb-contra"},{text:"The GON usually lies just medial to the occipital artery. Palpate and avoid the artery.",nodeId:"onb-mark"},{text:"ASPIRATE before every injection — intra-arterial → vertebral collateral → seizure risk.",nodeId:"onb-inject"},{text:"Observe for 15 min post-procedure for vasovagal syncope.",nodeId:"onb-post-procedure"},{text:"Avoid steroid adjunct in pregnancy — use LA-only.",nodeId:"onb-contra"},{text:"Limit repeated steroid-containing occipital blocks to ≤4 per year (Cushingoid features, alopecia at site).",nodeId:"onb-complications"}],c=[{num:1,text:"Robbins MS, Starling AJ, Pringsheim TM, Becker WJ, Schwedt TJ. Treatment of Cluster Headache: The American Headache Society Evidence-Based Guidelines. Headache. 2016;56(7):1093-1106. PMID 27432623. (Verified current as of this audit — no superseding AHS cluster headache guideline has been published.)"},{num:2,text:"Blumenfeld A, Ashkenazi A, Napchan U, et al. Expert consensus recommendations for the performance of peripheral nerve blocks for headaches—a narrative review. Headache. 2013;53(3):437-446. PMID 23406160."},{num:3,text:"Headache Classification Committee of the International Headache Society (IHS). The International Classification of Headache Disorders, 3rd edition. Cephalalgia. 2018;38(1):1-211. PMID 29368949. (ICHD-3)"},{num:4,text:"Horlocker TT, Vandermeuelen E, Kopp SL, Gogarten W, Leffert LR, Benzon HT. Regional Anesthesia in the Patient Receiving Antithrombotic or Thrombolytic Therapy: American Society of Regional Anesthesia and Pain Medicine Evidence-Based Guidelines (Fourth Edition). Reg Anesth Pain Med. 2018;43(3):263-309. PMID 29561531. NOTE: superseded by the fifth edition — see reference 14."},{num:5,text:"Ailani J, Burch RC, Robbins MS; Board of Directors of the American Headache Society. The American Headache Society Consensus Statement: Update on integrating new migraine treatments into clinical practice. Headache. 2021;61(7):1021-1039. PMID 34160823."},{num:6,text:"Tubbs RS, Salter EG, Wellons JC 3rd, Blount JP, Oakes WJ. Landmarks for the identification of the cutaneous nerves of the occiput and nuchal regions. Clin Anat. 2007;20(3):235-238. PMID 16944523."},{num:7,text:"Loukas M, El-Sedfy A, Tubbs RS, et al. Identification of greater occipital nerve landmarks for the treatment of occipital neuralgia. Folia Morphol (Warsz). 2006;65(4):337-342. PMID 17171613."},{num:8,text:"Tobin J, Flitman S. Occipital nerve blocks: when and what to inject? Headache. 2009;49(10):1521-1533. PMID 19674126."},{num:9,text:"Ashkenazi A, Matro R, Shaw JW, Abbas MA, Silberstein SD. Greater occipital nerve block using local anaesthetics alone or with triamcinolone for transformed migraine: a randomised comparative study. J Neurol Neurosurg Psychiatry. 2008;79(4):415-417. PMID 17682008."},{num:10,text:"Cuadrado ML, Aledo-Serrano A, Navarro P, et al. Short-term effects of greater occipital nerve blocks in chronic migraine: A double-blind, randomised, placebo-controlled clinical trial. Cephalalgia. 2017;37(9):864-872. PMID 27296456."},{num:11,text:"Lavin PJ, Workman R. Cushing syndrome induced by serial occipital nerve blocks containing corticosteroids. Headache. 2001;41(9):902-904. PMID 11703480."},{num:12,text:"Levin M. Nerve blocks in the treatment of headache. Neurotherapeutics. 2010;7(2):197-203. PMID 20430319."},{num:13,text:"Leroux E, Valade D, Taifas I, et al. Suboccipital steroid injections for transitional treatment of patients with more than two cluster headache attacks per day: a randomised, double-blind, placebo-controlled trial. Lancet Neurol. 2011;10(10):891-897. PMID 21903477."},{num:14,text:"Kopp SL, Vandermeulen E, McBane RD, Perlas A, Leffert L, Horlocker T. Regional anesthesia in the patient receiving antithrombotic or thrombolytic therapy: American Society of Regional Anesthesia and Pain Medicine Evidence-Based Guidelines (fifth edition). Reg Anesth Pain Med. 2025 Oct 17 [Epub ahead of print]. doi:10.1136/rapm-2024-105766. PMID 39880411. (Supersedes the fourth edition, reference 4.)"},{num:15,text:"Stern JI, Chiang CC, Kissoon NR, Robertson CE. Narrative review of peripheral nerve blocks for the management of headache. Headache. 2022;62(9):1077-1092. PMID 36286600."},{num:16,text:"Birnbaumer DM, ed. Roberts and Hedges’ Clinical Procedures in Emergency Medicine and Acute Care. 8th ed. Philadelphia: Elsevier; 2025. Ch. 29, Local and Topical Anesthesia (maximum recommended local anesthetic doses). ISBN 9780323779227."},{num:17,text:"ASRA. Overview of Occipital Neuralgia and Greater Occipital Nerve Blocks. https://asra.com/news-publications/asra-newsletter/newsletter-item/asra-news/2019/08/07/overview-of-occipital-neuralgia-and-greater-occipital-nerve-blocks"},{num:18,text:"Peripheral nerve blocks for headache disorders. Practical Neurology. https://pn.bmj.com/content/21/1/30"},{num:19,text:"Cohen SP et al. Occipital nerve interventions. Pain. 2015. Section 2.4, landmark technique. https://pmc.ncbi.nlm.nih.gov/articles/PMC4697830/"}],d=a.length,e=["Indication","Pre-procedure","Technique","Post-procedure"];export{d as OCCIPITAL_NERVE_BLOCK_NODE_COUNT,a as OCCIPITAL_NERVE_BLOCK_NODES,e as OCCIPITAL_NERVE_BLOCK_MODULE_LABELS,b as OCCIPITAL_NERVE_BLOCK_CRITICAL_ACTIONS,c as OCCIPITAL_NERVE_BLOCK_CITATIONS};
