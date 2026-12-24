// myMedKitt: Food Protein-Induced Enterocolitis Syndrome (FPIES, Pediatrics). First look -> Treat -> Confirm -> Disposition
// Evidence is limited to the sources in FPIES_CITATIONS; abstract-only and extract-only sources are labeled.
// Sources disagree on the bolus (10, 10 to 20, 20 mL/kg), the ondansetron maximum (8 or 16 mg), severity cut points and
// observation time; each is shown with its source.
// A possibly septic infant is never routed away from sepsis care: bilious vomiting, fever or doubt leave this pathway first.
export const FPIES_CRITICAL_ACTIONS = [
    { text: 'Bilious (green) vomiting is malrotation with volvulus until proven otherwise: call pediatric surgery', nodeId: 'fpies-bilious' },
    { text: 'Poor perfusion or marked lethargy: isotonic fluid bolus now, repeated to effect, plus ondansetron from 6 months of age', nodeId: 'fpies-severe' },
    { text: 'Point-of-care glucose right away in any lethargic or pale infant', nodeId: 'fpies-start' },
    { text: 'If sepsis is possible, give cultures and antibiotics. An FPIES history never delays sepsis care', nodeId: 'fpies-sepsis-check' },
    { text: 'Hives, angioedema, wheeze or stridor means treat as anaphylaxis with IM epinephrine', nodeId: 'fpies-anaphylaxis' },
    { text: 'Never retry the trigger food at home: avoid it and refer to an allergist', nodeId: 'fpies-discharge' },
];
export const FPIES_NODES = [
    // ------------------------------------------------------------------ Module 1: First look
    {
        id: 'fpies-start',
        type: 'question',
        module: 1,
        title: 'Food Protein-Induced Enterocolitis (FPIES)',
        body: `[FPIES Steps Summary](#/info/fpies-steps)

**Think of it:** repeated forceful vomiting 1 to 4 hours after a food (often milk, soy, rice or oat), with pallor, limpness or lethargy, and **no hives or wheeze** [2][3].

**Sick** means poor perfusion, hypotension, marked lethargy, hypotonia, ashen or cyanotic color, or hypothermia [2][3].

**Check a point-of-care glucose right away in every lethargic or pale infant.**

**Also searched as:** food protein induced enterocolitis, vomiting after oat cereal or rice cereal, pale limp infant vomiting.`,
        summary: 'Rule out green vomit and sepsis, then judge perfusion.',
        options: [
            { label: 'Bilious (green) vomiting', description: 'Surgical emergency first', next: 'fpies-bilious', urgency: 'critical' },
            { label: 'Fever, or sepsis cannot be excluded', description: 'Start sepsis care', next: 'fpies-sepsis', urgency: 'critical' },
            { label: 'Hives, swelling, wheeze or stridor', description: 'Think anaphylaxis', next: 'fpies-anaphylaxis', urgency: 'critical' },
            { label: 'Sick: poor perfusion, lethargy or hypothermia', description: 'Resuscitate now', next: 'fpies-severe', urgency: 'critical' },
            { label: 'Well looking: alert and well perfused', description: 'Treat by grade', next: 'fpies-well' },
            { label: 'Weeks of vomiting or diarrhea on a daily food', description: 'Chronic FPIES, often formula', next: 'fpies-chronic' },
        ],
        citation: [2, 3],
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'fpies-doses', label: 'Bolus and ondansetron doses' }],
    },
    {
        id: 'fpies-bilious',
        type: 'result',
        module: 1,
        title: 'Bilious Vomiting: Surgical Emergency',
        body: `Green vomit in an infant is **malrotation with midgut volvulus** until proven otherwise. A food history does not clear it [11].

- Nothing by mouth, IV access, resuscitate
- Call pediatric surgery now
- Ultrasound or upper GI contrast study, whichever your center does fastest and well [11]

Also consider late [Intussusception](#/tree/intussusception): bile-stained vomit is a late sign [8].`,
        recommendation: 'Call pediatric surgery now and image for malrotation with volvulus. Do not treat this as FPIES.',
        confidence: 'recommended',
        safetyLevel: 'critical',
        summary: 'Surgery and imaging now.',
        citation: [8, 11],
    },
    {
        id: 'fpies-anaphylaxis',
        type: 'result',
        module: 1,
        title: 'Skin or Airway Signs: Anaphylaxis',
        body: `FPIES has **no** hives, angioedema, wheeze or stridor. Anaphylaxis usually starts within minutes to 2 hours of the food [2].

Some children with FPIES are also IgE-sensitized to the food. Skin or airway signs are treated as anaphylaxis regardless [2][4].

Open [Anaphylaxis](#/tree/anaphylaxis).`,
        recommendation: 'Give IM epinephrine now and follow the anaphylaxis consult.',
        confidence: 'recommended',
        safetyLevel: 'critical',
        summary: 'IM epinephrine now.',
        citation: [2, 4],
    },
    // ------------------------------------------------------------------ Module 2: Treat
    {
        id: 'fpies-severe',
        type: 'result',
        module: 2,
        title: 'Acute FPIES Reaction, Sick Infant: First-Line Treatment',
        body: `**First-line treatment of an acute FPIES reaction:** isotonic fluid bolus and ondansetron, not IM epinephrine [2][3].

**Fluid** (normal saline or balanced crystalloid). Reassess after every bolus [4][7].

| Source | Bolus |
|---|---|
| 2017 consensus | 20 mL/kg rapidly, repeat as needed [2] |
| Canadian Paediatric Society | 10 to 20 mL/kg [3] |
| French group 2026 | 10 mL/kg over 5 to 20 min, up to 40 to 60 mL/kg in hour one [4] |

**[Ondansetron](#/drug/ondansetron/fpies) 0.15 mg per kg IV or IM, one dose, from 6 months of age.** Maximum 8 mg [3][4]; the 2017 consensus allows 16 mg [2]. Avoid in long QT syndrome; caution with heart disease [2]. [Dose by weight, with the maximum](#/calculator/fpies-doses).

**No IV:** give ondansetron IM [2]. In decompensated shock, place an intraosseous line if a vein is not obtained quickly [9].

**Also**
- Point-of-care glucose, electrolytes, blood gas; correct what is abnormal [2]
- Cyanotic or ashen: check methemoglobin [2]
- Warm a hypothermic infant
- Shock despite 40 to 60 mL/kg: epinephrine or norepinephrine infusion and pediatric ICU [2][4][7]
- Methylprednisolone 1 mg per kg IV (maximum 60 mg [4]; 60 to 80 mg [2][3]) may be considered in a severe reaction. No study shows it works

**Not first-line:** epinephrine and antihistamines do not treat FPIES [2][4].

**Next:** [Could this be sepsis?](#/node/fpies-sepsis-check)`,
        recommendation: 'Isotonic bolus 10 to 20 mL/kg now, repeat to restore perfusion, and give ondansetron if 6 months or older. IM epinephrine does not stop FPIES vomiting; give it for hives, swelling, wheeze or stridor. Shock that does not respond to fluid: epinephrine or norepinephrine infusion as for septic shock [7].',
        treatment: {
            firstLine: {
                drug: 'Isotonic crystalloid and ondansetron',
                dose: 'Crystalloid 10 to 20 mL/kg | Ondansetron 0.15 mg per kg, max 8 mg',
                route: 'IV or IO; ondansetron IM if no IV',
                frequency: 'Repeat bolus to effect; ondansetron once',
                duration: 'Until perfused',
                notes: 'Ondansetron from 6 months of age; the 2017 consensus allows up to 16 mg. Reassess after each bolus.',
            },
            monitoring: 'Perfusion, blood pressure, mental status, temperature, glucose and urine output.',
        },
        confidence: 'recommended',
        safetyLevel: 'critical',
        summary: 'Bolus and ondansetron now.',
        citation: [2, 3, 4, 7, 9],
        next: 'fpies-sepsis-check',
        calculatorLinks: [{ id: 'fpies-doses', label: 'Bolus and ondansetron doses' }],
    },
    {
        id: 'fpies-sepsis-check',
        type: 'question',
        module: 2,
        title: 'Could This Be Sepsis?',
        body: `FPIES and sepsis look alike: pale, lethargic, poorly perfused, with a raised white count and acidosis [2][3].

**Treat as sepsis too if any:**
- Fever, or hypothermia without a clear food reaction
- No food 1 to 4 hours before, or a history you do not trust
- Not clearly better after fluid. In sepsis, fluid alone is often not enough [2]
- Very young infant, immune compromise, petechiae, a focus of infection. With fever under 6 months: [Fever Under 6 Months](#/tree/peds-fever)
- You are not sure`,
        summary: 'If in doubt, culture and give antibiotics. Do not wait to prove FPIES.',
        options: [
            { label: 'Yes, or not sure', description: 'Start sepsis care as well', next: 'fpies-sepsis', urgency: 'critical' },
            { label: 'No: typical food history and clearly improving', description: 'Confirm the history', next: 'fpies-history' },
        ],
        citation: [2, 3, 7],
        safetyLevel: 'critical',
    },
    {
        id: 'fpies-sepsis',
        type: 'result',
        module: 2,
        title: 'Treat as Possible Sepsis',
        body: `- Blood cultures first if this does not delay antibiotics [7]
- Broad-spectrum antibiotics as soon as possible, within 1 hour if septic shock is suspected [7]
- Boluses of 10 to 20 mL/kg, up to 40 to 60 mL/kg in the first hour with intensive care available; reassess after each [7]
- Lactate, glucose, urine, and lumbar puncture when safe
- Under 6 months with fever: [Fever Under 6 Months](#/tree/peds-fever). Sick neonate: [Neonatal emergencies](#/tree/misfits-peds)

If the food history also fits, give ondansetron (6 months and older) and record the food. Sepsis care continues until sepsis is excluded.

**Next, once sepsis care is running:** [Confirm the history](#/node/fpies-history)`,
        recommendation: 'Cultures, antibiotics and reassessed fluid boluses. Admit. Do not stop sepsis care because FPIES seems likely.',
        confidence: 'recommended',
        safetyLevel: 'critical',
        summary: 'Sepsis care now; admit.',
        citation: [7],
    },
    {
        id: 'fpies-well',
        type: 'result',
        module: 2,
        title: 'Alert and Well Perfused: Treat by Grade',
        body: `| | Mild | Moderate |
|---|---|---|
| Picture | 1 to 2 vomits, no lethargy | More than 3 vomits, mild lethargy (French group: 3 or more, moderate) |
| Fluids | Breast milk or clear fluids, small and often | Consider IV normal saline 20 mL/kg, repeat as needed |
| Ondansetron, from 6 months | Consider one dose | Give one dose |

**[Ondansetron](#/drug/ondansetron/fpies) 0.15 mg per kg IM**, maximum 8 mg [3][4]; the 2017 consensus allows 16 mg [2]. The French group also uses oral or sublingual: 8 to 15 kg 2 mg, 15 to 30 kg 4 mg, over 30 kg 8 mg [4].

- Watch 4 to 6 hours from the start of the reaction [2]
- Regrade often. **Severe** (severe lethargy, hypotonia, ashen or cyanotic, hypotension): [resuscitate](#/node/fpies-severe) [2]
- Fever or a history that does not fit: [treat as sepsis](#/node/fpies-sepsis)

**Next:** [Confirm the history](#/node/fpies-history)`,
        recommendation: 'Oral fluids if mild; ondansetron and a low threshold for IV fluid if moderate. Observe and regrade.',
        confidence: 'recommended',
        safetyLevel: 'warning',
        summary: 'Treat by vomit count and lethargy; regrade often.',
        citation: [2, 3, 4],
        next: 'fpies-history',
        calculatorLinks: [{ id: 'fpies-doses', label: 'Bolus and ondansetron doses' }],
    },
    // ------------------------------------------------------------------ Module 3: Confirm
    {
        id: 'fpies-history',
        type: 'info',
        module: 3,
        title: 'Confirm the History',
        body: `**Ask**
- Which food, and how many hours before the vomiting?
- New food, or tolerated a few times first? A reaction can follow earlier tolerance [3]
- Any earlier episode after the same food? The first is usually called a viral illness or sepsis [6]
- Diarrhea 5 to 10 hours later [3]

**Usual age:** 2 to 7 months, with formula or first solids; older children and adults can have it [3].

**Common triggers:** cow's milk, soy, rice, oat, egg; also wheat, fish, chicken, vegetables and fruit [3].

**Criteria (acute FPIES):** vomiting 1 to 4 hours after the food without skin or airway signs, **plus 3 or more** supporting features [2]. Use the [criteria checklist](#/calculator/fpies-criteria). One episode only: the allergist may need a supervised food challenge [2].`,
        summary: 'Name the food, the delay, and any earlier episode after it.',
        citation: [2, 3, 6],
        next: 'fpies-tests',
        calculatorLinks: [{ id: 'fpies-criteria', label: 'FPIES criteria checklist' }],
    },
    {
        id: 'fpies-tests',
        type: 'info',
        module: 3,
        title: 'Tests and Traps',
        body: `No blood test confirms FPIES. These can all occur and none is specific [2][3]:

| Finding | What to remember |
|---|---|
| High white count, neutrophilia | Peaks about 6 hours after the food [2]. Does not prove infection or exclude it |
| High platelets | Over 500,000 in 63% of counted episodes [6] |
| Metabolic acidosis | Severe reactions [2]. Recheck after fluid |
| Methemoglobinemia | Severe reactions. Check if cyanotic or ashen [2] |
| Temperature below 36 C | 24% of episodes [6]. Still consider sepsis |

- Allergy skin tests and IgE are not needed to treat today [2]
- Stool tests, endoscopy and X-rays do not diagnose FPIES [3]. Image to exclude a look-alike
- [Look-alikes table](#/info/fpies-lookalikes)`,
        summary: 'High white count and acidosis fit FPIES, but never rule out sepsis.',
        citation: [2, 3, 6],
        next: 'fpies-observe',
    },
    {
        id: 'fpies-chronic',
        type: 'result',
        module: 3,
        title: 'Chronic FPIES',
        body: `**Picture:** usually an infant under 4 months on cow's milk or soy formula. Intermittent but worsening vomiting, watery diarrhea (sometimes bloody), poor weight gain; can reach dehydration, acidosis and shock [2].

- Stop the suspected formula. Symptoms settle within days [2]
- Breastfeed, or use an extensively hydrolyzed formula; some need amino acid formula [2][3]
- Look for other causes: infection, obstruction, metabolic disease, especially with failure to thrive [2]
- The diagnosis stays presumptive until symptoms return on a supervised challenge [2]
- Giving the food again after a break can cause a severe acute reaction [2]`,
        recommendation: 'Remove the suspected formula, rehydrate, and admit a dehydrated or poorly growing infant with gastroenterology or allergy input.',
        confidence: 'recommended',
        safetyLevel: 'warning',
        summary: 'Change the formula; admit if dry or not growing.',
        citation: [2, 3],
    },
    // ------------------------------------------------------------------ Module 4: Disposition
    {
        id: 'fpies-observe',
        type: 'question',
        module: 4,
        title: 'After Observation',
        body: `**How long**
- 2017 consensus: 4 to 6 hours from the start of the reaction [2]
- French group 2026, after symptoms stop: at least 2 hours (mild), 4 hours (moderate), 4 to 6 hours (severe) [4]

**Home needs all:** back to baseline, normal vital signs, drinking, sepsis and surgical causes not in question, family has a plan.`,
        summary: 'Home only if back to baseline, drinking, and the diagnosis is secure.',
        options: [
            { label: 'Back to baseline and drinking', description: 'Discharge checklist', next: 'fpies-discharge' },
            { label: 'Still lethargic, hypotensive, vomiting, or unsure', description: 'Admit', next: 'fpies-admit', urgency: 'critical' },
        ],
        citation: [2, 4],
    },
    {
        id: 'fpies-discharge',
        type: 'result',
        module: 4,
        title: 'Discharge',
        body: `- **Avoid the food.** Rice or oat reaction: avoid both [3]. Cow's milk: avoid goat and sheep milk too [2]
- **Never retry it at home.** Only an allergist decides when and how, usually 12 to 18 months after the last reaction [1][3]
- **Refer to an allergist**, and a dietitian if several foods are out [2][3]
- **Written emergency plan:** food, this reaction, and fluids plus ondansetron rather than epinephrine
- 1 to 2 vomits, little or no lethargy: oral fluids and call [2]
- Repeated vomiting with lethargy, or a past severe reaction and the food was eaten: call 911 [2]
- No epinephrine autoinjector unless there is also IgE allergy [2][3]

[Trigger foods and going home](#/info/fpies-home)`,
        recommendation: 'Discharge with the food stopped, a written emergency plan, return precautions and allergist referral. No food trial at home.',
        confidence: 'recommended',
        safetyLevel: 'warning',
        summary: 'Stop the food, written plan, allergist.',
        citation: [1, 2, 3],
    },
    {
        id: 'fpies-admit',
        type: 'result',
        module: 4,
        title: 'Admit',
        body: `**ICU** for persistent or severe hypotension, shock, extreme lethargy or breathing trouble [2].

**Ward** for ongoing vomiting or poor intake, an abnormal gas or electrolytes not yet corrected, or an uncertain diagnosis (local practice).

Keep looking: [Look-alikes table](#/info/fpies-lookalikes). Not better with fluid: [treat as sepsis](#/node/fpies-sepsis).`,
        recommendation: 'Admit; ICU if hypotension, shock or marked lethargy persists. Reopen the differential.',
        confidence: 'recommended',
        safetyLevel: 'critical',
        summary: 'Admit and keep looking.',
        citation: [2],
    },
];
export const FPIES_NODE_COUNT = FPIES_NODES.length;
export const FPIES_MODULE_LABELS = ['First Look', 'Treat', 'Confirm', 'Disposition'];
export const FPIES_CITATIONS = [
    { num: 1, text: 'Nowak-Węgrzyn A, Chehade M, Groetch ME, et al. International consensus guidelines for the diagnosis and management of food protein-induced enterocolitis syndrome. J Allergy Clin Immunol. 2017;139(4):1111-1126. PMID 28167094. Abstract read; its tables are taken from reference 2.' },
    { num: 2, text: 'Leonard SA, Pecora V, Fiocchi A, Nowak-Węgrzyn A. Food protein-induced enterocolitis syndrome: a review of the new guidelines. World Allergy Organ J. 2018;11:4. PMID 29441147. PMC5804009.' },
    { num: 3, text: 'Canadian Paediatric Society. Non-IgE-mediated food allergy: evaluation and management. Practice point. https://cps.ca/en/documents/position/non-ige-mediated-food-allergy-evaluation-and-management' },
    { num: 4, text: 'Jubin V, Dumond P, Benoist G, et al. Oral food challenges in FPIES: a narrative review and proposals for emergency and home-based management of acute FPIES reaction. Pediatr Allergy Immunol. 2026;37:e70402. PMID 42473072. PMC13381817.' },
    { num: 5, text: 'Anvari S, Davis CM. Food protein-induced enterocolitis syndrome. J Food Allergy. 2020;2. PMID 39022142. PMC11250547.' },
    { num: 6, text: 'Mehr S, Kakakios A, Frith K, Kemp AS. Food protein-induced enterocolitis syndrome: 16-year experience. Pediatrics. 2009;123(3):e459-e464. PMID 19188266. Abstract.' },
    { num: 7, text: 'Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. PMID 41869844. Executive summary.' },
    { num: 8, text: 'Royal Children\'s Hospital Melbourne. Clinical Practice Guideline: Intussusception. https://www.rch.org.au/clinicalguide/guideline_index/Intussusception/' },
    { num: 9, text: 'Royal Children\'s Hospital Melbourne. Clinical Practice Guideline: Intraosseous access. https://www.rch.org.au/clinicalguide/guideline_index/Intraosseous_access/' },
    { num: 10, text: 'Royal Children\'s Hospital Melbourne. Clinical Practice Guideline: Pyloric stenosis. https://www.rch.org.au/clinicalguide/guideline_index/Pyloric_Stenosis/' },
    { num: 11, text: 'Midgut malrotation with volvulus: an ultrasound-first imaging pathway (pictorial essay). Pediatr Radiol. 2024;54:2099-2111. PMID 39404889. Abstract.' },
    { num: 12, text: 'Jenny C, Hymel KP, Ritzen A, Reinert SE, Hay TC. Analysis of missed cases of abusive head trauma. JAMA. 1999;281(7):621-626. PMID 10029123. Abstract.' },
    { num: 13, text: 'Freedman SB, Haladyn JK, Floh A, Kirsh JA, Taylor G, Thull-Freedman J. Pediatric myocarditis: emergency department clinical findings and diagnostic evaluation. Pediatrics. 2007;120(6):1278-1285. PMID 18055677. Abstract.' },
];
