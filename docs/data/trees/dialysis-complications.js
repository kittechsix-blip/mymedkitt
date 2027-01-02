// myMedKitt: Dialysis Complications
// The patient sent from dialysis during or right after a run.
// Missed dialysis, access hemorrhage and peritoneal dialysis belong to hd-emergencies, bleeding-av-fistula and peritoneal-dialysis.
export const DIALYSIS_COMPLICATIONS_CRITICAL_ACTIONS = [
    { text: 'Air, hemolysis or dialyzer reaction: stop the pump, clamp, do not return the blood', nodeId: 'dial-circuit' },
    { text: 'Seizure or confusion: glucose first, then non-contrast head CT', nodeId: 'dial-neuro' },
    { text: 'Low BP: bedside echo before blaming fluid removal', nodeId: 'dial-hypotension' },
    { text: 'Potassium drawn right after dialysis: repeat before replacing', nodeId: 'dial-potassium' },
    { text: 'Bleeding access: one gloved finger on the hole', nodeId: 'dial-bleed' },
];
export const DIALYSIS_COMPLICATIONS_NODES = [
    // ---------------------------------------------------------------- 1 Arrival
    {
        id: 'dial-start',
        type: 'question',
        module: 1,
        title: 'Why did dialysis send them?',
        body: `[Dialysis Complications Steps Summary](#/info/dialysis-complications-steps)

**First actions**

• Cardiac monitor
• Glucose
• 12-lead ECG
• Potassium
• Look at the access
• Dialysis catheter: clamped and capped?
• Temperature
• Keep the BP cuff and needles off the access arm

[What to ask the dialysis unit](#/node/dial-call)

[All pictures](#/node/dial-images)

**Go elsewhere**

• Missed dialysis, hyperkalemia, overload or uremia: [Hemodialysis Emergencies](#/tree/hd-emergencies)
• Peritoneal dialysis: [Peritoneal Dialysis Complications](#/tree/peritoneal-dialysis)`,
        options: [
            { label: 'Cardiac arrest', next: 'dial-arrest', urgency: 'critical' },
            { label: 'Seizure, headache or confusion', next: 'dial-neuro', urgency: 'urgent' },
            { label: 'Low BP or syncope', next: 'dial-hypotension', urgency: 'urgent' },
            { label: 'Chest pain or dyspnea', next: 'dial-chest' },
            { label: 'Reaction, air or dark blood during the run', next: 'dial-circuit', urgency: 'urgent' },
            { label: 'Bleeding access', next: 'dial-bleed', urgency: 'urgent' },
            { label: 'Fever or rigors', next: 'dial-fever' },
            { label: 'Weakness, palpitations or potassium', next: 'dial-potassium' },
            { label: 'Hand, arm or catheter problem', next: 'dial-access' },
            { label: 'Cramps', next: 'dial-cramps' },
        ],
        summary: 'Monitor, glucose, ECG, potassium and look at the access',
    },
    {
        id: 'dial-call',
        type: 'info',
        module: 1,
        title: 'Call the Dialysis Unit',
        body: `| Ask | Why |
|---|---|
| First session, or missed sessions? | Disequilibrium risk |
| Minutes completed | How much treatment was given |
| BUN before and after | Size of the urea fall |
| Fluid removed against dry weight | Cause of low BP |
| BP trend during the run | When the fall began |
| Heparin dose and time | Protamine and thrombolysis decisions |
| Blood returned or discarded | Air, hemolysis or reaction |
| Dialyzer and dialysate potassium | Reaction and potassium |
| Access type | Bleeding and infection |
| Time symptoms began | Early or late in the run |`,
        summary: 'Get heparin time, BUN before and after, fluid removed and whether blood was returned',
    },
    // ---------------------------------------------------------------- 2 Brain
    {
        id: 'dial-neuro',
        type: 'question',
        module: 2,
        title: 'Seizure, Headache or Confusion',
        body: `**Now**

1. Glucose first
2. Airway
3. Treat the seizure: [Seizure drugs on dialysis](#/node/dial-seizure)
4. Non-contrast head CT

Disequilibrium is a diagnosis of exclusion. [1]`,
        citation: [1],
        options: [
            { label: 'Blood on CT', next: 'dial-ich', urgency: 'critical' },
            { label: 'Focal deficit', next: 'dial-stroke', urgency: 'critical' },
            { label: 'First or restarted dialysis, large BUN fall, no other cause', next: 'dial-dds', urgency: 'urgent' },
            { label: 'None of these', next: 'dial-neuro-other' },
        ],
        summary: 'Glucose first, protect the airway, stop the seizure, then CT the head',
    },
    {
        id: 'dial-dds',
        type: 'result',
        module: 2,
        title: 'Dialysis Disequilibrium Syndrome',
        body: `**Mechanism:** urea clears from blood faster than from brain, so water moves into brain. [1]

**Timing:** during or toward the end of the run, and can be delayed to 24 hours. It lasts hours; full recovery may take days. [2]

**Risk:** first session, BUN over 175 mg/dL, extremes of age, existing neurologic disease. [3]

**CT:** effaced sulci and CSF spaces, blurred gray-white junction. [3] A normal CT does not exclude it. [51]

**Worked example:** BUN 192 to 64 mg/dL in 4 hours is a 67% fall, about 46 mOsm/kg from urea alone (128 / 2.8). [Urea drop calculator](#/calculator/dial-urea-drop)

**Published doses: NO VALIDATED DOSE EXISTS.** Case reports only.

| Report | What was given |
|---|---|
| Patel 2024 [3] | 3% saline 250 mL at 50 mL/h |
| Liu 2022 [4] | 20% mannitol 150 mL; 75 mL every 4 hours; later 3% saline 300 mL |

Mannitol is contraindicated in anuria per its label. [5]

**Signs of herniation:** [Brain Herniation Syndromes](#/tree/brain-herniation) and [Hypertonic saline](#/drug/hypertonic-saline/herniation).

[Next dialysis session](#/node/dial-dds-next)`,
        recommendation: 'Stop dialysis and give supportive care. Diagnose only after other causes are excluded. [1] ICU if seizure or altered mental status (clinical judgement).',
        citation: [1, 2, 3, 4, 5, 51],
        confidence: 'recommended',
        safetyLevel: 'critical',
        images: [
            { src: 'images/dialysis-complications/dds-ct-edema.jpg', alt: 'Two axial head CT slices with small ventricles, no visible sulci and a blurred gray-white border', caption: 'Diffuse brain edema after urgent dialysis. The sulci are gone, the ventricles are small and the gray-white border is blurred. Image: Rodriguez Lopez AF et al., Cureus 2025, CC BY 4.0, cropped to panels B and C.', note: 'Fatal case treated as presumed disequilibrium. BUN was 116 mg/dL before dialysis and fell 57%, with a rapid bicarbonate rise. The authors note that most fatal cases start above 150 mg/dL.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12408115/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', belowDetails: true },
            { src: 'images/dialysis-complications/dds-mri-herniation.jpg', alt: 'Brain MRI: axial slice with effaced sulci at the arrowhead, and sagittal slice with the cerebellar tonsils pushed down at the arrow', caption: 'Same patient. B: sulci effaced (arrowhead). C: mild transtentorial and cerebellar tonsillar herniation (arrow). Image: Rodriguez Lopez AF et al., Cureus 2025, CC BY 4.0, cropped to panels B and C.', note: 'This MRI also showed global brain infarction, so not every change here is from disequilibrium alone.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12408115/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', belowDetails: true },
            { src: 'images/dialysis-complications/normal-ct-after-dialysis.jpg', alt: 'Normal axial head CT with visible sulci and normal ventricles', caption: 'Normal head CT in suspected disequilibrium. This patient had a headache, then a seizure about 15 minutes after her first dialysis. A normal CT does not rule out disequilibrium. Image: Challawar R et al., Cureus 2026, CC BY 4.0, cropped.', note: '36-year-old, BUN 162 mg/dL before dialysis. Calcium was also critically low (4.9 mg/dL), another possible cause of the seizure. EEG was unremarkable.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13353180/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', belowDetails: true },
            { src: 'images/dialysis-complications/osmotic-gradient.svg', alt: 'Before dialysis, urea is equal in blood and brain. After rapid dialysis, blood urea is low, brain urea is still high, water moves into the brain and the sulci narrow', caption: 'Dialysis clears urea from blood faster than from brain. Water follows the urea left behind and the brain swells. Example: BUN 192 to 64 mg/dL is a 67% fall, about 46 mOsm/kg. Illustration: Kittech Six.', belowDetails: true },
        ],
    },
    {
        id: 'dial-dds-next',
        type: 'info',
        module: 2,
        title: 'Next Dialysis Session',
        body: `Plan with nephrology.

| Setting | Target |
|---|---|
| Starting dialysis, urea reduction [6] | About 40% over 2 hours |
| Children, urea reduction [7] | 20 to 30% |
| Osmolality fall [1] | No more than 20 to 24 mmol/kg/day |

• Smaller dialyzer [1]
• Lower blood flow [1]`,
        citation: [1, 6, 7],
        summary: 'Plan a gentler session with nephrology: smaller dialyzer and lower blood flow',
    },
    {
        id: 'dial-seizure',
        type: 'info',
        module: 2,
        title: 'Seizure Drugs on Dialysis',
        body: `| Drug | Dose |
|---|---|
| [Lorazepam](#/drug/lorazepam/status epilepticus) | 0.1 mg/kg IV, max 4 mg, may repeat once [8] |
| [Levetiracetam load](#/drug/levetiracetam/status) | 60 mg/kg IV, max 4500 mg [9] |
| [Levetiracetam maintenance](#/drug/levetiracetam/hemodialysis maintenance) | 500 to 1000 mg every 24 hours, plus 250 to 500 mg after dialysis [10] |
| Phenytoin | Follow the free level, 1 to 2 mcg/mL [11] |

• The label gives no renal change to the levetiracetam load. The trial excluded severe renal impairment. [9][10]
• Check glucose, sodium and calcium
• Ask about cefepime. Neurotoxicity has a median onset of 4 days and is often non-convulsive status; 80% of patients had renal dysfunction. [12]`,
        citation: [8, 9, 10, 11, 12],
        summary: 'Lorazepam first, then levetiracetam; check sodium, calcium and cefepime exposure',
    },
    {
        id: 'dial-ich',
        type: 'result',
        module: 2,
        title: 'Intracranial Hemorrhage',
        body: `Subdural hematoma occurs at 56.3 versus 12.6 per 10,000 person-years on hemodialysis. [13]

**Heparin given in the last 2 to 3 hours** [14]

• [Protamine](#/drug/protamine/heparin reversal) 1 mg per 100 units of heparin
• Maximum single dose 50 mg, by very slow IV injection over 10 minutes: fast injection causes severe hypotension and anaphylactoid reactions
• aPTT still high: 0.5 mg per 100 units

Dialyze without heparin afterwards.`,
        recommendation: 'Call neurosurgery. Reverse recent heparin with protamine. Dialyze without heparin afterwards.',
        treatment: {
            firstLine: { drug: 'Protamine', dose: '1 mg per 100 units of heparin given in the last 2 to 3 hours (max 50 mg) [14]', route: 'IV', frequency: 'Once; 0.5 mg per 100 units if aPTT stays high', duration: 'Recheck the aPTT' },
            monitoring: 'Repeat the aPTT. [14]',
        },
        citation: [13, 14],
        confidence: 'recommended',
        safetyLevel: 'critical',
        images: [
            { src: 'images/dialysis-complications/subdural-ct.jpg', alt: 'Axial head CT with a thin bright crescent along the right frontal and temporal skull, marked by a yellow arrow', caption: 'Thin right frontal and temporal subdural (arrow) in a hemodialysis patient. The patient had a mild headache and no motor deficit, so a small bleed can be easy to miss. Image: Lai Q et al., Front Cardiovasc Med 2025, CC BY 4.0, unchanged.', note: 'This patient also had superior vena cava occlusion.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12202488/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', belowDetails: true },
        ],
    },
    {
        id: 'dial-stroke',
        type: 'info',
        module: 2,
        title: 'Focal Deficit',
        body: `• Activate the stroke team now
• After dialysis heparin, wait for the aPTT
• aPTT over 40 seconds: do not give IV thrombolysis [15]
• Suspected large-vessel occlusion: go straight to CTA. Heparin does not hold up the thrombectomy evaluation. [15]

Stroke pathway: [Stroke](#/tree/stroke)`,
        citation: [15],
        summary: 'Stroke team now; check the aPTT before any thrombolysis and go to CTA',
        safetyLevel: 'critical',
    },
    {
        id: 'dial-neuro-other',
        type: 'info',
        module: 2,
        title: 'Other Causes to Exclude',
        body: `| Cause | Clue | Next step |
|---|---|---|
| Hypoglycemia | Low glucose | Give glucose and recheck |
| Sodium or calcium disturbance | Abnormal chemistry | Correct and repeat |
| PRES | Severe BP, posterior edema on MRI | Control BP, MRI: [PRES](#/tree/pres) |
| Uremic encephalopathy | Missed or short dialysis | [Uremic encephalopathy](#/tree/hd-emergencies/node/hd-uremic-encephalopathy) |
| Cefepime | Recent cefepime, often non-convulsive status [12] | EEG and stop cefepime |
| Air embolism | Onset during the run or with the catheter open | [Air embolism](#/node/dial-air) |`,
        citation: [12],
        next: 'dial-dispo',
        summary: 'Exclude glucose, electrolytes, PRES, uremia, cefepime and air before calling it disequilibrium',
        images: [
            { src: 'images/dialysis-complications/pres-flair.jpg', alt: 'Axial FLAIR brain MRI with bright signal in both posterior parietal and occipital regions, marked by two red arrows', caption: 'PRES on FLAIR: bright vasogenic edema at the back of both hemispheres (arrows). Image: De Clercq C et al., Cureus 2026, CC BY 4.0, resized.', note: 'This patient had lupus nephritis, not a dialysis reaction.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13181295/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', belowDetails: true },
        ],
    },
    // ---------------------------------------------------------------- 3 Heart & Lungs
    {
        id: 'dial-hypotension',
        type: 'question',
        module: 3,
        title: 'Low BP or Syncope',
        body: `**Definition:** systolic fall of 20 or more, or MAP fall of 10 or more, with symptoms. [16]

1. Raise the legs
2. Stop fluid removal
3. Isotonic saline in small boluses, reassessing each time [17]
4. Bedside echo before more fluid
5. Norepinephrine if still in shock

• 150 mL boluses were used in a trial protocol. No guideline sets a volume. [18]
• [Norepinephrine](#/drug/norepinephrine/vasodilatory): no dialysis-specific evidence
• Do not call it too much fluid off until effusion, ischemia, bleeding, fever and a dialysis reaction are excluded`,
        citation: [16, 17, 18],
        options: [
            { label: 'Effusion on echo', next: 'dial-tamponade', urgency: 'critical' },
            { label: 'Ischemic ECG or chest pain', next: 'dial-chest-pain', urgency: 'urgent' },
            { label: 'Bleeding from the access', next: 'dial-bleed', urgency: 'urgent' },
            { label: 'Bleeding elsewhere: GI, retroperitoneal or after heparin', next: 'dial-bleed-other', urgency: 'urgent' },
            { label: 'Fever', next: 'dial-fever' },
            { label: 'Began with the run', next: 'dial-circuit' },
            { label: 'None of these and BP improves with fluid', next: 'dial-dispo' },
        ],
        summary: 'Legs up, stop fluid removal, small saline boluses and echo before more fluid',
    },
    {
        id: 'dial-bleed-other',
        type: 'info',
        module: 3,
        title: 'Bleeding Away From the Access',
        body: `• Resuscitate and crossmatch
• CT if retroperitoneal bleeding is suspected
• Recent heparin: [Protamine](#/drug/protamine/heparin reversal), dosed as for [intracranial hemorrhage](#/node/dial-ich) [14]
• Uremic bleeding: [Desmopressin](#/drug/desmopressin/uremic bleeding)
• GI bleeding: [GI Bleeding](#/tree/gi-bleed-hub)`,
        citation: [14],
        next: 'dial-dispo',
        summary: 'Resuscitate, crossmatch and find the source; reverse recent heparin',
        safetyLevel: 'warning',
    },
    {
        id: 'dial-tamponade',
        type: 'result',
        module: 3,
        title: 'Pericardial Effusion or Tamponade',
        body: `**Echo signs of tamponade** [19]

• Plethoric IVC
• Chamber diastolic collapse
• Mitral inflow variation

| Situation | Action [19] |
|---|---|
| Hemodynamically unstable | Urgent pericardiocentesis |
| Large effusion in a well-dialyzed patient | Drainage |

No heparin with dialysis. [19]`,
        recommendation: 'Unstable: urgent pericardiocentesis. Large effusion despite good dialysis: drainage. No heparin with dialysis. [19]',
        citation: [19],
        confidence: 'recommended',
        safetyLevel: 'critical',
        images: [
            { src: 'images/dialysis-complications/water-bottle-heart.jpg', alt: 'Seated AP chest radiograph with a very large globular heart, red arrows on both heart borders and a blue arrow on a right internal jugular dialysis catheter', caption: 'Massive pericardial effusion after interrupted dialysis: globular heart (red arrows), with lung congestion and pleural effusions. Blue arrow: tunneled dialysis catheter. Image: Majewski P et al., Cureus 2026, CC BY 4.0, resized.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13282149/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', belowDetails: true },
            { src: 'images/dialysis-complications/effusion-pocus.jpg', alt: 'Parasternal long-axis bedside ultrasound with a dark fluid stripe behind the heart, marked by two red arrows', caption: 'Bedside ultrasound, parasternal long axis. The arrows mark dark pericardial fluid around the heart. This was a hemorrhagic tamponade in a patient with ESRD taking apixaban. Image: Khan A et al., Cureus 2026, CC BY 4.0, cropped.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13747032/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', belowDetails: true },
            { src: 'images/dialysis-complications/tamponade-tte.jpg', alt: 'Transthoracic echocardiogram with a dark band of fluid around the heart, marked by two red arrows', caption: 'Same patient. A large pericardial effusion on transthoracic echo (arrows). This patient had tamponade. Image: Majewski P et al., Cureus 2026, CC BY 4.0, resized.', note: 'The article video showed right ventricular diastolic collapse. A still frame cannot show it.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13282149/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', belowDetails: true },
        ],
    },
    {
        id: 'dial-chest',
        type: 'question',
        module: 3,
        title: 'Chest Pain or Dyspnea',
        body: `Back or chest pain, dyspnea or collapse that began during the run can be air, a dialyzer reaction or hemolysis.`,
        options: [
            { label: 'Chest pain', next: 'dial-chest-pain', urgency: 'urgent' },
            { label: 'Dyspnea', next: 'dial-dyspnea', urgency: 'urgent' },
            { label: 'Either one, with a reaction, air or dark blood during the run', next: 'dial-circuit', urgency: 'critical' },
        ],
        summary: 'Ask first whether it began during the run',
    },
    {
        id: 'dial-chest-pain',
        type: 'info',
        module: 3,
        title: 'Chest Pain',
        body: `**Troponin**

• Serial ECG and troponin
• Nearly every dialysis patient has a raised baseline hs-troponin T [20]
• Compare with the patient's own baseline and repeat at 2 to 4 hours [20]
• In one small study (44 patients, 13 MIs), every type 1 MI was at least 45% above baseline [20]

**Anticoagulation**

• Avoid enoxaparin: exposure is two-fold higher on hemodialysis [21]
• Unfractionated heparin is preferred [22]
• Before heparin, exclude pericarditis or effusion and check heparin already given

Pathways: [STEMI](#/tree/stemi) and [NSTEMI](#/tree/nstemi)`,
        citation: [20, 21, 22],
        summary: 'Serial troponin against their own baseline; unfractionated heparin, not enoxaparin',
    },
    {
        id: 'dial-dyspnea',
        type: 'info',
        module: 3,
        title: 'Dyspnea',
        body: `Fluid overload is common, but check for air, reaction, effusion, pneumonia and PE.

• NIV
• [Nitroglycerin](#/drug/nitroglycerin/SCAPE) infusion: in one series the median start was 100 mcg/min, median peak 200 and maximum 400; 36% of patients had ESRD [23]
• A 2026 meta-analysis found more hypotension (RR 1.41) without a clear reduction in intubation [24]

Overload pathway: [Volume overload on dialysis](#/tree/hd-emergencies/node/hd-overload-main)`,
        citation: [23, 24],
        summary: 'NIV and nitrates for overload, after checking for air, reaction, effusion and PE',
    },
    {
        id: 'dial-arrest',
        type: 'info',
        module: 3,
        title: 'Cardiac Arrest at Dialysis',
        body: `Standard ALS.

**In the dialysis unit** [25]

1. Stop dialysis
2. Return the blood with a fluid bolus
3. Disconnect unless the machine is defibrillation-proof
4. Leave the access open for drugs

**Do NOT return the blood** if air, hemolysis or a dialyzer reaction is suspected. [27]

**Treat hyperkalemia early** [26]

• [Calcium chloride](#/drug/calcium-chloride/cardiac arrest) 10%, 10 mL IV or IO, rapid push through any line in arrest [25][26]
• [Regular insulin](#/drug/insulin-regular/hyperkalemia) 10 units IV with 25 g glucose in arrest [25][26]. With a pulse: 10 units with 25 g glucose over 15 to 30 minutes, never insulin without glucose; if pre-treatment glucose is under 7.0 mmol/L (126 mg/dL), follow with 10% glucose at 50 mL/h for 5 hours, and monitor glucose for hypoglycemia [26].

**Ask**

• Air?
• Tamponade?
• Bleeding?

Consider dialysis during CPR if the hyperkalemia is resistant to drugs and staff and equipment are available. [26]`,
        citation: [25, 26, 27],
        summary: 'Standard ALS, calcium and insulin early, and think air, tamponade and bleeding',
        safetyLevel: 'critical',
    },
    // ---------------------------------------------------------------- 4 Circuit
    {
        id: 'dial-circuit',
        type: 'question',
        module: 4,
        title: 'Problem During the Run',
        body: `**First, for all three** [27]

1. Stop the pump
2. Clamp the lines
3. Do NOT return the blood

Platelets falling or lines clotting after starting heparin: [Heparin-induced thrombocytopenia](#/node/dial-hit)`,
        citation: [27],
        options: [
            { label: 'Air in the line or sudden collapse', next: 'dial-air', urgency: 'critical' },
            { label: 'Allergic reaction to the dialyzer', next: 'dial-reaction', urgency: 'urgent' },
            { label: 'Dark or cherry-red blood, or pink serum', next: 'dial-hemolysis', urgency: 'critical' },
        ],
        summary: 'Stop the pump, clamp and do not return the blood',
        safetyLevel: 'critical',
        images: [
            { src: 'images/dialysis-complications/circuit-map.svg', alt: 'Dialysis circuit in order: arterial needle, arterial line, blood pump, heparin, dialyzer, venous drip chamber with air detector, clamp and venous needle, with five numbered problems marked where they start', caption: 'Follow the blood from the arterial needle to the venous needle. Each number marks where a problem starts. For air, hemolysis or a dialyzer reaction: stop the pump, clamp, and do not return the blood. Illustration: Kittech Six.', note: 'Simplified. Machines differ in where heparin and pressure monitors connect.', belowDetails: true },
        ],
    },
    {
        id: 'dial-air',
        type: 'result',
        module: 4,
        title: 'Air Embolism',
        body: `1. Clamp all lumens [27]
2. 100% oxygen [27]
3. Aspirate from both lumens, venous first [27]

**Position:** sources differ. Left side down with head down is traditional [27]; lying flat is recommended more recently [28]. Flat for CPR.

**Neurologic deficit** means arterial or paradoxical embolism. Call the hyperbaric center, ideally within 4 to 6 hours; benefit is reported to 30 hours. [29][30]`,
        recommendation: 'Clamp every lumen, 100% oxygen, aspirate through the catheter. New neurologic deficit: call the hyperbaric center. [27][29]',
        citation: [27, 28, 29, 30],
        confidence: 'recommended',
        safetyLevel: 'critical',
        images: [
            { src: 'images/dialysis-complications/air-position.svg', alt: 'Patient lying on the left side with the head lower than the feet, and a heart in the same position with air drawn in the right ventricle away from the outflow tract', caption: 'Traditional position: left side down, head down. The idea is that air floats away from the right ventricular outflow tract. It has not been shown to beat lying flat, and sources differ. Lay the patient flat for CPR. Illustration: Kittech Six, AI-painted heart with drawn labels.', belowDetails: true },
            { src: 'images/dialysis-complications/air-embolism-ct.jpg', alt: 'Axial head CT near lung window with small black specks of air in the sulci of both hemispheres, marked by purple arrows', caption: 'Air embolism: tiny black specks of air over both hemispheres (arrows). The window is set toward lung, which makes the air easier to see. Image: Rundblad LIS et al., Case Rep Crit Care 2026, CC BY 4.0, cropped to panel B.', note: 'Air came from a mishandled central line in a stroke patient, not from dialysis.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13282676/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', belowDetails: true },
        ],
    },
    {
        id: 'dial-reaction',
        type: 'result',
        module: 4,
        title: 'Dialyzer Reaction',
        body: `| | Type A [28][32] | Type B [28][32] |
|---|---|---|
| Onset | Within about 20 minutes | Later |
| Picture | Anaphylaxis | Chest and back pain |
| Severity | Severe | Usually milder |

• [Epinephrine](#/drug/epinephrine/anaphylaxis IM) 0.01 mg/kg IM (max 0.5 mg). Adults: 0.5 mg. [31]
• Ask about an ACE inhibitor with an AN69 membrane [27][33]
• Tryptase at 1 to 4 hours, and a baseline at least 24 hours later [32]
• Tell the dialysis unit the dialyzer name and sterilant

More: [Anaphylaxis](#/tree/anaphylaxis)`,
        recommendation: 'Do not return the blood. Anaphylaxis: epinephrine IM now. [27][31]',
        treatment: {
            firstLine: { drug: 'Epinephrine', dose: '0.01 mg/kg (max 0.5 mg). Adults: 0.5 mg [31]', route: 'IM', frequency: 'Now, for anaphylaxis', duration: 'Reassess after each dose' },
            monitoring: 'Tryptase at 1 to 4 hours and a baseline at least 24 hours later. [32]',
        },
        citation: [27, 28, 31, 32, 33],
        confidence: 'recommended',
        safetyLevel: 'critical',
    },
    {
        id: 'dial-hemolysis',
        type: 'result',
        module: 4,
        title: 'Hemolysis',
        body: `**Recognize** [27][28]

• Cherry-red or burgundy translucent blood in the line
• Pink serum
• Chest, back or abdominal pain

**Labs** [27]

• CBC, hematocrit, reticulocyte count and peripheral smear
• Electrolytes including potassium
• LDH, haptoglobin and bilirubin
• Type and crossmatch

**Then**

• Repeat potassium and ECG: the rise can be delayed. [Hyperkalemia](#/tree/hd-emergencies/node/hd-hyperkalemia-ecg)
• Copper-related hemolysis can begin 8 to 24 hours later [34]
• No observation period is established. Admit for monitoring (clinical judgement).

**Chloramine:** chocolate-brown blood and a saturation gap [28]

• [Methylene blue](#/drug/methylene-blue/methemoglobinemia) 1 mg/kg IV over 5 minutes [35][49][50]
• One dose only: the label limits eGFR 15 to 59 to a single 1 mg/kg dose and gives no dosing below 15 or on dialysis. Methemoglobin still over 30% or symptoms at 1 hour: do not repeat routinely; call toxicology or the poison center for alternative treatment
• Not in G6PD deficiency
• Check for serotonergic drugs and opioids first
• Full pathway: [Methemoglobinemia](#/tree/methemoglobinemia)

**Call the unit:** other patients on the same water supply are at risk.`,
        recommendation: 'Do not return the blood. Admit for monitoring, repeat potassium and ECG, and warn the unit.',
        citation: [27, 28, 34, 35, 49, 50],
        confidence: 'recommended',
        safetyLevel: 'critical',
    },
    {
        id: 'dial-hit',
        type: 'info',
        module: 4,
        title: 'Heparin-Induced Thrombocytopenia',
        body: `**Suspect** when platelets fall or the circuit clots 5 to 14 days after starting heparin. [47][48]

• Stop ALL heparin, including flushes and catheter locks
• Start argatroban or bivalirudin with hematology`,
        citation: [47, 48],
        summary: 'Stop all heparin including locks, and start argatroban or bivalirudin with hematology',
        safetyLevel: 'warning',
    },
    // ---------------------------------------------------------------- 5 Potassium
    {
        id: 'dial-potassium',
        type: 'info',
        module: 5,
        title: 'Potassium After Dialysis',
        body: `**ECG changes, or potassium 6.5 or more: treat now.** [Hyperkalemia on dialysis](#/tree/hd-emergencies/node/hd-hyperkalemia-ecg) [26]

**An early value misleads**

• 5.65 fell to 3.62, then returned to 5.01 by 6 hours [36]
• In another study the rise was only 0.2 at 30 minutes [37]

**Low potassium right after dialysis**

• Repeat before replacing, unless there is an arrhythmia, ECG change or severe hypokalemia
• Replace cautiously with monitoring. No guideline gives a dose.

**High potassium after a full run**

| Think of | Clue |
|---|---|
| Access recirculation [38] | Access problem |
| Tissue breakdown | Trauma, rhabdomyolysis |
| Hemolysis | [Hemolysis](#/node/dial-hemolysis) |
| Short run | Minutes completed |

Treatment: [Hyperkalemia on dialysis](#/tree/hd-emergencies/node/hd-hyperkalemia-ecg)`,
        citation: [26, 36, 37, 38],
        next: 'dial-dispo',
        summary: 'ECG changes or potassium 6.5 or more: treat now. A low value right after dialysis: repeat before replacing.',
        safetyLevel: 'warning',
        images: [
            { src: 'images/dialysis-complications/potassium-rebound.svg', alt: 'Line chart of plasma potassium: 5.65 before dialysis, 3.62 at the end and 5.01 mmol/L six hours later', caption: 'Potassium 5.65 before, 3.62 at the end, 5.01 mmol/L 6 hours later. About two thirds of the fall came back. Repeat a low early value before you replace it, unless there is an arrhythmia or ECG change. Illustration: Kittech Six.', note: 'Blumberg 1997, 14 patients, 4-hour session. The 30-minute figure is from a different study (Correa 2021).', belowDetails: true },
            { src: 'images/dialysis-complications/recirculation.jpg', alt: 'Diagram of a forearm fistula with two dialysis needles. Blood returning from the machine flows back toward the needle that feeds the machine', caption: 'Access recirculation: cleaned blood goes straight back into the machine instead of to the body. In this case it caused severe hyperkalemia with no missed sessions. Look at the fistula and the needle sites. Image: Kim JL et al., Clin Pract Cases Emerg Med 2026, CC BY 4.0, resized.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13517967/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', belowDetails: true },
            { src: 'images/potassium/hyperkalemia-ecg.jpg', alt: 'ECG from a patient with K+ 8.2 mmol/L showing prominent peaked narrow T waves', caption: 'Hyperkalemia ECG (K⁺ 8.2 mmol/L): peaked narrow T waves. Escalating findings: peaked T, PR prolongation, wide QRS, sine wave, PEA. CC BY 4.0.', belowDetails: true },
        ],
    },
    {
        id: 'dial-cramps',
        type: 'info',
        module: 5,
        title: 'Cramps',
        body: `• Reduce or stop fluid removal [27]
• Stretch the muscle [27]
• Saline [27]
• Severe: check potassium, calcium, magnesium and CK`,
        citation: [27],
        summary: 'Reduce fluid removal, stretch and give saline; check electrolytes if severe',
    },
    // ---------------------------------------------------------------- 6 Access & Fever
    {
        id: 'dial-bleed',
        type: 'question',
        module: 6,
        title: 'Bleeding Access',
        body: `1. One gloved finger on the hole, 15 to 20 minutes uninterrupted [28]
2. Still bleeding: figure-of-eight or purse-string suture [39]
3. Life-threatening: tourniquet or strong manual pressure above the access [27]

**Recent heparin:** [Protamine](#/drug/protamine/heparin reversal), dosing under [Intracranial hemorrhage](#/node/dial-ich). Heparin half-life is about 60 to 90 minutes [40], longer on hemodialysis (mean 117 minutes) [41].

**Red flags** [27]

• Rapid enlargement
• Pain
• Thin or degenerating skin
• Ulcer

Full pathway: [Bleeding AV Fistula / Graft](#/tree/bleeding-av-fistula)`,
        citation: [27, 28, 39, 40, 41],
        options: [
            { label: 'Low BP or syncope', next: 'dial-hypotension', urgency: 'critical' },
            { label: 'Fever with the bleeding', next: 'dial-fever', urgency: 'urgent' },
            { label: 'No thrill, or hand pain', next: 'dial-access', urgency: 'urgent' },
            { label: 'Bleeding controlled', next: 'dial-dispo' },
        ],
        calculatorLinks: [
            { id: 'bleeding-av-fistula', label: 'Still bleeding after pressure', kind: 'tree', slot: 'choices', tone: 'critical' },
        ],
        summary: 'One gloved finger on the hole for 15 to 20 minutes without peeking',
        safetyLevel: 'critical',
        images: [
            { src: 'images/dialysis-complications/pressure-point.svg', alt: 'Two cutaway views of a bleeding fistula. One gloved finger seals the puncture while flow continues. A bulky wrap lets blood collect underneath', caption: 'One gloved finger on the hole, 15 to 20 minutes without lifting it. You should still feel a thrill beyond your finger. A bulky wrap spreads the pressure and hides the bleeding. Illustration: Kittech Six.', belowDetails: true },
            { src: 'images/dialysis-complications/access-skin-necrosis.jpg', alt: 'Left elbow with a large swelling covered by black necrotic skin and surrounding bruising', caption: 'Black, broken skin over a growing mass at the elbow. This was a brachial artery pseudoaneurysm after a failed puncture in a child, not a fistula. Thin, dark or ulcerated skin over an access is the same warning: it can rupture. Call vascular surgery now. Image: Benzmane K et al., Cureus 2026, CC BY 4.0, resized.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13439429/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', belowDetails: true },
        ],
    },
    {
        id: 'dial-access',
        type: 'info',
        module: 6,
        title: 'Hand, Arm or Catheter Problem',
        body: `| Problem | Clue | Action |
|---|---|---|
| Thrombosis [42] | No thrill | Call now. Thrombectomy within 6 hours had better technical outcome and is still possible later |
| Steal [42] | Rest pain or tissue loss | Intervention is mandatory |
| Ischemic monomelic neuropathy [42] | Right after access surgery: warm hand, weak and painful | Immediate ligation |
| Central vein stenosis [42] | Arm or face swelling | IR consultation for venoplasty |
| Cracked catheter [27] | Leak or air in the catheter | Clamp between the crack and the patient |
| Catheter out | Bleeding from the site | Lie flat, press on the exit site, cover with an occlusive dressing (clinical judgement) |`,
        citation: [27, 42],
        next: 'dial-dispo',
        summary: 'No thrill, rest pain or a weak warm hand after surgery: call vascular surgery now',
        safetyLevel: 'warning',
        images: [
            { src: 'images/dialysis-complications/hand-ischemia.jpg', alt: 'Left palm and fingers with a dusky blue-gray color on the side of a dialysis fistula', caption: 'Dusky fingers on the fistula side. This patient had a central vein occlusion and a scald, not classic arterial steal, and recovered after the fistula was ligated. New color change, pain or weakness in the access hand needs vascular surgery the same day. Compare with the other hand. Image: Huang W et al., Front Med 2026, CC BY 4.0, cropped to panel A.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13373649/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', belowDetails: true },
            { src: 'images/dialysis-complications/avf-aneurysm-us.jpg', alt: 'Two ultrasound panels of a fistula outflow vein: grayscale shows an irregular wide lumen, color Doppler shows swirling flow', caption: 'Aneurysm of the fistula outflow vein. A: irregular, widened lumen. B: turbulent color flow inside it. Image: Abu Hana R et al., Cureus 2026, CC BY 4.0, cropped.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13081035/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', belowDetails: true },
        ],
    },
    {
        id: 'dial-fever',
        type: 'result',
        module: 6,
        title: 'Fever or Rigors',
        body: `**Before antibiotics:** one set from the catheter hub and one from the dialysis circuit if still connected [42], or from a hand vein, sparing veins needed for a future access [43]

**Antibiotics**

• [Vancomycin](#/drug/vancomycin/hemodialysis catheter) 25 mg/kg (max 3000 mg) after dialysis [44]
• Given during dialysis instead: low-flux 30 mg/kg (max 3000 mg), high-flux 35 mg/kg (max 3000 mg) [44]
• The 3000 mg maximum is the general adult loading cap [44]
• PLUS [Ceftazidime](#/drug/ceftazidime/hemodialysis catheter) 1 g after each session [43]; 2 g before a 72-hour gap [45]
• Or PLUS [Gentamicin](#/drug/gentamicin/hemodialysis catheter) 1 mg/kg, max 100 mg [43]

**Remove the catheter for** [42]

• Instability
• Bacteremia persisting 48 to 72 hours
• Metastatic or tunnel infection
• S. aureus, Pseudomonas or fungi

**Back pain with fever:** MRI the spine. With S. aureus on hemodialysis: endocarditis 17.2%, vertebral osteomyelitis 3.5%, epidural abscess 1.1%. [46]

**Pyrogenic reaction** often starts 45 to 75 minutes into the run. Still culture and treat. [27]`,
        recommendation: 'Draw two cultures, then give vancomycin plus gram-negative coverage. [42][43][44]',
        treatment: {
            firstLine: { drug: 'Vancomycin + ceftazidime', dose: 'Vancomycin 25 mg/kg (max 3000 mg) after dialysis [44]|Ceftazidime 1 g [43]', route: 'IV', frequency: 'Vancomycin load once|Ceftazidime after each session; 2 g before a 72-hour gap [45]', duration: 'Narrow by culture results' },
            alternative: { drug: 'Vancomycin + gentamicin', dose: 'Vancomycin 25 mg/kg (max 3000 mg) after dialysis [44]|Gentamicin 1 mg/kg (max 100 mg) [43]', route: 'IV', frequency: 'Dose after dialysis', duration: 'Narrow by culture results' },
            monitoring: 'Repeat cultures. Bacteremia at 48 to 72 hours means remove the catheter. [42]',
        },
        citation: [27, 42, 43, 44, 45, 46],
        confidence: 'recommended',
        images: [
            { src: 'images/dialysis-complications/discitis-mri.jpg', alt: 'Sagittal lumbar spine MRI with abnormal signal at the L4-L5 disc, marked by a blue arrow', caption: 'L4-L5 discitis in a hemodialysis patient with new back pain (arrow). It can present with or without fever. Image: Abu Baker K et al., Cureus 2026, CC BY 4.0, resized.', note: 'Two months of back pain, no fever by history, 101.5°F on arrival. First blood cultures and the first disc aspirate were negative. It grew Klebsiella aerogenes.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13309984/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', belowDetails: true },
        ],
    },
    // ---------------------------------------------------------------- 7 Disposition
    {
        id: 'dial-dispo',
        type: 'result',
        module: 7,
        title: 'Disposition',
        body: `This is clinical judgement; no guideline sets these groups.

**ICU**

• Disequilibrium with seizure or altered mental status
• Intracranial hemorrhage
• Tamponade
• Air embolism
• Cardiac arrest
• Hemolysis with a potassium change

**Admit or observe**

• Reaction needing epinephrine
• Catheter fever
• Recurrent hypotension
• Unexplained syncope

**Discharge only if all are true**

• A single benign cause has resolved
• Repeat potassium is acceptable
• The access has a thrill and no bleeding
• The next dialysis is booked
• The dialysis unit and nephrology know what happened

[All pictures](#/node/dial-images)`,
        recommendation: 'Discharge only after one benign cause has resolved and the next dialysis is booked (clinical judgement).',
        confidence: 'consider',
    },
    {
        id: 'dial-images',
        type: 'info',
        module: 7,
        title: 'Pictures',
        body: `Tap a picture to open it full size. Credits are on the [Steps page](#/info/dialysis-complications-steps).`,
        summary: 'Every picture in this consult',
        images: [
            { src: 'images/dialysis-complications/dds-ct-edema.jpg', alt: 'Two axial head CT slices with small ventricles, no visible sulci and a blurred gray-white border', caption: 'Diffuse brain edema after urgent dialysis. The sulci are gone, the ventricles are small and the gray-white border is blurred. Image: Rodriguez Lopez AF et al., Cureus 2025, CC BY 4.0, cropped to panels B and C.', note: 'Fatal case treated as presumed disequilibrium. BUN was 116 mg/dL before dialysis and fell 57%, with a rapid bicarbonate rise. The authors note that most fatal cases start above 150 mg/dL.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12408115/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
            { src: 'images/dialysis-complications/dds-mri-herniation.jpg', alt: 'Brain MRI: axial slice with effaced sulci at the arrowhead, and sagittal slice with the cerebellar tonsils pushed down at the arrow', caption: 'Same patient. B: sulci effaced (arrowhead). C: mild transtentorial and cerebellar tonsillar herniation (arrow). Image: Rodriguez Lopez AF et al., Cureus 2025, CC BY 4.0, cropped to panels B and C.', note: 'This MRI also showed global brain infarction, so not every change here is from disequilibrium alone.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12408115/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
            { src: 'images/dialysis-complications/normal-ct-after-dialysis.jpg', alt: 'Normal axial head CT with visible sulci and normal ventricles', caption: 'Normal head CT in suspected disequilibrium. This patient had a headache, then a seizure about 15 minutes after her first dialysis. A normal CT does not rule out disequilibrium. Image: Challawar R et al., Cureus 2026, CC BY 4.0, cropped.', note: '36-year-old, BUN 162 mg/dL before dialysis. Calcium was also critically low (4.9 mg/dL), another possible cause of the seizure. EEG was unremarkable.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13353180/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
            { src: 'images/dialysis-complications/osmotic-gradient.svg', alt: 'Before dialysis, urea is equal in blood and brain. After rapid dialysis, blood urea is low, brain urea is still high, water moves into the brain and the sulci narrow', caption: 'Dialysis clears urea from blood faster than from brain. Water follows the urea left behind and the brain swells. Example: BUN 192 to 64 mg/dL is a 67% fall, about 46 mOsm/kg. Illustration: Kittech Six.' },
            { src: 'images/dialysis-complications/subdural-ct.jpg', alt: 'Axial head CT with a thin bright crescent along the right frontal and temporal skull, marked by a yellow arrow', caption: 'Thin right frontal and temporal subdural (arrow) in a hemodialysis patient. The patient had a mild headache and no motor deficit, so a small bleed can be easy to miss. Image: Lai Q et al., Front Cardiovasc Med 2025, CC BY 4.0, unchanged.', note: 'This patient also had superior vena cava occlusion.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12202488/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
            { src: 'images/dialysis-complications/pres-flair.jpg', alt: 'Axial FLAIR brain MRI with bright signal in both posterior parietal and occipital regions, marked by two red arrows', caption: 'PRES on FLAIR: bright vasogenic edema at the back of both hemispheres (arrows). Image: De Clercq C et al., Cureus 2026, CC BY 4.0, resized.', note: 'This patient had lupus nephritis, not a dialysis reaction.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13181295/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
            { src: 'images/dialysis-complications/water-bottle-heart.jpg', alt: 'Seated AP chest radiograph with a very large globular heart, red arrows on both heart borders and a blue arrow on a right internal jugular dialysis catheter', caption: 'Massive pericardial effusion after interrupted dialysis: globular heart (red arrows), with lung congestion and pleural effusions. Blue arrow: tunneled dialysis catheter. Image: Majewski P et al., Cureus 2026, CC BY 4.0, resized.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13282149/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
            { src: 'images/dialysis-complications/effusion-pocus.jpg', alt: 'Parasternal long-axis bedside ultrasound with a dark fluid stripe behind the heart, marked by two red arrows', caption: 'Bedside ultrasound, parasternal long axis. The arrows mark dark pericardial fluid around the heart. This was a hemorrhagic tamponade in a patient with ESRD taking apixaban. Image: Khan A et al., Cureus 2026, CC BY 4.0, cropped.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13747032/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
            { src: 'images/dialysis-complications/tamponade-tte.jpg', alt: 'Transthoracic echocardiogram with a dark band of fluid around the heart, marked by two red arrows', caption: 'Same patient. A large pericardial effusion on transthoracic echo (arrows). This patient had tamponade. Image: Majewski P et al., Cureus 2026, CC BY 4.0, resized.', note: 'The article video showed right ventricular diastolic collapse. A still frame cannot show it.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13282149/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
            { src: 'images/dialysis-complications/circuit-map.svg', alt: 'Dialysis circuit in order: arterial needle, arterial line, blood pump, heparin, dialyzer, venous drip chamber with air detector, clamp and venous needle, with five numbered problems marked where they start', caption: 'Follow the blood from the arterial needle to the venous needle. Each number marks where a problem starts. For air, hemolysis or a dialyzer reaction: stop the pump, clamp, and do not return the blood. Illustration: Kittech Six.', note: 'Simplified. Machines differ in where heparin and pressure monitors connect.' },
            { src: 'images/dialysis-complications/air-position.svg', alt: 'Patient lying on the left side with the head lower than the feet, and a heart in the same position with air drawn in the right ventricle away from the outflow tract', caption: 'Traditional position: left side down, head down. The idea is that air floats away from the right ventricular outflow tract. It has not been shown to beat lying flat, and sources differ. Lay the patient flat for CPR. Illustration: Kittech Six, AI-painted heart with drawn labels.' },
            { src: 'images/dialysis-complications/air-embolism-ct.jpg', alt: 'Axial head CT near lung window with small black specks of air in the sulci of both hemispheres, marked by purple arrows', caption: 'Air embolism: tiny black specks of air over both hemispheres (arrows). The window is set toward lung, which makes the air easier to see. Image: Rundblad LIS et al., Case Rep Crit Care 2026, CC BY 4.0, cropped to panel B.', note: 'Air came from a mishandled central line in a stroke patient, not from dialysis.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13282676/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
            { src: 'images/dialysis-complications/potassium-rebound.svg', alt: 'Line chart of plasma potassium: 5.65 before dialysis, 3.62 at the end and 5.01 mmol/L six hours later', caption: 'Potassium 5.65 before, 3.62 at the end, 5.01 mmol/L 6 hours later. About two thirds of the fall came back. Repeat a low early value before you replace it, unless there is an arrhythmia or ECG change. Illustration: Kittech Six.', note: 'Blumberg 1997, 14 patients, 4-hour session. The 30-minute figure is from a different study (Correa 2021).' },
            { src: 'images/dialysis-complications/recirculation.jpg', alt: 'Diagram of a forearm fistula with two dialysis needles. Blood returning from the machine flows back toward the needle that feeds the machine', caption: 'Access recirculation: cleaned blood goes straight back into the machine instead of to the body. In this case it caused severe hyperkalemia with no missed sessions. Look at the fistula and the needle sites. Image: Kim JL et al., Clin Pract Cases Emerg Med 2026, CC BY 4.0, resized.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13517967/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
            { src: 'images/potassium/hyperkalemia-ecg.jpg', alt: 'ECG from a patient with K+ 8.2 mmol/L showing prominent peaked narrow T waves', caption: 'Hyperkalemia ECG (K⁺ 8.2 mmol/L): peaked narrow T waves. Escalating findings: peaked T, PR prolongation, wide QRS, sine wave, PEA. CC BY 4.0.' },
            { src: 'images/dialysis-complications/pressure-point.svg', alt: 'Two cutaway views of a bleeding fistula. One gloved finger seals the puncture while flow continues. A bulky wrap lets blood collect underneath', caption: 'One gloved finger on the hole, 15 to 20 minutes without lifting it. You should still feel a thrill beyond your finger. A bulky wrap spreads the pressure and hides the bleeding. Illustration: Kittech Six.' },
            { src: 'images/dialysis-complications/access-skin-necrosis.jpg', alt: 'Left elbow with a large swelling covered by black necrotic skin and surrounding bruising', caption: 'Black, broken skin over a growing mass at the elbow. This was a brachial artery pseudoaneurysm after a failed puncture in a child, not a fistula. Thin, dark or ulcerated skin over an access is the same warning: it can rupture. Call vascular surgery now. Image: Benzmane K et al., Cureus 2026, CC BY 4.0, resized.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13439429/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
            { src: 'images/dialysis-complications/hand-ischemia.jpg', alt: 'Left palm and fingers with a dusky blue-gray color on the side of a dialysis fistula', caption: 'Dusky fingers on the fistula side. This patient had a central vein occlusion and a scald, not classic arterial steal, and recovered after the fistula was ligated. New color change, pain or weakness in the access hand needs vascular surgery the same day. Compare with the other hand. Image: Huang W et al., Front Med 2026, CC BY 4.0, cropped to panel A.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13373649/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
            { src: 'images/dialysis-complications/avf-aneurysm-us.jpg', alt: 'Two ultrasound panels of a fistula outflow vein: grayscale shows an irregular wide lumen, color Doppler shows swirling flow', caption: 'Aneurysm of the fistula outflow vein. A: irregular, widened lumen. B: turbulent color flow inside it. Image: Abu Hana R et al., Cureus 2026, CC BY 4.0, cropped.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13081035/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
            { src: 'images/dialysis-complications/discitis-mri.jpg', alt: 'Sagittal lumbar spine MRI with abnormal signal at the L4-L5 disc, marked by a blue arrow', caption: 'L4-L5 discitis in a hemodialysis patient with new back pain (arrow). It can present with or without fever. Image: Abu Baker K et al., Cureus 2026, CC BY 4.0, resized.', note: 'Two months of back pain, no fever by history, 101.5°F on arrival. First blood cultures and the first disc aspirate were negative. It grew Klebsiella aerogenes.', sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13309984/', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
        ],
    },
];
export const DIALYSIS_COMPLICATIONS_NODE_COUNT = DIALYSIS_COMPLICATIONS_NODES.length;
export const DIALYSIS_COMPLICATIONS_MODULE_LABELS = ['Arrival', 'Brain', 'Heart & Lungs', 'Circuit', 'Potassium', 'Access & Fever', 'Disposition'];
export const DIALYSIS_COMPLICATIONS_CITATIONS = [
    { num: 1, text: 'Mistry. Int J Nephrol Renovasc Dis. 2019;12:69-77. doi:10.2147/IJNRD.S165925. https://pmc.ncbi.nlm.nih.gov/articles/PMC6503314/' },
    { num: 2, text: 'Adapa. Cureus. 2019. doi:10.7759/cureus.5000. https://pmc.ncbi.nlm.nih.gov/articles/PMC6713250/' },
    { num: 3, text: 'Patel. Cureus. 2024. doi:10.7759/cureus.67823. https://pmc.ncbi.nlm.nih.gov/articles/PMC11424395/' },
    { num: 4, text: 'Liu. Clin Kidney J. 2022. doi:10.1093/ckj/sfab165. https://pmc.ncbi.nlm.nih.gov/articles/PMC8757411/' },
    { num: 5, text: 'Osmitrol (mannitol) prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0d914965-7001-45cb-ba51-d7c5964b05bc' },
    { num: 6, text: 'Zepeda-Orozco. Pediatr Nephrol. 2012. doi:10.1007/s00467-012-2199-4. https://pmc.ncbi.nlm.nih.gov/articles/PMC3491204/' },
    { num: 7, text: 'Sethi. 2024. doi:10.1111/hdi.13147. https://doi.org/10.1111/hdi.13147' },
    { num: 8, text: 'Strein. J Clin Med. 2019. doi:10.3390/jcm8081177. https://doi.org/10.3390/jcm8081177' },
    { num: 9, text: 'Kapur. N Engl J Med. 2019. doi:10.1056/NEJMoa1905795. https://pmc.ncbi.nlm.nih.gov/articles/PMC7098487/' },
    { num: 10, text: 'Levetiracetam prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0a9234b7-46b1-8e6c-a992-90f86cfb6e00' },
    { num: 11, text: 'Phenytoin prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6922f32f-8bed-4c09-8103-27987bcbd104' },
    { num: 12, text: 'Payne. Crit Care. 2017. doi:10.1186/s13054-017-1856-1. https://doi.org/10.1186/s13054-017-1856-1' },
    { num: 13, text: 'Wang. Eur J Neurol. 2014. doi:10.1111/ene.12406. https://doi.org/10.1111/ene.12406' },
    { num: 14, text: 'Vallejo. Neurocritical Care Society and SCCM focused update. 2026. doi:10.1007/s12028-026-02601-4. https://pmc.ncbi.nlm.nih.gov/articles/PMC13820244/' },
    { num: 15, text: 'Prabhakaran. AHA/ASA guideline for early management of acute ischemic stroke. Stroke. 2026. doi:10.1161/STR.0000000000000513. https://doi.org/10.1161/STR.0000000000000513' },
    { num: 16, text: 'Assimon, Flythe. Semin Dial. 2017. doi:10.1111/sdi.12626. https://pmc.ncbi.nlm.nih.gov/articles/PMC5668149/' },
    { num: 17, text: 'Kanbay. Clin Kidney J. 2020;13:981-993. doi:10.1093/ckj/sfaa078. https://doi.org/10.1093/ckj/sfaa078' },
    { num: 18, text: 'DialHypot trial protocol. BMJ Open. 2020. doi:10.1136/bmjopen-2020-036893. https://pmc.ncbi.nlm.nih.gov/articles/PMC7348655/' },
    { num: 19, text: 'Rosen, Valeri. Clin J Am Soc Nephrol. 2023;18:270-272. doi:10.2215/CJN.07470622. https://pmc.ncbi.nlm.nih.gov/articles/PMC10103325/' },
    { num: 20, text: 'Gremaud et al. Hemodialysis International. 2022. doi:10.1111/hdi.12985. https://pmc.ncbi.nlm.nih.gov/articles/PMC9300151/' },
    { num: 21, text: 'Lovenox (enoxaparin) prescribing information. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5017a927-2a24-4f27-89f9-27c805bf7d59' },
    { num: 22, text: 'Brazilian Society of Cardiology NSTE-ACS guideline. 2021. doi:10.36660/abc.20210180. https://pmc.ncbi.nlm.nih.gov/articles/PMC8294740/' },
    { num: 23, text: 'Houseman. Am J Emerg Med. 2023. doi:10.1016/j.ajem.2022.10.018. https://doi.org/10.1016/j.ajem.2022.10.018' },
    { num: 24, text: 'Jandali. Am J Emerg Med. 2026. doi:10.1016/j.ajem.2026.09.014. https://doi.org/10.1016/j.ajem.2026.09.014' },
    { num: 25, text: 'Lott. European Resuscitation Council Guidelines 2021, special circumstances. doi:10.1007/s10049-021-00891-z. https://pmc.ncbi.nlm.nih.gov/articles/PMC8190767/' },
    { num: 26, text: 'Alfonzo et al. UK Kidney Association. Treatment of Acute Hyperkalaemia in Adults, updated July 2026. https://www.ukkidney.org/sites/default/files/documents/FINAL%20VERSION%20-%20UKKA%20CLINICAL%20PRACTICE%20GUIDELINE%20-%20MANAGEMENT%20OF%20HYPERKALAEMIA%20IN%20ADULTS%20-%20UPDATED%20JULY%202026_0.pdf' },
    { num: 27, text: 'BC Renal. Hemodialysis Complications guideline, updated July 2026. https://www.bcrenal.ca/resource-gallery/Documents/Provincial-Guideline_HD_Complications.pdf' },
    { num: 28, text: 'Saha, Allon. Diagnosis, Treatment, and Prevention of Hemodialysis Emergencies. Clin J Am Soc Nephrol. 2017. doi:10.2215/CJN.05260516. https://pmc.ncbi.nlm.nih.gov/articles/PMC5293333/' },
    { num: 29, text: 'Moon. Undersea Hyperb Med. 2019;46:673. https://pubmed.ncbi.nlm.nih.gov/31683367/' },
    { num: 30, text: 'McCarthy. Air Embolism: Diagnosis, Clinical Management and Outcomes. Diagnostics. 2017;7(1):5. doi:10.3390/diagnostics7010005. https://doi.org/10.3390/diagnostics7010005' },
    { num: 31, text: 'Cardona. World Allergy Organ J. 2020. https://pmc.ncbi.nlm.nih.gov/articles/PMC7607509/' },
    { num: 32, text: 'Ng. Kidney Med. 2026. doi:10.1016/j.xkme.2026.101475. https://pmc.ncbi.nlm.nih.gov/articles/PMC13586559/' },
    { num: 33, text: 'AN69 membrane and ACE inhibitor reactions. Kidney Int. 1992. https://pubmed.ncbi.nlm.nih.gov/1585932/' },
    { num: 34, text: 'Hemolysis During Hemodialysis. Handbook of Dialysis Therapy. 2008. https://pmc.ncbi.nlm.nih.gov/articles/PMC7151848/' },
    { num: 35, text: 'Farkas J. Methemoglobinemia. Internet Book of Critical Care (IBCC). EMCrit. 2025.' },
    { num: 36, text: 'Blumberg. Nephrol Dial Transplant. 1997;12:1629. doi:10.1093/ndt/12.8.1629. https://doi.org/10.1093/ndt/12.8.1629' },
    { num: 37, text: 'Correa. Kidney360. 2021. doi:10.34067/KID.0007452020. https://pmc.ncbi.nlm.nih.gov/articles/PMC8528069/' },
    { num: 38, text: 'Kim. Clin Pract Cases Emerg Med. 2026. https://pmc.ncbi.nlm.nih.gov/articles/PMC13517967/' },
    { num: 39, text: 'emDocs. EM@3AM: AV graft and fistula complications. https://www.emdocs.net/em3am-arteriovenous-graft-and-fistula-complications/' },
    { num: 40, text: 'Garcia. Chest. 2012. doi:10.1378/chest.11-2291. https://pmc.ncbi.nlm.nih.gov/articles/PMC3278070/' },
    { num: 41, text: 'Kandrotas. Ther Drug Monit. 1989. doi:10.1097/00007691-198911000-00011. https://doi.org/10.1097/00007691-198911000-00011' },
    { num: 42, text: 'Lok. KDOQI Clinical Practice Guideline for Vascular Access: 2019 Update. Am J Kidney Dis. doi:10.1053/j.ajkd.2019.12.001. https://doi.org/10.1053/j.ajkd.2019.12.001' },
    { num: 43, text: 'Mermel. IDSA catheter-related infection guideline. 2009. doi:10.1086/599376. https://pmc.ncbi.nlm.nih.gov/articles/PMC4039170/' },
    { num: 44, text: 'Rybak. Vancomycin consensus guideline. Am J Health Syst Pharm. 2020. doi:10.1093/ajhp/zxaa036. https://doi.org/10.1093/ajhp/zxaa036' },
    { num: 45, text: 'Loo. Antimicrob Agents Chemother. 2013. doi:10.1128/AAC.00474-13. https://doi.org/10.1128/AAC.00474-13' },
    { num: 46, text: 'Sinclair. Am J Kidney Dis. 2022. doi:10.1053/j.ajkd.2021.06.018. https://pmc.ncbi.nlm.nih.gov/articles/PMC8783931/' },
    { num: 47, text: 'Hamadi. 2023. doi:10.1177/10760296231177993. https://pmc.ncbi.nlm.nih.gov/articles/PMC10233607/' },
    { num: 48, text: 'American Society of Hematology heparin-induced thrombocytopenia guideline. 2018. https://pmc.ncbi.nlm.nih.gov/articles/PMC6258919/' },
    { num: 49, text: 'Cortazzo JA, Lichtman AD. Methemoglobinemia: a review and recommendations for management. J Cardiothorac Vasc Anesth. 2014;28(4):1043-1047. PMID 23953868' },
    { num: 50, text: 'Skold A, Cosco DL, Klein R. Methemoglobinemia: pathogenesis, diagnosis, and management. South Med J. 2011;104(11):757-761. PMID 22024786' },
    { num: 51, text: 'Challawar. Chaos in the Equilibrium: A Rare Complication of Dialysis. Cureus. 2026;18(6):e110596. https://pmc.ncbi.nlm.nih.gov/articles/PMC13353180/' },
];
