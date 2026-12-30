// myMedKitt: Emergency Pacing info pages: steps and stop.
// Citation numbers match EMERGENCY_PACING_CITATIONS.
// A copy of EMERGENCY_PACING_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
const EMERGENCY_PACING_CITATIONS = [
    { "num": 1, "text": "Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay. J Am Coll Cardiol. 2019;74:e51-e156. https://doi.org/10.1016/j.jacc.2018.10.044" },
    { "num": 2, "text": "American Heart Association. Adult Bradycardia With a Pulse Algorithm. 2025 Guidelines for CPR and ECC. https://cpr.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-ACLS-Bradycardia-250514.pdf" },
    { "num": 3, "text": "Joint Trauma System. Critical Care Air Transport Clinical Practice Guideline: Transcutaneous and Temporary Transvenous Pacing (CPG ID 50). 26 January 2025. https://jts.health.mil/assets/docs/cpgs/TVTCP_CCATT_26_Jan_2025.pdf" },
    { "num": 4, "text": "Moayedi S, Patel P, Brady N, et al. Anteroposterior pacer pad position is better than anterolateral for transcutaneous cardiac pacing. Resuscitation. 2022;181:140-146. https://doi.org/10.1016/j.resuscitation.2022.11.009" },
    { "num": 5, "text": "Kimbrell J, Kreinbrook J, Poke D, et al. False Electrical Capture in Prehospital Transcutaneous Pacing by Paramedics: A Case Series. Prehosp Emerg Care. 2024;28(7):928-936. https://doi.org/10.1080/10903127.2024.2321287" },
    { "num": 6, "text": "Smida T, Kimbrell JM, Kreinbrook JA, et al. The prevalence of sustained electrical capture during prehospital transcutaneous pacing: a multicenter observational study. Resuscitation. 2026;219:110934. https://doi.org/10.1016/j.resuscitation.2025.110934" },
    { "num": 7, "text": "Tam MM. Ultrasound for primary confirmation of mechanical capture in emergency transcutaneous pacing. Emerg Med (Fremantle). 2003;15(2):192-194. https://doi.org/10.1046/j.1442-2026.2003.00438.x" },
    { "num": 8, "text": "Link MS, Atkins DL, Passman RS, et al. Part 6: Electrical Therapies. 2010 AHA Guidelines for CPR and ECC. Circulation. 2010;122(18 Suppl 3):S706-S719. https://doi.org/10.1161/CIRCULATIONAHA.110.970954" },
    { "num": 9, "text": "Edwards Lifesciences. Swan-Ganz Bipolar Pacing Catheters D97120F5 and D97130F5: Instructions for Use. https://eifu.edwards.com/eifu/5970f1b346e0fb00015e5f4d/DOC-0053064A.pdf" },
    { "num": 10, "text": "Long B, Bridwell RE, DeVivo A, Gottlieb M. Transvenous Pacemaker Placement: A Review for Emergency Clinicians. J Emerg Med. 2024;66(4):e492-e502. https://doi.org/10.1016/j.jemermed.2023.11.018" },
    { "num": 11, "text": "Gillham MJ, Barr TM. Temporary epicardial pacing after cardiac surgery. BJA Educ. 2023;23(9):337-349. https://doi.org/10.1016/j.bjae.2023.05.003" },
    { "num": 12, "text": "Sofi NU, Sinha SK, Ali A, et al. Unguided temporary pacing via jugular/subclavian vein in an emergency department. Egypt Heart J. 2022;74:33. https://doi.org/10.1186/s43044-022-00271-z" },
    { "num": 13, "text": "Senturk B, Kucuk S, Vural S, Demirtas E, Coskun F. Bedside Temporary Transvenous Pacemaker Insertion in the Emergency Department: A Single-Center Experience. Sisli Etfal Hastan Tip Bul. 2021;55(3):359-365. https://doi.org/10.14744/SEMB.2021.86836" },
    { "num": 14, "text": "Taboulet P, Baud FJ, Bismuth C, Vicaut E. Acute digitalis intoxication: is pacing still appropriate? J Toxicol Clin Toxicol. 1993;31(2):261-273. https://doi.org/10.3109/15563659309000393" },
    { "num": 15, "text": "Kimbrell JM, Kreinbrook JA, Smida T, et al. Vital sign parameters are not associated with electrical capture during transcutaneous pacing. Am J Emerg Med. 2026;110:74-78. https://doi.org/10.1016/j.ajem.2026.07.050" },
    { "num": 16, "text": "Harrigan RA, Chan TC, Moonblatt S, Vilke GM, Ufberg JW. Temporary transvenous pacemaker placement in the Emergency Department. J Emerg Med. 2007;32(1):105-111. https://doi.org/10.1016/j.jemermed.2006.05.037" },
];
const pick = (...nums) => EMERGENCY_PACING_CITATIONS.filter((c) => nums.includes(c.num));
export const EMERGENCY_PACING_INFO_PAGES = {
    'emergency-pacing-steps': {
        id: 'emergency-pacing-steps',
        title: 'Emergency Pacing: Steps Summary',
        subtitle: 'Transcutaneous first, prove capture, then the wire',
        sections: [
            { heading: '1. Decide', body: 'Unstable bradycardia despite drugs. No pacing for asystole. Digoxin toxicity: Fab first. [1][2][8] Open [Does this patient need pacing](#/node/epace-start).' },
            { heading: '2. Pads', body: 'Front and back, dry clipped skin, 8 cm or more from a device, monitor leads on. [3][8] Open [Place the pads](#/node/epace-pads).' },
            { heading: '3. Set the pacer', body: 'Rate 60\u201380/min, start 70 mA, up by 10 mA to electrical capture, then 5\u201310 mA above. [3] Open [Set the pacer](#/node/epace-tcp).\n\n**Child:** these are adult settings. See [Bradycardia in Infants & Children](#/tree/pediatric-bradycardia/node/pbr-cpr).' },
            { heading: '4. Prove capture', body: 'QRS and T wave after every spike, plus pulse, pleth and ultrasound. [3][5] Open [Capture check](#/node/epace-capture). If not: [No capture](#/node/epace-nocapture).' },
            { heading: '5. Comfort', body: 'Small titrated doses, then recheck pressure, breathing and capture. [3] Open [Pain and sedation](#/node/epace-comfort).' },
            { heading: '6. Transvenous wire', body: 'Right IJ or left subclavian, balloon floated on a tip ECG. [9][10] Open [Set up](#/node/epace-tvp-prep) and [Float the wire](#/node/epace-tvp-float).' },
            { heading: '7. Wire settings', body: 'VVI, rate 60\u201380, output double the capture threshold, set sensitivity. [3][11] Open [Settings](#/node/epace-tvp-settings) and [Wire problems](#/node/epace-tvp-trouble).' },
            { heading: '8. After', body: 'ICU, 12-lead, chest X-ray, document depth and settings, pads stay on. [3] Open [After pacing](#/node/epace-dispo).' },
            { heading: 'Image credits', body: 'Before and after transvenous capture: Li H, Liu M, https://pmc.ncbi.nlm.nih.gov/articles/PMC13052121/ , CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), recording dates removed.\n\nIntermittent capture on an implanted pacemaker: Michael Rosengarten BEng, MD.McGill, https://commons.wikimedia.org/wiki/File:E0003155_(CardioNetworks_ECGpedia).jpg , CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/), resized.\n\nTemporary pacing wire at the RV apex: Li H, Liu M, https://pmc.ncbi.nlm.nih.gov/articles/PMC13052121/ , CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), unchanged.' },
        ],
        citations: pick(1, 2, 3, 5, 8, 9, 10, 11),
    },
    'emergency-pacing-stop': {
        id: 'emergency-pacing-stop',
        title: 'Emergency Pacing: Do NOT',
        subtitle: 'Critical pitfalls to avoid',
        sections: [
            { heading: '\uD83D\uDED1 Do NOT pace asystole', body: 'It does not help and can delay compressions. [8] [Does this patient need pacing](#/node/epace-start)' },
            { heading: '\uD83D\uDED1 Do NOT pace a patient with minimal or no symptoms', body: 'Temporary pacing can cause harm without benefit. [1] [After pacing](#/node/epace-dispo)' },
            { heading: '\uD83D\uDED1 Do NOT pace digoxin toxicity before giving Fab', body: 'Pacing can provoke fatal arrhythmia and delay the antidote. [1][14] [Does this patient need pacing](#/node/epace-start)' },
            { heading: '\uD83D\uDED1 Do NOT trust a spike followed by a deflection as capture', body: 'Look for a wide QRS and a T wave after every spike. [5] [Capture check](#/node/epace-capture)' },
            { heading: '\uD83D\uDED1 Do NOT rely on a felt pulse alone', body: 'Confirm with the ECG and with ultrasound or an arterial waveform. [5][7] [Capture check](#/node/epace-capture)' },
            { heading: '\uD83D\uDED1 Do NOT call transcutaneous pacing a failure at a low current', body: 'Go to the device maximum and reposition the pads first. [4][6] [No capture](#/node/epace-nocapture)' },
            { heading: '\uD83D\uDED1 Do NOT leave an awake patient untreated for pain', body: 'Give analgesia as soon as pressure allows. [3] [Pain and sedation](#/node/epace-comfort)' },
            { heading: '\uD83D\uDED1 Do NOT float a wire through a prosthetic tricuspid valve', body: 'The catheter is contraindicated there. [9] [Set up the wire](#/node/epace-tvp-prep)' },
            { heading: '\uD83D\uDED1 Do NOT inflate the balloon with liquid or past its printed volume', body: 'Use gas, and only the volume on the catheter. [9] [Float the wire](#/node/epace-tvp-float)' },
            { heading: '\uD83D\uDED1 Do NOT remove the transcutaneous pads once the wire captures', body: 'Wires dislodge. Keep the backup on. [3][13] [After pacing](#/node/epace-dispo)' },
        ],
        citations: pick(1, 3, 4, 5, 6, 7, 8, 9, 13, 14),
    },
};
