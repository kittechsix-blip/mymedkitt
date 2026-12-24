// myMedKitt: End-Tidal CO2 (Capnography), tree id etco2. Read the waveform, use it at the bedside.
// Built 2026-12-21 from /tmp/etco2/sources.md (VERIFIED rows only). Pending clinical sign-off.
// The 12 abstracts first read through a summarizing fetch (refs 26 to 30, 32, 33, 35 to 38) were re-read on PubMed (NCBI efetch text) before any number was used.
// UNVERIFIED items are left out: see /tmp/etco2/left-out.md. Where sources disagree, both sides are shown side by side.
// Citation numbers are stable; every reference below is used by a node or an info page.
export const ETCO2_CITATIONS = [
    { num: 1, text: 'Soar J, Berg KM, Andersen LW et al. · Adult Advanced Life Support: 2020 International Consensus on CPR and ECC Science with Treatment Recommendations (ILCOR CoSTR). Resuscitation 2020;156:A80-A119 https://pubmed.ncbi.nlm.nih.gov/33099419/' },
    { num: 2, text: 'Klein AA, Meek T, Allcock E, Cook TM, Mincher N, Morris C · Recommendations for standards of monitoring during anaesthesia and recovery 2021 (Association of Anaesthetists). Anaesthesia 2021;76(9):1212-1223 https://doi.org/10.1111/anae.15501' },
    { num: 3, text: 'Frerk C et al. · Difficult Airway Society 2015 guidelines for management of unanticipated difficult intubation in adults. Br J Anaesth 2015;115(6):827-848 https://pubmed.ncbi.nlm.nih.gov/26556848/' },
    { num: 4, text: 'Chrimes N et al. · Preventing unrecognised oesophageal intubation: a consensus guideline from the Project for Universal Management of Airways and international airway societies (PUMA). Anaesthesia 2022;77(12):1395-1415 https://pubmed.ncbi.nlm.nih.gov/35977431/' },
    { num: 5, text: 'Cook TM, Woodall N, Harper J, Benger J · Major complications of airway management in the UK: results of the Fourth National Audit Project (NAP4), Part 2: intensive care and emergency departments. Br J Anaesth 2011;106(5):632-642 https://pubmed.ncbi.nlm.nih.gov/21447489/' },
    { num: 6, text: 'Kodali BS, Urman RD · Capnography during cardiopulmonary resuscitation: current evidence and future directions (review). J Emerg Trauma Shock 2014;7(4):332-340 https://pubmed.ncbi.nlm.nih.gov/25400399/' },
    { num: 7, text: 'Draude JA, Wilson JH · Review of capnography for basic anesthetic monitoring. US Navy Naval Postgraduate Dental School Clinical Update 2012;34(2) (review; the numbers it cites from older papers were not re-read) https://upload.wikimedia.org/wikipedia/commons/5/52/Clinical_Update_Vol._34,_No._2_(IA_2012002ReviewOfCapnographyForBasicAnestheticMonitoring).pdf' },
    { num: 8, text: 'Levine RL, Wayne MA, Miller CC · End-tidal carbon dioxide and outcome of out-of-hospital cardiac arrest. N Engl J Med 1997;337(5):301-306 https://pubmed.ncbi.nlm.nih.gov/9233867/' },
    { num: 9, text: 'Paiva EF, Paxton JH, O\'Neil BJ · The use of end-tidal carbon dioxide (ETCO2) measurement to guide management of cardiac arrest: a systematic review. Resuscitation 2018;123:1-7 https://pubmed.ncbi.nlm.nih.gov/29217394/' },
    { num: 10, text: 'Callaham M, Barton C, Matthay M · Effect of epinephrine on the ability of end-tidal carbon dioxide readings to predict initial resuscitation from cardiac arrest. Crit Care Med 1992;20(3):337-343 https://pubmed.ncbi.nlm.nih.gov/1541094/' },
    { num: 11, text: 'Cantineau JP, Merckx P, Lambert Y et al. · Effect of epinephrine on end-tidal carbon dioxide pressure during prehospital cardiopulmonary resuscitation. Am J Emerg Med 1994;12(3):267-270 https://pubmed.ncbi.nlm.nih.gov/8179728/' },
    { num: 12, text: 'Roh YI, Kim HI, Kim SJ et al. · End-tidal carbon dioxide after sodium bicarbonate infusion during mechanical ventilation or ongoing cardiopulmonary resuscitation. Am J Emerg Med 2024;76:211-216 https://pubmed.ncbi.nlm.nih.gov/38096770/' },
    { num: 13, text: 'Grmec S · Comparison of three different methods to confirm tracheal tube placement in emergency intubation. Intensive Care Med 2002;28(6):701-704 https://pubmed.ncbi.nlm.nih.gov/12107674/' },
    { num: 14, text: 'Li J · Capnography alone is imperfect for endotracheal tube placement confirmation during emergency intubation. J Emerg Med 2001;20(3):223-229 https://pubmed.ncbi.nlm.nih.gov/11267809/' },
    { num: 15, text: 'Silvestri S, Ralls GA, Krauss B et al. · The effectiveness of out-of-hospital use of continuous end-tidal carbon dioxide monitoring on the rate of unrecognized misplaced intubation within a regional emergency medical services system. Ann Emerg Med 2005;45(5):497-503 https://pubmed.ncbi.nlm.nih.gov/15855946/' },
    { num: 16, text: 'Sum Ping ST, Mehta MP, Symreng T · Reliability of capnography in identifying esophageal intubation with carbonated beverage or antacid in the stomach (swine). Anesth Analg 1991;73(3):333-337 https://pubmed.ncbi.nlm.nih.gov/1907817/' },
    { num: 17, text: 'Burton JH, Harrah JD, Germann CA, Dillon DC · Does end-tidal carbon dioxide monitoring detect respiratory events prior to current sedation monitoring practices? Acad Emerg Med 2006;13(5):500-504 https://pubmed.ncbi.nlm.nih.gov/16569750/' },
    { num: 18, text: 'Deitch K, Miner J, Chudnofsky CR, Dominici P, Latta D · Does end tidal CO2 monitoring during emergency department procedural sedation and analgesia with propofol decrease the incidence of hypoxic events? Ann Emerg Med 2010;55(3):258-264 https://pubmed.ncbi.nlm.nih.gov/19783324/' },
    { num: 19, text: 'Deitch K, Chudnofsky CR, Dominici P · The utility of supplemental oxygen during emergency department procedural sedation with propofol: a randomized, controlled trial. Ann Emerg Med 2008;52(1):1-8 https://pubmed.ncbi.nlm.nih.gov/18294729/' },
    { num: 20, text: 'Waugh JB, Epps CA, Khodneva YA · Capnography enhances surveillance of respiratory events during procedural sedation: a meta-analysis. J Clin Anesth 2011;23(3):189-196 https://pubmed.ncbi.nlm.nih.gov/21497076/' },
    { num: 21, text: 'Saunders R, Struys MMRF, Pollock RF et al. · Patient safety during procedural sedation using capnography monitoring: a systematic review and meta-analysis. BMJ Open 2017;7(6):e013402 https://pubmed.ncbi.nlm.nih.gov/28667196/' },
    { num: 22, text: 'Hawryluk GWJ, Lulla A, Bell R, Jagoda A et al. (Brain Trauma Foundation) · Guidelines for Prehospital Management of Traumatic Brain Injury, 3rd Edition: Executive Summary. Neurosurgery 2023 https://pubmed.ncbi.nlm.nih.gov/37750693/' },
    { num: 23, text: 'Sardesai N, Hibberd O, Price J, Ercole A, Barnard EBG · Agreement between arterial and end-tidal carbon dioxide in adult patients admitted with serious traumatic brain injury. PLoS One 2024;19(2):e0297113 https://pubmed.ncbi.nlm.nih.gov/38306331/' },
    { num: 24, text: 'Doppmann P, Meuli L, Sollid SJM et al. · End-tidal to arterial CO2 gradient is associated with increased mortality in traumatic brain injury. Sci Rep 2021;11:10391 https://pubmed.ncbi.nlm.nih.gov/34001982/' },
    { num: 25, text: 'Lecompte-Osorio P, Pearson SD, Pieroni CH et al. · Bedside estimates of dead space using end-tidal CO2 are independently associated with mortality in ARDS. Crit Care 2021;25:333 https://pubmed.ncbi.nlm.nih.gov/34526077/' },
    { num: 26, text: 'Fearon DM, Steele DW · End-tidal carbon dioxide predicts the presence and severity of acidosis in children with diabetes. Acad Emerg Med 2002;9(12):1373-1378 https://pubmed.ncbi.nlm.nih.gov/12460840/' },
    { num: 27, text: 'Soleimanpour H, Taghizadieh A, Niafar M et al. · Predictive value of capnography for suspected diabetic ketoacidosis in the emergency department. West J Emerg Med 2013 https://pubmed.ncbi.nlm.nih.gov/24381677/' },
    { num: 28, text: 'Kartal M, Eray O, Rinnert S et al. · ETCO2: a predictive tool for excluding metabolic disturbances in nonintubated patients. Am J Emerg Med 2011 https://pubmed.ncbi.nlm.nih.gov/20825776/' },
    { num: 29, text: 'Bhattaram S, Shinde VS, Khumujam PP et al. · Capnography as a tool for triaging and diagnosis of diabetic ketoacidosis in the emergency department: a prospective observational study. Turk J Emerg Med 2023 https://pubmed.ncbi.nlm.nih.gov/37529786/' },
    { num: 30, text: 'Hunter C, Putman M, Foster J et al. · Utilizing end-tidal carbon dioxide to diagnose diabetic ketoacidosis in prehospital patients with hyperglycemia. Prehosp Disaster Med 2020 https://pubmed.ncbi.nlm.nih.gov/32290886/' },
    { num: 31, text: 'Peng P, Manini AF · Diagnostic utility of capnography in emergency department triage for screening acidemia: a pilot study. Int J Emerg Med 2024;17:57 https://pubmed.ncbi.nlm.nih.gov/38649817/' },
    { num: 32, text: 'Kline JA, Meek S, Boudrow D, Warner D, Colucciello S · Use of the alveolar dead space fraction (Vd/Vt) and plasma D-dimers to exclude acute pulmonary embolism in ambulatory patients. Acad Emerg Med 1997 https://pubmed.ncbi.nlm.nih.gov/9305426/' },
    { num: 33, text: 'Hemnes AR, Newman AL, Rosenbaum B et al. · Bedside end-tidal CO2 tension as a screening tool to exclude pulmonary embolism. Eur Respir J 2010 https://pubmed.ncbi.nlm.nih.gov/19717480/' },
    { num: 34, text: 'Ozdemir M, Sonmez BM, Yilmaz F, Yilmaz A, Duyan M, Komut S · Is bedside end-tidal CO2 measurement a screening tool to exclude pulmonary embolism in the emergency department? J Clin Med Res 2019;11(10):696-702 https://pubmed.ncbi.nlm.nih.gov/31636784/' },
    { num: 35, text: 'Hunter CL, Silvestri S, Dean M, Falk JL, Papa L · End-tidal carbon dioxide is associated with mortality and lactate in patients with suspected sepsis. Am J Emerg Med 2013 https://pubmed.ncbi.nlm.nih.gov/22867820/' },
    { num: 36, text: 'McGillicuddy DC, Tang A, Cataldo L, Gusev J, Shapiro NI · Evaluation of end-tidal carbon dioxide role in predicting elevated SOFA scores and lactic acidosis. Intern Emerg Med 2009 https://pubmed.ncbi.nlm.nih.gov/18418551/' },
    { num: 37, text: 'Bulger N, Harrington B, Krieger J et al. · Prehospital end-tidal carbon dioxide predicts hemorrhagic shock upon emergency department arrival. J Trauma Acute Care Surg 2021 https://pubmed.ncbi.nlm.nih.gov/34432752/' },
    { num: 38, text: 'Wilson BR, Bruno J, Duckwitz M et al. · Prehospital end-tidal CO2 as an early marker for transfusion requirement in trauma patients. Am J Emerg Med 2021 https://pubmed.ncbi.nlm.nih.gov/33041114/' },
    { num: 39, text: 'Al-Aomar S et al. · Utility of end-tidal CO2 as a predictor of mortality in trauma victims: a systematic review and meta-analysis. Am J Surg 2025;240:116130 https://pubmed.ncbi.nlm.nih.gov/39671972/' },
    { num: 40, text: 'Nik Hisamuddin NA, Rashidi A, Chew KS et al. · Correlations between capnographic waveforms and peak flow meter measurement in emergency department management of asthma. Int J Emerg Med 2009 https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2700227/' },
    { num: 41, text: 'Howe TA, Jaalam K, Ahmad R, Sheng CK, Nik Ab Rahman NH · The use of end-tidal capnography to monitor non-intubated patients presenting with acute exacerbation of asthma in the emergency department. J Emerg Med 2011;41(6):581-589 https://pubmed.ncbi.nlm.nih.gov/19272745/' },
    { num: 42, text: 'Truchot J, Gayet AR, Philippon AL et al. · End tidal carbon dioxide monitoring in acute asthma: a prospective pilot study in emergency department patients. Eur J Emerg Med 2019;26(6):412-416 https://pubmed.ncbi.nlm.nih.gov/30362973/' },
    { num: 43, text: 'Williams EE, Dassios T, Harris C, Greenough A · Capnography waveforms: basic interpretation in neonatal intensive care. Front Pediatr 2024;12:1396846 https://doi.org/10.3389/fped.2024.1396846' },
    { num: 44, text: 'Gutierrez JJ, Leturiondo M, Ruiz de Gauna S et al. · Enhancing ventilation detection during cardiopulmonary resuscitation by filtering chest compression artifact from the capnography waveform. PLoS One 2018;13(8):e0201565 https://doi.org/10.1371/journal.pone.0201565' },
    { num: 45, text: 'Chau JPC, Thompson DR, Fernandez R et al. · Using capnography to differentiate airway from gastrointestinal placement of nasogastric tubes: a prospective multicentre diagnostic accuracy study (nasogastric tubes, not endotracheal tubes). Crit Care 2026 https://doi.org/10.1186/s13054-026-06246-9' },
    { num: 46, text: 'Singh S, Shajahan S, Gupta P, Mahaseth R et al. · Cardiac oscillations in capnograph in a patient with cardiomegaly, abolished with PEEP (case letter). Indian J Anaesth 2023 https://pubmed.ncbi.nlm.nih.gov/37693032/' },
    { num: 47, text: 'Patel AJ, Choi CS, Giuffrida JG · Changes in end tidal CO2 and arterial blood gas levels after release of tourniquet. South Med J 1987;80(2):213-216 https://pubmed.ncbi.nlm.nih.gov/3101202/' },
    { num: 48, text: 'Lin HT, Wang SC, Zuo Z et al. · Increased requirement for minute ventilation and negative arterial to end-tidal carbon dioxide gradient may indicate malignant hyperthermia (case report). J Chin Med Assoc 2014;77(4):209-212 https://pubmed.ncbi.nlm.nih.gov/24560543/' },
    { num: 49, text: 'Damam S, Meshram RJ, Taksande A, Lohiya A · Navigating pediatric capnography: a comprehensive review of scope and limitations. Cureus 2024;16:e53289 https://pubmed.ncbi.nlm.nih.gov/38435961/' },
    { num: 50, text: 'Goli V, Webster LR, Lamson MJ et al. · Effects of concurrent intravenous morphine and naltrexone on end-tidal carbon dioxide (healthy opioid users, not overdose patients). Harm Reduct J 2012;9:13 https://pubmed.ncbi.nlm.nih.gov/22420453/' },
    { num: 51, text: 'Panchal AR, Bartos JA, Cabañas JG et al. · Part 3: Adult Basic and Advanced Life Support: 2020 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation 2020;142(16 Suppl 2):S366-S468 https://pubmed.ncbi.nlm.nih.gov/33081529/' },
    { num: 52, text: 'Wigginton JG, Agarwal S, Bartos JA et al. · Part 9: Adult Advanced Life Support: 2025 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation 2025;152(16 Suppl 2):S538-S577 https://pubmed.ncbi.nlm.nih.gov/41122884/' },
];
export const ETCO2_MODULE_LABELS = [
    'First look',
    'Reading the waveform',
    'Tube confirmation',
    'Cardiac arrest',
    'Sedation and drowsy patients',
    'Ventilated patients',
    'Not intubated: uses and pitfalls',
];
export const ETCO2_CRITICAL_ACTIONS = [
    { text: 'A flat trace after intubation means the tube is in the esophagus until proven otherwise: take it out and ventilate by mask or supraglottic airway unless you can quickly prove it is in the trachea', nodeId: 'etco2-nowave-pulse' },
    { text: 'In cardiac arrest a flat trace still means exclude esophageal intubation: arrest does not explain a flat trace', nodeId: 'etco2-nowave-arrest' },
    { text: 'Sustained CO2 means at least seven breaths of the same or rising height with a peak more than 7.5 mmHg above baseline', nodeId: 'etco2-nowave' },
    { text: 'Never stop a resuscitation on one ETCO2 number: ILCOR 2020 recommends against it', nodeId: 'etco2-prognosis' },
    { text: 'A jump in ETCO2 after sodium bicarbonate is not a pulse: it fades within minutes', nodeId: 'etco2-rosc' },
    { text: 'In sedation, a flat or falling trace comes before the oxygen level falls: act on it', nodeId: 'etco2-sed-act' },
    { text: 'A trace that goes flat on a ventilated patient is a tube or circuit problem until proven otherwise', nodeId: 'etco2-lost' },
    { text: 'In head injury keep ETCO2 at 35 to 45 mmHg and avoid below 35; confirm with a blood gas because the gap is unreliable', nodeId: 'etco2-tbi' },
    { text: 'A low ETCO2 does not make the diagnosis of DKA, and a normal value does not rule it out when the patient is tiring: confirm with a blood gas and ketones', nodeId: 'etco2-dka' },
    { text: 'ETCO2 alone cannot rule out pulmonary embolism', nodeId: 'etco2-pe' },
];
export const ETCO2_NODES = [
    // ------------------------------------------------------------------ Module 1: First look
    {
        id: 'etco2-start',
        type: 'question',
        module: 1,
        title: 'End-tidal CO2: what are you using it for?',
        body: `[End-Tidal CO2 Steps Summary](#/info/etco2-steps)

End-tidal CO2 (ETCO2) is the CO2 at the end of an exhaled breath. It reflects three things at once: ventilation, blood flow through the lungs, and CO2 production. [25][46] The shape of the trace tells you as much as the number: whether the tube is in the airway, whether air is getting out of the lungs, and whether CPR is moving blood.

Pick what you are doing now. To match a shape on the screen, open the [waveform atlas](#/info/etco2-atlas).

Every number in this consult comes from a named paper or guideline. Where sources disagree, both sides are shown. The numbers support your judgment and do not replace it.`,
        options: [
            { label: 'No waveform after intubation', description: 'Flat line, fading breaths, or a small trace', next: 'etco2-nowave', urgency: 'critical' },
            { label: 'Cardiac arrest', description: 'CPR quality, return of circulation, when to stop', next: 'etco2-arrest', urgency: 'critical' },
            { label: 'The number or trace suddenly changed', description: 'Ventilated patient: dropped, rose or went flat', next: 'etco2-sudden', urgency: 'urgent' },
            { label: 'Sedation, or a drowsy patient who is not intubated', description: 'Slow or absent breathing before the oxygen level falls', next: 'etco2-sed', urgency: 'urgent' },
            { label: 'Ventilated patient', description: 'Head injury, comparing with a blood gas, troubleshooting', next: 'etco2-vent' },
            { label: 'Not intubated: DKA, asthma, sepsis, PE, trauma', description: 'What each study found, side by side', next: 'etco2-nonintub' },
            { label: 'Learn the waveform', description: 'Phases, angles, normal values, the gap with PaCO2', next: 'etco2-normal' },
        ],
        citation: [4, 25, 46],
        summary: 'A flat trace after intubation or in arrest comes first. Otherwise pick what you are using ETCO2 for.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'etco2-gap', label: 'ETCO2 and PaCO2 gap' },
            { id: 'etco2-dka-screen', label: 'ETCO2 and DKA: what each study says' },
        ],
    },
    // ------------------------------------------------------------------ Module 2: Reading the waveform
    {
        id: 'etco2-normal',
        type: 'question',
        module: 2,
        title: 'The normal capnogram, phase by phase',
        body: `**Naming used here**
Phase 0 is inspiration, when CO2 falls to the baseline. Phase I is the flat baseline at the start of expiration, gas from the airways that carries no CO2. Phase II is the steep upstroke. Phase III is the plateau, which slopes up slightly. The ETCO2 is the highest point, at the end of phase III. [6][44]

**The naming differs between sources**

| Source | Naming |
|---|---|
| Kodali and Gutierrez (used here) | Phase 0 inspiration; I baseline; II upstroke; III plateau, ETCO2 at its end [6][44] |
| Williams | Three phases: I early expiration with little or no CO2; II rapid rise; III alveolar plateau and the ETCO2 point [43] |
| Damam review | Four phases: I inspiratory baseline; II upstroke; III plateau with a positive slope; IV terminal upswing [49] |
| US Navy review | Points A to E: A to B dead space; B to C upstroke; C to D plateau; ETCO2 at D; D to E inspiration [7] |

**Normal range, as each source states it**

| Source | Value |
|---|---|
| Brain Trauma Foundation, prehospital | ETCO2 35 to 45 mmHg is the target range for ventilation [22] |
| Pediatric reviews | 35 to 45 mmHg accepted for all ages; 36 to 40 typical in spontaneously breathing children [49] |
| US Navy review | PaCO2 about 40 mmHg; normal ETCO2 about 35 to 38 mmHg [7] |

**Angles**
The alpha angle (between phase II and phase III) is given as about 100 degrees in one text and 108 degrees for a normal trace in the same review's Figure 4, against 140 degrees during bronchospasm. The beta angle (between phase III and the downstroke) is about 90 degrees; above 90 suggests rebreathing. [6] The sources use different cut-offs, so do not use one angle as a rule. In an ED asthma study the alpha angle and phase III slope improved with treatment (both p < 0.001) and the phase II slope did not (p = 0.35). [41]`,
        options: [
            { label: 'Match a shape on the screen', description: 'Pattern atlas: flat, fading, sloping, dips, rising baseline', next: 'etco2-patterns' },
            { label: 'ETCO2 against PaCO2: the gap and dead space', description: 'What the difference means, and what widens it', next: 'etco2-gap' },
        ],
        citation: [6, 7, 22, 41, 43, 44, 49],
        summary: 'Phase III ends at the ETCO2. Match the trace on the monitor to the atlas, or read the gap with PaCO2.',
        images: [
            {
                src: 'images/etco2/etco2-normal-phases.png',
                alt: 'A capnogram of two breaths on a plot of CO2 in mmHg against time. The trace falls steeply in phase 0, sits at zero in phase I, rises steeply in phase II, then slopes gently upward through phase III to a dotted line marked ETCO2 near 40 mmHg. A bar below marks inspiration and expiration.',
                caption: 'Normal capnogram: phases 0, I, II and III, with the ETCO2 at the end of phase III. Image: Gutierrez JJ et al., PLoS One 2018, Fig 1, CC BY 4.0, resized.',
            },
        ],
    },
    {
        id: 'etco2-gap',
        type: 'info',
        module: 2,
        title: 'ETCO2 against PaCO2: the gap and dead space',
        body: `**The gap**
ETCO2 is lower than PaCO2 because part of each breath fills airways that do not exchange gas (dead space). The difference, PaCO2 minus ETCO2, is the gap. [6][43]

**How big is the gap? The sources do not agree**

| Source | What was found |
|---|---|
| 2014 review | About 5 mmHg in healthy people [6] |
| US Navy review | 3.5 to 4.6 mmHg in the anesthesia papers it cites [7] |
| Ventilated preterm infants | Mean 0.54 kPa (about 4 mmHg), wider in sicker lungs [43] |
| Serious head injury on admission, 695 patients | Median 0.8 kPa (about 6 mmHg). PaCO2 and ETCO2 agreed poorly (R2 0.149) [23] |
| Head injury on arrival | Mean 1.64 kPa (about 12 mmHg); larger in those who died (2.26 vs 1.42 kPa) [24] |
| Trauma meta-analysis | 6.8 mmHg in survivors, 15.0 mmHg in deaths [39] |

Often taught, but we found no source: a normal gap of 2 to 5 mmHg.

**Dead space fraction**
(PaCO2 minus ETCO2) divided by PaCO2. This is the simplified Enghoff form of the Bohr equation. True dead space needs expired gas collected over minutes. [25] In ARDS the arterial to end-tidal difference was independently linked to death. [25] In one ED study of possible PE the dead space fraction was 0.31 with PE and 0.06 without, and 0.2 was the cut-off for "normal". [32]

**What widens the gap**
Low cardiac output sends less CO2 to the lungs. [6] In ARDS the listed mechanisms are alveolar capillary injury, small clots in the lung vessels, ventilation-perfusion mismatch and right heart strain. [25]

The tool below does the arithmetic and sets your numbers beside these values.`,
        next: 'etco2-patterns',
        citation: [6, 7, 23, 24, 25, 32, 39, 43],
        summary: 'The gap is PaCO2 minus ETCO2; it widens with less blood flow and more dead space. Enter both in the gap tool.',
        calculatorLinks: [{ id: 'etco2-gap', label: 'ETCO2 and PaCO2 gap' }],
    },
    {
        id: 'etco2-patterns',
        type: 'question',
        module: 2,
        title: 'Atlas: which shape is on the screen?',
        body: `Pick the closest match. Each card shows the trace, what it usually means in the sources, and what to do. The [waveform atlas page](#/info/etco2-atlas) lays every pattern out on one page with its credit.

Compare the shape of several breaths, not one. A single odd breath can be a cough or a movement.`,
        options: [
            { label: 'Flat line, no waveform', description: 'After intubation, or in a ventilated patient', next: 'etco2-nowave', urgency: 'critical' },
            { label: 'Breaths fading, or one spike that dies away', description: 'Not sustained: esophagus or stomach gas', next: 'etco2-notsustained', urgency: 'critical' },
            { label: 'Plateau slopes up: shark fin', description: 'Airflow out of the lungs is obstructed or uneven', next: 'etco2-p-shark' },
            { label: 'Baseline lifting off zero', description: 'Rebreathing', next: 'etco2-p-rebreath' },
            { label: 'Dips or notches in the plateau', description: 'Breathing against the ventilator, or the heartbeat', next: 'etco2-p-dips' },
            { label: 'Height falling or rising, rate changing', description: 'Over- or under-ventilation, falling blood flow', next: 'etco2-p-trend' },
            { label: 'Waves from chest compressions', description: 'During CPR', next: 'etco2-cpr-quality' },
            { label: 'Step up that stays up after CPR', description: 'Return of circulation, or bicarbonate', next: 'etco2-rosc' },
            { label: 'Noisy, irregular trace', description: 'Water in the line, sensor problems', next: 'etco2-pitfalls-node' },
        ],
        citation: [43, 44, 4],
        summary: 'Match the shape of several breaths to a card: flat and fading traces need action first.',
        safetyLevel: 'warning',
    },
    {
        id: 'etco2-p-shark',
        type: 'result',
        module: 2,
        title: 'Shark fin: a plateau that slopes up',
        body: `**What you see**
No flat plateau. The upstroke is rounded, the plateau slants steadily upward, then the trace falls abruptly. [43]

**What the sources say it means**

| Source | What it says |
|---|---|
| Williams 2024 | A consistent upward slant in the third phase, "shark fin". Seen with uneven emptying of the lungs and increased expiratory resistance, for example bronchopulmonary dysplasia [43] |
| Hisamuddin 2009 (ED asthma) | Bronchospasm: the upstroke loses its steepness, the alpha angle widens, phase III steepens, and in severe cases a shark fin appears. The study left out the sickest patients and its traces were trapezoid [40] |
| Kodali 2014 | Alpha angle 108 degrees normal and 140 degrees in bronchospasm [6] |
| Howe 2011 (30 ED asthma patients) | Alpha angle and phase III slope improved with treatment (p < 0.001 each). Peak flow agreed poorly with every capnogram measure [41] |

The drawing below sets a normal trace beside a shark fin.`,
        recommendation: 'A sloping plateau means obstructed or uneven airflow out of the lungs. Look for bronchospasm, treat what you find, and watch whether the plateau flattens.',
        confidence: 'recommended',
        citation: [6, 40, 41, 43],
        summary: 'A plateau that slopes up means obstructed airflow out of the lungs: treat the cause and watch whether it flattens.',
        safetyLevel: 'warning',
        images: [
            {
                src: 'images/etco2/etco2-neonatal-patterns-1.jpg',
                alt: 'Four schematic red capnogram traces labelled A to D. A is a normal rectangular trace with PaCO2 and ETCO2 dashed lines. B is a normal trace with a jagged plateau. C is five breaths whose plateau slopes steeply upward to a peak, the shark fin. D is one normal breath followed by a small bump and then a flat line.',
                caption: 'Panel C is the shark fin. A normal, B water in the circuit, D tube dislodged or disconnected. Image: Williams EE et al., Front Pediatr 2024, Fig 1, CC BY 4.0, unmodified. Neonatal schematic; the shapes apply at any age.',
            },
            {
                src: 'images/etco2/etco2-schem-alpha.svg',
                alt: 'Two schematic capnograph screens, three breaths each. Top, normal: a near-vertical upstroke, an almost flat plateau, a sharp fall to zero, and an arc marking the alpha angle. Bottom, bronchospasm: a slurred upstroke that climbs with no plateau to a peak at the end of the breath, the shark fin.',
                caption: 'Top: normal. Bottom: bronchospasm (shark fin). The arc shows where the alpha angle is measured. Image: schematic trace drawn for myMedKitt from Williams 2024 and Hisamuddin 2009. Not a patient recording, and not drawn to measure angles.',
            },
        ],
    },
    {
        id: 'etco2-p-rebreath',
        type: 'result',
        module: 2,
        title: 'Baseline not returning to zero: rebreathing',
        body: `**What you see**
The baseline stays above zero between breaths and each breath starts higher than the last. The ETCO2 value rises over consecutive breaths. [43]

**What the sources say it means**
The patient is breathing back in some of their own exhaled gas. Williams gives two causes: a breath that is too small, and extra dead space in the apparatus. [43] A beta angle above 90 degrees also suggests rebreathing. [6]`,
        recommendation: 'The patient is breathing back in some of their own exhaled gas. Check for too small a breath and for extra dead space in the circuit or adapter, fix it, and confirm the baseline returns to zero.',
        confidence: 'recommended',
        citation: [6, 43],
        summary: 'A baseline that lifts off zero means rebreathing: check the breath size and any extra dead space in the circuit.',
        safetyLevel: 'warning',
        images: [
            {
                src: 'images/etco2/etco2-neonatal-patterns-2.jpg',
                alt: 'Four schematic red capnogram traces labelled A to D. A shows four breaths with a dashed arrow labelled rising baseline: each breath starts and ends higher. B is three breaths with a small dip in the plateau. C is seven breaths that get smaller. D is three breaths that get taller with a long flat gap after the first.',
                caption: 'Panel A is rebreathing with a rising baseline. B asynchrony, C hyperventilation, D hypoventilation. Image: Williams EE et al., Front Pediatr 2024, Fig 2, CC BY 4.0, unmodified. Neonatal schematic; the shapes apply at any age.',
            },
        ],
    },
    {
        id: 'etco2-p-dips',
        type: 'result',
        module: 2,
        title: 'Dips in the plateau',
        body: `**Two different causes, two different clues**

| Clue | What it fits |
|---|---|
| One dip near the end of expiration, not every breath, lining up with the patient's own efforts | Breathing out of step with the ventilator. Williams calls this "beaking": the patient tries to breathe in during expiration. It also occurs when flow is too low to trigger the ventilator. The flow and volume waveforms help confirm it [43] |
| A row of small regular dips on the plateau or the falling part, at the heart rate and faster than the breathing rate | Cardiogenic oscillations. In one case the dips matched the heart rhythm, ETCO2 swung between 17 and 45 mmHg, the dips went away with PEEP 4 cmH2O and returned when PEEP was off. The patient had cardiomegaly. Oscillations can make the ETCO2 reading inaccurate [46] |

A single dip is sometimes called a "curare cleft". Our sources do not define that term, so this card describes the pattern only.

The oscillation finding comes from one case.

During CPR the waves come from compressions: see [CPR quality](#/node/etco2-cpr-quality).`,
        recommendation: 'Work out whether the dips follow the patient\'s own breathing efforts or the pulse. If they follow breathing efforts, check the flow and volume waveforms for asynchrony. If they follow the pulse, read the ETCO2 number with care because it may be inaccurate.',
        confidence: 'recommended',
        citation: [43, 46],
        summary: 'Dips that follow breathing efforts mean asynchrony; dips at the pulse rate are cardiac oscillations: read the number with care.',
        safetyLevel: 'warning',
        images: [
            {
                src: 'images/etco2/etco2-schem-notch.svg',
                alt: 'A schematic capnograph screen with four breaths. The first and fourth are normal. The middle two have a V-shaped dip in the last third of the plateau, labelled dip before the end of expiration.',
                caption: 'Image: schematic trace drawn for myMedKitt from the description of asynchrony in Williams 2024. Not a patient recording.',
            },
            {
                src: 'images/etco2/etco2-schem-oscillations.svg',
                alt: 'A schematic capnograph screen with three breaths. Each plateau carries a row of small regular dips, labelled one dip per heartbeat.',
                caption: 'Image: schematic trace drawn for myMedKitt from the case description in Singh 2023. Not a patient recording.',
            },
        ],
    },
    {
        id: 'etco2-p-trend',
        type: 'result',
        module: 2,
        title: 'Height and rate changing from breath to breath',
        body: `**Read the rate first**

| What the trace does | What it fits |
|---|---|
| Height falls and breathing speeds up | Hyperventilation [43] |
| Height rises, breathing slows, long gaps | Hypoventilation [43] |
| Height falls, rate unchanged, each breath still a normal shape | Falling blood flow through the lungs: less CO2 is delivered. Falling cardiac output lowers ETCO2 [6] |

Causes of a higher or lower number in a ventilated patient are on [Number fell](#/node/etco2-fall) and [Number rose](#/node/etco2-rise).`,
        recommendation: 'Look at the breathing rate first: fast with falling height is hyperventilation, slow with rising height is hypoventilation. If the rate is steady and the height falls, check pulse and blood pressure.',
        confidence: 'recommended',
        citation: [6, 43],
        summary: 'Fast with falling height is over-ventilation; slow with rising height is under-ventilation. Steady rate, falling height: check perfusion.',
        safetyLevel: 'warning',
        images: [
            {
                src: 'images/etco2/etco2-neonatal-patterns-2.jpg',
                alt: 'Four schematic red capnogram traces labelled A to D. C is seven breaths that get smaller and closer together. D is three breaths that get taller with a long flat gap after the first.',
                caption: 'Panel C is hyperventilation (falling height, faster rate). Panel D is hypoventilation (rising height, slower rate). Image: Williams EE et al., Front Pediatr 2024, Fig 2, CC BY 4.0, unmodified. Neonatal schematic; the shapes apply at any age.',
            },
            {
                src: 'images/etco2/etco2-schem-fall.svg',
                alt: 'A schematic capnograph screen with seven breaths of normal shape, each a little lower than the one before.',
                caption: 'Image: schematic trace drawn for myMedKitt. Direction only, from Kodali 2014 (falling cardiac output lowers ETCO2). Not a patient recording.',
            },
        ],
    },
    // ------------------------------------------------------------------ Module 3: Tube confirmation
    {
        id: 'etco2-nowave',
        type: 'question',
        module: 3,
        title: 'No waveform after intubation',
        body: `**A flat trace after intubation is an esophageal tube until you have excluded it.** The Association of Anaesthetists says so, and says it includes cardiac arrest. [2] The Difficult Airway Society says no exhaled CO2 means the lungs are not being ventilated. [3] The PUMA guideline adds that cardiac arrest "certainly does not explain a flat trace". [4]

**What counts as sustained exhaled CO2 (PUMA). All four must be true:**
1. The height rises in exhalation and falls in inspiration.
2. The height stays the same or rises over at least seven breaths.
3. The peak is more than 1 kPa (7.5 mmHg) above the baseline.
4. The reading makes clinical sense.

If these are not met, esophageal intubation must be actively excluded. Not meeting them does not prove the tube is in the esophagus, but the risk is too high to accept. [4]

**Do not count on the chest exam.** PUMA says clinical examination should not be used to exclude esophageal intubation. [4]`,
        options: [
            { label: 'Flat line, patient has a pulse', description: 'The tube is in the wrong place until proven otherwise', next: 'etco2-nowave-pulse', urgency: 'critical' },
            { label: 'Flat or very low, patient in cardiac arrest', description: 'Arrest does not explain a flat trace', next: 'etco2-nowave-arrest', urgency: 'critical' },
            { label: 'Already ventilated, the trace just went flat', description: 'Check patient, connections and tube', next: 'etco2-lost', urgency: 'critical' },
            { label: 'A trace is there, but fading or low', description: 'Count seven breaths', next: 'etco2-notsustained', urgency: 'critical' },
            { label: 'A trace is there and meets all four checks', description: 'What it proves and what it does not', next: 'etco2-confirmed' },
            { label: 'How accurate are the tests?', description: 'Waveform, color change, chest exam', next: 'etco2-confirm-accuracy' },
        ],
        citation: [2, 3, 4],
        summary: 'A flat trace after intubation means esophageal until excluded. Sustained means seven breaths, same or rising height, peak over 7.5 mmHg.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'difficult-airway-bougie', label: 'Difficult airway: bougie first', kind: 'tree' },
            { id: 'cricothyrotomy', label: 'Cricothyrotomy', kind: 'tree' },
        ],
    },
    {
        id: 'etco2-nowave-pulse',
        type: 'result',
        module: 3,
        title: 'Flat trace, patient has a pulse',
        body: `**What the guideline says to do (PUMA)**
1. The default response when sustained exhaled CO2 cannot be detected is to remove the tube and ventilate with 100% oxygen by facemask or supraglottic airway. This holds even when the intubation seemed uneventful and you are sure of the position. [4]
2. If removing the tube is considered dangerous, exclude esophageal placement urgently with repeat laryngoscopy, flexible bronchoscopy, ultrasound or an esophageal detector device. [4]
3. Remove the tube if any of these is true: esophageal placement cannot be excluded; sustained CO2 cannot be restored; the oxygen saturation falls before it is restored. [4]

**Why a pulse matters**
An exhaled CO2 below 7.5 mmHg is highly unlikely after tracheal intubation in a patient with a spontaneous cardiac output. [4]

**Other causes of a trace that disappears**
A tube that is dislodged, blocked or kinked, or a ventilator that is disconnected. [43] PUMA also lists unrecognized cardiac arrest, pulmonary embolus, tension pneumothorax and severe bronchospasm among patient causes of no CO2. [4] Check the sample line and connections at the same time, but do not let that delay the decision. [4]

If you must change the plan for the airway: [Difficult airway, bougie first](#/tree/difficult-airway-bougie) and [Cricothyrotomy](#/tree/cricothyrotomy).`,
        recommendation: 'Take the tube out and ventilate with 100% oxygen by facemask or supraglottic airway, unless you can quickly prove it is in the trachea by another method. Do not rely on listening to the chest.',
        confidence: 'definitive',
        citation: [3, 4, 43],
        summary: 'No sustained CO2 with a pulse: remove the tube and ventilate with 100% oxygen by mask or supraglottic airway.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'difficult-airway-bougie', label: 'Difficult airway: bougie first', kind: 'tree' },
            { id: 'cricothyrotomy', label: 'Cricothyrotomy', kind: 'tree' },
        ],
        images: [
            {
                src: 'images/etco2/etco2-schem-not-in-trachea.svg',
                alt: 'Three schematic capnograph screens. First, a flat line at zero. Second, breaths that get smaller each time and fall under a dashed 7.5 mmHg line. Third, seven or more breaths of equal height well above the 7.5 mmHg line.',
                caption: 'Top screen: no waveform. Middle: fading, not sustained. Bottom: sustained. Image: schematic traces drawn for myMedKitt from Association of Anaesthetists 2021 and PUMA 2022 (7 breaths, 7.5 mmHg). Not a patient recording.',
            },
        ],
    },
    {
        id: 'etco2-nowave-arrest',
        type: 'result',
        module: 3,
        title: 'Flat or very low trace in cardiac arrest',
        body: `**Arrest does not explain a flat trace**
The Association of Anaesthetists: if the trachea is intubated, even during cardiac arrest, an attenuated trace will be present. [2] PUMA: with high-quality compressions, arrest cannot be assumed to be the cause of failing the criteria, and failing them should prompt exclusion of esophageal intubation. [4]

**What PUMA says to do first**
1. If the peak is below 7.5 mmHg, check for a spontaneous cardiac output.
2. If there is none, start high-quality chest compressions.
3. If the height stays below 7.5 mmHg after that, the criteria for sustained CO2 are not met. Treat as possible esophageal intubation and exclude it. [4]

**The low-flow caveat, both ways**
A level below 7.5 mmHg during compressions "would generally reflect either an incorrectly placed tube or a very high likelihood of a poor outcome from resuscitation". [4] Cardiac arrest and bronchospasm are listed as confounders. [4] Color-change detectors may lose sensitivity at low CO2 in low-flow states. [6] A small waveform that repeats with each ventilation supports a tracheal tube. [2][6]

**Waveform capnography to confirm and monitor the tube during CPR** is a strong recommendation, based on low-quality evidence (ILCOR 2020). If it is not available, a color-change detector, an esophageal detector or ultrasound is the alternative. [1]`,
        recommendation: 'In arrest, a flat trace still means exclude the esophagus. Start good compressions and look again: a small waveform that keeps repeating supports a tracheal tube, and no waveform does not.',
        confidence: 'definitive',
        citation: [1, 2, 4, 6],
        summary: 'In arrest a flat trace still means exclude esophageal intubation: check for output, give compressions, look again.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'cardiac-arrest', label: 'Cardiac Arrest', kind: 'tree' }],
    },
    {
        id: 'etco2-notsustained',
        type: 'result',
        module: 3,
        title: 'Fading breaths or a single spike that dies away',
        body: `**This is not sustained exhaled CO2**
Count seven breaths. If the height does not hold or rise, or the peak stays under 7.5 mmHg above baseline, treat it as possible esophageal intubation. [4]

**Gas in the stomach can fool a detector**
PUMA lists causes of CO2 detection despite esophageal intubation: earlier carbonated drinks or antacids; stomach CO2 from endoscopy; long mask or supraglottic ventilation before intubation; rescue breaths from a bystander; a fistula between the trachea and esophagus; and an uncuffed tube high in the esophagus of a child. [4] The guideline adds that even these false positives will not usually produce sustained exhaled CO2. [4]

In pigs, a carbonated drink in the stomach gave a waveform in 5 of 6 animals during esophageal ventilation, and the end-expired CO2 reached 2.5% or more in two (highest 5.3%). [16]

**What it looks like**
In a study of nasogastric tubes (not endotracheal tubes), a false positive from the stomach was one spike to 47 mmHg that decayed over the next seconds. An airway placement showed 32 mmHg with a repeating trace. [45]

**What a sustained trace does and does not prove**
It excludes esophageal placement. It does not show the tube is in the right place in the airway: the tube could be in a bronchus or above the cords. [4]

**Often taught, but we found no source:** that six breaths is enough. PUMA says at least seven, and Kodali writes that stomach CO2 should be gone after seven waveforms. [4][6]`,
        recommendation: 'A trace that fades, or one spike that dies away, is not sustained exhaled CO2. Count seven breaths, and if the height is not holding, treat the tube as possibly esophageal and act as on the flat-trace card.',
        confidence: 'definitive',
        citation: [4, 6, 16, 45],
        summary: 'A fading trace or a single spike is not sustained CO2: count seven breaths and treat as esophageal if it does not hold.',
        safetyLevel: 'critical',
        images: [
            {
                src: 'images/etco2/etco2-schem-not-in-trachea.svg',
                alt: 'Three schematic capnograph screens. First, a flat line at zero. Second, breaths that get smaller each time and fall under a dashed 7.5 mmHg line. Third, seven or more breaths of equal height well above the 7.5 mmHg line.',
                caption: 'Middle screen is the fading pattern. Image: schematic traces drawn for myMedKitt from AAGBI 2021 and PUMA 2022. Not a patient recording.',
            },
            {
                src: 'images/etco2/etco2-ng-tube-stomach.png',
                alt: 'Five line graphs of CO2 in mmHg over about 70 seconds from nasogastric tubes. A shows a repeating trace around 20 to 30 mmHg. B is flat at zero. C is a single spike to 47 mmHg that decays to about 5 mmHg. D is two spikes to 22 and 31 mmHg that decay. E is one spike to 13 mmHg that decays.',
                caption: 'Nasogastric tube data, not endotracheal tubes. A airway placement, B stomach (0 mmHg), C to E false positives that decay. Image: Chau JPC et al., Crit Care 2026, Fig 4, CC BY 4.0, resized.',
            },
        ],
    },
    {
        id: 'etco2-confirmed',
        type: 'result',
        module: 3,
        title: 'A sustained waveform: what it proves',
        body: `**It proves** the tube is not in the esophagus. [4]

**It does not prove** the tube is in the right place in the airway. A tube in a bronchus or above the cords can still show CO2. [4]

**Keep it on.** ILCOR 2020 recommends waveform capnography to confirm and continuously monitor tube position during CPR, in addition to clinical assessment (strong recommendation, low-quality evidence). [1] The Brain Trauma Foundation says intubated prehospital patients need continuously monitored oxygenation, ETCO2 and frequent blood pressure. [22] The Association of Anaesthetists says capnography is also essential with supraglottic airways. [2]

**Why it matters**
In the UK audit of airway complications in ICU and ED, failure to use capnography contributed to 74% of cases of death or persistent brain injury. [5]`,
        recommendation: 'Sustained CO2 means the tube is not in the esophagus. Check tube depth by your usual method, and keep the waveform on continuously.',
        confidence: 'definitive',
        citation: [1, 2, 4, 5, 22],
        summary: 'Sustained CO2 excludes the esophagus but not a bronchus. Check depth and keep the waveform on continuously.',
        safetyLevel: 'warning',
    },
    {
        id: 'etco2-confirm-accuracy',
        type: 'result',
        module: 3,
        title: 'How accurate is each way of confirming the tube?',
        body: `**Waveform capnography: the studies do not agree on the size of the miss rate**

| Source | What it found |
|---|---|
| Grmec 2002, prehospital, 345 patients, 9 esophageal placements | Capnometry and capnography: sensitivity and specificity 100% outside cardiac arrest. Chest exam: 94% and 83%. In arrest, capnometry was 100% specific but only 88% sensitive [13] |
| Li 2001 meta-analysis, 2,192 intubations | Waveform or end-tidal capnography: sensitivity 93% (92 to 94), specificity 97% (93 to 99): 7% false negatives, 3% false positives. "No single method has perfect accuracy" [14] |
| Silvestri 2005, prehospital | Unrecognized misplaced tubes: 0% with continuous ETCO2, 23.3% (95% CI 13.4 to 36.0) without. A third of patients were in arrest [15] |
| Kodali 2014 review | Quotes 100% sensitivity and 100% specificity for waveform capnography during CPR. This is a review, not a primary study [6] |

**Guideline wording**
- Waveform capnography is "the gold standard" (Association of Anaesthetists 2021; Difficult Airway Society 2015). [2][3]
- Color-change detectors may be used where continuous electronic CO2 measurement is not possible, but PUMA does not advocate them because they are less accurate. [4]
- ILCOR 2020: if waveform capnography is not available, a color-change detector, an esophageal detector or ultrasound is an alternative. [1]

**Breaths to wait for**
Seven, for the waveform. See the fading-trace card for the six against seven question. [4][6]`,
        recommendation: 'Use waveform capnography whenever you can, and judge it by the seven-breath criteria. A color-change detector is a backup where a waveform is not available. No single test is perfect.',
        confidence: 'recommended',
        citation: [1, 2, 3, 4, 6, 13, 14, 15],
        summary: 'Waveform capnography is the standard: 93% sensitive and 97% specific in a meta-analysis, 100% in smaller studies.',
        safetyLevel: 'warning',
    },
    // ------------------------------------------------------------------ Module 4: Cardiac arrest
    {
        id: 'etco2-arrest',
        type: 'question',
        module: 4,
        title: 'Cardiac arrest: what do you need from the trace?',
        body: `During CPR the waveform shows two things: that the tube is in the airway, and how much blood the compressions are moving through the lungs. [6] A waveform that stays small but repeats supports a tracheal tube. [2][6]

The consult [Cardiac Arrest](#/tree/cardiac-arrest) and the page [ETCO2 in Cardiac Arrest](#/info/ca-etco2-guide) cover the wider resuscitation.`,
        options: [
            { label: 'Is CPR good enough?', description: 'Compression waves, the number to aim for', next: 'etco2-cpr-quality', urgency: 'critical' },
            { label: 'Has the heart restarted?', description: 'A rise that stays up, and what can fake it', next: 'etco2-rosc' },
            { label: 'Should we stop?', description: 'Levine and ILCOR side by side', next: 'etco2-prognosis', urgency: 'critical' },
            { label: 'Did a drug change the number?', description: 'Epinephrine and sodium bicarbonate', next: 'etco2-drugs' },
            { label: 'Check the tube', description: 'Flat or very low trace in arrest', next: 'etco2-nowave-arrest', urgency: 'critical' },
        ],
        citation: [2, 6],
        summary: 'In arrest, ETCO2 checks the tube and shows how much blood CPR is moving. Pick the question you need answered.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'cardiac-arrest', label: 'Cardiac Arrest', kind: 'tree' },
            { id: 'post-rosc', label: 'Post-ROSC care', kind: 'tree' },
        ],
    },
    {
        id: 'etco2-cpr-quality',
        type: 'result',
        module: 4,
        title: 'CPR quality: the waves and the number',
        body: `**What the waveform shows during CPR**
The height of the waveform reflects the blood that compressions move to the lungs. [6] Compressions also put waves on the trace. Gutierrez described three kinds: waves inside the plateau (type I), waves in the baseline (type II), and waves across both (type III). The compression rate shows up in the frequency analysis. [44] These waves make the true ETCO2 point hard to read.

**The number to aim for**
A 2014 review advises making every effort to reach an ETCO2 of at least 20 mmHg. A cardiac index of 1.6 to 1.9 L/min/m2 in CPR generally goes with values over 20. [6]

**What this means**
A low or falling value means less blood is reaching the lungs. Use it as a prompt to reassess compression quality and to look for other causes. [6]

**What AHA says**
AHA 2020: targeting compressions to an ETCO2 of at least 10 mmHg, and ideally 20 mmHg or higher, may be useful. This comes from the text supporting the recommendation; the recommendation itself (Class 2b) names no number. [51]`,
        recommendation: 'Use the height of each breath and the number as feedback on compressions. Aim for at least 20 mmHg, and when it is low or falling, reassess compression quality and look for other causes.',
        confidence: 'recommended',
        citation: [6, 44, 51],
        summary: 'Aim for ETCO2 of at least 20 mmHg during CPR. A low or falling value is a prompt to reassess compressions.',
        safetyLevel: 'critical',
        images: [
            {
                src: 'images/etco2/etco2-cpr-artifact.png',
                alt: 'Three panels of real capnograms recorded during CPR, each with two breaths on an axis of CO2 in mmHg from 0 to 40. Type I has waves of compression inside the plateau. Type II has waves in the baseline between breaths. Type III has waves across the whole breath.',
                caption: 'Compression waves on the trace during CPR: type I in the plateau, type II in the baseline, type III across both. Image: Gutierrez JJ et al., PLoS One 2018, Fig 2A, CC BY 4.0, cropped to the capnogram row.',
            },
        ],
    },
    {
        id: 'etco2-rosc',
        type: 'result',
        module: 4,
        title: 'Return of circulation: a rise that stays up',
        body: `**What the sources describe**
An abrupt and sustained increase in the height of the capnogram. [6] The drawing below shows small, compression-modulated breaths and then a step up to taller breaths that stay up.

**What can fake it: sodium bicarbonate**
In 33 patients the median peak ETCO2 rose from 21 to 41 mmHg after bicarbonate, in people on CPR and not. The rise began after a median 17 seconds (IQR 12 to 21), peaked at 35 seconds (27 to 52) and lasted a median 420 seconds (90 to 639). [12] A rise that fades within minutes after a dose is more likely the bicarbonate.

**What AHA says**
The 2020 algorithm lists an abrupt sustained rise, typically 40 mmHg or higher, as a sign of return of circulation; the same guideline says a rise of more than 10 mmHg may indicate it and no cutoff has been identified. The 2025 guideline keeps the rise and drops the 40. No source shows that reaching 35 to 40 mmHg proves return of circulation: the change from the earlier values is the clue. [51, 52]

After return of circulation: [Post-ROSC care](#/tree/post-rosc).`,
        recommendation: 'An abrupt rise that stays up fits return of circulation. Confirm it with your usual pulse and rhythm check, and ask whether sodium bicarbonate was just given: that can make a rise that fades within minutes.',
        confidence: 'recommended',
        citation: [6, 12, 51, 52],
        summary: 'A rise that stays up fits return of circulation. A rise that fades within minutes of bicarbonate is the drug, not a pulse.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'post-rosc', label: 'Post-ROSC care', kind: 'tree' }],
        images: [
            {
                src: 'images/etco2/etco2-schem-rosc.svg',
                alt: 'Two schematic capnograph screens. The top one shows four small breaths during compressions, then a dashed line marked pulse returns and four taller breaths. The bottom one is a trend: ETCO2 rises from 21 to 41 mmHg in about 35 seconds after sodium bicarbonate and drifts back by about 420 seconds.',
                caption: 'Top: return of circulation. Bottom: sodium bicarbonate (medians from Roh 2024: 21 to 41 mmHg, peak about 35 s, back by about 420 s). Image: schematic traces drawn for myMedKitt from Kodali 2014 and Roh 2024. Not a patient recording.',
            },
        ],
    },
    {
        id: 'etco2-prognosis',
        type: 'result',
        module: 4,
        title: 'Should we stop? The sources disagree',
        body: `**Side by side**

| Source | What it says |
|---|---|
| Levine 1997 (150 patients, out of hospital, electrical activity but no pulse) | ETCO2 of 10 mmHg or less at 20 minutes: sensitivity, specificity, positive and negative predictive value all 100% for death. Mean ETCO2 was 32.8 mmHg in survivors to admission and 4.4 mmHg in non-survivors. The authors wrote that CPR "may reasonably be terminated". The outcome was survival to hospital admission, with 35 survivors [8] |
| Paiva 2018 (17 observational studies, 6,198 patients) | Below 10 mmHg after 20 minutes: a 0.5% likelihood of return of circulation. An initial or 20-minute ETCO2 above 20 predicted return better than the 10 cut-off. The evidence is low quality, and trends may help more than static values [9] |
| ILCOR 2020 | Recommends against using ETCO2 cut-offs alone to predict death or to decide to stop (strong, low-quality). Suggests 10 mmHg or more after intubation or at 20 minutes may predict return of circulation (weak). Suggests 10 or more after intubation, or 20 or more at 20 minutes, may predict survival to discharge (weak, moderate) [1] |
| PUMA 2022 | Below 7.5 mmHg during compressions may mean a misplaced tube or a very poor outlook: check the tube first [4] |
| AHA | Intubated: failure to get above 10 mmHg after 20 minutes of ALS may be one part of the decision, never alone (Class 2b). Not intubated: do not use any ETCO2 cutoff to stop (Class 3: Harm) [51, 52] |

**The conflict**
Levine concluded CPR may be terminated at 10 mmHg or less. ILCOR recommends against deciding on that number alone.`,
        recommendation: 'Do not stop a resuscitation on one ETCO2 number. A value of 10 mmHg or less after 20 minutes of good CPR points to a poor outcome, but check the tube first and weigh it with the rest of the picture.',
        confidence: 'recommended',
        citation: [1, 4, 8, 9, 51, 52],
        summary: 'Do not stop on one ETCO2 number. 10 mmHg or less at 20 minutes points to a poor outcome: check the tube, then weigh the whole picture.',
        safetyLevel: 'critical',
    },
    {
        id: 'etco2-drugs',
        type: 'result',
        module: 4,
        title: 'Epinephrine and sodium bicarbonate change the number',
        body: `**Epinephrine: two studies, two sizes**

| Study | What it found |
|---|---|
| Callaham 1992 (64 patients, epinephrine 1 to 15 mg) | ETCO2 fell an average of 0.3 torr at 4 minutes. 33% no change, 28% up, 39% down. Prediction of return of circulation was not lost. Best to take the ETCO2 after stabilization and before epinephrine [10] |
| Cantineau 1994 (20 patients, asystole, 2 mg) | Mean ETCO2 fell from 16.7 to 12.6 mmHg (mean change 4.15, P < .0001). Single readings may be misleading [11] |

Both agree the effect varies from patient to patient.

**Sodium bicarbonate**
Median peak ETCO2 rose from 21 to 41 mmHg, beginning at about 17 seconds, peaking at about 35 seconds and lasting a median 7 minutes. [12]`,
        recommendation: 'Note the ETCO2 before giving epinephrine or bicarbonate, and read the next few minutes with care. Epinephrine can move the number either way, and bicarbonate pushes it up for several minutes.',
        confidence: 'recommended',
        citation: [10, 11, 12],
        summary: 'Write down the ETCO2 before epinephrine or bicarbonate. Epinephrine moves it either way; bicarbonate raises it for minutes.',
        safetyLevel: 'warning',
    },
    // ------------------------------------------------------------------ Module 5: Sedation and drowsy patients
    {
        id: 'etco2-sed',
        type: 'question',
        module: 5,
        title: 'Sedation, or a drowsy patient who is not intubated',
        body: `ETCO2 is read through a sampling cannula or mask on a spontaneously breathing patient. A flat or falling trace means breathing has slowed or stopped. In ED sedation studies this showed up before the oxygen level fell. [17][18] In the Burton study the ETCO2 change came first in 14 of 20 patients with a respiratory event. See [Procedural Sedation](#/tree/procedural-sedation) for the full sedation consult.

The Association of Anaesthetists says capnography should be used whenever verbal contact with the patient is lost during sedation. [2]`,
        options: [
            { label: 'The trace is flat or the number is climbing now', description: 'Slow breathing or apnea during sedation', next: 'etco2-sed-act', urgency: 'critical' },
            { label: 'What do the trials show?', description: 'Burton, Deitch, Waugh and Saunders', next: 'etco2-sed-evidence' },
        ],
        citation: [2, 17, 18],
        summary: 'A flat or falling trace during sedation means slow or absent breathing, before the oxygen level falls.',
        safetyLevel: 'warning',
        calculatorLinks: [
            { id: 'procedural-sedation', label: 'Procedural Sedation', kind: 'tree' },
            { id: 'rass', label: 'RASS sedation scale' },
        ],
    },
    {
        id: 'etco2-sed-act',
        type: 'result',
        module: 5,
        title: 'Flat trace or rising number during sedation',
        body: `**What the studies counted as respiratory depression**

| Study | Definition |
|---|---|
| Deitch 2010 (132 patients, propofol) | ETCO2 above 50 mmHg, **or** a 10% change from baseline, **or** loss of the waveform [18] |
| Deitch 2008 (110 patients) | SpO2 93% or less, **or** ETCO2 50 mmHg or more, **or** an absolute change from baseline of 10 mmHg or more, **or** loss of the waveform [19] |

The same group used a 10% change in one paper and a 10 mmHg change in the other. State which one you use.

**How much warning does it give?**
In the 2010 trial the capnography signal came before every hypoxic event: median 60 seconds (range 5 to 240) from the capnographic signal to hypoxia. Sensitivity was 100% and specificity 64%. [18] In the 2008 trial doctors recognized depression in 23 of 25 patients who became hypoxic, but in only 1 of 27 who met the ETCO2 criteria without becoming hypoxic. [19]

Rescue steps are in the [airway rescue page](#/info/ps-airway) of the sedation consult.`,
        recommendation: 'Act on the waveform now and do not wait for the oxygen level to fall. Open and support the airway as in the sedation airway rescue steps.',
        confidence: 'recommended',
        citation: [18, 19],
        summary: 'A flat or climbing trace came a median 60 seconds before hypoxia: open and support the airway without waiting.',
        safetyLevel: 'critical',
        calculatorLinks: [{ id: 'procedural-sedation', label: 'Procedural Sedation', kind: 'tree' }],
    },
    {
        id: 'etco2-sed-evidence',
        type: 'result',
        module: 5,
        title: 'What the sedation trials show',
        body: `| Study | What it found |
|---|---|
| Burton 2006 (60 ED sedations) | 20 patients (33%) had a respiratory event. ETCO2 was abnormal in 36 (60%). 17 of the 20 (85%) with events had ETCO2 findings of slow breathing or apnea. The ETCO2 change came before the oxygen change or visible slow breathing in 14 (70%). The abstract gives no numeric ETCO2 cut-off [17] |
| Deitch 2010 (RCT, 132 patients) | SpO2 under 93% in 17 of 68 (25%) with capnography against 27 of 64 (42%) blinded (P = .035; difference 17%, 95% CI 1.3 to 33%) [18] |
| Waugh 2011 meta-analysis (5 studies) | Respiratory depression was 17.6 times more likely to be detected with capnography (95% CI 2.5 to 122.1). The interval is very wide [20] |
| Saunders 2017 meta-analysis (13 RCTs, ambulatory surgery) | Fewer mild desaturations (RR 0.77, 0.67 to 0.89), fewer severe desaturations (RR 0.59, 0.43 to 0.81), less assisted ventilation (OR 0.47, 0.23 to 0.95). No significant difference in other outcomes such as aspiration or death [21] |

**Opioids**
In healthy opioid users, 30 mg of IV morphine raised the peak ETCO2 to 47.1 mmHg against 41.9 mmHg with placebo; with naltrexone the peak was 42.9 mmHg. These were not overdose patients. [50]`,
        recommendation: 'Use waveform capnography with pulse oximetry during sedation: it picks up slow or absent breathing earlier. The evidence for fewer serious outcomes is mixed, so it adds to a person watching the patient and does not replace one.',
        confidence: 'recommended',
        citation: [17, 18, 20, 21, 50],
        summary: 'Capnography finds slow breathing earlier and cut desaturation in trials; other outcomes did not change.',
        safetyLevel: 'warning',
    },
    // ------------------------------------------------------------------ Module 6: Ventilated patients
    {
        id: 'etco2-vent',
        type: 'question',
        module: 6,
        title: 'Ventilated patient',
        body: `Intubated patients need continuous monitoring of oxygenation, ETCO2 and blood pressure. [22] A trace that stays in its usual shape and range is the quickest check that the tube, the circuit and the patient's circulation are all working.

Compare each reading with this patient's own earlier readings and with a blood gas, because the gap between ETCO2 and PaCO2 differs between patients. [23][24]`,
        options: [
            { label: 'The number or trace suddenly changed', description: 'Flat, dropped or rose', next: 'etco2-sudden', urgency: 'urgent' },
            { label: 'Head injury, or raised pressure in the skull', description: 'Targets from the Brain Trauma Foundation', next: 'etco2-tbi' },
            { label: 'Comparing with a blood gas', description: 'Gap and dead space', next: 'etco2-abg' },
        ],
        citation: [22, 23, 24],
        summary: 'Keep the trace on continuously and compare each reading with this patient\'s own baseline and a blood gas.',
        safetyLevel: 'warning',
        calculatorLinks: [
            { id: 'ards-pbw-tidal-volume', label: 'ARDS tidal volume (PBW)' },
            { id: 'winters-formula', label: "Winter's formula" },
        ],
    },
    {
        id: 'etco2-sudden',
        type: 'question',
        module: 6,
        title: 'What did the trace do?',
        body: `Look at the shape of the last few breaths and the breathing rate before you decide. A flat line is a different problem from a lower number with a normal shape.`,
        options: [
            { label: 'It went flat, to zero', description: 'Tube, circuit or patient problem', next: 'etco2-lost', urgency: 'critical' },
            { label: 'It fell but the breaths keep their shape', description: 'Less CO2 delivered, or more blown off', next: 'etco2-fall' },
            { label: 'It rose', description: 'Hypoventilation, bicarbonate, restored circulation and others', next: 'etco2-rise' },
            { label: 'The baseline lifted off zero', description: 'Rebreathing', next: 'etco2-p-rebreath' },
            { label: 'Dips or oscillations in the plateau', description: 'Asynchrony or heartbeat', next: 'etco2-p-dips' },
        ],
        citation: [43],
        summary: 'Look at shape and rate first: a flat line is a tube or circuit emergency, a lower number with a normal shape is not.',
        safetyLevel: 'warning',
    },
    {
        id: 'etco2-lost',
        type: 'result',
        module: 6,
        title: 'The trace went flat on a ventilated patient',
        body: `**Causes the sources name**
- A tube that is dislodged, blocked or kinked, or a ventilator that is disconnected from the patient. The patient can also splint the breathing muscles hard enough to stop a breath. [43]
- On the patient side, PUMA lists unrecognized cardiac arrest, pulmonary embolus, tension pneumothorax and severe bronchospasm as causes of no CO2. [4]

**How to proceed**
1. Look at the patient: chest rise, pulse, oxygen saturation.
2. Check the connections and sample line.
3. If you cannot show quickly that the tube is in the trachea, treat it as esophageal and follow [No waveform after intubation](#/node/etco2-nowave-pulse). [4]`,
        recommendation: 'A flat trace on a ventilated patient is a tube or circuit problem until proven otherwise. Check the patient, the connections and the tube position at once, and if you cannot confirm the tube, treat it as esophageal.',
        confidence: 'recommended',
        citation: [4, 43],
        summary: 'A flat trace on a ventilated patient is a tube or circuit problem: check patient, connections and tube, then act as for an esophageal tube.',
        safetyLevel: 'critical',
        images: [
            {
                src: 'images/etco2/etco2-neonatal-patterns-1.jpg',
                alt: 'Four schematic red capnogram traces labelled A to D. D is one normal breath followed by a small bump and then a flat line at zero.',
                caption: 'Panel D: a normal breath, then a flat line when the tube is dislodged, blocked or disconnected. Image: Williams EE et al., Front Pediatr 2024, Fig 1, CC BY 4.0, unmodified. Neonatal schematic; the shapes apply at any age.',
            },
        ],
    },
    {
        id: 'etco2-fall',
        type: 'result',
        module: 6,
        title: 'The number fell and the breaths keep their shape',
        body: `**What the sources link to a lower ETCO2**

| Cause | What the source says |
|---|---|
| Hyperventilation | Falling ETCO2 with a faster breathing rate [43] |
| Falling cardiac output | Less CO2 is delivered to the lungs [6] |
| More dead space | In 298 people evaluated for PE, the mean ETCO2 was 30.5 mmHg with PE and 35.5 without [33]. In ARDS a wider arterial to end-tidal gap went with higher mortality [25] |`,
        recommendation: 'A drop with the shape intact means less CO2 is reaching the lungs or more is being blown off. Check the rate first, then pulse and blood pressure, and consider causes of extra dead space such as PE.',
        confidence: 'recommended',
        citation: [6, 25, 33, 43],
        summary: 'A lower number with a normal shape: check rate, then pulse and blood pressure, and think of extra dead space such as PE.',
        safetyLevel: 'warning',
        images: [
            {
                src: 'images/etco2/etco2-schem-fall.svg',
                alt: 'A schematic capnograph screen with seven breaths of normal shape, each a little lower than the one before.',
                caption: 'Image: schematic trace drawn for myMedKitt. Direction only, from Kodali 2014. Not a patient recording.',
            },
        ],
    },
    {
        id: 'etco2-rise',
        type: 'result',
        module: 6,
        title: 'The number rose',
        body: `| Cause | What the source says |
|---|---|
| Hypoventilation | Rising ETCO2 with a slower breathing rate [43] |
| Return of circulation in arrest | An abrupt and sustained rise [6] |
| Sodium bicarbonate | Median peak 21 to 41 mmHg within about 35 seconds; lasted a median 420 seconds [12] |
| Tourniquet release (9 patients) | ETCO2 and PaCO2 rose within 1 minute; ETCO2 took a mean of 13 minutes 7 seconds to return to baseline [47] |
| [Malignant hyperthermia](#/tree/malignant-hyperthermia) | Increased ETCO2 with signs of increased CO2 production in a case report. A rising minute ventilation need and a negative arterial to end-tidal gradient were suggested as clues [48] |`,
        recommendation: 'A rise means more CO2 is coming back than is being cleared. Check the breathing rate and what was just given or released, and think of malignant hyperthermia if it comes with other signs of high CO2 production.',
        confidence: 'recommended',
        citation: [6, 12, 43, 47, 48],
        summary: 'A rise means CO2 is coming back faster than it is cleared: check rate, recent bicarbonate or tourniquet release, and other signs.',
        safetyLevel: 'warning',
    },
    {
        id: 'etco2-tbi',
        type: 'result',
        module: 6,
        title: 'Head injury: ETCO2 targets',
        body: `**Brain Trauma Foundation, prehospital guidelines, 3rd edition (strong recommendations)**
- Use continuous capnography in every patient with an altered level of consciousness, to keep ETCO2 between 35 and 45 mmHg. [22]
- Patients on positive pressure ventilation: about 10 breaths a minute with ETCO2 35 to 45 mmHg. Avoid hyperventilation (ETCO2 below 35). [22]
- Herniation section: aim for normal CO2 and avoid low CO2 (ETCO2 35 to 40). For signs of active, imminent herniation, hyperventilation should target an ETCO2 of 30 to 35 mmHg using capnography. [22]

**A mismatch in the guideline**
One table row lists hyperventilation as an ETCO2 of 35 to 45, which is evidently a typing error for a value below 35. This consult uses below 35.

**The gap is unreliable in head injury**
Among 695 patients, PaCO2 and ETCO2 agreed poorly (R2 0.149). The gap was larger with other injuries (0.9 vs 0.7 kPa) and in patients who died within 30 days. [23] On arrival the mean gap was 1.64 kPa, and 2.26 kPa in non-survivors against 1.42 kPa in survivors. [24]

See [Head Trauma](#/tree/head-trauma) and [Brain Herniation](#/tree/brain-herniation).`,
        recommendation: 'Keep ETCO2 at 35 to 45 mmHg and avoid below 35. Use 30 to 35 only for signs of active, imminent herniation, and confirm with a blood gas because the gap is unreliable in head injury.',
        confidence: 'definitive',
        citation: [22, 23, 24],
        summary: 'Keep ETCO2 at 35 to 45 mmHg in head injury, avoid below 35, and confirm with a blood gas.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'etco2-gap', label: 'ETCO2 and PaCO2 gap' },
            { id: 'head-trauma', label: 'Head Trauma', kind: 'tree' },
            { id: 'brain-herniation', label: 'Brain Herniation', kind: 'tree' },
        ],
    },
    {
        id: 'etco2-abg',
        type: 'result',
        module: 6,
        title: 'Compare ETCO2 with the blood gas',
        body: `**How to do it**
1. Draw the arterial gas while the trace is steady.
2. Enter both numbers in the [gap tool](#/calculator/etco2-gap). It gives the gap and the dead space fraction and sets them beside the sourced values.
3. Repeat when the patient changes.

**What the gap tells you**
The gap widens with falling blood flow through the lungs and with more dead space. [6][25] In ARDS the arterial to end-tidal difference was independently linked to death. [25] In head injury and trauma, bigger gaps went with worse outcomes, and the gap is large and varies between patients. [23][24][39] See the gap card for the numbers.

Related tools: [ARDS tidal volume (PBW)](#/calculator/ards-pbw-tidal-volume) and [Winter's formula](#/calculator/winters-formula).`,
        recommendation: 'Draw the gas while the trace is steady, enter both numbers in the gap tool, and watch whether the gap widens. Do not assume ETCO2 equals PaCO2, especially in head injury and ARDS.',
        confidence: 'recommended',
        citation: [6, 23, 24, 25, 39],
        summary: 'Pair a blood gas with a steady trace and enter both in the gap tool. A widening gap means more dead space or less blood flow.',
        safetyLevel: 'warning',
        calculatorLinks: [{ id: 'etco2-gap', label: 'ETCO2 and PaCO2 gap' }],
    },
    // ------------------------------------------------------------------ Module 7: Not intubated: uses and pitfalls
    {
        id: 'etco2-nonintub',
        type: 'question',
        module: 7,
        title: 'Not intubated: what is ETCO2 telling you?',
        body: `In a patient who is breathing on their own, ETCO2 is usually read through a nasal cannula that samples the breath (sidestream sampling). The studies below assume normal breathing mechanics. Anything that lowers ETCO2 by itself, such as hyperventilation, shock or PE, can look like acidosis.

Each card lays the studies side by side with their own cut-offs. No card gives a rule that replaces a blood gas, a D-dimer or an exam.`,
        options: [
            { label: 'Possible DKA or other acidosis', description: 'Adult and pediatric cut-offs by study', next: 'etco2-dka' },
            { label: 'Asthma or COPD', description: 'Shape against number', next: 'etco2-asthma' },
            { label: 'Suspected sepsis', description: 'Lactate and mortality', next: 'etco2-sepsis' },
            { label: 'Possible pulmonary embolism', description: 'Dead space and ETCO2', next: 'etco2-pe', urgency: 'urgent' },
            { label: 'Trauma', description: 'Cut-offs for shock and transfusion', next: 'etco2-trauma' },
            { label: 'The reading looks wrong', description: 'Sampling, water, calibration', next: 'etco2-pitfalls-node' },
            { label: 'Does it decide disposition?', description: 'What the sources do and do not give', next: 'etco2-dispo' },
        ],
        citation: [31, 49],
        summary: 'Pick the question. Each card shows the studies side by side; none replaces a blood gas, D-dimer or exam.',
        safetyLevel: 'warning',
        calculatorLinks: [{ id: 'etco2-dka-screen', label: 'ETCO2 and DKA: what each study says' }],
    },
    {
        id: 'etco2-dka',
        type: 'result',
        module: 7,
        title: 'DKA and metabolic acidosis: cut-offs by study',
        body: `**Each cut-off belongs to its own population and outcome. Do not merge them.**

| Study | Patients | What it found |
|---|---|---|
| Fearon 2002 [26] | 42 children with suspected DKA | Mean ETCO2 37 torr without DKA, 22 with. Below 29: sensitivity 0.83 (0.52 to 0.98), specificity 1.0. No child with 36 or more had DKA |
| Soleimanpour 2013 [27] | 181 adults, glucose over 250 mg/dL; 62 had DKA | Above 24.5 mmHg ruled out DKA: sensitivity and specificity 0.90. Values below 24.5 could not separate DKA from other conditions |
| Bhattaram 2023 [29] | 123 patients, age not stated; glucose over 250 and ketones 2+ | 24 or less ruled in DKA: sensitivity 93.0%, specificity 91.9%. Above 26 ruled it out: sensitivity 98.8%, specificity 75.7% |
| Kartal 2011 [28] | 240 non-intubated ED patients, low bicarbonate as the outcome | 25 or less: positive likelihood ratio 2.7. 36 or more: negative likelihood ratio 0.05. AUC 0.734 |
| Hunter 2020 [30] | 118 hyperglycemic prehospital patients; 6 had DKA | Mean ETCO2 35 mmHg without DKA, 15 with. AUC 0.96 (0.92 to 1.00). No cut-off given |
| Peng and Manini 2024 [31] | 100 triage patients; 28 acidemic | Below 32: positive likelihood ratio 4.68, negative 0.34; sensitivity 71.4%, specificity 84.7% |

Often taught, but we found no source: a DKA cut-off of 35. The two rule-out lines in hyperglycemic ED patients are 24.5 and 26; 36 comes from the child study and from the any-acidosis study.

**What can fool it**
Anything that lowers ETCO2 by itself: hyperventilation, shock, PE. A normal ETCO2 in a very sick patient can also come from poor breathing effort.`,
        recommendation: 'ETCO2 supports a DKA work-up and does not replace the blood gas or ketones. Studies in hyperglycemic ED patients put the rule-out line at 24.5 to 26 mmHg; a low value needs a gas.',
        confidence: 'recommended',
        citation: [26, 27, 28, 29, 30, 31],
        summary: 'In hyperglycemic ED patients, ETCO2 above 24.5 to 26 mmHg made DKA less likely; a low value needs a gas and ketones.',
        safetyLevel: 'warning',
        calculatorLinks: [
            { id: 'etco2-dka-screen', label: 'ETCO2 and DKA: what each study says' },
            { id: 'dka', label: 'DKA', kind: 'tree' },
        ],
    },
    {
        id: 'etco2-asthma',
        type: 'result',
        module: 7,
        title: 'Asthma and COPD: watch the shape more than the number',
        body: `| Study | What it found |
|---|---|
| Howe 2011 (30 ED patients) | Alpha angle and phase III slope improved with treatment (p < 0.001 each); phase II slope did not (p = 0.35). Peak flow agreed poorly with every capnogram measure [41] |
| Truchot 2019 (55 ED patients) | Median ETCO2 35 (IQR 30 to 38) at presentation and 34 (29 to 37) at 1 hour, with no significant change after treatment. A fall in ETCO2 went with a peak flow ratio under 50% after treatment [42] |
| Hisamuddin 2009 | Bronchospasm widens the alpha angle and steepens phase III, and in severe cases gives a shark fin. The study left out the sickest patients [40] |

The sloping plateau is drawn on the [shark fin card](#/node/etco2-p-shark).

All three studies are in asthma, not COPD.`,
        recommendation: 'In asthma, watch the shape of the trace more than the number: in the studies the number barely moved with treatment, while the plateau slope and alpha angle improved.',
        confidence: 'recommended',
        citation: [40, 41, 42],
        summary: 'In asthma the number barely moved with treatment while the plateau slope and alpha angle improved: watch the shape.',
        safetyLevel: 'warning',
        calculatorLinks: [{ id: 'asthma-exacerbation', label: 'Asthma Exacerbation', kind: 'tree' }],
    },
    {
        id: 'etco2-sepsis',
        type: 'result',
        module: 7,
        title: 'Suspected sepsis: lactate and mortality',
        body: `| Study | What it found |
|---|---|
| Hunter 2013 (201 adults with suspected infection) | AUC for ETCO2 and death 0.73 (0.61 to 0.84); in septic shock 0.78 (0.59 to 0.96). ETCO2 and lactate were inversely related: r -0.421 in sepsis, -0.597 in severe sepsis (both P < .001). An abnormal ETCO2 had an adjusted odds ratio for death of 6.48 (1.06 to 39.54), a very wide interval [35] |
| McGillicuddy 2009 (97 febrile adults) | ETCO2 below 35 for SOFA over 2: sensitivity 0.73 (0.56 to 0.85), specificity 0.50 (0.38 to 0.62), AUC 0.69. For lactate over 4 mmol/L: sensitivity 0.60 (0.22 to 0.88), specificity 0.42 (0.32 to 0.52). Only 5 of 97 had an abnormal lactate [36] |

Both studies found a link and neither found a test that rules sepsis in or out.`,
        recommendation: 'A low ETCO2 in suspected sepsis goes with a higher lactate and higher mortality in these studies, but it is too weak to rule sepsis in or out. Treat it as a prompt to check a lactate.',
        confidence: 'recommended',
        citation: [35, 36],
        summary: 'A low ETCO2 in suspected sepsis goes with higher lactate and death but cannot rule sepsis in or out: check a lactate.',
        safetyLevel: 'warning',
        calculatorLinks: [{ id: 'sepsis', label: 'Sepsis', kind: 'tree' }],
    },
    {
        id: 'etco2-pe',
        type: 'result',
        module: 7,
        title: 'Possible PE: dead space and ETCO2',
        body: `| Study | What it found |
|---|---|
| Kline 1997 (170 ambulatory patients) | Dead space fraction under 0.2 together with a D-dimer under 0.5 microgram/L: sensitivity 100% (88 to 100%), specificity 65% (52 to 73%) [32] |
| Hemnes 2010 (298 patients) | ETCO2 of 36 mmHg or more: sensitivity 87.2%, specificity 53.0%, negative predictive value 96.6% (92.3 to 98.5). With a Wells score under 4: 97.6% (93.2 to 99). Mean ETCO2 30.5 with PE and 35.5 without [33] |
| Ozdemir 2019 (100 patients with a positive D-dimer) | Best cut-off above 34 mmHg. ETCO2 plus D-dimer reached 100% sensitivity and negative predictive value. "ETCO2 alone cannot reliably exclude PE" [34] |

**The conflict**
The cut-off is 36 in one study and 34 in the other. A negative predictive value of 96.6% with a sensitivity of 87.2% is not good enough on its own, and Ozdemir agrees.`,
        recommendation: 'ETCO2 alone cannot rule out PE. If you use it at all, add it to the pretest probability and the D-dimer, and follow your usual PE pathway.',
        confidence: 'recommended',
        citation: [32, 33, 34],
        summary: 'ETCO2 alone cannot rule out PE: at best it adds to the pretest probability and D-dimer.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'wells-pe', label: 'Wells score for PE' },
            { id: 'pe-treatment', label: 'PE Treatment', kind: 'tree' },
        ],
    },
    {
        id: 'etco2-trauma',
        type: 'result',
        module: 7,
        title: 'Trauma: low ETCO2 and hemorrhage',
        body: `| Study | What it found |
|---|---|
| Bulger 2021 (307 intubated patients, prehospital) | ETCO2 under 25 mmHg: adjusted odds ratio 3.0 (1.1 to 7.9) for hemorrhagic shock on ED arrival. Median ETCO2 26.5 with shock, 32.5 without [37] |
| Wilson 2021 (105 patients with ETCO2) | Best cut-off 27 or less for needing transfusion, surgery or death: sensitivity 72.7% (32 to 93), specificity 72.2% (62 to 81). Mean ETCO2 25.7 against 30.6 [38] |
| Al-Aomar 2025 meta-analysis (17 studies, 3,445 patients) | Mean ETCO2 31.45 in survivors against 24.75 in deaths. A cut-off of 30.2 mmHg for mortality. The gap was 6.8 against 15.0 mmHg [39] |

**The cut-offs differ:** 25, 27 and 30.2. Often taught, but we found no source: a trauma cut-off of 26.

None of these is validated to guide transfusion alone.`,
        recommendation: 'A low prehospital ETCO2 in a trauma patient raises concern for hemorrhagic shock and death, but the cut-offs differ (25, 27 and 30.2). Use it with blood pressure, shock index and your exam.',
        confidence: 'recommended',
        citation: [37, 38, 39],
        summary: 'A low ETCO2 in trauma raises concern for hemorrhage: the cut-offs are 25, 27 and 30.2. Use with pressure and exam.',
        safetyLevel: 'warning',
        calculatorLinks: [
            { id: 'shock-index', label: 'Shock index' },
            { id: 'atls', label: 'ATLS: Trauma Survey', kind: 'tree' },
        ],
    },
    {
        id: 'etco2-pitfalls-node',
        type: 'result',
        module: 7,
        title: 'The reading looks wrong: sampling and equipment',
        body: `| Problem | What the sources say |
|---|---|
| Mainstream against sidestream | Mainstream: the sensor sits at the airway adapter, reads at once, is heated against condensation and adds little dead space. Sidestream: draws gas through tubing to a remote analyzer, a slight delay, works in non-intubated patients, and the tubing can block with water or secretions. Filters and antigravity tubing help [6][43][49] |
| Water in the circuit | A non-smooth, noisy trace that clears when the water is removed. Droplets in a sidestream line distort the waveform [43] |
| Start-up | Many monitors need minutes to calibrate. Start the monitor at the first call for a code, and blow into the sample line to see a reading near 35 mmHg [6] |
| Low blood flow | Color-change detectors may fail at low CO2. A small, repeating waveform still supports a tracheal tube [2][6] |
| Stomach CO2 | A decaying spike, not a sustained trace. See [fading breaths](#/node/etco2-notsustained) [4][45] |
| Heartbeat on the trace | Cardiogenic oscillations can make the reading inaccurate [46] |
| Preterm infants | A short plateau can make ETCO2 read lower than alveolar CO2 [43] |`,
        recommendation: 'Before trusting a strange reading, check the sensor, the tubing and the connections, drain any water, and look at the shape. If shape and number both look wrong, confirm with a blood gas.',
        confidence: 'recommended',
        citation: [2, 4, 6, 43, 45, 46, 49],
        summary: 'Check the sensor, tubing and connections, drain water, and read the shape before trusting a strange number.',
        safetyLevel: 'warning',
    },
    {
        id: 'etco2-dispo',
        type: 'result',
        module: 7,
        title: 'Does ETCO2 decide who goes home?',
        body: `No source we could read gives an ETCO2 value that sends a patient home or admits them.

| Use | What the sources give |
|---|---|
| DKA and acidosis | A screening aid: confirm with a gas and ketones [27][29] |
| Possible PE | Cannot rule PE out alone [34] |
| Asthma | The number barely changed with treatment; the shape did [41][42] |
| Sepsis | A weak link to lactate and death [35][36] |
| Trauma | The cut-offs differ and none is validated alone [37][38][39] |
| Triage screening for acidemia | A pilot of 100 patients: modest accuracy (below 32 mmHg: negative likelihood ratio 0.34) [31] |
| Sedation | Does not give a recovery or discharge threshold [17][18] |`,
        recommendation: 'No source gives an ETCO2 value that sends a patient home or admits them. Use it to raise or lower concern, then decide on the whole picture.',
        confidence: 'recommended',
        citation: [17, 18, 27, 29, 31, 34, 35, 36, 37, 38, 39, 41, 42],
        summary: 'No ETCO2 value sends a patient home or admits them in the sources. Use it to raise or lower concern only.',
        safetyLevel: 'warning',
    },
];
export const ETCO2_NODE_COUNT = ETCO2_NODES.length;
