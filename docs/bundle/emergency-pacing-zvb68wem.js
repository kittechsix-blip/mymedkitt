import"./shared-5v15kf1h.js";var b=[{text:"Unstable despite drugs: put pads on and start transcutaneous pacing without delay",nodeId:"epace-pads"},{text:"Raise the current until every spike has a wide QRS and T wave",nodeId:"epace-tcp"},{text:"Prove mechanical capture: pulse, pleth and cardiac ultrasound",nodeId:"epace-capture"},{text:"Treat pain and anxiety as soon as pressure allows",nodeId:"epace-comfort"},{text:"Plan the transvenous wire early and keep the pads on",nodeId:"epace-tvp-prep"}],a=[{id:"epace-start",type:"question",module:1,title:"Does this patient need pacing now?",body:`[Emergency Pacing Steps Summary](#/info/emergency-pacing-steps)

**Unstable** means bradycardia with hypotension, altered mental status, shock, ischemic chest pain or acute heart failure. [2]

**Drugs while the pads go on** [2]

• [Atropine](#/drug/atropine/symptomatic bradycardia)
• [Epinephrine infusion](#/drug/epinephrine/symptomatic bradycardia)
• [Dopamine infusion](#/drug/dopamine/symptomatic bradycardia)

**Do not pace asystole.** Do CPR. [8]

**Suspected digoxin toxicity:** give digoxin immune Fab first. Pacing in digitalis poisoning has caused frequent and sometimes fatal arrhythmias. [1][14] Open [Digoxin Toxicity](#/tree/digoxin-toxicity).

**Look for a reversible cause** such as potassium, drugs, ischemia, hypoxia or Lyme carditis. [1][2]`,citation:[1,2,8,14],options:[{label:"Unstable and atropine has failed or will not work",next:"epace-pads",urgency:"critical"},{label:"Perfusing now but at risk: pads on standby, drugs running",next:"epace-pads",urgency:"urgent"},{label:"Transcutaneous pacing has failed or will be needed for longer",next:"epace-tvp-prep",urgency:"urgent"},{label:"Minimal or no symptoms and perfusing well: no temporary pacing",next:"epace-dispo"}],summary:"Unstable despite drugs: pads now. Do not pace asystole or minimal symptoms.",safetyLevel:"critical"},{id:"epace-pads",type:"info",module:2,title:"Place the Pads",body:`**Front and back (preferred)** [3][4]

• Front pad: left of the sternum on the lower chest
• Back pad: under the left scapula
• In a crossover study, the front and back position captured at about 33 mA less than front and side [4]

**Front and side** [3]

• Right upper chest and left lower chest at the midaxillary line
• Faster, because you do not roll the patient

**Skin** [3][8]

• Dry the skin and clip or shave hair
• Remove medication patches and wipe the area

**Implanted pacemaker or ICD:** keep the pads at least 8 cm from the generator. [8]

**Also place the monitor ECG leads.** You need them to read capture. [3]`,citation:[3,4,8],next:"epace-tcp",summary:"Front and back pads on dry, clipped skin, 8 cm or more from any device, plus monitor leads."},{id:"epace-tcp",type:"info",module:2,title:"Set the Pacer",body:`**Child:** these are adult settings. See [Bradycardia in Infants & Children](#/tree/pediatric-bradycardia/node/pbr-cpr).

1. Turn the device to pacing mode. [3]
2. Set the rate to 60–80/min, usually at least 30/min above the native rate. [3]
3. Start the current at 70 mA. [3]
4. Raise it in 10 mA steps until every spike has a wide QRS and T wave. [3][5]
5. Check for mechanical capture. [3]
6. Set the current 5–10 mA above the capture threshold. [3]

**Expect high currents.** In sedated adults after cardioversion, the average threshold was 93 mA front and back and 126 mA front and side. [4] Low current with no true QRS is a common reason pacing fails. [5][6]

**No capture:** keep going up to the maximum output of your device before you call it failure. [6]

If pain relief can be given without delaying pacing, give it first. [3] See [Pain and sedation](#/node/epace-comfort).`,citation:[3,4,5,6],next:"epace-capture",summary:"Rate 60–80. Start 70 mA, go up by 10 until QRS and T follow every spike, then add 5–10 mA."},{id:"epace-capture",type:"question",module:2,title:"Is there electrical and mechanical capture?",body:`**1. Electrical capture** [5][6]

• A wide QRS and a T wave after every spike
• A spike followed by a brief deflection with no T wave is pacing artifact, not a beat

**2. Mechanical capture** [3][7]

• A pulse at the paced rate
• Pleth or arterial line waveform at the paced rate
• Cardiac ultrasound showing the ventricle contracting with each spike

**A felt pulse alone can mislead.** In one series, 19 of 23 paced patients had false electrical capture even though a pulse had been documented. [5] Pleth, capnography and blood pressure alone are also unreliable. [15]`,images:[{src:"images/emergency-pacing/tvp-capture-before-after.jpg",alt:"12-lead ECGs before and after transvenous pacing capture",caption:"Top: complete heart block with ventricular escape at 17/min. Bottom: capture after transvenous pacing from the RV apex, a wide paced QRS after each spike. Image: Li H, Liu M. Clin Case Rep 2026, CC BY 4.0, recording dates removed.",sourceUrl:"https://pmc.ncbi.nlm.nih.gov/articles/PMC13052121/",licenseUrl:"https://creativecommons.org/licenses/by/4.0/"}],citation:[3,5,6,7,15],options:[{label:"Wide QRS and T wave with a pulse or ventricular contraction",next:"epace-comfort"},{label:"No true QRS and T wave after each spike",next:"epace-nocapture",urgency:"critical"},{label:"QRS and T wave present but no contraction or pulse",next:"epace-nocapture",urgency:"critical"}],summary:"Need a wide QRS and T after every spike AND a beating heart on ultrasound or a pulse.",safetyLevel:"critical"},{id:"epace-nocapture",type:"info",module:2,title:"No Capture",body:`**No electrical capture** [3]

1. Raise the current to the device maximum.
2. Check the cables and that the pads are stuck down.
3. Move the pads. Use front and back if you started front and side. [4]
4. Correct hypoxemia and acidosis.
5. Start or increase a chronotropic infusion.

**Things that raise the threshold** [3]

Hypoxemia, acidosis, emphysema, pericardial effusion, a large muscular or obese chest, antiarrhythmics, beta blockers and calcium channel blockers.

Also check potassium and treat hyperkalemia. [1]

**QRS but no contraction or pulse:** this is pulseless electrical activity. Start CPR and treat the cause. [2]

**Still no capture:** float a transvenous wire and call cardiology. [1][3]

• [Epinephrine infusion](#/drug/epinephrine/symptomatic bradycardia)
• [Dopamine infusion](#/drug/dopamine/symptomatic bradycardia)`,citation:[1,2,3,4],next:"epace-tvp-prep",summary:"Go to maximum current, reposition pads, fix oxygen, acid and potassium, then float a wire.",safetyLevel:"critical"},{id:"epace-comfort",type:"info",module:2,title:"Pain and Sedation",body:`Transcutaneous pacing is very uncomfortable for an awake patient. [3] Treat it, but do not delay pacing in a crashing patient.

**When the pressure is low**

• Have the vasopressor or chronotrope running first
• Give small doses and recheck blood pressure and breathing after each
• Be ready to manage the airway

**Options**

• Analgesia: [Fentanyl](#/drug/fentanyl/burns IV analgesia) 25 to 50 mcg IV, repeat to effect. Do not give the 1 to 1.5 mcg/kg burn dose when pressure is low
• Analgesic-dose [Ketamine](#/drug/ketamine/sub-dissociative analgesia)
• Anxiolysis: [Midazolam](#/drug/midazolam/cardioversion) [3]

**After any dose, recheck capture.** [3]`,citation:[3],next:"epace-tvp-prep",summary:"Small doses of analgesic or sedative, recheck pressure and breathing, then recheck capture."},{id:"epace-tvp-prep",type:"info",module:3,title:"Set Up the Transvenous Wire",body:`**When** [1][10]

• Heart block or sinus node disease still unstable despite drugs
• Transcutaneous pacing fails
• Pacing will be needed for more than a short bridge [3]

**Do not place through a prosthetic tricuspid valve.** [9]

**Vein** [10][16]

• First choice: right internal jugular or left subclavian
• Femoral is an acceptable alternative, especially if bleeding risk is high

**Lay out**

• Introducer sheath that fits the pacing catheter
• Balloon-tipped bipolar pacing catheter and its syringe [9]
• Pacing generator with a charged battery [3]
• ECG machine or isolated monitor lead for the catheter tip [9]
• Ultrasound
• Defibrillator with pads on the patient [9]

**Before insertion:** inflate the balloon in sterile saline and look for leaks or lopsided filling. [9]

**Left bundle branch block:** the catheter can cause complete block. Keep transcutaneous pacing ready. [9]

Call cardiology early. Do not let the call delay a needed wire.`,citation:[1,3,9,10,16],next:"epace-tvp-float",summary:"Right IJ or left subclavian, test the balloon, keep transcutaneous pacing running while you work."},{id:"epace-tvp-float",type:"info",module:3,title:"Float the Wire",body:`1. Place the introducer sheath with sterile technique and ultrasound guidance.
2. Connect the distal electrode to a V lead on an isolated ECG. [9]
3. Advance to the right atrium: about 15–20 cm from the jugular, 10–15 cm from the subclavian, 30 cm from the femoral. [9]
4. Inflate the balloon to the volume printed on the catheter. Gas only, never liquid. [9]
5. Advance slowly. Large P waves mean right atrium; small P with tall QRS means right ventricle. [9]
6. Once in the ventricle, deflate the balloon. [9]
7. Advance a few cm until ST elevation shows the tip touching the wall. [9][10]
8. Connect distal to negative and proximal to positive. [9]
9. Test the threshold, then secure the catheter and record the depth. [9][3]

**Not in the ventricle 15 cm past the atrium:** it may be coiling. Deflate, pull back to the 20 cm mark, reinflate and advance again. [9]

**No ECG tracing available:** connect the generator first and advance until the monitor shows paced capture. [12]

**Ultrasound:** a subxiphoid view shows the wire in the right ventricle. [10]

**Balloon gas:** use carbon dioxide, not air, if a right to left shunt is possible. [9]`,images:[{src:"images/emergency-pacing/tvp-wire-rv-apex-xray.jpg",alt:"Frontal and lateral chest films with a transvenous pacing wire at the right ventricular apex",caption:"Temporary transvenous pacing wire from the right internal jugular vein. The tip is at the right ventricular apex on the frontal film and points forward on the lateral film. The round discs and their wires are ECG leads on the skin. Image: Li H, Liu M. Clin Case Rep 2026, CC BY 4.0.",sourceUrl:"https://pmc.ncbi.nlm.nih.gov/articles/PMC13052121/",licenseUrl:"https://creativecommons.org/licenses/by/4.0/"}],citation:[3,9,10,12],next:"epace-tvp-settings",summary:"Watch the tip ECG: balloon up in the atrium, down in the ventricle, stop at ST elevation.",safetyLevel:"warning"},{id:"epace-tvp-settings",type:"info",module:3,title:"Set Rate, Output and Sensitivity",body:`**Mode and rate**

• VVI: paces the ventricle and holds off when it senses a native beat [3]
• Rate 60–80/min to start, then adjust to perfusion [3]

**Capture threshold** [11]

1. Pace 10–20/min faster than the native rate. With no native rhythm, keep the current rate.
2. Turn the output down until capture is lost.
3. Turn it up until every spike captures again. That is the threshold.
4. Set the output to double the threshold, at least 5 mA.

**Good position:** threshold under 1 mA. [9] A threshold above 10 mA is at high risk of failing, so reposition the wire. [11]

**Sensing threshold** (only with an adequate native rhythm) [11]

1. Set the rate 20/min below the native rate. If the rhythm is irregular, set it to 30/min.
2. Turn output to 0.1 mA.
3. Raise the mV number until the pace light flashes.
4. Lower it until the sense light flashes with each native beat. That is the threshold.
5. Set sensitivity to 30–50% of that value.
6. Restore the rate and the output to the settings in use before the test.

**No native rhythm:** leave sensitivity at the lowest mV value. [11] A lower mV number means more sensitive. [11]

These threshold steps come from temporary pacing after cardiac surgery. [11]`,images:[{src:"images/emergency-pacing/failure-to-capture.jpg",alt:"Rhythm strip with pacing spikes that only intermittently capture",caption:"Intermittent capture on an implanted pacemaker, not transcutaneous pacing. Output is set just below the capture threshold, with a magnet over the device. A wide QRS and T wave follow the 1st, 5th and 9th spikes (capture). The other spikes do not capture, and the narrow beats are the patient's own. Image: Michael Rosengarten / ECGpedia, CC BY-SA 3.0, resized.",sourceUrl:"https://commons.wikimedia.org/wiki/File:E0003155_(CardioNetworks_ECGpedia).jpg",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"}],citation:[3,9,11],next:"epace-tvp-trouble",summary:"VVI at 60–80. Output double the capture threshold (at least 5 mA). Sensitivity 30–50% of R wave."},{id:"epace-tvp-trouble",type:"info",module:3,title:"Wire Problems",body:`| Problem | What you see | What to do |
|---|---|---|
| No spikes | Rate below set rate | Check power, battery and every connection [3][11] |
| No capture | Spikes without QRS | Turn output up, check depth and position, check potassium and acid [3][11] |
| Undersensing | Spikes land on native beats | Lower the mV number [11] |
| Oversensing | Pauses, no spikes when expected | Raise the mV number or pace asynchronously [3][11] |

**Transcutaneous pacing is your rescue** while you fix the wire. [3]

**Perforation or tamponade** [9][11]

• Think of it with new loss of capture, a rising threshold, hypotension or diaphragm twitching
• Get a bedside echo now and look for effusion
• Tamponade needs pericardiocentesis [13]
• Call cardiology before the wire is moved, if the patient allows

**VT or VF from a spike on a T wave:** pause the pacer, defibrillate and start CPR, then recheck sensing before restarting. [11]

**Ectopy, VT or VF** can occur during insertion and removal. [9]`,citation:[3,9,11,13],next:"epace-dispo",summary:"Lost capture: transcutaneous pacing, check connections and output, echo for perforation and tamponade.",safetyLevel:"critical"},{id:"epace-dispo",type:"result",module:4,title:"After Pacing",body:`**Every paced patient** [3]

• ICU with continuous ECG
• 12-lead ECG and chest X-ray after a transvenous wire
• Record catheter depth, rate, output, sensitivity and threshold
• Leave transcutaneous pads on as backup
• Recheck capture after any patient movement
• Recheck thresholds at least daily [11]

**Plan the next step** [1]

• Reversible cause such as Lyme carditis or drug toxicity: keep temporary pacing while you treat it
• Cause not reversible: permanent pacemaker
• Long temporary pacing: cardiology may change to an active fixation lead

**Catheter time:** complications rise after 72 hours. [9]

**Not paced, minimal symptoms:** temporary pacing can harm and is not indicated. [1] Keep monitored if the rhythm can progress, and work up the cause in [Heart Block](#/tree/heart-block).`,summary:"ICU, keep transcutaneous pads on as backup, check thresholds daily, plan removal or a pacemaker.",recommendation:"Admit every paced patient to the ICU, keep transcutaneous pads on as backup, and get cardiology to plan wire removal or a permanent pacemaker.",citation:[1,3,9,11],confidence:"recommended",safetyLevel:"warning"}],c=a.length,g=["Decide","Transcutaneous","Transvenous","After"],h=[{num:1,text:"Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay. J Am Coll Cardiol. 2019;74:e51-e156. https://doi.org/10.1016/j.jacc.2018.10.044"},{num:2,text:"American Heart Association. Adult Bradycardia With a Pulse Algorithm. 2025 Guidelines for CPR and ECC. https://cpr.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-ACLS-Bradycardia-250514.pdf"},{num:3,text:"Joint Trauma System. Critical Care Air Transport Clinical Practice Guideline: Transcutaneous and Temporary Transvenous Pacing (CPG ID 50). 26 January 2025. https://jts.health.mil/assets/docs/cpgs/TVTCP_CCATT_26_Jan_2025.pdf"},{num:4,text:"Moayedi S, Patel P, Brady N, et al. Anteroposterior pacer pad position is better than anterolateral for transcutaneous cardiac pacing. Resuscitation. 2022;181:140-146. https://doi.org/10.1016/j.resuscitation.2022.11.009"},{num:5,text:"Kimbrell J, Kreinbrook J, Poke D, et al. False Electrical Capture in Prehospital Transcutaneous Pacing by Paramedics: A Case Series. Prehosp Emerg Care. 2024;28(7):928-936. https://doi.org/10.1080/10903127.2024.2321287"},{num:6,text:"Smida T, Kimbrell JM, Kreinbrook JA, et al. The prevalence of sustained electrical capture during prehospital transcutaneous pacing: a multicenter observational study. Resuscitation. 2026;219:110934. https://doi.org/10.1016/j.resuscitation.2025.110934"},{num:7,text:"Tam MM. Ultrasound for primary confirmation of mechanical capture in emergency transcutaneous pacing. Emerg Med (Fremantle). 2003;15(2):192-194. https://doi.org/10.1046/j.1442-2026.2003.00438.x"},{num:8,text:"Link MS, Atkins DL, Passman RS, et al. Part 6: Electrical Therapies. 2010 AHA Guidelines for CPR and ECC. Circulation. 2010;122(18 Suppl 3):S706-S719. https://doi.org/10.1161/CIRCULATIONAHA.110.970954"},{num:9,text:"Edwards Lifesciences. Swan-Ganz Bipolar Pacing Catheters D97120F5 and D97130F5: Instructions for Use. https://eifu.edwards.com/eifu/5970f1b346e0fb00015e5f4d/DOC-0053064A.pdf"},{num:10,text:"Long B, Bridwell RE, DeVivo A, Gottlieb M. Transvenous Pacemaker Placement: A Review for Emergency Clinicians. J Emerg Med. 2024;66(4):e492-e502. https://doi.org/10.1016/j.jemermed.2023.11.018"},{num:11,text:"Gillham MJ, Barr TM. Temporary epicardial pacing after cardiac surgery. BJA Educ. 2023;23(9):337-349. https://doi.org/10.1016/j.bjae.2023.05.003"},{num:12,text:"Sofi NU, Sinha SK, Ali A, et al. Unguided temporary pacing via jugular/subclavian vein in an emergency department. Egypt Heart J. 2022;74:33. https://doi.org/10.1186/s43044-022-00271-z"},{num:13,text:"Senturk B, Kucuk S, Vural S, Demirtas E, Coskun F. Bedside Temporary Transvenous Pacemaker Insertion in the Emergency Department: A Single-Center Experience. Sisli Etfal Hastan Tip Bul. 2021;55(3):359-365. https://doi.org/10.14744/SEMB.2021.86836"},{num:14,text:"Taboulet P, Baud FJ, Bismuth C, Vicaut E. Acute digitalis intoxication: is pacing still appropriate? J Toxicol Clin Toxicol. 1993;31(2):261-273. https://doi.org/10.3109/15563659309000393"},{num:15,text:"Kimbrell JM, Kreinbrook JA, Smida T, et al. Vital sign parameters are not associated with electrical capture during transcutaneous pacing. Am J Emerg Med. 2026;110:74-78. https://doi.org/10.1016/j.ajem.2026.07.050"},{num:16,text:"Harrigan RA, Chan TC, Moonblatt S, Vilke GM, Ufberg JW. Temporary transvenous pacemaker placement in the Emergency Department. J Emerg Med. 2007;32(1):105-111. https://doi.org/10.1016/j.jemermed.2006.05.037"}];export{c as EMERGENCY_PACING_NODE_COUNT,a as EMERGENCY_PACING_NODES,g as EMERGENCY_PACING_MODULE_LABELS,b as EMERGENCY_PACING_CRITICAL_ACTIONS,h as EMERGENCY_PACING_CITATIONS};
