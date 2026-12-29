// myMedKitt: Pulmonary Hypertension, Critically Ill (Pulm/Critical Care).
// First look -> The pump -> Diagnosis and triggers -> Resuscitation (RV triad) -> Airway -> Rescue -> Do no harm and disposition
// Evidence is limited to the sources in CITATIONS. Abstract-only and summary-read sources are labeled in their citation text.
// No vasopressor, inotrope or inhaled vasodilator doses are restated here: none were verified from a primary source for this consult.
// Doses live on the existing pages linked from the nodes (rhf-pressors, rhf-inhaled-vasodilators, calculators).
// Left out for lack of a verified source: see the report that shipped with this consult (ESC/ERS 2022 ICU section 6.3.7.1 and Table 12,
// risk-table values, HFNC in PH, pump model troubleshooting, Flolan/Ventavis/Uptravi/ERA labels, PH-specific CXR and ECG sign lists).
export const PULMONARY_HYPERTENSION_CRITICAL_ACTIONS = [
    { text: 'Never turn off, prime, flush or bolus a home prostacyclin pump line: abrupt interruption can be fatal', nodeId: 'ph-pump-rules' },
    { text: 'Line or pump problem: start a peripheral IV in the arm, attach the pump tubing directly to it, confirm the pump is running, and call the PAH specialist', nodeId: 'ph-line-steps' },
    { text: 'Avoid fluid boluses in decompensated PH; use diuretics if congested', nodeId: 'ph-volume' },
    { text: 'Hypotension: norepinephrine or vasopressin first, MAP above 65 mmHg; the RV does not tolerate low pressure', nodeId: 'ph-pressure' },
    { text: 'Avoid hypoxia, hypercapnia and acidosis: each raises pulmonary vascular resistance', nodeId: 'ph-gas' },
    { text: 'Avoid intubation if possible; if unavoidable use the most experienced operator, a vasopressor infusion, an inhaled vasodilator ready and a hemodynamically neutral induction, with the home infusion kept running', nodeId: 'ph-prep' },
    { text: 'Never give nitrates to a patient on a PDE5 inhibitor (sildenafil, tadalafil) or riociguat, and never combine riociguat with a PDE5 inhibitor', nodeId: 'ph-dnh' },
    { text: 'Involve the PAH specialist early; evaluate every decompensated patient for VA-ECMO candidacy', nodeId: 'ph-ecmo' },
];
export const PULMONARY_HYPERTENSION_NODES = [
    // =====================================================================
    // MODULE 1: FIRST LOOK
    // =====================================================================
    {
        id: 'ph-start',
        type: 'question',
        module: 1,
        title: 'Pulmonary Hypertension: Critically Ill',
        body: `[PH Steps Summary](#/info/ph-summary)

**ALSO SEARCHED AS:** pulmonary hypertension ICU, PAH crisis, decompensated pulmonary hypertension, RV failure in PH, epoprostenol pump stopped, Flolan line broken, Veletri, Remodulin, treprostinil pump, home prostacyclin pump.

**FIRST QUESTION:** is a home infusion pump or line involved? Interruption of an IV prostacyclin infusion can cause rapid cardiovascular collapse, sometimes within minutes [9]. If a pump is involved, fix that first [7].

**WHY THIS CONSULT IS DIFFERENT:** the right ventricle tolerates low pressure poorly [6], and fluids, sedatives and positive-pressure ventilation can each make it worse [2]. The usual shock and respiratory-failure reflexes can harm these patients.

**TOOLS:** [Pump emergency card](#/info/ph-pump-emergency), [Home PH drugs](#/info/ph-home-meds), [Do no harm](#/info/ph-do-no-harm), [RV triad targets](#/info/ph-rv-triad), [Intubation checklist](#/info/ph-intubation-checklist), [Echo interpreter](#/calculator/rv-echo-interpreter).

**CONTEXT:** PH definitions and the five groups are in [PH definitions](#/node/ph-definitions).`,
        options: [
            { label: 'Pump or line problem right now', description: 'Alarm, empty or dislodged line, pump stopped, patient off drug', next: 'ph-pump-id', urgency: 'critical' },
            { label: 'Known PH, sick, pump running or no pump', description: 'Oral or inhaled drugs, or a working infusion', next: 'ph-sick-check', urgency: 'urgent' },
            { label: 'RV failure suspected, PH not known', description: 'Bedside echo, then hunt for the trigger', next: 'ph-pocus' },
            { label: 'Intubation being considered or done', description: 'Airway decision for a PH patient', next: 'ph-airway-q', urgency: 'critical' },
        ],
        citation: [2, 6, 7, 9],
        summary: 'Pump or line problem comes first; otherwise find the RV failure and its trigger, and avoid fluids and intubation if possible.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'right-heart-failure', label: 'Right Heart Failure consult', kind: 'tree' },
        ],
    },
    {
        id: 'ph-sick-check',
        type: 'question',
        module: 1,
        title: 'Immediate Threats',
        body: `**WARNING SIGNS IN PH:** clinical signs of right heart failure, syncope and signs of a low cardiac output state mean the patient needs inpatient work-up at a nearby hospital or PH center [1].

**CHECK NOW:**
- Shock or low output: hypotension, cool extremities, rising lactate (lactate is mandatory in the initial management [2])
- Hypoxia or respiratory failure: acute hypoxemia, hypercapnia and acidosis lead to pulmonary vasoconstriction [6]
- Arrhythmia: sinus tachycardia and atrial fibrillation or flutter are signs of RV stress [2]
- Pump, line or missed-dose problem: see [The pump](#/node/ph-pump-id) [9]

**GOAL TO HOLD:** sources differ on the pressure target (see [Pressure targets](#/node/ph-pressure)); do not let the pressure fall while you work.`,
        options: [
            { label: 'Shock or low output', description: 'Hypotension, poor perfusion, high lactate', next: 'ph-resus', urgency: 'critical' },
            { label: 'Hypoxic or tiring', description: 'Respiratory failure, possible need for a tube', next: 'ph-airway-q', urgency: 'critical' },
            { label: 'Arrhythmia', description: 'Fast AF, flutter or other rhythm trouble', next: 'ph-arrhythmia', urgency: 'urgent' },
            { label: 'Pump or line concern', description: 'Missed dose, alarm or catheter problem', next: 'ph-pump-id', urgency: 'urgent' },
            { label: 'Stable for the moment', description: 'Go to the bedside echo', next: 'ph-pocus' },
        ],
        citation: [1, 2, 6, 9],
        summary: 'Shock, hypoxia, arrhythmia and pump trouble are the immediate threats; syncope and RV failure signs mean admission.',
        safetyLevel: 'critical',
    },
    // =====================================================================
    // MODULE 2: THE PUMP
    // =====================================================================
    {
        id: 'ph-pump-id',
        type: 'question',
        module: 2,
        title: 'The Pump: Which Drug and What Is Wrong?',
        body: `**IDENTIFY THE DRUG** from the pump, the cassette label and the patient's records. The PHA emergency checklist has fields for the PAH specialist and specialty pharmacy contacts, the patient's normal oxygen saturation range and oxygen needs [7].

**INFUSED PROSTACYCLINES:**
- [Epoprostenol](#/drug/epoprostenol) (Flolan, Veletri): half-life no greater than 6 minutes [11]
- [Treprostinil](#/drug/treprostinil) (Remodulin), IV or subcutaneous: terminal half-life about 4 hours [12]

**A LONGER HALF-LIFE DOES NOT MAKE A STOP SAFE.** The treprostinil label also warns to avoid abrupt withdrawal or sudden large dose reductions [12], and the PHA checklist covers Flolan, Veletri and Remodulin alike [7].

**CALL NOW:** involve a PAH specialist as soon as possible [7].

**NOT STATED HERE:** which drug goes in which pump model and pump-specific troubleshooting. No source reviewed verifies them. Do not troubleshoot a pump from this app.`,
        options: [
            { label: 'IV epoprostenol or IV or SC treprostinil', description: 'Learn the rules before touching anything', next: 'ph-pump-rules', urgency: 'critical' },
            { label: 'Oral or inhaled drugs only', description: 'Sildenafil, riociguat, inhaled treprostinil and others', next: 'ph-oral-inhaled' },
            { label: 'Not sure what the pump contains', description: 'Keep it running, read the label, call the PAH specialist', next: 'ph-pump-rules', urgency: 'critical' },
        ],
        citation: [7, 11, 12],
        summary: 'Name the drug, call the PAH specialist, and know that epoprostenol clears in minutes while treprostinil lasts about 4 hours.',
        safetyLevel: 'critical',
    },
    {
        id: 'ph-pump-rules',
        type: 'result',
        module: 2,
        title: 'Pump Rules: Never Stop, Flush, Prime or Bolus',
        body: `**FROM THE PHA EMS AND ED CHECKLIST [7]:**
- Do not turn off the pump. It could be fatal.
- Involve a PAH specialist as soon as possible.
- If there is a problem with the line or pump, start an IV in the patient's arm. When the IV line is in place, attach the pump tubing directly to the IV, and make sure the pump is running. Pump tubing should be connected to as short as possible IV tubing.
- Do not prime or flush the IV line. Do not give a large volume (bolus) of IV fluids. It can worsen heart failure.
- Do not infuse other medication into the PH medication line. Use a second peripheral IV for additional medications or IV fluids.
- Do not change the infusion pump without first talking to the patient's PAH specialist (unless the patient is capable).
- Do not draw blood from the IV.

**WHY:** abrupt withdrawal, including interruptions in drug delivery, can cause rebound pulmonary hypertension [11][12]. Interruption can cause rapid cardiovascular collapse, sometimes within minutes [9]. An inadvertent bolus from a delivery malfunction causes symptoms of excess drug [11]. Do not mix epoprostenol with other drugs or solutions [11].

**EXPECT:** a patient asking for a refill or reporting a device malfunction can be the whole story: be wary of those chief complaints [9].`,
        recommendation: 'Do not turn off, prime, flush or bolus the home prostacyclin line; give every other drug and fluid through a second IV; call the PAH specialist now.',
        confidence: 'definitive',
        citation: [7, 9, 11, 12],
        next: 'ph-line-failure',
        summary: 'Never stop, prime, flush, bolus or piggyback the pump line; second IV for everything else; call the PAH specialist.',
        safetyLevel: 'critical',
    },
    {
        id: 'ph-line-failure',
        type: 'question',
        module: 2,
        title: 'What Is Wrong With the Line or Pump?',
        body: `**TREAT AN INTERRUPTED INFUSION AS DECOMPENSATED RIGHT HEART FAILURE** and restore delivery immediately [9].

Pick the closest picture. If the pump and line are working and the patient is still sick, go on to the bedside echo.`,
        options: [
            { label: 'Catheter dislodged or blocked, or pump not delivering', description: 'Drug is not getting in', next: 'ph-line-steps', urgency: 'critical' },
            { label: 'Fever or drainage at the catheter', description: 'Possible line infection', next: 'ph-line-infection', urgency: 'urgent' },
            { label: 'Pump and line working, patient still sick', description: 'Look for RV failure and its trigger', next: 'ph-pocus' },
        ],
        citation: [9],
        summary: 'Interrupted infusion is decompensated RV failure: restore drug delivery now.',
        safetyLevel: 'critical',
    },
    {
        id: 'ph-line-steps',
        type: 'result',
        module: 2,
        title: 'Line or Pump Failure: Restore Delivery',
        body: `**STEPS (PHA CHECKLIST) [7]:**
1. Start an IV in the patient's arm.
2. Attach the pump tubing directly to that IV, with the shortest possible IV tubing, and make sure the pump is running.
3. Use a second peripheral IV for any other drug or fluid. Do not prime, flush, bolus or draw blood from the pump line.
4. Call the PAH specialist and the specialty pharmacy now. Do not change the pump or the infusion without talking to the PAH specialist first, unless the patient is capable [7].

**IF THE PUMP ITSELF FAILED:** the label says the patient should have access to a backup infusion pump and infusion sets [11], and patients are taught to carry backup supplies [8][10]. Ask the patient or family for them.

**SUBCUTANEOUS TREPROSTINIL:** the PHA checklist writes its emergency statement and its IV steps for intravenous Flolan, Veletri or Remodulin; it gives no steps for a failed subcutaneous site [7]. Do not stop the infusion: abrupt withdrawal can worsen PAH [12]. Ask the patient or family for the backup pump and subcutaneous infusion sets [12] and call the PH specialist now. Whether to re-site the subcutaneous infusion or move to an IV route is the PH specialist's decision [7][12].

**PERIPHERAL IV IS A BRIDGE:** peripheral IV infusion of treprostinil for more than a few hours increases the risk of thrombophlebitis [12]. Plan for central access with the PH team.

**THEN:** treat the patient as decompensated right heart failure [9]: continue with the bedside echo and the RV triad.`,
        recommendation: 'Start an IV in the arm, attach the pump tubing directly to it, confirm the pump is running, and call the PAH specialist; do not change the infusion without their input.',
        confidence: 'definitive',
        citation: [7, 8, 9, 10, 11, 12],
        next: 'ph-pocus',
        summary: 'Peripheral IV in the arm, pump tubing straight onto it, pump running, second IV for all else, PAH specialist on the phone.',
        safetyLevel: 'critical',
    },
    {
        id: 'ph-line-infection',
        type: 'info',
        module: 2,
        title: 'Fever or Drainage at the Catheter',
        body: `**WHAT IT MAY BE:** fever and drainage from the catheter can indicate a sudden, serious line infection [7]. Chronic IV treprostinil carries a risk of bloodstream infection and sepsis, which may be fatal [12]. Sepsis rates with IV epoprostenol were reported at 0.3 infections per patient per year [11]. Sepsis from line infections can be fatal [10].

**KEEP THE DRUG GOING:** do not stop the infusion because the line is infected [7]. In the review of prostacyclin therapies, the existing line is removed promptly once alternative IV access has been achieved [10]. That is a decision to make with the PH team.

**CULTURES:** do not draw blood from the pump line [7]. Take cultures from a separate site (this follows the PHA rule above).

**TREATING SEPSIS:** the sources reviewed do not give an antibiotic choice for PH line infections, so none is stated here. Use the [Sepsis consult](#/tree/sepsis), local policy and the PH team. Remember that sepsis and vasodilation lower blood pressure, which the RV tolerates poorly [6].`,
        citation: [6, 7, 10, 11, 12],
        next: 'ph-pocus',
        summary: 'Fever or drainage may mean line infection; keep the drug running, culture from another site, and involve the PH team.',
        safetyLevel: 'warning',
        calculatorLinks: [{ id: 'sepsis', label: 'Sepsis consult', kind: 'tree' }],
    },
    {
        id: 'ph-oral-inhaled',
        type: 'info',
        module: 2,
        title: 'Oral and Inhaled PH Drugs',
        body: `**KEEP THEM GOING:** all chronic PAH-specific therapies should be continued throughout the intubation process and should not be interrupted [5]. One review states that selexipag should not be discontinued in patients already treated [4].

**TYVASO ([inhaled treprostinil](#/drug/treprostinil)):** if a session is missed or interrupted, the label says to resume as soon as possible at the usual dose. It can cause symptomatic hypotension when systemic pressure is low [15].

**ADEMPAS ([riociguat](#/drug/riociguat)):** if interrupted for 3 days or more, the label says to re-titrate [14]. An admitted patient who has missed doses should have the PH team direct the restart.

**REVATIO ([sildenafil](#/drug/sildenafil)):** has vasodilatory properties that cause mild, transient decreases in blood pressure [13].

**NITRATES AND RELATED DRUGS:** sildenafil and riociguat are contraindicated with nitrates in any form, and riociguat is contraindicated with PDE5 inhibitors [13][14]. See [Do no harm](#/node/ph-dnh).

**NOT STATED HERE:** how to give oral drugs to a patient who cannot swallow, and the labels for selexipag, iloprost and the endothelin receptor antagonists. None of those were verified. Ask the PH center and the pharmacist.

Full list: [Home PH drugs](#/info/ph-home-meds).`,
        citation: [4, 5, 13, 14, 15],
        next: 'ph-pocus',
        summary: 'Keep chronic PH drugs going; sildenafil and riociguat can never be combined with nitrates.',
        safetyLevel: 'warning',
    },
    // =====================================================================
    // MODULE 3: DIAGNOSIS AND TRIGGERS
    // =====================================================================
    {
        id: 'ph-pocus',
        type: 'question',
        module: 3,
        title: 'Bedside Echo: Is It the RV?',
        body: `**LOOK FOR (acute RV failure) [2]:**
- RV to LV end-diastolic diameter ratio above 0.6 is moderate and above 1.0 is severe RV dilation. A ratio above 1 at end-diastole suggests RV dilatation [17]
- D-shaped LV and paradoxical septal wall motion
- TAPSE under 17 mm [2][17]
- McConnell sign: preserved apical RV contraction with akinesia of the mid RV free wall
- Dilated IVC over 21 mm with respiratory variation under 50%
- Jugular venous distension, RV fractional area change under 35%

**60/60 SIGN:** peak systolic TR gradient under 60 mmHg with pulmonary acceleration time under 60 ms is a sign of acute pulmonary hypertension [2]. In chronic PH the RV can generate higher pressures, so its absence does not clear the patient (interpretation, not a sourced statement).

**LIMIT:** an abnormal RV does not say why. Next: labs, ECG and X-ray, then the trigger hunt.

Existing app pages: [POCUS criteria card](#/info/rhf-pocus-criteria), [Pre-intubation RV consult](#/tree/rv-assessment).`,
        options: [
            { label: 'Continue: labs, ECG and X-ray', description: 'Support the echo and find injury', next: 'ph-labs-ecg' },
            { label: 'Remind me how PH is defined', description: 'ESC/ERS 2022 definitions and groups', next: 'ph-definitions' },
        ],
        citation: [2, 17, 19],
        summary: 'RV:LV over 1, D-sign, TAPSE under 17 mm, McConnell sign, plethoric IVC; the 60/60 sign marks acute PH.',
        calculatorLinks: [
            { id: 'rv-echo-interpreter', label: 'RV Echo Interpreter' },
            { id: 'rv-tapse', label: 'RV TAPSE' },
        ],
    },
    {
        id: 'ph-definitions',
        type: 'info',
        module: 3,
        title: 'PH Definitions and Groups (Context)',
        body: `**CONTEXT, NOT A BEDSIDE STEP.** 2022 ESC/ERS hemodynamic definitions (the guideline uses PAWP, pulmonary artery wedge pressure) [1]:
- PH: mean pulmonary artery pressure above 20 mmHg
- Pre-capillary PH: mPAP above 20, PAWP 15 or less, PVR above 2 Wood units
- Isolated post-capillary PH (IpcPH): PAWP above 15, PVR 2 or less
- Combined pre- and post-capillary PH (CpcPH): PAWP above 15, PVR above 2

**FIVE CLINICAL GROUPS [1]:** 1 pulmonary arterial hypertension (PAH); 2 PH with left heart disease; 3 PH with lung disease or hypoxia; 4 PH with pulmonary artery obstructions; 5 PH with unclear or multifactorial mechanisms.

**WHY THE RV FAILS:** a chronically pressure-loaded RV thickens, as shown. An acute event such as infection, arrhythmia or embolism can unbalance that adaptation [2].

**VERIFY:** the definitions above were read from a summary of the guideline table; check against the guideline PDF before teaching them as exact.`,
        images: [
            {
                src: 'images/pulmonary-hypertension/rv-hypertrophy.png',
                alt: 'Two drawings of the heart side by side: a normal heart on the left and a heart with a markedly thickened right ventricular wall on the right',
                caption: 'Normal heart (left) and right ventricular hypertrophy (right). Illustration: Mariana Ruiz Villarreal (LadyofHats), public domain, via Wikimedia Commons.',
            },
        ],
        citation: [1, 2],
        next: 'ph-labs-ecg',
        summary: 'PH is mean PAP above 20 mmHg; five groups; an acute event can tip a thickened RV into failure.',
        skippable: true,
    },
    {
        id: 'ph-labs-ecg',
        type: 'info',
        module: 3,
        title: 'Labs, ECG and Chest X-ray',
        body: `**BLOOD:** natriuretic peptides (BNP or NT-proBNP) are elevated in acute RV failure. Elevated high-sensitivity troponin can reveal myocardial injury from raised RV afterload. Blood lactate is mandatory in the initial management [2].

**ECG:** can show changes of RV dilation, with high specificity but low sensitivity, so a normal tracing does not exclude RV strain [2]. Signs listed: P pulmonale (P wave in lead II above 2.5 mm), right bundle branch block, right axis deviation, S1Q3T3 pattern, sinus tachycardia or atrial fibrillation or flutter [2].

**CHEST X-RAY:** obtain it to look for underlying pulmonary disease contributing to RV dysfunction [2]. The example below shows enlarged central pulmonary arteries in severe PH. It is for pattern recognition only; no list of X-ray signs is stated here because none was verified from a peer-reviewed source.

**THE ECG EXAMPLE** comes from pulmonary embolism, which acutely loads the RV. It is not an ECG of chronic PH.`,
        images: [
            {
                src: 'images/pulmonary-hypertension/ph-cxr.jpg',
                alt: 'Frontal chest radiograph with an arrow on each side pointing to enlarged central pulmonary arteries; the heart is enlarged',
                caption: 'Chest radiograph in severe pulmonary hypertension; arrows mark prominent central pulmonary arteries. Image: Hellerhoff, CC BY-SA 4.0, via Wikimedia Commons.',
            },
            {
                src: 'images/pulmonary-hypertension/rv-strain-ecg.jpg',
                alt: 'Twelve-lead ECG on pink grid paper showing a fast regular rhythm',
                caption: 'ECG in pulmonary embolism: sinus tachycardia about 150 per minute with right bundle branch block, per the source description. An example of acute RV strain, not of chronic PH. Image: Walter Serra, Giuseppe De Iaco, Claudio Reverberi, Tiziano Gherli, CC BY 2.0, via Wikimedia Commons.',
            },
        ],
        citation: [2],
        next: 'ph-triggers',
        summary: 'Natriuretic peptide, troponin and lactate; ECG signs are specific but insensitive; X-ray looks for lung disease.',
    },
    {
        id: 'ph-triggers',
        type: 'question',
        module: 3,
        title: 'What Tipped Them Over?',
        body: `Treating the trigger is part of treatment. The reviews list these as treatable triggers [4]:
- Infection [2][4][5]
- Arrhythmia, including atrial fibrillation or flutter [2][4][5]
- Pulmonary embolism [2][3][4][5]
- Interruption of PH therapy: missed doses, pump or line failure [8][9]
- Volume overload [5]
- Anemia and systemic hypotension [4]
- Hypoxia, acidosis, hypercarbia and positive-pressure ventilation [3][5]
- Disease progression [5]

Choose the closest. You can return here from any step.`,
        options: [
            { label: 'Pump, line or missed doses', description: 'Back to the pump module', next: 'ph-pump-id', urgency: 'urgent' },
            { label: 'Possible pulmonary embolism', description: 'Chest pain, dyspnea, syncope, DVT signs', next: 'ph-pe', urgency: 'urgent' },
            { label: 'Arrhythmia', description: 'AF, flutter or other', next: 'ph-arrhythmia', urgency: 'urgent' },
            { label: 'Infection or sepsis', description: 'Treat the source, then resuscitate the RV', next: 'ph-resus' },
            { label: 'Volume overload, anemia, other or unclear', description: 'Go to the RV triad', next: 'ph-resus' },
        ],
        citation: [2, 3, 4, 5, 8, 9],
        summary: 'Infection, arrhythmia, PE, pump interruption, volume overload, anemia and hypotension are the usual triggers.',
        calculatorLinks: [{ id: 'sepsis', label: 'Sepsis consult', kind: 'tree' }],
    },
    {
        id: 'ph-pe',
        type: 'info',
        module: 3,
        title: 'Pulmonary Embolism as the Trigger',
        body: `**SUSPECT PE WHEN:** chest pain, dyspnea or syncope are present, there are signs of deep vein thrombosis, or D-dimer is raised [2].

**D-DIMER:** a value under 500 ng/mL (500 µg/L) can exclude PE with at least 95% sensitivity at low or intermediate pretest probability, but false positives are common in critical illness [2].

**NEXT:** imaging and treatment follow the PE consult. For high-risk PE, VA-ECMO may be considered in combination with surgical embolectomy [2].

**NOT STATED HERE:** no source reviewed gives PE-specific management in patients with chronic PH. Use the PE consult and your PERT: [Disposition and PERT](#/info/rhf-disposition-pert).`,
        citation: [2],
        next: 'ph-resus',
        summary: 'Suspect PE with chest pain, dyspnea, syncope or DVT signs; D-dimer is unreliable in critical illness.',
        safetyLevel: 'warning',
        calculatorLinks: [
            { id: 'pe-treatment', label: 'PE Treatment consult', kind: 'tree' },
            { id: 'spesi', label: 'sPESI' },
            { id: 'pesi', label: 'PESI' },
            { id: 'bova', label: 'BOVA' },
        ],
    },
    // =====================================================================
    // MODULE 4: RESUSCITATION (THE RV TRIAD)
    // =====================================================================
    {
        id: 'ph-resus',
        type: 'question',
        module: 4,
        title: 'Resuscitation: The RV Triad',
        body: `**IN THIS ORDER:** pressure, volume, contractility, afterload, then oxygen, carbon dioxide and rhythm. Targets on one page: [RV triad](#/info/ph-rv-triad).

**PRESSURE:** norepinephrine or vasopressin first [5]. **VOLUME:** avoid loading, offload if congested [2]. **CONTRACTILITY:** dobutamine or milrinone may be used [5]. **AFTERLOAD:** inhaled pulmonary vasodilators [3][6]. **GAS EXCHANGE:** avoid hypoxia, hypercapnia and acidosis [6].

**PRESSURE TARGETS (sources differ):** MAP above 65 mmHg [5], or systolic above 90 with MAP above 70 [4]. One review states that no guideline gives an optimal blood pressure target in RV failure [3].

**WHY NOT JUST FLUIDS:** volume loading can overdistend the right heart and raise wall tension [2].

Existing app pages: [Right Heart Failure consult](#/tree/right-heart-failure), [Pressor reference card](#/info/rhf-pressors).`,
        options: [
            { label: 'Low blood pressure', description: 'Start with systemic pressure', next: 'ph-pressure', urgency: 'critical' },
            { label: 'Fluids or diuresis question', description: 'Volume strategy', next: 'ph-volume', urgency: 'urgent' },
            { label: 'Low output with pressure restored', description: 'Inotrope choice', next: 'ph-inotrope' },
            { label: 'Afterload: inhaled vasodilator', description: 'Lower PVR', next: 'ph-afterload' },
            { label: 'Hypoxia or high CO2', description: 'Fix the gas exchange', next: 'ph-gas', urgency: 'urgent' },
            { label: 'Rhythm problem', description: 'AF, flutter, other arrhythmia', next: 'ph-arrhythmia', urgency: 'urgent' },
            { label: 'Needs a tube or already intubated', description: 'Airway module', next: 'ph-airway-q', urgency: 'critical' },
        ],
        citation: [2, 3, 4, 5, 6, 19],
        summary: 'Pressure first, then volume, contractility, afterload, gas exchange and rhythm; avoid fluid loading.',
        safetyLevel: 'critical',
    },
    {
        id: 'ph-pressure',
        type: 'result',
        module: 4,
        title: 'RV Failure Pressor: Norepinephrine or Vasopressin First',
        body: `**RV FAILURE PRESSOR CHOICE, SYSTEMIC PRESSURE FIRST.**

**FIRST-LINE:** norepinephrine or vasopressin should be considered as first-line vasopressor in decompensated PH [5]. Norepinephrine can improve systemic hemodynamics and coronary perfusion with minimal effect on PVR [2]. Another review titrates norepinephrine to the MAP that gives the best perfusion pressure with minimal PVR rise [3].

**VASOPRESSIN:** data for vasopressin are lacking in acute RV failure [2].

**TARGET:** MAP above 65 mmHg [5]. Another review aims for systolic above 90 with MAP above 70 [4]. No guideline gives an optimal target [3]; the 65 mmHg target has been used in shock of all types [3].

**DOSES:** not restated here. See the [Pressor reference card](#/info/rhf-pressors) and the [Norepinephrine calculator](#/calculator/norepi-calc) [19].

**FLUIDS ARE NOT THE TREATMENT:** vasopressors and inotropes, rather than fluid boluses, are often required in shock in PH [16].`,
        recommendation: 'Start norepinephrine or vasopressin early for hypotension in decompensated PH, aiming for MAP above 65 mmHg; do not rely on fluid boluses.',
        confidence: 'recommended',
        citation: [2, 3, 4, 5, 16, 19],
        next: 'ph-volume',
        summary: 'Norepinephrine or vasopressin first; MAP above 65 mmHg; vasopressors rather than fluid boluses.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'norepi-calc', label: 'Norepinephrine calculator' },
            { id: 'rhf-pressors', label: 'Pressor reference card', kind: 'info' },
        ],
    },
    {
        id: 'ph-volume',
        type: 'result',
        module: 4,
        title: 'Volume: Avoid Boluses, Offload If Congested',
        body: `**DEFAULT:** avoid fluid boluses. In most patients fluid administration may be harmful and should be considered with the utmost caution [2]. Volume loading can overdistend the right heart and raise wall tension [2]. For a patient on a home pump, the PHA checklist says not to give a large volume (bolus) of IV fluids because it can worsen heart failure [7]. Fluid management is challenging in PAH with acute right heart failure [4].

**EARLY STEWARDSHIP:** one review advises intravenous fluid stewardship early in the course [3].

**WHEN CONGESTED:** diuretics may be indicated in patients with RV failure who have signs of venous congestion [2]. In severe acute RV failure, one review aims for urine output of 100 to 150 mL per hour [3]. Epoprostenol can add to the blood-pressure effect of diuretics [11], so watch the pressure.

**DO NOT CONFUSE:** the guideline's rapid 500 mL saline challenge is a diagnostic maneuver during right heart catheterization, not ED resuscitation, and the guideline says there are insufficient data on the response to fluid challenge in PAH [1].`,
        recommendation: 'Avoid fluid boluses in decompensated PH; use diuretics if there are signs of venous congestion, and watch the blood pressure.',
        confidence: 'recommended',
        citation: [1, 2, 3, 4, 7, 11],
        next: 'ph-inotrope',
        summary: 'No fluid boluses; diuretics if congested; the 500 mL challenge is a cath-lab test, not ED treatment.',
        safetyLevel: 'critical',
    },
    {
        id: 'ph-inotrope',
        type: 'info',
        module: 4,
        title: 'Contractility: Dobutamine or Milrinone',
        body: `**OPTIONS:** dobutamine, phosphodiesterase-III inhibitors (milrinone) and levosimendan may improve RV contractility. No data support differences among inotropes in RV dysfunction [2]. Dobutamine and milrinone may be used to stabilize decompensated PH [5].

**THE CATCH:** both have systemic vasodilatory effects [5], so restore pressure first and watch for hypotension.

**DOBUTAMINE:** improves contractility with minimal impact on PVR [3].

**MILRINONE:** one review reports it is preferred in patients with high PVR and without systemic hypotension [3].

**DOSES:** not restated here. See the [Pressor reference card](#/info/rhf-pressors) and the [Dobutamine calculator](#/calculator/dobutamine-calc) [19].`,
        citation: [2, 3, 5, 19],
        next: 'ph-afterload',
        summary: 'Dobutamine or milrinone may help low output; both can drop systemic pressure, so restore pressure first.',
        calculatorLinks: [
            { id: 'dobutamine-calc', label: 'Dobutamine calculator' },
            { id: 'rhf-pressors', label: 'Pressor reference card', kind: 'info' },
        ],
    },
    {
        id: 'ph-afterload',
        type: 'info',
        module: 4,
        title: 'Afterload: Inhaled Pulmonary Vasodilators',
        body: `**WHAT:** selective pulmonary vasodilators such as inhaled nitric oxide and prostacyclin analogs allow PVR reduction [3]. For intubation, the ED airway review names inhaled nitric oxide or epoprostenol [6].

**DOSES:** not restated here. Use the [Inhaled Vasodilators page](#/info/rhf-inhaled-vasodilators) [19].

**DO NOT ADJUST THE HOME INFUSION YOURSELF:** do not change the infusion pump without first talking to the PAH specialist [7].

**CHECK BEFORE GIVING NITRIC OXIDE:** the riociguat label contraindicates nitrates or nitric oxide donors in any form [14]. Whether that covers inhaled nitric oxide was not verified here. Ask the PH center or the pharmacist if the patient takes riociguat.`,
        citation: [3, 6, 7, 14, 19],
        next: 'ph-gas',
        summary: 'Inhaled nitric oxide or inhaled epoprostenol lowers PVR; check riociguat before nitric oxide.',
        safetyLevel: 'warning',
        calculatorLinks: [{ id: 'rhf-inhaled-vasodilators', label: 'Inhaled Vasodilators', kind: 'info' }],
    },
    {
        id: 'ph-gas',
        type: 'result',
        module: 4,
        title: 'Avoid Hypoxia, Hypercapnia and Acidosis',
        body: `**WHY:** acute hypoxemia, hypercapnia and acidosis lead to pulmonary vasoconstriction [6]. Positive pressure ventilation can elevate PVR, and PEEP extends the effect through the respiratory cycle [2]. Common causes of afterload dysfunction include pulmonary embolism, hypoxia, acidosis and positive-pressure ventilation [3].

**DO:** correct acidosis, hypoxia and hypercapnia by optimizing ventilation [3]. Permissive hypercarbia should be avoided because it can increase PVR and RV afterload [5]. In the ARDS discussion of one consensus statement, the aim is to avoid significant hypercarbia (PaCO2 under 60 mmHg) [2].

**NONINVASIVE FIRST:** trial and titrate noninvasive ventilation with aggressive medical management [6]. High-flow nasal cannula in PH was not verified in the sources reviewed and is not stated here.

**TUBE:** see [Airway](#/node/ph-airway-q).`,
        recommendation: 'Keep oxygenation adequate and avoid hypercapnia and acidosis; use noninvasive ventilation with aggressive medical management before intubating.',
        confidence: 'recommended',
        citation: [2, 3, 5, 6],
        next: 'ph-airway-q',
        summary: 'Hypoxia, hypercapnia and acidosis each raise PVR; avoid permissive hypercapnia.',
        safetyLevel: 'critical',
    },
    {
        id: 'ph-arrhythmia',
        type: 'info',
        module: 4,
        title: 'Arrhythmia',
        body: `**WHY IT MATTERS:** arrhythmia is a common trigger of decompensation [2][4][5], and sinus tachycardia or atrial fibrillation and flutter are listed as signs of RV stress [2].

**IN ONE ICU REVIEW:** direct current cardioversion is the preferred initial treatment, and amiodarone is recommended as the first-line antiarrhythmic [3]. The context beyond those sentences was not checked.

**CAUTION WITH RATE-CONTROL DRUGS:** beta-blockers and calcium channel blockers are less studied in PAH and should be used in well-defined scenarios [4]. Sedatives drop systemic pressure, which the RV tolerates poorly [6]; that applies to procedural sedation for cardioversion too: [Airway](#/node/ph-prep).

**NEXT:** treat the trigger, keep the home PH infusion running, and call the PH team.`,
        citation: [2, 3, 4, 5, 6],
        next: 'ph-airway-q',
        summary: 'Arrhythmia is a trigger; cardioversion is the preferred first step in one review; avoid beta-blockers and CCBs casually.',
        safetyLevel: 'warning',
    },
    // =====================================================================
    // MODULE 5: AIRWAY
    // =====================================================================
    {
        id: 'ph-airway-q',
        type: 'question',
        module: 5,
        title: 'Airway: Avoid Intubation If You Can',
        body: `**AVOID IF POSSIBLE:** intubation should be avoided when possible because many sedative agents may exacerbate hemodynamic instability [2]. Hypoxemia and hypercapnia can worsen right-sided function [16]. In high-risk PE, mechanical ventilation was associated with a three-fold higher risk of mortality [2]. That figure is from PE, not PH in general.

**TRY FIRST:** trial and titrate noninvasive ventilation, along with aggressive medical management [6].

**IF IT MUST BE DONE:** [Intubation checklist](#/info/ph-intubation-checklist).

Existing app pages: [Pre-intubation RV consult](#/tree/rv-assessment), [HOP Killers](#/tree/hop-killers), [Farkas RSI card](#/info/rhf-farkas-rsi).`,
        options: [
            { label: 'Can try to avoid a tube', description: 'Noninvasive ventilation and aggressive medical therapy', next: 'ph-avoid' },
            { label: 'Intubation needed', description: 'Prepare before induction', next: 'ph-prep', urgency: 'critical' },
            { label: 'Already intubated', description: 'Ventilator settings and what to protect', next: 'ph-vent', urgency: 'urgent' },
        ],
        citation: [2, 6, 16],
        summary: 'Intubation can trigger collapse in PH; try noninvasive support and medical therapy first.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'hop-rv-failure-intubation', label: 'HOP RV Failure Intubation' },
            { id: 'rv-risk-assessment', label: 'RV Risk Assessment' },
        ],
    },
    {
        id: 'ph-avoid',
        type: 'question',
        module: 5,
        title: 'Trying to Avoid the Tube',
        body: `**NONINVASIVE VENTILATION:** trial and titrate it, along with aggressive medical management [6]. Preoxygenate using noninvasive ventilation in a head-elevated position if the patient's condition allows [6].

**IF A TUBE LATER BECOMES NECESSARY:** awake intubation with topical anesthetics can preserve respiratory drive [6].

**WHILE YOU TRY:** keep every PH therapy running [5], and work through the [RV triad](#/node/ph-resus).

**REASSESS OFTEN.** Failure to improve means the airway plan must be made now, not at the moment of arrest.`,
        options: [
            { label: 'Improving', description: 'Move on to disposition', next: 'ph-dispo' },
            { label: 'Failing or tiring', description: 'Prepare to intubate', next: 'ph-prep', urgency: 'critical' },
        ],
        citation: [5, 6],
        summary: 'Noninvasive ventilation plus aggressive medical care; awake intubation preserves drive if a tube is needed.',
        safetyLevel: 'warning',
    },
    {
        id: 'ph-prep',
        type: 'result',
        module: 5,
        title: 'If You Must Intubate: Prepare First',
        body: `**WHO:** the most experienced operator available. One review states intubation of acute RV failure should preferably be done by an intensivist [3].

**BEFORE INDUCTION:**
- Home infusion: keep every chronic PAH therapy running through intubation [5]; give drugs through a second IV, not the pump line [7]
- Pressure: have a vasopressor infusion ready. The ED airway review states that bolus or push-dose vasopressors risk dosing errors and lack a proven benefit over vasopressor infusions [6]. Hypotension is poorly tolerated by the right ventricle [6]
- Inhaled vasodilator: have inhaled nitric oxide or inhaled epoprostenol ready [6]; doses on the [Inhaled Vasodilators page](#/info/rhf-inhaled-vasodilators)
- Preoxygenate with noninvasive ventilation, head elevated, if the patient's condition allows [6]
- Awake intubation with topical anesthesia can preserve respiratory drive [6]

**INDUCTION AGENT:** use hemodynamically neutral agents [6]. Etomidate and ketamine are commonly promoted as first-line agents in decompensated PH [5]. Propofol can lower contractility and SVR [3]. No source reviewed shows that one agent is proven superior in PH.

**WHY SO CAREFUL:** postintubation cardiac arrest is reported in as many as 1 in 25 ED intubations (general ED data, not PH-specific) [6].

**AFTER:** [Ventilator settings](#/node/ph-vent).`,
        recommendation: 'If intubation cannot be avoided: most experienced operator, vasopressor infusion and inhaled vasodilator ready, home infusion kept running, hemodynamically neutral induction, then low-PEEP lung-protective ventilation.',
        confidence: 'recommended',
        citation: [3, 5, 6, 7],
        next: 'ph-vent',
        summary: 'Experienced operator, pressor infusion and inhaled vasodilator ready, pump running, neutral induction.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'rhf-farkas-rsi', label: 'Farkas RSI card', kind: 'info' },
            { id: 'rv-assessment', label: 'Pre-intubation RV consult', kind: 'tree' },
        ],
    },
    {
        id: 'ph-vent',
        type: 'info',
        module: 5,
        title: 'Ventilator Settings in PH',
        body: `**WHY:** positive pressure ventilation causes increased intrathoracic pressure [5] and can elevate PVR; PEEP extends that effect throughout the respiratory cycle [2]. With high PEEP, alveolar distention may occur [3].

**SETTINGS:** low PEEP and low tidal volume to reduce plateau pressures [5][6]. Protective ventilation with low tidal volumes (6 mL/kg) is described for ARDS [2]. One review gives PEEP of 10 cmH2O or less in PAH with ARDS; that cutoff comes from a single review [4].

**CARBON DIOXIDE:** avoid permissive hypercarbia [5]; one statement aims for PaCO2 under 60 mmHg in ARDS [2].

**KEEP:** the home PAH infusion running [5], pressure supported, and an inhaled vasodilator available [3][6].`,
        citation: [2, 3, 4, 5, 6],
        next: 'ph-refractory',
        summary: 'Low PEEP and low tidal volume, avoid hypercapnia, keep the PH infusion running.',
        safetyLevel: 'warning',
    },
    // =====================================================================
    // MODULE 6: RESCUE
    // =====================================================================
    {
        id: 'ph-refractory',
        type: 'question',
        module: 6,
        title: 'Not Responding? Rescue and the PH Center',
        body: `**THE EVIDENCE IS THIN:** there is a paucity of data to guide the care of acute right heart failure in PAH [18]. The ESC/ERS 2022 section on ICU management and its recommendation table could not be read for this consult, so nothing is attributed to it.

**WHAT THE REVIEWS SAY:**
- All patients should be evaluated for candidacy for VA-ECMO [5]
- Mechanical support (ECMO) is listed as an option for non-responders [4]
- Early consultation with a PH specialist and transfer to a tertiary center [16]

Stay with the patient while the calls are made: continue pressure, no fluid boluses, and the home infusion.`,
        options: [
            { label: 'Not improving, or shock or hypoxemia persists', description: 'Evaluate for VA-ECMO now', next: 'ph-ecmo', urgency: 'critical' },
            { label: 'Improving but still sick', description: 'PH center and transfer', next: 'ph-transfer', urgency: 'urgent' },
            { label: 'Stable', description: 'Disposition', next: 'ph-dispo' },
        ],
        citation: [4, 5, 16, 18],
        summary: 'Evidence is thin; evaluate for ECMO candidacy and involve the PH center early.',
        safetyLevel: 'critical',
    },
    {
        id: 'ph-ecmo',
        type: 'result',
        module: 6,
        title: 'VA-ECMO Candidacy',
        body: `**EVALUATE EARLY:** all patients with decompensated PH should be evaluated for candidacy for veno-arterial ECMO [5]. One ICU review calls ECMO the mechanical support of choice in most cases of RV failure; its context was not verified [3]. Tilea lists ECMO (veno-venous or veno-arterial) for non-responders [4]. For high-risk PE, VA-ECMO may be considered with surgical embolectomy [2].

**SOURCES DO NOT GIVE:** numeric criteria for when to cannulate. None were verified.

**NEXT:** the [ECMO consult](#/tree/ecmo) and the [Cardiogenic Shock consult](#/tree/cardiogenic-shock). Call the PH center in parallel [16].`,
        recommendation: 'Evaluate every decompensated PH patient for VA-ECMO candidacy early, and call the ECMO team and PH center in parallel.',
        confidence: 'consider',
        citation: [2, 3, 4, 5, 16],
        next: 'ph-transfer',
        summary: 'Evaluate for VA-ECMO early; no verified numeric cannulation criteria.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'ecmo', label: 'ECMO consult', kind: 'tree' },
            { id: 'cardiogenic-shock', label: 'Cardiogenic Shock consult', kind: 'tree' },
        ],
    },
    {
        id: 'ph-transfer',
        type: 'result',
        module: 6,
        title: 'PH Specialist and Transfer',
        body: `**CALL EARLY:** involve a PAH specialist as soon as possible [7]. Early consultation with a PH specialist and transfer to a tertiary center are recommended for these patients [16].

**ESC/ERS WARNING SIGNS:** clinical signs of RV failure, syncope and signs of a low cardiac output state mean the patient must be managed as an inpatient at a nearby hospital or PH center for initial work-up [1].

**GIVE THE RECEIVING TEAM:** the drug, the pump, the last dose time, any interruption, current pressors and ventilator settings. A backup pump and infusion sets should be available to the patient [11].

**KEEP RUNNING THROUGH TRANSPORT:** the home infusion, with the same rules as in the pump module [7][9].

See also [Disposition and PERT](#/info/rhf-disposition-pert).`,
        recommendation: 'Involve the PAH specialist now and arrange ICU care, with transfer to a PH center when the patient has RV failure, syncope or low-output signs.',
        confidence: 'recommended',
        citation: [1, 7, 9, 11, 16],
        next: 'ph-dnh',
        summary: 'Early PH specialist input and transfer; keep the infusion running in transit.',
        safetyLevel: 'warning',
    },
    // =====================================================================
    // MODULE 7: DO NO HARM AND DISPOSITION
    // =====================================================================
    {
        id: 'ph-dnh',
        type: 'info',
        module: 7,
        title: 'Do No Harm: The List',
        body: `**1 PUMP:** do not turn off, prime, flush, bolus or piggyback the prostacyclin line. Abrupt withdrawal can be fatal [7][11][12].

**2 FLUIDS:** no large boluses; fluid may be harmful and needs the utmost caution [2][7][16].

**3 HYPOTENSION:** the RV poorly tolerates low pressure. Choose hemodynamically neutral induction agents; propofol lowers contractility and SVR [3][6].

**4 SYSTEMIC VASODILATORS:** milrinone and dobutamine have systemic vasodilatory effects [5], and milrinone is preferred without systemic hypotension [3]. No source states a rule against other systemic vasodilators; this follows from the pressure statements. Treat any pressure-lowering drug as a risk.

**5 GAS EXCHANGE:** avoid hypoxia, hypercapnia and acidosis [3][5][6].

**6 VENTILATOR:** avoid high PEEP and permissive hypercarbia [2][3][5][6].

**7 NITRATES AND CGMP DRUGS:** nitrates in any form are contraindicated with sildenafil [13]. Riociguat is contraindicated with nitrates or nitric oxide donors and with PDE5 inhibitors [14]. Tadalafil is also a PDE5 inhibitor used in PAH [14]; its label was not reviewed, so apply the same rule.

**8 BETA-BLOCKERS AND CCBs:** less studied in PAH; use only in well-defined scenarios [4].

**9 INTUBATION:** avoid when possible [2][16]. If unavoidable, prepare first: [Prepare](#/node/ph-prep).

**10 STOPPING THERAPY:** keep chronic PAH therapies going; one review says selexipag should not be discontinued in treated patients [4][5]. Do not draw blood from or infuse other drugs into the pump line [7].`,
        citation: [2, 3, 4, 5, 6, 7, 11, 12, 13, 14, 16],
        next: 'ph-dispo',
        summary: 'Ten rows: pump, fluids, hypotension, vasodilators, gas exchange, ventilator, nitrates, beta-blockers, intubation, stopping therapy.',
        safetyLevel: 'critical',
    },
    {
        id: 'ph-dispo',
        type: 'result',
        module: 7,
        title: 'Disposition',
        body: `**ADMIT:** patients with clinical signs of RV failure, syncope or low cardiac output need inpatient work-up at a hospital or PH center [1]. A patient whose pump was interrupted is treated as decompensated right heart failure [9].

**ICU:** shock, hypoxemia, need for pressors or inotropes, arrhythmia with instability, or a pump problem that is not fully fixed. These are bedside judgments built from the sources above; the ESC/ERS ICU criteria were not read.

**HANDOFF:** drug, pump, last dose, interruptions, backup supplies, PH center and specialty pharmacy contacts [7].

**BEFORE LEAVING THE ED:** the PAH specialist has been called [7], the infusion is running without interruption [9], and no nitrate has been given to a patient on sildenafil or riociguat [13][14].

See also [Disposition and PERT](#/info/rhf-disposition-pert).`,
        recommendation: 'Admit patients with RV failure signs, syncope, low output or any pump interruption, with PAH specialist input and an uninterrupted infusion.',
        confidence: 'recommended',
        citation: [1, 7, 9, 13, 14],
        summary: 'Admit RV failure, syncope, low output or pump interruption; call the PAH specialist; keep the infusion running.',
        safetyLevel: 'warning',
    },
];
export const PULMONARY_HYPERTENSION_MODULE_LABELS = [
    'First Look',
    'The Pump',
    'Diagnosis and Triggers',
    'Resuscitation',
    'Airway',
    'Rescue',
    'Do No Harm and Dispo',
];
export const PULMONARY_HYPERTENSION_CITATIONS = [
    { num: 1, text: 'Humbert M, Kovacs G, Hoeper MM, et al. 2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension. Eur Heart J. 2022;43(38):3618-3731. PMID 36017548. doi:10.1093/eurheartj/ehac237. Definitions, groups and warning signs read through a summarized fetch of the open-access page; wording not checked against the PDF. Section 6.3.7.1 (ICU management) and Recommendation Table 12 were not retrievable and are not used.' },
    { num: 2, text: 'Arrigo M, Price S, Harjola VP, et al. Diagnosis and treatment of right ventricular failure secondary to acutely increased right ventricular afterload (acute cor pulmonale): a clinical consensus statement of the Association for Acute CardioVascular Care of the ESC. Eur Heart J Acute Cardiovasc Care. 2024;13(3):304-312. PMID 38135288. PMC10927027. First 100k of 129k characters read (summarized fetch).' },
    { num: 3, text: 'Dodi AE, Jacobs M. Acute right ventricular failure in the medical ICU. Lung. 2025;203(1):107. PMID 41359196. PMC12686036. First 100k of 235k characters read (summarized fetch). Quotes are short extracts; some context was not captured.' },
    { num: 4, text: 'Tilea I, Varga A, Georgescu AM, Grigorescu BL. Critical care management of decompensated right heart failure in pulmonary arterial hypertension patients: an ongoing approach. J Crit Care Med (Targu Mures). 2021;7(3):170-183. PMID 34722920. PMC8519386. First 100k of 123k characters read. Its dose table was not used.' },
    { num: 5, text: 'Vahdatpour CA, Ryan JJ, Zimmerman JM, MacCormick SJ, Palevsky HI, Alnuaimat H, Ataya A. Advanced airway management and respiratory care in decompensated pulmonary hypertension. Heart Fail Rev. 2022;27(5):1807-1817. PMID 34476657. PMC8412384. First 100k of 104.5k characters read.' },
    { num: 6, text: 'Lentz S, Grossman A, Koyfman A, Long B. High-risk airway management in the emergency department. Part I: diseases and approaches. J Emerg Med. 2020;59(1):84-95. PMID 32563613. PMC7214321. First 100k of 143k characters read.' },
    { num: 7, text: 'Pulmonary Hypertension Association. Information for EMS and Emergency Department Professionals (PH emergency checklist for patients on Flolan, Veletri or Remodulin). PHA Empowered Patient toolkit, modified 2023-09-20. Text extracted from the PDF. Grey literature, no PMID.' },
    { num: 8, text: 'Liu J. Tips on managing infused prostacyclin therapies. Vera Moulton Wall Center for Pulmonary Vascular Disease, Stanford Medicine; Summer 2016. https://med.stanford.edu/wallcenter/patient-resources/articles-external-and-videos/infused-prostacyclin-tips.html. Patient-facing web article, grey literature.' },
    { num: 9, text: 'Sutherland M. Interruption of IV prostacyclin therapy can be rapidly fatal. UMEM Educational Pearls, University of Maryland School of Medicine; 2019-06-04. https://medschool.umaryland.edu/em/cme/umem-educational-pearls/?id=3610. Web page read through a summarized fetch.' },
    { num: 10, text: 'Farber HW, Gin-Sing W. Practical considerations for therapies targeting the prostacyclin pathway. Eur Respir Rev. 2016;25(142):418-430. PMID 27903664. PMC9487556. First 100k of 131k characters read. Its treprostinil half-life figures (34 and 85 minutes) are not used; the FDA label figure is.' },
    { num: 11, text: 'VELETRI (epoprostenol) prescribing information, Actelion/Janssen. DailyMed setid df502787-46ec-4dd1-a2c0-be90f6d95a5d, label version Nov 30, 2022. Quoted passages read in full. The FLOLAN label was not retrieved; Veletri covers the same molecule.' },
    { num: 12, text: 'REMODULIN (treprostinil) prescribing information, United Therapeutics. DailyMed setid 6c80bb38-e8db-4138-9f0d-dbbf9c673185, label version Jul 20, 2026. Quoted passages read in full.' },
    { num: 13, text: 'REVATIO (sildenafil) prescribing information, Pfizer/Viatris. DailyMed setid f158fe10-d5dc-4432-b2c9-fc665401291b, label version 2026-06-23. First 100k of 268k characters read.' },
    { num: 14, text: 'ADEMPAS (riociguat) prescribing information, Bayer. DailyMed setid 7b57509a-3d5d-41d4-8fed-1471e26372a3, label version 2026-08-19. First 100k of 280k characters read. Whether the nitric oxide donor contraindication covers inhaled nitric oxide was not checked.' },
    { num: 15, text: 'TYVASO (treprostinil inhalation) prescribing information, United Therapeutics. DailyMed setid cbc31ab1-a80f-4b50-a3b1-39910b0fb609, label version 2026-04-20. Quoted passages read.' },
    { num: 16, text: 'Wilcox SR, Kabrhel C, Channick RN. Pulmonary hypertension and right ventricular failure in emergency medicine. Ann Emerg Med. 2015;66(6):619-628. PMID 26342901. doi:10.1016/j.annemergmed.2015.07.525. Abstract only; full text not reviewed.' },
    { num: 17, text: 'Zaidi A, Knight DS, Augustine DX, et al; Education Committee of the British Society of Echocardiography. Echocardiographic assessment of the right heart in adults: a practical guideline from the British Society of Echocardiography. Echo Res Pract. 2020;7(1):G19-G41. PMID 32105053. PMC7077526. First 100k of 178k characters read.' },
    { num: 18, text: 'Hoeper MM, Granton J. Intensive care unit management of patients with severe pulmonary hypertension and right heart failure. Am J Respir Crit Care Med. 2011;184(10):1114-1124. PMID 21700906. doi:10.1164/rccm.201104-0662CI. Abstract only; full text not reviewed.' },
    { num: 19, text: 'myMedKitt Right Heart Failure consult and its reference cards (Pressor/Inotrope card, Inhaled Pulmonary Vasodilators card) and Pre-intubation RV Assessment consult. Dosing lives there and is not restated in this consult.' },
];
export const PULMONARY_HYPERTENSION_NODE_COUNT = PULMONARY_HYPERTENSION_NODES.length;
