import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

const DOXY = '[Doxycycline](#/drug/doxycycline/tickborne rickettsial disease)';

export const TICKBORNE_RICKETTSIAL_NODES: DecisionNode[] = [
  // ───────────── Module 1: Suspect and Treat ─────────────
  {
    id: 'tbr-start',
    type: 'question',
    module: 1,
    title: 'Tickborne Rickettsial Disease: How Sick?',
    body: '[Tickborne Disease Steps](#/info/tickborne-rickettsial-steps)\n\nThink of it with fever, headache and myalgia in spring or summer, or after outdoor exposure. **No tick bite recalled is common:** only 55 to 60% of RMSF patients report one. Under half have a rash in the first 3 days, and some never do. [1]\n\nGastrointestinal symptoms can dominate and mimic appendicitis, cholecystitis or gastroenteritis. [1]',
    citation: [1],
    options: [
      { label: 'Ill, unstable, petechiae or altered mentation', next: 'tbr-treat-now', urgency: 'critical' },
      { label: 'Fever with exposure or compatible story', next: 'tbr-treat-now', urgency: 'urgent' },
      { label: 'Tick bite, no fever or symptoms', next: 'tbr-bite-only' },
    ],
    summary: 'Fever plus outdoor exposure: think rickettsia even with no bite and no rash.',
    safetyLevel: 'critical',
  },
  {
    id: 'tbr-treat-now',
    type: 'info',
    module: 1,
    title: 'Give Doxycycline Now, Any Age',
    body: DOXY + ' at first suspicion. **Never wait for confirmatory tests.** Death is more likely when treatment starts after day 5. [1]\n\n| Patient | Dose twice daily, PO or IV |\n|---|---|\n| Adult | 100 mg |\n| Child under 45 kg | 2.2 mg/kg (max 100 mg) |\n\nChildren under 8 included. Pregnancy: do not delay treatment. CDC reports doxycycline has treated these infections in pregnant women without harm to the mother, with limited fetal follow-up. Chloramphenicol is a possible alternative for RMSF only (caution late in the third trimester). Decide with obstetrics and infectious disease. [1]\n\nMeningococcemia not excluded: also give [Ceftriaxone](#/drug/ceftriaxone/Adult Bacterial Meningitis) and see [Meningitis](#/tree/meningitis). [1]\n\nDo not give sulfonamides: they can make rickettsial disease worse. [1]',
    citation: [1],
    next: 'tbr-labs',
    summary: 'Doxycycline on suspicion, at every age; add meningococcal coverage if in doubt.',
    safetyLevel: 'critical',
  },
  {
    id: 'tbr-labs',
    type: 'info',
    module: 2,
    title: 'Workup: Clues, Not Confirmation',
    body: '**Order**\n• CBC with differential, smear\n• Sodium, creatinine, hepatic transaminases\n• Blood cultures; LP if meningitis is possible\n• Acute rickettsial serology and whole-blood PCR; convalescent serology later\n\n**Clues** [1]\n\n| Finding | Points toward |\n|---|---|\n| Low platelets, hyponatremia, rising transaminases, normal white count | RMSF |\n| Low white count, low platelets, raised transaminases | Ehrlichiosis or anaplasmosis |\n| Morulae on smear | Ehrlichiosis or anaplasmosis |\n\nEarly labs are often normal and early serology is usually negative. A negative acute test never stops treatment. [1]',
    citation: [1],
    next: 'tbr-pattern',
    summary: 'Send CBC, chemistry, smear, serology and PCR; normal early results do not stop doxycycline.',
  },

  // ───────────── Module 2: Which Pattern ─────────────
  {
    id: 'tbr-pattern',
    type: 'question',
    module: 2,
    title: 'Which Pattern Fits?',
    body: 'Coinfection is possible. If fever persists more than 48 hours on early doxycycline, look for another diagnosis or a second infection. [1]',
    citation: [1],
    options: [
      { label: 'Rash on wrists, ankles, palms or soles, or severe illness', description: 'Rocky Mountain spotted fever', next: 'tbr-rmsf', urgency: 'critical' },
      { label: 'Low white count and platelets, little or no rash', description: 'Ehrlichiosis or anaplasmosis', next: 'tbr-ehrlichia', urgency: 'urgent' },
      { label: 'Eschar at the bite site, milder illness', description: 'Rickettsia parkeri or species 364D', next: 'tbr-eschar' },
      { label: 'Expanding rash, facial palsy or heart block', description: 'Lyme disease', next: 'tbr-lyme' },
      { label: 'Hemolytic anemia', description: 'Babesiosis', next: 'tbr-babesia', urgency: 'urgent' },
    ],
    summary: 'Sort by rash, cell counts, eschar and hemolysis; keep doxycycline going while you do.',
  },
  {
    id: 'tbr-rmsf',
    type: 'result',
    module: 3,
    title: 'Rocky Mountain Spotted Fever',
    body: 'Fever, headache and myalgia 3 to 12 days after a bite; rash usually 2 to 4 days after fever begins, starting at ankles, wrists and forearms. Palm and sole petechiae are a late sign. [1]\n\nWatch for shock, encephalopathy, seizure, ARDS, kidney injury and skin necrosis. Mimics: meningococcemia, [TTP](#/tree/ttp), [Kawasaki](#/tree/kawasaki), vasculitis. [1]\n\n**Life-threatening tetracycline allergy:** allergy or ICU desensitization. Chloramphenicol is the only alternative and carries a higher death risk; it does not treat ehrlichiosis or anaplasmosis. [1]\n\n[Disposition](#/node/tbr-dispo)',
    citation: [1],
    recommendation: 'Doxycycline at once; admit if organ dysfunction, mental status change or severe thrombocytopenia.',
    treatment: {
      firstLine: { drug: 'Doxycycline', dose: '100 mg (child under 45 kg: 2.2 mg/kg, max 100 mg)', route: 'PO or IV', frequency: 'BID', duration: 'At least 3 days after fever ends and clinically improving; usually 5 to 7 days minimum' },
      monitoring: 'Platelets, sodium, transaminases, mental status, blood pressure. Outpatients need recheck within 24 to 48 hours.',
    },
    confidence: 'definitive',
    safetyLevel: 'critical',
  },
  {
    id: 'tbr-ehrlichia',
    type: 'result',
    module: 3,
    title: 'Ehrlichiosis or Anaplasmosis',
    body: '**Ehrlichiosis:** 5 to 14 days after a bite; gastrointestinal symptoms common; about one third have a rash; meningoencephalitis in about 20%. Can cause shock or HLH. [1]\n\n**Anaplasmosis:** rash under 10%, central nervous system involvement rare. [1]\n\nImmunocompromised, asplenic and older patients get sicker. [1]\n\n**Anaplasmosis, mild, severe allergy or pregnancy:** rifampin may be considered, only after RMSF is excluded. It does not treat RMSF or Lyme. [1]\n\n[Disposition](#/node/tbr-dispo)',
    citation: [1],
    recommendation: 'Doxycycline; treat anaplasmosis for 10 days if Lyme coinfection is possible.',
    treatment: {
      firstLine: { drug: 'Doxycycline', dose: '100 mg (child under 45 kg: 2.2 mg/kg, max 100 mg)', route: 'PO or IV', frequency: 'BID', duration: 'Ehrlichiosis: at least 3 days after fever ends, usually 5 to 7 days minimum. Anaplasmosis: 10 days.' },
      alternative: { drug: 'Rifampin (mild anaplasmosis only)', dose: '300 mg (child: 10 mg/kg, max 300 mg)', route: 'PO', frequency: 'BID', duration: 'With infectious disease advice' },
      monitoring: 'CBC, transaminases; reassess if fever persists past 48 hours.',
    },
    confidence: 'recommended',
    safetyLevel: 'warning',
  },
  {
    id: 'tbr-eschar',
    type: 'result',
    module: 3,
    title: 'Eschar-Associated Spotted Fever',
    body: 'A dark scabbed ulcer with surrounding redness at the bite, a median of 5 days after exposure. Milder than RMSF. [1]\n\nTravel exposures (African tick-bite fever, scrub typhus, other rickettsioses): see [Traveler Infections](#/tree/traveler-infections).\n\n[Disposition](#/node/tbr-dispo)',
    citation: [1],
    recommendation: 'Doxycycline 100 mg twice daily; swab or biopsy the eschar for PCR.',
    treatment: {
      firstLine: { drug: 'Doxycycline', dose: '100 mg (child under 45 kg: 2.2 mg/kg, max 100 mg)', route: 'PO', frequency: 'BID', duration: 'At least 3 days after fever ends; usually 5 to 7 days minimum' },
      monitoring: 'Recheck in 24 to 48 hours.',
    },
    confidence: 'recommended',
  },
  {
    id: 'tbr-lyme',
    type: 'result',
    module: 3,
    title: 'Consider Lyme Disease',
    body: 'Expanding erythema migrans, facial palsy or heart block: open [Lyme Disease](#/tree/lyme-disease).\n\nAscending weakness with an attached tick: [Tick Paralysis](#/tree/tick-paralysis).',
    citation: [1],
    recommendation: 'Follow the Lyme pathway; keep doxycycline if rickettsial disease is still possible.',
    confidence: 'recommended',
  },
  {
    id: 'tbr-babesia',
    type: 'result',
    module: 3,
    title: 'Possible Babesiosis',
    body: 'Fever with hemolytic anemia. Doxycycline does not treat it. [2]\n\nNo consult yet — first steps: blood smear and Babesia PCR, hemolysis labs, ask about asplenia and immunocompromise, and call infectious disease: IDSA prefers atovaquone plus azithromycin. [2] See [Hemolytic Anemia](#/tree/hemolytic-anemia).',
    citation: [2],
    recommendation: 'Smear and PCR; infectious disease for treatment; admit if severe anemia or asplenic.',
    confidence: 'consider',
    safetyLevel: 'warning',
  },

  // ───────────── Module 4: Disposition ─────────────
  {
    id: 'tbr-dispo',
    type: 'question',
    module: 4,
    title: 'Admit or Discharge?',
    body: 'Admit for organ dysfunction, severe thrombocytopenia, mental status change or need for supportive care. Also weigh ability to take oral medicine, comorbidities, immune status and follow-up. [1]',
    citation: [1],
    options: [
      { label: 'Any admission criterion', next: 'tbr-admit', urgency: 'urgent' },
      { label: 'Well, taking oral medicine, reliable follow-up', next: 'tbr-discharge' },
    ],
    summary: 'Admit organ dysfunction, severe thrombocytopenia or altered mentation.',
  },
  {
    id: 'tbr-admit',
    type: 'result',
    module: 4,
    title: 'Admit',
    body: 'IV doxycycline if vomiting or obtunded. Careful fluids: ARDS and leaky capillaries occur in severe RMSF. Vasopressors for persistent hypotension. ICU and infectious disease early. [1]',
    citation: [1],
    recommendation: 'Admit, continue doxycycline, monitor for multiorgan involvement.',
    confidence: 'recommended',
  },
  {
    id: 'tbr-discharge',
    type: 'result',
    module: 4,
    title: 'Discharge With a Recheck',
    body: 'Fever usually settles within 24 to 48 hours of early doxycycline. [1]\n\n**Return for:** confusion, severe headache, new rash, breathing trouble, fainting, bleeding, or fever still present at 48 hours.\n\nArrange follow-up in 24 to 48 hours and convalescent serology. Report suspected cases to public health.',
    citation: [1],
    recommendation: 'Discharge on doxycycline with a recheck in 24 to 48 hours.',
    confidence: 'recommended',
  },
  {
    id: 'tbr-bite-only',
    type: 'result',
    module: 1,
    title: 'Tick Bite Without Illness',
    body: 'Remove the tick with fine forceps, close to the skin, with steady traction; clean the site. Do not use heat, petroleum jelly or polish. [1]\n\n**No antibiotic to prevent rickettsial disease.** [1] A high-risk Ixodes bite may qualify for Lyme prophylaxis: [Lyme Disease](#/tree/lyme-disease).\n\nReturn for fever, rash or headache in the next 2 weeks.',
    citation: [1],
    recommendation: 'Remove the tick, no rickettsial prophylaxis, return precautions.',
    confidence: 'definitive',
  },
];

export const TICKBORNE_RICKETTSIAL_NODE_COUNT = TICKBORNE_RICKETTSIAL_NODES.length;

export const TICKBORNE_RICKETTSIAL_MODULE_LABELS = ['Suspect & Treat', 'Workup', 'Which Disease', 'Disposition'];

export const TICKBORNE_RICKETTSIAL_CRITICAL_ACTIONS = [
  { text: 'Give doxycycline on suspicion, at any age; do not wait for tests.', nodeId: 'tbr-treat-now' },
  { text: 'No recalled tick bite and no rash do not exclude RMSF.', nodeId: 'tbr-start' },
  { text: 'Meningococcemia not excluded: add ceftriaxone.', nodeId: 'tbr-treat-now' },
];

export const TICKBORNE_RICKETTSIAL_CITATIONS: Citation[] = [
  { num: 1, text: 'Biggs HM, Behravesh CB, Bradley KK, et al. Diagnosis and Management of Tickborne Rickettsial Diseases: Rocky Mountain Spotted Fever and Other Spotted Fever Group Rickettsioses, Ehrlichioses, and Anaplasmosis - United States. MMWR Recomm Rep. 2016;65(2):1-44. https://www.cdc.gov/mmwr/volumes/65/rr/rr6502a1.htm' },
  { num: 2, text: 'Krause PJ, Auwaerter PG, Bannuru RR, et al. Clinical Practice Guidelines by the Infectious Diseases Society of America (IDSA): 2020 Guideline on Diagnosis and Management of Babesiosis. Clin Infect Dis. 2021;72(2):e49-e64. https://www.idsociety.org/practice-guideline/babesiosis/' },
];
