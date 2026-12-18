// myMedKitt: ATLS: Trauma Survey (tree id atls). xABCDE, the numbers, who gets what.
// Built 2026-12-18 from /tmp/atls/sources2.md (master status table) and /tmp/atls/sources.md (verified rows). Pending clinical sign-off.
// Only rows marked VERIFIED or FROM-APP are used. A FROM-APP row is cited to the myMedKitt consult that states it (entries 71 to 84),
// never to that consult's own primary source, which was not re-read. UNVERIFIED and recalled items are left out: see /tmp/atls/left-out.md.
// Where sources disagree, both are shown side by side. Conflicts with other myMedKitt consults: /tmp/atls/app-conflicts.md.
// Citation numbers are stable; gaps are references read but not used.
export const ATLS_CITATIONS = [
    { num: 1, text: 'American College of Surgeons · Trauma Care Gets Major Upgrade With Launch of ATLS 11. ACS Brief, 16 Sep 2025 https://www.facs.org/for-medical-professionals/news-publications/news-and-articles/acs-brief/september-16-2025-issue/trauma-care-gets-major-upgrade-with-launch-of-atls-11/' },
    { num: 2, text: 'Rossaint R et al. · The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Crit Care 2023;27:80 (Table 2 reprints the ACS ATLS blood-loss classes; recommendations 5, 13, 14, 18, 21, 23, 25, 31, 33, 35, 36) https://pubmed.ncbi.nlm.nih.gov/36859355/' },
    { num: 3, text: 'Mutschler M et al. · Renaissance of base deficit for the initial assessment of trauma patients: a base deficit-based classification for hypovolemic shock developed on data from 16,305 patients derived from the TraumaRegister DGU. Crit Care 2013;17(2):R42 https://pubmed.ncbi.nlm.nih.gov/23497602/' },
    { num: 4, text: 'Mutschler M et al. · The ATLS classification of hypovolaemic shock: a well established teaching tool on the edge? Injury 2014;45(Suppl 3):S35-S38 https://pubmed.ncbi.nlm.nih.gov/25284231/' },
    { num: 5, text: 'Guly HR et al. · Vital signs and estimated blood loss in patients with major trauma: testing the validity of the ATLS classification of hypovolaemic shock. Resuscitation 2011;82(5):556-559 https://pubmed.ncbi.nlm.nih.gov/21349628/' },
    { num: 6, text: 'StatPearls · Hemorrhagic Shock. NCBI Bookshelf NBK470382, last update 26 Sep 2022 (secondary source) https://ncbi.nlm.nih.gov/books/NBK470382/' },
    { num: 7, text: 'American College of Surgeons TQIP · Best Practices Guidelines: Transfusion in Trauma. November 2026 https://www.facs.org/best-practices-guidelines/transfusion-in-trauma' },
    { num: 8, text: 'American College of Surgeons TQIP · Best Practices Guidelines: Geriatric Trauma Management. November 2023 https://www.facs.org/media/ubyj2ubl/best-practices-guidelines-geriatric-trauma.pdf' },
    { num: 9, text: 'Acker SN, Ross JT, Partrick DA, Tong S, Bensard DD · Pediatric specific shock index accurately identifies severely injured children. J Pediatr Surg 2015;50(2):331-334 https://pubmed.ncbi.nlm.nih.gov/25638631/' },
    { num: 10, text: 'Stevens J, Reppucci ML, Meier M et al. · Pre-hospital and emergency department shock index pediatric age-adjusted (SIPA) "cut points" to identify pediatric trauma patients at risk for massive transfusion and/or mortality. J Pediatr Surg 2022;57(2):302-307 https://pubmed.ncbi.nlm.nih.gov/34753559/' },
    { num: 11, text: 'Nunez TC, Voskresensky IV, Dossett LA, Shinall R, Dutton WD, Cotton BA · Early prediction of massive transfusion in trauma: simple as ABC (assessment of blood consumption)? J Trauma 2009;66(2):346-352 https://pubmed.ncbi.nlm.nih.gov/19204506/' },
    { num: 12, text: 'Savage SA, Zarzaur BL, Croce MA et al. · Redefining massive transfusion when every second counts. J Trauma Acute Care Surg 2013;74(2):396-400 https://pubmed.ncbi.nlm.nih.gov/23354230/ ; Savage SA, Sumislawski JJ, Zarzaur BL et al. · The new metric to define large-volume hemorrhage: results of a prospective study of the critical administration threshold. J Trauma Acute Care Surg 2015;78(2):224-229 https://pubmed.ncbi.nlm.nih.gov/25757105/' },
    { num: 13, text: 'Holcomb JB, Tilley BC, Baraniuk S et al. (PROPPR) · Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA 2015;313(5):471-482 https://pubmed.ncbi.nlm.nih.gov/25647203/' },
    { num: 14, text: 'CRASH-2 trial collaborators, Shakur H, Roberts I et al. · Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet 2010;376(9734):23-32 https://pubmed.ncbi.nlm.nih.gov/20554319/' },
    { num: 15, text: 'CRASH-2 collaborators · The importance of early treatment with tranexamic acid in bleeding trauma patients: an exploratory analysis of the CRASH-2 randomised controlled trial. Lancet 2011;377(9771):1096-1101 https://pubmed.ncbi.nlm.nih.gov/21439633/' },
    { num: 16, text: 'Gayet-Ageron A et al. · Effect of treatment delay on the effectiveness and safety of antifibrinolytics in acute severe haemorrhage: a meta-analysis of individual patient-level data from 40,138 bleeding patients. Lancet 2018;391(10116):125-132 https://pubmed.ncbi.nlm.nih.gov/29126600/' },
    { num: 17, text: 'CRASH-3 trial collaborators · Effects of tranexamic acid on death, disability, vascular occlusive events and other morbidities in patients with acute traumatic brain injury (CRASH-3). Lancet 2019;394(10210):1713-1723 https://pubmed.ncbi.nlm.nih.gov/31623894/' },
    { num: 18, text: 'PATCH-Trauma Investigators and the ANZICS Clinical Trials Group, Gruen RL, Mitra B et al. · Prehospital tranexamic acid for severe trauma. N Engl J Med 2023;389(2):127-136 https://pubmed.ncbi.nlm.nih.gov/37314244/' },
    { num: 19, text: 'Sperry JL, Guyette FX, Cotton BA et al. · Prehospital resuscitation with type O whole blood for trauma and hemorrhage. N Engl J Med 2026;394(23):2317-2328 https://pubmed.ncbi.nlm.nih.gov/42150044/' },
    { num: 20, text: 'Bickell WH et al. · Immediate versus delayed fluid resuscitation for hypotensive patients with penetrating torso injuries. N Engl J Med 1994;331(17):1105-1109 https://pubmed.ncbi.nlm.nih.gov/7935634/' },
    { num: 21, text: 'Jansen JO, Hudson J, Cochran C et al. · Emergency department resuscitative endovascular balloon occlusion of the aorta in trauma patients with exsanguinating hemorrhage: the UK-REBOA randomized clinical trial. JAMA 2023;330(19):1862-1871 https://pubmed.ncbi.nlm.nih.gov/37824132/' },
    { num: 22, text: 'Ahmad SJS, Degiannis JR, Head M et al. · Meta-analysis of the optimal needle length and decompression site for tension pneumothorax and consensus recommendations on current ATLS and ETC guidelines. World J Emerg Surg 2025;20(1):39 https://pubmed.ncbi.nlm.nih.gov/40383767/' },
    { num: 23, text: 'Lyng JW, Ward C, Angelidis M et al. · Prehospital Trauma Compendium: traumatic pneumothorax care: position statement and resource document of NAEMSP. Prehosp Emerg Care 2024 https://pubmed.ncbi.nlm.nih.gov/39499620/' },
    { num: 24, text: 'Barkovic I, Grgic S, Jakljevic T et al. · Contemporary pleural drainage in adult practice: image-guided techniques, procedural safety, training standards, and malignant pleural effusion management. J Clin Med 2026 https://pubmed.ncbi.nlm.nih.gov/42513499/' },
    { num: 25, text: 'Patel NJ et al. · Management of simple and retained hemothorax: a practice management guideline from the Eastern Association for the Surgery of Trauma. Am J Surg 2021;221(5):873-884 https://pubmed.ncbi.nlm.nih.gov/33487403/' },
    { num: 26, text: 'Granieri S et al. · Small versus large bore chest tube in traumatic hemothorax, hemopneumothorax, and pneumothorax: a meta-analysis of randomized controlled trials with trial sequential analysis. World J Emerg Surg 2025 https://pubmed.ncbi.nlm.nih.gov/41287089/' },
    { num: 27, text: 'Freeman JJ et al. · Antibiotic prophylaxis for tube thoracostomy placement in trauma: a practice management guideline from the Eastern Association for the Surgery of Trauma. Trauma Surg Acute Care Open 2022;7(1):e000886 https://pubmed.ncbi.nlm.nih.gov/36312819/' },
    { num: 28, text: 'Stengel D et al. · Point-of-care ultrasonography for diagnosing thoracoabdominal injuries in patients with blunt trauma. Cochrane Database Syst Rev 2018;12:CD012669 https://pubmed.ncbi.nlm.nih.gov/30548249/' },
    { num: 29, text: 'Netherton S et al. · Diagnostic accuracy of eFAST in the trauma patient: a systematic review and meta-analysis. CJEM 2019;21(6):727-738 https://pubmed.ncbi.nlm.nih.gov/31317856/' },
    { num: 30, text: 'Alrajhi K, Woo MY, Vaillancourt C · Test characteristics of ultrasonography for the detection of pneumothorax: a systematic review and meta-analysis. Chest 2012;141(3):703-708 https://pubmed.ncbi.nlm.nih.gov/21868468/' },
    { num: 31, text: 'Seamon MJ et al. · An evidence-based approach to patient selection for emergency department thoracotomy: a practice management guideline from the Eastern Association for the Surgery of Trauma. J Trauma Acute Care Surg 2015;79(1):159-173 https://pubmed.ncbi.nlm.nih.gov/26091330/' },
    { num: 32, text: 'Burlew CC et al. · Western Trauma Association critical decisions in trauma: resuscitative thoracotomy. J Trauma Acute Care Surg 2012;73(6):1359-1363 https://pubmed.ncbi.nlm.nih.gov/23188227/' },
    { num: 33, text: 'StatPearls · Glasgow Coma Scale. NCBI Bookshelf NBK513298, last update 17 Jun 2026 (secondary source) https://ncbi.nlm.nih.gov/books/NBK513298/' },
    { num: 34, text: 'Teasdale G, Maas A, Lecky F, Manley G, Stocchetti N, Murray G · The Glasgow Coma Scale at 40 years: standing the test of time. Lancet Neurol 2014;13(8):844-854 https://pubmed.ncbi.nlm.nih.gov/25030516/' },
    { num: 35, text: 'Brennan PM, Murray GD, Teasdale GM · Simplifying the use of prognostic information in traumatic brain injury. Part 1: The GCS-Pupils score: an extended index of clinical severity. J Neurosurg 2018;128(6):1612-1620 https://pubmed.ncbi.nlm.nih.gov/29631516/' },
    { num: 36, text: 'Kwon BK, Tetreault LA, Martin AR et al. · A clinical practice guideline for the management of patients with acute spinal cord injury: recommendations on hemodynamic management. Global Spine J 2024;14(3_suppl):187S-211S https://pubmed.ncbi.nlm.nih.gov/38526923/' },
    { num: 37, text: 'Huang X et al. · The evolution of cervical spine trauma classification: a paradigm shift from morphological description to clinical decision-making (Table 5, AIS grades A to E; secondary source). Front Neurol 2025 https://pubmed.ncbi.nlm.nih.gov/41451424/' },
    { num: 38, text: 'McDearman JC, Attelah J, Nourbakhsh A · Traumatic spinal cord injury: a contemporary review of classification, evaluation, and acute management (secondary source). J Clin Med 2026 https://pubmed.ncbi.nlm.nih.gov/42652579/' },
    { num: 39, text: 'Martinez-Palacios K, Rubiano AM, Demetriades AK, Vasquez-Garcia S · Traumatic central cord syndrome: an integrated neurosurgical and neurocritical care perspective (secondary source). Brain Spine 2025;5:104281 https://pubmed.ncbi.nlm.nih.gov/40519873/' },
    { num: 40, text: 'Hoffman JR, Mower WR, Wolfson AB, Todd KH, Zucker MI (NEXUS) · Validity of a set of clinical criteria to rule out injury to the cervical spine in patients with blunt trauma. N Engl J Med 2000;343(2):94-99 https://pubmed.ncbi.nlm.nih.gov/10891516/' },
    { num: 41, text: 'Stiell IG et al. · The Canadian C-spine rule for radiography in alert and stable trauma patients. JAMA 2001;286(15):1841-1848 https://pubmed.ncbi.nlm.nih.gov/11597285/' },
    { num: 42, text: 'Stiell IG et al. · The Canadian C-spine rule versus the NEXUS low-risk criteria in patients with trauma. N Engl J Med 2003;349(26):2510-2518 https://pubmed.ncbi.nlm.nih.gov/14695411/' },
    { num: 43, text: 'Jurkovich GJ, Greiser WB, Luterman A, Curreri PW · Hypothermia in trauma victims: an ominous predictor of survival. J Trauma 1987;27(9):1019-1024 https://pubmed.ncbi.nlm.nih.gov/3656464/' },
    { num: 44, text: 'Gustilo RB, Anderson JT · Prevention of infection in the treatment of one thousand and twenty-five open fractures of long bones: retrospective and prospective analyses. J Bone Joint Surg Am 1976;58(4):453-458 https://pubmed.ncbi.nlm.nih.gov/773941/' },
    { num: 45, text: 'Gustilo RB, Mendoza RM, Williams DN · Problems in the management of type III (severe) open fractures: a new classification of type III open fractures. J Trauma 1984;24(8):742-746 https://pubmed.ncbi.nlm.nih.gov/6471139/' },
    { num: 46, text: 'Roberts L, Ahmed MR, Agrawal DK · Current strategies in the prevention and management of infection in open fractures (secondary source; wound-size words and AAOS wording). J Orthop Sports Med 2025 https://pubmed.ncbi.nlm.nih.gov/40519719/' },
    { num: 47, text: 'Chang Y, Bhandari M, Zhu KL et al. · Antibiotic prophylaxis in the management of open fractures: a systematic survey of current practice and recommendations (223 publications, 276 recommendations). JBJS Rev 2019;7(2):e1 https://pubmed.ncbi.nlm.nih.gov/30724762/' },
    { num: 48, text: 'Asad S, Alders AN, Patch DA et al. · Time from injury to first antibiotic administration and deep infection risk in open fractures: a systematic review and meta-analysis. Cureus 2026;18(10):e118304 https://pubmed.ncbi.nlm.nih.gov/43066384/' },
    { num: 49, text: 'Diep NT, Chau NM, Nam PT et al. · Timing of first systemic antibiotic administration and risk of deep infection in adults with open long-bone fractures: a systematic review and threshold-specific evidence synthesis. J Clin Med 2026;15(19):7689 https://pubmed.ncbi.nlm.nih.gov/42882151/' },
    { num: 50, text: 'Lenney M, Kopp BJ, Gambadoro G et al. · Ceftriaxone compared to aminoglycoside-based antibiotic prophylaxis in type III open fractures. J Surg Res 2026;328:931-937 https://pubmed.ncbi.nlm.nih.gov/43072256/' },
    { num: 51, text: 'CDC · Tetanus: clinical guidance, wound management https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html' },
    { num: 52, text: 'Burgess AR, Eastridge BJ, Young JW et al. · Pelvic ring disruptions: effective classification system and treatment protocols. J Trauma 1990;30(7):848-856 https://pubmed.ncbi.nlm.nih.gov/2381002/' },
    { num: 53, text: 'Howe TJ, Claireaux H, Morgan G et al. · Assessment of proprietary and improvised pelvic binders: time to application and displacement during casualty evacuation (secondary source for binder position). BMJ Mil Health 2026;172(4):348-352 https://pubmed.ncbi.nlm.nih.gov/40234013/' },
    { num: 54, text: 'Gansslen A, Lindahl J, Krappinger D, Lindtner RA, Staresinic M · The myth of 2.5 cm symphyseal diastasis. Arch Orthop Trauma Surg 2025 https://pubmed.ncbi.nlm.nih.gov/40397156/' },
    { num: 55, text: 'McQueen MM, Court-Brown CM · Compartment monitoring in tibial fractures: the pressure threshold for decompression. J Bone Joint Surg Br 1996;78(1):99-104 https://pubmed.ncbi.nlm.nih.gov/8898137/' },
    { num: 56, text: 'Cali HH et al. · Cumulative soft-sign burden is associated with clinically significant injury in hemodynamically stable penetrating neck trauma (zone definitions; secondary source). Ulus Travma Acil Cerrahi Derg 2026 https://pubmed.ncbi.nlm.nih.gov/42841902/' },
    { num: 57, text: 'Inaba K, Branco BC, Menaker J et al. · Evaluation of multidetector computed tomography for penetrating neck injury: a prospective multicenter study. J Trauma Acute Care Surg 2012;72(3):576-583 https://pubmed.ncbi.nlm.nih.gov/22491539/' },
    { num: 58, text: 'Siletz A, Inaba K · Diagnostic approach to penetrating neck trauma: what you need to know. J Trauma Acute Care Surg 2024;97(2):175-182 https://pubmed.ncbi.nlm.nih.gov/38523116/' },
    { num: 59, text: 'Chandrananth ML, Lee JD, Read D et al. · "No zone" approach in the management of penetrating neck injuries: an Australian tertiary trauma centre experience. ANZ J Surg 2024;94(4):591-596 https://pubmed.ncbi.nlm.nih.gov/38525869/' },
    { num: 60, text: 'Adrogue SRO et al. · Association between clinical examination and CT angiography findings in patients with vascular injury following extremity trauma: a cross-sectional study. Rev Col Bras Cir 2026 https://pubmed.ncbi.nlm.nih.gov/43097561/' },
    { num: 61, text: 'Lynch K, Johansen K · Can Doppler pressure measurement replace "exclusion" arteriography in the diagnosis of occult extremity arterial trauma? Ann Surg 1991;214(6):737-741 https://pubmed.ncbi.nlm.nih.gov/1741655/' },
    { num: 62, text: 'Johansen K, Lynch K, Paun M, Copass M · Non-invasive vascular tests reliably exclude occult arterial trauma in injured extremities. J Trauma 1991;31(4):515-519 https://pubmed.ncbi.nlm.nih.gov/2020038/' },
    { num: 63, text: 'American College of Surgeons and CDC National Expert Panel on Field Triage · National Guideline for the Field Triage of Injured Patients, 2021 https://facs.org/media/rw4c5kb2/trauma-algorithm-vfinal-revise.pdf' },
    { num: 64, text: 'Katz VL, Dotters DJ, Droegemueller W · Perimortem cesarean delivery. Obstet Gynecol 1986;68(4):571-576 https://pubmed.ncbi.nlm.nih.gov/3528956/' },
    { num: 65, text: 'Sarella A et al. · Safety considerations and knowledge gaps in maternal cardiopulmonary resuscitation: a systematic review of healthcare professionals\' preparedness (secondary source quoting RCOG Green-top Guideline 56). Cureus 2025 https://pubmed.ncbi.nlm.nih.gov/40926909/' },
    { num: 66, text: 'Champion HR, Sacco WJ, Copes WS et al. · A revision of the Trauma Score. J Trauma 1989;29(5):623-629 https://pubmed.ncbi.nlm.nih.gov/2657085/' },
    { num: 67, text: 'Xiang H et al. · Glasgow Coma Scale, Revised Trauma Score, quick Sequential Organ Failure Assessment Score and the Modified Early Warning Score to predict the 7-day in-hospital mortality in patients with traumatic brain injury (Table 2, RTS coded values and weights; secondary source). BMC Emerg Med 2025 https://pubmed.ncbi.nlm.nih.gov/41366649/' },
    { num: 68, text: 'Baker SP, O\'Neill B, Haddon W Jr, Long WB · The Injury Severity Score: a method for describing patients with multiple injuries and evaluating emergency care. J Trauma 1974;14(3):187-196 https://pubmed.ncbi.nlm.nih.gov/4814394/' },
    { num: 69, text: 'Heiranizadeh N, Azimizadeh M, Mirvakili SM, Amooee A, Rahimian P, Mohammadi H · Predictive value of trauma scoring systems for mortality and intensive care outcomes among trauma patients: a study from central Iran (ISS definition; secondary source). Int J Emerg Med 2026 https://pubmed.ncbi.nlm.nih.gov/41888654/' },
    { num: 70, text: 'Sulej-Niemiec M, Kopta A, Zurowska-Wolak M, Kreglicki L, Szura M · Trauma scoring systems for evaluating trauma center triage criteria in older adults: a retrospective cohort study (ISS range; secondary source). Int J Emerg Med 2026 https://pubmed.ncbi.nlm.nih.gov/42928129/' },
    { num: 71, text: 'myMedKitt Head Trauma consult (ht-severe, ht-targets, ht-herniation-now), which cites the Brain Trauma Foundation guidelines, 4th ed. (Carney 2017, PMID 27654000) and the myMedKitt Brain Herniation consult. Stated here as that consult states it; the primary source was not re-read.' },
    { num: 72, text: 'myMedKitt Neurogenic Shock consult (neuro-shock-patho, neuro-shock-rule-out, neuro-shock-fluid, neuro-shock-map-targets, spinal-shock-definition, spinal-shock-phases), which cites StatPearls NBK448163 and NBK459361 and Ditunno 2004. Stated here as that consult states it; the primary sources were not re-read.' },
    { num: 73, text: 'myMedKitt Chest Tube consult (ctube-tension, ctube-traumatic, ctube-tube-size, ctube-massive-hemothorax), which cites the ACEP 2019 clinical policy, NICE NG39, Skarda, the OPTICC trial (Kirkpatrick), Eren 2011 and WSES-AAST 2025. Stated here as that consult states it; the primary sources were not re-read.' },
    { num: 74, text: 'myMedKitt Pneumothorax consult (tension-assessment, trauma-efast), which cites the ACEP 2019 clinical policy on suspected pneumothorax (Ann Emerg Med 2019;74(4):e41-e46). Stated here as that consult states it.' },
    { num: 75, text: 'myMedKitt Blunt Chest Trauma consult (blunt-chest-trauma-flail), which cites Meyer et al., PMID 37317861 (randomized trial of surgical fixation). Stated here as that consult states it.' },
    { num: 76, text: 'myMedKitt Pelvic Fracture consult (pelvic-unstable), citing WTA 2016, WSES 2017, EAST 2016 and TQIP 2020. Stated here as that consult states it; the primary sources were not re-read.' },
    { num: 77, text: 'myMedKitt Compartment Syndrome consult (cs-deltap), which cites BOAST (July 2025), the AAOS 2025 clinical practice guideline (18 Nov 2025) and McMillan 2019. Stated here as that consult states it; BOAST and AAOS were not read.' },
    { num: 78, text: 'myMedKitt Neck Trauma consult (nt-hard-signs), which states the soft signs. Stated here as that consult states it; its own citations could not all be found in PubMed.' },
    { num: 79, text: 'myMedKitt Resuscitative Hysterotomy consult (rh-indications, rh-lud). Stated here as that consult states it; the primary sources were not re-read.' },
    { num: 80, text: 'myMedKitt Pediatric Trauma consult (peds-trauma-primary, peds-trauma-hemorrhage). Stated here as that consult states it; the primary sources were not re-read.' },
    { num: 81, text: 'myMedKitt Massive Transfusion consult (mtp-start), which cites Holcomb (PROPPR) and Cannon, EAST 2017 (J Trauma Acute Care Surg 2017;82(3):605-617). Stated here as that consult states it; Cannon was not retrieved.' },
    { num: 82, text: 'myMedKitt Thoracotomy Procedure consult (thorac-indications-check), which cites Chesters et al., Emerg Med J 2026 (PMID 42637522) for the European Resuscitation Council 15-minute window. Stated here as that consult states it.' },
    { num: 83, text: 'myMedKitt Laceration Repair consult (lac-open-fx), which cites Forsch 2017 and StatPearls. Stated here as that consult states it.' },
    { num: 84, text: 'Ditunno JF, Little JW, Tessler A, Burns AS · Spinal shock revisited: a four-phase model. Spinal Cord 2004;42(7):383-395 https://pubmed.ncbi.nlm.nih.gov/15037862/ (the abstract names the four-phase model; the phase timings used here are from the myMedKitt Neurogenic Shock consult)' },
    { num: 85, text: 'myMedKitt Traumatic Arrest consult (ta-blunt-consider, ta-edt-indicated). Stated here as that consult states it; its own citations were not re-read.' },
    { num: 86, text: 'Kobayashi L, Coimbra R, Goes AMO Jr et al. · American Association for the Surgery of Trauma-World Society of Emergency Surgery guidelines on diagnosis and management of peripheral vascular injuries. J Trauma Acute Care Surg 2020;89(6):1183-1196 https://pubmed.ncbi.nlm.nih.gov/33230048/' },
];
export const ATLS_MODULE_LABELS = [
    'Arrival',
    'x Bleeding',
    'A Airway',
    'B Breathing',
    'C Circulation',
    'D Disability',
    'E Exposure',
    'Secondary survey',
    'Special groups, dispo',
];
export const ATLS_CRITICAL_ACTIONS = [
    { text: 'Control severe external bleeding first (the x in xABCDE): a tourniquet or wound packing with continuous pressure is a highest-level field-triage criterion', nodeId: 'atls-x' },
    { text: 'TXA: give it as soon as possible. In CRASH-2, after 3 hours bleeding deaths were higher with TXA (4.4% vs 3.1%, RR 1.44)', nodeId: 'atls-txa' },
    { text: 'Tension pneumothorax is a clinical diagnosis: do not wait for imaging before decompressing', nodeId: 'atls-tension' },
    { text: 'A normal heart rate and blood pressure can sit with 15 to 30% blood loss: do not wait for tachycardia or hypotension', nodeId: 'atls-class' },
    { text: 'A negative FAST does not rule out injury: verify it with a reference test such as CT', nodeId: 'atls-efast' },
    { text: 'Pelvic binder goes at the level of the greater trochanters, not the iliac crests', nodeId: 'atls-pelvis' },
    { text: 'Hypotension with a spinal cord injury is bleeding until shown otherwise: check eFAST, pelvis, chest film, exam and labs before calling it neurogenic shock', nodeId: 'atls-ns-vs-ss' },
    { text: 'Resuscitative thoracotomy: EAST and WTA do not give one answer. Blunt arrest without signs of life is a conditional recommendation against', nodeId: 'atls-edt-blunt' },
    { text: 'Penetrating neck with a hard sign (active bleeding, expanding or pulsatile hematoma, bruit or thrill, air bubbling, hemoptysis, hematemesis) goes to the operating room', nodeId: 'atls-neck' },
    { text: 'Pregnant past 20 weeks: displace the uterus to the left; in arrest, resuscitative hysterotomy at about 4 minutes without a pulse', nodeId: 'atls-preg' },
];
export const ATLS_NODES = [
    // ------------------------------------------------------------------ Module 1: Arrival
    {
        id: 'atls-start',
        type: 'question',
        module: 1,
        title: 'ATLS: xABCDE, then the numbers',
        body: `[ATLS: Trauma Survey Steps Summary](#/info/atls-steps)

**The survey order**
1. x: stop severe external bleeding. [1]
2. A: airway, with the cervical spine.
3. B: breathing.
4. C: circulation, bleeding and shock.
5. D: disability, the neurologic check.
6. E: exposure and environment.

The 11th edition of ATLS added the "x" to the front of the mnemonic: rapid control of severe external bleeding. [1] Then comes the secondary survey. Pick the problem in front of you, or open [Numbers to know](#/info/atls-numbers) for every key number with its source.

Every number in this consult comes from a named paper or guideline. Where sources disagree, both are shown. The numbers are for your judgment; they do not replace it.`,
        options: [
            { label: 'Severe bleeding you can see', description: 'x: control it, then blood and TXA', next: 'atls-x', urgency: 'critical' },
            { label: 'Airway at risk, or cannot protect it', description: 'A: intubation triggers, cervical spine rules', next: 'atls-a', urgency: 'critical' },
            { label: 'Tension signs, chest injury, bleeding into the chest', description: 'B: decompress, chest tube, hemothorax', next: 'atls-b', urgency: 'critical' },
            { label: 'Shock, low blood pressure or a fast heart rate', description: 'C: hemorrhage class, shock index, pelvis, thoracotomy', next: 'atls-c', urgency: 'critical' },
            { label: 'Low GCS, a blown pupil, or a spinal cord deficit', description: 'D: GCS, herniation, neurogenic vs spinal shock', next: 'atls-d', urgency: 'urgent' },
            { label: 'Cold, wet or exposed', description: 'E: temperature and mortality', next: 'atls-e' },
            { label: 'Primary survey done', description: 'Open fracture, neck wound, limb ischemia, tetanus', next: 'atls-secondary' },
            { label: 'Child, older adult, pregnant or anticoagulated', description: 'Their own numbers, field triage, scores', next: 'atls-special', urgency: 'urgent' },
            { label: 'Who gets a resuscitative thoracotomy?', description: 'EAST, WTA and ERC side by side', next: 'atls-thoracotomy', urgency: 'critical' },
        ],
        citation: [1],
        summary: 'x bleeding → A airway → B breathing → C circulation → D disability → E exposure',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'atls-shock-class', label: 'Shock class' },
            { id: 'ht-gcs', label: 'Glasgow Coma Scale' },
            { id: 'atls-thoracotomy', label: 'Thoracotomy: EAST and WTA' },
        ],
    },
    // ------------------------------------------------------------------ Module 2: x Catastrophic bleeding
    {
        id: 'atls-x',
        type: 'question',
        module: 2,
        title: 'x: stop severe external bleeding',
        body: `**What the x means**
ACS added "x" to the front of the mnemonic for the 11th edition: rapid control of severe external bleeding. [1]

**Field triage already flags it**
The 2021 CDC and ACS field triage guideline lists "active bleeding requiring a tourniquet or wound packing with continuous pressure" among the highest-level (RED) criteria. [63]

**Not in our sources**
Tourniquet placement and pressure, and junctional packing technique. This consult gives no technique: use your local protocol.

**After x**
Bleeding that is not external, or that continues, is a transfusion and source-control problem. Open the triggers below.`,
        options: [
            { label: 'Bleeding continues, or shock is present', description: 'Massive transfusion triggers, ratio, calcium, REBOA', next: 'atls-mtp', urgency: 'critical' },
            { label: 'TXA: dose and the 3-hour window', description: 'CRASH-2 timing, other trials', next: 'atls-txa', urgency: 'urgent' },
            { label: 'Bleeding controlled: next, A airway', description: 'Airway and cervical spine', next: 'atls-a' },
        ],
        citation: [1, 63],
        summary: 'Control severe external bleeding before anything else; if it continues, go to transfusion triggers and TXA.',
        safetyLevel: 'critical',
    },
    {
        id: 'atls-mtp',
        type: 'result',
        module: 2,
        title: 'Massive transfusion: triggers, ratio, calcium, REBOA',
        body: `**Triggers, as each source states them**

| Trigger | What the source says |
|---|---|
| ABC score | 1 point each: penetrating mechanism, positive FAST, SBP 90 or less, HR 120 or more. A score of 2 or more was 75% sensitive and 86% specific for massive transfusion (AUROC 0.842). [11] |
| Critical administration threshold | 3 or more units of red cells in 1 hour. Death risk ratio 3.58 (1.80 to 7.15), against 1.82 (1.02 to 3.26) for the traditional definition. [12] |
| Traditional definition | Over 10 units of red cells in 24 hours: retrospective, arbitrary and prone to survivor bias. [12] |
| Massive Transfusion consult | At least 4 units in 1 hour with ongoing bleeding, or over 50% of blood volume replaced in 3 hours. [81] |
| Shock index | 0.9 to 1.0 or more has been tied to more transfusion. ACS lists SI over 1.0 among prehospital triggers and says these have not been validated. [2, 7] |

**Ratio: three sources, three answers**

| Source | Says |
|---|---|
| ACS TQIP 2026 | Balanced resuscitation, ideally 1:1:1 red cells, plasma, platelets, or low-titer whole blood. [7] |
| PROPPR, 1:1:1 against 1:1:2 | 24-hour mortality 12.7% vs 17.0% (P = .12). Death from bleeding by 24 hours 9.2% vs 14.6% (P = .03). [13] |
| European 2023 | Fibrinogen concentrate or cryoprecipitate with red cells, or plasma to red cells at least 1:2. [2] |
| Whole blood trial, 2026 | 30-day mortality 25.9% vs 20.5% with whole blood, adjusted OR 1.24 (0.87 to 1.76; P = 0.24). [19] |

**Calcium: no trial, two sources**

| Source | Says |
|---|---|
| ACS TQIP 2026 | Consider calcium after each 2 or more units: calcium chloride 10% 20 mg/kg IV (maximum 1 g) or calcium gluconate 10% 40 mg/kg IV (maximum 2 g). Not in the line that carries blood products. [7] |
| European 2023 | Keep ionised calcium in the normal range (1.1 to 1.3 mmol/L) and give calcium chloride for low levels. No dose. [2] |

**REBOA: the trial and the guideline disagree**

| Source | Says |
|---|---|
| UK-REBOA trial | 90-day mortality 54% vs 42% (OR 1.58, 0.72 to 3.52). [21] |
| European 2023 | Suggests REBOA be considered for non-compressible life-threatening bleeding (Grade 2C). [2] |`,
        recommendation: 'Use the triggers to decide on massive transfusion early, give balanced products, and open the Massive Transfusion consult for the protocol.',
        confidence: 'recommended',
        citation: [2, 7, 11, 12, 13, 19, 21, 81],
        summary: 'Use the triggers to call massive transfusion early, give balanced products, then open the MTP consult.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'abc-score', label: 'ABC score' },
            { id: 'shock-index', label: 'Shock index' },
            { id: 'massive-transfusion', label: 'Massive Transfusion consult', kind: 'tree' },
        ],
    },
    {
        id: 'atls-txa',
        type: 'result',
        module: 2,
        title: 'TXA: dose, timing, and when it hurts',
        body: `**CRASH-2 timing: the part to remember**

| Time from injury | Death from bleeding, TXA vs placebo |
|---|---|
| Within 1 hour | 5.3% vs 7.7% (RR 0.68, 0.57 to 0.82) |
| 1 to 3 hours | 4.8% vs 6.1% (RR 0.79) |
| After 3 hours | 4.4% vs 3.1% (RR 1.44, 1.12 to 1.84) |

This is an exploratory subgroup analysis. [15] A pooled analysis found the benefit fell about 10% for every 15 minutes of delay, to no benefit after 3 hours. [16]

**The whole trial is a different number**
All patients, within 8 hours: death from bleeding 4.9% vs 5.7% (RR 0.85); death from any cause 14.5% vs 16.0% (RR 0.91). Do not quote it as the 3-hour result. [14]

**Dose, by source**

| Source | Dose |
|---|---|
| CRASH-2 and CRASH-3 | 1 g over 10 minutes, then 1 g over 8 hours [14, 17] |
| European 2023 | As soon as possible, on the way if feasible, and within 3 hours: the same 1 g then 1 g (Grade 1A) [2] |
| ACS TQIP 2026, adults | A single 2 g bolus, or 1 g followed by a second 1 g over 8 hours or as a slow 10-minute bolus, as soon as possible after the massive hemorrhage protocol starts [7] |
| ACS TQIP 2026, children | 25 mg/kg IV bolus, maximum 2 g, from pharmacokinetic data. Still under trial. [7] |

**Other trials**

| Trial | Finding |
|---|---|
| PATCH-Trauma, prehospital, 1,310 adults | Favorable function at 6 months 53.7% vs 53.5% (RR 1.00, 0.90 to 1.12) [18] |
| CRASH-3, head injury, within 3 hours | Head-injury death 18.5% vs 19.8% (RR 0.94, 0.86 to 1.02), not significant. Mild to moderate TBI RR 0.78 (0.64 to 0.95). Severe TBI RR 0.99. [17] |`,
        recommendation: 'Give TXA as soon as possible and within 3 hours of injury. In the CRASH-2 subgroup after 3 hours, bleeding deaths were higher with TXA (4.4% vs 3.1%).',
        treatment: {
            firstLine: {
                drug: 'Tranexamic acid',
                dose: '1 g over 10 minutes, then 1 g over 8 hours',
                route: 'IV',
                frequency: 'Load, then infusion',
                duration: 'Start within 3 hours of injury',
                notes: 'CRASH-2 and the European 2023 guideline. ACS TQIP 2026 also accepts a single 2 g bolus.',
            },
            alternative: {
                drug: 'Tranexamic acid, single bolus',
                dose: '2 g',
                route: 'IV',
                frequency: 'Once',
                duration: 'As soon as possible after the massive hemorrhage protocol starts',
                notes: 'ACS TQIP 2026, adults.',
            },
            monitoring: 'Write down the time of injury and the time the first dose starts.',
        },
        confidence: 'recommended',
        citation: [2, 7, 14, 15, 16, 17, 18],
        summary: 'Give TXA as early as possible, within 3 hours of injury: later doses showed more bleeding deaths in CRASH-2.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'massive-transfusion', label: 'Massive Transfusion consult', kind: 'tree' },
        ],
    },
    // ------------------------------------------------------------------ Module 3: A Airway and cervical spine
    {
        id: 'atls-a',
        type: 'question',
        module: 3,
        title: 'A: airway, with the cervical spine',
        body: `**Intubate for GCS 8 or lower, and avoid hypoxia.** This is how the Head Trauma consult states it. [71]

**Other triggers already in the app:** the patient cannot protect the airway, or deterioration is expected (Pediatric Trauma consult). [80]

**Penetrating neck:** active bleeding, an expanding or pulsatile hematoma, bruit or thrill, hemoptysis, hematemesis or air bubbling through the wound are hard signs; in the Inaba study these patients were explored. [57]

**Cervical spine:** NEXUS and the Canadian C-spine rule are compared side by side in the next card.

**Not in our sources:** a full list of definitive-airway indications and induction drug doses. Open the airway consults below.`,
        options: [
            { label: 'Needs a definitive airway', description: 'Intubation triggers and the airway consults', next: 'atls-airway-now', urgency: 'critical' },
            { label: 'Cervical spine: which rule?', description: 'NEXUS and the Canadian C-spine rule side by side', next: 'atls-cspine' },
            { label: 'Airway secure: next, B breathing', description: 'Tension, chest tube, hemothorax', next: 'atls-b' },
        ],
        citation: [57, 71, 80],
        summary: 'Intubate for GCS 8 or lower, when the airway cannot be protected, or when deterioration is expected; avoid hypoxia.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'delayed-sequence-intubation', label: 'Delayed Sequence Intubation', kind: 'tree' },
            { id: 'difficult-airway-bougie', label: 'Difficult Airway: bougie', kind: 'tree' },
            { id: 'laryngeal-trauma', label: 'Laryngeal Trauma', kind: 'tree' },
        ],
    },
    {
        id: 'atls-airway-now',
        type: 'result',
        module: 3,
        title: 'Definitive airway: when the app says to intubate',
        body: `**Triggers, each with its source**

| Trigger | Source |
|---|---|
| GCS 8 or lower | Head Trauma consult: "intubate for GCS 8 or lower and avoid hypoxia" [71] |
| Cannot protect the airway | Pediatric Trauma consult [80] |
| Deterioration expected | Pediatric Trauma consult [80] |

**Not in our sources:** a complete list of definitive-airway indications, and drug doses for intubation. Use the airway consults below and your local protocol.

**Related:** [Delayed Sequence Intubation](#/tree/delayed-sequence-intubation), [Difficult Airway: bougie](#/tree/difficult-airway-bougie), [Laryngeal Trauma](#/tree/laryngeal-trauma).`,
        recommendation: 'Intubate for GCS 8 or lower, when the airway cannot be protected, or when deterioration is expected, and keep oxygen saturation up.',
        confidence: 'recommended',
        citation: [71, 80],
        summary: 'Intubate for GCS 8 or lower, an unprotected airway or expected deterioration; avoid hypoxia.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'ht-gcs', label: 'Glasgow Coma Scale' },
            { id: 'delayed-sequence-intubation', label: 'Delayed Sequence Intubation', kind: 'tree' },
            { id: 'difficult-airway-bougie', label: 'Difficult Airway: bougie', kind: 'tree' },
            { id: 'laryngeal-trauma', label: 'Laryngeal Trauma', kind: 'tree' },
        ],
    },
    {
        id: 'atls-cspine',
        type: 'result',
        module: 3,
        title: 'Cervical spine: NEXUS and the Canadian C-spine rule side by side',
        body: `| | NEXUS | Canadian C-spine rule |
|---|---|---|
| Built on | 34,069 blunt trauma patients at 21 US centers [40] | 8,924 alert, stable trauma patients [41] |
| Low risk when | No midline cervical tenderness, no focal neurologic deficit, normal alertness, no intoxication, no painful distracting injury [40] | Step 1: no high-risk factor (age 65 or older, dangerous mechanism, paresthesias in the extremities). Step 2: a low-risk factor allows range-of-motion testing. Step 3: can actively rotate the neck 45 degrees left and right [41] |
| Sensitivity, specificity in its own study | 99.0% (98.0 to 99.6), 12.9% [40] | 100% (98 to 100), 42.5% [41] |
| Head to head, 8,283 patients | 90.7%, 36.8%, imaging in 66.6% [42] | 99.4%, 45.1%, imaging in 55.9% [42] |

**Low-risk factors for the Canadian rule (step 2):** simple rear-end collision, sitting in the ED, ambulatory at any time, delayed onset of neck pain, no midline tenderness. [41]

**Both rules need a clear mind.** NEXUS counts abnormal alertness as a fail. The Canadian rule was built on alert, stable patients. Not alert: follow the Cervical Spine consult.`,
        recommendation: 'Use NEXUS or the Canadian C-spine rule in an alert patient. A patient who is not alert fails NEXUS and is outside the Canadian rule: open the Cervical Spine consult.',
        confidence: 'recommended',
        citation: [40, 41, 42],
        summary: 'NEXUS and the Canadian rule need an alert patient; both are shown side by side with their sensitivity.',
        safetyLevel: 'warning',
        calculatorLinks: [
            { id: 'cspine-nexus', label: 'NEXUS' },
            { id: 'cspine-ccr', label: 'Canadian C-spine rule' },
            { id: 'cervical-spine', label: 'Cervical Spine consult', kind: 'tree' },
        ],
    },
    // ------------------------------------------------------------------ Module 4: B Breathing
    {
        id: 'atls-b',
        type: 'question',
        module: 4,
        title: 'B: breathing',
        body: `**Tension pneumothorax is a clinical diagnosis.** The Pneumothorax consult lists the signs: hypotension, tracheal deviation, distended neck veins, severe respiratory distress. Do not wait for imaging. [74]

**Chest tube:** who needs one, and what size, is in the next cards.

**Blood in the chest and flail chest:** the thresholds the Chest Tube consult uses are in the hemothorax card. [73, 75]

**Ultrasound:** how far to trust eFAST for pneumothorax is in the [eFAST card](#/node/atls-efast).`,
        options: [
            { label: 'Tension signs: decompress now', description: 'Needle and finger sites, side by side', next: 'atls-tension', urgency: 'critical' },
            { label: 'Who needs a chest tube?', description: 'Observe or tube, tube size', next: 'atls-chest-tube' },
            { label: 'Blood in the chest, or a flail segment', description: '1,500 mL and 200 mL/h thresholds', next: 'atls-hemothorax', urgency: 'urgent' },
            { label: 'How accurate is ultrasound for pneumothorax?', description: 'eFAST against the chest film', next: 'atls-efast' },
            { label: 'Breathing addressed: next, C circulation', description: 'Shock, pelvis, thoracotomy', next: 'atls-c' },
        ],
        citation: [73, 74, 75],
        summary: 'Tension pneumothorax is a clinical diagnosis: decompress, do not wait for imaging; then chest tube and hemothorax.',
        safetyLevel: 'critical',
    },
    {
        id: 'atls-tension',
        type: 'result',
        module: 4,
        title: 'Tension pneumothorax: where to decompress',
        body: `**Signs:** hypotension, tracheal deviation, distended neck veins, severe respiratory distress. **Do not wait for imaging.** [74]

**The sites, as each source gives them**

| Source | Site | Device |
|---|---|---|
| ATLS, as Ahmad 2025 quotes it | 4th or 5th intercostal space, anterior midaxillary line | 5 cm needle for small adults, 8 cm for larger adults [22] |
| ETC, as Ahmad 2025 quotes it | 2nd intercostal space, midclavicular line | 14 or 16 gauge extra-long cannula [22] |
| Ahmad 2025 meta-analysis conclusion | Right: 5th space midaxillary line or 2nd space midclavicular line. Left: the 2nd space midclavicular line is safer, because of the risk of cardiac injury | 7 cm needle [22] |
| Chest Tube consult | Finger thoracostomy, 4th or 5th space, mid-axillary line, inside the triangle of safety; large-bore catheter at the lateral 4th or 5th space if open decompression would be delayed | Trained clinician, then a chest drain [73] |

**The numbers behind the needle**
In 24 radiologic studies (8,046 patients) a needle failed to reach the pleural cavity in 32.84%. Each extra centimeter of needle length cut the failure rate by 7.76%. The chest wall is thinner at the 5th space midaxillary line than at the 2nd space midclavicular line. [22]

**The position statement**
NAEMSP: EMS should not decompress simple pneumothoraces; needle thoracostomy is the primary strategy for tension in most cases; individualize by chest wall thickness; simple or tube thoracostomy for highly trained clinicians. [23]

Drawing: [the sites and the triangle of safety](#/info/atls-chest).`,
        recommendation: 'Tension signs → decompress now → finger thoracostomy → chest drain\nDo not wait for imaging. A trained clinician does the finger thoracostomy. If open decompression would be delayed, use a large-bore needle; the sources disagree on the needle site.',
        confidence: 'definitive',
        citation: [22, 23, 73, 74],
        summary: 'Decompress now, no imaging: the sources differ on the needle site, so both are shown side by side.',
        safetyLevel: 'critical',
        images: [
            {
                src: 'images/atls/atls-chest-sites.svg',
                alt: 'Drawing of the right chest from the front and side. The triangle of safety is outlined: lateral border of pectoralis major in front, anterior border of latissimus dorsi behind, the line of the 5th intercostal space below and the base of the axilla above. Two needle sites are marked: the 2nd intercostal space on the midclavicular line, and the 4th or 5th intercostal space on the midaxillary line.',
                caption: 'Triangle of safety and the two needle sites. Original work, Kittech Six.',
            },
        ],
        calculatorLinks: [
            { id: 'chest-tube', label: 'Chest Tube consult', kind: 'tree' },
            { id: 'pneumothorax', label: 'Pneumothorax consult', kind: 'tree' },
        ],
    },
    {
        id: 'atls-chest-tube',
        type: 'question',
        module: 4,
        title: 'Who needs a chest tube?',
        body: `| Situation | What the Chest Tube consult says |
|---|---|
| Traumatic pneumothorax under 35 mm on CT, stable, not on positive-pressure ventilation | Observation is supported [73] |
| Occult pneumothorax (CT only) on a ventilator | The OPTICC trial found selective observation safe, with close monitoring [73] |
| 35 mm or more, symptomatic, or with blood | Chest tube [73] |
| Tension signs | Decompress now: [Tension pneumothorax](#/node/atls-tension) [74] |

The consult cites ACEP 2019, NICE NG39, Skarda and OPTICC. We did not re-read them. [73]

**Not in our sources:** a general list of chest tube indications beyond these.`,
        options: [
            { label: 'Which tube size?', description: 'Pigtail or large-bore, with the evidence', next: 'atls-tube-size' },
            { label: 'Blood is draining: how much is too much?', description: 'Thoracotomy thresholds', next: 'atls-hemothorax', urgency: 'urgent' },
        ],
        citation: [73, 74],
        summary: 'Observe a small stable pneumothorax (under 35 mm on CT, no ventilator); a large, symptomatic or bloody one needs a tube.',
        calculatorLinks: [
            { id: 'chest-tube', label: 'Chest Tube consult', kind: 'tree' },
        ],
    },
    {
        id: 'atls-tube-size',
        type: 'result',
        module: 4,
        title: 'Chest tube size: the numbers and the evidence side by side',
        body: `| Source | Says |
|---|---|
| Chest Tube consult, pneumothorax | Pigtail 10 to 14 Fr; standard 20 to 24 Fr [73] |
| Chest Tube consult, hemothorax | Large-bore 28 to 36 Fr, with 28 Fr as the minimum [73] |
| EAST 2021 hemothorax guideline | Conditionally recommends pigtail catheters in hemodynamically stable patients. 14 studies, very low quality evidence [25] |
| Meta-analysis of 4 randomized trials | No difference in failure (RR 0.95, 0.66 to 1.35) or complications. Underpowered: 22% of the information needed. Small-caliber means 14 Ch or less, large-bore 28 Ch or more [26] |

**Antibiotics for the tube**
Prophylaxis was tied to less empyema (OR 0.47, 0.25 to 0.86), and more so in penetrating injury (OR 0.25). 14 studies, 8 randomized. [27]

**Not in our sources:** the ATLS manual's own size in French for hemothorax.

**Drawing and photos:** [chest tube, drainage system and triangle of safety](#/info/atls-chest).`,
        recommendation: 'The Chest Tube consult sizes by the problem: a 10 to 14 Fr pigtail for air, 28 to 36 Fr for blood. EAST 2021 conditionally recommends a pigtail even for hemothorax in stable patients, on very low quality evidence.',
        confidence: 'consider',
        citation: [25, 26, 27, 73],
        summary: 'Pigtail 10 to 14 Fr for air; large-bore 28 to 36 Fr for blood. EAST conditionally accepts a pigtail in stable hemothorax.',
        safetyLevel: 'warning',
        calculatorLinks: [
            { id: 'chest-tube', label: 'Chest Tube consult', kind: 'tree' },
        ],
    },
    {
        id: 'atls-hemothorax',
        type: 'result',
        module: 4,
        title: 'Massive hemothorax and flail chest',
        body: `**Massive hemothorax: when the Chest Tube consult sends the patient to thoracotomy**

| Finding | Threshold |
|---|---|
| Initial drainage | Over 1,500 mL |
| Ongoing drainage | Over 200 mL/hr for 2 to 4 consecutive hours |

The consult cites Eren 2011 and WSES-AAST 2025. We did not re-read them. [73] It adds: activate massive transfusion, call thoracic surgery, keep draining, autotransfuse if a system is available. [73]

**Flail chest**
Defined in the Blunt Chest Trauma consult as consecutive rib fractures in more than one place with paradoxical motion. CDC field triage lists "chest wall instability, deformity, or suspected flail chest" as a highest-level criterion. [63, 75]

Support ventilation, control pain, and get a surgical opinion early. A randomized trial of rib fixation (84 patients with severe chest wall injury; its conclusions refer to patients without clinical flail chest) found a longer hospital stay with fixation (RR 1.48, 1.17 to 1.88) and no quality-of-life benefit at 6 months. [75]`,
        recommendation: 'Over 1,500 mL on first drainage, or over 200 mL/hr for 2 to 4 hours, calls for emergent thoracotomy: activate massive transfusion and get the thoracic surgeon now.',
        confidence: 'recommended',
        citation: [63, 73, 75],
        summary: 'Over 1,500 mL at first or 200 mL/hr for 2 to 4 hours: thoracotomy, massive transfusion, thoracic surgeon.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'massive-transfusion', label: 'Massive Transfusion consult', kind: 'tree' },
            { id: 'blunt-chest-trauma', label: 'Blunt Chest Trauma consult', kind: 'tree' },
        ],
    },
    // ------------------------------------------------------------------ Module 5: C Circulation
    {
        id: 'atls-c',
        type: 'question',
        module: 5,
        title: 'C: circulation, bleeding and shock',
        body: `**Look for the bleeding first.** The Neurogenic Shock consult says it for low pressure with a spine injury: complete eFAST, pelvic film, chest film, exam and labs before blaming the cord. [72]

**The numbers can mislead.** Beta-blockers blunt tachycardia in older adults, and a chronically hypertensive patient may be functionally hypotensive at a systolic pressure of 110. [6]

**Pick the question you are asking:** how much blood has been lost, which shock index number matters, how low a pressure to accept, how far to trust the ultrasound, the pelvis, and who gets a thoracotomy.`,
        options: [
            { label: 'How much blood has been lost?', description: 'Class I to IV ladder, with base deficit classes', next: 'atls-class' },
            { label: 'Which shock index number matters?', description: 'Adults, older adults, children (SIPA)', next: 'atls-si' },
            { label: 'How low a blood pressure to accept?', description: 'Permissive hypotension targets, and the exceptions', next: 'atls-perm' },
            { label: 'How far to trust FAST and eFAST', description: 'Sensitivity and specificity', next: 'atls-efast' },
            { label: 'Pelvis: binder and Young-Burgess', description: 'Where the binder goes', next: 'atls-pelvis', urgency: 'urgent' },
            { label: 'Arrest or peri-arrest: who gets a thoracotomy?', description: 'EAST, WTA and ERC side by side', next: 'atls-thoracotomy', urgency: 'critical' },
            { label: 'Circulation addressed: next, D disability', description: 'GCS, herniation, spinal cord', next: 'atls-d' },
        ],
        citation: [6, 72],
        summary: 'Look for the bleeding first; pick the question: blood loss class, shock index, pressure target, eFAST, pelvis, thoracotomy.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'atls-shock-class', label: 'Shock class' },
            { id: 'shock-index', label: 'Shock index' },
            { id: 'abc-score', label: 'ABC score' },
        ],
    },
    {
        id: 'atls-class',
        type: 'result',
        module: 5,
        title: 'Hemorrhage class ladder: the ATLS table beside the base deficit classes',
        body: `**The ACS table, as the European guideline reprints it**

| | Class I | Class II | Class III | Class IV |
|---|---|---|---|---|
| Blood loss | under 15% | 15 to 30% | 31 to 40% | over 40% |
| Heart rate | no change | no change or up | up | up or markedly up |
| Blood pressure | no change | no change | no change or down | down |
| Pulse pressure | no change | down | down | down |
| Respiratory rate | no change | no change | no change or up | up |
| Urine output | no change | no change | down | markedly down |
| GCS | no change | no change | down | down |
| Base deficit (mEq/L) | 0 to -2 | -2 to -6 | -6 to -10 | -10 or worse |
| Blood products | monitor | possible | yes | massive transfusion protocol |

The reprint gives directions, not numbers, for heart rate, breathing and urine. [2]

**A second source with numbers (StatPearls, 70 kg adult, about 5 L)**

| Class | What it says |
|---|---|
| I | Up to 15% (about 750 mL) |
| II | 15 to 30% (750 to 1,500 mL); heart rate 100 to 120; respiratory rate 20 to 24; pulse pressure narrows |
| III | 30 to 40% (1,500 to 2,000 mL); heart rate over 120; low pressure; mental status change; urine output down; slow capillary refill |
| IV | Over 40%; low pressure with a pulse pressure under 25 mmHg; heart rate over 120; urine output minimal or absent |

[6]

**Mutschler base deficit classes (16,305 registry patients)**

| | I | II | III | IV |
|---|---|---|---|---|
| Base deficit (mmol/L) | up to 2 | over 2 to 6 | over 6 to 10 | over 10 |

From class I to class IV: injury severity score 19.1 to 36.7, mortality 7.4% to 51.5%, units transfused 1.5 to 20.3, massive transfusion 5% to 52%. [3]

**The criticism**
Only 9.3% of trauma patients could be assigned an ATLS class using heart rate, systolic pressure and GCS together. [4] In the TARN database the median heart rate rose only from 82 (estimated class 1) to 95 (class 4), and the median systolic pressure fell from 135 to 120. [5] The Pediatric Trauma consult uses the same percentages for children; we found no source that tests them in children. [80]`,
        recommendation: 'Use the ladder as a teaching tool, not a verdict: class II can show a normal blood pressure, and registry data fit the physiologic columns poorly. In one registry, base deficit classes tracked transfusion and death.',
        confidence: 'consider',
        citation: [2, 3, 4, 5, 6, 80],
        summary: 'Class II bleeding can look normal; registry data fit the table poorly, so add base deficit and shock index.',
        safetyLevel: 'warning',
        images: [
            {
                src: 'images/atls/atls-hemorrhage-class.svg',
                alt: 'Four rungs, class I to IV, each with blood loss, the direction of heart rate and blood pressure, base deficit, and the blood product plan from the ACS table: class I under 15%, base deficit 0 to -2, monitor; class II 15 to 30%, -2 to -6, possible; class III 31 to 40%, -6 to -10, yes; class IV over 40%, -10 or worse, massive transfusion protocol.',
                caption: 'The ACS blood-loss table as a ladder. Original work, Kittech Six.',
            },
        ],
        calculatorLinks: [
            { id: 'atls-shock-class', label: 'Shock class tool' },
            { id: 'shock-index', label: 'Shock index' },
        ],
    },
    {
        id: 'atls-si',
        type: 'result',
        module: 5,
        title: 'Shock index: the numbers and where they disagree',
        body: `**Shock index is heart rate divided by systolic pressure.** [2]

| Group | Number | Source |
|---|---|---|
| Healthy adult | 0.5 to 0.7 | [2] |
| Adult trauma | 0.9 to 1.0 or more was tied to massive transfusion (25%), interventional radiology (6.2%) and operation (14.7%). Studies used cut-offs from 0.8 to 1.0, with AUROC 0.73 to 0.89 | [2] |
| ACS 2026 prehospital transfusion triggers | SBP under 90 (under 100 over age 65), heart rate over 100, shock index over 1.0. ACS adds that these recommendations have not been validated | [7] |
| Age 65 or older | A shock index over 1 reliably predicts mortality. A value of 0.7 or more had 83% specificity for transfusion need | [8] |
| CDC field triage | Heart rate over systolic pressure is a highest-level criterion at ages 10 to 64 and at 65 and older | [63] |

**SIPA: shock index, pediatric age-adjusted**

| Age | Abnormal when the shock index is over |
|---|---|
| 4 to 6 years | 1.22 |
| 7 to 12 years | 1.0 |
| 13 to 16 years | 0.9 |

In 543 children with blunt injury and an injury severity score over 15, a shock index over 0.9 flagged 50%; SIPA flagged 28% and picked out the sickest better: injury severity score over 30 (37% vs 26%), transfusion in 24 hours (27% vs 20%) and death (11% vs 7%). [9] A later study of 1,072 patients found SIPA worked better in older children (AUC 0.84 to 0.87) than in very young ones: "age remains an important factor". [10]

**Not in our sources:** SIPA bands outside ages 4 to 16.`,
        recommendation: 'Shock index is heart rate divided by systolic pressure: 0.5 to 0.7 is normal in healthy adults, and 0.9 to 1.0 or more has been tied to transfusion and operation. Children and older adults have their own numbers here.',
        confidence: 'consider',
        citation: [2, 7, 8, 9, 10, 63],
        summary: 'Normal 0.5 to 0.7; 0.9 to 1.0 or more is tied to transfusion; children use the SIPA ages; older adults a lower bar.',
        safetyLevel: 'warning',
        calculatorLinks: [
            { id: 'shock-index', label: 'Shock index' },
            { id: 'abc-score', label: 'ABC score' },
        ],
    },
    {
        id: 'atls-perm',
        type: 'result',
        module: 5,
        title: 'Permissive hypotension: the targets side by side',
        body: `| Source | Without brain injury | With brain injury |
|---|---|---|
| European 2023 | Systolic 80 to 90 mmHg (MAP 50 to 60) until bleeding is stopped, if no brain injury (Grade 1B) | Severe TBI (GCS 8 or less): MAP 80 mmHg or more (Grade 1C) [2] |
| ACS TQIP 2026 | Systolic 90 mmHg until definitive hemostasis | Systolic 110 mmHg [7] |
| Brain Trauma Foundation, as the Head Trauma consult states it | n/a | Systolic 100 or more for ages 50 to 69; 110 or more for ages 15 to 49 or over 70 (Level III) [71] |

**Children:** ACS 2026 does not recommend permissive hypotension in pediatric patients. [7]

**If the target is not met with restricted fluids:** the European guideline adds norepinephrine (recommendation 14). [2]

**The trial behind it:** 598 adults with penetrating torso injury and a prehospital systolic pressure of 90 or less. Delayed resuscitation: 203 of 289 (70%) survived. Immediate: 193 of 309 (62%) survived (P = 0.04). [20]

**Spinal cord injury has its own higher goal:** see [MAP goals after cord injury](#/node/atls-sci-map). [36]`,
        recommendation: 'Until bleeding is controlled, most sources accept a low systolic target (80 to 90 in the European guideline, 90 in ACS TQIP). Not in brain injury, not in children, and spinal cord injury has its own higher MAP goal.',
        confidence: 'consider',
        citation: [2, 7, 20, 36, 71],
        summary: 'Systolic 80 to 90 (Europe) or 90 (ACS) until bleeding stops; higher in brain injury; not for children.',
        safetyLevel: 'warning',
    },
    {
        id: 'atls-efast',
        type: 'result',
        module: 5,
        title: 'FAST and eFAST: how far to trust a scan',
        body: `| Study | Sensitivity | Specificity |
|---|---|---|
| Cochrane 2018, blunt trauma: 34 studies, 8,635 patients, all injuries | 0.74 (0.65 to 0.81) | 0.96 (0.94 to 0.98) |
| Same, abdominal injury | 0.68 (0.59 to 0.75) | 0.95 (0.92 to 0.97) |
| Same, chest injury | 0.96 (0.88 to 0.99) | 0.99 (0.97 to 1.00) |
| eFAST 2019: 75 studies, 24,350 patients, pneumothorax | 69% | 99% |
| Same, pericardial effusion | 91% | 94% |
| Same, free abdominal fluid | 74% | 98% |
| Same, free fluid in hypotensive patients | 74% | 95% |
| Pneumothorax, ultrasound against supine chest film (8 studies, 1,048 patients) | 90.9% against 50.2% | 98.2% against 99.4% |

Sources: Cochrane [28]; eFAST meta-analysis [29]; pneumothorax meta-analysis [30].

**The two pneumothorax numbers disagree:** 69% in trauma-specific eFAST studies, 90.9% in the broader review. Both are shown.

**Children:** Cochrane sensitivity was 0.63, against 0.78 in adult or mixed studies. [28]

**What the authors conclude:** a negative scan "does not rule out injuries and must be verified by a reference test such as CT" (Cochrane); eFAST's "usefulness as a rule-out tool is not supported" (eFAST meta-analysis). [28, 29]

**What the picture shows:** five probe positions, numbered 1 to 5 by its author, on the chest and abdomen: below the breastbone, both flanks, above the pubis, and the upper chest on both sides.`,
        recommendation: 'A positive scan helps. A negative FAST or eFAST does not rule out injury, and eFAST missed about 3 in 10 pneumothoraces in trauma studies: verify with CT.',
        confidence: 'recommended',
        citation: [28, 29, 30],
        summary: 'A negative FAST does not rule out injury; eFAST pneumothorax sensitivity was 69% in trauma studies.',
        safetyLevel: 'critical',
        images: [
            {
                src: 'images/atls/efast-view.png',
                alt: 'Torso seen from the front with five ultrasound probes drawn on it and numbered 1 to 5 in red: one just below the breastbone, one at each flank, one above the pubis, and two on the upper chest, left and right.',
                caption: 'Five probe positions of the eFAST exam (numbers are the author\'s; no legend in the picture). Image: Valerie M Armstrong, Wikimedia Commons, CC BY-SA 4.0, unmodified.',
            },
        ],
    },
    {
        id: 'atls-pelvis',
        type: 'result',
        module: 5,
        title: 'Pelvis: binder position and the Young-Burgess classes',
        body: `**Binder position**
Maintaining correct binder positioning around the greater trochanters is essential for stabilization; binders compress the femoral greater trochanters inward. Both ATLS and UK NICE recommend binders for unstable pelvic fractures. [53] The Pelvic Fracture consult: level of the greater trochanters, **not the iliac crests**; tighten until the pelvis is reduced; do not over-tighten in lateral compression injuries. [76]

**Young-Burgess: classes by the vector of force** (210 patients, 162 with charts)

| Class | Mean red cell units | Mortality |
|---|---|---|
| Lateral compression (LC) | 3.6 | 7.0% |
| Anteroposterior compression (APC) | 14.8 | 20.0% |
| Vertical shear (VS) | 9.2 | 0% |
| Combined mechanical (CM) | 8.5 | 18.0% |
| All patients | 5.9 | 8.6% |

[52] In that series 15% of patients were in shock on arrival and the average injury severity score was 25.8. [52]

**Disputed:** the classic 2.5 cm symphyseal diastasis cut-off between APC I and II. A 2025 review found that an exact value does not separate stable from unstable lesions. [54]`,
        recommendation: 'Put the binder over the greater trochanters, not the iliac crests, for an unstable pelvis with shock. Classes follow the force: LC, APC, VS or combined.',
        confidence: 'recommended',
        citation: [52, 53, 54, 76],
        summary: 'Binder at the greater trochanters, not the iliac crests; classes follow the force vector: LC, APC, VS, CM.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'wses-pelvic', label: 'WSES pelvic grading' },
            { id: 'pelvic-fracture', label: 'Pelvic Fracture consult', kind: 'tree' },
        ],
    },
    {
        id: 'atls-thoracotomy',
        type: 'question',
        module: 5,
        title: 'Thoracotomy indications: who gets a resuscitative thoracotomy?',
        body: `**No single rule. Three sources, three ways to decide.**

| Source | What it uses |
|---|---|
| EAST 2015 (72 studies, 10,238 patients) | Mechanism and signs of life. A strong or conditional recommendation for each group. No CPR time limit [31] |
| WTA 2012 | Minutes of prehospital CPR by mechanism: blunt under 10, penetrating torso under 15, penetrating neck or extremity under 5. Also profound refractory shock [32] |
| ERC, as the Thoracotomy Procedure consult cites it | Within 15 minutes of loss of signs of life. It mainly applies to tamponade. Not to blunt arrest [82] |

**After the thoracotomy (WTA):** asystole without tamponade means declare death. Salvageable if the patient can generate a systolic pressure above 70 mmHg, with an aortic cross-clamp if necessary. [32]

Pick the mechanism for the survival numbers. [Thoracotomy tool](#/calculator/atls-thoracotomy): enter signs of life and CPR minutes to see both guidelines side by side.`,
        options: [
            { label: 'Blunt trauma', description: 'EAST, WTA and ERC for a blunt arrest', next: 'atls-edt-blunt', urgency: 'critical' },
            { label: 'Penetrating chest, abdomen or other torso', description: 'EAST thoracic and extrathoracic rows, WTA 15 minutes', next: 'atls-edt-torso', urgency: 'critical' },
            { label: 'Penetrating neck or extremity', description: 'EAST extrathoracic rows, WTA 5 minutes', next: 'atls-edt-neck', urgency: 'critical' },
        ],
        citation: [31, 32, 82],
        summary: 'EAST uses signs of life, WTA adds CPR minutes by mechanism, ERC uses 15 minutes: the sources do not give one answer.',
        safetyLevel: 'critical',
        images: [
            {
                src: 'images/atls/atls-thoracotomy-flow.svg',
                alt: 'Decision drawing in three lanes. Blunt: WTA under 10 minutes of prehospital CPR; EAST conditionally for with signs of life, conditionally against without. Penetrating torso: WTA under 15 minutes; EAST strongly for thoracic with signs of life, conditionally for otherwise. Penetrating neck or extremity: WTA under 5 minutes; EAST conditionally for with or without signs of life. All lanes end at: after thoracotomy, asystole without tamponade means declare death; salvageable if systolic pressure above 70 mmHg can be generated.',
                caption: 'Thoracotomy: EAST 2015 and WTA 2012 side by side. Original work, Kittech Six.',
                uncapped: true,
            },
        ],
        calculatorLinks: [
            { id: 'atls-thoracotomy', label: 'Thoracotomy tool: EAST and WTA' },
            { id: 'traumatic-arrest', label: 'Traumatic Arrest consult', kind: 'tree', node: 'ta-edt-indicated' },
            { id: 'thoracotomy-procedure', label: 'Thoracotomy procedure', kind: 'tree' },
        ],
    },
    {
        id: 'atls-edt-blunt',
        type: 'result',
        module: 5,
        title: 'Blunt trauma: EAST and WTA on thoracotomy',
        body: `**EAST 2015: survival by signs of life** [31]

| Blunt, pulseless | Survival | Neurologically intact | EAST recommendation |
|---|---|---|---|
| Signs of life | 4.6% (21/454) | 2.4% (7/298) | Conditional for thoracotomy |
| No signs of life | 0.7% (7/995) | 0.1% (1/825) | Conditional against |

**WTA 2012:** under 10 minutes of prehospital CPR. Success about 2% with blunt injury and shock, and under 1% with blunt injury and no vital signs. [32]

**ERC window (Thoracotomy Procedure consult):** 15 minutes from loss of signs of life; the consult says not to apply it to blunt arrest. [82]

The Traumatic Arrest consult treats blunt thoracotomy as selective: witnessed arrest, signs of life or cardiac motion, a short CPR interval (generally under 10 minutes), a correctable thoracic cause, and a surgeon and operating room ready. [85]`,
        recommendation: 'Blunt and pulseless: EAST conditionally recommends against thoracotomy without signs of life, and conditionally for it with signs of life. WTA limits prehospital CPR to under 10 minutes. Decide with the trauma surgeon.',
        confidence: 'consider',
        citation: [31, 32, 82, 85],
        summary: 'Blunt, no signs of life: EAST conditionally against; with signs of life conditionally for. WTA: under 10 minutes of CPR.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'atls-thoracotomy', label: 'Thoracotomy tool: EAST and WTA' },
            { id: 'traumatic-arrest', label: 'Traumatic Arrest consult', kind: 'tree', node: 'ta-blunt-consider' },
            { id: 'thoracotomy-procedure', label: 'Thoracotomy procedure', kind: 'tree' },
        ],
    },
    {
        id: 'atls-edt-torso',
        type: 'result',
        module: 5,
        title: 'Penetrating torso: EAST and WTA on thoracotomy',
        body: `**EAST 2015: survival by signs of life** [31]

| Penetrating, pulseless | Survival | Neurologically intact | EAST recommendation |
|---|---|---|---|
| Thoracic, signs of life | 21.3% (182/853) | 11.7% (53/454) | Strong for thoracotomy |
| Thoracic, no signs of life | 8.3% (76/920) | 3.9% (25/641) | Conditional for |
| Extrathoracic, signs of life | 15.6% (25/160) | 16.5% (14/85) | Conditional for |
| Extrathoracic, no signs of life | 2.9% (4/139) | 5.0% (3/60) | Conditional for |

EAST splits penetrating injury into thoracic and extrathoracic. Its abstract does not say which row an abdominal wound belongs in, so both are shown. [31]

**WTA 2012:** under 15 minutes of prehospital CPR for a penetrating torso wound. Success about 35% for a penetrating cardiac wound with shock, and about 15% for all penetrating injury. [32]

**ERC window (Thoracotomy Procedure consult):** 15 minutes from loss of signs of life, mainly for tamponade; after more than about 5 minutes of arrest from exsanguination thoracotomy may be futile. [82]`,
        recommendation: 'Penetrating torso: EAST strongly recommends thoracotomy when the patient is pulseless with signs of life after a chest wound, and conditionally recommends it in the other penetrating groups. WTA allows it under 15 minutes of CPR.',
        confidence: 'recommended',
        citation: [31, 32, 82],
        summary: 'Penetrating chest with signs of life: EAST strong for thoracotomy. Other penetrating groups conditional. WTA: under 15 minutes.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'atls-thoracotomy', label: 'Thoracotomy tool: EAST and WTA' },
            { id: 'traumatic-arrest', label: 'Traumatic Arrest consult', kind: 'tree', node: 'ta-edt-indicated' },
            { id: 'thoracotomy-procedure', label: 'Thoracotomy procedure', kind: 'tree' },
        ],
    },
    {
        id: 'atls-edt-neck',
        type: 'result',
        module: 5,
        title: 'Penetrating neck or extremity: EAST and WTA on thoracotomy',
        body: `**EAST 2015: survival by signs of life** [31]

| Penetrating extrathoracic, pulseless | Survival | Neurologically intact | EAST recommendation |
|---|---|---|---|
| Signs of life | 15.6% (25/160) | 16.5% (14/85) | Conditional for thoracotomy |
| No signs of life | 2.9% (4/139) | 5.0% (3/60) | Conditional for |

EAST reports "extrathoracic" injury. Its abstract does not list the neck or the extremities separately. [31]

**WTA 2012:** under 5 minutes of prehospital CPR for penetrating neck or extremity injury. [32]`,
        recommendation: 'Penetrating neck or extremity: EAST conditionally recommends thoracotomy with or without signs of life (its extrathoracic group). WTA allows it only under 5 minutes of prehospital CPR.',
        confidence: 'consider',
        citation: [31, 32],
        summary: 'Neck or extremity: EAST conditionally for (extrathoracic group); WTA allows it only under 5 minutes of CPR.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'atls-thoracotomy', label: 'Thoracotomy tool: EAST and WTA' },
            { id: 'traumatic-arrest', label: 'Traumatic Arrest consult', kind: 'tree', node: 'ta-edt-indicated' },
        ],
    },
    // ------------------------------------------------------------------ Module 6: D Disability
    {
        id: 'atls-d',
        type: 'question',
        module: 6,
        title: 'D: disability',
        body: `**Score the GCS as three parts, not only the total.** The 40-year review: individual patients are best described by the three components, and the total is for describing groups. [34]

**Check the pupils.** GCS-P subtracts the number of nonreacting pupils from the GCS. [35]

**CDC field triage:** unable to follow commands (motor GCS under 6) is a highest-level criterion. [63]

**Spinal cord:** low blood pressure with a cord injury is not automatically neurogenic shock. [72]`,
        options: [
            { label: 'GCS grid, bands and GCS-P', description: 'E, V and M with the severity bands', next: 'atls-gcs' },
            { label: 'Herniation signs', description: 'Blown pupil, posturing, falling GCS', next: 'atls-hern', urgency: 'critical' },
            { label: 'Spinal cord injury', description: 'Neurogenic shock, spinal shock, ASIA grades, MAP goals', next: 'atls-spinal', urgency: 'urgent' },
            { label: 'Disability addressed: next, E exposure', description: 'Temperature and mortality', next: 'atls-e' },
        ],
        citation: [34, 35, 63, 72],
        summary: 'Score the GCS as three parts, check the pupils, and look for herniation signs or a spinal cord deficit.',
        safetyLevel: 'warning',
        calculatorLinks: [
            { id: 'ht-gcs', label: 'Glasgow Coma Scale' },
        ],
    },
    {
        id: 'atls-gcs',
        type: 'result',
        module: 6,
        title: 'GCS grid, severity bands and GCS-P',
        body: `| Score | Eye (E) | Verbal (V) | Motor (M) |
|---|---|---|---|
| 6 | - | - | Obeys commands |
| 5 | - | Oriented | Localizes pain |
| 4 | Spontaneous | Confused | Withdraws from pain |
| 3 | To command | Inappropriate words | Abnormal flexion (decorticate) |
| 2 | To pain | Incomprehensible sounds | Extension (decerebrate) |
| 1 | None | None | None |

The total runs from 3 to 15 and is written with its parts, for example E3 V4 M3. A part that cannot be tested (intubated, aphasia) is written "T" or "NT", and the total is not used. [33]

**Severity bands**
Mild 13-15, moderate 9-12, severe 3-8. [33]

**GCS-P: the GCS minus the pupils**

| Pupils | Pupil reactivity score |
|---|---|
| Both react | 0 |
| One does not react | 1 |
| Neither reacts | 2 |

GCS-P is the GCS minus that score, so it runs from 1 to 15. In 15,900 patients (CRASH 9,045 and IMPACT 6,855) a GCS of 3 carried 51% mortality and 70% unfavorable outcome; a GCS-P of 1 carried 74% and 90%. [35] StatPearls calls a GCS-P of 1 to 8 severe. [33]

**Children:** StatPearls states that in pediatric head injury a GCS of 5 or less picks out severe injury better than the adult 8 (its primary source was not retrieved), and that the scale is usable over age 5 without change. [33]

**Intubation:** the Head Trauma consult intubates at GCS 8 or lower and avoids hypoxia. [71]`,
        recommendation: 'Mild 13-15, moderate 9-12, severe 3-8. Report E, V and M, not only the total; the Head Trauma consult intubates at 8 or lower.',
        confidence: 'recommended',
        citation: [33, 35, 71],
        summary: 'Report E, V and M, not only the total; GCS-P subtracts 1 for each nonreacting pupil.',
        safetyLevel: 'warning',
        images: [
            {
                src: 'images/atls/atls-gcs-grid.svg',
                alt: 'Grid with three columns, Eye, Verbal and Motor, and rows 6 down to 1, listing each response. Below it the bands: mild 13 to 15, moderate 9 to 12, severe 3 to 8, and the GCS-P rule: GCS minus 0, 1 or 2 for nonreacting pupils.',
                caption: 'GCS grid, bands and GCS-P. Original work, Kittech Six.',
            },
        ],
        calculatorLinks: [
            { id: 'ht-gcs', label: 'Glasgow Coma Scale' },
            { id: 'head-trauma', label: 'Head Trauma consult', kind: 'tree' },
        ],
    },
    {
        id: 'atls-hern',
        type: 'result',
        module: 6,
        title: 'Herniation signs: treat before the CT',
        body: `**Signs, as the Head Trauma consult lists them**
A unilateral dilated, fixed pupil, contralateral hemiparesis, decerebrate posturing, a falling GCS. The Cushing reflex (systolic hypertension with a wider pulse pressure, irregular breathing, bradycardia) is a late finding. [71]

**In parallel**
Intubate if GCS is 8 or lower and avoid hypoxia and hypotension; head of bed 30 degrees with the head midline; osmotherapy now; call neurosurgery; CT as soon as the patient is safe to scan. [71]

**Hyperventilation is a bridge only**
BTF advises avoiding it in the first 24 hours, and does not recommend prolonged prophylactic hyperventilation to a PaCO2 of 25 mmHg or below. [71]

**Targets, as the consult states them (BTF)**
ICP: treat above 22 mmHg. CPP: 60 to 70 mmHg. Systolic pressure: see [permissive hypotension](#/node/atls-perm). No steroids. [71]`,
        recommendation: 'A blown pupil, posturing, Cushing response or falling GCS means herniation: airway, head up 30 degrees, osmotherapy and neurosurgery now, then CT.',
        confidence: 'recommended',
        citation: [71],
        summary: 'Parallel: secure airway, osmotherapy, head of bed 30, call neurosurgery, CT when safe',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'head-trauma', label: 'Head Trauma consult', kind: 'tree', node: 'ht-herniation-now' },
            { id: 'brain-herniation', label: 'Brain Herniation consult', kind: 'tree' },
        ],
    },
    {
        id: 'atls-spinal',
        type: 'question',
        module: 6,
        title: 'Spinal cord injury: neurogenic or spinal shock?',
        body: `**Two different problems with similar names**
Neurogenic shock is circulatory: loss of sympathetic outflow, with injuries at or above T6. Spinal shock is neurologic: transient loss of all cord function below the injury, "NOT a circulatory shock state". [72]

**Neurogenic shock is a diagnosis of exclusion.** The Neurogenic Shock consult requires eFAST, pelvic film, chest film, exam and labs before attributing low pressure to the cord. [72]

Pick what you need.`,
        options: [
            { label: 'Neurogenic shock vs spinal shock', description: 'Side by side, with the four phases', next: 'atls-ns-vs-ss', urgency: 'urgent' },
            { label: 'ASIA grades A to E and the cord syndromes', description: 'Central, anterior, Brown-Sequard, posterior', next: 'atls-asia-cord' },
            { label: 'MAP goals after cord injury', description: '2024 guideline and the 2013 target', next: 'atls-sci-map' },
        ],
        citation: [72],
        summary: 'Neurogenic shock is low pressure from lost sympathetic tone; spinal shock is lost reflexes. Rule out bleeding first.',
        safetyLevel: 'critical',
    },
    {
        id: 'atls-ns-vs-ss',
        type: 'result',
        module: 6,
        title: 'Neurogenic shock vs spinal shock',
        body: `| | Neurogenic shock | Spinal shock |
|---|---|---|
| What it is | Circulatory. Loss of sympathetic outflow; injuries at or above T6 | Neurologic. Transient loss of all cord function below the injury |
| Heart rate | Slow: unopposed vagal tone | Not a circulatory finding |
| Blood pressure | Low: vasodilation and venous pooling | Not a circulatory finding |
| Skin | Warm, dry, pink; capillary refill normal or brisk | Not a circulatory finding |
| Exam | - | Flaccid paralysis, no deep tendon reflexes, no Babinski, no bulbocavernosus reflex, urinary retention, paralytic ileus |
| First step | Rule out hemorrhage: eFAST, pelvic film, chest film, exam, labs | None listed in the consult |
| Treatment after that | Small boluses of 250 to 500 mL with reassessment, 1 to 2 L at most, then vasopressors early; norepinephrine first line | None listed in the consult |

Rows from the Neurogenic Shock consult. [72] Onset and duration of neurogenic shock are not in our sources.

**Spinal shock: four phases (Ditunno)**

| Phase | Timing | Characteristics |
|---|---|---|
| 1 | 0 to 24 hours | Areflexia |
| 2 | 1 to 3 days | Initial reflex return |
| 3 | 4 days to 1 month | Deep tendon reflexes return; Babinski may appear |
| 4 | 1 to 12 months | Hyperreflexia, spasticity, autonomic dysreflexia |

Timings from the Neurogenic Shock consult; Ditunno 2004 describes the four-phase model. [72, 84] The first reflex back is the delayed plantar response, and the bulbocavernosus reflex typically returns in 1 to 3 days. It has no prognostic value for recovery (2023 NACTN data, as the consult cites it). [72]

Drawing, cord syndromes and ASIA grades: [neurogenic and spinal shock, drawn](#/info/atls-spinal-shock).`,
        recommendation: 'Low blood pressure with a cord injury is bleeding until shown otherwise: check eFAST, pelvic film, chest film, exam and labs before calling it neurogenic shock. Spinal shock is lost reflexes, not low pressure.',
        confidence: 'recommended',
        citation: [72, 84],
        summary: 'Neurogenic shock: low pressure, slow heart rate, warm skin. Spinal shock: flaccid areflexia, not a circulatory state.',
        safetyLevel: 'critical',
        images: [
            {
                src: 'images/atls/atls-neurogenic-vs-spinal.svg',
                alt: 'Two columns. Neurogenic shock: circulatory, injury at or above T6, slow heart rate, low blood pressure, warm dry skin, rule out hemorrhage first. Spinal shock: neurologic, transient loss of all cord function below the injury, flaccid paralysis, no reflexes, not a circulatory state, four phases over up to 12 months.',
                caption: 'Neurogenic shock and spinal shock side by side. Original work, Kittech Six.',
                uncapped: true,
            },
        ],
        calculatorLinks: [
            { id: 'neurogenic-shock', label: 'Neurogenic Shock consult', kind: 'tree' },
        ],
    },
    {
        id: 'atls-asia-cord',
        type: 'result',
        module: 6,
        title: 'ASIA grades A to E and the cord syndromes',
        body: `**ASIA impairment scale**

| Grade | Definition |
|---|---|
| A, complete | No motor or sensory function is preserved in the sacral segments S4-S5 |
| B, sensory incomplete | Sensory but not motor function is preserved below the neurological level and includes the sacral segments S4-S5 |
| C, motor incomplete | More than half of key muscle functions below the neurological level have a muscle grade less than 3 |
| D, motor incomplete | At least half of key muscle functions below the neurological level have a muscle grade of 3 or greater |
| E, normal | Function recovered |

[37] The grade is separate from the syndromes. [38]

**Cord syndromes**

| Syndrome | Findings |
|---|---|
| Central cord | Disproportionately greater motor impairment in the arms than the legs. The most common incomplete cervical cord injury [39] |
| Anterior cord | Injury to the anterior two-thirds, the anterior spinal artery territory: paralysis at and below the level, and loss of pain and temperature on both sides. Light touch and proprioception are preserved through the dorsal columns [38] |
| Brown-Sequard (hemicord) | Same-side loss of motor function, vibration and proprioception below the level. Opposite-side loss of pain and temperature, beginning 1 to 2 levels below [38] |
| Posterior cord | Loss of proprioception and position sense (per the Kabir figure) |

**Not in our sources:** recovery percentages for each syndrome.

The drawing and the grades on one page: [neurogenic and spinal shock, drawn](#/info/atls-spinal-shock).`,
        recommendation: 'Grade A: complete. Grade B: sensory incomplete. Grade C: motor incomplete, more than half of key muscles under grade 3. Grade D: motor incomplete, at least half at grade 3 or more. Grade E: normal.\nThen name the pattern: central (arms worse than legs), anterior, Brown-Sequard or posterior.',
        confidence: 'recommended',
        citation: [37, 38, 39],
        summary: 'Grade A to E by sacral function and key muscles; name the pattern: central, anterior, Brown-Sequard or posterior.',
        safetyLevel: 'warning',
        images: [
            {
                src: 'images/atls/kabir-spinal-cord-syndromes.jpg',
                alt: 'Six spinal cord cross-sections beside body outlines, with the lesion shaded grey: anterior cord, posterior cord, hemicord, transverse cord, small central cord and large central cord. Colors mark the loss of proprioception and position sense (green), motor function (cyan), and pain and temperature (pink).',
                caption: 'Spinal cord lesions and syndromes: lesion and deficit pattern for each. Image: Rian Kabir, Wikimedia Commons (source StatPearls NBK559117), CC BY 4.0, unmodified.',
                uncapped: true,
            },
        ],
        calculatorLinks: [
            { id: 'cervical-spine', label: 'Cervical Spine consult', kind: 'tree', node: 'cspine-sci-syndromes' },
        ],
    },
    {
        id: 'atls-sci-map',
        type: 'result',
        module: 6,
        title: 'MAP goals after spinal cord injury',
        body: `| Source | Lower limit | Upper limit | Duration |
|---|---|---|---|
| AO Spine and Praxis, 2024 (Kwon et al.) | At least 75 to 80 mmHg | 90 to 95 mmHg | 3 to 7 days |
| AANS/CNS, 2013 (as the Neurogenic Shock consult states it) | 85 to 90 mmHg | | 7 days |

The 2024 guideline updates the 2013 recommendations. Its evidence is very low in quality and the recommendation is weak. It makes no recommendation on the choice of vasopressor or on spinal cord perfusion pressure targets. [36]

The 2013 paper was not retrieved: that target is stated as the Neurogenic Shock consult states it. [72]`,
        recommendation: 'Avoid hypotension. The 2024 guideline sets a MAP of at least 75 to 80, not above 90 to 95, for 3 to 7 days (weak, very low quality evidence). The 2013 target was 85 to 90 for 7 days.',
        confidence: 'consider',
        citation: [36, 72],
        summary: 'MAP at least 75 to 80 and not above 90 to 95 for 3 to 7 days (2024); the 2013 target was 85 to 90 for 7 days.',
        safetyLevel: 'warning',
    },
    // ------------------------------------------------------------------ Module 7: E Exposure
    {
        id: 'atls-e',
        type: 'question',
        module: 7,
        title: 'E: exposure and environment',
        body: `**Cold carries a price in trauma.** In 71 adults with an injury severity score of 25 or more, 42% had a core temperature under 34 °C. [43]

| Core temperature | Mortality |
|---|---|
| 34 °C or higher | 7% |
| Under 34 °C | 40% |
| Under 33 °C | 69% |
| Under 32 °C | 100% |

"No patient whose core temperature fell below 32 degrees C survived." [43]

**European guideline, recommendation 18:** apply measures early to reduce heat loss and warm the hypothermic patient to reach and keep normothermia (Grade 1C). A 1 °C drop in temperature is associated with a 10% drop in coagulation factor function. [2]

**Not in our sources:** hypothermia grading bands (mild, moderate, severe) and the choice of warming method.`,
        options: [
            { label: 'Exposure done: next, the secondary survey', description: 'Open fracture, neck wound, limb ischemia, tetanus', next: 'atls-secondary' },
        ],
        citation: [2, 43],
        summary: 'Prevent heat loss and warm to normothermia: in one series, mortality was 40% with a core temperature under 34 °C.',
        safetyLevel: 'warning',
    },
    // ------------------------------------------------------------------ Module 8: Secondary survey
    {
        id: 'atls-secondary',
        type: 'question',
        module: 8,
        title: 'Secondary survey: the injuries that need a number',
        body: `ACS describes Section I of the 11th edition as covering initial assessment, the primary and secondary survey, team function, communication, thermal injury, special populations, musculoskeletal trauma and transfer. [1]

This consult gives the numbers for the injuries below. The AMPLE history, the head-to-toe checklist and the tertiary survey are not in our verified sources, so they are not listed here.`,
        options: [
            { label: 'Open fracture: Gustilo grade', description: 'Wound size, soft tissue, antibiotic timing', next: 'atls-gustilo', urgency: 'urgent' },
            { label: 'Tetanus prophylaxis', description: 'Vaccine and TIG by history and wound', next: 'atls-tetanus' },
            { label: 'Penetrating neck wound', description: 'Zones, hard signs, no-zone approach', next: 'atls-neck', urgency: 'urgent' },
            { label: 'Limb: pulseless, cold or tense', description: 'Vascular hard signs, ABI, compartment pressure', next: 'atls-limb', urgency: 'urgent' },
            { label: 'Secondary survey done: next, special groups', description: 'Child, older adult, pregnant, anticoagulated', next: 'atls-special' },
        ],
        citation: [1],
        summary: 'Workup: open-fracture grade, tetanus status, neck wound signs, limb pulses, compartment pressure',
    },
    {
        id: 'atls-gustilo',
        type: 'result',
        module: 8,
        title: 'Open fractures: the Gustilo-Anderson grades',
        body: `| Type | Wound and soft tissue |
|---|---|
| I | Wound under 1 cm, low energy, minimal contamination [46] |
| II | Wound over 1 cm and under 10 cm, without extensive soft-tissue damage [46] |
| IIIA | Adequate soft-tissue coverage of the bone despite an extensive laceration or flaps, or high-energy trauma whatever the size of the wound. The wound is usually over 10 cm [45, 46] |
| IIIB | Extensive soft-tissue loss with periosteal stripping and bone exposure, usually with massive contamination [45] |
| IIIC | Open fracture with an arterial injury that needs repair [45] |

Type III covers severe soft-tissue injury, segmental fracture and traumatic amputation. [44] Grading before debridement can underestimate the injury. [46]

**What type III cost in 87 fractures**

| | IIIA | IIIB | IIIC |
|---|---|---|---|
| Sepsis | 4% | 52% | 42% |
| Amputation | 0% | 16% | 42% |

[45]

**Antibiotic timing: what the evidence shows**

| Evidence | Finding |
|---|---|
| Meta-analysis, 24 studies, 16 poolable (5,283 patients) | "Delay was not significantly associated with infection" [48] |
| Threshold review, 2026 | "A 60 min operational target does not establish a biological infection threshold" [49] |
| Review of 223 publications, 276 recommendations | Most advised prophylactic systemic antibiotics: gram-positive cover for less severe injuries, broad cover for 2 to 3 days in more severe ones; duration 3 days or less [47] |
| Type III, 156 patients, retrospective | Ceftriaxone alone against cefazolin plus an aminoglycoside: surgical site infection 12% vs 17% (P = 0.60) [50] |

**Not in our sources:** antibiotic choice and doses from a guideline. The Laceration Repair consult says IV cefazolin within 1 hour. [83] Tetanus: [next card](#/node/atls-tetanus). The ladder and the evidence on one page: [Gustilo ladder](#/info/atls-gustilo).`,
        recommendation: 'Grade by wound size and soft tissue: type I is a wound under 1 cm, type II is 1 to 10 cm, and type III is high energy or extensive soft-tissue loss, with IIIC needing arterial repair.\nGive IV antibiotics early; the 1-hour mark is a process target, not a proven biological threshold.',
        confidence: 'consider',
        citation: [44, 45, 46, 47, 48, 49, 50, 83],
        summary: 'Type I under 1 cm, II 1 to 10 cm, III high energy or extensive soft tissue, IIIC needs arterial repair.',
        safetyLevel: 'warning',
        images: [
            {
                src: 'images/atls/atls-gustilo-ladder.svg',
                alt: 'Ladder of five rungs. Type I: wound under 1 cm, low energy. Type II: wound 1 to 10 cm, no extensive soft-tissue damage. Type IIIA: adequate soft-tissue coverage, or high energy whatever the wound size. Type IIIB: extensive soft-tissue loss with bone exposure. Type IIIC: arterial injury needing repair. Sepsis in type III fractures: IIIA 4%, IIIB 52%, IIIC 42%.',
                caption: 'Gustilo-Anderson ladder. Original work, Kittech Six.',
            },
        ],
        calculatorLinks: [
            { id: 'laceration-repair', label: 'Laceration Repair: open fracture', kind: 'tree', node: 'lac-open-fx' },
            { id: 'tetanus', label: 'Tetanus consult', kind: 'tree' },
        ],
    },
    {
        id: 'atls-tetanus',
        type: 'result',
        module: 8,
        title: 'Tetanus prophylaxis: the CDC table',
        body: `| Tetanus vaccine history | Clean and minor wound | All other wounds |
|---|---|---|
| Unknown, never vaccinated, or primary series incomplete | Vaccine | Vaccine, plus TIG |
| Complete primary series, last dose under 5 years ago | No vaccine | No vaccine |
| Complete primary series, last dose 5 or more years ago | No vaccine | Vaccine |
| Complete primary series, last dose 10 or more years ago | Vaccine | Vaccine |

**Tetanus immune globulin (TIG), 250 units IM:** never for clean and minor wounds. For all other wounds, give it when the history is unknown, the patient was never vaccinated, the primary series is incomplete, or the patient has HIV or severe immunodeficiency. [51]

The CDC page sorts patients by "complete primary series". The older table used "3 or more doses"; the two agree in substance. [51]`,
        recommendation: 'Read the row by vaccine history and the column by wound: any dirty or major wound with an unknown or incomplete history gets the vaccine and TIG 250 units IM.',
        confidence: 'recommended',
        citation: [51],
        summary: 'Unknown or incomplete history: vaccine for every wound, plus TIG 250 units IM for a dirty or major wound.',
        safetyLevel: 'warning',
        calculatorLinks: [
            { id: 'tet-prophylaxis', label: 'Tetanus prophylaxis calculator' },
            { id: 'tetanus', label: 'Tetanus consult', kind: 'tree' },
        ],
    },
    {
        id: 'atls-neck',
        type: 'result',
        module: 8,
        title: 'Penetrating neck: zones, hard signs, no-zone',
        body: `**Zones**

| Zone | Boundaries |
|---|---|
| I | Clavicles and sternal notch to the cricoid cartilage |
| II | Cricoid cartilage to the angle of the mandible |
| III | Angle of the mandible to the skull base |

[56] An injury deep to the platysma is a penetrating neck injury. [59]

**Hard signs and soft signs**

| | Signs |
|---|---|
| Hard | Active bleeding, instability, expanding or pulsatile hematoma, bruit or thrill, hemoptysis, hematemesis, air bubbling [57] |
| Soft | Stable hematoma, dysphagia or odynophagia, dysphonia, minor subcutaneous emphysema, minor hemoptysis, nerve injury [78] |

**The Inaba prospective study (453 patients)**
Patients with hard signs were explored (8.6% of patients; 89.7% had significant injury). Patients with no signs and no missed injuries: 41.7%. Those with soft signs had CT angiography (49.7% of patients), which was 100% sensitive and 97.5% specific. [57]

**The no-zone approach**
Current practice rests on clinical signs and CT angiography, and the neck is evaluated as a unit rather than by surface zones. [58] In an Australian series CT angiography use rose from 55% to 94.1%; the authors say the no-zone approach should be used with clinician discretion. [59]

**Not in our sources:** the WTA 2013 and EAST 2008 recommendations.

Zones, hard signs and the limb pressure index on one page: [neck and limb vascular signs](#/info/atls-neck-vascular).`,
        recommendation: 'Hard signs mean the operating room. Soft signs mean CT angiography (100% sensitive in the Inaba study). Zones say where the wound lies, but the current approach reads the neck as one unit.',
        confidence: 'recommended',
        citation: [56, 57, 58, 59, 78],
        summary: 'Hard signs go to the operating room; soft signs go to CT angiography; zones I to III describe where the wound is.',
        safetyLevel: 'critical',
        images: [
            {
                src: 'images/atls/atls-neck-zones.svg',
                alt: 'Side view of the neck with three bands. Zone I from the clavicle and sternal notch up to the cricoid cartilage. Zone II from the cricoid up to the angle of the mandible. Zone III from the angle of the mandible up to the skull base. The platysma is marked as the depth that defines a penetrating neck injury.',
                caption: 'Neck zones I to III. Original work, Kittech Six.',
            },
        ],
        calculatorLinks: [
            { id: 'neck-trauma', label: 'Neck Trauma consult', kind: 'tree' },
        ],
    },
    {
        id: 'atls-limb',
        type: 'result',
        module: 8,
        title: 'Limb: vascular injury and compartment syndrome',
        body: `**Vascular injury: hard signs**
Pulsatile bleeding, an expanding or pulsatile hematoma, absent distal pulses, or a bruit or thrill indicate the need for immediate surgical intervention. Among 447 patients with suspected injury, 17.2% had a vascular injury on CT angiography. [60] AAST-WSES: physical examination and bedside pulse pressures are key, and CT angiography is the mainstay for stable patients with equivocal findings. [86]

**Arterial pressure index (ABI)**
Doppler pressure distal to the injury divided by the pressure in the uninjured arm. An index under 0.90 had 87% sensitivity and 97% specificity against arteriography (100 limbs). [61] In a second study an index under 0.90 meant a positive arteriogram in 94% (16 of 17), and above 0.90 no major injury was found. [62] The reference is the uninjured arm, not the ankle.

**Compartment syndrome: the pressure numbers**
Delta pressure is the diastolic pressure minus the compartment pressure. In 116 tibial fractures monitored for 24 hours, an absolute pressure threshold of 30 mmHg would have called for fasciotomy in 43% (40 mmHg: 23%) "unnecessarily"; a delta pressure threshold of 30 mmHg led to no missed cases, and decompression was recommended when it fell under 30. [55]

| Source | Says |
|---|---|
| McQueen 1996 | Delta pressure under 30 mmHg [55] |
| Compartment Syndrome consult | Delta pressure of 30 or less with a consistent exam means fasciotomy; BOAST: difference under 30 is a risk, urgent decompression considered above 40 mmHg absolute; older absolute cut-offs 30 and 45; AAOS 2025 finds the evidence inadequate for one absolute cut-off [77] |
| Children | Adult cut-offs are unreliable [77] |`,
        recommendation: 'Hard signs of vascular injury mean immediate surgical intervention. For a tense compartment, a delta pressure of 30 mmHg or less supports fasciotomy when the exam is consistent.',
        confidence: 'recommended',
        citation: [55, 60, 61, 62, 77, 86],
        summary: 'Hard signs of vascular injury mean immediate surgery; delta pressure of 30 or less with a matching exam means fasciotomy.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'compartment-syndrome', label: 'Compartment Syndrome consult', kind: 'tree' },
            { id: 'laceration-repair', label: 'Laceration Repair: arterial injury', kind: 'tree', node: 'lac-arterial' },
        ],
    },
    // ------------------------------------------------------------------ Module 9: Special groups and disposition
    {
        id: 'atls-special',
        type: 'question',
        module: 9,
        title: 'Special groups, triage and scores',
        body: `Older adults, children, pregnant patients and anticoagulated patients each have their own numbers for shock, transfusion and reversal. Field triage criteria and the two classic scores are here too.`,
        options: [
            { label: 'Older adult', description: 'Systolic 110, heart rate, shock index, under-triage', next: 'atls-geri', urgency: 'urgent' },
            { label: 'Child', description: 'Systolic floor, SIPA, transfusion aliquots', next: 'atls-peds', urgency: 'urgent' },
            { label: 'Pregnant', description: 'Uterine displacement, resuscitative hysterotomy', next: 'atls-preg', urgency: 'urgent' },
            { label: 'Anticoagulated', description: 'Reversal by agent', next: 'atls-anticoag', urgency: 'urgent' },
            { label: 'Who gets a trauma team?', description: 'CDC and ACS 2021 field triage criteria', next: 'atls-triage' },
            { label: 'Scores: RTS and ISS', description: 'Coded values, weights, definitions', next: 'atls-scores' },
        ],
        citation: [8, 63],
        summary: 'Older adults, children, pregnant and anticoagulated patients have their own numbers; triage and scores are here too.',
        safetyLevel: 'warning',
    },
    {
        id: 'atls-geri',
        type: 'result',
        module: 9,
        title: 'Older adults: the numbers that hide shock',
        body: `| Source | Older-adult numbers |
|---|---|
| ACS TQIP Geriatric 2023, activation criteria | Fall on an antithrombotic; systolic pressure under 110; heart rate above 90; shock index over 1; fall without anticoagulants with GCS under 14 and signs of head trauma [8] |
| CDC and ACS 2021 field triage, age 65 and older | Systolic pressure under 110, or heart rate over systolic pressure [63] |
| ACS TQIP Transfusion 2026 | Prehospital transfusion trigger: systolic pressure under 100 in patients over 65 [7] |

**The sources disagree on the heart rate bar:** above 90 (ACS geriatric), heart rate over systolic pressure (CDC), a heart rate over 100 as a general transfusion trigger (ACS transfusion). [7, 8, 63]

**Other numbers:** ACS geriatric notes that older adults may have a normal respiratory rate up to 25 a minute, that the national triage protocol suggests a systolic pressure of 110 for older adults, and that it recommends changing the heart rate criterion from 120 to 90. A shock index of 0.7 or more had 83% specificity for transfusion need in patients 65 and older. [8]

**Beta-blockers** blunt tachycardia. [6]`,
        recommendation: 'At 65 and older treat a systolic pressure under 110 as a warning and look for hidden shock. The sources differ on the heart rate bar, so use the shock index and the whole picture.',
        confidence: 'consider',
        citation: [6, 7, 8, 63],
        summary: 'At 65 and older a systolic pressure under 110 is a warning; beta-blockers hide tachycardia; the heart rate bars differ by source.',
        safetyLevel: 'warning',
        calculatorLinks: [
            { id: 'shock-index', label: 'Shock index' },
        ],
    },
    {
        id: 'atls-peds',
        type: 'result',
        module: 9,
        title: 'Children: numbers that differ from adults',
        body: `| Item | Number | Source |
|---|---|---|
| Systolic floor, ages 0 to 9 | Under 70 + (2 x age in years) mmHg is a highest-level triage criterion | [63] |
| Shock index | SIPA age bands for ages 4 to 16: see [shock index](#/node/atls-si) | [9] |
| Transfusion, 20 kg or less | 15 to 20 mL/kg aliquots of whole blood, or red cells, plasma and platelets 1:1:1, per round. Standard unit-based 1:1:1 as weight nears 20 to 30 kg | [7] |
| TXA | 25 mg/kg IV bolus, maximum 2 g, from pharmacokinetic data; still under trial | [7] |
| Permissive hypotension | Not recommended in children | [7] |
| First bolus | 20 mL/kg NS or LR, may repeat twice; if unstable after 40 mL/kg of crystalloid, blood products | [80] |
| Blood volume | 70 to 80 mL/kg, higher in neonates | [80] |

**Tachycardia is early; hypotension is late and ominous.** [80]

**Not in our sources:** age-specific heart rate and respiratory rate tables. Use your PALS or ATLS table after checking it.`,
        recommendation: 'In children hypotension is late: act on tachycardia and perfusion, and treat a systolic pressure under 70 + (2 x age) as a floor under age 10. Permissive hypotension is not recommended.',
        confidence: 'recommended',
        citation: [7, 9, 63, 80],
        summary: 'In children hypotension is late: floor 70 + (2 x age) under age 10; permissive hypotension is not recommended.',
        safetyLevel: 'warning',
        calculatorLinks: [
            { id: 'broselow-weight', label: 'Broselow weight' },
            { id: 'peds-blood-volume', label: 'Pediatric blood volume' },
            { id: 'peds-trauma', label: 'Pediatric Trauma consult', kind: 'tree' },
        ],
    },
    {
        id: 'atls-preg',
        type: 'result',
        module: 9,
        title: 'Pregnancy: uterine displacement and resuscitative hysterotomy',
        body: `| Item | Says | Source |
|---|---|---|
| Uterine displacement | Mandatory for a pregnant patient of 20 weeks or more with hemodynamic compromise or arrest. Manual displacement is preferred during arrest: a tilt board degrades compressions by about 30% | [79] |
| When to deliver | Cesarean delivery started within 4 minutes of maternal arrest was linked to the highest maternal survival (Katz 1986) | [64] |
| Who is eligible | Beyond 20 weeks, or a uterus palpable above the umbilicus. If there is no return of circulation by 4 minutes, start, with delivery by the 5th minute (RCOG Green-top 56, quoted) | [65] |
| Resuscitative Hysterotomy consult | Arrest, 20 weeks or fundus at or above the umbilicus, no return of circulation by about 4 minutes. The senior emergency physician decides at the bedside; do not wait for obstetrics and do not move to the operating room | [79] |
| Field triage | Pregnancy over 20 weeks is an EMS-judgment criterion | [63] |

Drug and Rh immune globulin dosing: open the Pregnancy Trauma consult.`,
        recommendation: 'Pregnant at 20 weeks or more, or with the uterus at the umbilicus: displace it to the left by hand. In arrest, start the resuscitative hysterotomy at about 4 minutes without a pulse and aim to deliver by 5.',
        confidence: 'recommended',
        citation: [63, 64, 65, 79],
        summary: 'Past 20 weeks: displace the uterus left by hand; in arrest, start the hysterotomy at about 4 minutes and deliver by 5.',
        safetyLevel: 'critical',
        calculatorLinks: [
            { id: 'resuscitative-hysterotomy', label: 'Resuscitative Hysterotomy consult', kind: 'tree' },
            { id: 'pregnancy-trauma', label: 'Pregnancy Trauma consult', kind: 'tree' },
        ],
    },
    {
        id: 'atls-anticoag',
        type: 'result',
        module: 9,
        title: 'Anticoagulated patients: reversal by agent',
        body: `| Agent | European 2023 recommendation |
|---|---|
| Vitamin K antagonist | Early PCC plus vitamin K1 5 to 10 mg IV (Grade 1A) [2] |
| Dabigatran | Idarucizumab 5 g IV for life-threatening bleeding (Grade 1C) [2] |
| Antiplatelet agent | Avoid routine platelet transfusion with ongoing bleeding (Grade 1C) [2] |
| Factor Xa inhibitor | Measure anti-Xa levels (recommendation 34). Agent choice and availability change: open the Anticoagulant Reversal consult [2] |

CDC field triage lists anticoagulant use as an EMS-judgment criterion. [63] ACS geriatric lists a fall on an antithrombotic as an activation criterion. [8]`,
        recommendation: 'Name the agent, then reverse it: PCC with vitamin K1 for a vitamin K antagonist, idarucizumab for dabigatran. Open the Anticoagulant Reversal consult for Xa inhibitors and doses.',
        confidence: 'recommended',
        citation: [2, 8, 63],
        summary: 'Reverse by agent: PCC and vitamin K1 for warfarin, idarucizumab 5 g for dabigatran; open the reversal consult for Xa inhibitors.',
        safetyLevel: 'warning',
        calculatorLinks: [
            { id: 'anticoag-reversal', label: 'Anticoagulant Reversal consult', kind: 'tree' },
            { id: 'head-trauma', label: 'Head Trauma: anticoagulated', kind: 'tree', node: 'ht-special' },
        ],
    },
    {
        id: 'atls-triage',
        type: 'result',
        module: 9,
        title: 'Who gets a trauma team: 2021 field triage',
        body: `| Group | Criteria |
|---|---|
| RED: injury pattern | Penetrating injury to head, neck, torso, proximal extremities; skull deformity or suspected skull fracture; suspected spinal injury with new motor or sensory loss; chest wall instability, deformity or suspected flail chest; suspected pelvic fracture; suspected fracture of 2 or more proximal long bones; crushed, degloved, mangled or pulseless extremity; amputation proximal to wrist or ankle; active bleeding requiring a tourniquet or wound packing with continuous pressure |
| RED: mental status and vital signs | Unable to follow commands (motor GCS under 6); respiratory rate under 10 or over 29; respiratory distress or need for respiratory support; room-air oxygen saturation under 90% |
| RED: by age | Ages 0 to 9: systolic pressure under 70 + (2 x age). Ages 10 to 64: under 90 or heart rate over systolic pressure. Age 65 and older: under 110 or heart rate over systolic pressure |
| YELLOW: mechanism | Ejection; intrusion over 12 in at the occupant site or over 18 in at any site, or extrication needed; death in the passenger compartment; unrestrained child aged 0 to 9; rider separated from a vehicle; pedestrian or cyclist thrown, run over or with significant impact; fall over 10 feet |
| YELLOW: EMS judgment | Low-level falls with significant head impact in children 5 and younger or adults 65 and older; anticoagulant use; suspected child abuse; special high-resource needs; pregnancy over 20 weeks; burns with trauma |

[63] The ACS states these criteria "should not be altered".`,
        recommendation: 'Any RED criterion means the highest-level trauma center available. YELLOW criteria add EMS judgment and a higher-level center when resources allow.',
        confidence: 'definitive',
        citation: [63],
        summary: 'Any RED criterion goes to the highest-level trauma center available; YELLOW adds EMS judgment.',
        safetyLevel: 'warning',
    },
    {
        id: 'atls-scores',
        type: 'result',
        module: 9,
        title: 'Scores: Revised Trauma Score and Injury Severity Score',
        body: `**Revised Trauma Score: coded values**

| Coded value | GCS | Systolic pressure | Respiratory rate |
|---|---|---|---|
| 4 | 13 to 15 | over 89 | 10 to 29 |
| 3 | 9 to 12 | 76 to 89 | over 29 |
| 2 | 6 to 8 | 50 to 75 | 6 to 9 |
| 1 | 4 to 5 | 1 to 49 | 1 to 5 |
| 0 | 3 | 0 | 0 |

[67] The triage RTS is the sum of the three coded values, 0 to 12. The weighted RTS, used for outcomes, is 0.9368 x GCS code + 0.7326 x SBP code + 0.2908 x RR code, with a maximum of 7.84. [66, 67]

**Injury Severity Score**
The highest Abbreviated Injury Scale score (1 to 6) in each of the three most severely injured of six regions is squared and summed. The regions are head or neck, face, chest, abdominal or pelvic contents, extremities or pelvic girdle, and external. The range is 1 to 75: 75 comes from three AIS 5 injuries or one AIS 6 injury. [68, 69, 70]

**Not in our sources:** the "ISS over 15 is major trauma" cut-off, and TRISS.`,
        recommendation: 'RTS codes GCS, systolic pressure and respiratory rate from 0 to 4 and weights them; ISS squares the worst AIS in three of six body regions (range 1 to 75). Both describe severity; neither decides care.',
        confidence: 'consider',
        citation: [66, 67, 68, 69, 70],
        summary: 'RTS: GCS, systolic pressure and respiratory rate coded 0 to 4, weighted; ISS: squares of the worst AIS in three regions.',
        safetyLevel: 'warning',
        calculatorLinks: [
            { id: 'revised-trauma-score', label: 'Revised Trauma Score' },
            { id: 'ht-gcs', label: 'Glasgow Coma Scale' },
        ],
    },
];
