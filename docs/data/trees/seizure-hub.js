// MedKitt — Seizure Hub (EM canonical + Neurology cross-list, type: 'hub')
//
// 6-Module chief complaint hub:
//   1. Sick Check (with can't-miss list)
//   2. Ask, Differential, Workup, Negative Workup
//   3. Rule In / Rule Out (branches -> deep-dive consults)
//   4. Rescue / Reassess
//   5. Imaging
//   6. Disposition
//
// CROSS-LINK DIRECTIONALITY (R8): hub links INTO splits; splits never link back.
// All outbound #/tree/ targets validated against the repo on 2026-07-12.
export const SEIZURE_HUB_NODES = [
    // ============================================================
    // Module 1 — Sick Check
    // ============================================================
    {
        id: 'sz-start',
        type: 'info',
        module: 1,
        title: 'Seizure Hub — Is This Still Seizing?',
        body: '**First 60 seconds \u2014 is the patient actively convulsing?**\n- **YES, still seizing:** this is (or is becoming) status epilepticus. Go straight to [Status Epilepticus](#/tree/status-epilepticus). Point-of-care glucose, IV access, benzo NOW (do not wait for the 5-minute clock if convulsing on arrival).\n- **NO, postictal or recovered:** sort sick vs not-sick, then work the cause below.\n\n**Scan in 30 seconds:** [1]\n- **Pulse** \u2014 brief stiffening or jerking can be the start of cardiac arrest. Check a pulse and the monitor before calling it a seizure. [104]\n- **Airway** \u2014 postictal patients obstruct; position, suction, jaw thrust, NPA. Do NOT reflexively intubate a self-resolving seizure.\n- **Glucose** \u2014 fingerstick on EVERYONE. Hypoglycemia is the fastest reversible cause. [Hypoglycemia](#/tree/hypoglycemia)\n- **Vitals** \u2014 fever (CNS infection, serotonin syndrome, sympathomimetic), hypertension (eclampsia, PRES, ICH), hypoxia, temp.\n- **Pregnancy** \u2014 any reproductive-age female: could this be [Eclampsia](#/tree/eclampsia)? Magnesium is the drug.\n- **Trauma** \u2014 tongue laceration, posterior shoulder dislocation, head strike from the fall.\n- **Pupils / focal deficit** \u2014 asymmetry points to structural cause.\n\n'
            + '**\u26A0\uFE0F DO NOT MISS**\n'
            + '1. **Status epilepticus** — Clue: convulsing for 5 min or more, or repeated seizures without recovery between them [16] · Rule out: full return to baseline makes it unlikely; if not waking, get an urgent EEG for ongoing electrical seizures [17]. Treat NOW, do not wait. [Consult](#/tree/status-epilepticus)\n'
            + '2. **Hypoglycemia** — Clue: any seizure, especially with insulin or a sulfonylurea, alcohol use or poor intake [18][19] · Rule out: immediate bedside glucose on EVERY seizing patient before anything else [20]. [Consult](#/tree/hypoglycemia)\n'
            + '3. **Eclampsia** — Clue: new seizure in pregnancy or up to 6 weeks postpartum, even without earlier warning signs [21] · Rule out: pregnancy test, and ask about delivery in the last 6 weeks; blood pressure and urine protein; normal values do not exclude it; image if atypical or focal [21][22]. Magnesium, not just benzos. [5] [Consult](#/tree/eclampsia)\n'
            + '4. **Subarachnoid hemorrhage** — Clue: seizure with sudden severe headache, neck stiffness or collapse [23] · Rule out: non-contrast head CT; a normal CT is reliable only within 6 hours of headache onset in an alert patient with a normal examination; if later, not back to baseline or still suspected, add LP or CT angiography [24]. [Consult](#/tree/sah)\n'
            + '5. **Intracerebral hemorrhage** — Clue: seizure with a new focal deficit, severe hypertension or anticoagulant use [25] · Rule out: emergent non-contrast head CT, or MRI [40][41]. [Consult](#/tree/ich)\n'
            + '6. **Cerebral venous sinus thrombosis** — Clue: seizure with headache, especially postpartum, on estrogen or with thrombophilia [15][26] · Rule out: CT or MR venography; a plain CT or D-dimer alone is not enough [15][27]. [Consult](#/tree/cvst)\n'
            + '7. **Bacterial meningitis** — Clue: seizure with any two of headache, fever, neck stiffness and altered mental status [28] · Rule out: lumbar puncture with cell count, glucose, protein, Gram stain and culture; do not delay antibiotics [7][29]. [Consult](#/tree/meningitis)\n'
            + '8. **Herpes simplex encephalitis** — Clue: seizure with fever, headache, and new confusion or personality change [30] · Rule out: CSF HSV PCR plus MRI; start acyclovir first, and repeat the PCR if an early test is negative but suspicion stays high [14][31]. [Consult](#/tree/meningitis)\n'
            + '9. **Hyponatremia** — Clue: seizure with vomiting or confusion, thiazide use, endurance exercise or excess water intake [10][32] · Rule out: serum sodium [32]. [Consult](#/tree/sodium)\n'
            + '10. **Tricyclic antidepressant overdose** — Clue: seizure with possible overdose, hypotension, sedation or anticholinergic signs [33] · Rule out: 12-lead ECG for a wide QRS; repeat it, and do not rely on a serum drug level [33]. [Consult](#/tree/tca-toxidrome)\n'
            + '11. **Alcohol withdrawal seizure** — Clue: generalized seizure 6-48 hours after the last drink, with tremor, sweating or tachycardia [9][20] · Rule out: timing must fit, and other causes must be checked: glucose, electrolytes, and head CT if focal, injured or slow to recover [20]. [Consult](#/tree/alcohol-withdrawal)\n'
            + '12. **Cardiac arrhythmia with convulsive syncope** — Clue: exertional or sudden collapse, brief jerking, fast recovery, heart disease or family sudden death [34] · Rule out: 12-lead ECG and cardiac monitoring; prolonged monitoring if suspicion stays high [34]. Long QTc: [Torsades](#/tree/torsades-de-pointes) · wide fast rhythm: [Ventricular Tachycardia](#/tree/ventricular-tachycardia) · ECG not diagnostic: [Syncope](#/tree/syncope)\n'
            + '13. **Traumatic brain injury** — Clue: head injury before or during the event, scalp wound, older age or anticoagulant use [46] · Rule out: non-contrast head CT [46]. [Consult](#/tree/head-trauma) · bleeding on an anticoagulant: [Anticoagulation Reversal](#/tree/anticoag-reversal)\n'
            + '14. **Acute ischemic stroke** — Clue: sudden focal deficit that began before the seizure or persists after it [42] · Rule out: CT with CT angiography, or diffusion MRI [41][94]. [Consult](#/tree/stroke)\n'
            + '15. **Brain abscess** — Clue: headache or focal deficit with ear, sinus, dental or bloodstream infection; fever may be absent [51][52] · Rule out: MRI with contrast and diffusion, or CT with contrast [52]. [Consult](#/tree/brain-abscess)\n'
            + '16. **Carbon monoxide poisoning** — Clue: headache, others at home ill, fire, heater or generator exposure [69] · Rule out: carboxyhemoglobin by co-oximetry; standard pulse oximetry can look normal [69]. [Consult](#/tree/co-toxicity)\n'
            + '17. **Isoniazid toxicity** — Clue: seizures that resist benzodiazepines, severe acidosis, or access to tuberculosis medicine [73] · Rule out: clinical diagnosis from exposure and high-lactate acidosis; do not wait for a level to give pyridoxine [73]. [Consult](#/tree/isoniazid-toxicity)\n'
            + '18. **Toxic alcohol poisoning** — Clue: severe anion gap acidosis, visual symptoms or possible antifreeze or methanol exposure [82][83] · Rule out: blood gas, anion and osmolar gaps, and specific alcohol levels [83][84]. [Consult](#/tree/toxic-alcohols)\n'
            + '19. **Salicylate toxicity** — Clue: fast breathing, tinnitus, vomiting and confusion [76] · Rule out: serial salicylate levels and blood gas [77]. [Consult](#/tree/salicylate)\n'
            + '20. **Thrombotic thrombocytopenic purpura** — Clue: seizure with low platelets, anemia, bruising or fluctuating neurologic signs [65][66] · Rule out: CBC, smear for schistocytes, hemolysis labs and ADAMTS13 [66]. [Consult](#/tree/ttp)\n'
            + '21. **Inflicted head injury** — Clue: infant with bruising, a bulging fontanelle, or a history that does not fit [99][100] · Rule out: head CT or MRI, skeletal survey and eye examination [100]. [Consult](#/tree/nat-screening)\n'
            + '22. **Neonatal seizure** — Clue: newborn with rhythmic jerking, lip smacking, eye deviation or apnea [101] · Rule out: glucose, calcium, magnesium, sodium, infection work-up, brain imaging and EEG [101][102]. [Consult](#/tree/misfits-peds)\n'
            + '\nAlso think of a mass presenting as a first seizure, of bupropion, serotonin or local anesthetic toxicity, and of posterior reversible encephalopathy syndrome: see the [differential](#/node/sz-ddx).\n\n**The 4 questions that change everything:** [1,2]\n1. **Known epileptic or first-ever seizure?** (first seizure = broad workup + imaging)\n2. **Pregnant / recently postpartum?** (eclampsia until proven otherwise)\n3. **Alcohol, drugs, or missed anti-seizure meds?** (withdrawal, tox, non-adherence)\n4. **Did they fully return to baseline?** (persistent altered = ongoing (non-convulsive) status, structural, or infectious)',
        citation: [1, 2, 5, 7, 9, 10, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 40, 41, 42, 46, 51, 52, 65, 66, 69, 73, 76, 77, 82, 83, 84, 94, 99, 100, 101, 102, 104],
        calculatorLinks: [{ kind: 'tree', id: 'seizure-hub', node: 'sz-triage', label: 'Skip to the diagnosis list' }],
        next: 'sz-ask',
        safetyLevel: 'critical',
    },
    // ============================================================
    // Module 2 — Ask, Differential, Workup, Negative Workup
    // ============================================================
    {
        id: 'sz-ask',
        type: 'info',
        module: 2,
        title: 'Ask: Five Sorting Questions',
        body: `1. **Is the patient still seizing, or not waking up as expected?**
- Still convulsing, or repeated seizures without recovery between them → **Ongoing seizure**
- Convulsion stopped but still confused, staring or twitching → **Ongoing seizure**
- Back to normal, with known epilepsy or no trigger found → **Epilepsy or first unprovoked seizure**

2. **Is the patient pregnant or recently postpartum, or an infant or young child?**
- Pregnant, or within 6 weeks after delivery → **Pregnancy or postpartum**
- Infant or young child → **Infant or child cause**

3. **Is there headache, focal deficit, head injury, fever or behavior change?**
- Sudden severe headache, focal deficit, head injury, anticoagulant, cancer or shunt → **Brain bleed, clot or mass**
- Fever, stiff neck, new confusion, new psychiatric symptoms or immunocompromise → **Brain infection or inflammation**

4. **Any medicine, drug, alcohol or medical illness that could provoke a seizure?**
- Overdose, new medicine, stimulant use, or stopped alcohol or sedatives → **Drug, toxin or withdrawal**
- Diabetes medicine, abnormal sodium, kidney or liver failure, or very high blood pressure → **Metabolic or systemic cause**
- Missed or recently changed anti-seizure medicine → **Epilepsy or first unprovoked seizure**

5. **What did a witness see before, during and after the event?**
- Lightheaded, pale or exertional collapse, with fast recovery → **Seizure mimic**
- Eyes held shut, side-to-side head movement or asynchronous limb movement → **Seizure mimic**
- Rhythmic jerking, side-of-tongue bite, then slow recovery → **Epilepsy or first unprovoked seizure**`,
        citation: [1, 2, 34, 35, 90, 92],
        next: 'sz-ddx',
    },
    {
        id: 'sz-ddx',
        type: 'info',
        module: 2,
        title: 'Differential: Grouped by Findings',
        body: `## Ongoing seizure
- **Nonconvulsive status epilepticus** — Clue: persistent confusion, staring or subtle twitching after a convulsion stops [17] · Rule out: urgent EEG [17] [Consult](#/tree/status-epilepticus)
- **Status epilepticus** — Clue: convulsing for 5 min or more, or repeated seizures without recovery [3][16] · Rule out: return to baseline; EEG if not waking [17] [Consult](#/tree/status-epilepticus)

## Brain bleed, clot or mass
- **Acute ischemic stroke** — Clue: sudden focal deficit that began before the seizure or persists after it [42] · Rule out: CT with CT angiography, or diffusion MRI [41][94] [Consult](#/tree/stroke)
- **Brain tumor or metastasis** — Clue: focal seizure, progressive headache or deficit, or known cancer [43][44] · Rule out: MRI with contrast; CT first if urgent [45] [Consult](#/tree/oncological-emergencies)
- **Cerebral venous sinus thrombosis** — Clue: headache with seizure, postpartum, estrogen use or thrombophilia [15][26] · Rule out: CT or MR venography [15][27] [Consult](#/tree/cvst)
- **Intracerebral hemorrhage** — Clue: focal deficit, severe hypertension or anticoagulant use [25] · Rule out: non-contrast head CT, or MRI [40][41] [Consult](#/tree/ich)
- **Subarachnoid hemorrhage** — Clue: sudden severe headache, neck stiffness or collapse [23] · Rule out: non-contrast head CT; LP or CT angiography if later than 6 hours, not back to baseline or still suspected [24] [Consult](#/tree/sah)
- **Traumatic brain injury** — Clue: head injury before or during the event, scalp wound, older age or anticoagulant use [46] · Rule out: non-contrast head CT [46] [Consult](#/tree/head-trauma) · [Bleeding on an anticoagulant: Anticoagulation Reversal](#/tree/anticoag-reversal)
- **VP shunt malfunction** — Clue: shunt in place with headache, vomiting, sleepiness or more seizures than usual [47][48] · Rule out: head CT or rapid MRI compared with old images, shunt X-rays and neurosurgery review [49] [Consult](#/tree/vp-shunt)

## Brain infection or inflammation
- **Autoimmune encephalitis** — Clue: new psychiatric symptoms, memory loss or abnormal movements over days to weeks [50] · Rule out: CSF and serum neuronal antibodies, MRI and EEG after infection is covered [50] [Consult](#/tree/autoimmune-encephalitis)
- **Bacterial meningitis** — Clue: any two of headache, fever, neck stiffness and altered mental status [28] · Rule out: lumbar puncture with cell count, glucose, protein, Gram stain and culture [29] [Consult](#/tree/meningitis)
- **Brain abscess** — Clue: headache or focal deficit with ear, sinus, dental or bloodstream infection; fever may be absent [51][52] · Rule out: MRI with contrast and diffusion, or CT with contrast [52] [Consult](#/tree/brain-abscess)
- **Cerebral malaria** — Clue: fever and altered mental status after travel to a malaria area [53][54] · Rule out: repeated thick and thin blood smears or rapid antigen test; confirm a rapid test by microscopy [53][54] [Consult](#/tree/malaria)
- **Herpes simplex encephalitis** — Clue: fever, headache, and new confusion or personality change [30] · Rule out: CSF HSV PCR plus MRI [14][31] [Consult](#/tree/meningitis)
- **Neurocysticercosis** — Clue: new seizure in a person who has lived in an area where pork tapeworm is common [55] · Rule out: CT and MRI for cysts or calcifications, with serology [56]. No dedicated consult — first steps: treat an active seizure, get CT and MRI, and send EITB serology. [56] [Related consult](#/tree/traveler-infections)
- **Opportunistic brain infection in HIV (toxoplasmosis, cryptococcal meningitis)** — Clue: HIV with a low or unknown CD4 count, and headache, fever, focal deficit or seizure [110][111] · Rule out: CT or MRI brain with contrast and toxoplasma serology [110], then lumbar puncture with opening pressure and cryptococcal antigen when safe [111] [Consult](#/tree/hiv)

## Metabolic or systemic cause
- **Heat stroke** — Clue: heat exposure or exertion with very high temperature and altered mental status [60][61] · Rule out: core temperature [61] [Consult](#/tree/heat-stroke)
- **Hepatic encephalopathy** — Clue: cirrhosis with confusion or asterixis; a seizure should prompt a search for another cause [57][58] · Rule out: clinical diagnosis after glucose, sodium, infection and head bleed are checked [57] [Consult](#/tree/hepatic-encephalopathy)
- **Hyperglycemic crisis** — Clue: thirst, dehydration, or focal seizures with very high glucose [59] · Rule out: glucose, ketones, blood gas and osmolality [59] [Consult](#/tree/hyperglycemia-ed)
- **Hypocalcemia** — Clue: tingling, cramps, long QT, neck surgery or kidney disease [62] · Rule out: ionized calcium and ECG [62] [Consult](#/tree/calcium-disorders)
- **Hypoglycemia** — Clue: insulin or sulfonylurea, alcohol use or poor intake; can occur with none of these [18][19] · Rule out: immediate bedside glucose [20] [Consult](#/tree/hypoglycemia)
- **Hypomagnesemia** — Clue: alcohol use, diarrhea, diuretic or proton pump inhibitor use [63][64] · Rule out: serum magnesium, with calcium and potassium [64] [Consult](#/tree/magnesium-disorders)
- **Hyponatremia** — Clue: vomiting or confusion, thiazide use, endurance exercise or excess water intake [10][32] · Rule out: serum sodium [32] [Consult](#/tree/sodium)
- **Posterior reversible encephalopathy syndrome** — Clue: headache, visual change or confusion with very high blood pressure, kidney disease or immunosuppressant use [36] · Rule out: MRI brain [36] [Related consult](#/tree/hypertensive-emergency-adult) · [PRES](#/tree/pres)
- **Thrombotic thrombocytopenic purpura** — Clue: seizure with low platelets, anemia, bruising or fluctuating neurologic signs [65][66] · Rule out: CBC, smear for schistocytes, hemolysis labs and ADAMTS13 [66] [Consult](#/tree/ttp)
- **Uremia or dialysis disequilibrium** — Clue: kidney failure, missed dialysis, or seizure during or soon after dialysis [68] · Rule out: kidney function, electrolytes and dialysis timing; CT if not clearing [67] [Consult](#/tree/hd-emergencies)

## Drug, toxin or withdrawal
- **Alcohol withdrawal seizure** — Clue: generalized seizure 6-48 hours after the last drink, with tremor or sweating [9][20] · Rule out: fitting timing, with glucose, electrolytes and indicated imaging not showing another cause [20] [Consult](#/tree/alcohol-withdrawal)
- **Bupropion overdose** — Clue: agitation, tremor, hallucinations or tachycardia after ingestion; the seizure can be delayed [37] · Rule out: ingestion history and serial ECGs; prolonged observation after an extended-release product [37] [Consult](#/tree/unknown-ingestion-hub)
- **Carbon monoxide poisoning** — Clue: headache, others at home ill, fire, heater or generator exposure [69] · Rule out: carboxyhemoglobin by co-oximetry; standard pulse oximetry can look normal [69] [Consult](#/tree/co-toxicity)
- **Cocaine or stimulant toxicity** — Clue: agitation, high temperature, hypertension, tachycardia and large pupils [70][71] · Rule out: clinical toxidrome with temperature, ECG, CK and sodium; a drug screen does not prove the cause [72]. First steps: give a benzodiazepine, cool early, check glucose, sodium, CK and ECG, and image the head if headache or focal signs. [8][72] [Consult](#/tree/unknown-ingestion-hub)
- **Isoniazid toxicity** — Clue: seizures that resist benzodiazepines, severe acidosis, or access to tuberculosis medicine [73] · Rule out: clinical diagnosis from exposure and high-lactate acidosis; do not wait for a level to give pyridoxine [73] [Consult](#/tree/isoniazid-toxicity)
- **Local anesthetic systemic toxicity** — Clue: seizure, metallic taste or arrhythmia soon after a nerve block or local anesthetic [74][75] · Rule out: clinical diagnosis from timing and dose, with ECG [74] [Consult](#/tree/intralipid)
- **Other drug-induced seizure (diphenhydramine, tramadol, venlafaxine, amphetamines)** — Clue: seizure after an overdose or a new or increased dose [107] · Rule out: ingestion history, ECG for QRS and QT, and a call to poison control [8][107] [Consult](#/tree/unknown-ingestion-hub)
- **Salicylate toxicity** — Clue: fast breathing, tinnitus, vomiting and confusion [76] · Rule out: serial salicylate levels and blood gas [77] [Consult](#/tree/salicylate)
- **Sedative withdrawal** — Clue: stopped or cut down a benzodiazepine, barbiturate or baclofen, with tremor or agitation [78][79] · Rule out: medicine and pharmacy history; check for an empty or failed baclofen pump [78][80]. First steps: treat an active seizure with a benzodiazepine, review the prescription monitoring record, and check urgently for baclofen pump failure. [8][78][79][80] [Related consult](#/tree/sedative-hypnotic-toxicity)
- **Serotonin syndrome** — Clue: clonus, agitation, sweating and tremor after a serotonergic drug [81] · Rule out: clinical examination using the Hunter criteria [81] [Consult](#/tree/serotonin-syndrome)
- **Toxic alcohol poisoning** — Clue: severe anion gap acidosis, visual symptoms or possible antifreeze or methanol exposure [82][83] · Rule out: blood gas, anion and osmolar gaps, and specific alcohol levels [83][84] [Consult](#/tree/toxic-alcohols)
- **Tricyclic antidepressant overdose** — Clue: hypotension, sedation or anticholinergic signs after a possible overdose [33] · Rule out: 12-lead ECG for a wide QRS, repeated [33] [Consult](#/tree/tca-toxidrome)

## Pregnancy or postpartum
- **Eclampsia** — Clue: new seizure in pregnancy or up to 6 weeks postpartum, even without earlier warning signs [21] · Rule out: pregnancy test, and ask about delivery in the last 6 weeks; blood pressure and urine protein; normal values do not exclude it; image if atypical or focal [21][22] [Consult](#/tree/eclampsia)

## Epilepsy or first unprovoked seizure
- **Breakthrough seizure in known epilepsy** — Clue: typical event with missed doses, a new medicine or illness [85][86] · Rule out: return to baseline, a normal examination and glucose; drug level when available [87] [Work it up](#/node/sz-rescue)
- **First unprovoked seizure** — Clue: first event, full recovery and no trigger found [39] · Rule out: diagnosis after provoked causes are excluded; order a non-contrast head CT in the ED [106], then MRI brain and EEG [39] [Work it up](#/node/sz-imaging)

## Seizure mimic
- **Acute dystonic reaction** — Clue: awake with sustained neck, jaw or eye spasm after an antiemetic or antipsychotic [88] · Rule out: clinical diagnosis; improves with an anticholinergic drug [89] [Consult](#/tree/dystonic-reaction)
- **Cardiac arrhythmia with convulsive syncope** — Clue: exertional or sudden collapse, fast recovery, heart disease or family sudden death [34] · Rule out: 12-lead ECG and cardiac monitoring for ventricular tachycardia, torsades and high-grade AV block [34] long QTc: [Torsades](#/tree/torsades-de-pointes) · [Wide fast rhythm: Ventricular tachycardia](#/tree/ventricular-tachycardia) · [Brugada](#/tree/brugada-syndrome) · [Hypertrophic cardiomyopathy](#/tree/hypertrophic-cardiomyopathy) · [ECG not diagnostic: Syncope](#/tree/syncope)
- **Concussive convulsion** — Clue: stiffening or jerking within seconds of a blow to the head, then quick full recovery [112] · Rule out: non-contrast head CT for a seizure after head injury [46]. If the CT and examination are normal, go to the [normal workup](#/node/sz-negative) and give concussion advice [Consult](#/tree/head-trauma)
- **Functional seizure** — Clue: long event, eyes held shut, asynchronous movements or side-to-side head movement [11][90] · Rule out: video-EEG; no single bedside sign is enough [91][92] [Consult](#/tree/pnes)
- **Long QT with torsades de pointes (congenital or drug-induced)** — Clue: exertional or sudden collapse, brief jerking, fast recovery, family sudden death, or a QT-prolonging drug [34][105] · Rule out: 12-lead ECG with a measured QTc, potassium and magnesium, and cardiac monitoring; prolonged monitoring if suspicion stays high [34][105] [Consult](#/tree/torsades-de-pointes)
- **Transient ischemic attack** — Clue: sudden loss of function rather than jerking; limb shaking on standing suggests carotid disease [93] · Rule out: diffusion MRI and vessel imaging [94][95] [Consult](#/tree/tia-workup)
- **Vasovagal syncope** — Clue: trigger, prolonged standing, sweating or nausea, then brief jerks and fast recovery [35] · Rule out: history, ECG and orthostatic vital signs [35] [Consult](#/tree/syncope)

## Infant or child cause
- **Breath-holding spell** — Clue: young child who cries or is upset, then turns blue or pale and briefly goes limp or stiff [96] · Rule out: typical history and normal examination; ECG, and check for iron deficiency [96][97]. No dedicated consult — first steps: confirm the trigger came first, examine the child, get an ECG, consider a CBC and ferritin, and reassure the family. [96][97] [Related consult](#/tree/syncope)
- **Brief resolved unexplained event** — Clue: infant under 1 year with a brief change in color, breathing, tone or response, now normal [98] · Rule out: diagnosis only after history and examination find no other cause [98] [Consult](#/tree/brue)
- **Febrile seizure** — Clue: child aged 6 months to 5 years with fever, a brief generalized seizure and full recovery [38] · Rule out: clinical diagnosis; lumbar puncture if signs of meningitis, and consider it at 6-12 months if Hib or pneumococcal vaccines are missing or unknown, or if already on antibiotics; then find the source of the fever [38], including urinalysis and urine culture when no source is found [113] [Consult](#/tree/febrile-seizure)
- **Hyponatremia in a young infant** — Clue: under 6 months with a seizure, no other cause and a temperature of 36.5 °C or less [108]; ask about dilute formula or extra water [109] · Rule out: serum sodium [108] [Consult](#/tree/peds-electrolyte-emergencies)
- **Inflicted head injury** — Clue: infant with bruising, a bulging fontanelle, or a history that does not fit [99][100] · Rule out: head CT or MRI, skeletal survey and eye examination [100] [Consult](#/tree/nat-screening)
- **Neonatal seizure** — Clue: newborn with rhythmic jerking, lip smacking, eye deviation or apnea [101] · Rule out: glucose, calcium, magnesium, sodium, infection work-up, brain imaging and EEG [101][102] [Consult](#/tree/misfits-peds)`,
        citation: [1, 3, 8, 9, 10, 11, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 105, 106, 107, 108, 109, 110, 111, 112, 113],
        next: 'sz-workup',
    },
    {
        id: 'sz-workup',
        type: 'info',
        module: 2,
        title: 'Workup',
        body: `**For everyone**
- Bedside glucose immediately [20]
- Full vital signs with temperature and oxygen saturation [1]
- Sodium and basic electrolytes [2][32]
- Pregnancy test in anyone who could be pregnant, and ask about delivery in the last 6 weeks [21]
- 12-lead ECG for QRS, QT and arrhythmia [33][34]
- Repeat neurologic examination until clearly back to baseline [1][17]
- Medicine, alcohol, drug and missed-dose history, plus a witness account or video [35][85]
- Injury check: head, neck, tongue and shoulders [1]

**Head CT in the ED for:** first-ever seizure, new focal deficit, not back to baseline, head injury, anticoagulant use, immunocompromise, fever with concern for a brain lesion, known cancer, age over 40 with a new seizure, or sudden severe headache. A known epileptic with a typical seizure who is back to baseline does not routinely need one. MRI can follow as an outpatient after a first seizure with a normal CT. See [imaging](#/node/sz-imaging).

**By group**
- **Ongoing seizure:** treat first, do not wait for tests [3]; urgent EEG if not waking after the convulsion stops [17]; anti-seizure drug levels, blood gas, lactate and CK [1][3]
- **Brain bleed, clot or mass:** emergent non-contrast head CT [24][40]; CT angiography for suspected aneurysm or stroke [6][94]; CT or MR venography for suspected venous thrombosis [15][27]; coagulation tests if anticoagulated [6]; diffusion MRI if stroke is still possible [41][94]; MRI brain with contrast for suspected tumor, CT first if urgent [45]; for a shunt, head CT or rapid MRI compared with old images, shunt X-rays and neurosurgery review [49]
- **Brain infection or inflammation:** blood cultures, then antibiotics and acyclovir without waiting for CT or LP [7][14]; LP with cell count, glucose, protein, Gram stain, culture and HSV PCR when safe [29][31]; MRI brain with contrast, and malaria smear after travel [52][53]; CSF and serum neuronal antibodies with MRI and EEG for autoimmune encephalitis [50]; CT, MRI and EITB serology for neurocysticercosis [56]
- **Metabolic or systemic cause:** calcium, magnesium, kidney and liver function [57][62][64]; CBC and smear if platelets are low [66]; hemolysis labs and ADAMTS13 if TTP is possible [66]; ketones, blood gas and osmolality if glucose is very high [59]; serum and urine osmolality and urine sodium for hyponatremia [10]; MRI if very high blood pressure or visual change [36]
- **Drug, toxin or withdrawal:** serial ECGs [33][37]; acetaminophen and salicylate levels, blood gas and osmolality [8][77][84]; carboxyhemoglobin by co-oximetry for possible carbon monoxide [69]; anion and osmolar gaps and specific alcohol levels for possible toxic alcohols [83][84]; CK and core temperature [61][72]; call poison control early [8]
- **Pregnancy or postpartum:** repeat blood pressure and urine protein [21][22]; CBC, platelets, liver enzymes and creatinine [5]; call obstetrics now and do not delay magnesium for tests [5]; brain and venous imaging if focal, atypical or not improving [5][15]
- **Epilepsy or first unprovoked seizure:** known epilepsy: drug level when available, and image only for a red flag or a changed pattern [1][87]; first seizure: order a non-contrast head CT in the ED [106], then MRI brain, EEG and neurology follow-up [39]
- **Seizure mimic:** ECG (measure the QTc; look for heart block, Brugada pattern and ventricular arrhythmia) and cardiac monitoring [34][105], with echocardiogram if exertional or a murmur is present [34]; orthostatic vital signs [35]; video-EEG referral if a functional seizure is suspected [91]; diffusion MRI and vessel imaging for possible TIA [94][95]
- **Infant or child cause:** glucose in every infant or child who has not returned to normal [102]; sodium in every infant under 6 months [108]; look for meningitis, with LP if there are concerning signs, and consider LP at 6-12 months if under-immunized or already on antibiotics [38]; find the source of the fever [38], with urinalysis and urine culture when no source is found [113]; do not order routine EEG, blood tests or imaging for the seizure itself after a simple febrile seizure [38]; look for bruising or inflicted injury [99][100]; head CT or MRI, skeletal survey and eye examination if inflicted injury is suspected [100]; in a newborn, glucose, calcium, magnesium, sodium, infection work-up, brain imaging and EEG [101][102]; consider a CBC and ferritin after a breath-holding spell [96][97]

**What results mean**
- Low glucose: treat now, recheck, and find the reason. If the seizure does not stop, keep looking. [4][20]
- Low sodium with seizure: give hypertonic saline now, then limit the total rise. [10][32]
- Long QTc after a collapse with jerking: suspect torsades, even if epilepsy was diagnosed before. Keep the patient on a monitor, check potassium and magnesium, and open [Torsades](#/tree/torsades-de-pointes). Keep working up the seizure as well. [105]
- Wide QRS after a seizure: treat as sodium-channel blocker poisoning. [8][33]
- Normal head CT: does not exclude venous thrombosis, encephalitis, early stroke or late-presenting subarachnoid hemorrhage. [24][27][41]
- Normal CSF glucose, protein or cell count alone: does not exclude bacterial meningitis. [29]
- Early negative HSV PCR with strong suspicion: continue acyclovir and repeat the test. [14][31]
- Raised lactate: supports a recent convulsion but does not prove epilepsy. [1]
- Not waking as expected: get an EEG and look again for a brain, infection or toxic cause. [17]
- Head CT shows bleeding on an anticoagulant: open [Anticoagulation Reversal](#/tree/anticoag-reversal) now. [6]
- Jerking within seconds of a head blow, with a normal head CT, normal examination and full recovery: go to the normal workup screen below and give [concussion advice](#/tree/head-trauma). [112]
- Faint with a few jerks, fast recovery and a normal ECG and examination: likely [syncope](#/tree/syncope). If no other concern remains, go to the normal workup screen below. [35]

**Everything normal and back to baseline?** Go to [Normal workup: observe or discharge](#/node/sz-negative).`,
        citation: [1, 2, 3, 4, 5, 6, 7, 8, 10, 14, 15, 17, 20, 21, 22, 24, 27, 29, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 45, 49, 50, 52, 53, 56, 57, 59, 61, 62, 64, 66, 69, 72, 77, 83, 84, 85, 87, 91, 94, 95, 96, 97, 99, 100, 101, 102, 105, 106, 108, 112, 113],
        next: 'sz-triage',
    },
    {
        id: 'sz-negative',
        type: 'result',
        module: 2,
        title: 'Negative Workup — Observe or Discharge',
        body: `**Discharge only when all of these are true** [1][2][39]
- Fully back to baseline, with a normal neurologic examination
- Normal vital signs, glucose and sodium
- ECG without a dangerous finding
- Pregnancy or recent delivery excluded when relevant
- [Indicated imaging](#/node/sz-imaging) without an acute cause
- A responsible adult at home

**Observe or admit for** [2][20][37]
- Another seizure, slow recovery or a new deficit
- Fever without a clear source
- A possible delayed toxic seizure
- Alcohol withdrawal
- Unreliable follow-up

**Return precautions** [1][16]
Call emergency services for a seizure of 5 minutes or more, repeated seizures without waking, trouble breathing, or a seizure in water or during pregnancy. Return for new weakness, confusion, severe headache, fever, stiff neck, fainting, chest pain or injury.

**Follow-up** [12][39]
- Neurology follow-up, with EEG and MRI if not already done
- Discuss starting anti-seizure medicine after a first unprovoked seizure with neurology
- Review missed doses in known epilepsy
- No driving until cleared under local law, no swimming or bathing alone, and no heights or dangerous machinery
- Teach family seizure first aid
- Cardiology follow-up if syncope is possible`,
        recommendation: 'Observe or admit anyone not back to baseline. Discharge only when every criterion is met, with neurology follow-up and safety counseling.',
        confidence: 'recommended',
        citation: [1, 2, 12, 16, 20, 37, 39],
        safetyLevel: 'warning',
    },
    // ============================================================
    // Module 3 — Rule In / Rule Out
    // ============================================================
    {
        id: 'sz-triage',
        type: 'question',
        module: 3,
        title: 'Rule In / Rule Out — Pick the One That Fits',
        body: 'Start with the most dangerous problem that fits. Each choice gives the first steps and links to its consult.',
        options: [
            { label: 'Still convulsing \u22655 min OR recurrent without recovery', description: 'Status epilepticus \u2014 benzo NOW, then load AED', next: 'sz-exc-status', urgency: 'critical' },
            { label: 'Glucose low on fingerstick', description: 'Hypoglycemia \u2014 D10/D50 or glucagon immediately', next: 'sz-exc-hypoglycemia', urgency: 'critical' },
            { label: 'Pregnant or postpartum (up to 6 weeks) + seizure/hypertension', description: 'Eclampsia \u2014 magnesium sulfate, not just a benzo', next: 'sz-exc-eclampsia', urgency: 'critical' },
            { label: 'Sudden severe headache, focal deficit, head injury, anticoagulant use, or not back to baseline', description: 'SAH / ICH / CVST / mass \u2014 emergent non-contrast CT head', next: 'sz-exc-structural', urgency: 'critical' },
            { label: 'Fever + headache / neck stiffness / altered mentation', description: 'CNS infection \u2014 meningitis / HSV encephalitis; abx + acyclovir, LP', next: 'sz-exc-cns-infection', urgency: 'critical' },
            { label: 'Overdose, TCA/INH/bupropion, or serotonergic drugs', description: 'Toxic seizure \u2014 targeted antidote (bicarb, pyridoxine, cooling)', next: 'sz-exc-tox', urgency: 'critical' },
            { label: 'Alcohol history + tremor / tachycardia / last drink 6-48 h ago', description: 'Alcohol withdrawal seizure \u2014 benzos, screen for other causes', next: 'sz-exc-etoh', urgency: 'urgent' },
            { label: 'Known low sodium, marathon, psychogenic polydipsia, recent diuretic', description: 'Hyponatremic seizure \u2014 hypertonic saline, not free water', next: 'sz-exc-sodium', urgency: 'critical' },
            { label: 'Non-physiologic features: eyes forced shut, pelvic thrust, no postictal, retained awareness', description: 'Consider PNES \u2014 but exclude true seizure and hypoglycemia first', next: 'sz-exc-pnes' },
            { label: 'Infant or child: fever, newborn, possible inflicted injury', description: 'Febrile seizure, neonatal seizure, low sodium in a young infant, inflicted head injury', next: 'sz-ddx', urgency: 'urgent' },
            { label: 'None of the above \u2014 recovered first or breakthrough seizure, stable', description: 'First tests and workup for a seizure with no clear cause', next: 'sz-rescue' },
            { label: 'Workup done and negative: back to baseline, no red flags', description: 'Observe or discharge criteria', next: 'sz-negative' },
        ],
        citation: [1, 2, 3],
        safetyLevel: 'critical',
    },
    // -------- Time-critical exclusion branch results --------
    {
        id: 'sz-exc-status',
        type: 'result',
        module: 3,
        title: 'Status Epilepticus — Treat the Clock',
        body: 'Open [Status Epilepticus](#/tree/status-epilepticus) for the full timed algorithm (benzo \u2192 second-line AED \u2192 anesthetic infusion \u2192 refractory pathway).\n\n**Definition:** \u22655 min of continuous convulsive activity OR \u22652 seizures without return to baseline between them. Do NOT wait for a "classic" 30-minute definition \u2014 neuronal injury and pharmacoresistance start early. [3]\n\n**Next 5 minutes:**\n- **Benzodiazepine at a REAL dose NOW** \u2014 the most common error is underdosing: lorazepam 0.1 mg/kg IV (max 4 mg per dose, may repeat once) OR midazolam IM if no IV (10 mg if 40 kg or more, 5 mg if 13-40 kg) OR diazepam 0.15-0.2 mg/kg IV (max 10 mg per dose). For smaller children, use the weight-based doses in the Status Epilepticus consult. [3]\n- Point-of-care glucose; give dextrose if low, thiamine 100-500 mg IV if alcohol/malnourished.\n- IV \u00d7 2, monitor, airway kit at bedside.\n- **Second-line AED right after the benzo (do not wait to see if it works):** levetiracetam 60 mg/kg (max 4.5 g) OR fosphenytoin 20 mg PE/kg (max 1,500 mg PE) OR valproate 40 mg/kg (max 3 g). [2,13]\n- Labs: CMP, magnesium, calcium, AED levels, tox screen, \u03b2-hCG, lactate, VBG.\n- If still seizing after benzo + second-line \u2192 refractory status: intubate + anesthetic infusion (propofol / midazolam / ketamine), continuous EEG.\n\n\ud83d\uded1 Do NOT underdose the benzo. \ud83d\uded1 Do NOT paralyze for intubation without a plan for continuous EEG \u2014 paralysis masks ongoing electrical seizure.',
        recommendation: 'Full-dose benzo NOW, second-line AED immediately after (do not wait). Glucose + thiamine. If refractory: intubate, anesthetic infusion, continuous EEG.',
        confidence: 'definitive',
        citation: [2, 3, 13],
        safetyLevel: 'critical',
    },
    {
        id: 'sz-exc-hypoglycemia',
        type: 'result',
        module: 3,
        title: 'Hypoglycemic Seizure — Fastest Reversible Cause',
        body: 'Open [Hypoglycemia](#/tree/hypoglycemia) for the full workup (etiology, sulfonylurea/octreotide pathway, refractory management).\n\n**Every seizing patient gets a fingerstick.** A hypoglycemic seizure stops when the sugar is corrected \u2014 do not keep escalating anti-seizure meds against a glucose of 30. [4]\n\n**Next 5 minutes:**\n- **IV access + D10 or D50:** adults 25 g dextrose IV (50 mL D50 or 250 mL D10); infants and children D10 2-5 mL/kg IV; repeat glucose in 15 min.\n- **No IV?** glucagon 1 mg IM/SC or 3 mg intranasal (slower, ineffective in glycogen-depleted / alcoholic patients \u2014 get IV access).\n- **Thiamine 100 mg IV** before or with dextrose in alcoholic/malnourished patients.\n- Recheck glucose, then start a dextrose infusion if the cause persists (esp. sulfonylurea \u2014 add octreotide, admit).\n- Look for the cause: insulin, sulfonylurea, sepsis, adrenal insufficiency, liver failure, missed meals on diabetic meds.\n\n\ud83d\uded1 A single dextrose bolus is not definitive for sulfonylurea or long-acting insulin \u2014 these rebound. Admit and treat the source.',
        recommendation: 'Dextrose IV now, recheck at 15 min. Thiamine if alcoholic/malnourished. Hunt the cause; sulfonylurea/long-acting insulin needs infusion + admission.',
        confidence: 'definitive',
        citation: [4],
        safetyLevel: 'critical',
    },
    {
        id: 'sz-exc-eclampsia',
        type: 'result',
        module: 3,
        title: 'Eclampsia — Magnesium, Not Just a Benzo',
        body: 'Open [Eclampsia](#/tree/eclampsia) for the full obstetric pathway (magnesium dosing, BP control, delivery planning, HELLP).\n\n**Any seizure in pregnancy or up to 6 weeks postpartum is eclampsia until proven otherwise \u2014 even without a documented history of preeclampsia and even with a normal-appearing BP.** [5]\n\n**Next 5 minutes:**\n- **Magnesium sulfate 4-6 g IV over 15-20 min, then 1-2 g/h infusion.** This is the anticonvulsant of choice \u2014 benzos are adjunct only.\n- IV \u00d7 2, monitor, left lateral tilt, oxygen, glucose.\n- **BP control** if SBP \u2265160 or DBP \u2265110: IV labetalol or hydralazine, or oral nifedipine (goal ~140-150/90-100, avoid precipitous drop).\n- OB consult emergently \u2014 definitive treatment is delivery.\n- Watch for magnesium toxicity: loss of reflexes, respiratory depression \u2014 antidote is calcium gluconate 1 g IV.\n- If refractory to magnesium, reconsider structural cause (CVST, ICH, PRES) and image.\n\n\ud83d\uded1 Do NOT anchor on \u201cno preeclampsia history\u201d \u2014 eclampsia can be the first presentation. \ud83d\uded1 Postpartum eclampsia (up to 6 weeks) is easy to miss.',
        recommendation: 'Magnesium sulfate is the drug (4-6 g load, then 1-2 g/h). Control severe BP. Emergent OB consult \u2014 delivery is definitive. Calcium gluconate for Mg toxicity.',
        confidence: 'definitive',
        citation: [5],
        safetyLevel: 'critical',
    },
    {
        id: 'sz-exc-structural',
        type: 'result',
        module: 3,
        title: 'Structural Catastrophe — Image the Brain',
        body: 'Seizure with thunderclap headache, focal deficit, persistent altered mentation, or trauma = structural cause until imaged.\n\n**The candidates and their consults:**\n- **[Subarachnoid Hemorrhage](#/tree/sah)** \u2014 worst-headache-of-life before the seizure; non-contrast CT. A normal CT is reliable only if done within 6 hours of headache onset in a patient who is alert with a normal neurologic examination. If scanned later, not back to baseline, or still suspected, add LP or CT angiography. [24]\n- **[Intracerebral Hemorrhage](#/tree/ich)** \u2014 focal deficit + hypertension; reverse anticoagulation, BP control.\n- **[Cerebral Venous Sinus Thrombosis](#/tree/cvst)** \u2014 headache + seizure + risk factors (pregnancy/postpartum, OCP, thrombophilia); CT/MR venogram, anticoagulate. [15]\n- **[Acute Stroke](#/tree/stroke)** \u2014 seizure can be a stroke presentation; do not let it delay the stroke pathway if a deficit persists.\n- **[Head Trauma](#/tree/head-trauma)** \u2014 head injury with a seizure; bleeding on an anticoagulant also needs [Anticoagulation Reversal](#/tree/anticoag-reversal). [46]\n- **Mass / tumor / abscess** \u2014 first seizure with focal features; contrast imaging, neurosurgery.\n\n**Next 5 minutes:**\n- **Emergent non-contrast CT head** for everyone in this group; add CTA/CTV or MRI/MRV per suspicion.\n- IV access, monitor, treat the seizure (benzo) while arranging imaging.\n- BP management is diagnosis-specific \u2014 do not lower aggressively in ischemic stroke; do control in ICH/SAH.\n- If the CT shows bleeding and the patient takes an anticoagulant, reverse it now \u2014 open [Anticoagulation Reversal](#/tree/anticoag-reversal).\n- Neurosurgery / neurology consult early.\n\n\ud83d\uded1 A first seizure with a persistent focal deficit or failure to return to baseline is NOT \u201cjust postictal Todd\u2019s paralysis\u201d until you have imaged.',
        recommendation: 'Emergent non-contrast CT head; add CTV/MRV for CVST, CTA for SAH/dissection. Diagnosis-specific BP control. Reverse anticoag if bleed. Early neuro/neurosurgery consult.',
        confidence: 'definitive',
        citation: [2, 6, 15, 24, 46],
        safetyLevel: 'critical',
    },
    {
        id: 'sz-exc-cns-infection',
        type: 'result',
        module: 3,
        title: 'CNS Infection — Do Not Delay Acyclovir',
        body: 'Fever + seizure + headache/neck stiffness/altered mentation = CNS infection until excluded.\n\n**Open [Meningitis](#/tree/meningitis)** for the antibiotic + steroid + LP pathway.\n\n**Next 5 minutes (adult doses; dose children and newborns by weight):** [7]\n- **Empiric antibiotics WITHIN 1 HOUR \u2014 do not wait for the LP or CT:** ceftriaxone 2 g IV + vancomycin; add ampicillin if age >50, immunocompromised, or pregnant (Listeria).\n- **Add IV acyclovir 10 mg/kg** if any concern for HSV encephalitis (temporal lobe seizure, personality change, focal features) \u2014 the cost of delay is permanent injury. [14]\n- **Dexamethasone 0.15 mg/kg** before/with the first antibiotic dose if bacterial meningitis suspected.\n- CT head before LP if new-onset seizure (within the past week), focal deficit, immunocompromised, papilledema, or persistent altered mentation \u2014 but antibiotics/acyclovir come FIRST, before the CT. [103]\n- LP: cell count, glucose, protein, Gram stain, culture, HSV PCR, opening pressure.\n- Blood cultures \u00d7 2, CBC, CMP, lactate, coags.\n\n\ud83d\uded1 Do NOT delay antibiotics or acyclovir for imaging or LP. \ud83d\uded1 HSV encephalitis is the classic \u201cmissed\u201d febrile seizure in an adult \u2014 empiric acyclovir is cheap insurance.',
        recommendation: 'Antibiotics within 1 h + acyclovir if any HSV concern \u2014 BEFORE CT/LP. Dexamethasone if bacterial. LP when safe. Do not delay drugs for imaging.',
        confidence: 'definitive',
        citation: [7, 14, 103],
        safetyLevel: 'critical',
    },
    {
        id: 'sz-exc-tox',
        type: 'result',
        module: 3,
        title: 'Toxic Seizure — Targeted Antidote',
        body: 'Drug-induced seizures often do not respond to standard AEDs \u2014 they need the antidote and are frequently refractory to phenytoin (avoid phenytoin in tox seizures; it can worsen sodium-channel toxicity).\n\n**Recognize the pattern and open the consult:**\n- **TCA / sodium-channel blocker** \u2014 wide QRS + seizure + hypotension: [TCA Toxidrome](#/tree/tca-toxidrome). Give **sodium bicarbonate** boluses; benzos for seizure.\n- **Isoniazid (INH)** \u2014 refractory seizures: [INH (Isoniazid) Toxicity](#/tree/isoniazid-toxicity). **Pyridoxine (vitamin B6) gram-for-gram** of INH ingested (unknown amount: adult 5 g IV; child 70 mg/kg IV, max 5 g).\n- **Bupropion / sympathomimetics / cocaine** \u2014 benzos first-line, cooling, fluids.\n- **Serotonin syndrome** \u2014 hyperthermia + clonus + rigidity: [Serotonin Syndrome](#/tree/serotonin-syndrome). Benzos, aggressive cooling, cyproheptadine.\n- **Toxic alcohols** \u2014 [Toxic Alcohols](#/tree/toxic-alcohols) if anion-gap acidosis + osmolar gap.\n- **Local anesthetic systemic toxicity (LAST)** \u2014 IV lipid emulsion: [Intralipid / Lipid Emulsion Therapy](#/tree/intralipid).\n\n**General measures:**\n- Benzodiazepines are the universal first-line for tox-induced seizures.\n- IV, monitor, glucose, temperature, ECG (QRS/QT).\n- Call Poison Control; consider the antidote early.\n\n\ud83d\uded1 Avoid phenytoin/fosphenytoin in suspected tox seizures \u2014 benzos + antidote are the pathway. \ud83d\uded1 A wide QRS after a seizure is sodium-channel blockade until proven otherwise \u2014 give bicarb.',
        recommendation: 'Benzos first-line + specific antidote (bicarb for TCA/wide-QRS, pyridoxine for INH, cyproheptadine + cooling for serotonin syndrome). Avoid phenytoin. Call Poison Control.',
        confidence: 'definitive',
        citation: [2, 8],
        safetyLevel: 'critical',
    },
    {
        id: 'sz-exc-etoh',
        type: 'result',
        module: 3,
        title: 'Alcohol Withdrawal Seizure',
        body: 'Open [Alcohol Withdrawal](#/tree/alcohol-withdrawal) for the full CIWA / benzodiazepine / phenobarbital pathway.\n\n**Typical pattern:** generalized tonic-clonic seizure 6-48 h after the last drink, often in the first 24 h, usually 1-2 brief seizures (\u201crum fits\u201d). But do NOT reflexively attribute every seizure in a drinker to withdrawal. [9]\n\n**Next 5 minutes:**\n- **Benzodiazepines** are the treatment and prevent recurrence: lorazepam or diazepam IV, titrated.\n- **Thiamine 100 mg IV** before or with glucose (Wernicke prevention); never delay dextrose for hypoglycemia; replace magnesium and potassium.\n- Check glucose \u2014 patients with alcohol use disorder are prone to hypoglycemia.\n- **Phenytoin does NOT prevent alcohol-withdrawal seizures** \u2014 do not reach for it.\n- Screen hard for competing causes: head trauma (subdural from a fall), CNS infection, hyponatremia, hypoglycemia, missed epilepsy meds. A drinker with a first-ever seizure or focal features still needs imaging.\n- Watch for progression to delirium tremens (autonomic instability, hallucinations) \u2014 escalate to phenobarbital / high-dose benzos.\n\n\ud83d\uded1 First seizure or focal features in a drinker still gets imaging \u2014 do not anchor on \u201cwithdrawal.\u201d \ud83d\uded1 Give thiamine before or with dextrose; never delay dextrose for hypoglycemia.',
        recommendation: 'Benzos treat and prevent recurrence; thiamine before or with glucose (never delay dextrose for hypoglycemia); replace Mg/K. Phenytoin does not work here. Image if first-ever or focal. Watch for DTs.',
        confidence: 'recommended',
        citation: [9],
        safetyLevel: 'warning',
    },
    {
        id: 'sz-exc-sodium',
        type: 'result',
        module: 3,
        title: 'Hyponatremic Seizure — Hypertonic Saline',
        body: 'Open [Sodium Disorders](#/tree/sodium) for the full correction-rate and etiology pathway.\n\n**A seizure from hyponatremia is a neurologic emergency and one of the few indications for rapid, deliberate sodium correction.** [10]\n\n**Next 5 minutes:**\n- **Hypertonic saline (3%): adults 100-150 mL IV bolus over 10 min, may repeat \u00d7 1-2. Children 3-5 mL/kg over 10-15 min (max 100 mL per bolus), see [Electrolyte Emergencies](#/tree/peds-electrolyte-emergencies)** to raise sodium ~4-6 mmol/L acutely and stop the seizure. Do NOT give free water or hypotonic fluids.\n- Benzodiazepine as adjunct for the active seizure.\n- Send a serum sodium, paired serum + urine osmolality, and urine sodium to sort the cause (SIADH, marathon/exercise-associated, psychogenic polydipsia, thiazide, adrenal, hypothyroid).\n- **Count the bolus rise toward the limit: cap total correction (bolus included) at ~6-8 mmol/L in the first 24 h, and never more than 10 mmol/L** \u2014 recheck sodium q2h.\n- Admit; involve nephrology/ICU for ongoing correction.\n\n\ud83d\uded1 Treat the SEIZURE with hypertonic saline, but then slow down \u2014 overcorrection causes osmotic demyelination. \ud83d\uded1 Do NOT give normal maintenance fluids blindly; check the sodium first.',
        recommendation: '3% saline bolus to break the seizure (adult 100-150 mL; child 3-5 mL/kg, max 100 mL; may repeat), then cap correction at 6-8 mmol/L/24 h. Recheck Na q2h. Send osmolalities + urine Na. Admit.',
        confidence: 'definitive',
        citation: [10],
        safetyLevel: 'critical',
    },
    {
        id: 'sz-exc-pnes',
        type: 'result',
        module: 3,
        title: 'Consider PNES — But Exclude Real Seizure First',
        body: 'Open [Psychogenic Non-Epileptic Seizures](#/tree/pnes) for the differentiation and management pathway.\n\n**PNES is a diagnosis of caution in the ED, not a snap judgment.** Features that SUGGEST (but never prove) PNES: gradual onset/offset, side-to-side head shaking, forced eye closure with resistance to opening, pelvic thrusting, asynchronous limb movements, retained awareness during bilateral movements, prolonged duration with preserved oxygenation, rapid reorientation without a postictal phase, ictal crying. [11]\n\n**Before you commit:**\n- **Check a glucose and full vitals \u2014 hypoglycemia and true seizure come first, always.**\n- A raised lactate and a true postictal period point toward an epileptic seizure; a normal lactate is suggestive but not diagnostic of PNES.\n- Frontal-lobe epilepsy can mimic PNES (bizarre movements, retained awareness) \u2014 do not dismiss.\n- The definitive diagnosis is video-EEG, not the ED exam.\n\n**Management:**\n- Do NOT escalate benzos/AEDs indefinitely against a non-epileptic event \u2014 that risks iatrogenic sedation and intubation.\n- Compassionate, non-confrontational communication; avoid the word \u201cfaking.\u201d\n- Neurology referral for outpatient video-EEG; screen for psychiatric comorbidity.\n\n\ud83d\uded1 Never label PNES without checking glucose and excluding true status \u2014 the cost of a missed real seizure is far higher than a missed PNES.',
        recommendation: 'Suggestive features only \u2014 confirm glucose and exclude true seizure/status first. Avoid escalating sedation. Non-confrontational communication; neurology for video-EEG.',
        confidence: 'recommended',
        citation: [11],
        safetyLevel: 'warning',
    },
    // ============================================================
    // Module 4 — Rescue / Reassess
    // ============================================================
    {
        id: 'sz-rescue',
        type: 'info',
        module: 4,
        title: 'First Tests — Recovered or Breakthrough Seizure',
        body: 'Not seizing now and no immediate threat to life found. Standard ED workup while you sort a first seizure from a breakthrough seizure and look for the trigger: [1,2]\n\n**For every patient:**\n- **IV access, monitor, continuous SpO2.** Position for airway protection until fully alert.\n- **Point-of-care glucose** (again, if not already) \u2014 the single most important test.\n- **Focused labs:** CMP (sodium, calcium, magnesium, BUN/Cr, glucose), CBC, \u03b2-hCG (every reproductive-age female), lactate (a raised lactate that clears supports a true generalized seizure), AED levels if known epileptic, tox screen if indicated, VBG.\n- **ECG** \u2014 look for long QT (syncope-mimicking-seizure, drug effect), Brugada, ischemia.\n- **Thiamine if alcohol use or malnutrition; treat any electrolyte deficit found.**\n- **Injury survey:** posterior shoulder dislocation, tongue/cheek laceration, head/C-spine from the fall, aspiration.\n- **Medication history:** missed doses, new interacting drug, recent AED change \u2014 the most common reason a known epileptic breaks through.\n\n**Reassess:** did they return to baseline? Persistent altered mentation \u2192 consider non-convulsive status (get EEG) or a structural/infectious cause and go back to the diagnosis list.',
        citation: [1, 2],
        next: 'sz-rescue-reassess',
        summary: 'IV + glucose + focused labs (Na/Ca/Mg, hCG, lactate, AED levels) + ECG + thiamine if alcohol use or malnutrition + injury survey. Persistent altered = suspect non-convulsive status or structural cause.',
        safetyLevel: 'warning',
    },
    {
        id: 'sz-rescue-reassess',
        type: 'question',
        module: 4,
        title: 'Reassess — Back to Baseline?',
        body: 'Re-examine: mental status, focal deficit, vitals, lab results, whether this is a first or breakthrough seizure.',
        options: [
            {
                label: 'Fully recovered, known epileptic, single breakthrough, benign workup',
                description: 'Likely subtherapeutic AED or missed dose \u2014 discharge pathway',
                next: 'sz-dispo-discharge',
            },
            {
                label: 'First-ever seizure, now recovered, no clear reversible cause',
                description: 'Needs imaging + workup before disposition',
                next: 'sz-imaging',
                urgency: 'urgent',
            },
            {
                label: 'Persistent altered mentation or new focal deficit',
                description: 'STOP \u2014 non-convulsive status or structural/infectious cause; go back to the diagnosis list',
                next: 'sz-triage',
                urgency: 'critical',
            },
            {
                label: 'Reversible cause identified and corrected (glucose, sodium, drug)',
                description: 'Treat the cause; disposition follows that pathway',
                next: 'sz-dispo',
            },
        ],
        citation: [1, 2],
        summary: 'Recovered known epileptic \u2192 discharge. First seizure \u2192 image + workup. Persistent altered/focal \u2192 STOP, go back to the diagnosis list (non-convulsive status).',
    },
    // ============================================================
    // Module 5 — Imaging
    // ============================================================
    {
        id: 'sz-imaging',
        type: 'info',
        module: 5,
        title: 'Imaging & Workup Decision',
        body: 'Not every seizure needs a scan, but a first seizure and any red flag do. [1,2,12]\n\n**Emergent non-contrast CT head in the ED if ANY of:**\n- First-ever seizure [106]\n- New focal deficit or failure to return to baseline\n- Persistent altered mentation\n- Head trauma / fall with the seizure\n- Anticoagulated or bleeding risk\n- Immunocompromised (HIV, transplant, malignancy)\n- Fever with concern for CNS lesion/abscess\n- Age >40 with new seizure, or known malignancy\n- Suspected SAH/CVST \u2192 add CTA/CTV\n\n**Outpatient MRI (higher yield than CT for epileptogenic lesions) is appropriate when:**\n- First unprovoked seizure, now at baseline, normal CT, reliable follow-up \u2014 MRI + outpatient EEG + neurology within days\n\n**Lumbar puncture if:**\n- Fever + seizure, immunocompromised, persistent altered mentation, or concern for SAH with negative CT (after CT clears mass effect)\n\n**Labs to complete the first-seizure workup:**\n- CMP, calcium, magnesium, glucose, \u03b2-hCG, tox screen (serum prolactin is not reliable for ED decisions)\n- AED levels if on therapy\n\n**Do NOT routinely need emergent imaging:**\n- Known epileptic with a typical breakthrough seizure, back to baseline, benign exam, identified trigger (missed dose, illness) \u2014 unless a red flag is present.',
        citation: [1, 2, 12, 106],
        next: 'sz-dispo',
        summary: 'Emergent CT for first seizure, focal deficit, persistent altered, trauma, anticoag, immunocompromised, age >40. Add CTV/CTA per suspicion. Outpatient MRI + EEG + neuro for a resolved first seizure.',
    },
    // ============================================================
    // Module 6 — Disposition
    // ============================================================
    {
        id: 'sz-dispo',
        type: 'question',
        module: 6,
        title: 'Disposition',
        body: 'Match disposition to the cause and the recovery. Once a specific diagnosis is made, follow that consult\u2019s disposition.',
        options: [
            {
                label: 'Discharge \u2014 known epileptic, breakthrough, at baseline, benign workup',
                description: 'AED adjustment + neurology follow-up + return precautions',
                next: 'sz-dispo-discharge',
            },
            {
                label: 'Observe \u2014 first seizure resolved, workup pending, or borderline social/safety',
                description: 'ED obs / short stay for monitoring + workup completion',
                next: 'sz-dispo-observe',
                urgency: 'urgent',
            },
            {
                label: 'Admit \u2014 status, structural/infectious cause, refractory, unresolved altered',
                description: 'Admit by that consult\u2019s criteria; ICU if status/airway',
                next: 'sz-dispo-admit',
                urgency: 'critical',
            },
        ],
        citation: [1, 2],
        summary: 'Discharge a recovered known epileptic; observe a resolved first seizure with pending workup; admit status / structural / infectious / refractory.',
    },
    {
        id: 'sz-dispo-discharge',
        type: 'result',
        module: 6,
        title: 'Discharge — Known Epileptic / Provoked & Corrected',
        body: 'Safe discharge criteria: [1,2,12]\n\n1. **Returned fully to baseline** mental status and neuro exam.\n2. **Known cause** \u2014 subtherapeutic AED / missed dose, or a provoked seizure whose trigger is corrected (glucose, sodium, fever source treated).\n3. **Benign workup** \u2014 normal glucose/electrolytes, no red flags, imaging (if indicated) unremarkable.\n4. **AED plan** \u2014 restart / adjust dose; if new AED started, coordinate with neurology.\n5. **Reliable follow-up** \u2014 neurology appointment arranged, not just recommended.\n\n**Written return precautions:**\n- Recurrent or prolonged seizure (\u22655 min \u2014 call 911), cluster without recovery\n- New weakness, confusion that does not clear, severe/worst headache, fever, stiff neck\n- Injury from a fall, chest pain, trouble breathing\n\n**Driving & safety counseling (document it):**\n- State-specific driving restriction after a seizure \u2014 advise not to drive and to check local law.\n- Avoid heights, swimming alone, operating dangerous machinery, unsupervised bathing until cleared.\n- Medication adherence; avoid triggers (sleep deprivation, alcohol, missed doses).\n\n**Do NOT discharge if:** first-ever seizure without completed imaging/plan, any persistent deficit, unreliable follow-up, high-risk social situation, or an uncorrected provoking cause.',
        recommendation: 'Discharge only if at baseline, cause known/corrected, workup benign, AED plan set, neurology follow-up arranged. Document driving/safety counseling and return precautions.',
        confidence: 'definitive',
        citation: [1, 2, 12],
        next: 'sz-negative',
    },
    {
        id: 'sz-dispo-observe',
        type: 'result',
        module: 6,
        title: 'Observe — Resolved First Seizure / Pending Workup',
        body: 'ED observation / short-stay appropriate when: [2,12]\n\n- First unprovoked seizure, now at baseline, normal CT, but MRI/EEG/neurology not yet completed and same-day outpatient arrangement is not feasible\n- Provoked seizure whose cause needs a few hours of monitoring (electrolyte correction, resolving intoxication, fever workup)\n- Borderline social/safety situation preventing safe discharge\n- Recurrent seizures in the ED that then settle, requiring a window of observation\n\n**Observation protocol:**\n- Continuous monitoring, seizure precautions (padded rails, suction, airway kit)\n- Serial neuro exams; recheck electrolytes/glucose as indicated\n- Complete the workup (labs, imaging, arrange EEG)\n- Neurology consult for AED decisions\n- Escalate to admission if: another seizure, failure to return to baseline, new deficit, or an unresolved dangerous cause emerges\n\n**Discharge from observation** once at baseline, workup complete or safely deferred to arranged outpatient follow-up, AED plan set, and safety counseling documented.',
        recommendation: 'Obs/short-stay with seizure precautions + serial neuro exams; complete workup and arrange EEG/neurology. Escalate to admit for recurrence or persistent deficit.',
        confidence: 'recommended',
        citation: [2, 12],
    },
    {
        id: 'sz-dispo-admit',
        type: 'result',
        module: 6,
        title: 'Admit',
        body: 'Admit when: [2,3]\n\n- **Status epilepticus** (any) \u2014 ICU if refractory, intubated, or on anesthetic infusion; continuous EEG.\n- **Structural cause** \u2014 SAH, ICH, CVST, stroke, mass, abscess (neuro/neurosurgery service).\n- **CNS infection** \u2014 meningitis / encephalitis on antibiotics + acyclovir.\n- **Eclampsia** \u2014 OB service, magnesium infusion, delivery planning.\n- **Refractory metabolic cause** \u2014 sulfonylurea/long-acting insulin hypoglycemia, severe hyponatremia needing controlled correction.\n- **Failure to return to baseline** or persistent focal deficit \u2014 rule out non-convulsive status with EEG.\n- **Recurrent seizures** in the ED, or breakthrough not controllable with simple AED adjustment.\n- **High-risk comorbidity** \u2014 pregnancy, immunocompromise, anticoagulation with intracranial concern.\n\n**Service selection:**\n- **ICU:** status epilepticus, intubated, anesthetic infusion, hemodynamic instability.\n- **Neurology:** first seizure needing inpatient EEG/MRI, breakthrough workup, non-convulsive status.\n- **Neurosurgery:** structural hemorrhage/mass requiring intervention.\n- **OB:** eclampsia.\n- **Medicine/ICU:** refractory metabolic/toxic causes.\n\n**Handoff content:** onset/duration, still-seizing vs resolved, drugs given (benzo dose + time, AED loaded), glucose/electrolytes, imaging + findings, pregnancy status, airway status, continuous-EEG plan.',
        recommendation: 'Admit status, structural/infectious cause, eclampsia, refractory metabolic cause, or persistent altered/focal exam. ICU for status/airway; EEG to exclude non-convulsive status.',
        confidence: 'recommended',
        citation: [2, 3],
        safetyLevel: 'warning',
    },
];
export const SEIZURE_HUB_CRITICAL_ACTIONS = [
    { text: 'Still convulsing on arrival or \u22655 min = status epilepticus \u2014 full-dose benzo NOW, do not wait for the clock.', nodeId: 'sz-exc-status' },
    { text: 'Point-of-care glucose on EVERY seizing patient before anything else; treat hypoglycemia immediately.', nodeId: 'sz-exc-hypoglycemia' },
    { text: 'Seizure in pregnancy or up to 6 weeks postpartum = eclampsia; magnesium sulfate is the drug, not just a benzo.', nodeId: 'sz-exc-eclampsia' },
    { text: 'Thunderclap headache / focal deficit / persistent altered = structural catastrophe \u2014 emergent non-contrast CT head.', nodeId: 'sz-exc-structural' },
    { text: 'Fever + seizure = antibiotics within 1 h + acyclovir if any HSV concern, BEFORE CT/LP.', nodeId: 'sz-exc-cns-infection' },
    { text: 'Tox seizure: benzos + specific antidote (bicarb for TCA/wide-QRS, pyridoxine for INH). Avoid phenytoin.', nodeId: 'sz-exc-tox' },
    { text: 'Hyponatremic seizure: 3% saline bolus (adult 100-150 mL; child 3-5 mL/kg, max 100 mL) to break it, then cap correction at 6-8 mmol/L/24 h.', nodeId: 'sz-exc-sodium' },
    { text: 'Never label PNES without checking glucose and excluding true status first.', nodeId: 'sz-exc-pnes' },
    { text: 'First tests: IV + glucose + Na/Ca/Mg + hCG + lactate + AED levels + ECG + injury survey.', nodeId: 'sz-rescue' },
    { text: 'Persistent altered mentation after a seizure = suspect non-convulsive status \u2014 get EEG, go back to the diagnosis list.', nodeId: 'sz-rescue-reassess' },
    { text: 'First-ever seizure gets emergent CT in the ED; resolved first seizure gets outpatient MRI + EEG + neurology.', nodeId: 'sz-imaging' },
    { text: 'Discharge only if at baseline, cause corrected, workup benign, AED plan set, neurology follow-up, driving/safety counseled.', nodeId: 'sz-dispo-discharge' },
];
export const SEIZURE_HUB_CITATIONS = [
    { num: 1, text: 'Huff JS, Melnick ER, Tomaszewski CA, et al. Clinical policy: critical issues in the evaluation and management of adult patients presenting to the emergency department with seizures. Ann Emerg Med. 2014;63(4):437-447.' },
    { num: 2, text: 'American College of Emergency Physicians Clinical Policies Subcommittee (Writing Committee) on Seizures. Clinical Policy: Critical Issues in the Management of Adult Patients Presenting to the Emergency Department With Seizures. Ann Emerg Med. 2024;84(1):e1-e12. DOI: 10.1016/j.annemergmed.2024.02.018. PMID: 38906639. (Level A: treat benzodiazepine-refractory seizures with a second-line agent; fosphenytoin, levetiracetam, or valproate may be used with similar efficacy.)' },
    { num: 3, text: 'Glauser T, Shinnar S, Gloss D, et al. Evidence-Based Guideline: Treatment of Convulsive Status Epilepticus in Children and Adults. Epilepsy Curr. 2016;16(1):48-61.' },
    { num: 4, text: 'Cryer PE, Axelrod L, Grossman AB, et al. Evaluation and management of adult hypoglycemic disorders: an Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2009;94(3):709-728.' },
    { num: 5, text: 'American College of Obstetricians and Gynecologists. Gestational Hypertension and Preeclampsia: ACOG Practice Bulletin No. 222. Obstet Gynecol. 2020;135(6):e237-e260.' },
    { num: 6, text: 'Hoh BL, Ko NU, Amin-Hanjani S, et al. 2023 Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage. Stroke. 2023;54(7):e314-e370.' },
    { num: 7, text: 'Tunkel AR, Hartman BJ, Kaplan SL, et al. Practice guidelines for the management of bacterial meningitis. Clin Infect Dis. 2004;39(9):1267-1284.' },
    { num: 8, text: 'Chen HY, Albertson TE, Olson KR. Treatment of drug-induced seizures. Br J Clin Pharmacol. 2016;81(3):412-419.' },
    { num: 9, text: 'Rogawski MA. Update on the neurobiology of alcohol withdrawal seizures. Epilepsy Curr. 2005;5(6):225-230.' },
    { num: 10, text: 'Spasovski G, Vanholder R, Allolio B, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Nephrol Dial Transplant. 2014;29(Suppl 2):i1-i39.' },
    { num: 11, text: 'LaFrance WC, Baker GA, Duncan R, et al. Minimum requirements for the diagnosis of psychogenic nonepileptic seizures. Epilepsia. 2013;54(11):2005-2018.' },
    { num: 12, text: 'Krumholz A, Wiebe S, Gronseth GS, et al. Evidence-based guideline: Management of an unprovoked first seizure in adults. Neurology. 2015;84(16):1705-1713.' },
    { num: 13, text: 'Kapur J, Elm J, Chamberlain JM, et al. Randomized Trial of Three Anticonvulsant Medications for Status Epilepticus (ESETT). N Engl J Med. 2019;381(22):2103-2113. DOI: 10.1056/NEJMoa1905795. PMID: 31774955. (Trial dosing: levetiracetam 60 mg/kg max 4500 mg, fosphenytoin 20 mg PE/kg max 1500 mg PE, valproate 40 mg/kg max 3000 mg; ~50% seizure cessation at 60 min with each, no efficacy or safety difference.)' },
    { num: 14, text: 'Tunkel AR, Glaser CA, Bloch KC, et al. The management of encephalitis: clinical practice guidelines by the Infectious Diseases Society of America. Clin Infect Dis. 2008;47(3):303-327. DOI: 10.1086/589747. PMID: 18582201. (Empiric IV acyclovir pending HSV PCR results in suspected encephalitis.)' },
    { num: 15, text: 'Saposnik G, Bushnell C, Coutinho JM, et al. Diagnosis and Management of Cerebral Venous Thrombosis: A Scientific Statement From the American Heart Association. Stroke. 2024;55(3):e77-e90. DOI: 10.1161/STR.0000000000000456. PMID: 38284265. (CT/MR venography for diagnosis; anticoagulation even in the presence of hemorrhagic venous infarction.)' },
    { num: 16, text: 'A definition and classification of status epilepticus--Report of the ILAE Task Force on Classification of Status Epilepticus. https://pubmed.ncbi.nlm.nih.gov/26336950/' },
    { num: 17, text: 'Persistent nonconvulsive status epilepticus after the control of convulsive status epilepticus. https://pubmed.ncbi.nlm.nih.gov/9701373/' },
    { num: 18, text: 'Seizure occurrences among hypoglycemic patients in the emergency department. https://pmc.ncbi.nlm.nih.gov/articles/PMC11223063/' },
    { num: 19, text: 'Seizure occurrences among hypoglycemic patients in the emergency department. https://pubmed.ncbi.nlm.nih.gov/38966603/' },
    { num: 20, text: 'Beyond Withdrawal: Metabolic and Structural Causes of Seizures in Adults With Alcohol Use Presenting to the Emergency Department. https://pmc.ncbi.nlm.nih.gov/articles/PMC12637286/' },
    { num: 21, text: 'Eclampsia in the United Kingdom. https://pubmed.ncbi.nlm.nih.gov/7819845/' },
    { num: 22, text: 'Predictors of Posterior Reversible Encephalopathy Syndrome (PRES) in Women With Pre-eclampsia/Eclampsia: A Retrospective Analysis. https://pmc.ncbi.nlm.nih.gov/articles/PMC9747669/' },
    { num: 23, text: 'Seizures at the onset of subarachnoid haemorrhage. https://pubmed.ncbi.nlm.nih.gov/8750555/' },
    { num: 24, text: 'Sensitivity of computed tomography performed within six hours of onset of headache for diagnosis of subarachnoid haemorrhage: prospective cohort study. https://pubmed.ncbi.nlm.nih.gov/21768192/' },
    { num: 25, text: 'Incidence and predictors of early seizures in intracerebral haemorrhage and the effect of tranexamic acid. https://pubmed.ncbi.nlm.nih.gov/32637645/' },
    { num: 26, text: 'Acute symptomatic seizures in cerebral venous thrombosis. https://pubmed.ncbi.nlm.nih.gov/32759191/' },
    { num: 27, text: 'New recommendations on cerebral venous and dural sinus thrombosis from the German consensus-based (S2k) guideline. https://pmc.ncbi.nlm.nih.gov/articles/PMC11027218/' },
    { num: 28, text: 'Clinical features and prognostic factors in adults with bacterial meningitis. https://pubmed.ncbi.nlm.nih.gov/15509818/' },
    { num: 29, text: 'Differential diagnosis of acute meningitis. An analysis of the predictive value of initial observations. https://pubmed.ncbi.nlm.nih.gov/2810603/' },
    { num: 30, text: 'Herpes simplex virus encephalitis: clinical manifestations, diagnosis and outcome in 106 adult patients. https://pubmed.ncbi.nlm.nih.gov/24768322/' },
    { num: 31, text: 'Diagnosis of herpes simplex encephalitis: application of polymerase chain reaction to cerebrospinal fluid from brain-biopsied patients and correlation with disease. National Institute of Allergy and Infectious Diseases Collaborative Antiviral Study Group. https://pubmed.ncbi.nlm.nih.gov/7706811/' },
    { num: 32, text: 'Society for Endocrinology Endocrine Emergency Guidance: Emergency management of severe symptomatic hyponatraemia in adult patients. https://pmc.ncbi.nlm.nih.gov/articles/PMC5314809/' },
    { num: 33, text: 'Value of the QRS duration versus the serum drug level in predicting seizures and ventricular arrhythmias after an acute overdose of tricyclic antidepressants. https://pubmed.ncbi.nlm.nih.gov/4022081/' },
    { num: 34, text: 'Misdiagnosis of epilepsy: many seizure-like attacks have a cardiovascular cause. https://pubmed.ncbi.nlm.nih.gov/10898432/' },
    { num: 35, text: 'Historical criteria that distinguish syncope from seizures. https://pubmed.ncbi.nlm.nih.gov/12103268/' },
    { num: 36, text: 'Posterior reversible encephalopathy syndrome: associated clinical and radiologic findings. https://pubmed.ncbi.nlm.nih.gov/20435835/' },
    { num: 37, text: 'Incidence and onset of delayed seizures after overdoses of extended-release bupropion. https://pubmed.ncbi.nlm.nih.gov/19857406/' },
    { num: 38, text: 'Neurodiagnostic evaluation of the child with a simple febrile seizure. https://pubmed.ncbi.nlm.nih.gov/21285335/' },
    { num: 39, text: 'Evidence-based guideline: Management of an unprovoked first seizure in adults: Report of the Guideline Development Subcommittee of the American Academy of Neurology and the American Epilepsy Society. https://pubmed.ncbi.nlm.nih.gov/25901057/' },
    { num: 40, text: 'Comparison of MRI and CT for detection of acute intracerebral hemorrhage. https://pubmed.ncbi.nlm.nih.gov/15494579/' },
    { num: 41, text: 'Magnetic resonance imaging and computed tomography in emergency assessment of patients with suspected acute stroke: a prospective comparison. https://pubmed.ncbi.nlm.nih.gov/17258669/' },
    { num: 42, text: 'Distinguishing between stroke and mimic at the bedside: the brain attack study. https://pubmed.ncbi.nlm.nih.gov/16484610/' },
    { num: 43, text: 'Presenting symptoms of glioma in adults. https://pubmed.ncbi.nlm.nih.gov/25263022/' },
    { num: 44, text: 'Association of neurologic manifestations and CEA levels with the diagnosis of brain metastases in lung cancer patients. https://pubmed.ncbi.nlm.nih.gov/30903516/' },
    { num: 45, text: 'EANO guidelines on the diagnosis and treatment of diffuse gliomas of adulthood. https://pmc.ncbi.nlm.nih.gov/articles/PMC7904519/' },
    { num: 46, text: 'Indications for computed tomography in patients with minor head injury. https://pubmed.ncbi.nlm.nih.gov/10891517/' },
    { num: 47, text: 'Predicting Failure of Ventricular Shunts in the Emergency Department: The SMaRT (Shunt Malfunction and Revision Triage) Score. https://pubmed.ncbi.nlm.nih.gov/41429286/' },
    { num: 48, text: 'Seizures in pediatric patients with hydrocephalus: a predictive symptom of ventricular shunt malfunction? https://pubmed.ncbi.nlm.nih.gov/41134406/' },
    { num: 49, text: 'Comparison of rapid cranial MRI to CT for ventricular shunt malfunction. https://pubmed.ncbi.nlm.nih.gov/24918222/' },
    { num: 50, text: 'A clinical approach to diagnosis of autoimmune encephalitis. https://pmc.ncbi.nlm.nih.gov/articles/PMC5066574/' },
    { num: 51, text: 'Brain Abscess Caused by Oral Cavity Bacteria: A Nationwide, Population-based Cohort Study. https://pubmed.ncbi.nlm.nih.gov/37946527/' },
    { num: 52, text: 'European Society of Clinical Microbiology and Infectious Diseases guidelines on diagnosis and treatment of brain abscess in children and adults. https://pubmed.ncbi.nlm.nih.gov/37648062/' },
    { num: 53, text: 'Clinical Testing and Diagnosis for Malaria (CDC). https://www.cdc.gov/malaria/hcp/diagnosis-testing/index.html' },
    { num: 54, text: 'Malaria (CDC Yellow Book). https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/malaria.html' },
    { num: 55, text: 'Neurocysticercosis in Radiographically Imaged Seizure Patients in U.S. Emergency Departments. https://pmc.ncbi.nlm.nih.gov/articles/PMC2738481/' },
    { num: 56, text: 'Clinical Testing Guidance for Cysticercosis (CDC). https://www.cdc.gov/cysticercosis/hcp/diagnosis-testing/index.html' },
    { num: 57, text: 'Emergency Department Evaluation and Care of Hepatic Encephalopathy: ACEP Expert Panel Recommendations. https://pmc.ncbi.nlm.nih.gov/articles/PMC13660559/' },
    { num: 58, text: 'Prevalence of Electrographic Seizures in Hospitalized Patients With Altered Mental Status With No Significant Seizure Risk Factors Who Underwent Continuous EEG Monitoring: A Retrospective Study. https://pubmed.ncbi.nlm.nih.gov/38595868/' },
    { num: 59, text: 'Epileptic seizures during Non-Ketotic Hyperglycemia (NKH) in French Guiana: A retrospective study. https://pmc.ncbi.nlm.nih.gov/articles/PMC9433648/' },
    { num: 60, text: 'Heat-related Illnesses (CDC/NIOSH). https://www.cdc.gov/niosh/heat-stress/about/illnesses.html' },
    { num: 61, text: 'Expert consensus on standardized diagnosis and treatment for heat stroke. https://pubmed.ncbi.nlm.nih.gov/26744628/' },
    { num: 62, text: 'Society for Endocrinology Endocrine Emergency Guidance: Emergency management of acute hypocalcaemia in adult patients. https://pmc.ncbi.nlm.nih.gov/articles/PMC5314808/' },
    { num: 63, text: 'Extreme hypomagnesemia: characteristics of 119 consecutive inpatients. https://pubmed.ncbi.nlm.nih.gov/29951810/' },
    { num: 64, text: 'Proton-pump inhibitor use amongst patients with severe hypomagnesemia. https://pmc.ncbi.nlm.nih.gov/articles/PMC9922884/' },
    { num: 65, text: 'Thrombotic thrombocytopenic purpura - analysis of clinical features, laboratory characteristics and therapeutic outcome of 24 patients treated at a Tertiary Care Center in Saudi Arabia. https://pmc.ncbi.nlm.nih.gov/articles/PMC5216308/' },
    { num: 66, text: 'ISTH guidelines for the diagnosis of thrombotic thrombocytopenic purpura. https://pmc.ncbi.nlm.nih.gov/articles/PMC8146131/' },
    { num: 67, text: 'Dialysis disequilibrium syndrome: an underdiagnosed condition? Results from a monocentric observational study. https://pmc.ncbi.nlm.nih.gov/articles/PMC13320231/' },
    { num: 68, text: 'Seizure occurrence in patients with chronic renal insufficiency in regular hemodialysis program. https://pubmed.ncbi.nlm.nih.gov/16258651/' },
    { num: 69, text: 'Clinical Guidance for Carbon Monoxide Poisoning Following Disasters and Severe Weather (CDC). https://www.cdc.gov/carbon-monoxide/hcp/clinical-guidance/index.html' },
    { num: 70, text: 'Age and sex related differences in clinical manifestations and severity of acute cocaine toxicity presentations to European emergency departments. https://pubmed.ncbi.nlm.nih.gov/40570490/' },
    { num: 71, text: 'Clinical course of crack cocaine body stuffers. https://pubmed.ncbi.nlm.nih.gov/9140242/' },
    { num: 72, text: 'Incidence of cocaine-associated rhabdomyolysis. https://pubmed.ncbi.nlm.nih.gov/1996798/' },
    { num: 73, text: 'Emergency department management of children with acute isoniazid poisoning. https://pubmed.ncbi.nlm.nih.gov/3097625/' },
    { num: 74, text: 'Incidence of local anesthetic systemic toxicity in patients receiving bupivacaine infiltration analgesia for total joint arthroplasty under general anesthesia: a retrospective single-center study. https://pubmed.ncbi.nlm.nih.gov/39573988/' },
    { num: 75, text: 'Incidence of local anesthetic systemic toxicity and postoperative neurologic symptoms associated with 12,668 ultrasound-guided nerve blocks: an analysis from a prospective clinical registry. https://pubmed.ncbi.nlm.nih.gov/22705953/' },
    { num: 76, text: 'Unrecognized adult salicylate intoxication. https://pubmed.ncbi.nlm.nih.gov/999110/' },
    { num: 77, text: 'Salicylate toxicity after undetectable serum salicylate concentration: a retrospective cohort study. https://pubmed.ncbi.nlm.nih.gov/30306804/' },
    { num: 78, text: 'Joint Clinical Practice Guideline on Benzodiazepine Tapering: Considerations When Risks Outweigh Benefits. https://pmc.ncbi.nlm.nih.gov/articles/PMC12463801/' },
    { num: 79, text: 'Intrathecal Baclofen in Spinal Spasticity: Frequency and Severity of Withdrawal Syndrome. https://pubmed.ncbi.nlm.nih.gov/26218954/' },
    { num: 80, text: 'Management of Intrathecal Baclofen Pump System Malfunction and the Value of the Radio-Opaque Catheter Dye Study: A Retrospective Data Analysis of 49 Pump System Investigations Over a Seven-Year Period. https://pubmed.ncbi.nlm.nih.gov/42720639/' },
    { num: 81, text: 'The Hunter Serotonin Toxicity Criteria: simple and accurate diagnostic decision rules for serotonin toxicity. https://pubmed.ncbi.nlm.nih.gov/12925718/' },
    { num: 82, text: 'Methanol poisoning outbreak in a northwestern Moroccan town: report of 22 cases treated with hemodialysis. https://pubmed.ncbi.nlm.nih.gov/40742615/' },
    { num: 83, text: 'Characteristics of Laboratory Confirmed Ethylene Glycol and Methanol Exposures Reported to a Regional Poison Control Center. https://pmc.ncbi.nlm.nih.gov/articles/PMC6122883/' },
    { num: 84, text: 'Anion and osmolal gaps in the diagnosis of methanol and ethylene glycol poisoning. https://pubmed.ncbi.nlm.nih.gov/7124457/' },
    { num: 85, text: '[Emergency department management of epileptic seizures in patients with epilepsy]. https://pubmed.ncbi.nlm.nih.gov/34109997/' },
    { num: 86, text: 'The frequency and precipitating factors for breakthrough seizures among patients with epilepsy in Uganda. https://pubmed.ncbi.nlm.nih.gov/24261551/' },
    { num: 87, text: 'Impact of antiseizure medication level on the incidence of sudden unexplained death from epilepsy in patients from an inner city emergency department. https://pubmed.ncbi.nlm.nih.gov/15335664/' },
    { num: 88, text: 'Metoclopramide-Induced Acute Dystonia: Data From a Pediatric Emergency Unit. https://pubmed.ncbi.nlm.nih.gov/32118836/' },
    { num: 89, text: 'Treatment of drug-induced dystonic reactions. https://pubmed.ncbi.nlm.nih.gov/502106/' },
    { num: 90, text: 'Ictal eye closure is a reliable indicator for psychogenic nonepileptic seizures. https://pubmed.ncbi.nlm.nih.gov/16769949/' },
    { num: 91, text: 'Predictive semiology of psychogenic non-epileptic seizures in an epilepsy monitoring unit. https://pmc.ncbi.nlm.nih.gov/articles/PMC8456070/' },
    { num: 92, text: 'Can semiology predict psychogenic nonepileptic seizures? A prospective study. https://pubmed.ncbi.nlm.nih.gov/21437930/' },
    { num: 93, text: 'Limb-shaking transient ischaemic attacks in patients with internal carotid artery occlusion: a case-control study. https://pubmed.ncbi.nlm.nih.gov/20157011/' },
    { num: 94, text: 'Diagnosis, Workup, Risk Reduction of Transient Ischemic Attack in the Emergency Department Setting: A Scientific Statement From the American Heart Association. https://pubmed.ncbi.nlm.nih.gov/36655570/' },
    { num: 95, text: 'Incorporating diffusion-weighted magnetic resonance imaging into an observation unit transient ischemic attack pathway: a prospective study. https://pubmed.ncbi.nlm.nih.gov/24707334/' },
    { num: 96, text: 'Clinico-laboratory profile of breath-holding spells in children in Sohag University Hospital, Upper Egypt. https://pubmed.ncbi.nlm.nih.gov/27279996/' },
    { num: 97, text: 'Overuse of EEG and ECG in children with breath-holding spells and its implication for the management of the spells. https://pubmed.ncbi.nlm.nih.gov/37905418/' },
    { num: 98, text: 'Brief Resolved Unexplained Events (Formerly Apparent Life-Threatening Events) and Evaluation of Lower-Risk Infants. https://pubmed.ncbi.nlm.nih.gov/27244835/' },
    { num: 99, text: 'Validation of a Clinical Decision Rule to Predict Abuse in Young Children Based on Bruising Characteristics. https://pubmed.ncbi.nlm.nih.gov/33852003/' },
    { num: 100, text: 'Consensus statement on abusive head trauma in infants and young children. https://pubmed.ncbi.nlm.nih.gov/29796797/' },
    { num: 101, text: 'The ILAE classification of seizures and the epilepsies: Modification for seizures in the neonate. Position paper by the ILAE Task Force on Neonatal Seizures. https://pubmed.ncbi.nlm.nih.gov/33522601/' },
    { num: 102, text: 'The Etiology and Clinical Evaluations of Neonatal Seizures in Kashan, IRAN. https://pubmed.ncbi.nlm.nih.gov/26221160/' },
    { num: 103, text: 'Cranial Imaging and Lumbar Puncture in Patients With Suspected Central Nervous System Infection. https://pmc.ncbi.nlm.nih.gov/articles/PMC7286381/' },
    { num: 104, text: 'Seizure-like presentation in OHCA creates barriers to dispatch recognition of cardiac arrest. https://pubmed.ncbi.nlm.nih.gov/32673735/' },
    { num: 105, text: 'Misdiagnosis of long QT syndrome as epilepsy at first presentation. https://pubmed.ncbi.nlm.nih.gov/19282063/' },
    { num: 106, text: 'Clinical policy: Critical issues in the evaluation and management of adult patients presenting to the emergency department with seizures (2004). https://pubmed.ncbi.nlm.nih.gov/15111920/' },
    { num: 107, text: 'Evolving epidemiology of drug-induced seizures reported to a Poison Control Center System. https://pmc.ncbi.nlm.nih.gov/articles/PMC3550124/' },
    { num: 108, text: 'Hyponatremia as the cause of seizures in infants. https://pubmed.ncbi.nlm.nih.gov/7793719/' },
    { num: 109, text: 'Hyponatremic seizures secondary to oral water intoxication in infancy: association with commercial bottled drinking water. https://pubmed.ncbi.nlm.nih.gov/9374582/' },
    { num: 110, text: 'A prospective study of criteria for the diagnosis of toxoplasmic encephalitis in 186 AIDS patients. The BIOTOXO Study Group. https://pubmed.ncbi.nlm.nih.gov/9030364/' },
    { num: 111, text: 'Seizures in Human Immunodeficiency Virus-Associated Cryptococcal Meningitis: Predictors and Outcomes. https://pmc.ncbi.nlm.nih.gov/articles/PMC7001112/' },
    { num: 112, text: 'Sport-related concussive convulsions: a systematic review. https://pubmed.ncbi.nlm.nih.gov/29280684/' },
    { num: 113, text: 'The Relation between Urinary Tract Infection and Febrile Seizure. https://pmc.ncbi.nlm.nih.gov/articles/PMC6160625/' },
];
export const SEIZURE_HUB_NODE_COUNT = SEIZURE_HUB_NODES.length;
export const SEIZURE_HUB_MODULE_LABELS = [
    'Sick Check',
    'Ask & Differential',
    'Rule In / Rule Out',
    'Rescue & Reassess',
    'Imaging',
    'Disposition',
];
