// myMedKitt: Dialysis Complications info pages: steps and stop.
// Citation numbers match DIALYSIS_COMPLICATIONS_CITATIONS.

import type { InfoPage } from '../info-pages.js';

// A copy of DIALYSIS_COMPLICATIONS_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
// scripts/dialysis-complications.test.ts fails if the two lists differ.
const DIALYSIS_COMPLICATIONS_CITATIONS = [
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
  { num: 30, text: 'Diagnostics. 2017;7(1):5. doi:10.3390/diagnostics7010005. https://doi.org/10.3390/diagnostics7010005' },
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

const pick = (...nums: number[]) => DIALYSIS_COMPLICATIONS_CITATIONS.filter((c) => nums.includes(c.num));

export const DIALYSIS_COMPLICATIONS_INFO_PAGES: Record<string, InfoPage> = {
  'dialysis-complications-steps': {
    id: 'dialysis-complications-steps',
    title: 'Dialysis Complications: Steps Summary',
    subtitle: 'Arrival, cause, treatment, disposition',
    sections: [
      { heading: '1 · Arrival', body: '[Monitor, glucose, ECG, potassium and access](#/node/dial-start). No cuff or needles on the access arm. [Call the dialysis unit](#/node/dial-call).' },
      { heading: '2 · Problem during the run', body: '[Stop the pump, clamp, do not return the blood](#/node/dial-circuit): [air](#/node/dial-air), [reaction](#/node/dial-reaction) or [hemolysis](#/node/dial-hemolysis). [27]' },
      { heading: '3 · Brain', body: '[Glucose, airway, seizure, CT](#/node/dial-neuro). Exclude [bleeding](#/node/dial-ich), [stroke](#/node/dial-stroke) and [other causes](#/node/dial-neuro-other) before [disequilibrium](#/node/dial-dds). [1]' },
      { heading: '4 · Heart and lungs', body: '[Low BP: echo before more fluid](#/node/dial-hypotension). [Tamponade](#/node/dial-tamponade), [chest pain](#/node/dial-chest-pain), [dyspnea](#/node/dial-dyspnea), [arrest](#/node/dial-arrest). [19][25]' },
      { heading: '5 · Potassium', body: '[Repeat an early post-dialysis value](#/node/dial-potassium) before acting on a low result. [36]' },
      { heading: '6 · Access and fever', body: '[Bleeding: one finger on the hole](#/node/dial-bleed). [Hand, arm or catheter](#/node/dial-access). [Fever: two cultures, then antibiotics](#/node/dial-fever). [28][43]' },
      { heading: '7 · Disposition', body: '[ICU, admit or discharge](#/node/dial-dispo).' },
      { heading: 'Image Credits', body: '• **Brain edema on CT:** Rodriguez Lopez AF, Ameduite MK, Maddipati V, Coore H. Cureus 2025;17(8):e89369. Figure 3, panels B and C. CC BY 4.0. Changes: cropped to panels B and C. [Source](https://pmc.ncbi.nlm.nih.gov/articles/PMC12408115/) | [License](https://creativecommons.org/licenses/by/4.0/)\n• **Herniation on MRI:** Rodriguez Lopez AF, Ameduite MK, Maddipati V, Coore H. Cureus 2025;17(8):e89369. Figure 4, panels B and C. CC BY 4.0. Changes: cropped to panels B and C. [Source](https://pmc.ncbi.nlm.nih.gov/articles/PMC12408115/) | [License](https://creativecommons.org/licenses/by/4.0/)\n• **Normal head CT:** Challawar R, Unas J, Shahane S, Perez de Tagle P, Acharya S, Angi P. Cureus 2026;18(6):e110596. Figure 1. CC BY 4.0. Changes: cropped. [Source](https://pmc.ncbi.nlm.nih.gov/articles/PMC13353180/) | [License](https://creativecommons.org/licenses/by/4.0/)\n• **Osmotic gradient drawing:** Original work, Kittech Six.\n• **Subdural on CT:** Lai Q, Chen L, Gao X, Zhang X, Wan Z. Front Cardiovasc Med 2025;12:1540854. Figure 2. CC BY 4.0. Changes: unchanged. [Source](https://pmc.ncbi.nlm.nih.gov/articles/PMC12202488/) | [License](https://creativecommons.org/licenses/by/4.0/)\n• **PRES on MRI:** De Clercq C, Ego A, Heenen S, Vandervelde D. Cureus 2026;18(4):e107244. Figure 1. CC BY 4.0. Changes: resized. [Source](https://pmc.ncbi.nlm.nih.gov/articles/PMC13181295/) | [License](https://creativecommons.org/licenses/by/4.0/)\n• **Effusion on chest film:** Majewski P, Jakubowska Z, Pyrza M, Malyszko J. Cureus 2026;18(6):e111126. Figure 1. CC BY 4.0. Changes: resized. [Source](https://pmc.ncbi.nlm.nih.gov/articles/PMC13282149/) | [License](https://creativecommons.org/licenses/by/4.0/)\n• **Effusion on bedside ultrasound:** Khan A, Keyes DA, Kumar S, Cox LM. Cureus 2026;18(11):e119353. Figure 3. CC BY 4.0. Changes: cropped. [Source](https://pmc.ncbi.nlm.nih.gov/articles/PMC13747032/) | [License](https://creativecommons.org/licenses/by/4.0/)\n• **Effusion on echocardiogram:** Majewski P, Jakubowska Z, Pyrza M, Malyszko J. Cureus 2026;18(6):e111126. Figure 2. CC BY 4.0. Changes: resized. [Source](https://pmc.ncbi.nlm.nih.gov/articles/PMC13282149/) | [License](https://creativecommons.org/licenses/by/4.0/)\n• **Dialysis circuit drawing:** Original work, Kittech Six.\n• **Position for air embolism:** Original work, Kittech Six. Heart painting AI-generated (Google Gemini); labels and air drawn by Kittech Six.\n• **Air embolism on CT:** Rundblad LIS, Lukassen TG, Grynnerup AG, Abdulmunem SA, Iversen HK, West AS, Buch L. Case Rep Crit Care 2026;2026:6367510. Figure 3, panel B. CC BY 4.0. Changes: cropped to panel B. [Source](https://pmc.ncbi.nlm.nih.gov/articles/PMC13282676/) | [License](https://creativecommons.org/licenses/by/4.0/)\n• **Potassium rebound graph:** Original work, Kittech Six.\n• **Access recirculation:** Kim JL, Glazer JM, Achufusi AE, Tsuchida RE. Clin Pract Cases Emerg Med 2026;10(3):273. Figure (recirculation diagram). CC BY 4.0. Changes: resized. [Source](https://pmc.ncbi.nlm.nih.gov/articles/PMC13517967/) | [License](https://creativecommons.org/licenses/by/4.0/)\n• **Hyperkalemia ECG:** shared with the Potassium consult, CC BY 4.0. [License](https://creativecommons.org/licenses/by/4.0/)\n• **Pressure on a bleeding access:** Original work, Kittech Six.\n• **Skin necrosis over an access:** Benzmane K, Boumlik H, Kaddouri L, Belchiti Y, Kharroubi A. Cureus 2026;18(7):e112122. Figure 1. CC BY 4.0. Changes: resized. [Source](https://pmc.ncbi.nlm.nih.gov/articles/PMC13439429/) | [License](https://creativecommons.org/licenses/by/4.0/)\n• **Hand ischemia:** Huang W, Wang Q, Xie Y, Yue R. Front Med 2026;13:1845565. Figure 1, panel A. CC BY 4.0. Changes: cropped to panel A. [Source](https://pmc.ncbi.nlm.nih.gov/articles/PMC13373649/) | [License](https://creativecommons.org/licenses/by/4.0/)\n• **Fistula aneurysm on ultrasound:** Abu Hana R, Ortiz Cordero RG, Guevara Tirado OA, Adler GA, Adami Vayego Fornazari V. Cureus 2026;18(3):e105101. Figure 2. CC BY 4.0. Changes: cropped. [Source](https://pmc.ncbi.nlm.nih.gov/articles/PMC13081035/) | [License](https://creativecommons.org/licenses/by/4.0/)\n• **Discitis on MRI:** Abu Baker K, Inala S, Uzair SUB, Haddad M, Thomas S. Cureus 2026;18(5):e109802. Figure 2. CC BY 4.0. Changes: resized. [Source](https://pmc.ncbi.nlm.nih.gov/articles/PMC13309984/) | [License](https://creativecommons.org/licenses/by/4.0/)' },
    ],
    citations: pick(1, 19, 25, 27, 28, 36, 43),
  },

  'dialysis-complications-stop': {
    id: 'dialysis-complications-stop',
    title: 'Dialysis Complications: Do NOT',
    subtitle: 'Critical pitfalls to avoid',
    sections: [
      { heading: '🛑 Do NOT return the blood with air, hemolysis or a dialyzer reaction', body: 'Stop the pump and clamp. [27] [Problem during the run](#/node/dial-circuit)' },
      { heading: '🛑 Do NOT trust a low potassium drawn right after dialysis', body: 'It rebounds over hours. Repeat it. [36] [Potassium](#/node/dial-potassium)' },
      { heading: '🛑 Do NOT give enoxaparin', body: 'Exposure is two-fold higher on hemodialysis. [21] [Chest pain](#/node/dial-chest-pain)' },
      { heading: '🛑 Do NOT give thrombolysis before the aPTT after dialysis heparin', body: 'Over 40 seconds, do not give it. [15] [Focal deficit](#/node/dial-stroke)' },
      { heading: '🛑 Do NOT blame fluid removal before an echo', body: 'Effusion and tamponade look the same at first. [19] [Low BP](#/node/dial-hypotension)' },
      { heading: '🛑 Do NOT accept a normal CT as excluding disequilibrium', body: 'CT can be normal. [51] [Disequilibrium](#/node/dial-dds)' },
      { heading: '🛑 Do NOT send home a bleeding access with thin or ulcerated skin', body: 'These are warning signs of a failing access wall. [27] [Bleeding access](#/node/dial-bleed)' },
      { heading: '🛑 Do NOT lock the catheter with heparin in HIT', body: 'Stop all heparin, including flushes and locks. [47][48] [Heparin-induced thrombocytopenia](#/node/dial-hit)' },
      { heading: '🛑 Do NOT put a BP cuff or needle on the access arm', body: 'Protect the access. [First actions](#/node/dial-start)' },
    ],
    citations: pick(15, 19, 21, 27, 36, 47, 48, 51),
  },
};
