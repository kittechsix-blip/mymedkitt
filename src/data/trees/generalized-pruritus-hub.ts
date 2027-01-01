// MedKitt — Generalized Pruritus / Itching Hub (six-step chief-complaint hub)
//
// Sick check, sorting questions, differential grouped by findings (never ranked) with a consult
// link on every line, workup, negative workup, then the diagnosis pathways.
//
// Citations are primary literature and society guidelines.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

const c = (id: string) => `[Consult](#/tree/${id})`;
const at = (id: string, node: string) => `[Consult](#/tree/${id}/node/${node})`;
const up = (node: string) => ` \u00B7 [Work it up](#/node/${node})`;
const dx = (name: string, clue: string, ruleOut: string, link: string) => `- **${name}** \u2014 Clue: ${clue} \u00B7 Rule out: ${ruleOut} \u00B7 ${link}`;

const DDX_BODY = [
  'Grouped by findings. Alphabetical within each group, not ranked. A patient can belong to more than one group.',
  '',
  '## Allergy emergency or hives',
  dx('Alpha-gal syndrome', 'hives or gut symptoms hours after mammal meat; tick bites', 'alpha-gal IgE with a matching history', c('alpha-gal-syndrome')),
  dx('Anaphylaxis', 'skin signs plus a second organ system, or hypotension after a known allergen', 'clinical diagnosis; repeat the exam', c('anaphylaxis') + up('prur-anaphylaxis-entry')),
  dx('Angioedema', 'deep, non-pitting swelling of lips, tongue, face or airway; ACE inhibitor or family history', 'airway exam, medication list', c('angioedema') + up('prur-angioedema-entry')),
  dx('Mast cell activation', 'recurrent flushing and itch with hypotension or gut symptoms', 'serum tryptase during and after an episode', 'No consult yet \u2014 first steps: treat an acute episode as anaphylaxis, then refer to allergy'),
  dx('Urticaria', 'blanching, migrating wheals, each lasting under 24 h [1]', 'no second organ system, no deep swelling', c('urticaria') + up('prur-urticaria-entry')),
  dx('Urticarial vasculitis', 'wheals that stay over 24 h, burn or hurt, or leave bruising', 'skin biopsy, urinalysis', c('urticaria')),
  '',
  '## Drug reaction',
  dx('DRESS', 'new drug 2–8 weeks ago, fever, facial edema, lymph nodes', 'CBC with eosinophils, liver and kidney tests', c('dress-syndrome') + up('prur-dress-entry')),
  dx('Opioid itch', 'itch soon after an opioid, often the face and trunk', 'no airway, breathing or blood pressure sign', 'No consult yet \u2014 first steps: not an allergy by itself; change the drug or lower the dose'),
  dx('SJS/TEN', 'skin pain, mucosal erosions, blistering, new drug', 'full skin and mucosa exam, Nikolsky sign, biopsy', c('sjs-ten') + up('prur-dress-entry')),
  '',
  '## Skin disease',
  dx('Chickenpox or shingles', 'vesicles in crops or in a dermatome, pain or fever', 'clinical exam, viral swab if unclear', c('herpes-zoster')),
  dx('Dry skin', 'older adult, fine scale, dry or cold weather', 'no primary rash other than dryness, no systemic clue', 'No consult yet \u2014 first steps: emollient, avoid hot water, primary care follow-up'),
  dx('Eczema or contact dermatitis', 'itchy patches in flexures or where something touched; includes eczema herpeticum', 'history of exposure; swab painful vesicles for HSV', c('eczema-contact-dermatitis')),
  dx('Polymorphic eruption of pregnancy', 'late pregnancy, itchy papules and plaques starting in stretch marks', 'normal serum bile acids and transaminases', 'No consult yet \u2014 first steps: check bile acids and liver tests, emollient, obstetric follow-up'),
  dx('Scabies or lice', 'night itch, burrows, finger webs, wrists, groin, others at home itching; nits', 'skin scraping or dermoscopy, hair and clothing exam', c('scabies-lice')),
  '',
  '## Whole-body cause without a rash',
  dx('Acute kidney injury', 'new kidney failure, little urine, not on dialysis', 'creatinine, urea, potassium, bladder scan, renal ultrasound', c('acute-kidney-injury')),
  dx('Bile duct obstruction', 'jaundice, dark urine, pale stools, RUQ pain or painless weight loss', 'liver tests, bilirubin, RUQ ultrasound', at('gallbladder', 'gb-choledocholithiasis') + up('prur-chole-entry')),
  dx('Cholangitis', 'RUQ pain, fever and jaundice, with or without hypotension or confusion', 'CBC, CRP, liver tests and biliary imaging [5]', at('gallbladder', 'gb-cholangitis-assess') + up('prur-chole-entry')),
  dx('Cholestasis of pregnancy', 'pregnant with itch and no primary rash', 'serum bile acids and transaminases [7]', c('pregnancy-liver-disease')),
  dx('Diabetes', 'thirst, urination, skin infections', 'glucose and HbA1c', 'No consult yet \u2014 first steps: fingerstick glucose, then primary care follow-up'),
  dx('Intrahepatic cholestasis', 'cholestatic liver tests with no dilated duct; drug or liver disease', 'liver tests, ultrasound without obstruction', at('hepatitis', 'hep-intrahepatic')),
  dx('Iron deficiency or polycythemia', 'fatigue, or itch after a hot shower with a high hematocrit', 'CBC and ferritin [6]', 'No consult yet \u2014 first steps: CBC and ferritin, then primary care or hematology · [Iron deficiency](#/tree/anemia-workup/node/anemia-iron)'),
  dx('Kidney failure', 'dialysis patient or advanced chronic kidney disease, missed dialysis', 'creatinine, urea, potassium, dialysis history', at('hd-emergencies', 'hd-uremia-main')),
  dx('Lymphoma or other cancer', 'weight loss, night sweats, fever, lymph nodes', 'CBC, LDH, chest imaging, lymph node exam [6]', c('oncological-emergencies')),
  dx('Thyroid disease', 'heat or cold intolerance, weight change, goiter', 'TSH [6]', c('thyroid')),
].join('\n');

export const GENERALIZED_PRURITUS_HUB_NODES: DecisionNode[] = [
  // ============================================================
  // Module 1 — Sick Check
  // ============================================================
  {
    id: 'prur-start',
    type: 'info',
    module: 1,
    title: 'Generalized Itching \u2014 Sick or Not Sick',
    body: '[Skip to the diagnosis list](#/node/prur-triage)\n\n**First minutes:**\n- Full vital signs with SpO₂. Look at all of the skin **and the mucous membranes**.\n- Ask about a **new drug in the last 8 weeks**, and about throat, breathing, gut and blood pressure symptoms.\n- **Any airway or hemodynamic sign: treat as anaphylaxis now.** IM epinephrine 0.3–0.5 mg (1 mg/mL) into the anterolateral thigh. [Anaphylaxis](#/tree/anaphylaxis)\n- **Fever or toxic appearance:** screen with qSOFA in the toolbar. A low score does not exclude serious illness.\n- [Emergency signs in detail](#/node/prur-sick-check)\n\n**⚠️ DO NOT MISS**\n1. **Anaphylaxis** — Clue: itch, flushing or hives with airway, breathing, gut or blood pressure signs · Rule out: clinical diagnosis; no second organ system and normal blood pressure [2] · [Consult](#/tree/anaphylaxis)\n2. **Angioedema with airway risk** — Clue: swelling of tongue, floor of mouth or throat, voice change, stridor · Rule out: airway exam, repeated; scope if in doubt · [Consult](#/tree/angioedema)\n3. **Bile duct obstruction with infection** — Clue: itch with jaundice, dark urine, pale stools, RUQ pain or fever · Rule out: bilirubin, liver tests and RUQ ultrasound [5] · [Consult](#/tree/gallbladder/node/gb-cholangitis-assess)\n4. **Cholestasis of pregnancy** — Clue: pregnant with itch and no primary rash · Rule out: serum bile acids and transaminases [7] · [Consult](#/tree/pregnancy-liver-disease)\n5. **DRESS** — Clue: new drug 2–8 weeks ago, fever, facial edema, rash, lymph nodes · Rule out: CBC with eosinophils, liver and kidney tests [3] · [Consult](#/tree/dress-syndrome)\n6. **Eczema herpeticum** — Clue: eczema that turns painful, with clustered vesicles or punched-out erosions and fever · Rule out: HSV swab of a fresh lesion · [Consult](#/tree/eczema-contact-dermatitis)\n7. **SJS/TEN** — Clue: skin pain, mucosal erosions, dusky or target lesions, positive Nikolsky sign · Rule out: full skin and mucosa exam, drug list, biopsy [3] · [Consult](#/tree/sjs-ten)\n\nOn dark skin, redness can be hard to see. Feel for texture and warmth and compare color with unaffected skin.',
    citation: [2, 3, 5, 7],
    calculatorLinks: [{ kind: 'tree', id: 'generalized-pruritus-hub', node: 'prur-triage', label: 'Skip to the diagnosis list' }],
    safetyLevel: 'critical',
    next: 'prur-ask',
  },

  {
    id: 'prur-sick-check',
    type: 'info',
    module: 1,
    title: 'Generalized Itching — Emergency Signs',
    body: '**Itching is a symptom, not a diagnosis.** Most generalized pruritus is benign, but a handful of causes are time-critical: itching can be the *prodrome* of anaphylaxis, the herald of a life-threatening drug eruption, or the surface sign of biliary obstruction/cholangitis. Screen for those before you reach for an antihistamine.\n\n**⚠️ 4 DO-NOT-MISS diagnoses**\n1. **Anaphylaxis prodrome** — urticaria/flushing/itching PLUS any airway (throat tightness, stridor, hoarseness), respiratory (wheeze, SOB), GI (crampy pain, vomiting), or hemodynamic (lightheadedness, hypotension) sign. Treat as anaphylaxis, not "hives."\n2. **Severe drug eruption (DRESS / early SJS-TEN)** — fever, facial edema, mucosal involvement, skin pain/tenderness, target or dusky lesions, or a new high-risk drug in the last 8 weeks. A dermatologic emergency.\n3. **Cholestatic pruritus / cholangitis** — itching with jaundice, dark urine, pale stools, or RUQ pain/fever; can signal biliary obstruction and ascending infection.\n4. **Angioedema / mast-cell activation** — deep, non-pitting swelling of lips, tongue, face, or airway ± itching; airway threat.\n\n**First 60 seconds:** vitals (fever/hypotension → screen for sepsis; qSOFA in the toolbar is not a stand-alone screen and a low score does not exclude sepsis), look at the **skin AND the mucous membranes**, ask about a **new drug in the last 8 weeks**, and screen for airway/GI/hemodynamic symptoms. **Any airway or hemodynamic sign → treat as anaphylaxis now.**',
    citation: [2, 3, 5],
    next: 'prur-triage',
    safetyLevel: 'critical',
  },

  // ============================================================
  // Module 2 — Ask, Differential, Workup
  // ============================================================
  {
    id: 'prur-ask',
    type: 'info',
    module: 2,
    title: 'Generalized Itching \u2014 Five Questions',
    body: '1. **Any throat, breathing, gut or blood pressure sign, or deep swelling?**\n- Yes → **Allergy emergency or hives**\n\n2. **Wheals that come and go within a day?**\n- Yes → **Allergy emergency or hives**\n\n3. **Fever, painful skin, mucosal sores or a new drug?**\n- Yes, or opioid just given → **Drug reaction**\n\n4. **Is there a rash that was there before the scratching?**\n- Yes, or others at home itch → **Skin disease**\n- No, only scratch marks → **Whole-body cause without a rash**\n\n5. **Pregnant, jaundiced, on dialysis, or losing weight with night sweats?**\n- Yes → **Whole-body cause without a rash**',
    citation: [1, 6],
    next: 'prur-ddx',
  },
  {
    id: 'prur-ddx',
    type: 'info',
    module: 2,
    title: 'Generalized Itching \u2014 Differential',
    body: DDX_BODY,
    citation: [1, 2, 3, 5, 6, 7],
    next: 'prur-workup',
  },
  {
    id: 'prur-workup',
    type: 'info',
    module: 2,
    title: 'Generalized Itching \u2014 Workup',
    body: '**For everyone**\n- Vital signs. Examine all of the skin, the mucous membranes, finger webs, groin, scalp and lymph nodes.\n- Full drug list with start dates, pregnancy status, others at home itching.\n- Simple hives or an obvious skin disease in a well patient needs no blood tests.\n\n**By group**\n\n| Patient | Add |\n|---|---|\n| Itch without a rash | CBC with differential, ESR, CRP, creatinine, urea, transaminases, alkaline phosphatase, GGT, bilirubin, LDH, TSH, glucose and HbA1c, ferritin [6] |\n| Weight loss, night sweats or orthopnea | CBC, LDH, chest film [6]; [Oncological Emergencies](#/tree/oncological-emergencies) |\n| Painless weight loss with cholestasis | CT abdomen and pelvis [8] |\n| Fever or possible drug reaction | CBC with eosinophils, liver and kidney tests, urinalysis |\n| New kidney failure or little urine | Creatinine, urea, potassium, bladder scan, renal ultrasound |\n| Jaundice or RUQ pain | Bilirubin, liver tests, lipase, RUQ ultrasound |\n| Pregnant | Serum bile acids and transaminases [7] |\n| Burrows or household itch | Skin scraping or dermoscopy |\n\n**What results mean**\n- Normal labs do not exclude anaphylaxis or an early drug eruption; both are bedside diagnoses.\n- Raised bile acids in a pregnant patient with itch mean cholestasis of pregnancy and a fetal risk [7].\n- Eosinophilia with a new drug means look for liver and kidney injury (DRESS).\n- Nothing found and the patient is well: [negative workup](#/node/prur-negative).',
    citation: [6, 7, 8],
    next: 'prur-triage',
  },
  {
    id: 'prur-negative',
    type: 'result',
    module: 2,
    title: 'Negative Workup \u2014 Observe or Discharge',
    body: '**Observe or admit**\n- Any airway, breathing or blood pressure sign, or one that has only just settled with treatment.\n- Fever, skin pain, mucosal erosions, blistering or facial edema.\n- Jaundice with fever, or abnormal liver or kidney tests that are new and unexplained.\n\n**Discharge only when**\n- Vital signs are normal and the airway is normal.\n- None of the diagnoses on the DO NOT MISS list fits.\n- Pregnant patients have a bile acid result or a named person following it.\n\n**Return precautions**\nReturn now for throat tightness, hoarseness, wheeze, fainting, repeated vomiting, fever with rash, skin pain or blisters, sores in the mouth or eyes, yellow eyes or dark urine, or reduced fetal movement.\n\n**Follow-up**\nBook a primary care recheck before the patient leaves. Itch lasting 6 weeks or more is chronic pruritus and needs a diagnostic workup [6].',
    recommendation: 'Discharge the well patient with normal vital signs, no red flag, clear return precautions and a booked recheck.',
    citation: [1, 6],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // ============================================================
  // Module 3 — Rule In / Rule Out
  // ============================================================
  {
    id: 'prur-triage',
    type: 'question',
    module: 3,
    title: 'Rule In / Rule Out — Pick the Diagnosis',
    body: 'Work the dangerous causes first, then the systemic and benign ones. For each one, use its score, test or exam to reach one of three answers: **ruled out**, **needs more testing**, or **confirmed: treat**. If it is ruled out, come back here and work the next one.',
    options: [
      { label: '🔴 Itching + airway / wheeze / GI / hypotension', description: 'Anaphylaxis prodrome', next: 'prur-anaphylaxis-entry', urgency: 'critical' },
      { label: '🔴 Fever / facial edema / mucosal or skin pain / new high-risk drug', description: 'DRESS / early SJS-TEN', next: 'prur-dress-entry', urgency: 'critical' },
      { label: 'Deep non-pitting swelling of lips / tongue / face', description: 'Angioedema', next: 'prur-angioedema-entry', urgency: 'urgent' },
      { label: 'Jaundice / dark urine / pale stools / RUQ pain', description: 'Cholestatic pruritus / biliary obstruction', next: 'prur-chole-entry', urgency: 'urgent' },
      { label: 'Wheals that come and go, no systemic signs', description: 'Acute urticaria', next: 'prur-urticaria-entry', urgency: 'routine' },
      { label: 'No rash / chronic / systemic clues (weight loss, renal, B-sx)', description: 'Whole-body cause of itch', next: 'prur-systemic-entry', urgency: 'routine' },
      { label: 'Stable: pick from the differential', description: 'Grouped by findings, with consult links', next: 'prur-ddx' },
      { label: 'None of these fit, stable: well-appearing, no red flags', description: 'Observe or discharge criteria', next: 'prur-negative' },
    ],
    citation: [2, 3, 6],
    summary: 'Most dangerous first: anaphylaxis, DRESS or SJS/TEN, angioedema, cholestasis, urticaria, whole-body cause.',
  },

  // -------------------- ANAPHYLAXIS PRODROME --------------------
  {
    id: 'prur-anaphylaxis-entry',
    type: 'question',
    module: 3,
    title: 'Anaphylaxis — Is a Second Organ System Involved?',
    body: '**Itching/urticaria with ANY second organ system involved is anaphylaxis until proven otherwise.** Apply the criteria: acute onset of skin/mucosal signs PLUS at least one of — respiratory compromise (dyspnea, wheeze, stridor, hypoxemia), reduced BP/end-organ symptoms (collapse, syncope, incontinence), or severe GI symptoms after a likely allergen. Hypotension after a known allergen alone also qualifies. **Do NOT wait for full-blown shock — early epinephrine saves lives.**',
    options: [
      { label: 'Skin/mucosal signs + airway / respiratory / BP / GI involvement', description: 'Treat as anaphylaxis NOW', next: 'prur-anaphylaxis-verdict', urgency: 'critical' },
      { label: 'Itching / hives only, no other organ system involved', description: 'Not anaphylaxis \u2014 move on', next: 'prur-anaphylaxis-excluded', urgency: 'routine' },
    ],
    citation: [2],
    summary: 'Skin + any second system = anaphylaxis; give IM epinephrine immediately, do not wait for shock.',
    safetyLevel: 'critical',
  },
  {
    id: 'prur-anaphylaxis-verdict',
    type: 'result',
    module: 3,
    title: 'Anaphylaxis — IM Epinephrine Now',
    body: 'Open [Anaphylaxis](#/tree/anaphylaxis) for the full pathway.\n\n**Next steps (do not delay):**\n- **IM epinephrine 0.3–0.5 mg (1 mg/mL) into the anterolateral thigh immediately** — repeat every 5–15 min as needed. This is the first and most important drug.\n- Position supine (or left lateral if pregnant/vomiting), high-flow O2, large-bore IV, IV fluids for hypotension.\n- Adjuncts (do NOT substitute for epinephrine): H1/H2 antihistamines for cutaneous symptoms, inhaled beta-agonist for bronchospasm; steroids do not treat the acute event.\n- **Refractory:** epinephrine infusion; glucagon if on a beta-blocker.\n- Observe for biphasic reaction; prescribe an epinephrine auto-injector and refer to allergy.',
    recommendation: 'IM epinephrine immediately + repeat PRN, O2, IV fluids; antihistamines/beta-agonist are adjuncts only; observe for biphasic and prescribe auto-injector.',
    citation: [2],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'prur-anaphylaxis-excluded',
    type: 'result',
    module: 3,
    title: 'Anaphylaxis — Ruled Out (for now)',
    body: 'Itching or hives with no airway, respiratory, GI, or hemodynamic involvement is not anaphylaxis right now. **It can evolve fast** — if any second organ system develops (throat tightness, wheeze, vomiting, lightheadedness), give IM epinephrine immediately.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Isolated hives/itch is not anaphylaxis; counsel and re-treat as anaphylaxis the moment a second system is involved.',
    citation: [2],
    next: 'prur-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- DRESS / EARLY SJS-TEN (consult gap: plain-text) --------------------
  {
    id: 'prur-dress-entry',
    type: 'question',
    module: 3,
    title: 'Severe Drug Eruption — DRESS / Early SJS-TEN',
    body: '**A new drug + fever + a spreading eruption is a red-flag combination.** DRESS: 2–8 weeks after a culprit drug (allopurinol, aromatic anticonvulsants, sulfonamides, vancomycin) with fever, facial edema, diffuse rash, lymphadenopathy, eosinophilia, and organ involvement (hepatitis, nephritis). **SJS-TEN:** skin pain/tenderness, dusky or target lesions, mucosal erosions (eyes, mouth, genitals), a positive Nikolsky sign, and skin detachment. **Skin pain, mucosal involvement, or a positive Nikolsky sign is an emergency.**',
    options: [
      { label: 'Fever + facial edema / mucosal erosions / skin pain / Nikolsky+ / organ involvement', description: 'Treat as DRESS / SJS-TEN', next: 'prur-dress-verdict', urgency: 'critical' },
      { label: 'No fever, no mucosal/skin pain, no organ signs', description: 'Severe drug eruption unlikely \u2014 move on', next: 'prur-dress-excluded', urgency: 'routine' },
    ],
    citation: [3],
    summary: 'New drug + fever + mucosal/skin pain/Nikolsky+ = DRESS/SJS-TEN; stop the drug, dermatology, supportive care.',
    safetyLevel: 'critical',
  },
  {
    id: 'prur-dress-verdict',
    type: 'result',
    module: 3,
    title: 'DRESS / SJS-TEN — Stop the Drug + Emergent Dermatology',
    body: '**Severe cutaneous adverse reaction** → full pathway: [DRESS Syndrome](#/tree/dress-syndrome). If the picture is frank SJS-TEN, open [SJS-TEN](#/tree/sjs-ten) for the full pathway.\n\n**Next steps:**\n- **Immediately STOP the suspected culprit drug** — this is the single most important intervention and improves survival.\n- **Emergent dermatology consult**; **SCORTEN** to prognosticate TEN. Involve ophthalmology, urology, and burn/ICU for extensive mucocutaneous disease.\n- **Supportive care is the backbone:** fluid/electrolyte management, temperature control, meticulous wound/skin care, infection surveillance, and analgesia — burn-unit-level care for extensive detachment.\n- **DRESS:** check CBC (eosinophilia), LFTs, renal function; systemic steroids are commonly used for organ involvement (specialist-guided).\n- Screen for organ involvement and complications; document the culprit and add a drug allergy.\n- Systemic steroids need a slow 3–6-month taper (Brüggen 2024 Delphi consensus; cited in the linked consult); DRESS flares as the dose drops — see [DRESS steroid taper](#/tree/dress-syndrome/node/dress-severe).',
    recommendation: 'Stop the culprit drug now, emergent dermatology, SCORTEN + supportive burn-level care; steroids for DRESS organ involvement (specialist-guided).',
    citation: [3],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'prur-dress-excluded',
    type: 'result',
    module: 3,
    title: 'Severe Drug Eruption — Unlikely',
    body: 'No fever, no mucosal involvement, no skin pain/Nikolsky sign, and no organ dysfunction makes DRESS/SJS-TEN unlikely right now. **These can evolve over days** — if a patient on a new high-risk drug develops fever, facial swelling, mucosal erosions, or skin pain, stop the drug and escalate immediately.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Severe drug eruption unlikely without systemic/mucosal signs; give strict return precautions to anyone on a new high-risk drug.',
    citation: [3],
    next: 'prur-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- ANGIOEDEMA --------------------
  {
    id: 'prur-angioedema-entry',
    type: 'question',
    module: 3,
    title: 'Angioedema — Airway + Mechanism',
    body: '**Angioedema is deep dermal/subcutaneous swelling — lips, tongue, face, larynx — and threatens the airway.** Distinguish the mechanisms: **histaminergic/allergic** (itchy, urticarial, responds to epinephrine/antihistamines/steroids) vs **bradykinin-mediated** (ACE-inhibitor–induced or hereditary/C1-inhibitor deficiency — NOT itchy, often no hives, poorly responsive to the allergic cocktail). The key ED question is **is the airway involved or at risk?**',
    options: [
      { label: 'Tongue / floor-of-mouth / laryngeal swelling, voice change, stridor', description: 'Airway threat \u2014 secure it', next: 'prur-angioedema-verdict', urgency: 'critical' },
      { label: 'Lip / facial swelling only, airway clearly protected', description: 'Treat by mechanism, observe', next: 'prur-angioedema-verdict', urgency: 'urgent' },
      { label: 'No deep swelling \u2014 only superficial wheals', description: 'Not angioedema \u2014 move on', next: 'prur-angioedema-excluded', urgency: 'routine' },
    ],
    citation: [4],
    summary: 'Angioedema = airway assessment first; separate histaminergic (treat allergic) from bradykinin (ACE-I/HAE) pathways.',
    safetyLevel: 'critical',
  },
  {
    id: 'prur-angioedema-verdict',
    type: 'result',
    module: 3,
    title: 'Angioedema — Airway First, Then Treat by Mechanism',
    body: 'Open [Angioedema](#/tree/angioedema) for the full pathway.\n\n**Next steps:**\n- **Airway is priority one.** Tongue/laryngeal involvement, voice change, or stridor → prepare for early, controlled intubation (awake/fiberoptic) with a double set-up and surgical airway backup. Do not wait for total obstruction.\n- **Histaminergic/allergic angioedema (itchy, hives):** treat like anaphylaxis — IM epinephrine, antihistamines, steroids.\n- **ACE-inhibitor / hereditary (bradykinin, not itchy):** stop the ACE inhibitor permanently; the allergic cocktail often fails. HAE/C1-INH targeted therapies (C1-inhibitor concentrate, icatibant) where available; supportive airway care.\n- Observe; disposition by airway risk and response.',
    recommendation: 'Secure the airway early if involved; treat histaminergic angioedema like anaphylaxis; stop ACE-I for bradykinin type and use HAE-directed therapy when applicable.',
    citation: [4],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'prur-angioedema-excluded',
    type: 'result',
    module: 3,
    title: 'Angioedema — Ruled Out',
    body: 'Only superficial itchy wheals without deep lip/tongue/facial/laryngeal swelling — this is urticaria, not angioedema. Reassess the airway if deep swelling develops.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'No deep swelling → angioedema excluded; assess for urticaria and re-check the airway if deep swelling appears.',
    citation: [4],
    next: 'prur-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- CHOLESTATIC PRURITUS / BILIARY OBSTRUCTION --------------------
  {
    id: 'prur-chole-entry',
    type: 'question',
    module: 3,
    title: 'Cholestatic Pruritus — Obstruction + Infection',
    body: '**Itching with jaundice, dark urine, or pale stools points to cholestasis** — bile acids deposited in the skin. The ED job is to find **obstruction** (stone, stricture, mass) and rule out **ascending cholangitis**: Charcot triad (RUQ pain, fever, jaundice) ± Reynolds pentad (+ hypotension, confusion). **Cholangitis is a septic emergency.** Also consider cholestasis of pregnancy in a pregnant patient (fetal risk).',
    options: [
      { label: 'Jaundice + fever + RUQ pain (\u00B1 hypotension/confusion)', description: 'Cholangitis \u2014 septic emergency', next: 'prur-chole-verdict', urgency: 'critical' },
      { label: 'Cholestasis signs, no fever/sepsis (obstruction or pregnancy)', description: 'Work up obstruction / OB', next: 'prur-chole-verdict', urgency: 'urgent' },
      { label: 'No jaundice / normal LFTs / no cholestasis', description: 'Cholestatic itch unlikely \u2014 move on', next: 'prur-chole-excluded', urgency: 'routine' },
    ],
    citation: [5, 7],
    summary: 'Cholestatic itch → find obstruction + rule out cholangitis (Charcot/Reynolds); pregnancy cholestasis carries fetal risk.',
    safetyLevel: 'warning',
  },
  {
    id: 'prur-chole-verdict',
    type: 'result',
    module: 3,
    title: 'Cholestasis — Image the Biliary Tree + Treat Infection',
    body: 'Open [Acute Jaundice](#/tree/acute-jaundice-hub) for the full workup of the jaundiced patient. Stones: [Choledocholithiasis](#/tree/gallbladder/node/gb-choledocholithiasis). Sepsis with jaundice: [Cholangitis](#/tree/gallbladder/node/gb-cholangitis-assess). No dilated duct: [Intrahepatic cholestasis](#/tree/hepatitis/node/hep-intrahepatic).\n\n**Next steps:**\n- **RUQ ultrasound** first (ductal dilation, stones); CT/MRCP as indicated.\n- **Cholangitis (Charcot/Reynolds):** this is a septic emergency — resuscitate on the [Sepsis](#/tree/sepsis) pathway (IV fluids, blood cultures, lactate; qSOFA in the toolbar), **broad-spectrum antibiotics**, and **urgent biliary decompression (ERCP)**. Consult GI/surgery early.\n- **LFTs, bilirubin, GGT/ALP** to confirm the cholestatic pattern; lipase if pain.\n- **Symptomatic itch relief for cholestasis:** bile-acid sequestrant (cholestyramine) only if the obstruction is partial and bile still reaches the intestine; it is contraindicated in complete biliary obstruction. Treat the underlying obstruction definitively.\n- **Pregnant + cholestasis:** intrahepatic cholestasis of pregnancy carries fetal risk — check bile acids and involve OB. Ursodeoxycholic acid is the first-line treatment for maternal symptoms [7]. [Pregnancy Itch & Liver Disease](#/tree/pregnancy-liver-disease).',
    recommendation: 'RUQ US + LFTs; cholangitis → sepsis resuscitation + broad-spectrum abx + urgent ERCP; cholestyramine for itch; OB involvement if pregnant.',
    citation: [5, 7],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'prur-chole-excluded',
    type: 'result',
    module: 3,
    title: 'Cholestatic Itch — Unlikely',
    body: 'No jaundice, normal LFTs, and no cholestatic features make biliary obstruction an unlikely driver of the itch. Keep it on the list if the picture changes (new jaundice, dark urine, RUQ pain).\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Cholestasis unlikely with normal LFTs/no jaundice; revisit if jaundice or RUQ symptoms develop.',
    citation: [5],
    next: 'prur-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- ACUTE URTICARIA --------------------
  {
    id: 'prur-urticaria-entry',
    type: 'question',
    module: 3,
    title: 'Acute Urticaria — Isolated vs Systemic',
    body: '**Acute urticaria = transient, migratory, intensely itchy wheals**, each individual lesion lasting <24 h and blanching, with no scarring. Most is idiopathic or post-viral; triggers include foods, drugs, and infections. **The essential safety check is that there is NO systemic involvement** (no airway/GI/BP signs — that would be anaphylaxis) and **no angioedema or drug-eruption red flags.**',
    options: [
      { label: 'Isolated itchy wheals, no systemic signs, no red flags', description: 'Treat as simple urticaria', next: 'prur-urticaria-verdict', urgency: 'routine' },
      { label: 'Individual lesions >24 h / painful / bruise-like / systemic', description: 'Not simple urticaria \u2014 reassess', next: 'prur-urticaria-excluded', urgency: 'urgent' },
    ],
    citation: [1],
    summary: 'Simple urticaria = migratory itchy wheals <24 h, no systemic signs; fixed/painful lesions → reconsider vasculitis/drug eruption.',
  },
  {
    id: 'prur-urticaria-verdict',
    type: 'result',
    module: 3,
    title: 'Acute Urticaria — Antihistamines + Trigger Avoidance',
    body: '**Simple acute urticaria.** Full pathway: [Acute Urticaria](#/tree/urticaria).\n\n- **Second-generation H1 antihistamines are first-line** (e.g., cetirizine, loratadine, fexofenadine), up-dosed as needed; add an H2 blocker for incomplete response.\n- A short steroid course for severe or refractory flares (limited evidence, use judiciously).\n- **Identify and remove triggers** (new drugs, foods, infections); most acute urticaria is self-limited.\n- **Strict return precautions:** any throat tightness, wheeze, vomiting, or lightheadedness → treat as anaphylaxis and return/call EMS.\n- Refer to allergy/dermatology if lesions persist >6 weeks (chronic urticaria).',
    recommendation: '2nd-gen H1 antihistamines first-line (± H2), short steroid for severe flares, remove triggers, anaphylaxis return precautions.',
    citation: [1],
    next: 'prur-disposition',
    confidence: 'recommended',
  },
  {
    id: 'prur-urticaria-excluded',
    type: 'result',
    module: 3,
    title: 'Not Simple Urticaria — Reassess',
    body: 'Fixed lesions lasting >24 h, painful or burning wheals, bruise-like/residual pigmentation, or any systemic feature argue against simple urticaria — consider **urticarial vasculitis** ([Urticaria](#/tree/urticaria)), a **drug eruption**, or an evolving systemic process. Go back and work up DRESS/SJS-TEN and anaphylaxis, and consider dermatology.\n\nGo back to Rule In / Rule Out and work the next diagnosis.',
    recommendation: 'Fixed/painful/bruising lesions are not simple urticaria — reconsider vasculitis/drug eruption and screen again for anaphylaxis and severe drug eruption.',
    citation: [1],
    next: 'prur-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- SYSTEMIC-DRIVER ITCH (consult gap: plain-text) --------------------
  {
    id: 'prur-systemic-entry',
    type: 'question',
    module: 3,
    title: 'Itch Without a Rash — Whole-Body Cause',
    body: '**Generalized itch with little or no primary rash points to a whole-body cause.** Key categories: **renal** (uremic pruritus in CKD/dialysis), **hepatic/cholestatic** (already screened), **hematologic/malignancy** (polycythemia vera — itch after a hot shower; Hodgkin lymphoma with B-symptoms — weight loss, night sweats, fever), **endocrine** (thyroid disease, diabetes), **drug-induced** (opioids), and **pregnancy** (cholestasis, PUPPP). Look for **B-symptoms and clues of organ disease.**',
    options: [
      { label: 'Systemic clues: CKD, weight loss, night sweats, aquagenic itch, B-sx', description: 'Work up the systemic cause', next: 'prur-systemic-verdict', urgency: 'urgent' },
      { label: 'No systemic clues \u2014 likely dermatologic / xerosis', description: 'Treat symptomatically', next: 'prur-systemic-excluded', urgency: 'routine' },
    ],
    citation: [6],
    summary: 'Itch without rash → check kidney, liver, blood and thyroid causes; aquagenic itch + B-sx are red flags.',
  },
  {
    id: 'prur-systemic-verdict',
    type: 'result',
    module: 3,
    title: 'Itch From a Whole-Body Cause — Targeted Workup + Referral',
    body: '**Systemic pruritus.** If a hematologic malignancy is suspected, [Oncological Emergencies](#/tree/oncological-emergencies) covers acute complications. Related consults: [Uremia](#/tree/hd-emergencies/node/hd-uremia-main), [Acute Kidney Injury](#/tree/acute-kidney-injury), [Thyroid](#/tree/thyroid), [Intrahepatic cholestasis](#/tree/hepatitis/node/hep-intrahepatic).\n\n**Screening labs when itch has no rash:** ferritin, ESR, CRP [6], CBC with differential (eosinophilia, polycythemia — high Hgb/Hct suggests PV), renal function (uremic itch), LFTs (cholestasis), TSH, glucose/HbA1c, and — if B-symptoms/lymphadenopathy — LDH and imaging for lymphoma.\n\n- **Uremic pruritus:** optimize dialysis; symptomatic agents (gabapentinoids, topical emollients, UVB) via nephrology.\n- **Polycythemia vera / lymphoma:** refer to hematology-oncology; aquagenic pruritus + high Hct or B-symptoms is a red flag.\n- Manage the underlying disease; symptomatic relief with emollients and antihistamines is adjunctive.',
    recommendation: 'No-rash itch → CBC/renal/LFT/TSH/glucose ± LDH+imaging for B-sx; treat the cause (renal, PV/lymphoma, endocrine) and refer.',
    citation: [6],
    next: 'prur-disposition',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'prur-systemic-excluded',
    type: 'result',
    module: 3,
    title: 'Likely Dermatologic / Xerosis',
    body: 'No systemic clues and no primary lesions point to a dermatologic cause — most commonly **xerosis (dry skin)**, especially in older adults and in dry/cold climates, or a low-grade dermatitis ([Eczema](#/tree/eczema-contact-dermatitis)) or [scabies](#/tree/scabies-lice). Treat symptomatically and refer to dermatology if it persists.\n\nProceed to disposition.',
    recommendation: 'Likely xerosis/dermatitis — emollients, gentle skin care, antihistamines for symptom relief, dermatology referral if persistent.',
    citation: [6],
    next: 'prur-disposition',
    confidence: 'recommended',
  },

  // ============================================================
  // Module 4 — Initial Bundle / Reassess
  // ============================================================
  {
    id: 'prur-rescue',
    type: 'info',
    module: 4,
    title: 'Initial Bundle',
    body: '**The generalized-pruritus work-up bundle (scale to acuity):**\n- **Screen for the emergencies first:** airway/hemodynamic check (anaphylaxis), a full skin AND mucous-membrane exam (drug eruption, Nikolsky), and a medication reconciliation for new drugs in the last 2–8 weeks.\n- **Vitals + qSOFA** if febrile/toxic (DRESS, cholangitis, sepsis).\n- **Targeted labs for itch without rash:** CBC with differential, renal function, LFTs/bilirubin, TSH, glucose; add LDH + imaging if B-symptoms.\n- **Symptom relief that does not mask danger:** second-generation antihistamines and emollients; give epinephrine (not just antihistamines) the moment anaphylaxis criteria are met.\n- Document the suspected culprit drug and add an allergy where relevant.',
    citation: [2, 3, 6],
    next: 'prur-reassess',
  },
  {
    id: 'prur-reassess',
    type: 'question',
    module: 4,
    title: 'Reassess After the Bundle',
    body: 'After the emergency screen, skin/mucosal exam, and initial labs — where does the patient stand?',
    options: [
      { label: 'Anaphylaxis / DRESS-SJS-TEN / airway angioedema / cholangitis', description: 'Escalate: treat + admit', next: 'prur-imaging', urgency: 'critical' },
      { label: 'Stable, cause identified, benign or treatable', description: 'Move to disposition', next: 'prur-disposition', urgency: 'routine' },
    ],
    citation: [2, 3, 5],
    summary: 'Anaphylaxis/severe drug eruption/airway angioedema/cholangitis → escalate + admit; stable + diagnosed → disposition.',
  },

  // ============================================================
  // Module 5 — Imaging / Labs
  // ============================================================
  {
    id: 'prur-imaging',
    type: 'info',
    module: 5,
    title: 'Imaging / Labs',
    body: '**Match the study to the question:**\n- **RUQ ultrasound / MRCP** — cholestatic pruritus with jaundice (ductal dilation, stones, mass); the key study for suspected biliary obstruction/cholangitis.\n- **CBC with differential** — eosinophilia (DRESS), polycythemia (PV), cytopenias (lymphoma/hematologic disease).\n- **Renal/hepatic panels, TSH, glucose** — itch from a whole-body cause, without a rash.\n- **LDH + CT chest/abdomen/pelvis** — B-symptoms/lymphadenopathy suggesting lymphoma (usually outpatient unless a mass causes an oncologic emergency).\n- **Skin biopsy** — dermatology-directed for an atypical or severe eruption; not an ED study.\n- Imaging is generally NOT needed for simple acute urticaria or clear xerosis.',
    citation: [5, 6],
    next: 'prur-disposition',
  },

  // ============================================================
  // Module 6 — Disposition
  // ============================================================
  {
    id: 'prur-disposition',
    type: 'question',
    module: 6,
    title: 'Disposition',
    body: 'Where does this patient go?',
    options: [
      { label: 'Anaphylaxis / DRESS-SJS-TEN / airway angioedema / cholangitis', description: 'Admit (ICU/burn as needed)', next: 'prur-dispo-admit', urgency: 'critical' },
      { label: 'Treated but needs monitoring / biphasic-risk / borderline', description: 'Observe in the ED', next: 'prur-dispo-observe', urgency: 'urgent' },
      { label: 'Simple urticaria / xerosis / benign systemic itch', description: 'Discharge with follow-up', next: 'prur-dispo-discharge', urgency: 'routine' },
    ],
    citation: [2, 3, 5],
    summary: 'Admit the emergencies (ICU/burn as needed); observe biphasic-risk/borderline; discharge benign with follow-up.',
  },
  {
    id: 'prur-dispo-admit',
    type: 'result',
    module: 6,
    title: 'Admit',
    body: '**Admit** the dangerous causes.\n\n- **Refractory anaphylaxis** → ICU (epinephrine infusion, airway).\n- **DRESS / SJS-TEN** → dermatology + burn unit/ICU for extensive disease; stop the culprit drug, supportive care, specialist co-management.\n- **Airway angioedema** → monitored/ICU setting until swelling resolves; HAE-directed therapy as needed.\n- **Cholangitis** → admit for antibiotics + urgent ERCP/biliary decompression; ICU if septic shock.\n- Ongoing resuscitation, specialty involvement, and monitoring appropriate to the diagnosis.',
    recommendation: 'Admit anaphylaxis/DRESS-SJS-TEN/airway angioedema/cholangitis to the appropriate level (ICU/burn); stop culprit drugs, involve specialists.',
    citation: [2, 3, 5],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'prur-dispo-observe',
    type: 'result',
    module: 6,
    title: 'Observe in the ED',
    body: '**Observation** for the borderline patient — e.g., treated anaphylaxis watched for a biphasic reaction, resolving allergic angioedema, or an uncertain evolving eruption.\n\n- Serial airway/vital checks; repeat exam if the picture changes.\n- Ensure symptoms are controlled and the airway is stable before discharge; specialist input if uncertain.\n- Provide a prescription (auto-injector after anaphylaxis) and explicit return precautions before disposition.',
    recommendation: 'Short ED observation for biphasic/airway risk with serial checks, then discharge with an auto-injector + return precautions or admit.',
    citation: [2],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'prur-dispo-discharge',
    type: 'result',
    module: 6,
    title: 'Discharge',
    body: '**Discharge** the well patient with a clear plan.\n\n- **Simple urticaria:** scheduled 2nd-gen antihistamines, trigger avoidance, allergy/derm referral if >6 weeks; **anaphylaxis return precautions**.\n- **Xerosis/dermatitis:** emollients, gentle skin care, dermatology follow-up if persistent.\n- **Benign systemic itch:** outpatient workup of the identified cause (renal, hepatic, endocrine, heme) with the appropriate specialist.\n- Written return precautions and a named follow-up; explicit red-flag counseling (airway symptoms, fever + rash, jaundice, skin pain/blistering → return immediately).',
    recommendation: 'Discharge benign/treated patients with symptom control, outpatient workup of the cause, specialist referral, and explicit airway/severe-eruption return precautions.',
    citation: [1, 2, 6],
    next: 'prur-negative',
    confidence: 'recommended',
  },
];

export const GENERALIZED_PRURITUS_HUB_CRITICAL_ACTIONS = [
  { text: 'Sick Check first — itching can be an anaphylaxis prodrome, a severe drug eruption, or cholestasis/cholangitis', nodeId: 'prur-start' },
  { text: 'Skin/mucosal signs + any second organ system → anaphylaxis: IM epinephrine now, do not wait for shock', nodeId: 'prur-anaphylaxis-entry' },
  { text: 'New drug + fever + facial edema / mucosal erosions / skin pain / Nikolsky+ → DRESS/SJS-TEN: stop the drug + emergent dermatology', nodeId: 'prur-dress-entry' },
  { text: 'Jaundice + fever + RUQ pain → cholangitis: sepsis resuscitation + broad-spectrum abx + urgent ERCP', nodeId: 'prur-chole-entry' },
];

export const GENERALIZED_PRURITUS_HUB_CITATIONS: Citation[] = [
  { num: 1, text: 'Zuberbier T, Abdul Latiff AH, Abuzakouk M, et al. The international EAACI/GA²LEN/EuroGuiDerm/APAAACI guideline for the definition, classification, diagnosis, and management of urticaria. Allergy. 2022;77(3):734-766. doi:10.1111/all.15090. PMID: 34536239.' },
  { num: 2, text: 'Shaker MS, Wallace DV, Golden DBK, et al. Anaphylaxis\u20142020 Practice Parameter Update. J Allergy Clin Immunol. 2020;145(4):1082-1123; Cardona V, et al. World Allergy Organization Anaphylaxis Guidance 2020. World Allergy Organ J. 2020;13(10):100472.' },
  { num: 3, text: 'Kardaun SH, et al. DRESS syndrome (RegiSCAR). Br J Dermatol. 2013;169(5):1071-1080; Schneider JA, Cohen PR. Stevens-Johnson Syndrome and Toxic Epidermal Necrolysis: A Concise Review. Adv Ther. 2017;34(6):1235-1244.' },
  { num: 4, text: 'Cicardi M, et al. Classification, diagnosis, and approach to treatment for angioedema: consensus report. Allergy. 2014;69(5):602-616; Bernstein JA, Cremonesi P, Hoffmann TK, Hollingsworth J. Angioedema in the emergency department: a practical guide to differential diagnosis and management. Int J Emerg Med. 2017;10:15. doi:10.1186/s12245-017-0141-z. PMID: 28405953; Sinert R, Levy P, Bernstein JA, et al. Randomized Trial of Icatibant for Angiotensin-Converting Enzyme Inhibitor-Induced Upper Airway Angioedema. J Allergy Clin Immunol Pract. 2017;5(5):1402-1409.e3. doi:10.1016/j.jaip.2017.03.003. PMID: 28552382.' },
  { num: 5, text: 'Kiriyama S, Kozaka K, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholangitis. J Hepatobiliary Pancreat Sci. 2018;25(1):17-30. doi:10.1002/jhbp.512. PMID: 29032610; European Association for the Study of the Liver. EASL Clinical Practice Guidelines: management of cholestatic liver diseases. J Hepatol. 2009;51(2):237-267. doi:10.1016/j.jhep.2009.04.009. PMID: 19501929.' },
  { num: 6, text: 'European S2k Guideline on Chronic Pruritus. Acta Derm Venereol. 2025;105:adv44220. doi:10.2340/actadv.v105.44220. PMID: 40843597.' },
  { num: 7, text: 'Society for Maternal-Fetal Medicine Consult Series #53: Intrahepatic cholestasis of pregnancy. Am J Obstet Gynecol. 2021;224(2):B2-B9. doi:10.1016/j.ajog.2020.11.002. PMID: 33197417.' },
  { num: 8, text: 'Hindman NM, Arif-Tiwari H, Kamel IR, et al. ACR Appropriateness Criteria Jaundice. J Am Coll Radiol. 2019;16(5S):S126-S140. PMID: 31054739.' },
];

export const GENERALIZED_PRURITUS_HUB_NODE_COUNT = GENERALIZED_PRURITUS_HUB_NODES.length;

export const GENERALIZED_PRURITUS_HUB_MODULE_LABELS = [
  'Sick Check',
  'Ask & Workup',
  'Rule In / Rule Out',
  'Initial Bundle / Reassess',
  'Imaging / Labs',
  'Disposition',
];
