// MedKitt — Wide Complex Tachycardia (WCT)
// Diagnostic differentiation: VT vs SVT with aberrancy
// 6 modules: Initial Assessment → Stability → Diagnostic Criteria → Algorithms → Treatment → Disposition
// ~28 nodes total.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const WIDE_COMPLEX_TACHYCARDIA_CRITICAL_ACTIONS = [
  { text: 'Wide & regular = VT until proven otherwise (80% baseline, 98% if prior MI)', nodeId: 'wct-start' },
  { text: 'Unstable WCT: synchronized cardioversion 100J → 200J → 360J', nodeId: 'wct-unstable-tx' },
  { text: 'Stable VT: procainamide 20-50 mg/min (superior to amiodarone per PROCAMIO)', nodeId: 'wct-stable-vt-tx' },
  { text: 'Wide-for-rate or wide+slow QRS: suspect sodium channel blockade — bicarbonate, NOT procainamide', nodeId: 'wct-na-screen' },
  { text: 'Before procainamide: rule out sodium channel blocker exposure (TCA, cocaine, flecainide, diphenhydramine)', nodeId: 'wct-procainamide-gate' },
  { text: 'Sodium channel blockade: NaHCO3 50-150 mEq IV push, repeat q3-5min. Hard stops pH 7.55, Na 155', nodeId: 'wct-na-treatment' },
  { text: 'Torsades (polymorphic + long QT): magnesium 2g IV then infusion — NOT amiodarone', nodeId: 'wct-torsades' },
  { text: 'Irregular WCT: may be AFib + WPW — AV nodal blockers CONTRAINDICATED', nodeId: 'wct-irregular' },
  { text: 'When in doubt, treat as VT — safe even if SVT; AV nodal blockers may kill VT patient', nodeId: 'wct-doubt' },
];

export const WIDE_COMPLEX_TACHYCARDIA_NODES: DecisionNode[] = [

  // =====================================================================
  // MODULE 1: INITIAL ASSESSMENT
  // =====================================================================

  {
    id: 'wct-start',
    type: 'info',
    module: 1,
    title: 'Wide Complex Tachycardia',
    body: '[WCT Decision Summary](#/info/wct-summary)\n\n**Definition:** QRS >120ms + rate >100 bpm\n\n**The Golden Rule:**\n**Wide + regular = VT until proven otherwise**\n\n**Pre-test probability of VT:**\n• Baseline WCT: 80% VT\n• Age >35: 85% VT\n• Structural heart disease: >90% VT\n• History of MI: 98% VT\n\n⚠️ **Hemodynamic stability does NOT differentiate VT from SVT** — stable VT is common and does NOT rule out VT.',
    citation: [1, 2, 8],
    next: 'wct-na-screen',

    summary: 'WCT = QRS >120ms + rate >100. 80% is VT baseline, 98% if prior MI. Stability does NOT differentiate.',
    skippable: true,
  },

  {
    id: 'wct-na-screen',
    type: 'question',
    module: 1,
    title: 'Sodium Channel Blockade Screen',
    body: '**Look at the tracing before you decide what this is.** This screen is intentionally placed ahead of everything else, because the single most dangerous error in wide complex tachycardia is giving procainamide to a patient who is already sodium-channel blocked by a drug. Procainamide is itself a sodium channel blocker.\n\nYou do NOT need to suspect poisoning to answer this. Answer from the ECG in your hand.\n\n**Is ANY of the following present?**\n\n• **QRS ≥160 ms with a rate under 130 bpm** — wide out of proportion to the rate. True ventricular tachycardia (VT) this wide is usually faster.\n• **QRS ≥120 ms with a rate UNDER 100 bpm** — wide and slow. This is not a reassuring rhythm; see below.\n• **A terminal R wave in lead aVR ≥3 mm**, or an R/S ratio in aVR >0.7\n• **A P wave in front of every QRS** — the ventricle is not driving this, so it is not VT\n• **An earlier ECG on this patient was narrow** and the QRS has widened since\n• **Any toxicologic context** — overdose history, pill bottles, an anticholinergic toxidrome (dry, hot, flushed, dilated pupils, confused), a seizure, cocaine or other stimulant use, or an unexplained metabolic acidosis\n\n🚨 **Wide AND slow is worse, not better.** A wide QRS with a rate under 100 after a sodium channel blocker exposure is a pre-terminal rhythm, not a rhythm that is settling down. Poisoned conduction slows toward asystole. Escalate — do not observe.',
    options: [
      { label: 'Yes — one or more present', description: 'Work through the sodium channel blockade criteria before any antiarrhythmic', next: 'wct-sodium-blocker', urgency: 'critical' },
      { label: 'No — none of these', description: 'Continue to the standard pathway', next: 'wct-special-check' },
    ],
    citation: [12, 13, 14, 16, 21],
    summary: 'Objective ECG screen for sodium channel blockade BEFORE any antiarrhythmic — wide-for-rate, wide+slow, aVR findings, P waves, tox context.',
    safetyLevel: 'critical',
  },

  {
    id: 'wct-special-check',
    type: 'question',
    module: 1,
    title: 'Special Population Screen',
    body: 'Is this a toxicologic or metabolic cause?\n\n**Suspect if:**\n• Known overdose (TCA, diphenhydramine, cocaine, flecainide)\n• Peaked T waves (hyperkalemia)\n• Known WPW + irregular rhythm\n• QRS widening from baseline',
    options: [
      { label: 'Yes — toxicologic/metabolic', description: 'Sodium channel blocker, hyperkalemia, or WPW', next: 'wct-special-branch' },
      { label: 'No — standard WCT', description: 'Proceed with hemodynamic assessment', next: 'wct-stability' },
    ],

    summary: 'Screen for special populations: sodium channel blocker OD, hyperkalemia, WPW — different treatment',
  },

  {
    id: 'wct-special-branch',
    type: 'question',
    module: 1,
    title: 'Which Special Population?',
    body: 'Select the suspected etiology:',
    options: [
      { label: 'Sodium channel blocker toxicity', description: 'TCA, cocaine, diphenhydramine, flecainide, carbamazepine, antimalarials', next: 'wct-sodium-blocker', urgency: 'critical' },
      { label: 'Hyperkalemia', description: 'Peaked T waves, sine wave, renal failure', next: 'wct-hyperkalemia' },
      { label: 'WPW + AFib (irregular WCT)', description: 'Pre-excitation with atrial fibrillation', next: 'wct-wpw-afib' },
    ],

    summary: 'Branch based on suspected special population: sodium channel blocker, hyperK, or WPW+AFib',
  },

  {
    id: 'wct-sodium-blocker',
    type: 'info',
    module: 1,
    title: 'Sodium Channel Blockade — Diagnostic Criteria',
    body: '**What you are looking for:** a wide complex tachycardia caused by a drug blocking the cardiac fast sodium channel, rather than by a ventricular focus. The distinction matters because it flips the treatment to its opposite.\n\n---\n\n### The drugs that do this\n\nThe American Heart Association 2023 poisoning update names these sodium channel blockers:\n\n• **Tricyclic and tetracyclic antidepressants (TCAs)** — amitriptyline, amoxapine, clomipramine, desipramine, doxepin, imipramine, maprotiline, nortriptyline, protriptyline, trimipramine\n• **Antiarrhythmics** — flecainide, propafenone, quinidine\n• **Anticonvulsants** — carbamazepine, lamotrigine, lacosamide, topiramate, zonisamide\n• **Antimalarials** — chloroquine, hydroxychloroquine, quinine\n• **Others** — cocaine, diphenhydramine, venlafaxine, thioridazine, yew (*Taxus* species)\n\nAlso consider **local anesthetics** in overdose (bupivacaine, ropivacaine) — these have a distinct antidote, covered later in this pathway.\n\n---\n\n### ECG criteria, and how good each one actually is\n\n**Terminal R wave in lead aVR ≥3 mm** — the final upward deflection in aVR, three small boxes tall or more.\nIn tricyclic overdose: **81% sensitive, 73% specific.** At ≥5 mm it becomes 97% specific but only 50% sensitive. This was the only variable to survive multivariable regression in the derivation study.\n\n**R/S ratio in aVR >0.7** — R wave height divided by S wave depth in aVR.\n**75% sensitive.** Odds ratio 16 for serious arrhythmia across psychotropic overdose (14.5 in the tricyclic-only subset). A ratio at or below 0.7 carries a negative predictive value around **95%** — the best rule-out available here — but that still leaves roughly 1 in 20, and the positive predictive value is only 41%.\n\n**QRS width** — the classic teaching is that QRS ≥100 ms predicts seizures and ≥160 ms predicts ventricular arrhythmia.\n⚠️ **Treat those thresholds with real suspicion.** In a case-control comparison, QRS ≥100 ms appeared in 82% of psychotropic-overdose patients who went on to a serious arrhythmia — but also in **76% of those who did not**. QRS ≥160 ms was only **13% sensitive**. The authors concluded that using either cutoff to predict arrhythmia "is not supported by our study." A pooled meta-analysis of 18 studies reached the same verdict: the ECG and the serum drug level both perform poorly.\n\n**The number that actually matters is the change from this patient\'s own baseline.** A QRS that has widened from a previously narrow tracing is acquired blockade, not a pre-existing bundle branch block.\n\n**Wide out of proportion to the rate** — QRS ≥160 ms at a rate under 130 bpm. Not a formally validated criterion, but a well-described pattern: poisoned conduction is wide *and* slow, whereas ventricular tachycardia wide enough to look like this is usually fast.\n\n**Flecainide specifically:** in a systematic review of 22 published toxic ECGs, deaths occurred only in patients with QRS >200 ms. Flecainide toxicity readily masquerades as ventricular tachycardia, with a bizarre bundle branch block pattern and sometimes a northwest axis. The tip-off is a heart rate out of proportion to how unwell the patient looks. (Published cases only — this is not an incidence estimate.)\n\n---\n\n### 🛑 Why the standard wide complex algorithms will not rescue you here\n\nThe Brugada and Vereckei algorithms were derived in patients whose rhythm diagnosis was proven by electrophysiology study — a population that structurally excludes poisoned patients. **Neither has ever been tested in overdose.** Even within their own population, a head-to-head comparison of five published methods found positive likelihood ratios of only **1.56 to 3.46**. Do not let an "SVT" answer from these algorithms talk you out of a poisoning.\n\n→ Full toxidrome protocol: [TCA Toxidrome](#/tree/tca-toxidrome)',
    citation: [12, 13, 14, 15, 16, 21, 22],
    calculatorLinks: [{ id: 'wct-na-blockade', label: 'Sodium Channel Blockade Pattern' }],
    next: 'wct-na-decision',

    summary: 'Criteria for drug-induced sodium channel blockade: aVR R ≥3mm (81%/73%), R/S >0.7 (NPV 95%), QRS change from baseline. Brugada/Vereckei never validated in poisoning.',
    safetyLevel: 'critical',
  },

  {
    id: 'wct-na-decision',
    type: 'question',
    module: 1,
    title: 'Sodium Channel Blockade — Your Read',
    body: 'Having worked through the criteria, how does this rhythm read?\n\n**If you are genuinely torn, choose "Cannot exclude it."** The two errors are not equal:\n\n• **Sodium bicarbonate given to a ventricular tachycardia patient** — a monitored, reversible sodium and pH load.\n• **Procainamide given to a poisoned patient** — stacks a second sodium channel blockade onto a conduction system that is already failing.\n\nA QRS that narrows after bicarbonate is itself diagnostic, and it is a far safer diagnostic test than committing to procainamide.',
    options: [
      { label: 'Likely sodium channel blockade', description: 'aVR findings, exposure history, or wide-for-rate pattern', next: 'wct-na-treatment', urgency: 'critical' },
      { label: 'Cannot exclude it', description: 'Some features present — default to bicarbonate', next: 'wct-na-treatment', urgency: 'critical' },
      { label: 'Looks like one of the mimics', description: 'Hyperkalemia, hypothermia, or pre-excited atrial fibrillation', next: 'wct-na-mimics', urgency: 'urgent' },
      { label: 'Unlikely — return to standard pathway', description: 'No aVR findings, no exposure, no width/rate mismatch', next: 'wct-special-check' },
    ],
    citation: [14, 16],
    summary: 'Break ties toward bicarbonate: bicarb in VT is reversible, procainamide in poisoning stacks a second blockade.',
    safetyLevel: 'critical',
  },

  {
    id: 'wct-na-treatment',
    type: 'info',
    module: 1,
    title: 'Sodium Channel Blockade — Treatment',
    body: '🛑 **DO NOT GIVE PROCAINAMIDE.** It is a Vaughan-Williams class Ia sodium channel blocker. Giving it here adds a second blockade to a conduction system already poisoned by the first.\n\n🛑 **DO NOT GIVE AMIODARONE.** It carries sodium channel blocking activity alongside its other effects.\n\n---\n\n### Sodium bicarbonate — the treatment\n\n**Bolus:** [Sodium Bicarbonate](#/drug/sodium-bicarbonate/tca toxicity) **50–150 mEq intravenous push** in an adult; **1–3 mEq/kg** in a child.\n**Repeat every 3–5 minutes** while the QRS remains wide or the patient remains unstable.\n\n**Infusion:** 150 mEq of sodium bicarbonate in 1 litre of D5W, run at **1–3 mL/kg/hour**. Add 20–40 mEq of potassium chloride per litre — alkalinization drives potassium into cells, so the hypokalemia is expected, not incidental.\n\n**How it works — both halves of the molecule matter.** Alkalinization reduces drug binding at the sodium channel, and the sodium load raises the electrochemical gradient across it. Laboratory work in cardiac Purkinje fibres shows the balance varies by drug: for imipramine the effect was attributable entirely to alkalinization, for flecainide and mexiletine both alkalinization and the sodium load contributed, and for disopyramide bicarbonate did not help at all. Note that while the *toxicity* of tricyclics is rate-dependent, the *reversal* by bicarbonate is not — it works equally well at any heart rate.\n\n### 🛑 Hard stops — these are the endpoints, not the QRS\n\n• **Arterial pH 7.55**\n• **Serum sodium 155 mEq/L**\n\nStop escalating at those numbers **even if the QRS is still wide**. Some poisoned QRS complexes never fully narrow, and chasing a normal-looking QRS past these limits is how patients get hurt. Case reports describe profound alkalemia (pH >7.60) when bicarbonate boluses are stacked on top of hyperventilation in an intubated patient; severe alkalemia carries higher mortality in other settings.\n\n**While on bicarbonate, recheck every 30–60 minutes:** blood gas, sodium, potassium, chloride. Watch specifically for hypernatremia, alkalemia, hypokalemia, and hypochloremia.\n\n---\n\n### Supportive care that changes the outcome\n\n• **Ventilation.** Acidemia worsens drug binding at the channel, so do not allow the patient to hypoventilate. But do not deliberately hyperventilate on top of bicarbonate boluses either — that combination is what produces pH >7.60. Confirm with a blood gas, not with the ventilator settings alone.\n• **Seizures — benzodiazepines.** Every seizure generates an acidosis that deepens the cardiotoxicity. Avoid phenytoin: it is itself a sodium channel blocker.\n• **Hypotension** — isotonic crystalloid first, then norepinephrine.\n• **Call your poison center early.** United States: **1-800-222-1222.**\n\n---\n\n**Evidence grade (American Heart Association 2023):**\n• **Class 1, Level B-NR** — sodium bicarbonate for life-threatening cardiotoxicity from tricyclic or tetracyclic antidepressant poisoning.\n• **Class 2a, Level C-LD** — sodium bicarbonate for life-threatening cardiotoxicity from any other sodium channel blocker.\n• **Class 2a, Level C-LD** — sodium bicarbonate for wide complex tachycardia or cardiac arrest from cocaine poisoning.\n\n→ Full protocol: [TCA Toxidrome](#/tree/tca-toxidrome)',
    citation: [16, 17, 18, 19],
    calculatorLinks: [{ id: 'bicarb-dose', label: 'Bicarbonate Dosing' }],
    next: 'wct-na-response',

    summary: 'Bicarb 50-150 mEq IV push (1-3 mEq/kg peds), repeat q3-5min; infusion 150 mEq/L at 1-3 mL/kg/h. Hard stops pH 7.55, Na 155. NO procainamide or amiodarone.',
    safetyLevel: 'critical',
  },

  {
    id: 'wct-na-response',
    type: 'question',
    module: 1,
    title: 'Response to Sodium Bicarbonate',
    body: 'Re-read the ECG 3–5 minutes after each bolus.\n\n**A QRS that narrows after bicarbonate is itself diagnostic** — it confirms sodium channel blockade, and it is a much safer diagnostic test than committing to procainamide.\n\nWhat happened?',
    options: [
      { label: 'QRS narrowing, patient improving', description: 'Continue the infusion — you are not finished', next: 'wct-na-disposition' },
      { label: 'No change despite adequate bicarbonate', description: 'Escalate before the hard stops are reached', next: 'wct-na-refractory', urgency: 'critical' },
      { label: 'Deteriorating, periarrest, or lost pulses', description: 'Escalate now and call for extracorporeal support', next: 'wct-na-refractory', urgency: 'critical' },
    ],
    citation: [16],
    summary: 'A QRS that narrows after bicarbonate is diagnostic. No response = escalate before hitting pH/sodium ceilings.',
    safetyLevel: 'critical',
  },

  {
    id: 'wct-na-refractory',
    type: 'info',
    module: 1,
    title: 'Refractory Sodium Channel Blockade',
    body: '**First, confirm this is genuinely refractory.** Have you actually given adequate bicarbonate, and have the pH and sodium not yet reached the hard stops (pH 7.55, sodium 155 mEq/L)? Refractory means refractory to *adequate* therapy.\n\n---\n\n### Lidocaine — yes, genuinely, and this is a change from older teaching\n\nThis is counterintuitive, so read it carefully. Lidocaine is a Vaughan-Williams **class Ib** sodium channel blocker. Unlike the class Ia and class Ic agents, it binds and releases the channel very rapidly, so it can displace the offending drug without producing sustained blockade of its own.\n\n• **Class 2a, Level C-LD** — lidocaine for wide complex tachycardia from **cocaine** poisoning.\n• **Class 2b, Level C-LD** — lidocaine for life-threatening cardiotoxicity from **class Ia or class Ic** sodium channel blockers (quinidine, procainamide, disopyramide, flecainide, propafenone).\n\n⚠️ This is a specific, graded exception to the general rule that antiarrhythmics are contraindicated here. It is **not** permission to give amiodarone or procainamide. The evidence is weak (Level C-LD). Discuss with your poison center or a medical toxicologist first.\n\n---\n\n### Intravenous lipid emulsion — the class depends entirely on the drug\n\nThe same intervention carries **three different recommendation classes** in the same guideline. Getting this wrong in either direction causes harm:\n\n• **Class 1, Level C-LD** — for **local anesthetic** poisoning (bupivacaine, ropivacaine). Here it is a genuine antidote: 20% lipid emulsion 1.5 mL/kg bolus (up to 100 mL), then 0.25 mL/kg/min infusion for up to 30 minutes.\n• **Class 2b, Level C-LD** — for other sodium channel blocker poisoning, and **only when refractory to everything else**. Last line. A randomized trial found no benefit in tricyclic poisoning, and lipid may actually increase absorption of an oral overdose still sitting in the gut.\n• **Class 3 (No Benefit), Level C-LD** — for beta-blocker and calcium channel blocker poisoning.\n\n---\n\n### Extracorporeal support — and the trap next to it\n\n• **VA-ECMO (venoarterial extracorporeal membrane oxygenation) — Class 2a, Level C-LD** for refractory cardiogenic shock, refractory dysrhythmia, or cardiac arrest from sodium channel blocker poisoning. **Call early.** The poison wears off and the myocardium recovers, so this is a bridge with a defined endpoint — one of the better indications for ECMO in all of emergency medicine.\n\n• 🛑 **Do NOT confuse this with dialysis.** The EXTRIP workgroup recommends **against** extracorporeal drug removal (hemodialysis, hemoperfusion) in tricyclic poisoning — **Grade 1D**, a strong recommendation. Tricyclics are highly protein-bound with a large volume of distribution and are simply not dialyzable. Dialysis will not clear the drug; ECMO supports the circulation until the patient clears it themselves. These two point in opposite directions and are easy to conflate.\n\n---\n\n### Other measures\n\n• **Hypertonic saline (3% sodium chloride)** — if the pH ceiling has been reached but more sodium is still wanted, this delivers sodium without further alkalinization. Low-quality evidence; toxicologist-directed.\n• **Magnesium** if there is any QT prolongation or polymorphic component.\n• **Cardioversion or defibrillation is safe in both diagnoses.** If the patient is unstable, shock — do not delay electricity while debating the drug.\n\n**Escalate in parallel, not in sequence:** medical toxicology / poison center, cardiology, and the ECMO team all at once.',
    citation: [16, 20],
    next: 'wct-na-disposition',

    summary: 'Refractory: lidocaine (2a cocaine, 2b class Ia/Ic), lipid emulsion (1 for local anesthetic, 2b refractory SCB, 3 for BB/CCB), VA-ECMO 2a. Dialysis NOT recommended (EXTRIP 1D).',
    safetyLevel: 'critical',
  },

  {
    id: 'wct-na-mimics',
    type: 'info',
    module: 1,
    title: 'Three Mimics of Drug-Induced Sodium Channel Blockade',
    body: 'A wide, slow rhythm has three common non-toxicologic causes that look nearly identical on the tracing. Send the tests — the ECG cannot reliably sort them.\n\n---\n\n### 1. Hyperkalemia\n\nPeaked T waves, flattened or absent P waves, progressive QRS widening toward a sine wave. Think renal failure, a missed dialysis session, crush injury, or a potassium-sparing medication.\n\n⚠️ **Do not rely on the ECG to detect this.** Physician sensitivity for identifying hyperkalemia from the tracing is poor. **Send a potassium on every wide complex tachycardia.**\n\nTreatment is calcium first, for membrane stabilization → [Hyperkalemic WCT](#/node/wct-hyperkalemia)\n\nUsefully, sodium bicarbonate is also part of hyperkalemia management, so an empiric bicarbonate bolus does not hurt you if this turns out to be the answer.\n\n---\n\n### 2. Hypothermia\n\nBradycardia, a widened QRS, a prolonged QT, and an Osborn (J) wave — a positive deflection at the junction of the QRS and the ST segment. **Take a core temperature**, not a tympanic or oral one.\n\n---\n\n### 3. Pre-excited atrial fibrillation (Wolff-Parkinson-White with atrial fibrillation)\n\n**Irregularly irregular**, very fast (often >200 bpm), with QRS width that varies beat to beat and delta waves visible on some complexes.\n\n✅ **This is the one place in this consult where procainamide is the correct drug.** Sodium channel blockade slows conduction down the accessory pathway, which is exactly the goal.\n\n🛑 AV nodal blockers — adenosine, diltiazem, verapamil, beta-blockers, digoxin — are contraindicated. They funnel all conduction down the accessory pathway and can precipitate ventricular fibrillation.\n\n→ [WPW + AFib](#/node/wct-wpw-afib)\n\n---\n\n**Regular versus irregular is the fastest discriminator you have.** Drug-induced sodium channel blockade produces a regular, wide, relatively slow rhythm. Pre-excited atrial fibrillation is irregular and fast.',
    citation: [2, 3, 10],
    next: 'wct-special-branch',

    summary: 'Mimics: hyperkalemia (send a K+, ECG unreliable), hypothermia (core temp, Osborn wave), pre-excited AF (irregular + fast — procainamide IS correct there).',
    safetyLevel: 'warning',
  },

  {
    id: 'wct-na-disposition',
    type: 'info',
    module: 1,
    title: 'After Bicarbonate — Monitoring and Disposition',
    body: '**The QRS narrowed. You are not finished.**\n\nSodium bicarbonate does not remove the drug — it competes with it at the channel. As the bolus wears off, or as more drug is absorbed from the gut, the QRS can widen again.\n\n### Continue\n• **Keep the bicarbonate infusion running** (150 mEq/L at 1–3 mL/kg/h). Do not stop it because the QRS looks better.\n• Continuous cardiac monitoring, with a repeat 12-lead ECG at least hourly while the QRS remains abnormal.\n• Blood gas, sodium, potassium, and chloride every 30–60 minutes while on the infusion.\n\n### Admit\n• **Intensive care** for anyone who required bicarbonate for a wide QRS. This is not a telemetry-floor patient.\n• Involve medical toxicology or your poison center for the wean.\n\n### The asymptomatic exposure with a normal ECG\n• Serial tracings are still required. Peak toxicity can lag ingestion by hours, particularly with a sustained-release preparation or with a drug that has anticholinergic properties and slows gut motility.\n• **A single reassuring ECG is not a clearance.**\n\n### Before discharge is ever considered\n• A normal ECG that has stayed normal across serial tracings over an appropriate observation window\n• Off bicarbonate with no rebound widening\n• Psychiatric evaluation if the exposure was intentional\n\n→ [TCA Toxidrome](#/tree/tca-toxidrome)',
    citation: [12, 16],
    next: 'wct-end',

    summary: 'Bicarb competes, does not remove drug — QRS can rebound. Continue infusion, ICU admission, serial ECGs. One normal ECG is not a clearance.',
    safetyLevel: 'warning',
  },

  {
    id: 'wct-hyperkalemia',
    type: 'info',
    module: 1,
    title: 'Hyperkalemic WCT',
    body: '**Treatment priority: membrane stabilization**\n\n**Calcium (immediate):**\n• Calcium gluconate 3g IV over 10 min\n• OR Calcium chloride 1g IV (central line preferred)\n• May repeat in 5 min if no ECG improvement\n\n**Shift potassium:**\n• Regular insulin IV — dose by hypoglycemia risk. Give WITH 25 g dextrose (D50 50 mL) unless glucose >250 mg/dL\n  - **5 units** (or 0.1 units/kg, max 10) — eGFR <60, dialysis-dependent, pre-treatment glucose <150 mg/dL, weight <60 kg, or no diabetes\n  - **10 units** — normal renal function AND adequate glucose\n  - Check glucose at 30, 60, 120 and 240 min\n• Albuterol 10-20mg nebulized\n• Sodium bicarbonate 50-100 mEq IV (if acidemic)\n\n**Eliminate potassium:**\n• Emergent hemodialysis if severe (K >7) or refractory\n• Kayexalate is too slow for emergency\n\n→ See [Potassium](#/tree/potassium) for full protocol',
    citation: [3],
    next: 'wct-end',

    summary: 'Hyperkalemic WCT: calcium first (membrane stabilization), then insulin/glucose + albuterol, HD if severe',
    safetyLevel: 'critical',
  },

  {
    id: 'wct-wpw-afib',
    type: 'info',
    module: 1,
    title: 'WPW + AFib (Pre-excited AFib)',
    body: '🛑 **AV nodal blockers ABSOLUTELY CONTRAINDICATED:**\n• Adenosine\n• Diltiazem / Verapamil\n• Beta-blockers\n• Digoxin\n\n**Why deadly:** Block AV node → all conduction goes down accessory pathway → VF\n\n**ECG Clues:**\n• Irregular WCT\n• Very fast rate (often >200 bpm)\n• Varying QRS width\n• Delta waves visible in some beats\n\n**Treatment:**\n• **Unstable:** Synchronized cardioversion 200J\n• **Stable:** Procainamide 20-50 mg/min IV\n• Alternative: Ibutilide\n\n**Definitive:** EP consult for ablation',
    citation: [2, 10],
    next: 'wct-end',

    summary: 'WPW+AFib: NO adenosine, CCB, BB, or digoxin (lethal). Treat with cardioversion or procainamide.',
    safetyLevel: 'critical',
  },

  // =====================================================================
  // MODULE 2: HEMODYNAMIC STABILITY
  // =====================================================================

  {
    id: 'wct-stability',
    type: 'question',
    module: 2,
    title: 'Hemodynamic Stability',
    body: 'Is the patient hemodynamically unstable?\n\n**Unstable criteria (any):**\n• SBP <90 mmHg\n• Altered mental status\n• Ischemic chest pain\n• Acute pulmonary edema / shock',
    options: [
      { label: 'Unstable', description: 'Hypotension, AMS, ischemia, or shock', next: 'wct-unstable-tx', urgency: 'critical' },
      { label: 'Stable', description: 'Hemodynamically intact', next: 'wct-diagnostic' },
    ],

    summary: 'Unstable = SBP <90, AMS, ischemia, or shock → immediate cardioversion',
    safetyLevel: 'critical',
  },

  {
    id: 'wct-unstable-tx',
    type: 'info',
    module: 2,
    title: 'Unstable WCT — Cardioversion',
    body: '**Immediate synchronized cardioversion:**\n• 100J → 200J → 360J (biphasic)\n• Confirm sync mode enabled\n• If sync fails to track → unsync shock\n\n**Sedation (if time permits):**\n• Midazolam 2-5 mg IV, OR\n• Ketamine 1-2 mg/kg IV, OR\n• Etomidate 0.3 mg/kg IV\n\n⚠️ **If deteriorates to pulseless:**\n→ Unsynchronized shock 200J immediately\n→ Begin ACLS arrest protocol\n\n**Post-cardioversion:**\n• 12-lead ECG\n• Electrolytes (K+, Mg2+)\n• Identify trigger\n• Cardiology consult',
    citation: [2, 8],
    next: 'wct-disposition',

    summary: 'Unstable WCT: synchronized cardioversion 100J → 200J → 360J. Sedate if time. If pulseless, unsync shock.',
    safetyLevel: 'critical',
  },

  // =====================================================================
  // MODULE 3: DIAGNOSTIC ASSESSMENT
  // =====================================================================

  {
    id: 'wct-diagnostic',
    type: 'question',
    module: 3,
    title: 'Pre-test Probability',
    body: 'Does the patient have high pre-test probability of VT?\n\n**High probability (treat as VT):**\n• Age >35 years (85% VT)\n• History of MI (98% VT)\n• Known structural heart disease\n• Prior VT or has ICD\n• New symptoms began post-MI',
    options: [
      { label: 'High probability VT', description: 'Age >35, MI, structural heart, ICD', next: 'wct-assume-vt' },
      { label: 'Lower probability', description: 'Young, no cardiac history', next: 'wct-prior-ecg' },
    ],

    summary: 'Age >35, prior MI, structural heart disease = high probability VT (85-98%). Treat as VT.',
  },

  {
    id: 'wct-assume-vt',
    type: 'info',
    module: 3,
    title: 'Treating as VT',
    body: '**High pre-test probability → treat as VT**\n\nThis is the safe approach:\n• VT treatments (procainamide, cardioversion) are safe for SVT\n• SVT treatments (adenosine, CCB) can be lethal for VT\n\n**Proceed to VT treatment without diagnostic delay.**',
    citation: [1, 5],
    next: 'wct-vt-morphology',

    summary: 'High pre-test probability: treat as VT. VT treatments safe for SVT; SVT treatments may kill VT patient.',
  },

  {
    id: 'wct-prior-ecg',
    type: 'question',
    module: 3,
    title: 'Prior ECG Comparison',
    body: 'Is a prior ECG available showing the same QRS morphology in sinus rhythm?',
    options: [
      { label: 'Yes — identical morphology', description: 'Suggests pre-existing BBB (SVT more likely)', next: 'wct-ecg-match' },
      { label: 'No match or no prior ECG', description: 'Assume VT', next: 'wct-pathognomonic' },
    ],

    summary: 'If prior ECG shows same wide QRS in sinus, suggests pre-existing BBB (SVT). Otherwise assume VT.',
  },

  {
    id: 'wct-ecg-match',
    type: 'info',
    module: 3,
    title: 'QRS Match — Possible SVT',
    body: '**Prior ECG shows same wide QRS morphology in sinus rhythm**\n\nThis suggests SVT with pre-existing bundle branch block.\n\n**However:**\n• VT can still occur in patients with BBB\n• If ANY doubt, treat as VT\n• May consider diagnostic adenosine trial (with caution)\n\n**Proceed to diagnostic algorithms or empiric VT treatment.**',
    citation: [1],
    next: 'wct-algorithm-choice',

    summary: 'Matching prior QRS suggests SVT+BBB, but VT still possible. Proceed with caution, treat as VT if doubt.',
  },

  {
    id: 'wct-pathognomonic',
    type: 'info',
    module: 3,
    title: 'Pathognomonic VT Features',
    body: '**If ANY of these present → confirms VT:**\n\n**AV dissociation:**\n• P waves at different rate than QRS\n• Classic finding, highly specific\n\n**Fusion beats:**\n• Hybrid complex (sinus + ventricular origin)\n• QRS morphology intermediate between normal and VT\n\n**Capture beats:**\n• Narrow QRS "captured" during wide complex tachycardia\n• Sinus impulse reaches ventricles between VT beats\n\n⚠️ **Absence of these does NOT rule out VT**',
    citation: [1, 7],
    next: 'wct-other-features',

    summary: 'Pathognomonic VT: AV dissociation, fusion beats, capture beats. If present = confirmed VT.',
  },

  {
    id: 'wct-other-features',
    type: 'info',
    module: 3,
    title: 'High Specificity VT Features',
    body: '**Features highly suggestive of VT:**\n\n**QRS duration:**\n• >140ms (RBBB pattern) → favors VT\n• >160ms (LBBB pattern) → favors VT\n\n**Axis:**\n• Extreme axis deviation ("northwest axis")\n• Positive aVR, negative I and aVF\n\n**Concordance:**\n• ALL precordial leads positive (R waves), OR\n• ALL precordial leads negative (S waves)\n\n**QRS onset:**\n• >40ms to first peak\n• Slurred/notched initial deflection',
    citation: [1, 6, 7],
    next: 'wct-algorithm-choice',

    summary: 'VT features: QRS >140-160ms, extreme axis, concordance across precordials, slurred QRS onset.',
  },

  // =====================================================================
  // MODULE 4: DIAGNOSTIC ALGORITHMS
  // =====================================================================

  {
    id: 'wct-algorithm-choice',
    type: 'question',
    module: 4,
    title: 'Diagnostic Algorithm',
    body: 'Which algorithm would you like to apply?\n\n**Note:** Algorithms help differentiate VT vs SVT but have imperfect accuracy. When in doubt, treat as VT.',
    options: [
      { label: 'Brugada Algorithm', description: '4-step precordial analysis (98.7% sens, 96.5% spec in the original 1991 cohort; independent validation ~89% sens, ~59% spec, so an \'SVT\' result does not exclude VT)', next: 'wct-brugada' },
      { label: 'Vereckei aVR Algorithm', description: '4-step single lead aVR (faster, simpler)', next: 'wct-vereckei' },
      { label: 'Skip — treat as VT', description: 'Proceed directly to VT treatment', next: 'wct-vt-morphology' },
    ],

    summary: 'Choose Brugada (precordial) or Vereckei (aVR only) algorithm, or skip and treat as VT.',
  },

  {
    id: 'wct-brugada',
    type: 'info',
    module: 4,
    title: 'Brugada Algorithm',
    body: '**Step-by-step (stop if YES at any step = VT):**\n\n**Step 1:** Absence of RS complex in ALL precordial leads (V1-V6)?\n• All monophasic = VT\n\n**Step 2:** RS interval >100ms in any precordial lead?\n• Measure R onset to S nadir\n• >100ms = VT\n\n**Step 3:** AV dissociation present?\n• P waves at different rate = VT\n\n**Step 4:** Morphology criteria (V1 and V6):\n• **RBBB pattern:** Tall left rabbit ear in V1, or QS/rS in V6 = VT\n• **LBBB pattern:** R >30ms in V1, notched S descent, RS >70ms = VT\n\n**If all 4 steps NO → suggests SVT**',
    citation: [4, 6, 9],
    next: 'wct-brugada-result',

    summary: 'Brugada: 4 steps — no RS in precordials, RS >100ms, AV dissociation, morphology criteria. Any YES = VT.',
  },

  {
    id: 'wct-brugada-result',
    type: 'question',
    module: 4,
    title: 'Brugada Result',
    body: 'What was the Brugada algorithm result?',
    options: [
      { label: 'VT (any step positive)', description: 'Algorithm suggests ventricular tachycardia', next: 'wct-vt-morphology' },
      { label: 'SVT (all steps negative)', description: 'Algorithm suggests SVT with aberrancy', next: 'wct-svt-consider' },
      { label: 'Uncertain', description: 'Proceed with VT treatment', next: 'wct-vt-morphology' },
    ],

    summary: 'Any Brugada step positive = VT. All negative suggests SVT. Uncertain = treat as VT.',
  },

  {
    id: 'wct-vereckei',
    type: 'info',
    module: 4,
    title: 'Vereckei aVR Algorithm',
    body: '**Analyze lead aVR only (faster than Brugada):**\n\n**Step 1:** Initial dominant R wave in aVR?\n• YES = VT\n\n**Step 2:** Initial r or q wave width >40ms?\n• YES = VT\n\n**Step 3:** Notching on initial downstroke of predominantly negative QRS?\n• YES = VT\n\n**Step 4:** Vi/Vt ratio ≤1?\n• Vi = vertical excursion in initial 40ms\n• Vt = vertical excursion in terminal 40ms\n• Ratio ≤1 = VT\n\n**If all 4 steps NO → suggests SVT**\n\n⏱️ Faster than Brugada (36 sec vs 105 sec median)',
    citation: [7],
    next: 'wct-vereckei-result',

    summary: 'Vereckei: aVR only — initial R, initial r/q >40ms, notched downstroke, Vi/Vt ≤1. Any YES = VT.',
  },

  {
    id: 'wct-vereckei-result',
    type: 'question',
    module: 4,
    title: 'Vereckei Result',
    body: 'What was the Vereckei aVR algorithm result?',
    options: [
      { label: 'VT (any step positive)', description: 'Algorithm suggests ventricular tachycardia', next: 'wct-vt-morphology' },
      { label: 'SVT (all steps negative)', description: 'Algorithm suggests SVT with aberrancy', next: 'wct-svt-consider' },
      { label: 'Uncertain', description: 'Proceed with VT treatment', next: 'wct-vt-morphology' },
    ],

    summary: 'Any Vereckei step positive = VT. All negative suggests SVT. Uncertain = treat as VT.',
  },

  // =====================================================================
  // MODULE 5: TREATMENT
  // =====================================================================

  {
    id: 'wct-vt-morphology',
    type: 'question',
    module: 5,
    title: 'VT Morphology',
    body: 'Is the VT monomorphic or polymorphic?\n\n**Monomorphic:** Same QRS shape beat-to-beat\n**Polymorphic:** Varying QRS shape/axis',
    options: [
      { label: 'Monomorphic VT', description: 'Uniform QRS morphology', next: 'wct-procainamide-gate' },
      { label: 'Polymorphic VT', description: 'Varying QRS shape', next: 'wct-poly-qtc' },
    ],

    summary: 'Monomorphic = stable QRS; polymorphic = varying. Polymorphic requires QTc check for Torsades.',
  },

  {
    id: 'wct-procainamide-gate',
    type: 'question',
    module: 5,
    title: 'Before Procainamide — Sodium Channel Blockade Check',
    body: '🛑 **Stop for ten seconds before you push this drug.**\n\nProcainamide is itself a Vaughan-Williams class Ia sodium channel blocker. If this wide QRS is caused by a drug blocking that same channel, procainamide stacks a second blockade onto a conduction system that is already failing, and can precipitate asystole. This is the single most dangerous error available in wide complex tachycardia.\n\n**Re-check all five before you commit:**\n\n1. **Any exposure history?** Tricyclic antidepressant, cocaine, diphenhydramine, flecainide, propafenone, carbamazepine, lamotrigine, venlafaxine, an antimalarial, or a large ingestion of anything unidentified.\n2. **Is the QRS ≥160 ms at a rate under 130 bpm?** Wide out of proportion to the rate.\n3. **Terminal R wave in lead aVR ≥3 mm, or R/S ratio in aVR >0.7?**\n4. **Has the QRS widened compared with an earlier tracing on this patient?**\n5. **Anticholinergic toxidrome, a seizure, or an unexplained metabolic acidosis?**\n\n**Also confirm this is not pre-excited atrial fibrillation.** If the rhythm is irregularly irregular and very fast, procainamide is still the right drug — but that is a different pathway.\n\n✅ **Cardioversion is safe regardless of which of these it turns out to be.** If the patient is unstable, use electricity rather than resolving this question first.',
    options: [
      { label: 'None of the above — proceed with procainamide', description: 'No exposure history and no sodium channel blockade features', next: 'wct-stable-vt-tx' },
      { label: 'One or more present', description: 'Give sodium bicarbonate, NOT procainamide', next: 'wct-na-treatment', urgency: 'critical' },
      { label: 'Not sure — show me the criteria', description: 'Work through the diagnostic criteria and the pattern tool', next: 'wct-sodium-blocker', urgency: 'urgent' },
    ],
    citation: [13, 14, 16],
    calculatorLinks: [{ id: 'wct-na-blockade', label: 'Sodium Channel Blockade Pattern' }],
    summary: 'Hard gate before procainamide: exposure history, QRS ≥160 at rate <130, aVR findings, QRS widening from baseline, tox context. Any hit = bicarbonate instead.',
    safetyLevel: 'critical',
  },

  {
    id: 'wct-stable-vt-tx',
    type: 'info',
    module: 5,
    title: 'Stable Monomorphic VT Treatment',
    body: '**First-line: Procainamide** (PROCAMIO trial: more terminations and fewer major adverse events than amiodarone)\n\n⚠️ **Do NOT use procainamide if:** prolonged QT or torsades, heart failure, complete heart block (or 2nd-degree AV block without a pacemaker), or known lupus. Use amiodarone or synchronized cardioversion instead.\n\n• [Procainamide](#/drug/procainamide/vt) 20-50 mg/min IV\n• OR 10 mg/kg over 20 min\n• Max: 17 mg/kg total\n\n🛑 **STOP infusion if:**\n• QRS widens >50% from baseline\n• Hypotension develops\n• Arrhythmia terminates\n\n**PROCAMIO results:** 67% termination vs 38% amiodarone, fewer adverse events (9% vs 41%)\n\n**Alternative: Amiodarone**\n• [Amiodarone](#/drug/amiodarone/vt) 150 mg IV over 10 min\n• Then 1 mg/min × 6h → 0.5 mg/min × 18h\n• May re-bolus 150 mg PRN\n\n**If fails:** Synchronized cardioversion',
    citation: [5, 8],
    next: 'wct-vt-refractory',

    summary: 'Stable monomorphic VT: procainamide 20-50 mg/min (PROCAMIO superior to amio). Stop if QRS widens >50%.',
  },

  {
    id: 'wct-vt-refractory',
    type: 'question',
    module: 5,
    title: 'Response to Treatment',
    body: 'Did the VT convert with antiarrhythmic therapy?',
    options: [
      { label: 'Yes — converted', description: 'Proceed to post-conversion care', next: 'wct-post-conversion' },
      { label: 'No — refractory', description: 'Proceed to cardioversion', next: 'wct-cardiovert' },
    ],

    summary: 'If VT converts with antiarrhythmic, proceed to post-conversion care. If refractory, cardiovert.',
  },

  {
    id: 'wct-cardiovert',
    type: 'info',
    module: 5,
    title: 'Cardioversion for Refractory VT',
    body: '**Synchronized cardioversion:**\n• 100J → 200J → 360J (biphasic)\n• Sedate if patient conscious\n\n**Sedation options:**\n• Midazolam 2-5 mg IV\n• Ketamine 1-2 mg/kg IV\n• Etomidate 0.3 mg/kg IV\n\n⚠️ **Confirm sync mode** — unsynchronized shock may land on T wave and induce VF\n\n**If still refractory:**\n• Consider overdrive pacing\n• EP consult urgently\n• Search for reversible triggers (ischemia, electrolytes)',
    citation: [2, 8],
    next: 'wct-post-conversion',

    summary: 'Refractory VT: synchronized cardioversion 100J → 200J → 360J. Sedate. Confirm sync mode.',
  },

  {
    id: 'wct-poly-qtc',
    type: 'question',
    module: 5,
    title: 'Polymorphic VT — QTc Check',
    body: 'What is the baseline QTc (from prior ECG or post-conversion)?\n\n**Prolonged QTc:** >480-500ms\n**Normal QTc:** <460ms (men), <470ms (women)',
    options: [
      { label: 'Prolonged QTc (>480ms)', description: 'Torsades de Pointes', next: 'wct-torsades' },
      { label: 'Normal QTc', description: 'Likely ischemia-driven polymorphic VT', next: 'wct-poly-normal-qt' },
    ],

    summary: 'Polymorphic VT: check QTc. Prolonged = Torsades (magnesium). Normal = ischemia (treat ACS).',
  },

  {
    id: 'wct-torsades',
    type: 'info',
    module: 5,
    title: 'Torsades de Pointes',
    body: '🛑 **DO NOT give amiodarone or procainamide**\n— They prolong QT → worsen Torsades → may be lethal\n\n**Treatment:**\n• [Magnesium sulfate](#/drug/magnesium-sulfate/torsades) 2 g IV over 5-15 min, repeat 2 g at 5-15 min if it persists\n• Can push over 1-2 min in arrest\n• Then start a continuous infusion — a bolus alone wears off and TdP recurs\n\n**If recurrent:**\n• Overdrive pacing to 90-110 bpm (shortens QT)\n• Isoproterenol if pacing unavailable (2-10 mcg/min)\n\n**Correct precipitants:**\n• Stop ALL QT-prolonging meds\n• Potassium target >4.5 mEq/L\n• Magnesium target >2.0 mg/dL\n\n→ See [Torsades de Pointes](#/tree/torsades-de-pointes) for full protocol',
    citation: [3, 8],
    next: 'wct-disposition',

    summary: 'Torsades: magnesium 2g IV then infusion. NO amiodarone/procainamide (prolong QT). Overdrive pace if recurrent.',
    safetyLevel: 'critical',
  },

  {
    id: 'wct-poly-normal-qt',
    type: 'info',
    module: 5,
    title: 'Polymorphic VT — Normal QTc',
    body: '**Polymorphic VT with normal QT = likely ischemia**\n\n**Treatment:**\n• Treat as acute coronary syndrome\n• Emergent cardiology consult\n• Cath lab activation\n\n**Antiarrhythmic:**\n• Beta-blockers may suppress catecholamine-driven VT\n• Amiodarone acceptable (QT not prolonged)\n• Lidocaine alternative\n\n**Supportive:**\n• Aggressive electrolyte correction (K+ >4.0, Mg2+ >2.0)\n• Continuous telemetry\n• Prepare for cardioversion if unstable',
    citation: [8, 10],
    next: 'wct-disposition',

    summary: 'Polymorphic VT + normal QT = likely ischemia. Treat as ACS, cath lab. Amiodarone OK here.',
  },

  {
    id: 'wct-svt-consider',
    type: 'info',
    module: 5,
    title: 'Possible SVT with Aberrancy',
    body: '**Algorithm suggests SVT — but proceed with caution**\n\n**Before adenosine, confirm:**\n• Regular rhythm (NOT irregular)\n• No pre-excitation / WPW suspected\n• Not polymorphic WCT\n\n⚠️ **If ANY doubt → treat as VT**\n\n**Adenosine trial:**\n• [Adenosine](#/drug/adenosine/svt) 6 mg IV rapid push → 12 mg → 12 mg\n• Follow with 20 mL NS flush\n• Record continuous rhythm strip\n\n**Outcomes:**\n• Converts → confirms SVT\n• Unmasks underlying rhythm → treat accordingly\n• No effect → may still be VT → proceed with VT treatment',
    citation: [1, 2],
    next: 'wct-adenosine-result',

    summary: 'If algorithm suggests SVT and regular rhythm: adenosine 6mg → 12mg → 12mg. Any doubt = treat as VT.',
  },

  {
    id: 'wct-adenosine-result',
    type: 'question',
    module: 5,
    title: 'Adenosine Response',
    body: 'What was the response to adenosine?',
    options: [
      { label: 'Converted — confirms SVT', description: 'Now in sinus rhythm', next: 'wct-svt-converted' },
      { label: 'Unmasked AFib/flutter', description: 'Underlying atrial arrhythmia', next: 'wct-svt-converted' },
      { label: 'No effect', description: 'Likely VT — proceed with VT treatment', next: 'wct-procainamide-gate' },
    ],

    summary: 'Adenosine converts = SVT. Unmasks AFib/flutter = underlying atrial arrhythmia. No effect = likely VT.',
  },

  {
    id: 'wct-svt-converted',
    type: 'info',
    module: 5,
    title: 'Confirmed SVT',
    body: '**Rhythm confirmed as SVT with aberrancy**\n\n**For recurrence prevention:**\n• Rate control: diltiazem, metoprolol\n• Rhythm control: discuss with cardiology\n\n**Workup:**\n• 12-lead ECG in sinus\n• Echocardiogram\n• Electrolytes\n• TSH\n\n**Disposition:**\n• May discharge if first episode, hemodynamically stable\n• Cardiology follow-up within 1-2 weeks\n• Return precautions for recurrence, syncope, chest pain',
    citation: [2],
    next: 'wct-end',

    summary: 'Confirmed SVT: rate/rhythm control, workup, may discharge if stable with cardiology follow-up.',
  },

  // =====================================================================
  // MODULE 6: DISPOSITION
  // =====================================================================

  {
    id: 'wct-post-conversion',
    type: 'info',
    module: 6,
    title: 'Post-Conversion Care',
    body: '**Immediate post-conversion checklist:**\n\n• 12-lead ECG (compare to prior)\n• Electrolytes: K+ target >4.0, Mg2+ target >2.0\n• Troponin (ischemic trigger?)\n• BNP if heart failure suspected\n\n**Maintenance antiarrhythmic:**\n• Continue amiodarone infusion if used\n• OR procainamide infusion 1-4 mg/min\n\n**Identify trigger:**\n• Ischemia (most common)\n• Electrolyte abnormality\n• Drug-induced (cocaine, digoxin, QT-prolonging)\n• Structural heart disease\n• Idiopathic (diagnosis of exclusion)',
    citation: [8, 10],
    next: 'wct-disposition',

    summary: 'Post-conversion: 12-lead, lytes (K >4, Mg >2), troponin, maintenance antiarrhythmic, identify trigger.',
  },

  {
    id: 'wct-disposition',
    type: 'info',
    module: 6,
    title: 'Disposition',
    body: '**Admit ALL VT patients**\n• ICU or telemetry with continuous monitoring\n• Minimum 48 hours observation\n• Cardiology consult\n\n**EP consultation for:**\n• EF ≤35% (ICD candidate)\n• Survived VT arrest\n• Recurrent VT\n• Consider catheter ablation for monomorphic VT\n\n**Echo required for:**\n• All new VT\n• Assess EF, wall motion, structural disease\n\n🛑 **DO NOT discharge first-episode VT from ED**',
    citation: [10],
    next: 'wct-discharge-exception',

    summary: 'Admit ALL VT to ICU/tele. EP consult if EF ≤35%, arrest survivor, recurrent. Echo required.',
    safetyLevel: 'critical',
  },

  {
    id: 'wct-discharge-exception',
    type: 'info',
    module: 6,
    title: 'Rare Discharge Exceptions',
    body: '**May consider discharge ONLY if ALL criteria met:**\n\n• Properly functioning AICD with appropriate therapy\n• Device interrogation completed\n• Cardiology/EP discussion and approval\n• Patient has close follow-up arranged\n\n**OR:**\n\n• Known idiopathic VT (e.g., RVOT VT)\n• Prior documentation of benign pattern\n• Cardiologist approval for outpatient management\n• Reliable patient with clear return precautions\n\n⚠️ **When in doubt, admit**',
    citation: [10],
    next: 'wct-end',

    summary: 'Discharge rare: functioning ICD with device interrogation OR known benign idiopathic VT + EP approval.',
  },

  {
    id: 'wct-end',
    type: 'info',
    module: 6,
    title: 'WCT Management Complete',
    body: '**Key Takeaways:**\n\n1. **80% of WCT is VT** — treat as VT when in doubt\n2. **Stability does NOT differentiate** VT from SVT\n3. **Procainamide > amiodarone** for stable VT (PROCAMIO)\n4. 🛑 **Before procainamide, rule out sodium channel blockade** — procainamide is itself a sodium channel blocker. Wide out of proportion to the rate, wide *and* slow, an aVR terminal R ≥3 mm, or any exposure history means **bicarbonate, not procainamide**\n5. **Wide and slow after an overdose is pre-terminal**, not a rhythm that is settling down\n6. **Torsades: magnesium** — NOT amiodarone\n7. **Irregular WCT: avoid AV nodal blockers** (may be WPW)\n8. **Admit all VT** — EP consult for ICD evaluation\n\n[WCT Stop Page](#/info/wide-complex-tachycardia-stop)',
    citation: [1, 5, 8, 16],

    summary: 'WCT complete. 80% is VT. Rule out sodium channel blockade before procainamide. Torsades = Mg. Irregular WCT = no AV nodal blockers. Admit all.',
  },

  {
    id: 'wct-doubt',
    type: 'info',
    module: 5,
    title: 'When In Doubt — Treat as VT',
    body: '**The safe approach when diagnosis is uncertain:**\n\n✅ **VT treatments are SAFE for SVT:**\n• Procainamide will not harm SVT patient\n• Cardioversion will not harm SVT patient\n• Amiodarone will not harm SVT patient\n\n❌ **SVT treatments may KILL VT patient:**\n• Adenosine: usually ineffective, may degenerate to VF\n• Verapamil/Diltiazem: negative inotropy + vasodilation = collapse\n• Beta-blockers: similar risk\n\n**Bottom line:**\n**If ANY doubt → procainamide or cardioversion**\n\n---\n\n🛑 **The one exception to "procainamide is safe."** This rule holds when the choice is between ventricular tachycardia and supraventricular tachycardia with aberrancy. It does **not** hold if the wide QRS is caused by a drug blocking the sodium channel — a tricyclic antidepressant, cocaine, diphenhydramine, flecainide, or any of the other agents in that class. Procainamide is itself a sodium channel blocker, and in a poisoned patient it stacks a second blockade onto a failing conduction system.\n\n**Cardioversion, by contrast, is safe in every one of these scenarios.** If you are unstable and unsure, use electricity.',
    citation: [1, 2, 5, 16],
    next: 'wct-procainamide-gate',

    summary: 'When in doubt = VT. VT treatments safe for SVT — EXCEPT procainamide in sodium channel blocker poisoning. Cardioversion is always safe.',
    safetyLevel: 'critical',
  },

  {
    id: 'wct-irregular',
    type: 'info',
    module: 1,
    title: 'Irregular WCT',
    body: '**Irregular wide complex tachycardia differential:**\n\n**AFib + WPW (pre-excited AFib):**\n• AV nodal blockers CONTRAINDICATED\n• See [WPW + AFib](#/node/wct-wpw-afib)\n\n**AFib + BBB:**\n• Pre-existing bundle branch block\n• Rate control safe (diltiazem, metoprolol)\n\n**Polymorphic VT:**\n• Varying QRS morphology\n• Often short runs\n• Check QTc for Torsades\n\n**How to differentiate:**\n• Prior ECG showing wide QRS in sinus = BBB\n• Delta waves visible = WPW\n• Very fast rate >200 = suspect WPW\n• When in doubt: avoid AV nodal blockers',
    citation: [2, 10],
    next: 'wct-special-branch',

    summary: 'Irregular WCT: AFib+WPW (no AV nodal blockers), AFib+BBB (rate control OK), or polymorphic VT.',
  },

];

// =====================================================================
// CITATIONS
// =====================================================================

export const WIDE_COMPLEX_TACHYCARDIA_MODULE_LABELS = [
  'Initial Assessment',
  'Stability',
  'Diagnostic Assessment',
  'Diagnostic Algorithms',
  'Treatment',
  'Disposition',
];

export const WIDE_COMPLEX_TACHYCARDIA_CITATIONS: Citation[] = [
  { num: 1, text: 'EB Medicine: Wide Complex Tachycardia in the Emergency Department. ebmedicine.net' },
  { num: 2, text: 'ACLS Tachycardia Algorithm 2025. American Heart Association.' },
  { num: 3, text: 'EMCrit IBCC: Ventricular Arrhythmias and Electrical Storm. emcrit.org' },
  { num: 4, text: 'Brugada P, et al. Differential diagnosis of regular tachycardia with wide QRS. Circulation. 1991;83:1649-1659.' },
  { num: 5, text: 'Ortiz M, et al. PROCAMIO Trial: Procainamide vs Amiodarone for Stable WCT. Eur Heart J. 2017;38:1329-1335.' },
  { num: 6, text: 'LITFL: VT versus SVT. litfl.com' },
  { num: 7, text: 'Vereckei A, et al. New algorithm using only lead aVR for differential diagnosis of wide QRS complex tachycardia. Heart Rhythm. 2008;5(1):89-98. PMID 18180024' },
  { num: 8, text: 'Al-Khatib SM, et al. 2017 AHA/ACC/HRS VT Guidelines. Circulation. 2018;138:e272-e391.' },
  { num: 9, text: 'Core EM: Ventricular Tachycardia. coreem.net' },
  { num: 10, text: 'Issa ZF, et al. Clinical Arrhythmology and Electrophysiology. 3rd ed. Elsevier; 2019.' },
  { num: 11, text: 'RECAPEM: Sodium Channel Blocker Toxicity. recapem.com' },
  { num: 12, text: 'Boehnert MT, Lovejoy FH Jr. Value of the QRS duration versus the serum drug level in predicting seizures and ventricular arrhythmias after an acute overdose of tricyclic antidepressants. N Engl J Med. 1985;313(8):474-479. PMID 4022081' },
  { num: 13, text: 'Liebelt EL, Francis PD, Woolf AD. ECG lead aVR versus QRS interval in predicting seizures and arrhythmias in acute tricyclic antidepressant toxicity. Ann Emerg Med. 1995;26(2):195-201. PMID 7618783' },
  { num: 14, text: 'Buckley NA, Chevalier S, Leditschke IA, et al. The limited utility of electrocardiography variables used to predict arrhythmia in psychotropic drug overdose. Crit Care. 2003;7(5):R101-R107. PMID 12974977' },
  { num: 15, text: 'Bailey B, Buckley NA, Amre DK. A meta-analysis of prognostic indicators to predict seizures, arrhythmias or death after tricyclic antidepressant overdose. J Toxicol Clin Toxicol. 2004;42(6):877-888. PMID 15533027' },
  { num: 16, text: 'Lavonas EJ, Akpunonu PD, Arens AM, et al. 2023 American Heart Association Focused Update on the Management of Patients With Cardiac Arrest or Life-Threatening Toxicity Due to Poisoning. Circulation. 2023;148(16):e149-e184. PMID 37721023' },
  { num: 17, text: 'Sasyniuk BI, Jhamandas V. Mechanism of reversal of toxic effects of amitriptyline on cardiac Purkinje fibers by sodium bicarbonate. J Pharmacol Exp Ther. 1984;231(2):387-394. PMID 6092616' },
  { num: 18, text: 'Bou-Abboud E, Nattel S. Relative role of alkalosis and sodium ions in reversal of class I antiarrhythmic drug-induced sodium channel blockade by sodium bicarbonate. Circulation. 1996;94(8):1954-1961. PMID 8873674' },
  { num: 19, text: 'Wrenn K, Smith BA, Slovis CM. Profound alkalemia during treatment of tricyclic antidepressant overdose: a potential hazard of combined hyperventilation and intravenous bicarbonate. Am J Emerg Med. 1992;10(6):553-555. PMID 1388383' },
  { num: 20, text: 'Yates C, Galvao T, Sowinski KM, et al; EXTRIP Workgroup. Extracorporeal treatment for tricyclic antidepressant poisoning: recommendations from the EXTRIP Workgroup. Semin Dial. 2014;27(4):381-389. PMID 24712820' },
  { num: 21, text: 'Valentino MA, Panakos A, Ragupathi L, Williams J, Pavri BB. Flecainide toxicity: a case report and systematic review of its electrocardiographic patterns and management. Cardiovasc Toxicol. 2017;17(3):260-266. PMID 27435408' },
  { num: 22, text: 'Jastrzebski M, Kukla P, Czarnecka D, Kawecka-Jaszcz K. Comparison of five electrocardiographic methods for differentiation of wide QRS-complex tachycardias. Europace. 2012;14(8):1165-1171. PMID 22333239' },
];
