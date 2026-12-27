// myMedKitt: Valproate (Depakote) Toxicity. Recognize -> Workup -> Decontamination -> Hyperammonemia/L-carnitine -> Support -> Dialysis -> Disposition
// Evidence is limited to the sources in CITATIONS. Abstract-only sources are labeled in their citation text.
export const VALPROATE_TOXICITY_CRITICAL_ACTIONS = [
    { text: 'Send an ammonia level in every valproate overdose or encephalopathy, even when LFTs and the valproate level are normal', nodeId: 'vpa-workup' },
    { text: 'Symptomatic hyperammonemia, encephalopathy or hepatotoxicity, not being hemodialyzed: L-carnitine 100 mg/kg IV (max 6 g), then 15 mg/kg IV every 4 h', nodeId: 'vpa-carnitine' },
    { text: 'EXTRIP recommends dialysis for level above 1300 mg/L, cerebral edema or shock', nodeId: 'vpa-extrip' },
    { text: 'Levels can peak up to 18 h after overdose: repeat levels every 4 to 6 h in symptomatic patients until falling', nodeId: 'vpa-workup' },
    { text: 'Intubated patients require ICU admission', nodeId: 'vpa-icu' },
];
export const VALPROATE_TOXICITY_NODES = [
    {
        id: 'vpa-start',
        type: 'question',
        module: 1,
        title: 'Valproate (Depakote) Toxicity',
        body: `[Valproate Steps Summary](#/info/vpa-summary)

**ALSO SEARCHED AS:** valproic acid, divalproex, Depakote, Depakene, Depacon.

**FIRST MINUTES:**
- Airway, breathing and circulation. CNS depression is the most common finding and can progress to coma [1]
- Bedside glucose, because hypoglycemia occurs [2]
- ECG, acetaminophen level and an ammonia level [2]
- Poison center: 1-800-222-1222

**KEY PITFALL:** ammonia can be very high with normal LFTs, and levels track symptoms poorly [1][10]. See [Pitfalls](#/info/vpa-pitfalls).`,
        options: [
            { label: 'Sick now', description: 'Coma, respiratory depression, hypotension or seizure', next: 'vpa-resus', urgency: 'critical' },
            { label: 'Overdose, awake or mildly drowsy', description: 'Known or suspected ingestion, stable', next: 'vpa-presentation', urgency: 'urgent' },
            { label: 'Confusion or lethargy on valproate', description: 'Therapeutic dosing, no overdose', next: 'vpa-vhe', urgency: 'urgent' },
        ],
        citation: [1, 2, 10],
        summary: 'Stabilize, check glucose, send ammonia and valproate level, and call the poison center.',
        safetyLevel: 'critical',
    },
    {
        id: 'vpa-presentation',
        type: 'info',
        module: 1,
        title: 'Presentation and Dose Risk',
        body: `**CNS:** depression is the most common finding, from mild drowsiness to coma and fatal cerebral edema. Most patients have mild to moderate lethargy and recover with supportive care [1]. Cerebral edema becomes apparent 12 h to 4 days after a severe overdose [1].

**OTHER FINDINGS:** respiratory depression, vomiting, hypothermia or fever, hypotension, tachycardia, miosis, agitation, tremor, myoclonus and seizures. Nystagmus, dysarthria and ataxia are rarely seen, unlike phenytoin or carbamazepine overdose [1].

**LAB FINDINGS:** hyperammonemia, anion gap metabolic acidosis, hyperosmolality, hypernatremia and hypocalcemia [1]. Hypoglycemia and lactic acidosis also occur [2].

**RARE:** heart block, pancreatitis, acute renal failure, leukopenia, thrombocytopenia and anemia. Acute poisoning is rarely associated with a minor, reversible rise in transaminases [1][13].

**INGESTED DOSE (LITFL):**
- Under 200 mg/kg: nil to minor effects
- 200 to 400 mg/kg: moderate, CNS depression
- 400 to 1000 mg/kg: severe, coma
- Over 1 g/kg: potentially life threatening, with hypotension, lactic acidosis, cerebral edema and marrow suppression [2]

In a series of 316 patients, coma on presentation was the main poor prognostic factor, and coma was seen after doses as low as 6 g [9]. Dose and level correlate poorly with CNS toxicity [1].`,
        citation: [1, 2, 9, 13],
        next: 'vpa-workup',
        summary: 'CNS depression is typical; ingested dose over 200 mg/kg raises risk; coma on arrival predicts a worse course.',
    },
    {
        id: 'vpa-resus',
        type: 'info',
        module: 1,
        title: 'Sick Patient: Resuscitate',
        body: `**AIRWAY AND BREATHING:** decreased consciousness can cause airway obstruction, aspiration and respiratory depression [2].

**CIRCULATION:** IV fluid boluses and vasopressors for hemodynamic instability. About 25% of patients with levels above 850 mg/L become hypotensive [2].

**GLUCOSE:** check at the bedside; hypoglycemia occurs [2].

**CEREBRAL EDEMA:** head-up positioning, maintain cerebral perfusion pressure, consider osmotic therapy. The role of ICP monitoring is unclear. CT head is listed in the workup [2].

**SEIZURES:** they occur [1]. The sources reviewed give no valproate-specific seizure treatment, so use your standard protocol and call the poison center.

**CO-INGESTANTS:** the LITFL workup includes an acetaminophen level [2].

**EARLY:** dialysis is best done before multi-organ dysfunction develops [2]. Screen now with [EXTRIP criteria](#/node/vpa-extrip).`,
        citation: [1, 2],
        next: 'vpa-workup',
        summary: 'Airway, fluids and pressors, glucose, head-up for cerebral edema; screen for dialysis early.',
        safetyLevel: 'critical',
    },
    {
        id: 'vpa-workup',
        type: 'info',
        module: 2,
        title: 'Workup: Ammonia and Serial Levels',
        body: `**AMMONIA:** send in every overdose and in any patient on valproate with altered mental status, even if LFTs and the valproate level are normal [1][8][10][11]. Hyperammonemia can occur without hepatotoxicity [2].

**VALPROATE LEVEL:** repeat every 4 to 6 h in symptomatic patients until levels are falling [2]. Peaks can be delayed up to 18 h in overdose, and bezoars can delay absorption [2], so one early level may miss the peak.

Full order list: [Workup tool](#/info/vpa-workup-tool).`,
        citation: [1, 2, 8, 10, 11],
        next: 'vpa-levels',
        summary: 'Ammonia in every overdose or encephalopathy even with normal LFTs; repeat levels every 4 to 6 h.',
        safetyLevel: 'critical',
    },
    {
        id: 'vpa-levels',
        type: 'question',
        module: 2,
        title: 'Level and Clinical Severity',
        body: `**LITFL LEVEL BANDS:**
- Under 450 mg/L: limited toxicity
- 450 to 850 mg/L: moderate to severe
- Over 850 mg/L: greatest risk of coma, respiratory depression, acidosis and hypotension [2]

Coma is almost universal above 850 mg/L and can persist after the level normalizes [2]. Severity correlates poorly with level, so treat the patient [1][6]. Ask the lab to dilute samples from suspected large overdoses [2].`,
        options: [
            { label: 'Severe picture', description: 'Coma, shock, cerebral edema, ventilated, or level over 900 mg/L', next: 'vpa-extrip', urgency: 'critical' },
            { label: 'Ammonia raised or unexplained encephalopathy', description: 'Go to hyperammonemia and L-carnitine', next: 'vpa-vhe', urgency: 'urgent' },
            { label: 'Neither', description: 'Decontamination, then support', next: 'vpa-decon' },
        ],
        citation: [1, 2, 6],
        summary: 'Levels above 850 mg/L carry the greatest risk, but treat the patient, not the number.',
        safetyLevel: 'warning',
    },
    {
        id: 'vpa-decon',
        type: 'info',
        module: 3,
        title: 'Decontamination',
        body: `**CHARCOAL:** a single dose of activated charcoal may help patients who present early [1]. LITFL gives nothing for ingestions under 400 mg/kg, and 50 g by CXR-confirmed NG tube after intubation above 400 mg/kg [2].

**REPEAT CHARCOAL:** LITFL allows a repeat dose after 4 h if bowel sounds are present and levels are rising from delayed absorption [2]. Lheureux found no evidence that multiple-dose charcoal increases elimination of valproate or its toxic metabolites [1]. The sources conflict; discuss repeat dosing with the poison center.

**WHOLE BOWEL IRRIGATION:** of unproven benefit, with risks even in intubated patients [2].

**LAVAGE OR EMESIS:** do not use routinely. AACT/EAPCCT position papers (2013) find no evidence supporting routine gastric lavage and say routine ipecac in the emergency department should definitely be avoided. The label says only that benefit varies with the time since ingestion [8].`,
        citation: [1, 2, 8],
        next: 'vpa-vhe',
        summary: 'Single-dose charcoal for early large ingestions; multiple-dose charcoal and bowel irrigation are unproven.',
    },
    {
        id: 'vpa-vhe',
        type: 'question',
        module: 4,
        title: 'Hyperammonemia and L-Carnitine',
        body: `**AMMONIA:** valproate can raise ammonia without liver injury, at therapeutic levels or in overdose [10][11]. Very high ammonia has been reported with normal LFTs [1]. Measure it for unexplained lethargy, vomiting or mental status change [8].

**MECHANISM:** this is a metabolic derangement, not hepatic encephalopathy [10]. Carnitine is depleted, valproate goes through omega-oxidation, and a toxic metabolite inhibits carbamoyl phosphate synthase I so ammonia cannot enter the urea cycle [6].

**L-CARNITINE** is the antidote named in the sources reviewed, but the evidence is case reports with no controlled trials [1][3][5]. LITFL says carnitine is sometimes considered, with no convincing evidence of benefit [2].

**INDICATION:** symptomatic patients (encephalopathy or hepatotoxicity) not being hemodialyzed, with hyperammonemia [7]. When hemodialysis is indicated, the role of L-carnitine is less pertinent [7].

Also: decreased level of consciousness after overdose [5]; hyperammonemia or hepatotoxicity [6].`,
        options: [
            { label: 'Indication present', description: 'Not being hemodialyzed: encephalopathy, decreased consciousness, raised ammonia or hepatotoxicity', next: 'vpa-carnitine', urgency: 'critical' },
            { label: 'Ammonia normal and awake', description: 'Repeat ammonia if mental status changes', next: 'vpa-support' },
        ],
        citation: [1, 2, 3, 5, 6, 7, 8, 10, 11],
        summary: 'Valproate raises ammonia through carnitine depletion; give L-carnitine for encephalopathy or raised ammonia.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'vpa-l-carnitine', label: 'L-Carnitine Dose' }],
    },
    {
        id: 'vpa-carnitine',
        type: 'info',
        module: 4,
        title: 'L-Carnitine Antidote Dosing',
        body: `**REGIMEN (adult and child, Quebec monograph):**
- Load 100 mg/kg IV, maximum 6 g, over 30 to 60 min [3][6][7]
- Then 15 mg/kg IV every 4 h [3][6][7]
- Maximum 12 g in 24 h [7]. The monograph does not say whether the load counts toward this limit; above about 67 kg the load plus six maintenance doses exceeds 12 g, so set the schedule with the poison center
- Continue until ammonia is normal or falling and the patient is improving [5][6][7]. Quebec end criteria: normal consciousness, normal ammonia, valproate below 693 umol/L and clear clinical improvement [7]

**ALTERNATIVE (Perrott 2010, abstract only):** 100 mg/kg once, then 50 mg/kg, maximum 3 g per dose, every 8 h [5].

**LIMITS:** every regimen is empirical and rests on case reports [3]. Oral bioavailability is 14% to 18%, so oral is unsuitable for rescue [3]. BJCP 2025 proposes a lower-dose continuous infusion; that is a minority proposal and is not used here [3].

**NOTES:** response was seen in a case with a normal initial carnitine level [1]. High doses can cause a fishy skin odor, diarrhea, nausea and vomiting [7]. Carnitine is dialysable [7]. The threshold may be lower in children [7].

Weight-based doses: [L-Carnitine calculator](#/calculator/vpa-l-carnitine).`,
        citation: [1, 3, 5, 6, 7],
        next: 'vpa-lactulose',
        summary: 'L-carnitine 100 mg/kg IV (max 6 g), then 15 mg/kg IV every 4 h (max 12 g/24 h).',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'vpa-l-carnitine', label: 'L-Carnitine Dose' }],
    },
    {
        id: 'vpa-lactulose',
        type: 'info',
        module: 4,
        title: 'Lactulose and Nitrogen Scavengers',
        body: `**WHAT THE SOURCES SAY:** L-carnitine is the antidote named by the BJCP review, the UMEM pearls and the Quebec monograph [3][6][7]. None of the sources reviewed recommends lactulose or nitrogen scavengers for valproate hyperammonemia.

**WHERE LACTULOSE APPEARS:** two case reports improved after valproate was withdrawn and lactulose was given, so both changed together [3].

**FRAMING:** the problem is a valproate metabolic effect, not hepatic encephalopathy [10], driven by carnitine depletion and carbamoyl phosphate synthase I inhibition [6].

**NOT FOUND:** the sources reviewed do not address benefit or harm of lactulose or nitrogen scavengers in valproate overdose, so this page makes no claim either way.`,
        citation: [3, 6, 7, 10],
        next: 'vpa-support',
        summary: 'The sources name L-carnitine as the antidote and do not recommend lactulose or scavengers.',
    },
    {
        id: 'vpa-support',
        type: 'info',
        module: 5,
        title: 'Complications and Supportive Care',
        body: `**HYPOTENSION:** IV fluid boluses and vasopressors [2].

**CEREBRAL EDEMA:** head-up, maintain cerebral perfusion pressure, consider osmotic therapy [2]. It can appear 12 h to 4 days after a severe overdose [1].

**METABOLIC:** hypernatremia from the sodium load, hypocalcemia, hypoglycemia, anion gap and lactic acidosis [1][2]. The label stresses adequate urinary output [8].

**NALOXONE:** the label reports reversal of CNS depression and advises caution in epilepsy, since it could theoretically reverse the antiepileptic effect [8]. Two case reports showed benefit at minimally elevated levels and others showed none at higher levels, so it is not a first-line antidote [12].

**CARBAPENEMS:** ertapenem, imipenem and meropenem can lower valproate to subtherapeutic levels [8]. That matters for patients on therapeutic valproate. The sources reviewed do not propose carbapenems as overdose treatment.`,
        citation: [1, 2, 8, 12],
        next: 'vpa-extrip',
        summary: 'Fluids and pressors, head-up for edema, correct electrolytes; naloxone is not first-line.',
    },
    {
        id: 'vpa-extrip',
        type: 'question',
        module: 6,
        title: 'Dialysis: EXTRIP Criteria',
        body: `**EXTRIP 2015:** extracorporeal treatment is recommended in severe valproate poisoning (1D). One criterion is enough. Evidence quality is very low for all recommendations [4].

**RECOMMENDED (1D):**
- Level above 1300 mg/L (9000 umol/L)
- Cerebral edema
- Shock

**SUGGESTED (2D):**
- Level above 900 mg/L (6250 umol/L)
- Coma or respiratory depression requiring mechanical ventilation
- Acute hyperammonemia
- pH 7.10 or lower

Valproate is moderately dialyzable [4]; protein binding saturates above 120 mg/L [2]. Thresholds are from the published abstract; the full text was not reviewed. [EXTRIP calculator](#/calculator/vpa-extrip)`,
        options: [
            { label: 'Recommended criterion present', description: 'Level over 1300 mg/L, cerebral edema or shock', next: 'vpa-hd-recommended', urgency: 'critical' },
            { label: 'Only a suggested criterion', description: 'Level over 900 mg/L, ventilated coma, hyperammonemia or pH 7.10 or lower', next: 'vpa-hd-suggested', urgency: 'urgent' },
            { label: 'No criterion met', description: 'Continue supportive care and repeat the screen', next: 'vpa-hd-none' },
        ],
        citation: [2, 4, 8],
        summary: 'Dialysis is recommended for level over 1300 mg/L, cerebral edema or shock; suggested for lower-tier criteria.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'vpa-extrip', label: 'EXTRIP Dialysis Screen' }],
    },
    {
        id: 'vpa-hd-recommended',
        type: 'result',
        module: 6,
        title: 'Dialysis Recommended (1D)',
        body: `Arrange extracorporeal treatment now with nephrology and toxicology. Intermittent hemodialysis is preferred [4]. Modality and stopping rules: [Dialysis details](#/node/vpa-hd-modality).`,
        recommendation: 'Arrange extracorporeal treatment now; intermittent hemodialysis is preferred.',
        confidence: 'recommended',
        citation: [4],
        next: 'vpa-hd-modality',
        summary: 'Level over 1300 mg/L, cerebral edema or shock: dialysis is recommended (EXTRIP 1D, abstract only).',
        safetyLevel: 'critical',
    },
    {
        id: 'vpa-hd-suggested',
        type: 'result',
        module: 6,
        title: 'Dialysis Suggested (2D)',
        body: `EXTRIP suggests extracorporeal treatment, and its abstract says one criterion is enough [4]. Discuss now with toxicology and nephrology. Modality and stopping rules: [Dialysis details](#/node/vpa-hd-modality).`,
        recommendation: 'Discuss extracorporeal treatment now with toxicology and nephrology.',
        confidence: 'consider',
        citation: [4],
        next: 'vpa-hd-modality',
        summary: 'Level over 900 mg/L, ventilated coma, hyperammonemia or pH 7.10 or lower: dialysis suggested (EXTRIP 2D).',
        safetyLevel: 'warning',
    },
    {
        id: 'vpa-hd-modality',
        type: 'info',
        module: 6,
        title: 'Dialysis: Modality and Stopping',
        body: `**MODALITY:** intermittent hemodialysis is preferred (1D). If it is not available, intermittent hemoperfusion (1D) or continuous renal replacement therapy (2D) is acceptable [4]. CVVHDF removes valproate more slowly than intermittent hemodialysis but is more hemodynamically stable [2].

**STOP WHEN:** clinical improvement is apparent (1D) or the level is 50 to 100 mg/L (350 to 700 umol/L) (2D) [4].

**OTHER THRESHOLDS DIFFER:**
- LITFL (Australian criteria): over 1 g/kg ingested with level over 1000 mg/L; any ingestion with level over 1500 mg/L; severe toxicity with instability or lactic acidosis [2]
- Quebec: consider hemodialysis at 6250 umol/L or higher [7]

**CARNITINE:** L-carnitine is dialysable [7]. No data suggest the L-carnitine dose should be modified for short-term use [7].`,
        citation: [2, 4, 7],
        next: 'vpa-disposition',
        summary: 'Intermittent hemodialysis preferred; stop at clinical improvement or level 50 to 100 mg/L.',
    },
    {
        id: 'vpa-hd-none',
        type: 'info',
        module: 6,
        title: 'No Dialysis Criterion Met',
        body: `Continue supportive care. Repeat the screen with serial levels, because peaks can be delayed up to 18 h [2], and with any clinical change. In a 316-patient series managed conservatively, 0.9% needed hemodialysis [9].`,
        citation: [2, 9],
        next: 'vpa-disposition',
        summary: 'Keep supporting; rescreen with each level and any clinical change.',
    },
    {
        id: 'vpa-disposition',
        type: 'question',
        module: 7,
        title: 'Disposition',
        body: `Most overdoses are relatively benign [2]. In 316 patients managed conservatively, 4.4% were intubated, 0.9% needed hemodialysis and 0.6% died, with a median stay of 15 h [9]. Intentional overdoses usually need psychiatric referral [2].

Poison center: 1-800-222-1222.`,
        options: [
            { label: 'Under 200 mg/kg and asymptomatic', description: 'Short observation', next: 'vpa-observe' },
            { label: 'Larger ingestion or symptomatic', description: 'Admit for monitoring', next: 'vpa-admit', urgency: 'urgent' },
            { label: 'Intubated, shock, cerebral edema or dialysis', description: 'Critical care', next: 'vpa-icu', urgency: 'critical' },
        ],
        citation: [2, 9],
        summary: 'Under 200 mg/kg and well: 8 h observation. Larger or symptomatic: admit. Intubated: ICU.',
    },
    {
        id: 'vpa-observe',
        type: 'result',
        module: 7,
        title: 'Observe 8 Hours',
        body: `For an ingestion under 200 mg/kg, observe for at least 8 h after an immediate-release product [2] and until at least 12 h from ingestion after a delayed-release or extended-release product such as Depakote or Depakote ER (AAPCC 2008 consensus guideline); if the patient stays asymptomatic they are medically cleared. Peaks can be delayed up to 18 h in overdose [2], and the sources reviewed give no separate observation period for extended-release products, so confirm the plan with the poison center. Intentional ingestion needs psychiatric evaluation [2].`,
        recommendation: 'Observe 8 h; if still asymptomatic, medically clear after poison center discussion.',
        confidence: 'consider',
        citation: [2],
        summary: 'Under 200 mg/kg: observe 8 h, then clear if asymptomatic.',
    },
    {
        id: 'vpa-admit',
        type: 'result',
        module: 7,
        title: 'Admit and Monitor',
        body: `Larger ingestions need observation in a high-visibility area for progressive decreased consciousness [2]. Cerebral edema can appear 12 h to 4 days after a severe overdose [1]. Continue serial levels and ammonia, and follow the dialysis screen as levels change.`,
        recommendation: 'Admit larger or symptomatic ingestions to a closely observed bed with serial levels and ammonia.',
        confidence: 'recommended',
        citation: [1, 2],
        summary: 'Larger or symptomatic ingestions need close observation for worsening consciousness.',
    },
    {
        id: 'vpa-icu',
        type: 'result',
        module: 7,
        title: 'ICU',
        body: `Intubated patients require ICU admission [2]. Patients who meet [EXTRIP criteria](#/node/vpa-extrip) need a setting that can provide extracorporeal treatment [4]. Continue L-carnitine if indicated [7].`,
        recommendation: 'Admit intubated patients to the ICU; use a dialysis-capable setting when EXTRIP criteria are met.',
        confidence: 'definitive',
        citation: [2, 4, 7],
        summary: 'Intubated: ICU. EXTRIP criteria: dialysis-capable setting.',
        safetyLevel: 'critical',
    },
];
export const VALPROATE_TOXICITY_MODULE_LABELS = [
    'Recognize',
    'Workup',
    'Decontamination',
    'Hyperammonemia & L-Carnitine',
    'Support',
    'Dialysis',
    'Disposition',
];
export const VALPROATE_TOXICITY_CITATIONS = [
    { num: 1, text: 'Lheureux PE, Penaloza A, Zahir S, Gris M. Science review: carnitine in the treatment of valproic acid-induced toxicity, what is the evidence? Crit Care. 2005;9(5):431-440. doi:10.1186/cc3742. PMC1297603.' },
    { num: 2, text: 'Nickson C. Sodium valproate overdose. Life in the Fast Lane, CCC Toxicology. Revised 3 September 2015. https://litfl.com/sodium-valproate-overdose/' },
    { num: 3, text: 'Gziut T, Thanacoody R. L-carnitine for valproic acid-induced toxicity. Br J Clin Pharmacol. 2025;91(3):636. doi:10.1111/bcp.16233. PMC11862789 (CC BY 4.0).' },
    { num: 4, text: 'Ghannoum M, Laliberte M, Nolin TD, et al; EXTRIP Workgroup. Extracorporeal treatment for valproic acid poisoning: systematic review and recommendations from the EXTRIP workgroup. Clin Toxicol (Phila). 2015;53(5):454-465. PMID 25950372. Abstract only; full text not reviewed.' },
    { num: 5, text: 'Perrott J, Murphy NG, Zed PJ. L-carnitine for acute valproic acid overdose: a systematic review of published cases. Ann Pharmacother. 2010;44(7-8):1287-1293. PMID 20587742. Abstract only; full text not reviewed.' },
    { num: 6, text: 'Kim H. Valproic acid toxicity. University of Maryland Emergency Medicine Educational Pearls #2562. 16 Oct 2014 (cites Goldfrank, Toxicologic Emergencies, 9th ed). https://em.umaryland.edu/educational_pearls/2562/' },
    { num: 7, text: 'CIUSSS de la Capitale-Nationale. Levocarnitine antidote monograph. https://www.ciusss-capitalenationale.gouv.qc.ca/en/antidotes/levocarnitine' },
    { num: 8, text: 'Depakote (divalproex sodium) prescribing information, Overdosage and Warnings sections. DailyMed set id 08a65cf4-7749-4ceb-6895-8f4805e2b01f, label effective 2026-03-31.' },
    { num: 9, text: 'Shadnia S, Amiri H, Hassanian-Moghaddam H, et al. Favorable results after conservative management of 316 valproate intoxicated patients. J Res Med Sci. 2015;20(7):656. doi:10.4103/1735-1995.166211. PMC4638067.' },
    { num: 10, text: 'Barrueto F. Valproic acid and hyperammonemia. University of Maryland Emergency Medicine Educational Pearls #1139. 15 Jul 2010. https://em.umaryland.edu/educational_pearls/1139/' },
    { num: 11, text: 'Barrueto F. Altered mental status on valproic acid: check an ammonia level. University of Maryland Emergency Medicine Educational Pearls #1825. 23 Aug 2012. https://em.umaryland.edu/educational_pearls/1825/' },
    { num: 12, text: 'Hayes B. Naloxone for non-opioid overdoses? University of Maryland Emergency Medicine Educational Pearls #601. 11 Dec 2008. https://em.umaryland.edu/educational_pearls/601/' },
    { num: 13, text: 'Sztajnkrycer MD. Valproic acid toxicity: overview and management. J Toxicol Clin Toxicol. 2002;40(6):789-801. PMID 12475192. Abstract only; full text not reviewed.' },
];
export const VALPROATE_TOXICITY_NODE_COUNT = VALPROATE_TOXICITY_NODES.length;
