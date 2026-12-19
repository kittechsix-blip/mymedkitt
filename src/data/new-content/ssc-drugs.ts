import type { DrugEntry } from '../drug-store.js';

export const SSC_SOURCES = [
  'British Society for Rheumatology. Systemic sclerosis guideline, 2024. https://academic.oup.com/rheumatology/article/63/11/2956/7750184',
  'EULAR systemic sclerosis treatment recommendations, 2023 update. https://doi.org/10.1136/ard-2024-226430',
  'Renal disease and systemic sclerosis. UKSSG criteria and management. https://pmc.ncbi.nlm.nih.gov/articles/PMC10167155/',
  'Systemic sclerosis in pregnancy. https://pmc.ncbi.nlm.nih.gov/articles/PMC7543163/',
  'Systemic sclerosis phenotypes and organ manifestations. https://pmc.ncbi.nlm.nih.gov/articles/PMC9892343/',
  'Practical approach to Raynaud phenomenon in systemic sclerosis, table 1. https://pmc.ncbi.nlm.nih.gov/articles/PMC8922649/',
  'PAH emergency management and infusion safety. https://pmc.ncbi.nlm.nih.gov/articles/PMC6221388/',
  'Systemic sclerosis and airway management. https://pmc.ncbi.nlm.nih.gov/articles/PMC9948000/',
  'UpToDate. Kidney disease in systemic sclerosis, initial captopril dosing. https://www.uptodate.com/contents/renal-disease-in-systemic-sclerosis-scleroderma-including-scleroderma-renal-crisis',
  'Captopril prescribing information. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a6504fe6-3942-4127-8c0a-0ef63c49b94a',
  'Procardia XL prescribing information. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8ebcb33c-f43b-4b36-9f94-9774b2a59e06',
  'Revatio prescribing information. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3bb9363e-b28d-4019-8aae-539233dca214',
  'UK Scleroderma Study Group. Renal crisis criteria and management. https://www.clinexprheumatol.org/article.asp?a=10921',
  'ISTH TTP diagnostic and initial treatment algorithm. https://pmc.ncbi.nlm.nih.gov/articles/PMC8146131/',
  'British Society for Haematology. Apheresis safety and ACE inhibitors. https://doi.org/10.1111/tme.13144',
];

export const SSC_DRUGS: DrugEntry[] = [
  {
    id: 'captopril-ssc', name: 'Captopril (scleroderma renal crisis)', genericName: 'Captopril',
    drugClass: 'ACE inhibitor', route: 'PO', indications: ['Hypertensive scleroderma renal crisis'],
    dosing: [{ indication: 'Renal crisis · monitored adult',
      regimen: 'For a hypertensive, perfusing, nonpregnant adult with suspected scleroderma renal crisis, safe oral route and no acute neurologic or cardiac compromise. Start ACE inhibition immediately with urgent nephrology involvement. One short-acting option if ACE inhibitor naive is captopril 6.25–12.5 mg PO once. Reassess BP and perfusion closely from the first dose. Further dosing and titration at 4–8 hour intervals require a monitored specialist plan based on BP response, potassium and kidney function. No automatic repeats. Never stack ACE inhibitors.' }],
    cautions: ['Do not use after ACE inhibitor angioedema, with neprilysin inhibitors, within 36 hours of sacubitril/valsartan, or with aliskiren in diabetes. Fetal toxicity. Suspected crisis in pregnancy requires immediate maternal-fetal medicine and nephrology management. ACE inhibitors can cause severe hypotension during plasma exchange. Tell apheresis the last ACE dose and coordinate timing immediately with hematology and nephrology. Do not delay emergency TTP treatment for routine washout. Hypotension, hyperkalemia, angioedema, cough and rare neutropenia.'],
    monitoring: 'Check potassium, creatinine, urine output, BP, prior doses and interacting drugs. Address dangerous hyperkalemia immediately. Rising creatinine alone is not a reason to abandon ACE inhibition in established crisis. Escalate hypotension, severe hyperkalemia or airway swelling immediately.',
    citations: [SSC_SOURCES[0], SSC_SOURCES[1], SSC_SOURCES[2], SSC_SOURCES[3], SSC_SOURCES[8], SSC_SOURCES[9], SSC_SOURCES[14]],
  },
  {
    id: 'nifedipine-er-ssc', name: 'Nifedipine ER (Raynaud phenomenon)', genericName: 'Nifedipine extended release',
    drugClass: 'Dihydropyridine calcium channel blocker', route: 'PO', indications: ['Recurrent Raynaud phenomenon in systemic sclerosis'],
    dosing: [{ indication: 'Raynaud phenomenon · stable adult',
      regimen: 'Off-label maintenance example for recurrent attacks with adequate BP and intact perfusion between attacks. Nifedipine extended release 30 mg PO once daily. Swallow whole. Prescriber may titrate by response and tolerance. Do not substitute immediate-release or sublingual nifedipine. Not acute treatment for a threatened digit or renal crisis.' }],
    cautions: ['Hypotension, headache, flushing, ankle edema and dizziness. Avoid with shock or significant hypotension. Review other vasodilators, CYP3A interactions and grapefruit. Avoid this formulation with significant GI narrowing or impaired tablet transit.'],
    monitoring: 'Check BP, orthostatic symptoms, swelling, ability to swallow and digit perfusion. Persistent pain or discoloration requires emergency reassessment.',
    citations: [SSC_SOURCES[0], SSC_SOURCES[1], SSC_SOURCES[5], SSC_SOURCES[10]],
  },
];
