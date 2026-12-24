// myMedKitt: Pyloric Stenosis (IHPS, Pediatrics). First look -> Presentation -> Workup -> ED management -> Pre-op readiness -> Definitive care and disposition
// Evidence is limited to the sources in PYLORIC_STENOSIS_CITATIONS. Abstract-only, institutional and teaching-page sources are labeled in their citation text.
// Sources disagree on the fluid bolus (10 vs 20 mL/kg) and on the bicarbonate cut-off (under 26, under 28, 30 or less); both are shown with their sources and neither is picked.
// Left out for lack of a verified source: paradoxical aciduria as a mechanism, pylorospasm, an FDA or AAP macrolide statement, an APSA guideline,
// the CHOC bolus-count flowsheet mapping, UGI signs (string sign), Ludvigsson 2016 (content not read), Elveos 2025 (content not read), a numeric family-history risk beyond Krogh 2010.
// Bilious vomiting is routed out to a surgical emergency (malrotation with volvulus) and never down the pyloric stenosis path.
export const PYLORIC_STENOSIS_CRITICAL_ACTIONS = [
    { text: 'Bilious vomiting is malrotation with volvulus until proven otherwise: a surgical emergency, not pyloric stenosis', nodeId: 'ps-bilious' },
    { text: 'Hyponatremia, hyperkalemia and hypoglycemia in a young infant is congenital adrenal hyperplasia until proven otherwise', nodeId: 'ps-cah' },
    { text: 'Pyloric stenosis is a medical emergency first and a surgical one second: correct dehydration and alkalosis before pyloromyotomy', nodeId: 'ps-manage' },
    { text: 'Ultrasound is the diagnostic test; a palpable olive is now found in under half of infants', nodeId: 'ps-us-q' },
    { text: 'Normal electrolytes do not exclude pyloric stenosis: most infants now present with normal labs', nodeId: 'ps-labs' },
    { text: 'The fluid bolus differs by source (10 mL/kg Glasgow; 20 mL/kg CHOC, Dalton): both are shown', nodeId: 'ps-bolus' },
    { text: 'Pre-operative laboratory targets differ by source (bicarbonate under 26, under 28, 30 or less): the surgeon and anesthesiologist decide', nodeId: 'ps-preop' },
];
export const PYLORIC_STENOSIS_NODES = [
    // ------------------------------------------------------------------ Module 1: First look
    {
        id: 'ps-start',
        type: 'question',
        module: 1,
        title: 'Pyloric Stenosis (IHPS)',
        body: `[Pyloric Stenosis Steps Summary](#/info/ps-summary)

**ALSO SEARCHED AS:** IHPS, HPS, infantile hypertrophic pyloric stenosis, projectile vomiting in an infant, olive, hypochloremic alkalosis in an infant, pyloromyotomy.

**FIRST QUESTION:** is the vomit green? Pyloric stenosis vomit is non-bilious. Bilious vomiting in a young infant is a surgical emergency until malrotation with volvulus is excluded [5][18].

**AGE:** usually 2 to 12 weeks [3]. CHOC: most common at 3 to 6 weeks, as early as 2 weeks and up to 12 [1]. Royal Children's Hospital Melbourne: usually 2 to 6 weeks and unlikely after 12 weeks [2].

**SECOND QUESTION:** is the infant sick? Pyloric stenosis typically comes without hypotension or lethargy [6]. A shocked or lethargic infant needs resuscitation and another diagnosis in mind.

**TOOLS:** [Fluid volumes](#/calculator/ps-fluids), [Pre-op readiness](#/calculator/ps-preop-ready), [Ultrasound criteria](#/info/ps-us-criteria), [Red flags and differential](#/info/ps-red-flags), [Risk factors](#/info/ps-risk-factors).`,
        options: [
            { label: 'Bilious (green) vomiting', description: 'Malrotation with volvulus until proven otherwise', next: 'ps-bilious', urgency: 'critical' },
            { label: 'Shock, lethargy or severe dehydration', description: 'Resuscitate first, widen the differential', next: 'ps-resus', urgency: 'critical' },
            { label: 'Non-bilious, projectile, hungry after vomiting, infant stable', description: 'Typical picture, 2 to 12 weeks old', next: 'ps-presentation' },
        ],
        citation: [1, 2, 3, 5, 6, 18],
        summary: 'Bilious vomiting is a surgical emergency; a sick infant is resuscitated first; otherwise take the pyloric stenosis path.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'ps-fluids', label: 'Fluid volumes' }, { id: 'ps-preop-ready', label: 'Pre-op readiness' }],
    },
    {
        id: 'ps-bilious',
        type: 'result',
        module: 1,
        title: 'Bilious Vomiting: Surgical Emergency',
        body: `**TREAT AS MALROTATION WITH VOLVULUS UNTIL PROVEN OTHERWISE.** Penn Peds in Practice lists bilious emesis in an infant under 1 month old who is ill appearing as a surgical emergency and states that obstructions are surgical emergencies [5]. When a neonate develops bilious vomiting, suspect a surgical condition. Midgut volvulus carries a mortality of 28% [18].

**DO NOT USE THE PYLORIC STENOSIS PATH TO CLEAR IT.** Bilious vomiting is uncommon in pyloric stenosis (1.4%, 5 of 354 infants) but does not rule it out [17]. Malrotation with volvulus must be excluded first. The CHOC pyloric stenosis guideline excludes infants with bilious vomiting suggesting intestinal obstruction [1].

**IMAGING:** an upper GI contrast study may show an obstruction at the second portion of the duodenum, and a malposition of the superior mesenteric vessels on ultrasound is diagnostic [18].

**ACTIONS FROM THE APP'S GI EMERGENCY PAGE:** NPO for concerning obstruction, IV access if ill or dehydrated, glucose if lethargic, abdominal imaging and surgical consultation for bilious emesis [30]. See [Crying Infant Hub: GI emergency](#/tree/crying-infant-hub) and [Intussusception](#/tree/intussusception).`,
        recommendation: 'Bilious vomiting in an infant: obtain urgent surgical consultation and imaging for malrotation with volvulus. Do not continue down the pyloric stenosis path.',
        confidence: 'definitive',
        citation: [1, 5, 17, 18, 30],
        summary: 'Bilious vomiting is malrotation with volvulus until proven otherwise; urgent surgery and imaging.',
        safetyLevel: 'critical',
    },
    {
        id: 'ps-resus',
        type: 'result',
        module: 1,
        title: 'Shock, Lethargy or Severe Dehydration',
        body: `**RESUSCITATE FIRST.** Resuscitate with 0.9% sodium chloride as required [2]. **IN SHOCK:** give 10 to 20 mL/kg boluses and reassess after each one. Repeat as needed, up to 40 to 60 mL/kg in the first hour where intensive care is available. Stop if shock resolves or signs of fluid overload develop (Surviving Sepsis Campaign Children 2026; Resuscitation Council UK 2025). **DEHYDRATED WITHOUT SHOCK:** the bolus differs by source: 10 mL/kg if clinically dehydrated (NHS Greater Glasgow and Clyde) [3]; 20 mL/kg (CHOC, Dalton 2016) [1][8]. Use the [fluid tool](#/calculator/ps-fluids) to see both volumes for the weight. CHOC advises considering PICU transfer for severe derangement (chloride under 85 and/or bicarbonate over 40) [1].

**THEN ASK WHY.** Pyloric stenosis typically presents without hypotension or lethargy [6]. A shocked or lethargic infant needs another cause considered: sepsis (the CHOC guideline excludes suspected sepsis) [1], malrotation with volvulus [5], and congenital adrenal hyperplasia, where hyponatremia, hyperkalemia and hypoglycemia is the pattern [6]. Check a glucose and electrolytes now.

**NEXT:** labs and imaging.`,
        recommendation: 'Resuscitate with 0.9% sodium chloride as needed, check glucose and electrolytes, and look for another cause when the infant is shocked or lethargic.',
        confidence: 'recommended',
        citation: [1, 2, 3, 5, 6, 8],
        next: 'ps-labs',
        summary: 'Resuscitate, check glucose and electrolytes, and widen the differential: shock is not typical of pyloric stenosis.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'ps-fluids', label: 'Fluid volumes' }],
    },
    // ------------------------------------------------------------------ Module 2: Presentation
    {
        id: 'ps-presentation',
        type: 'info',
        module: 2,
        title: 'Presentation and Exam',
        body: `**HISTORY:** progressive non-bilious vomiting [2]. The vomiting is forceful, often described as projectile, with weight loss [27]. The infant is typically hungry after vomiting [5]. Blood in the vomit: 16% had haematemesis in a 7-year series [12]; the Royal Children's Hospital guideline says blood-stained vomit occurs in under 10% [2]. The two sources differ.

**EXAM:** an olive-shaped mass in the upper abdomen is a classic finding [5]. In a contemporary series an olive was palpated in 48% and visible peristalsis seen in 25% [12]. In a meta-analysis the sensitivity of palpation ranged from 10.0% to 93.4% and decreased over time [13]. In a meta-analysis of point-of-care ultrasound studies, palpation had sensitivity 73.5% (95% CI 62.6 to 82.1) and specificity 97.5% (95% CI 93.8 to 99.0) [15]. A diagnosis made on exam alone fell from 74% to 9% as ultrasound use rose from 16% to 91% [12].

**CONTEMPORARY PATIENTS:** 362 infants over 7 years: 84.8% male, mean age at admission 5.4 weeks, down from 5.9 weeks [12]. They present earlier with less metabolic derangement [12].

**NOT TYPICAL:** hypotension or lethargy [6]. If either is present, see [red flags](#/info/ps-red-flags).

**WHY NOT WAIT FOR AN OLIVE:** when a thickened muscle is not palpable the clinical diagnosis can be delayed, leading to emaciation and electrolyte imbalance and a suboptimal surgical candidate [26].

Related: [Vomiting after a new food: FPIES](#/tree/fpies)`,
        images: [
            {
                src: 'images/pyloric-stenosis/pyloric-anatomy.png',
                alt: 'Illustration of the stomach and duodenum in cross-section. Left: a thickened pyloric muscle narrows the outlet, labeled before surgery. Right: the pyloric muscle after surgery',
                caption: 'Thick pyloric muscle before surgery (left) and after (right). "Pyloric Stenosis.png" by BruceBlaus, via Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Pyloric_Stenosis.png), CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/).',
            },
        ],
        citation: [2, 5, 6, 12, 13, 15, 26, 27],
        next: 'ps-risk',
        summary: 'Non-bilious projectile vomiting, hungry after; an olive is felt in under half; do not wait for it.',
    },
    {
        id: 'ps-risk',
        type: 'info',
        module: 2,
        title: 'Risk Factors',
        body: `**SEX:** male sex, relative risk 2.71 (95% CI 1.93 to 3.78) in a meta-analysis of 21 studies [20].

**FIRST-BORN:** RR 1.23 (95% CI 1.07 to 1.40) [20].

**FAMILY HISTORY:** in a Danish cohort of 1,999,738 children the rate ratio for pyloric stenosis was 18.5 (95% CI 13.7 to 25.1) for siblings, 29.4 for dizygotic twins and 182 for monozygotic twins. Heritability was 87% [19].

**OTHER ASSOCIATIONS [20]:**
- Maternal smoking: RR 1.75 (1.54 to 2.00)
- Bottle-feeding: RR 1.68 (1.42 to 1.98)
- Cesarean section: RR 1.57 (1.49 to 1.66)
- African ethnicity: RR 0.51 (0.35 to 0.75)
- No significant association: multiple gestation, preterm labour, summer birth, small for gestational age

**MACROLIDES IN EARLY INFANCY. ASK ABOUT IT.**
- Azithromycin in the first 14 days of life: adjusted OR 8.26 (2.62 to 26.0); at 15 to 42 days: 2.98 (1.24 to 7.20) [21]
- Erythromycin in the first 14 days: aOR 13.3 (6.80 to 25.9); at 15 to 42 days: 4.10 (1.69 to 9.91) [21]
- No association for either macrolide at 43 to 90 days [21]
- Systematic review of erythromycin: OR 2.45 (1.12 to 5.35), with marked heterogeneity (I2 = 84%) [22]
- Systematic review of postnatal macrolide exposure: RR 3.17 (2.38 to 4.23). Evidence on prenatal exposure or maternal exposure through breastfeeding was not conclusive [23]

These are associations from observational data. Risk factors raise suspicion; they do not diagnose.`,
        citation: [19, 20, 21, 22, 23],
        next: 'ps-labs',
        summary: 'Male, first-born, siblings with it, early-infancy macrolides: raise suspicion but do not diagnose.',
    },
    // ------------------------------------------------------------------ Module 3: Workup
    {
        id: 'ps-labs',
        type: 'info',
        module: 3,
        title: 'Labs: Electrolytes, Glucose and Gas',
        body: `**SEND:** electrolytes with chloride and bicarbonate, glucose, and a venous gas. The Delphi panel's pre-operative targets cover pH, base excess, bicarbonate, sodium, potassium, chloride and glucose [7]. Glasgow repeats gases at least every 12 hours [3].

**CLASSIC PATTERN:** hypochloremic, hypokalemic metabolic alkalosis [5][28].

**BUT NORMAL LABS ARE NOW MOST COMMON.** In 205 infants under 6 months [11]:
- Serum CO2: normal 62%, low 20%, high 18%
- Potassium: normal 57%, low 8%, high 35%
- Chloride: normal 69%, low 25%, high 6%
- Metabolic alkalosis was found more often in the later part of the decade and in older infants

In another series the frequency of chloride under 85 mmol/L declined from 26% to 9% [12]. In a small single-centre comparison the median bicarbonate was 25 mmol/L in infants with pyloric stenosis against 23 in controls [28]. Two case reports describe pyloric stenosis without alkalosis [27]. A normal chemistry does not exclude pyloric stenosis [11]. High potassium was found in 35% of that series [11].

**DALTON DEFINITION OF ABNORMAL:** chloride under 100, bicarbonate 30 or more, or potassium above 5.2 or below 3.1 mmol/L. Of 505 infants, 202 had abnormal electrolytes needing IV resuscitation above maintenance and 303 had normal electrolytes at diagnosis [8].

**GLUCOSE AND SODIUM:** low glucose with low sodium and high potassium is the congenital adrenal hyperplasia pattern: see [red flags](#/info/ps-red-flags) [6].

Use the [Pre-op readiness tool](#/calculator/ps-preop-ready) to compare results with the published targets.`,
        citation: [3, 5, 6, 7, 8, 11, 12, 27, 28],
        next: 'ps-us-q',
        summary: 'Electrolytes, glucose and gas; the classic alkalosis is now the exception, so normal labs do not exclude it.',
        calculatorLinks: [{ id: 'ps-preop-ready', label: 'Pre-op readiness' }],
    },
    {
        id: 'ps-us-q',
        type: 'question',
        module: 3,
        title: 'Imaging: Ultrasound First',
        body: `**ULTRASOUND IS THE DIAGNOSTIC TEST.** NHS Greater Glasgow and Clyde calls it the gold standard [3]. Sonography is noninvasive and accurate [26]; the Royal Children's Hospital guideline calls it 95% sensitive [2]. Point-of-care ultrasound: sensitivity 97.7% (95% CI 93.1 to 99.3), specificity 94.1% (88.7 to 97.1) in a meta-analysis [15].

**CRITERIA, AS PUBLISHED (the sources differ slightly, so both are shown):**
- Muscle thickness 3 mm or more: pooled sensitivity 97.6%, specificity 98.8% [13]
- Muscle thickness 4 mm or more: 94.0% and 98.0% [13]
- Thickness 4 mm or more and/or canal length 16 mm or more: 94.0% and 91.7% [13]
- NHS Greater Glasgow and Clyde: single-wall thickness above 3 mm, transverse diameter above 14 mm, length above 15 mm [3]

**HOW TO MEASURE:** muscle thickness is one muscle layer and excludes the mucosa and lumen. Canal length runs from the base of the duodenal cap to the gastric antrum [13].

**CAVEAT FOR EARLY OR BORDERLINE CASES:** a single-centre retrospective study of 607 infants found canal length the best discriminator, suggested 10 mm in place of 16 mm, found muscle as thin as 2.0 mm in some infants with pyloric stenosis, and found transverse diameter not useful [14]. It does not replace the cut-offs above.

Details: [Ultrasound criteria](#/info/ps-us-criteria).`,
        images: [
            {
                src: 'images/pyloric-stenosis/us-measurements.svg',
                alt: 'Schematic of a long-axis pyloric ultrasound showing a caliper across one thickened muscle wall and a caliper along the canal from gastric antrum to duodenal cap',
                caption: 'Where to measure. Muscle thickness is one wall, excluding mucosa and lumen; canal length runs from the base of the duodenal cap to the gastric antrum [13]. Original work, Kittech Six.',
            },
        ],
        options: [
            { label: 'Ultrasound meets criteria for pyloric stenosis', description: 'Go to ED management', next: 'ps-manage' },
            { label: 'Ultrasound normal or equivocal, or not available', description: 'Persistent vomiting, what next?', next: 'ps-equivocal' },
            { label: 'Ultrasound or labs suggest another diagnosis', description: 'Differential and red flags', next: 'ps-ddx', urgency: 'urgent' },
        ],
        citation: [2, 3, 13, 14, 15, 26],
        summary: 'Ultrasound first. Thickness 3 mm or more, canal length 15 to 16 mm or more; measure one wall and exclude mucosa.',
        safetyLevel: 'warning',
    },
    {
        id: 'ps-equivocal',
        type: 'question',
        module: 3,
        title: 'Ultrasound Normal, Equivocal or Unavailable',
        body: `**UPPER GI SERIES:** in a cost-effectiveness study of infants with non-bilious vomiting, an upper GI series was done when the ultrasound was negative. Only 6 of 89 infants (7%) needed both studies [16]. The study used an NG aspirate to triage and is not an ED standard [16]. Use it only for the sequence: ultrasound first, upper GI if the ultrasound is negative and the suspicion remains.

**IF ULTRASOUND IS NOT AVAILABLE:** the Royal Children's Hospital guideline says to transfer to a pediatric surgical centre early, once an initial management plan is in place [2].

**BORDERLINE MEASUREMENTS:** see the caveat on the previous page [14].

**WHEN THE ULTRASOUND IS NOT CONSISTENT WITH PYLORIC STENOSIS:** the Royal Children's Hospital guideline lists the infant as dischargeable when the ultrasound is not consistent, the infant is clinically well and tolerating feeds, and follow-up is arranged [2].`,
        options: [
            { label: 'Well, tolerating feeds, ultrasound not consistent', description: 'Discharge criteria', next: 'ps-dispo-neg' },
            { label: 'Still vomiting, or other diagnosis possible', description: 'Differential', next: 'ps-ddx', urgency: 'urgent' },
            { label: 'Ultrasound unavailable, pyloric stenosis likely', description: 'Start management and arrange transfer', next: 'ps-transfer' },
        ],
        citation: [2, 14, 16],
        summary: 'Upper GI if the ultrasound is negative and suspicion remains; transfer early if no ultrasound.',
        safetyLevel: 'warning',
    },
    {
        id: 'ps-ddx',
        type: 'question',
        module: 3,
        title: 'Differential and Red Flags',
        body: `**DO NOT MISS:**
- Bilious vomiting: malrotation with volvulus until proven otherwise [5][18]
- Congenital adrenal hyperplasia: hyponatremia, hyperkalemia and hypoglycemia in a neonate is CAH until proven otherwise [6]. The two can coexist and each may mask the other [29]
- Sepsis: excluded from the CHOC pyloric stenosis pathway [1]

**COMMON MIMICS (Penn Peds in Practice) [5]:**
- Gastroesophageal reflux: common in infants, due to low lower esophageal sphincter tone
- Overfeeding
- Gastroenteritis: fever, poor feeding and symptoms depending on the illness

Pyloric stenosis is typically without hypotension or lethargy [6]. Full list: [Red flags](#/info/ps-red-flags).`,
        options: [
            { label: 'Bilious vomiting or obstruction signs', description: 'Surgical emergency', next: 'ps-bilious', urgency: 'critical' },
            { label: 'Low sodium, high potassium, low glucose, ill infant', description: 'Adrenal crisis pattern', next: 'ps-cah', urgency: 'critical' },
            { label: 'Pyloric stenosis confirmed or still likely', description: 'ED management', next: 'ps-manage' },
        ],
        citation: [1, 5, 6, 18, 29],
        summary: 'Malrotation with volvulus, congenital adrenal hyperplasia and sepsis are the dangerous alternatives.',
        safetyLevel: 'critical',
    },
    {
        id: 'ps-cah',
        type: 'result',
        module: 3,
        title: 'Congenital Adrenal Hyperplasia Pattern',
        body: `Hyponatremia, hyperkalemia and hypoglycemia in a neonate is congenital adrenal hyperplasia until proven otherwise [6]. Adrenal crisis causes hyponatremia, hyperkalemia and hypovolemia [6]. Pyloric stenosis is typically without hypotension or lethargy [6].

**BOTH CAN COEXIST:** a report of two brothers with salt-wasting 21-hydroxylase deficiency and pyloric stenosis concluded that each diagnosis may mask the other and needs careful evaluation and follow-up [29].

**DO NOT** attribute this electrolyte pattern to pyloric stenosis. Open the [Adrenal Insufficiency consult](#/tree/adrenal-insufficiency) for the crisis pathway. This page gives no treatment for it.

Return to [ED management](#/node/ps-manage) only after the adrenal pathway is underway and pyloric stenosis is confirmed on ultrasound [29].`,
        recommendation: 'Evaluate for adrenal crisis when hyponatremia, hyperkalemia and hypoglycemia are present; do not attribute the pattern to pyloric stenosis.',
        confidence: 'recommended',
        citation: [6, 29],
        summary: 'Low sodium, high potassium and low glucose: adrenal crisis until proven otherwise; pyloric stenosis can coexist.',
        safetyLevel: 'critical',
    },
    // ------------------------------------------------------------------ Module 4: ED management
    {
        id: 'ps-manage',
        type: 'info',
        module: 4,
        title: 'ED Management: Medical First, Surgery Second',
        body: `**PYLORIC STENOSIS IS NOT A SURGICAL EMERGENCY.** Correction of dehydration and metabolic alkalosis is indicated before surgical repair [4].

**FIRST HOUR:**
- Peripheral IV access as soon as possible, and NPO [1]
- The Royal Children's Hospital guideline stops oral feeds initially [2]
- Check a glucose: the Delphi target is 4.0 mmol/L or more, about 72 mg/dL [7]
- Send electrolytes and a gas: [labs](#/node/ps-labs)
- Resuscitate if needed, then start deficit and maintenance fluids: next pages

**NASOGASTRIC TUBE: NOT ROUTINE.**
- Royal Children's Hospital: insert one if profuse vomiting continues despite stopping feeds [2]
- NHS Greater Glasgow and Clyde: on a spigot, aspirate only when required [3]
- Retrospective study of 106 infants (73% had an NG tube): the data suggest preoperative NG placement adversely affects postoperative vomiting and increases length of stay, and bicarbonate was higher with an NG tube. Some argue that draining the stomach may worsen the alkalosis. The authors call for a randomized trial [24]

**EARLY TRANSFER:** if there is no pediatric surgical service, transfer early once an initial plan is in place [2].

**ADMIT:** CHOC admits to pediatric surgery when the ultrasound is positive without fluid passing through the pylorus [1].`,
        citation: [1, 2, 3, 4, 7, 24],
        next: 'ps-fluids-q',
        summary: 'NPO, IV, glucose, labs, fluids; no routine NG tube; surgery waits for correction.',
        safetyLevel: 'warning',
    },
    {
        id: 'ps-fluids-q',
        type: 'question',
        module: 4,
        title: 'Does This Infant Need a Bolus?',
        body: `Not all infants need resuscitation boluses [2]. In a series of 505 infants, 202 had electrolyte abnormalities needing IV resuscitation above maintenance and 303 had normal electrolytes at diagnosis [8].

**CLINICALLY DEHYDRATED** (Glasgow wording) [3], or **ABNORMAL ELECTROLYTES** [8]: bolus.

**WELL HYDRATED WITH NORMAL ELECTROLYTES:** maintenance with dextrose-containing fluid.

Volumes for the weight: [Fluid tool](#/calculator/ps-fluids).`,
        options: [
            { label: 'Clinically dehydrated, or abnormal electrolytes', description: 'Bolus', next: 'ps-bolus' },
            { label: 'Hydrated, normal electrolytes', description: 'Maintenance', next: 'ps-maint' },
        ],
        citation: [2, 3, 8],
        summary: 'Bolus only for dehydration or abnormal electrolytes; otherwise dextrose-containing maintenance.',
        calculatorLinks: [{ id: 'ps-fluids', label: 'Fluid volumes' }],
    },
    {
        id: 'ps-bolus',
        type: 'info',
        module: 4,
        title: 'Fluid Bolus: The Sources Differ',
        body: `**THE BOLUS VOLUME DIFFERS BY SOURCE. BOTH ARE SHOWN.**
- 10 mL/kg of 0.9% sodium chloride if clinically dehydrated: NHS Greater Glasgow and Clyde [3]
- 20 mL/kg of saline: CHOC [1], Dalton 2016 [8], Saleem 2026 [10]

**DALTON 2016 (single centre, retrospective):** abnormal-electrolyte infants received 20 mL/kg saline boluses and then fluids at 1.5 times maintenance. The authors recommend two 20 mL/kg boluses an hour apart before rechecking labs when the initial chloride is 97 mmol/L or less, and three when the chloride is under 85. Chloride was the most sensitive and specific indicator of the need for multiple boluses [8].

**PROTOCOL EVIDENCE:**
- A fluid algorithm decreased infants needing four or more pre-operative lab draws (20% vs 6%) and the median time to electrolyte correction (15.1 h vs 11.9 h) [9]
- A randomized trial of 100 infants in Pakistan found faster correction with chloride-and-bicarbonate-tailored 20 mL/kg boluses based on the Dalton algorithm (7.1 +/- 2.2 h vs 71.5 +/- 10.3 h). It was a single-centre study [10]

**SEVERE DERANGEMENT:** CHOC advises considering PICU transfer when chloride is under 85 and/or bicarbonate over 40 [1].

**AFTER THE BOLUS:** recheck the electrolytes [8], then continue to [maintenance](#/node/ps-maint). The [fluid tool](#/calculator/ps-fluids) prints the volumes for both doses and the Dalton count. It does not choose.`,
        citation: [1, 3, 8, 9, 10],
        next: 'ps-maint',
        summary: 'Bolus 10 mL/kg (Glasgow) or 20 mL/kg (CHOC, Dalton); chloride guides the number of boluses in Dalton.',
        safetyLevel: 'warning',
        calculatorLinks: [{ id: 'ps-fluids', label: 'Fluid volumes' }],
    },
    {
        id: 'ps-maint',
        type: 'info',
        module: 4,
        title: 'Maintenance Fluid and Monitoring',
        body: `**FLUID, AS EACH SOURCE WRITES IT:**
- CHOC: D5 normal saline at 1.5 times maintenance [1]
- Royal Children's Hospital Melbourne: 0.9% sodium chloride with 5% glucose for deficit and maintenance; add potassium once urine output is adequate [2]
- NHS Greater Glasgow and Clyde: 0.9% sodium chloride with 5% dextrose and 10 mmol KCl in 500 mL at 150 mL/kg/day until the electrolytes correct, then 100 mL/kg/day [3]
- Delphi 2020: isotonic crystalloid with 5% dextrose and 10 to 20 mEq/L potassium [7]
- Dalton 2016: fluids at 1.5 times maintenance [8]
- OpenAnesthesia: dextrose-containing fluid at 1.5 to 2 times maintenance, as summarized in the page read [4]

**POTASSIUM:** the Royal Children's Hospital guideline adds it once urine output is adequate [2]; OpenAnesthesia treats voiding as a sign of adequate resuscitation [4].

Holliday-Segar 4-2-1 gives the maintenance rate [31]. The [fluid tool](#/calculator/ps-fluids) prints the hourly rates.

**MONITOR:** Glasgow repeats gases at least every 12 hours [3]. Recheck electrolytes after boluses [8]. A standardized approach to correcting metabolic derangements and dehydration may reduce time until pyloromyotomy while preventing respiratory complications [7].

**NEXT:** [Pre-operative readiness](#/node/ps-preop).`,
        citation: [1, 2, 3, 4, 7, 8, 31],
        next: 'ps-preop',
        summary: 'Dextrose-containing isotonic fluid at 1.5 times maintenance (sources vary); potassium once voiding; recheck labs.',
        calculatorLinks: [{ id: 'ps-fluids', label: 'Fluid volumes' }],
    },
    // ------------------------------------------------------------------ Module 5: Pre-op readiness
    {
        id: 'ps-preop',
        type: 'question',
        module: 5,
        title: 'Pre-operative Readiness: The Targets Differ',
        body: `**WHY IT MATTERS:** the Royal Children's Hospital guideline asks that serum bicarbonate normalize before surgery because of postoperative hypoventilation and apnoea risk [2]. OpenAnesthesia: correct the dehydration and the metabolic alkalosis before surgical repair [4].

**DELPHI 2020 (33 then 29 pediatric surgeons, anesthetists and pediatricians) [7]:** pH 7.45 or less, base excess 3.5 or less, bicarbonate under 26, sodium 132 or more, potassium 3.5 or more, chloride 100 or more, glucose 4.0 mmol/L or more.

**OTHER PUBLISHED TARGETS, ALL SHOWN:**
- Bicarbonate: under 26 (Delphi) [7]; under 28 (NHS Greater Glasgow and Clyde) [3]; 30 or less (CHOC) [1]; under 30 (OpenAnesthesia) [4]
- Chloride: 100 or more (Delphi, CHOC) [1][7]; over 100 (Glasgow, OpenAnesthesia) [3][4]
- Potassium: 3.5 or more (Delphi) [7]; 3 or more (CHOC) [1]; over 3.1 (Glasgow) [3]
- Dalton 2016 defines abnormal as chloride under 100, bicarbonate 30 or more, or potassium above 5.2 or below 3.1 [8]

**THE DECISION IS NOT THIS APP'S.** Whether and when to operate is for the pediatric surgeon and the anesthesiologist. The [Pre-op readiness tool](#/calculator/ps-preop-ready) lists which of the four main Delphi targets the latest results meet. It supports the conversation and does not clear the infant.`,
        options: [
            { label: 'Targets met and surgery accepts the infant', description: 'Definitive care', next: 'ps-surgery' },
            { label: 'Not yet at targets', description: 'Continue fluids and recheck', next: 'ps-maint' },
        ],
        citation: [1, 2, 3, 4, 7, 8],
        summary: 'Delphi targets: chloride 100 or more, bicarbonate under 26, potassium 3.5 or more, glucose 4.0 mmol/L or more; other sources use bicarbonate up to 30.',
        safetyLevel: 'warning',
        calculatorLinks: [{ id: 'ps-preop-ready', label: 'Pre-op readiness' }],
    },
    // ------------------------------------------------------------------ Module 6: Definitive care and disposition
    {
        id: 'ps-surgery',
        type: 'result',
        module: 6,
        title: 'Pyloromyotomy',
        body: `Definitive treatment is surgical: pyloromyotomy [1][25]. The schematic below shows the idea of the operation: the thickened muscle is split along its length and the mucosa is left intact. Mucosal perforation is a measured complication [25].

**OPEN VERSUS LAPAROSCOPIC:**
- Cochrane review of 7 randomized trials (720 infants): laparoscopic pyloromyotomy may result in a small increase in mucosal perforation compared with open (RR 1.60, 95% CI 0.49 to 5.26; low-certainty evidence) [25]
- Contemporary series: laparoscopic was associated with more wound infection (chi-square 4.6, P = 0.03); major complications were 1%; there was no clear difference in overall outcome by approach [12]

The surgeon chooses the approach.`,
        images: [
            {
                src: 'images/pyloric-stenosis/pyloromyotomy.svg',
                alt: 'Two-panel schematic. Left: thickened pyloric muscle narrows the channel. Right: after pyloromyotomy the muscle is split along its length, the mucosa is intact and bulges into the gap',
                caption: 'Pyloromyotomy: the thickened muscle is split along its length and the mucosa is left intact. Original work, Kittech Six.',
            },
        ],
        recommendation: 'Pyloromyotomy by a pediatric surgeon once dehydration and alkalosis are corrected.',
        confidence: 'recommended',
        citation: [1, 4, 12, 25],
        next: 'ps-postop',
        summary: 'Pyloromyotomy after correction; open and laparoscopic are both used, with small differences in perforation and wound infection.',
        safetyLevel: 'warning',
    },
    {
        id: 'ps-transfer',
        type: 'result',
        module: 6,
        title: 'Admission and Transfer',
        body: `**ADMIT TO PEDIATRIC SURGERY.** CHOC admits infants with a positive ultrasound to pediatric surgery [1].

**NO PEDIATRIC SURGEON ON SITE:** transfer to a pediatric surgical centre early, once an initial management plan is in place [2]. Start NPO, IV access, glucose and the fluid plan first: [ED management](#/node/ps-manage).

**SEVERE DERANGEMENT:** consider PICU when chloride is under 85 and/or bicarbonate is over 40 (CHOC) [1].

No society guideline for admission or transfer criteria was found. These are institutional guidelines.`,
        recommendation: 'Admit to pediatric surgery, or transfer early to a pediatric surgical centre once an initial plan is in place.',
        confidence: 'consider',
        citation: [1, 2],
        next: 'ps-postop',
        summary: 'Admit to pediatric surgery; transfer early if there is none; consider PICU for severe derangement.',
        safetyLevel: 'warning',
    },
    {
        id: 'ps-postop',
        type: 'result',
        module: 6,
        title: 'After Surgery',
        body: `**CHOC POST-OPERATIVE PATHWAY (an institutional guideline, not a standard of care) [1]:**
- Feed ad lib once recovered from anesthesia
- IV fluids D5 normal saline with 20 mEq KCl
- Do not hold feeds for emesis
- Do not place an NG tube after pyloromyotomy
- Avoid morphine in this population
- Discharge when tolerating breast milk or formula (maximum 60 mL) for 3 feedings and clinically hydrated without IV fluids

The surgical team writes the post-operative orders.`,
        recommendation: 'Early ad lib feeding after pyloromyotomy per the CHOC guideline; the surgical team directs post-operative care.',
        confidence: 'consider',
        citation: [1],
        summary: 'Ad lib feeding once awake, do not hold feeds for emesis, no NG tube, avoid morphine (CHOC).',
    },
    {
        id: 'ps-dispo-neg',
        type: 'result',
        module: 6,
        title: 'Ultrasound Not Consistent: Discharge Criteria',
        body: `The Royal Children's Hospital guideline lists these criteria for an infant whose ultrasound is not consistent with pyloric stenosis [2]:
- The ultrasound is not consistent with pyloric stenosis
- The infant is clinically well
- The infant is tolerating feeds
- A follow-up plan is in place

If the vomiting continues or the infant is unwell, return to the [differential](#/node/ps-ddx). Borderline early measurements can be thinner or shorter than the usual cut-offs [14].`,
        recommendation: 'Discharge only when the ultrasound is not consistent, the infant is well and feeding, and follow-up is arranged.',
        confidence: 'consider',
        citation: [2, 14],
        summary: 'Not consistent on ultrasound, well, tolerating feeds, follow-up arranged.',
    },
];
export const PYLORIC_STENOSIS_MODULE_LABELS = [
    'First Look',
    'Presentation',
    'Workup',
    'ED Management',
    'Pre-op Readiness',
    'Definitive Care and Disposition',
];
export const PYLORIC_STENOSIS_CITATIONS = [
    { num: 1, text: 'Children\'s Hospital of Orange County, Evidence Based Medicine Committee. Hypertrophic Pyloric Stenosis / Pyloromyotomy Care Guideline Incorporating ERAS Principles. Original 20 Apr 2011; revised 15 May 2024. https://choc.org/files/careguidelines/Hypertrophic_Pyloric_Stenoisis-Pyloromyotomy_Care_Guideline.pdf. PDF text read. Institutional, not peer reviewed ("not a standard of care"). The flowsheet box mapping for bolus counts was not fully verified and is not used here.' },
    { num: 2, text: 'Royal Children\'s Hospital Melbourne. Pyloric stenosis clinical practice guideline. Last updated March 2024. https://www.rch.org.au/clinicalguide/guideline_index/Pyloric_Stenosis/. Page text read through a web-fetch extract. Institutional.' },
    { num: 3, text: 'NHS Greater Glasgow and Clyde. Hypertrophic pyloric stenosis, RHC (1229). Paediatric guidelines. Reviewed 26 Aug 2025. https://www.clinicalguidelines.scot.nhs.uk/ggc-paediatric-guidelines/ggc-paediatric-guidelines/surgery/hypertrophic-pyloric-stenosis-rhc-1229/. Page read through a web-fetch extract; ultrasound thresholds are the extract\'s wording. Institutional.' },
    { num: 4, text: 'Rajeswaren V, Chatterjee D. Pyloric stenosis. OpenAnesthesia, International Anesthesia Research Society. Updated 20 Jun 2024. https://www.openanesthesia.org/pyloric_stenosis_fluid_therapy/. Read through a web-fetch extract; fluid rate wording is the extract\'s summary.' },
    { num: 5, text: 'Penn Peds in Practice, Perelman School of Medicine. Vomiting. https://www.med.upenn.edu/pedsinpractice/vomiting. Teaching page, undated; not primary data.' },
    { num: 6, text: 'Penn Peds in Practice, Perelman School of Medicine. Adrenal crisis. https://www.med.upenn.edu/pedsinpractice/adrenal-crisis. Teaching page, undated; not primary data.' },
    { num: 7, text: 'van den Bunder FAIM, Hall NJ, van Heurn LWE, Derikx JPM. A Delphi analysis to reach consensus on preoperative care in infants with hypertrophic pyloric stenosis. Eur J Pediatr Surg. 2020;30(6):497-504. PMID 31958865. doi:10.1055/s-0039-3401987. Abstract only; the statement on when to add potassium was not read.' },
    { num: 8, text: 'Dalton BG, Gonzalez KW, Boda SR, Thomas PG, Sherman AK, St Peter SD. Optimizing fluid resuscitation in hypertrophic pyloric stenosis. J Pediatr Surg. 2016;51(8):1279-1282. PMID 26876090. doi:10.1016/j.jpedsurg.2016.01.013. Abstract only. Single-centre retrospective.' },
    { num: 9, text: 'Fraser JA, et al. Evaluation of a fluid resuscitation protocol for patients with hypertrophic pyloric stenosis. J Pediatr Surg. 2022;57(3):386-389. PMID 34839945. doi:10.1016/j.jpedsurg.2021.10.052. Abstract only.' },
    { num: 10, text: 'Saleem MS, Mahmood U, Rehan M, Azmat CE. Chloride-guided bolus vs conventional fluid therapy for preoperative optimisation in infantile hypertrophic pyloric stenosis. Ann R Coll Surg Engl. 2026;108:371-374. PMID 41556213. doi:10.1308/rcsann.2025.0061. Abstract only. Single-centre randomized trial, n=100, Pakistan.' },
    { num: 11, text: 'Tutay GJ, Capraro G, Spirko B, Garb J, Smithline H. Electrolyte profile of pediatric patients with hypertrophic pyloric stenosis. Pediatr Emerg Care. 2013;29(4):465-468. PMID 23528507. doi:10.1097/pec.0b013e31828a3006. Abstract only. n=205, infants under 6 months, 2000 to 2009.' },
    { num: 12, text: 'Taylor ND, Cass DT, Holland AJ. Infantile hypertrophic pyloric stenosis: has anything changed? J Paediatr Child Health. 2013;49(1):33-37. PMID 23198903. doi:10.1111/jpc.12027. Abstract only. 362 infants over 7 years.' },
    { num: 13, text: 'van den Bunder FA, Derikx JP, Kiblawi R, van Rijn RR, Dingemann J. Diagnostic accuracy of palpation and ultrasonography for diagnosing infantile hypertrophic pyloric stenosis: a systematic review and meta-analysis. Br J Radiol. 2022;95(1139):20211251. PMID 36043474. doi:10.1259/bjr.20211251. PMC9793478. Full text read.' },
    { num: 14, text: 'Piotto L, Gent R, Taranath A, Bibbo G, Goh DW. Ultrasound diagnosis of hypertrophic pyloric stenosis: time to change the criteria. Australas J Ultrasound Med. 2022;25(3):116-126. PMID 35978726. doi:10.1002/ajum.12305. Abstract only. Single-centre retrospective, n=607.' },
    { num: 15, text: 'Hom J, Lam SHF, Delaney KM, Koos JA, Kunkov S. Vomiting, pyloric mass, and point-of-care ultrasound: diagnostic test accuracy for hypertrophic pyloric stenosis, a meta-analysis. J Emerg Med. 2023;65(5):e427-e431. PMID 37722950. doi:10.1016/j.jemermed.2023.06.001. Abstract only.' },
    { num: 16, text: 'Mandell GA, Wolfson PJ, Adkins ES, et al. Cost-effective imaging approach to the nonbilious vomiting infant. Pediatrics. 1999;103(6):1198-1202. PMID 10353929. doi:10.1542/peds.103.6.1198. Abstract only.' },
    { num: 17, text: 'Piroutek MJ, Brown L, Thorp AW. Bilious vomiting does not rule out infantile hypertrophic pyloric stenosis. Clin Pediatr (Phila). 2012;51(3):214-218. PMID 22166750. doi:10.1177/0009922811431159. Abstract only.' },
    { num: 18, text: 'Kimura K, Loening-Baucke V. Bilious vomiting in the newborn: rapid diagnosis of intestinal obstruction. Am Fam Physician. 2000;61(9):2791-2798. PMID 10821158. https://www.aafp.org/pubs/afp/issues/2000/0501/p2791.html. Page read through a web-fetch extract. Newborn-focused.' },
    { num: 19, text: 'Krogh C, Fischer TK, Skotte L, et al. Familial aggregation and heritability of pyloric stenosis. JAMA. 2010;303(23):2393-2399. PMID 20551410. doi:10.1001/jama.2010.784. Abstract only. Danish cohort.' },
    { num: 20, text: 'Obaid YY, Toubasi AA, Albustanji FH, Al-Qawasmeh AR. Perinatal risk factors for infantile hypertrophic pyloric stenosis: a systematic review and meta-analysis. J Pediatr Surg. 2023;58(3):458-466. PMID 36137827. doi:10.1016/j.jpedsurg.2022.08.016. Abstract only.' },
    { num: 21, text: 'Eberly MD, Eide MB, Thompson JL, Nylund CM. Azithromycin in early infancy and pyloric stenosis. Pediatrics. 2015;135(3):483-488. PMID 25687145. doi:10.1542/peds.2014-2026. Abstract only. Military health system cohort, 2466 of 1,074,236 children developed pyloric stenosis.' },
    { num: 22, text: 'Murchison L, De Coppi P, Eaton S. Post-natal erythromycin exposure and risk of infantile hypertrophic pyloric stenosis: a systematic review and meta-analysis. Pediatr Surg Int. 2016;32(12):1147-1152. PMID 27655365. doi:10.1007/s00383-016-3971-5. Abstract only.' },
    { num: 23, text: 'Almaramhy HH, Al-Zalabani AH. The association of prenatal and postnatal macrolide exposure with subsequent development of infantile hypertrophic pyloric stenosis: a systematic review and meta-analysis. Ital J Pediatr. 2019;45:20. PMID 30717812. doi:10.1186/s13052-019-0613-2. Abstract only.' },
    { num: 24, text: 'Elanahas A, Pemberton J, Yousef Y, Flageole H. Preoperative nasogastric tube placement in infants with hypertrophic pyloric stenosis. J Pediatr Surg. 2010;45(5):1020-1023. PMID 20438946. doi:10.1016/j.jpedsurg.2010.02.026. Abstract only. Retrospective, n=106.' },
    { num: 25, text: 'Staerkle RF, et al. Open versus laparoscopic pyloromyotomy for pyloric stenosis. Cochrane Database Syst Rev. 2021;3:CD012827. PMID 33686649. doi:10.1002/14651858.CD012827.pub2. Abstract only, partly read.' },
    { num: 26, text: 'Hernanz-Schulman M. Infantile hypertrophic pyloric stenosis. Radiology. 2003;227(2):319-331. PMID 12637675. doi:10.1148/radiol.2272011329. Abstract only.' },
    { num: 27, text: 'Shaligram R, Malwade S, Garud BP, Mane S. Infantile hypertrophic pyloric stenosis without metabolic alkalosis: a report of two cases. Cureus. 2024;16(9):e68548. PMID 39364489. doi:10.7759/cureus.68548. PMC11449378. Full text read. Case report; a weak source used only for the description of the vomiting and the two cases.' },
    { num: 28, text: 'Bašković M, Sinjeri D. Diagnostic Accuracy of Acid-Base Status in Infants with Hypertrophic Pyloric Stenosis. Children (Basel). 2022;9(12):1815. PMID 36553259. doi:10.3390/children9121815. PMC9776884. Abstract only. Single centre, n=53.' },
    { num: 29, text: 'Pitukcheewanont P, Nimkarn S, Austin J, Sack Z, Fisher LK. Salt-wasting 21-hydroxylase deficiency congenital adrenal hyperplasia and pyloric stenosis in two Hispanic brothers. J Pediatr. 2006;149(2):268-270. PMID 16887450. doi:10.1016/j.jpeds.2006.03.007. Abstract only. Case report.' },
    { num: 30, text: 'myMedKitt Crying Infant Hub consult, GI Emergency / Obstruction page (internal app content; its own sources are listed in that consult).' },
    { num: 31, text: 'myMedKitt Pediatric Electrolyte Emergencies consult, fluid page: maintenance fluids by the Holliday-Segar 4-2-1 rule, citing AAP 2018 isotonic maintenance guidance (internal app content).' },
];
export const PYLORIC_STENOSIS_NODE_COUNT = PYLORIC_STENOSIS_NODES.length;
