// Primary Care Screening: what preventive care an adult ED patient is due for.
// The consult is calculator-first. The rules live in src/components/primary-care-screening-engine.ts;
// these nodes explain how to use the result at the bedside, where sources disagree, and what not to do.
import type { DecisionNode } from '../../models/types.js';

export const PRIMARY_CARE_SCREENING_NODES: DecisionNode[] = [
  {
    id: 'pcs-start', type: 'question', module: 1,
    title: 'ED Health Screening: What Matters During This Visit?',
    body: '**Treat the presenting problem first.** ED workflow prioritization below is implementation guidance; individual screening and vaccine recommendations retain their cited sources. Preventive screening is for a clinically stable patient without symptoms requiring diagnostic evaluation. Do not delay emergency treatment or necessary disposition to complete a wellness checklist. [1]\n\n**Choose the task for this encounter:** urgent exposure prevention, a brief preventive opportunity, or a documented outpatient handoff. The Vaccine tool covers children and adults; the broader screening calculator is adult-only. [1,2,11]',
    citation: [1,2,11],
    calculatorLinks: [{ id: 'vaccine', label: 'Vaccine: all ages and risk groups' }],
    options: [
      { label: 'Symptoms, instability or a time-sensitive exposure', next: 'pcs-urgent' },
      { label: 'Stable: offer selected prevention today', next: 'pcs-today' },
      { label: 'Review vaccines or missing vaccine records', next: 'pcs-vaccine' },
      { label: 'Arrange screening after discharge', next: 'pcs-refer' },
      { label: 'Review safety limits and source differences', next: 'pcs-pitfalls' },
    ],
  },
  {
    id: 'pcs-urgent', type: 'info', module: 1,
    title: 'Acute Care and Exposure Prophylaxis Come First',
    body: '**A symptom is not a screening indication.** Chest pain, focal neurologic symptoms, symptomatic hyperglycemia, a breast mass or gastrointestinal bleeding need their diagnostic pathway. Do not substitute a screening test or interval. [1]\n\n**Time-sensitive exposure:** wounds may require tetanus vaccine and tetanus immune globulin; animal exposures, sexual/blood exposures and measles/varicella contacts require their specific post-exposure pathway and, when appropriate, public-health consultation. The routine age schedule does not determine post-exposure prophylaxis. [12,13]\n\n**Tetanus wound check:** with a complete primary series, a booster is indicated at ≥10 years for a clean minor wound or ≥5 years for a dirty/major wound. Unknown or incomplete history requires an age-appropriate vaccine for either wound type. Tetanus immune globulin is never indicated for clean minor wounds; assess it for dirty/major wounds with unknown/incomplete series, HIV or severe immunodeficiency. [12]\n\nStabilize, treat the exposure and arrange the subsequent doses. Do not defer an indicated urgent dose simply because the full routine history is missing.',
    citation: [1,12,13], next: 'pcs-vaccine',
  },
  {
    id: 'pcs-today', type: 'question', module: 2,
    title: 'Today: A Focused Opportunity, Not an Automatic Panel',
    body: '**Select actions that fit this encounter, patient preference and a reliable follow-up system.** An age-based eligibility list is not an ED order set. [1]\n\n• Offer indicated, stocked vaccines after record and contraindication review. [2,11]\n• Offer HIV, hepatitis C or hepatitis B screening through an established local program, with consent requirements and a named result-notification pathway. Order syphilis or other testing when clinically indicated by risk or pregnancy. [1,3,4]\n• Recheck an elevated blood pressure after addressing pain and acute illness; evaluate symptoms of organ injury. For asymptomatic elevated pressure, arrange outpatient follow-up and consider starting outpatient medication for selected patients, especially poor follow-up, under the hypertension pathway. Do not rapidly lower an asymptomatic reading just to normalize the number. [14]\n• Brief tobacco, substance-use, mental-health or violence screening is useful only with a response plan; positive suicidality or immediate safety concerns require assessment before discharge. [1]\n\nRoutine lipids, cancer screening and broad wellness labs generally belong in outpatient care. A1c or other tests may be selected when the result changes today’s plan and follow-up is secured. [1,5,6]',
    citation: [1,2,3,4,5,6,11,14],
    options: [
      { label: 'Offer a vaccine', next: 'pcs-vaccine' },
      { label: 'Result follow-up and discharge handoff', next: 'pcs-refer' },
      { label: 'Patient cannot access follow-up', next: 'pcs-access' },
    ],
    calculatorLinks: [{ id: 'primary-care-screening', label: 'Adult prevention gaps for the handoff' }],
  },
  {
    id: 'pcs-vaccine', type: 'question', module: 2,
    title: 'Vaccine: Can a Dose Be Offered Today?',
    body: '**Open Vaccine for the lifespan schedule or an age/risk review.** The result identifies recommendations to check, not a verified dose due. Confirm product, documented doses and dates, minimum intervals, pregnancy and immune status before administration. [2,11]\n\n**Unknown history:** check the immunization registry and available records. Do not restart a delayed series. If records remain unavailable, use the CDC catch-up schedule; age alone cannot establish the next dose or minimum interval. [2,11]\n\n**Before giving a vaccine:** screen for severe allergy to a prior dose/component and product-specific contraindications. Moderate/severe acute illness is a precaution; mild illness alone usually is not. Live vaccines generally require avoidance in pregnancy and severe immunodeficiency. Use the linked CDC contraindications reference. [15]\n\nIf eligible, willing and stocked, administer under the local protocol. Otherwise arrange a pharmacy, pediatrician, primary care or public-health appointment with the next dose/date documented. Post-exposure indications still take priority. [2,11,13]',
    citation: [2,11,13,15],
    calculatorLinks: [{ id: 'vaccine', label: 'Open Vaccine' }],
    options: [
      { label: 'Given, declined or deferred: document and hand off', next: 'pcs-refer' },
      { label: 'Exposure-related vaccination question', next: 'pcs-urgent' },
      { label: 'No reliable access to vaccination', next: 'pcs-access' },
    ],
  },
  {
    id: 'pcs-refer', type: 'info', module: 3,
    title: 'Discharge With a Specific Prevention Plan',
    body: '**Choose the highest-priority gaps rather than an undifferentiated list.** Mammography, colorectal screening, low-dose lung CT, bone density and aneurysm screening usually require outpatient selection and scheduling. For selected patients with cirrhosis or chronic hepatitis B, arrange established liver-cancer surveillance through their outpatient team. Symptoms instead require diagnostic evaluation. [1,7]\n\n**Before discharge, document:**\n• What was offered, given, declined or deferred and why.\n• Every pending result, who owns review, and how the patient will be reached.\n• A named clinic/pharmacy or public-health service, appointment or callback plan, and how to access it.\n• Vaccine product and administration details; next dose window if known, or a record-review/catch-up appointment if not. [2,11]\n\n**The calculator’s copy list is a handoff aid, not an instruction to order everything.** Confirm previous screening and vaccine history. Provide relevant return precautions for the presenting complaint. Do not delay an otherwise appropriate discharge solely for routine preventive screening.',
    citation: [1,2,7,11], next: 'pcs-start',
    calculatorLinks: [{ id: 'primary-care-screening', label: 'Adult prevention handoff' }, { id: 'vaccine', label: 'Vaccine schedule and risk review' }],
  },
  {
    id: 'pcs-access', type: 'info', module: 3,
    title: 'No Primary Care or Unreliable Follow-up',
    body: '**Make the handoff achievable.** Use social work, a safety-net clinic, community health center, public-health vaccination service or pharmacy. Confirm contact details and practical barriers such as transport, cost and language. [1]\n\nPrioritize an intervention that can safely be completed today, an actionable result with an accountable follow-up service, and one or two concrete appointments. Avoid sending screening tests with no mechanism to communicate or act on results. Lack of access does not automatically justify admission for preventive care; acute clinical needs and safe disposition determine admission.\n\nFor children, help connect the family to a pediatric medical home and an eligible low-cost vaccination program. Use the Vaccine tool for age guidance; the adult screening calculator does not cover pediatric preventive screening. [11]',
    citation: [1,11], next: 'pcs-refer',
  },
  {
    id: 'pcs-conflicts', type: 'info', module: 4,
    title: 'Which Vaccine Schedule Is Being Used?',
    body: '**CDC guidance, with a visible review date and source links.** The schedule currently posted by CDC is the July 2025 schedule, with subsequent amendments described on the source pages. Disease-specific updates can be newer than the age-grid document; use the linked current recommendation for seasonal products and changing indications. [2,11]\n\nThe Vaccine tool distinguishes routine recommendations, risk-based indications, shared decisions, catch-up review and specialist/travel pathways. It must not imply that every vaccine is routinely recommended for every person. Infant RSV antibodies are immunizing agents, not vaccines. [11]\n\nOther professional organizations may issue different guidance; those differences must be labeled, not silently presented as CDC recommendations. For non-vaccine screening, the existing adult calculator identifies the issuing organization on each card. [1,8,9,10]',
    citation: [1,2,8,9,10,11], next: 'pcs-start',
  },
  {
    id: 'pcs-pitfalls', type: 'info', module: 4,
    title: 'ED Screening Safety Limits',
    body: '**Do not turn eligibility into an order.** Verify prior care, patient preference, contraindications, ability to complete testing and ownership of every result. [1,2]\n\n**Do not use preventive screening in place of diagnostic care for symptoms.** Do not delay acute care or necessary disposition for a wellness checklist. [1]\n\n**Do not give live vaccines in pregnancy or severe immunodeficiency without the specific product guidance.** HIV-related eligibility depends on immune status. Severe allergy and other contraindications require review. [2,15]\n\n**Do not treat a routine vaccine calculator as a post-exposure decision tool.** Wound, rabies, blood/sexual and outbreak exposures may need urgent prophylaxis independent of age-based routine recommendations. [12,13]\n\n**Do not restart a delayed vaccine series or invent missing dates.** Use CDC catch-up intervals and documented history. [2,11]',
    citation: [1,2,11,12,13,15], next: 'pcs-conflicts',
  },
];

export const PRIMARY_CARE_SCREENING_NODE_COUNT = PRIMARY_CARE_SCREENING_NODES.length;
export const PRIMARY_CARE_SCREENING_MODULE_LABELS = ['ED Priority', 'Offer Today', 'Discharge Handoff', 'Safety and Sources'];
export const PRIMARY_CARE_SCREENING_CRITICAL_ACTIONS = [
  { text: 'Acute symptoms and time-sensitive exposures take priority over preventive screening', nodeId: 'pcs-urgent' },
  { text: 'Vaccine: check all ages, records, risk factors and contraindications before a dose', nodeId: 'pcs-vaccine' },
  { text: 'Offer selected prevention, not a routine ED wellness panel', nodeId: 'pcs-today' },
  { text: 'Assign pending-result ownership and a concrete follow-up destination', nodeId: 'pcs-refer' },
  { text: 'Address access barriers before handing the patient a referral list', nodeId: 'pcs-access' },
];

export const PRIMARY_CARE_SCREENING_CITATIONS = [
  { num: 1, text: 'US Preventive Services Task Force. Published recommendations (grade A, B, C, D and I statements for adults). Each statement is linked from its card in the calculator. https://www.uspreventiveservicestaskforce.org/uspstf/recommendation-topics' },
  { num: 2, text: 'CDC. Adult Immunization Schedule by Age and Notes, United States, 2025 (July 2, 2025 version, amended April 27, 2026). https://www.cdc.gov/vaccines/hcp/imz-schedules/adult-notes.html' },
  { num: 3, text: 'Conners EE, et al. Screening and testing for hepatitis B virus infection: CDC recommendations, United States, 2023. MMWR Recomm Rep. 2023;72(RR-1):1-25. https://www.cdc.gov/mmwr/volumes/72/rr/rr7201a1.htm' },
  { num: 4, text: 'Schillie S, et al. CDC recommendations for hepatitis C screening among adults, United States, 2020. MMWR Recomm Rep. 2020;69(RR-2):1-17. https://www.cdc.gov/mmwr/volumes/69/rr/rr6902a1.htm' },
  { num: 5, text: 'American Diabetes Association Professional Practice Committee. Standards of Care in Diabetes 2026. Diabetes Care. 2026;49(Suppl 1). https://diabetesjournals.org/care/issue/49/Supplement_1' },
  { num: 6, text: '2026 ACC/AHA Guideline on the Management of Dyslipidemia. J Am Coll Cardiol. 2026. https://doi.org/10.1016/j.jacc.2025.11.016' },
  { num: 7, text: 'Singal AG, et al. AASLD Practice Guidance on prevention, diagnosis, and treatment of hepatocellular carcinoma. Hepatology. 2023;78(6):1922-1965. https://pmc.ncbi.nlm.nih.gov/articles/PMC10663390/' },
  { num: 8, text: 'American Academy of Family Physicians. Adults 19 and older immunization schedules. 2026. https://www.aafp.org/clinical-insights/immunizations-and-vaccines/immunizations-schedules-resources/adult-immunization-schedules' },
  { num: 9, text: 'American College of Obstetricians and Gynecologists. Maternal Immunization Schedule. 2026. https://www.acog.org/clinical/resources/maternal-immunization-schedule/' },
  { num: 10, text: 'American Cancer Society. Guidelines for the early detection of cancer (breast, cervical, colorectal, prostate, lung). https://www.cancer.org/cancer/screening/american-cancer-society-guidelines-for-the-early-detection-of-cancer.html' },
  { num: 11, text: 'CDC. Child and adolescent immunization schedule, notes and catch-up guidance. Reviewed December 6, 2026. https://www.cdc.gov/vaccines/hcp/imz-schedules/child-adolescent-notes.html' },
  { num: 12, text: 'CDC. Clinical Guidance for Wound Management to Prevent Tetanus. https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html' },
  { num: 13, text: 'CDC. Exposure-specific prophylaxis guidance: rabies https://www.cdc.gov/rabies/hcp/clinical-care/post-exposure-prophylaxis.html ; measles https://www.cdc.gov/measles/hcp/vaccine-considerations/ ; varicella https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-22-varicella.html' },
  { num: 14, text: 'ACEP. Clinical Policy: Outpatient Management of Adults Presenting to the ED With Asymptomatic Elevated Blood Pressure. 2025. https://www.acep.org/siteassets/sites/acep/media/clinical-policies/final-cp-pdfs/asxhypertension-cp.pdf' },
  { num: 15, text: 'CDC. Contraindications and Precautions. General Best Practices for Immunization. https://www.cdc.gov/vaccines/hcp/imz-best-practices/contraindications-precautions.html' },
];
