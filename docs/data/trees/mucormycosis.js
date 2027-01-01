// myMedKitt: Mucormycosis (Mucor Sinusitis), rhino-orbital-cerebral. Suspect -> Look and Image -> Treat Now -> Surgery and Team -> Disposition
// Every number comes from research/facial-swelling/mucor-evidence.md. Source numbers there are not the numbers below: this list is its own.
// Not stated anywhere because no source supported it: fluconazole activity, a child dose of L-AmB (the guideline appendix, pages 23 and 25, was not readable), saline loading with L-AmB,
// a staging system, a published transfer or ED admission rule, a deferoxamine stop order.
export const MUCORMYCOSIS_CRITICAL_ACTIONS = [
    { text: 'Black or dead tissue in the nose, on the palate or in the eye discharge of an at-risk patient: start liposomal amphotericin B now and call ENT; do not wait for biopsy', nodeId: 'mucor-necrosis' },
    { text: 'Liposomal amphotericin B 5 to 10 mg/kg/day from the first day (10 mg/kg/day if the brain is involved); off-label in the US', nodeId: 'mucor-antifungal' },
    { text: 'Check the product: conventional amphotericin B (deoxycholate) must never exceed 1.5 mg/kg, and a mucormycosis dose of it can stop the heart', nodeId: 'mucor-product' },
    { text: 'ENT at the bedside tonight for endoscopy, targeted biopsy and debridement', nodeId: 'mucor-surgery' },
    { text: 'Reverse the driver now: DKA and glucose, steroids, neutropenia. Correcting the acidosis alone does not stop the infection', nodeId: 'mucor-driver' },
    { text: 'No black tissue and a normal-looking CT do not exclude it: a numb cheek or eye signs in an at-risk patient need endoscopy and contrast MRI', nodeId: 'mucor-nondiag' },
    { text: 'Voriconazole and echinocandins do not cover Mucorales: never use them as the mucormycosis drug', nodeId: 'mucor-alt' },
];
export const MUCORMYCOSIS_NODES = [
    {
        id: 'mucor-start',
        type: 'question',
        module: 1,
        title: 'Mucormycosis (Mucor Sinusitis)',
        body: `[Mucormycosis Steps Summary](#/info/mucor-steps) · [Stop: do not do these](#/info/mucormycosis-stop)

**ALSO SEARCHED AS:** mucor, black turbinate, rhino-orbital-cerebral mucormycosis, ROCM, invasive fungal sinusitis, zygomycosis, eschar in nose with DKA, black palate, swollen eye in diabetic.

**SUSPECT IT:** swollen, painful or numb face or eye in a patient with diabetes (especially DKA), neutropenia, transplant, long steroids or severe COVID. It crosses bone from the sinus to the orbit and brain, and can do so over days [1][2][22].

**BLACK TISSUE IN THE NOSE OR PALATE:** start **liposomal amphotericin B** now, call **ENT to debride tonight**, fix the driver. Do not wait for biopsy [1][2].

**NO BLACK TISSUE YET** does not exclude it. A numb cheek or eye signs in an at-risk host with a normal CT still needs endoscopy and MRI [9].`,
        options: [
            { label: 'Black or dead tissue in nose or palate, or black eye discharge', description: 'Act now', next: 'mucor-necrosis', urgency: 'critical' },
            { label: 'At-risk patient with swelling, pain, numbness or eye signs, no black tissue', description: 'The early case', next: 'mucor-early', urgency: 'urgent' },
            { label: 'Not sure who is at risk, or how to examine', description: 'Host and bedside exam', next: 'mucor-risk' },
            { label: 'Already suspected: give the drug and dose', description: 'Amphotericin B', next: 'mucor-antifungal', urgency: 'urgent' },
            { label: 'Swollen eye or face, not sure it is this', description: 'Differential', next: 'mucor-ddx' },
        ],
        citation: [1, 2, 9, 22],
        summary: 'Black tissue in an at-risk patient: liposomal amphotericin B and ENT now. No black tissue does not exclude it.',
        safetyLevel: 'critical',
    },
    {
        id: 'mucor-ddx',
        type: 'info',
        module: 1,
        title: 'Swollen Eye or Face: What Else',
        body: `**ORBITAL CELLULITIS (bacterial):** in an 11 versus 11 MRI comparison, fungal patients were older (65 versus 42 years), more often immunocompromised, with loss of contrast enhancement and skull-base extension; white count was higher in bacterial cellulitis. Small study: not a rule-out [13]. Open [Orbital Cellulitis](#/tree/orbital-cellulitis).

**CAVERNOUS SINUS or ORBITAL APEX:** can be the first picture of mucormycosis in DKA (case reports) [29]. Open [cavernous sinus diplopia](#/tree/diplopia/node/diplopia-cavernous).

**BACTERIAL SINUSITIS WITH COMPLICATIONS:** in an immunocompromised host it can mimic invasive fungal disease and may also need surgery [9]. Open [Sinusitis Complications](#/tree/sinusitis-complications).

**DKA or HYPERGLYCEMIA:** treat it, and keep asking whether a fungal infection drives it: [DKA](#/tree/dka).

**ASPERGILLUS:** the same syndrome; hyphae are narrower (3 to 5 um) and septate; galactomannan can be positive in aspergillosis, not in mucormycosis [1][9].

**Until bacterial infection is excluded, give broad IV antibiotics as well.** Amphotericin does not treat bacterial orbital cellulitis, and antibiotics do not treat mucor.`,
        calculatorLinks: [
            { id: 'orbital-cellulitis', label: 'Orbital Cellulitis', kind: 'tree' },
            { id: 'diplopia', label: 'Diplopia: cavernous sinus', kind: 'tree', node: 'diplopia-cavernous' },
            { id: 'sinusitis-complications', label: 'Sinusitis Complications', kind: 'tree' },
            { id: 'dka', label: 'DKA', kind: 'tree' },
        ],
        next: 'mucor-risk',
        citation: [1, 9, 13, 29],
        summary: 'Orbital cellulitis, cavernous sinus, bacterial sinusitis and DKA overlap with mucormycosis; the host and MRI separate them.',
    },
    {
        id: 'mucor-risk',
        type: 'info',
        module: 1,
        title: 'Who Is at Risk',
        body: `**DIABETES IS THE MAIN HOST.** It was the commonest underlying condition (340 of 851 case reports, 40%) and an independent risk for rhino-orbital-cerebral disease (OR 2.49) [30]. In one Indian series 16 of 30 diabetic patients had ketoacidosis [8].

**OTHER HOSTS:** blood cancer or chemotherapy, solid-organ or stem-cell transplant, prolonged neutropenia, prolonged corticosteroids, iron overload, severe COVID-19, trauma or burns, IV drug use, malnutrition, prematurity [2]. After COVID the median gap to mucormycosis symptoms was 28 days and 53% had received steroids (178 cases) [21].

**NO LISTED HOST DOES NOT CLEAR THE PATIENT:** 19% of 929 reported cases had no underlying condition [3].

**TIME COURSE:** palatal, orbital and brain involvement can develop within days [22].

Next: [bedside exam](#/node/mucor-exam).`,
        next: 'mucor-exam',
        citation: [2, 3, 8, 21, 22, 30],
        summary: 'Diabetes, DKA, neutropenia, transplant, steroids, COVID. No known host does not exclude it.',
    },
    {
        id: 'mucor-exam',
        type: 'question',
        module: 1,
        title: 'Bedside Exam: Nose, Palate, Face, Eye',
        body: `**NOSE** (light and speculum, or ENT scope): black, grey or dusky turbinate, crusting, bloody or foul discharge; early mucosa may only look pale or swollen. The **middle turbinate** is the commonest site [11].

**PALATE** (open the mouth, look at the hard palate): black or necrotic ulcer [2].

**FACE:** one-sided swelling or pain are the most reliable early symptoms; **cheek or upper lip numbness** signals nerve involvement and more advanced disease, so its absence does not reassure [9].

**EYE:** ptosis, proptosis, reduced eye movement, reduced vision, black discharge [2]. Test every cranial nerve and each eye alone.

**VITALS AND LABS ARE OFTEN NORMAL:** median temperature 98 F in 178 cases [21]. See [Where to Look](#/info/mucor-where-to-look).`,
        options: [
            { label: 'Black or necrotic tissue seen', description: 'Nose, palate or eye', next: 'mucor-necrosis', urgency: 'critical' },
            { label: 'Suspicious, no black tissue', description: 'Numb cheek, eye signs, painful swelling, pale mucosa', next: 'mucor-early', urgency: 'urgent' },
            { label: 'Low suspicion', description: 'No risk host, no necrosis, no numbness or eye signs', next: 'mucor-low' },
        ],
        citation: [2, 9, 11, 21],
        summary: 'Look in the nose and mouth, test cheek sensation and eye movement. Black tissue means act now.',
    },
    {
        id: 'mucor-necrosis',
        type: 'info',
        module: 1,
        title: 'Necrosis Seen: Act Now',
        body: `**DO THESE NOW. Do not wait for biopsy or MRI** [1].

1. **Liposomal amphotericin B** 5 to 10 mg/kg once daily, full dose from day 1. Check the product first: [product check](#/node/mucor-product).
2. **ENT to the bedside tonight:** endoscopy, targeted biopsy, debridement [1][11].
3. **Contrast MRI** of orbits, sinuses and brain, once treatment is running [1][9].
4. **Fix the driver:** DKA and glucose, steroids, neutropenia [24].
5. Send tissue for frozen section, fungal stains and culture [1][12].
6. **Until bacterial infection is excluded, give broad IV antibiotics as well.** Amphotericin does not treat bacterial orbital cellulitis, and antibiotics do not treat mucor. **Any eye sign:** ophthalmology now.

**WHY NOW:** untreated survival was 3% (8 of 241 reported cases) [3]. In blood-cancer patients starting amphotericin 6 or more days after diagnosis gave 12-week mortality 83% versus 49% [4].

Tool: [Danger Screen](#/calculator/mucor-danger-screen).`,
        next: 'mucor-antifungal',
        citation: [1, 3, 4, 9, 11, 12, 24],
        summary: 'Black tissue in an at-risk patient: amphotericin B, ENT and the driver, all tonight, without waiting for biopsy.',
        safetyLevel: 'critical',
    },
    {
        id: 'mucor-early',
        type: 'info',
        module: 1,
        title: 'Suspicious, No Black Tissue Yet',
        body: `**EARLY IS HARD.** Early signs are painful facial swelling, nasal blockage or clear discharge, headache; mucosa may be only pale; **facial numbness** can come from early nerve invasion [9]. Eschar was present in 75% of 178 post-COVID cases, so one in four had none [21].

**TONIGHT:**
- **If you suspect it in an at-risk host, start liposomal amphotericin B now.** Do not wait for scope, MRI or biopsy [1][9].
- **ENT scope** with targeted biopsy of any pale or dusky area, middle turbinate first. Blind sinus biopsies are not advised [9][11].
- **Contrast MRI** shows devitalised mucosa earlier than CT [9].
- A nasal swab showing hyphae can be enough to start treatment, but it cannot tell colonisation from invasion [9].

**A NORMAL EARLY CT DOES NOT EXCLUDE IT** [9].

**Until bacterial infection is excluded, give broad IV antibiotics as well.** Amphotericin does not treat bacterial orbital cellulitis, and antibiotics do not treat mucor. **Any eye sign:** ophthalmology now.`,
        next: 'mucor-imaging',
        citation: [1, 9, 11, 21],
        summary: 'Numb cheek or eye signs in an at-risk host: scope, contrast MRI, and treat on suspicion.',
        safetyLevel: 'critical',
    },
    {
        id: 'mucor-imaging',
        type: 'info',
        module: 2,
        title: 'Imaging: MRI First, CT for Bone',
        body: `**CONTRAST MRI** if eye or brain disease is possible: the guideline prefers it to CT for its greater sensitivity [1]. In 17 cases and 6 controls (mixed mucor and aspergillus) MRI sensitivity was 85 to 86% versus 57 to 69% for CT [10].

**CT FOR BONE and surgical planning.** Early CT is often only mucosal thickening or opacification and cannot reliably separate bacterial sinusitis [9]. Bone erosion ranged 0 to 57% of cases across studies, so no erosion does not clear the patient [15].

**BLACK TURBINATE:** mucosa that does not enhance on contrast T1 MRI [14]. Absent enhancement is seen in about 60% of invasive fungal sinusitis, and non-enhancing turbinates occur in up to 30% of patients without it [9]. [Imaging figure and limits](#/info/mucor-imaging).

**DO NOT DELAY TREATMENT FOR THE SCAN.**`,
        next: 'mucor-imaging-result',
        citation: [1, 9, 10, 14, 15],
        summary: 'Contrast MRI first when the eye or brain may be involved; CT for bone; neither clears the patient.',
    },
    {
        id: 'mucor-imaging-result',
        type: 'question',
        module: 2,
        title: 'What Do the Scope and Imaging Show?',
        body: `Choose the closest match. Treatment is already running if you suspect it [1].

The tool never decides for you: a clean scan in a patient whose exam still worries you stays open until ENT has looked and a tissue sample is back.`,
        options: [
            { label: 'Orbit, cavernous sinus, brain or skull-base involved', description: 'Brain involved: 10 mg/kg/day', next: 'mucor-antifungal', urgency: 'critical' },
            { label: 'Non-enhancing mucosa, necrosis or bone erosion, sinus only', description: 'Consistent with invasive disease', next: 'mucor-antifungal', urgency: 'critical' },
            { label: 'Normal or non-specific, but the exam or host still worries me', description: 'Numb cheek, eye signs, risk host', next: 'mucor-nondiag', urgency: 'urgent' },
            { label: 'No sinus disease and low suspicion', description: 'No numbness, no eye signs, no necrosis', next: 'mucor-low' },
        ],
        citation: [1],
        summary: 'Route by what scope and imaging show; a normal study does not clear a worrying exam.',
    },
    {
        id: 'mucor-nondiag',
        type: 'info',
        module: 2,
        title: 'Normal-Looking Study, Worrying Patient',
        body: `**A NORMAL OR NON-SPECIFIC CT DOES NOT EXCLUDE IT.** Early CT is non-specific, MRI shows devitalised mucosa earlier, deep invasion can be clinically silent, and not all mucosa can be seen with a scope [9]. Typical black discolouration can be absent at endoscopy in invasive fungal orbital disease [9].

**DO:**
- **ENT scope and targeted biopsy** with frozen section, middle turbinate first [11][12].
- **Contrast MRI** if not done [9].
- **Start liposomal amphotericin B** if you suspect it: do not wait [1].
- **Repeat the exam and the imaging** if anything changes; the guideline calls for repeat CT in rapid progression [1].

**A NUMB CHEEK is a nerve sign, not a sinus sign.** It is the finding to keep.`,
        next: 'mucor-antifungal',
        citation: [1, 9, 11, 12],
        summary: 'Do not stand down on a normal CT: scope, MRI and treatment on suspicion.',
        safetyLevel: 'critical',
    },
    {
        id: 'mucor-antifungal',
        type: 'question',
        module: 3,
        title: 'Start Liposomal Amphotericin B',
        body: `**LIPOSOMAL AMPHOTERICIN B (L-AmB): 5 to 10 mg/kg once daily IV, full dose from day 1.** Guideline first line for every site (A IIu). Stepping the dose up over days is advised against (D IIu) [1].

**BRAIN INVOLVED: 10 mg/kg/day** for an initial 28 days (A III: animal data and 9 patients) [1].

**OFF-LABEL IN THE US.** The AmBisome label has no mucormycosis indication; its initial doses for other invasive fungal infections are 3 to 5 mg/kg/day [16]. Doses above 10 mg/kg did not raise blood levels [1].

[Amphotericin B](#/drug/amphotericin-b/rhino orbital cerebral) · [AmB Dose tool](#/calculator/mucor-amb-dose)

**START WITHOUT BIOPSY** [1].

**Give broad IV antibiotics as well until bacterial infection is excluded.** Doses: [orbital doses](#/tree/orbital-cellulitis/node/orbital-treatment). **Any eye sign:** ophthalmology now.`,
        options: [
            { label: 'I can give liposomal amphotericin B now', description: 'Check the product, then mix', next: 'mucor-product', urgency: 'critical' },
            { label: 'I cannot give it (not stocked, allergy, intolerance)', description: 'Isavuconazonium or posaconazole', next: 'mucor-alt', urgency: 'urgent' },
            { label: 'Child or pregnant patient', description: 'What the evidence supports', next: 'mucor-special' },
        ],
        citation: [1, 16],
        summary: 'L-AmB 5 to 10 mg/kg/day from day 1, 10 for brain disease; off-label in the US; no waiting for biopsy.',
        safetyLevel: 'critical',
    },
    {
        id: 'mucor-product',
        type: 'info',
        module: 3,
        title: 'Product Check Before You Hang It',
        body: `**THE WRONG AMPHOTERICIN B CAN KILL.**

- You need **LIPOSOMAL** amphotericin B (AmBisome). 5 to 10 mg/kg is a lipid-product dose [1].
- **Conventional amphotericin B (deoxycholate) must never exceed 1.5 mg/kg.** An overdose can cause fatal cardiac or cardiopulmonary arrest [19]. The products are not interchangeable mg for mg [16].
- Read the product name, the dose in mg and the mg/kg with a second person.
- **5% dextrose ONLY.** Reconstitute with sterile water, dilute in 5% dextrose to 1 to 2 mg/mL. **No saline**, and no other drug in the bag. Flush the line with 5% dextrose or use a separate line [16].
- Infuse over about 120 minutes (about 60 if tolerated) [16].
- Watch potassium, magnesium and creatinine [16].

[AmB Dose tool](#/calculator/mucor-amb-dose)`,
        next: 'mucor-driver',
        citation: [1, 16, 19],
        summary: 'Liposomal only; deoxycholate never above 1.5 mg/kg; 5% dextrose, no saline, flush the line.',
        safetyLevel: 'critical',
    },
    {
        id: 'mucor-driver',
        type: 'info',
        module: 3,
        title: 'Reverse the Driver',
        body: `**DKA and HIGH GLUCOSE:** treat now: [DKA](#/tree/dka). **Fixing the acidosis alone does not stop the infection** (one fatal case in which it was corrected) [25]. Reversing immunosuppression is part of the treatment [1][24].

**POTASSIUM:** amphotericin and insulin both lower potassium: check it often and replace early.

**STEROIDS and other immunosuppressants:** reduce or stop where feasible, with the prescriber [1][24].

**NEUTROPENIA:** neutrophil recovery predicted survival [4]; response to G-CSF was a favourable sign in neutropenic invasive fungal sinusitis [11]. Ask haematology.

**IRON CHELATORS:** do not add deferasirox. In a 20-patient trial more patients died **with** it: 82% versus 22% on placebo at 90 days [7]. Deferoxamine is named as a risk setting in a secondary review [28]; no instruction on stopping it was found, so ask pharmacy and infectious diseases.

**HYPERBARIC OXYGEN:** benefit is uncertain; not standard care [2].`,
        next: 'mucor-surgery',
        citation: [1, 2, 4, 7, 11, 24, 25, 28],
        summary: 'Correct glucose and acidosis, cut steroids, restore neutrophils; acidosis correction alone is not enough.',
    },
    {
        id: 'mucor-alt',
        type: 'info',
        module: 3,
        title: 'Cannot Give Liposomal Amphotericin B',
        body: `Both azoles below are guideline options: moderate support first line, strong support as salvage [1].

**[Isavuconazonium](#/drug/isavuconazonium/mucormycosis)** (B IIh first line): 372 mg (= 200 mg isavuconazole) IV or PO every 8 hours for 6 doses, then 372 mg daily. FDA-labelled for mucormycosis [1][17]. Day-42 death 33% versus 39% in matched amphotericin controls, 37 patients, no significant difference [5]. Short QT syndrome and strong CYP3A4 inhibitors or inducers are contraindications [17].

**[Posaconazole](#/drug/posaconazole/mucormycosis)** (B IItu first line): delayed-release tablet or IV 300 mg twice on day 1, then 300 mg daily. Off-label in the US; its label indication is aspergillosis [1][18]. Oral suspension has weaker support (C IIu) [1].

**DO NOT COVER MUCORALES:** **voriconazole** (CDC) and **echinocandins** (secondary review) [2][27]. Prior voriconazole may be associated with higher incidence [2].

Still do ENT, the driver and [transfer](#/node/mucor-transfer) if L-AmB is not available soon [1].`,
        next: 'mucor-driver',
        citation: [1, 2, 5, 17, 18, 27],
        summary: 'Isavuconazonium or posaconazole if L-AmB is not possible; voriconazole and echinocandins do not cover it.',
    },
    {
        id: 'mucor-special',
        type: 'info',
        module: 3,
        title: 'Children and Pregnancy',
        body: `**CHILDREN:** the AmBisome label gives the same initial mg/kg for adult and paediatric patients and found no efficacy or safety difference in 302 patients aged 1 month to 16 years [16]. The guideline has a paediatric section in its appendix (pages 23 and 25) that was not read for this consult. Agree the dose with paediatric infectious disease and pharmacy now; do not delay the first dose. For infants and small children the label allows a weaker final dilution of 0.2 to 0.5 mg/mL [16]. [Isavuconazonium](#/drug/isavuconazonium/mucormycosis) has label doses for age 1 year and over (maximum 372 mg per dose) [17].

**PREGNANCY:** no adequate studies of L-AmB in pregnancy; no teratogenicity in rats or rabbits; amphotericin B has been used in a small number of pregnant women [16]. Isavuconazonium and posaconazole may cause fetal harm in animal studies [17][18]. Amphotericin B is the agent with reported human use in pregnancy.

**UNTREATED SURVIVAL WAS 3%** [3]: treat, and involve obstetrics and paediatric teams early.`,
        next: 'mucor-product',
        citation: [3, 16, 17, 18, 26],
        summary: 'Child dose: agree with paediatric infectious disease and pharmacy now, do not delay the first dose; L-AmB is the agent with human pregnancy use.',
    },
    {
        id: 'mucor-surgery',
        type: 'info',
        module: 4,
        title: 'ENT and Debridement Tonight',
        body: `**CALL ENT NOW.** Early complete surgery plus systemic antifungal is strongly supported; repeat resection as needed [1]. Debridement of the sinuses is needed in every case [8].

**WHY:** in 929 reported cases survival was 70% with antifungal plus surgery, 61% with amphotericin deoxycholate alone and 57% with surgery alone (observational) [3].

**TISSUE:** targeted endoscopic biopsy, middle turbinate first, with frozen section (sensitivity 90.6%, specificity 72.7% in one centre) [12]. Ask for GMS or PAS stains, calcofluor white, and culture without homogenising the tissue. Hyphae are 6 to 16 um, ribbon-like, with little septation [1].

**DO NOT** wait for surgery to start the antifungal [1].`,
        next: 'mucor-extension',
        citation: [1, 3, 8, 12],
        summary: 'ENT debridement and targeted biopsy tonight; surgery plus antifungal beats either alone.',
        safetyLevel: 'critical',
    },
    {
        id: 'mucor-extension',
        type: 'question',
        module: 4,
        title: 'Eye, Orbit or Brain Involved?',
        body: `Ask for each: vision, eye movement, proptosis, facial sensation, headache, mental status, seizure. Imaging is the tie-breaker; MRI sees the orbit and brain best [1].`,
        options: [
            { label: 'Orbit or eye: vision loss, proptosis, ptosis, limited eye movement', description: 'Ophthalmology now', next: 'mucor-orbit', urgency: 'critical' },
            { label: 'Brain or cavernous sinus: confusion, seizure, multiple cranial nerves, MRI shows it', description: '10 mg/kg/day', next: 'mucor-cns', urgency: 'critical' },
            { label: 'Nose and sinus only', description: 'Team and disposition', next: 'mucor-team' },
        ],
        citation: [1],
        summary: 'Orbit and brain involvement change surgery, dose and disposition.',
    },
    {
        id: 'mucor-orbit',
        type: 'info',
        module: 4,
        title: 'Orbital Involvement',
        body: `**OPHTHALMOLOGY NOW.** Record vision, pupils and eye movement, and repeat. Contrast MRI of orbits and brain [1].

**EXENTERATION is for advanced disease.** In one small retrospective series sinus debridement alone worked in 7 of 7 limited rhino-orbital cases with rapid metabolic control, versus 1 of 9 with exenteration (groups not comparable) [8]. The guideline asks for early complete surgery and does not address sparing the orbit [1]. This is the surgical team's call.

**DO NOT** inject amphotericin B behind the eye: the guideline recommends against it (D III) [1].

**OTHER CAUSES:** [orbital cellulitis](#/tree/orbital-cellulitis), [cavernous sinus](#/tree/diplopia/node/diplopia-cavernous).`,
        next: 'mucor-team',
        citation: [1, 8],
        summary: 'Ophthalmology and MRI now; orbit-sparing versus exenteration is a surgical decision; no retrobulbar injection.',
        safetyLevel: 'critical',
    },
    {
        id: 'mucor-cns',
        type: 'info',
        module: 4,
        title: 'Brain or Cavernous Sinus Involved',
        body: `**LIPOSOMAL AMPHOTERICIN B 10 mg/kg/day, initial 28 days** (A III: animal data and 9 patients) [1]. 10 mg/kg brought substantial but mostly reversible creatinine rises [1]. Check the [product](#/node/mucor-product).

**MORTALITY IS HIGHEST HERE:** all-cause 40 to 80%, and disseminated or brain disease often above 80% [1].

**CALL** skull-base or neurosurgical help through the surgical team, infectious diseases and ICU [1].

**ORBITAL APEX SYNDROME** can be the presenting picture (single case report) [29]. See [cerebral venous thrombosis](#/tree/cvst) for the vein workup.

Dose for this patient: [AmB Dose tool](#/calculator/mucor-amb-dose).`,
        next: 'mucor-team',
        citation: [1, 29],
        summary: '10 mg/kg/day for brain disease; highest mortality; ICU and skull-base surgery.',
        safetyLevel: 'critical',
    },
    {
        id: 'mucor-team',
        type: 'info',
        module: 4,
        title: 'Who to Call, What to Say',
        body: `**ONE CALL EACH, saying "suspected invasive mucormycosis in a host at risk":**
- **ENT or skull-base surgery:** endoscopy, biopsy, debridement
- **Infectious diseases:** drug, dose, duration
- **Ophthalmology:** if any eye sign
- **Radiology:** contrast MRI tonight
- **Pathology:** frozen section and fungal stains
- **ICU and endocrine:** the driver [1][9]

**NO ENT WITH ENDOSCOPY AND BIOPSY HERE?** Refer at once to the facility with the highest level of care, and start the antifungal while transfer is arranged [1].

[Call Script checklist](#/calculator/mucor-call-script)`,
        next: 'mucor-transfer',
        citation: [1, 9],
        summary: 'Call ENT, infectious diseases, ophthalmology, radiology, pathology and ICU; start treatment before transfer.',
    },
    {
        id: 'mucor-transfer',
        type: 'question',
        module: 5,
        title: 'Can This Hospital Do It Tonight?',
        body: `ENT with endoscopy and biopsy, infectious diseases, contrast MRI and an experienced pathologist all need to be reachable tonight [9]. No published transfer checklist exists; this is the guideline rule to refer to the highest level of care [1].`,
        options: [
            { label: 'Yes: ENT, infectious diseases, MRI and pathology are available tonight', description: 'Admit', next: 'mucor-admit' },
            { label: 'No, or not sure', description: 'Transfer, treatment first', next: 'mucor-transfer-go', urgency: 'critical' },
        ],
        citation: [1, 9],
        summary: 'Cannot get ENT, infectious diseases, MRI and pathology tonight: transfer, after the first dose.',
    },
    {
        id: 'mucor-transfer-go',
        type: 'result',
        module: 5,
        title: 'Transfer to the Highest Level of Care',
        body: `**TRANSFER NOW, and do not wait for transfer to treat.** Start liposomal amphotericin B before the patient leaves, if it is available [1].

**BEFORE THEY GO:** product and dose written on the handoff (mg and mg/kg), driver treated, imaging sent, the receiving ENT and infectious diseases physicians named. Use the [Call Script](#/calculator/mucor-call-script).

**IF L-AMB IS NOT AVAILABLE:** [isavuconazonium or posaconazole](#/node/mucor-alt) are the guideline alternatives [1].`,
        recommendation: 'Refer at once to a facility with ENT endoscopy and biopsy, infectious diseases, MRI and pathology; start the antifungal before transfer.',
        confidence: 'recommended',
        treatment: {
            firstLine: { drug: 'Liposomal amphotericin B (never conventional deoxycholate at this dose)', dose: '5 to 10 mg/kg (10 mg/kg if brain involved)', route: 'IV in 5% dextrose, no saline', frequency: 'Once daily, full dose from day 1', duration: 'Set by infectious diseases; 28 days initial for brain disease', notes: 'Off-label in the US. 1 to 2 mg/mL final concentration.', confidence: 'critical' },
            alternative: { drug: 'Isavuconazonium sulfate', dose: '372 mg', route: 'IV or PO', frequency: 'Every 8 hours for 6 doses, then once daily', duration: 'Set by infectious diseases', notes: 'Shortens QTc; interacts with strong CYP3A4 inhibitors and inducers.' },
            monitoring: 'Potassium, magnesium, creatinine, liver tests and blood counts; infusion reactions.',
        },
        citation: [1, 16, 17],
        summary: 'Transfer to the highest level of care and start the antifungal first.',
        safetyLevel: 'critical',
    },
    {
        id: 'mucor-admit',
        type: 'result',
        module: 5,
        title: 'Admit: ICU or Monitored Bed',
        body: `**ADMIT** under the surgical team with infectious diseases. No published ED admission rule exists for this disease; every patient treated for suspected or proven rhino-orbital-cerebral mucormycosis needs inpatient care [1].

**NEXT HOURS:** ENT debridement and biopsy; contrast MRI; drive glucose and acidosis back; check [product and dilution](#/node/mucor-product) on every bag.

**MONITOR:** potassium and magnesium (amphotericin lowers both), creatinine, liver tests, blood counts [16].

**DURATION** is individual: continue until immunosuppression is reversed and imaging has responded; step down to an azole once stable [1]. Repeat debridement as needed [1].`,
        recommendation: 'Admit to ICU or a monitored bed with ENT and infectious diseases; liposomal amphotericin B continues; repeat debridement as needed.',
        confidence: 'recommended',
        treatment: {
            firstLine: { drug: 'Liposomal amphotericin B (never conventional deoxycholate at this dose)', dose: '5 to 10 mg/kg (10 mg/kg if brain involved)', route: 'IV in 5% dextrose, no saline', frequency: 'Once daily, full dose from day 1', duration: 'Set by infectious diseases; 28 days initial for brain disease', notes: 'Off-label in the US. 1 to 2 mg/mL final concentration. Do not go below 5 mg/kg/day for intolerance without infectious diseases.', confidence: 'critical' },
            alternative: { drug: 'Isavuconazonium sulfate or posaconazole', dose: 'Isavuconazonium 372 mg; posaconazole 300 mg', route: 'IV or PO', frequency: 'Isavuconazonium every 8 hours for 6 doses then daily; posaconazole twice on day 1 then daily', duration: 'Step-down once stable', notes: 'Both are off-label or label-limited for this use: see the drug cards.' },
            monitoring: 'Potassium, magnesium, creatinine, liver tests, blood counts; QTc on azoles; repeat endoscopy and imaging as ENT directs.',
        },
        citation: [1, 16, 17, 18],
        summary: 'Admit with ENT and infectious diseases; L-AmB continues; electrolytes and creatinine daily.',
        safetyLevel: 'critical',
    },
    {
        id: 'mucor-low',
        type: 'result',
        module: 5,
        title: 'Low Suspicion: Return Triggers',
        body: `**A LOW-SUSPICION RESULT IS NOT A CLEARANCE.** Early disease can be silent, and 2% to 19% of cases have no known risk host [3][23]. Do not send an at-risk patient with facial pain and sinus findings home without an ENT scope or MRI plan.

**TELL THE PATIENT TO RETURN AT ONCE FOR:**
- numbness of the cheek, lip or upper teeth
- black or dark crusting inside the nose or on the palate
- new eye pain, swelling, double vision, drooping lid or any loss of vision
- worsening one-sided facial swelling or pain, or fever with facial pain
- worsening headache, confusion or seizure
- in diabetes: rising glucose, vomiting or ketones

**BE DIRECT:** this infection can cross bone in days [22]. See also [sinusitis complications](#/tree/sinusitis-complications).`,
        recommendation: 'Discharge only when no necrosis, numbness or eye sign is present and the patient is not at high risk; give explicit return triggers.',
        confidence: 'consider',
        citation: [3, 22, 23],
        summary: 'Low suspicion is not clearance: give explicit return triggers and a recheck plan.',
        safetyLevel: 'warning',
    },
];
export const MUCORMYCOSIS_NODE_COUNT = MUCORMYCOSIS_NODES.length;
export const MUCORMYCOSIS_MODULE_LABELS = [
    'Suspect',
    'Look and Image',
    'Treat Now',
    'Surgery and Team',
    'Disposition',
];
export const MUCORMYCOSIS_CITATIONS = [
    { num: 1, text: 'Cornely OA, Alastruey-Izquierdo A, Arenz D, et al. Global guideline for the diagnosis and management of mucormycosis: an initiative of the European Confederation of Medical Mycology in cooperation with the Mycoses Study Group Education and Research Consortium. Lancet Infect Dis. 2019;19(12):e405-e421. doi:10.1016/S1473-3099(19)30312-3. PMID 31699664. https://pmc.ncbi.nlm.nih.gov/articles/PMC8559573/' },
    { num: 2, text: 'Centers for Disease Control and Prevention. Clinical Overview of Mucormycosis. Page last reviewed 7 October 2026. https://www.cdc.gov/mucormycosis/hcp/clinical-overview/index.html' },
    { num: 3, text: 'Roden MM, Zaoutis TE, Buchanan WL, et al. Epidemiology and outcome of zygomycosis: a review of 929 reported cases. Clin Infect Dis. 2005;41(5):634-653. doi:10.1086/432579. PMID 16080086. Abstract read.' },
    { num: 4, text: 'Chamilos G, Lewis RE, Kontoyiannis DP. Delaying amphotericin B-based frontline therapy significantly increases mortality among patients with hematologic malignancy who have zygomycosis. Clin Infect Dis. 2008;47(4):503-509. doi:10.1086/590004. PMID 18611163. Abstract read; patients had blood cancer, not DKA.' },
    { num: 5, text: 'Marty FM, Ostrosky-Zeichner L, Cornely OA, et al. Isavuconazole treatment for mucormycosis: a single-arm open-label trial and case-control analysis (VITAL). Lancet Infect Dis. 2016;16(7):828-837. doi:10.1016/S1473-3099(16)00071-2. PMID 26969258. Abstract read.' },
    { num: 6, text: 'Reed C, Bryant R, Ibrahim AS, et al. Combination polyene-caspofungin treatment of rhino-orbital-cerebral mucormycosis. Clin Infect Dis. 2008;47(3):364-371. doi:10.1086/589857. PMID 18558882. Abstract read; retrospective, 41 patients.' },
    { num: 7, text: 'Spellberg B, Ibrahim AS, Chin-Hong PV, et al. The Deferasirox-AmBisome Therapy for Mucormycosis (DEFEAT Mucor) study. J Antimicrob Chemother. 2012;67(3):715-722. doi:10.1093/jac/dkr375. PMID 21937481. Abstract read; 20 patients.' },
    { num: 8, text: 'Nithyanandam S, Jacob MS, Battu RR, et al. Rhino-orbito-cerebral mucormycosis: a retrospective analysis of clinical features and treatment outcomes. Indian J Ophthalmol. 2003;51(3):231-236. PMID 14601848. Abstract read; 34 patients, retrospective.' },
    { num: 9, text: 'Voruz F, Neofytos D, Van Delden C, et al. The importance of MRI in the early diagnosis of acute invasive fungal rhinosinusitis. Diagnostics. 2025;15(3):311. doi:10.3390/diagnostics15030311. PMID 39941241. Narrative review; full text read.' },
    { num: 10, text: 'Groppo ER, El-Sayed IH, Aiken AH, Glastonbury CM. Computed tomography and magnetic resonance imaging characteristics of acute invasive fungal sinusitis. Arch Otolaryngol Head Neck Surg. 2011;137(10):1005-1010. doi:10.1001/archoto.2011.170. PMID 22006778. Abstract read; 17 cases, 6 controls, mixed mucor and aspergillus.' },
    { num: 11, text: 'Gillespie MB, O Malley BW Jr, Francis HW. An approach to fulminant invasive fungal rhinosinusitis in the immunocompromised host. Arch Otolaryngol Head Neck Surg. 1998;124(5):520-526. doi:10.1001/archotol.124.5.520. PMID 9604977. Abstract read.' },
    { num: 12, text: 'Silveira MLC, Anselmo-Lima WT, Faria FM, et al. Impact of early detection of acute invasive fungal rhinosinusitis in immunocompromised patients. BMC Infect Dis. 2019;19:310. doi:10.1186/s12879-019-3938-y. PMID 30953465. Abstract read; single centre, 43 patients.' },
    { num: 13, text: 'Ang T, Lim W, Chaggar V, et al. Radiological differentiation between bacterial orbital cellulitis and invasive fungal sino-orbital infections. Int Ophthalmol. 2024;44:318. doi:10.1007/s10792-024-03241-3. PMID 38976107. 11 versus 11 patients.' },
    { num: 14, text: 'Kondapavuluri SK, Anchala VKR, Bandlapalli S, et al. Spectrum of MR imaging findings of sinonasal mucormycosis in post COVID-19 patients. Br J Radiol. 2021. doi:10.1259/bjr.20210648. PMID 34618551. Abstract and passage read.' },
    { num: 15, text: 'Chen A, Pietris J, Bacchi S, et al. Imaging features of invasive fungal rhinosinusitis: a systematic review. Can Assoc Radiol J. 2024. doi:10.1177/08465371241227424. PMID 38344986. Abstract and passage read; volume and pages not confirmed.' },
    { num: 16, text: 'AmBisome (amphotericin B) liposome for injection. Astellas Pharma US. Prescribing information, DailyMed set id f7be6506-4d20-401e-a0ff-02ad7c33158a, published 5 October 2026; dosage and administration text re-read on openFDA. https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=f7be6506-4d20-401e-a0ff-02ad7c33158a' },
    { num: 17, text: 'Cresemba (isavuconazonium sulfate) capsules and for injection. Astellas. Prescribing information, DailyMed set id 8f7f73b8-586a-4df0-935f-fecd4696c16c, published 5 May 2025. https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=8f7f73b8-586a-4df0-935f-fecd4696c16c' },
    { num: 18, text: 'Noxafil (posaconazole) injection, delayed-release tablets, oral suspension. Merck Sharp and Dohme. Prescribing information, DailyMed set id b073b082-7b57-4423-8c06-4fd4263d6f84, published 6 March 2026; no mucormycosis indication. https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=b073b082-7b57-4423-8c06-4fd4263d6f84' },
    { num: 19, text: 'Amphotericin B for injection USP (deoxycholate). X-Gen Pharmaceuticals. Prescribing information with boxed warning, DailyMed set id a0a54943-9ce4-4f3e-b681-a1a9144c16ce. https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=a0a54943-9ce4-4f3e-b681-a1a9144c16ce' },
    { num: 20, text: 'Tashiro M, Namie H, Ito Y, et al. Prognostic association of liposomal amphotericin B doses above 5 mg/kg/d in mucormycosis: a nationwide epidemiologic and treatment analysis in Japan. Open Forum Infect Dis. 2023;10(10):ofad480. doi:10.1093/ofid/ofad480. PMID 37808895. Abstract read; mostly pulmonary disease.' },
    { num: 21, text: 'Joshi S, Telang R, Tambe M, et al. Outbreak of mucormycosis in coronavirus disease patients, Pune, India. Emerg Infect Dis. 2022;28(1). doi:10.3201/eid2801.211636. PMID 34586055. Abstract and table excerpt; 178 cases.' },
    { num: 22, text: 'Balai E, Mummadi S, Jolly K, et al. Rhinocerebral mucormycosis: a ten-year single centre case series. Cureus. 2020;12:e11776. doi:10.7759/cureus.11776. PMID 33409023. Nine late-presenting patients.' },
    { num: 23, text: 'Sigera LSM, Denning DW. A systematic review of the therapeutic outcome of mucormycosis. Open Forum Infect Dis. 2024;11(1):ofad704. doi:10.1093/ofid/ofad704. PMID 38288347. Abstract read; 10,335 patients, 2.1% with no underlying disease.' },
    { num: 24, text: 'Alqarihi A, Kontoyiannis DP, Ibrahim AS. Mucormycosis in 2023: an update on pathogenesis and management. Front Cell Infect Microbiol. 2023;13:1254919. doi:10.3389/fcimb.2023.1254919. PMID 37808914. Review, abstract read: reversal of immunosuppression and rapid DKA correction are crucial.' },
    { num: 25, text: 'Xiao X, Liou C-W, Huang M, et al. Rapidly progressive rhino-orbital-cerebral mucormycosis associated with diabetic ketoacidosis: a case report. Cureus. 2026. doi:10.7759/cureus.120440. Single case, abstract read.' },
    { num: 26, text: 'Segers H, Deville JG, Muller WJ, et al. Safety, outcomes, and pharmacokinetics of isavuconazole as a treatment for invasive fungal diseases in pediatric patients: a non-comparative phase 2 trial. Antimicrob Agents Chemother. 2024. doi:10.1128/aac.00484-24. PMID 39540734. Abstract read; 31 patients.' },
    { num: 27, text: 'Pourghasem M, Tabatabaii SA, Modarresi SZ, et al. Fungal infections in pediatric patients with hematologic malignancies and stem cell transplantation. Can J Infect Dis Med Microbiol. 2026. doi:10.1155/cjid/8766717. PMID 42004896. Secondary review: source for echinocandin resistance.' },
    { num: 28, text: 'Sipsas NV, Gamaletsou MN, Anastasopoulou A, Kontoyiannis DP. Therapy of mucormycosis. J Fungi. 2018;4(3):90. doi:10.3390/jof4030090. PMID 30065232. Secondary review: names deferoxamine as a risk setting; its figures quote other papers.' },
    { num: 29, text: 'Dong N, Jordan AE, Shen X, et al. Rhino-orbital cerebral mucormycosis in a patient with diabetic ketoacidosis: a case report and literature review. Front Neurol. 2022;13:815902. doi:10.3389/fneur.2022.815902. PMID 35599740. Case report, abstract read.' },
    { num: 30, text: 'Jeong W, Keighley C, Wolfe R, et al. The epidemiology and clinical manifestations of mucormycosis: a systematic review and meta-analysis of case reports. Clin Microbiol Infect. 2019;25(1):26-34. doi:10.1016/j.cmi.2018.07.011. PMID 30036666. Abstract read; 851 patients.' },
];
