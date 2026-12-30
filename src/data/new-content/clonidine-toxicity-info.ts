// myMedKitt: Clonidine & Guanfacine Toxicity info pages: steps and stop.
import type { InfoPage } from '../info-pages.js';

// A copy of CLONIDINE_TOXICITY_CITATIONS, not an import: importing the consult file here adds one more file to every first consult open.
const CLONIDINE_TOXICITY_CITATIONS = [
  {"num":1,"text":"Duong C, Lovett C, Downes MA, Isbister GK. Reality of clonidine poisoning in children and adolescents. J Paediatr Child Health. 2023;59(6):827-832. https://pmc.ncbi.nlm.nih.gov/articles/PMC10946816/"},
  {"num":2,"text":"Vaid RA, Shakeri S, Conners GP. Pediatric clonidine toxicity: a review. Pediatr Emerg Care. 2025;41(12):969-975. PMID 41292070 (abstract reviewed)."},
  {"num":3,"text":"Catapres-TTS (clonidine transdermal system) prescribing information: Overdosage and Warnings. DailyMed set id d4a55825-7041-42f4-b3b2-dd7a25dbe793."},
  {"num":4,"text":"Clonidine hydrochloride tablets USP prescribing information: Overdosage. DailyMed set id f30324be-47b6-7f54-e053-2995a90a3ad4."},
  {"num":5,"text":"Guanfacine tablets USP prescribing information: Overdosage. DailyMed set id fa7ae501-ee34-4e50-9052-7952e36bbd0e."},
  {"num":6,"text":"Mishra S, Shekunov J, Derscheid DJ, Canterbury EA. Delayed signs and symptoms of extended release guanfacine overdose in two adolescent patients. Case Rep Psychiatry. 2022;2022:2149301. PMID 35371580."},
  {"num":7,"text":"Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS guideline on the evaluation and management of patients with bradycardia and cardiac conduction delay. Circulation. 2019;140(8):e382-e482. doi:10.1161/CIR.0000000000000628."},
  {"num":8,"text":"Atropine sulfate injection prescribing information: Pediatric Dosage. DailyMed set id b753894e-81f8-4e81-b07a-c338311ded5b."},
  {"num":9,"text":"Hon KL, Hui WF, Leung AK. Antidotes for childhood toxidromes. Drugs Context. 2021;10. PMID 34122588. https://pmc.ncbi.nlm.nih.gov/articles/PMC8177957/"},
  {"num":10,"text":"Nham A, Le JN, Thomas SA, et al. Overdoses involving medetomidine mixed with opioids: Chicago, Illinois, May 2024. MMWR Morb Mortal Wkly Rep. 2025;74:258. PMID 40310760."},
  {"num":11,"text":"Givens ML. Toxic bradycardias in the critically ill poisoned patient. Emerg Med Int. 2012;2012:852051. PMID 22545217."},
  {"num":12,"text":"Alshaya OA, Alhamed A, Althewaibi S, et al. Calcium channel blocker toxicity: a practical approach. J Multidiscip Healthc. 2022;15:1851. PMID 36065348."},
  {"num":13,"text":"Guanfacine extended-release tablets prescribing information: Overdosage. DailyMed set id 301f01a7-2b0a-cfba-9c3d-a1dd831785a3."},
  {"num":14,"text":"Isbister GK, Heppell SP, Page CB, Ryan NM. Adult clonidine overdose: prolonged bradycardia and central nervous system depression, but not severe toxicity. Clin Toxicol (Phila). 2017;55(3):187-192. PMID 28107093."},
  {"num":15,"text":"Naloxone hydrochloride injection USP prescribing information (Baxter): Opioid overdose, adults and children. DailyMed set id 3d8813be-6d22-46f1-ac25-0d8a817a521c."},
  {"num":16,"text":"Seger DL, Loden JK. Naloxone reversal of clonidine toxicity: dose, dose, dose. Clin Toxicol (Phila). 2018;56(10):873-879. PMID 29544366."},
  {"num":17,"text":"Wasserberger J, Ordog GJ. Naloxone-induced hypertension in patients on clonidine. Ann Emerg Med. 1988;17(5):557. PMID 3364851."},
  {"num":18,"text":"Assali DR, Adkins AQ, Chang J. Accidental ingestion of extended-release guanfacine in a toddler. Cureus. 2025;17(6):e85261. https://pmc.ncbi.nlm.nih.gov/articles/PMC12225953/"},
  {"num":19,"text":"Frye CB, Vance MA. Hypertensive crisis and myocardial infarction following massive clonidine overdose. Ann Pharmacother. 2000;34(5):611-615. PMID 10852088."},
  {"num":20,"text":"Spiller HA, Klein-Schwartz W, Colvin JM, et al. Toxic clonidine ingestion in children. J Pediatr. 2005;146(2):263-266. PMID 15689921."},
  {"num":21,"text":"Guanfacine extended-release tablets prescribing information: observation up to 24 hours for lethargy. DailyMed set id 301f01a7-2b0a-cfba-9c3d-a1dd831785a3."},
  {"num":22,"text":"Mohammed O, Chu C, Shah D, Song N, et al. Extended-release guanfacine overdose in a pediatric emergency department: a systematic review and a 10-year retrospective chart review. Paediatr Child Health. 2026;31(7):759-770. PMID 42974584."},
  {"num":23,"text":"Winograd EJ, Sollee D, Schauben JL, et al. Pediatric guanfacine exposures reported to the National Poison Data System, 2000-2016. Clin Toxicol (Phila). 2020;58(1):49-55. PMID 31008653."},
  {"num":24,"text":"Peters E, Hodgson SE, Elliott R, Greene SL. Guanfacine exposure in paediatric and adolescent patients: a multicentre retrospective review. Emerg Med Australas. 2025;37(2):e70018. PMID 40033958."},
  {"num":25,"text":"Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(suppl 2):S479-S537. doi:10.1161/CIR.0000000000001368"},
];

const pick = (...nums: number[]) => CLONIDINE_TOXICITY_CITATIONS.filter((c) => nums.includes(c.num));

export const CLONIDINE_TOXICITY_INFO_PAGES: Record<string, InfoPage> = {
  'clonidine-toxicity-steps': {
    id: 'clonidine-toxicity-steps',
    title: 'Clonidine & Guanfacine Toxicity: Steps Summary',
    subtitle: 'Breathing, perfusion, naloxone, watch long enough',
    sections: [
      { heading: '1 · Triage', body: 'Monitor, glucose, ECG, search for a patch. [2][3] Open [Start](#/node/clon-start).' },
      { heading: '2 · Breathing', body: 'Stimulate, bag-mask, remove patches; intubate if breathing stays poor. [3] Open [Stimulate and Support Breathing](#/node/clon-airway).' },
      { heading: '3 · Perfusion', body: 'Atropine, fluids, vasopressor, then pacing. [1][7] Open [Slow Pulse and Low Blood Pressure](#/node/clon-brady).' },
      { heading: '4 · Other poisons', body: 'Opioid, medetomidine, beta-blocker, calcium channel blocker, digoxin. [10][11] Open [Is It Something Else?](#/node/clon-recognize).' },
      { heading: '5 · Naloxone', body: 'Response is variable; watch for a blood pressure rise. [4][16] Open [Naloxone](#/node/clon-naloxone).' },
      { heading: '6 · High blood pressure', body: 'Usually brief. Short-acting infusion only for organ injury. [3][18] Open [Early High Blood Pressure](#/node/clon-bp).' },
      { heading: '7 · Watch and disposition', body: 'Patch and extended-release need long watching. Self-harm and child safety screen. [1][21] Open [Observe or Admit?](#/node/clon-observe).' },
    ],
    citations: pick(1, 2, 3, 4, 7, 10, 11, 16, 18, 21),
  },
  'clonidine-toxicity-stop': {
    id: 'clonidine-toxicity-stop',
    title: 'Clonidine & Guanfacine Toxicity: Do NOT',
    subtitle: 'Critical pitfalls to avoid',
    sections: [
      { heading: '🛑 Do NOT rely on naloxone instead of ventilating', body: 'Response is variable. Support breathing first. [14] [Breathing](#/node/clon-airway)' },
      { heading: '🛑 Do NOT leave a patch on the skin', body: 'Drug keeps being absorbed. Search the whole body. [3] [Breathing](#/node/clon-airway)' },
      { heading: '🛑 Do NOT induce vomiting', body: 'Sleepiness comes on fast. [4] [Breathing](#/node/clon-airway)' },
      { heading: '🛑 Do NOT give a long-acting antihypertensive for early high blood pressure', body: 'Low blood pressure can follow. [3][13] [Early High Blood Pressure](#/node/clon-bp)' },
      { heading: '🛑 Do NOT push naloxone and walk away', body: 'Sleepiness can return, and blood pressure can rise. [16][17] [Naloxone](#/node/clon-naloxone)' },
      { heading: '🛑 Do NOT discharge early after a patch or extended-release drug', body: 'Effects can be delayed. [2][22] [Observe or Admit?](#/node/clon-observe)' },
      { heading: '🛑 Do NOT send a sleepy or recently exposed guanfacine patient to psychiatry', body: 'Low blood pressure has appeared 13 to 17 hours out. [6] [Observe or Admit?](#/node/clon-observe)' },
      { heading: '🛑 Do NOT discharge without self-harm and child safety screens', body: 'Adolescent ingestions in one series were all intentional. [1] [Discharge](#/node/clon-home)' },
    ],
    citations: pick(1, 2, 3, 4, 6, 13, 14, 16, 17, 22),
  },
};
