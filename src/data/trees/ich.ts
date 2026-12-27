// MedKitt — Spontaneous Intracerebral Hemorrhage (ICH) Management
// Based on IBCC (Josh Farkas), AHA/ASA 2022, ESO/EANS 2025
// Assessment → Coagulation Reversal → BP Control → Surgical Considerations → ICU Management → Disposition
// 6 modules, 17 nodes total.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const ICH_NODES: DecisionNode[] = [

  // =====================================================================
  // MODULE 1: INITIAL ASSESSMENT
  // =====================================================================

  {
    id: 'ich-start',
    type: 'info',
    module: 1,
    title: 'Intracerebral Hemorrhage (ICH)',
    calculatorLinks: [{ id: 'post-lytic-bleed', label: 'Bleeding after tPA/TNK', kind: 'tree', slot: 'top', tone: 'critical' }],
    body: '[ICH Steps Summary](#/info/ich-summary) — time-critical hemorrhage management.\n\nSpontaneous ICH accounts for 10–15% of all strokes with ~40% 30-day mortality. Early hemostatic therapy, BP control, and neurosurgical consultation are the cornerstones of acute management.\n\n**Immediate actions:**\n• Non-contrast CT head — confirm diagnosis, estimate hematoma volume\n• Establish IV access ×2\n• Activate stroke/neurosurgery team\n• NPO (potential surgical candidate)\n\n**Do NOT delay anticoagulant reversal while awaiting labs** — empiric reversal should be given immediately if clinical suspicion of anticoagulant use is high.',
    citation: [1, 2],
    next: 'ich-labs',
    summary: 'ICH: reverse anticoagulation AND lower BP simultaneously — time-critical interventions',
    safetyLevel: 'critical',
  },

  {
    id: 'ich-labs',
    type: 'info',
    module: 1,
    title: 'Evaluation & Imaging',
    body: '**Initial labs:**\n• CBC, BMP, Mg, Phos\n• INR, PTT, fibrinogen\n• Anti-Xa level if on oral Xa inhibitors (apixaban, rivaroxaban)\n• Toxicology screen (if clinically warranted)\n• Type & screen\n• ABG/VBG if intubated\n\n**Hematoma volume (ABC/2):**\nA × B × C ÷ 2 (cm) = volume in mL\n• A = largest diameter on axial CT\n• B = perpendicular diameter on same slice\n• C = number of slices with hemorrhage × slice thickness\n• <30 mL = relatively favorable prognosis\n• >30 mL = moderate-to-severe\n\n[CT Markers of Expansion](#/info/ich-ct-markers) — swirl sign, black hole sign, spot sign\n\n**CT Angiography:** Obtain for nearly all patients unless classic hypertensive location in an older patient. **Mandatory** if:\n• Lobar ICH in patient <70 years\n• Deep/posterior fossa ICH in patient <45 years\n• Deep ICH in patient 45–70 without hypertension history\n\n**Serial CT:** Repeat at ~6h and 24h for stable patients. More frequent if neuro decline or sedated.',
    images: [{ src: 'images/ich/ich-basal-ganglia-ct.png', alt: 'CT head showing basal ganglia intracranial hemorrhage', caption: 'Basal ganglia ICH: hyperdense (white) blood on noncontrast CT — most common spontaneous ICH location (Wikimedia Commons, CC BY 4.0)' }],
    citation: [1, 2, 3, 17],
    next: 'ich-anticoag',
    summary: 'STAT: CBC, coags (PT/INR, PTT), BMP, type and screen — check antithrombotic medication list',
  },

  // =====================================================================
  // MODULE 2: COAGULATION OPTIMIZATION
  // =====================================================================

  {
    id: 'ich-anticoag',
    type: 'question',
    module: 2,
    title: 'Anticoagulation Status',
    calculatorLinks: [{ id: 'post-lytic-bleed', label: 'Bleeding after tPA/TNK', kind: 'tree', slot: 'top', tone: 'critical' }],
    body: '**Determine anticoagulant/antiplatelet status immediately.**\n\nDo NOT wait for lab results before initiating reversal — empiric reversal should begin as soon as the agent is identified.\n\n[Causes of ICH](#/info/ich-causes) — hypertensive, CAA, vascular malformation, coagulopathy',
    citation: [1, 2],
    options: [
      {
        label: 'Warfarin',
        description: 'INR likely elevated — urgent PCC + Vitamin K',
        next: 'ich-warfarin-rev',
        urgency: 'critical',
      },
      {
        label: 'Dabigatran (Pradaxa)',
        description: 'Direct thrombin inhibitor — idarucizumab reversal',
        next: 'ich-dabi-rev',
        urgency: 'critical',
      },
      {
        label: 'Xa Inhibitor (apixaban, rivaroxaban, edoxaban)',
        description: 'Factor Xa inhibitor — 4-factor PCC (andexanet alfa no longer marketed in the US)',
        next: 'ich-xa-rev',
        urgency: 'critical',
      },
      {
        label: 'Heparin / LMWH',
        description: 'Protamine sulfate reversal',
        next: 'ich-heparin-rev',
        urgency: 'urgent',
      },
      {
        label: 'Not on anticoagulation',
        description: 'Antiplatelet only or no antithrombotics',
        next: 'ich-coag-adj',
      },
    ],
    summary: 'Determine anticoagulant type: warfarin, dabigatran, Xa inhibitor, heparin, or antiplatelet',
    safetyLevel: 'critical',
  },

  {
    id: 'ich-warfarin-rev',
    type: 'info',
    module: 2,
    title: 'Warfarin Reversal',
    body: '**Goal: INR <1.4 as rapidly as possible.**\n\n**First-line: [4-Factor PCC](#/drug/pcc-4factor/warfarin ich)**\n• Fixed dose **1000 IU** IV (PROPER-3) or per institutional protocol [30]\n• PROPER-3 excluded intracranial hemorrhage; use institutional protocol if unsure.\n• Institutional weight-based protocol (INR-tiered): 25–50 IU/kg IV based on INR and weight\n• Onset: 10–15 minutes\n• Superior to FFP — faster correction, less volume\n\n**PLUS [Vitamin K](#/drug/vitamin-k/warfarin ich)**\n• 10 mg IV slow push (over 15–30 min)\n• Prevents INR rebound after PCC wears off (6–8h)\n• IV route preferred — oral takes 12–24h\n\n**FFP** (15 mL/kg) only if PCC unavailable — slower, volume overload risk\n\n**Monitoring:**\n• Recheck INR 15–30 min post-PCC\n• If INR still >1.4 → repeat PCC dose\n• Recheck INR at 6h (Vitamin K sustains correction)\n\n**Basis for these doses:** INR-based 4F-PCC dosing (25–50 IU/kg), the INR <1.4 goal, and concurrent IV vitamin K 10 mg are the Neurocritical Care Society / SCCM antithrombotic reversal guideline recommendations [5], echoed by AHA/ASA 2022 [1], ESO/EANS 2025 [2], and the 2020 ACC bleeding decision pathway [4].',
    citation: [1, 2, 4, 5, 30],
    treatment: {
      firstLine: {
        drug: '4-Factor PCC + Vitamin K',
        dose: 'PCC fixed 1000 IU (PROPER-3) or per institutional protocol; institutional weight-based protocol (INR-tiered) 25-50 IU/kg + Vitamin K 10 mg',
        route: 'IV',
        frequency: 'Once',
        duration: 'Single dose',
        notes: 'Give PCC first. Vitamin K over 15-30 min to prevent anaphylaxis. May repeat PCC if INR >1.4 at 15-30 min. PROPER-3 excluded intracranial hemorrhage; use institutional protocol if unsure.',
      },
      alternative: {
        drug: 'FFP',
        dose: '15 mL/kg',
        route: 'IV',
        frequency: 'Once',
        duration: 'Single dose',
        notes: 'Only if PCC unavailable. Slower onset, volume overload risk.',
      },
      monitoring: 'Recheck INR 15-30 min post-PCC. If still >1.4, repeat PCC. Recheck INR at 6h (Vitamin K sustains correction).',
    },
    next: 'ich-bp',
    summary: '4-factor PCC fixed 1000 IU (PROPER-3) or institutional INR-tiered 25-50 IU/kg + Vitamin K 10mg IV — target INR <1.4 within 4 hours',
    safetyLevel: 'critical',
  },

  {
    id: 'ich-dabi-rev',
    type: 'info',
    module: 2,
    title: 'Dabigatran Reversal',
    body: '**First-line: [Idarucizumab](#/drug/idarucizumab/dabigatran ich) (Praxbind)**\n• 5 g IV as two consecutive 2.5 g bolus doses\n• Onset: immediate — complete reversal within minutes\n• Specific monoclonal antibody fragment for dabigatran\n\n**If idarucizumab unavailable:**\n• [4-Factor PCC](#/drug/pcc-4factor/doac ich) 50 IU/kg IV\n• OR activated PCC (FEIBA) 50 IU/kg IV\n\n**Adjuncts:**\n• Hemodialysis can remove dabigatran (60% reduction in 2–3h) — consider if idarucizumab unavailable and severe bleeding\n• Activated charcoal 50 g if ingestion within 2h (intubated patients only)\n\n**Note:** Dabigatran is the only DOAC with a specific reversal agent.\n\n**Basis for the 5 g dose:** RE-VERSE AD (n=503, open-label prospective cohort) gave idarucizumab 5 g IV as two 2.5 g boluses and reported a median maximum reversal of 100% (95% CI 100–100) by dilute thrombin time / ecarin clotting time; thrombotic events at 90 days occurred in 6.3% (uncontrolled bleeding group) and 7.4% (urgent procedure group) [18]. The 50 IU/kg PCC / aPCC fallback is the Neurocritical Care Society / SCCM reversal guideline recommendation [5], also carried in AHA/ASA 2022 [1], ESO/EANS 2025 [2], and the 2020 ACC bleeding pathway [4].',
    citation: [1, 2, 4, 5, 18],
    treatment: {
      firstLine: {
        drug: 'Idarucizumab (Praxbind)',
        dose: '5 g (two consecutive 2.5 g boluses)',
        route: 'IV',
        frequency: 'Once',
        duration: 'Single dose',
        notes: 'Specific monoclonal antibody fragment. Immediate complete reversal.',
      },
      alternative: {
        drug: '4-Factor PCC or aPCC (FEIBA)',
        dose: '50 IU/kg',
        route: 'IV',
        frequency: 'Once',
        duration: 'Single dose',
        notes: 'Only if idarucizumab unavailable. Hemodialysis can remove 60% in 2-3h as adjunct.',
      },
      monitoring: 'Clinical assessment of bleeding. Thrombin time or dilute thrombin time if available. Repeat CT at 6h.',
    },
    next: 'ich-bp',
    summary: 'Idarucizumab 5g IV for dabigatran reversal — immediate effect, one-time dose',
    safetyLevel: 'critical',
  },

  {
    id: 'ich-xa-rev',
    type: 'info',
    module: 2,
    title: 'Xa Inhibitor Reversal',
    body: '**Applies to: apixaban, rivaroxaban, edoxaban**\n\n**Option 1 (first-line in the US; off-label for DOACs): [4-Factor PCC](#/drug/pcc-4factor/doac ich)**\n• 50 IU/kg IV\n• Available in the US; andexanet alfa is no longer marketed here\n• Onset: 15–30 minutes\n\n**Option 2: Andexanet alfa (Andexxa) — NO LONGER MARKETED IN THE US** (US sales ended 12/22/2025)\n• Where available outside the US: specific Xa inhibitor reversal agent\n• Dosing depends on agent and time since last dose\n• Not an option for US patients — use 4-factor PCC\n\n**If last dose within 2h (intubated patient):**\n• Activated charcoal 50 g via OG/NG tube\n\n**Monitoring:**\n• Anti-Xa levels if available (not required before treatment)\n• Repeat CT at 6h to assess for expansion\n• Watch for thrombotic complications post-reversal\n\n**Basis for the 50 IU/kg PCC dose:** Neurocritical Care Society / SCCM antithrombotic reversal guideline [5], AHA/ASA 2022 [1], ESO/EANS 2025 [2], and the 2020 ACC bleeding decision pathway [4].\n\n**Basis for the andexanet availability note (harm signal):** ANNEXA-4 (n=352, single-arm) reported excellent/good hemostasis in 82% at 12h [19]. The randomized ANNEXA-I trial (n=530, Xa-inhibitor-associated ICH) showed better hemostasis than usual care but more thrombotic events — thrombotic events 10.3% vs 5.6%, ischemic stroke 6.5% vs 1.5% [20]. FDA safety communication (December 18, 2025): risks considered to outweigh benefits; andexanet alfa US commercial sales ended 22 Dec 2025 [21].',
    citation: [1, 2, 4, 5, 19, 20, 21],
    treatment: {
      firstLine: {
        drug: '4-Factor PCC',
        dose: '50 IU/kg',
        route: 'IV',
        frequency: 'Once',
        duration: 'Single dose',
        notes: 'Most widely available. Onset 15-30 min. Consider activated charcoal 50 g via OG/NG if last dose within 2h (intubated only).',
      },
      alternative: {
        drug: 'Andexanet alfa (Andexxa) — NOT marketed in the US',
        dose: 'Varies by agent and time since last dose (historical reference)',
        route: 'IV',
        frequency: 'Bolus then infusion',
        duration: 'Per protocol',
        notes: 'US sales ended 12/22/2025. Where available outside the US only. Watch for thrombotic complications.',
      },
      monitoring: 'Anti-Xa levels if available (not required before treatment). Repeat CT at 6h. Monitor for thrombotic complications post-reversal.',
    },
    next: 'ich-bp',
    summary: '4-factor PCC 50 IU/kg for Xa inhibitor reversal — andexanet alfa is no longer marketed in the US',
    safetyLevel: 'critical',
  },

  {
    id: 'ich-heparin-rev',
    type: 'info',
    module: 2,
    title: 'Heparin / LMWH Reversal',
    body: '**Unfractionated Heparin (UFH):**\n• [Protamine](#/drug/protamine/heparin reversal) 1 mg per 100 units UFH given in prior 2–3h\n• Max single dose: 50 mg\n• Onset: 5 minutes — complete reversal\n• Check PTT 15 min after administration\n\n**LMWH (enoxaparin):**\n• [Protamine](#/drug/protamine/lmwh reversal) — partial reversal only (~60%)\n• If enoxaparin given within 8h: Protamine 1 mg per 1 mg enoxaparin\n• If 8–12h: Protamine 0.5 mg per 1 mg enoxaparin\n• If >12h: likely no benefit\n\n**Thrombolysis-associated ICH:**\n• Cryoprecipitate 10 units (to replenish fibrinogen)\n• [Tranexamic acid](#/drug/tranexamic-acid/tpa) 1 g IV over 10 min\n• Fibrinogen goal at least 150 mg/dL\n• No guideline recommends platelets; consider if below 100,000\n• [Bleeding After tPA / TNK](#/tree/post-lytic-bleed)\n\n**Basis for these protamine ratios and the thrombolysis-associated ICH bundle:** Neurocritical Care Society / SCCM antithrombotic reversal guideline [5], with concordant recommendations in AHA/ASA 2022 [1], ESO/EANS 2025 [2], and the 2020 ACC bleeding decision pathway [4]. Tranexamic acid dose and fibrinogen goal after a lytic: AHA/ASA 2026 acute ischemic stroke guideline, Table 5 [31].',
    citation: [1, 2, 4, 5, 31],
    treatment: {
      firstLine: {
        drug: 'Protamine',
        dose: '1 mg per 100 units UFH (max 50 mg)',
        route: 'IV slow push',
        frequency: 'Once',
        duration: 'Single dose',
        notes: 'For UFH given in prior 2-3h. Onset 5 min. For LMWH: 1 mg per 1 mg enoxaparin if within 8h (partial reversal ~60%).',
      },
      alternative: {
        drug: 'TXA + Cryoprecipitate (tPA-associated ICH)',
        dose: 'TXA 1 g IV + Cryoprecipitate 10 units',
        route: 'IV',
        frequency: 'Once',
        duration: 'Single dose',
        notes: 'For thrombolysis-associated ICH. Fibrinogen goal at least 150 mg/dL. No guideline recommends platelets; consider if below 100,000.',
      },
      monitoring: 'Check PTT 15 min after protamine. Fibrinogen level for tPA-associated ICH.',
    },
    next: 'ich-bp',
    summary: 'Protamine sulfate 1mg per 100U heparin given in last 2-3h — max 50mg, watch for anaphylaxis',
    safetyLevel: 'critical',
  },

  {
    id: 'ich-coag-adj',
    type: 'info',
    module: 2,
    title: 'Hemostatic Adjuncts',
    body: '**Not on anticoagulation — consider adjunct measures:**\n\n**Tranexamic acid (TXA):**\n• [TXA](#/drug/tranexamic-acid/ich hemostasis) 1 g IV over 10 min (within 3h of onset)\n• Significant reduction in hematoma expansion (OR 0.82)\n• Did NOT improve mortality or functional outcomes in TICH-2\n• May be considered — TICH-3 trial underway\n\n**Antiplatelet agents:**\n• Platelet transfusion is **NOT recommended** (PATCH trial — worse outcomes)\n• [Desmopressin (DDAVP)](#/drug/desmopressin/ich antiplatelet) 0.3 mcg/kg IV may be considered (limited evidence, DASH pilot)\n\n**Thrombocytopenia:**\n• Target platelets >100,000 if possible\n• Transfuse platelets if count <100,000\n\n**Coagulation factors:**\n• Check fibrinogen — supplement with cryoprecipitate if <200 mg/dL\n• Correct any identified coagulopathy\n\n**PATCH harm signal — the basis for "do not transfuse platelets":** PATCH was a randomised, open-label, phase 3 trial (n=190, 41 sites) of platelet transfusion vs standard care in supratentorial ICH in patients on antiplatelet therapy. Platelet transfusion **increased** the odds of death or dependence at 3 months: adjusted common OR 2.05 (95% CI 1.18–3.56, p=0.0114). Serious adverse events during admission occurred in 42% vs 29%, and in-hospital death in 24% vs 17%; 24h ICH volume growth did not differ. The authors concluded platelet transfusion "cannot be recommended for this indication in clinical practice" [6]. **Scope limit:** PATCH enrolled only antiplatelet-exposed patients with supratentorial ICH; it did not study transfusion for thrombocytopenia, which is the separate indication addressed above.\n\n**Basis for the TXA statement:** TICH-2 (n=2325, 124 sites, 12 countries) found no significant difference in functional status at day 90 — adjusted OR 0.88 (95% CI 0.76–1.03, p=0.11) [22].\n\n**Basis for the DDAVP statement:** Naidech et al. (n=14, single-arm) gave desmopressin IV and showed improved platelet activity (PFA-EPI closure time 192±18 → 124±15 s, p=0.01) but did not measure hematoma growth or outcomes [23]. The DASH phase-2 feasibility RCT (n=54) reported death or dependence (mRS >4) at day 90 in 6/27 (22%) desmopressin vs 10/27 (37%) placebo — not powered for efficacy [24].',
    citation: [1, 2, 6, 22, 23, 24],
    treatment: {
      firstLine: {
        drug: 'Tranexamic acid (TXA)',
        dose: '1 g',
        route: 'IV over 10 min',
        frequency: 'Once',
        duration: 'Single dose',
        notes: 'Give within 3h of onset. Reduces hematoma expansion but no proven mortality benefit (TICH-2).',
      },
      alternative: {
        drug: 'Desmopressin (DDAVP)',
        dose: '0.3 mcg/kg',
        route: 'IV',
        frequency: 'Once',
        duration: 'Single dose',
        notes: 'Consider for patients on antiplatelet agents. Limited evidence (DASH pilot). Do NOT transfuse platelets (PATCH trial: worse outcomes).',
      },
      monitoring: 'Platelet count (target >100,000). Fibrinogen level (target >200 mg/dL, supplement with cryoprecipitate if low).',
    },
    next: 'ich-bp',
    summary: 'Platelets if <100K, cryoprecipitate if fibrinogen <200 — TXA may reduce hematoma expansion',
    skippable: true,
  },

  // =====================================================================
  // MODULE 3: BLOOD PRESSURE MANAGEMENT
  // =====================================================================

  {
    id: 'ich-bp',
    type: 'info',
    module: 3,
    title: 'Blood Pressure Control',
    body: '**Treat pain and anxiety FIRST** — hypertension may be secondary. Proper analgesia/sedation (especially in intubated patients) can significantly improve BP.\n\n**AHA/ASA 2022 BP Targets:**\n• SBP 150–220 → target **130–150 mmHg** (reasonable)\n• SBP >220 → target **140–180 mmHg** (less evidence)\n• **Avoid SBP <130** — potentially harmful\n• **Avoid drops >70 mmHg** in first hour\n\n**Timing:** Maximum benefit when started immediately (hematoma expansion risk highest in first 3h). Transition to oral agents after >24h if stable.\n\n**Preferred IV agents:**\n• [Clevidipine](#/drug/clevidipine/ich blood pressure) — smoothest titration (initial t½ ~1 min)\n• [Nicardipine](#/drug/nicardipine/ich blood pressure) — more widely available, less expensive\n• [Labetalol](#/drug/labetalol/ich blood pressure) — bolus dosing option\n\n**Avoid:** Nitroprusside, nitroglycerin, hydralazine — may increase ICP.\n\n**Basis for these BP targets:** INTERACT2 randomised 2,839 patients with SBP 150–220 to intensive lowering (SBP <140 within 1h) vs guideline treatment (<180); the primary outcome of death or major disability was not significantly reduced, though an ordinal analysis of the modified Rankin Scale favoured intensive treatment [7]. ATACH-2 randomised 1,000 patients to SBP 110–139 vs 140–179 and found no reduction in death or disability, with more renal adverse events in the intensive arm [8]. AHA/ASA 2022 [1] and ESO/EANS 2025 [2] synthesise these two trials into the targets stated above, including the cautions against SBP <130 and against reductions >70 mmHg in the first hour.',
    citation: [1, 2, 7, 8],
    treatment: {
      firstLine: {
        drug: 'Nicardipine',
        dose: '5 mg/h, titrate by 2.5 mg/h q5-15min (max 15 mg/h)',
        route: 'IV infusion',
        frequency: 'Continuous',
        duration: 'Until stable, then transition to PO >24h',
        notes: 'Target SBP 130-150 if presenting SBP 150-220. Avoid SBP <130 or drops >70 mmHg in first hour.',
      },
      alternative: {
        drug: 'Labetalol',
        dose: '10-20 mg IV q10-20min (max 300 mg) or 0.5-2 mg/min infusion',
        route: 'IV',
        frequency: 'q10-20min boluses or continuous infusion',
        duration: 'Until stable',
        notes: 'Alternative if CCB contraindicated. Clevidipine (1-2 mg/h, titrate q90sec) has smoothest titration if available.',
      },
      monitoring: 'Arterial line preferred. BP q5min during titration. Neuro checks q1h. Target SBP 130-150.',
    },
    next: 'ich-location',
    summary: 'Target SBP 130-150 in first 6h (INTERACT2) — nicardipine or clevidipine infusion preferred',
    safetyLevel: 'critical',
  },

  // =====================================================================
  // MODULE 4: SURGICAL CONSIDERATIONS
  // =====================================================================

  {
    id: 'ich-location',
    type: 'question',
    module: 4,
    title: 'Hematoma Location',
    body: 'Hematoma location determines surgical approach and prognosis.\n\n**Supratentorial (most common):**\n• Basal ganglia/external capsule (60–65%)\n• Thalamus (15–20%)\n• Lobar (cortical)\n\n**Infratentorial:**\n• Cerebellar (5–10%) — unique urgency\n• Pontine (5%) — poor prognosis regardless\n\n**Intraventricular extension** occurs in >40% and worsens prognosis.',
    citation: [1, 3],
    options: [
      {
        label: 'Supratentorial',
        description: 'Basal ganglia, thalamic, or lobar hemorrhage',
        next: 'ich-supra-surg',
      },
      {
        label: 'Cerebellar',
        description: 'Posterior fossa — risk of brainstem compression',
        next: 'ich-cerebellar-surg',
        urgency: 'critical',
      },
      {
        label: 'Brainstem (pontine)',
        description: 'Usually non-surgical — supportive care, EVD if hydrocephalus',
        next: 'ich-seizures',
      },
      {
        label: 'Significant Intraventricular Hemorrhage',
        description: 'Blood in ventricles ± hydrocephalus',
        next: 'ich-ivh-evd',
        urgency: 'urgent',
      },
    ],
    summary: 'Location guides neurosurgical consultation: supratentorial vs cerebellar vs brainstem vs intraventricular',
  },

  {
    id: 'ich-supra-surg',
    type: 'info',
    module: 4,
    title: 'Supratentorial Hematoma',
    body: '**Evidence for surgical evacuation is limited:**\n\n**STICH Trial** (1,033 patients): No benefit from early surgery overall. Possible trend toward benefit for hematomas within 1 cm of cortical surface and lobar hemorrhage with GCS 9–12.\n\n**STICH II Trial** (601 patients): Focused on predicted surgical benefit subgroup — still no significant difference vs conservative management.\n\n**Possible indications for craniotomy:**\n• Large hematoma with significant midline shift\n• Elevated ICP refractory to medical management\n• Hemorrhage secondary to resectable lesion (AVM, tumor)\n• Lobar location, no IVH extension, very early presentation\n\n**Minimally invasive surgery (MIS):** ENRICH (n=300; lobar or anterior basal ganglia ICH 30–80 mL, surgery within 24h) showed better 180-day functional outcome with minimally invasive evacuation plus medical care vs medical care alone, with 30-day mortality 9.3% vs 18.0%; the benefit was attributable to lobar hemorrhages, with no clear difference in anterior basal ganglia hemorrhages. ESO/EANS 2025 suggests minimally invasive evacuation to reduce mortality and improve functional outcome; the effect in deep hematomas remains uncertain [2]. MISTIE III (catheter plus alteplase) did not meet its primary functional endpoint [25]. Discuss MIS early with neurosurgery for lobar ICH 30–80 mL presenting within 24h.\n\n**Decompressive hemicraniectomy:** Consider for massive edema with impending herniation when other options exhausted.\n\nConsult neurosurgery for all supratentorial ICH — even if medical management planned initially.\n\n**Basis for the MISTIE statement:** MISTIE III was an open-label, blinded-endpoint phase 3 trial at 78 hospitals in supratentorial ICH ≥30 mL, randomising image-guided catheter evacuation plus alteplase 1.0 mg q8h (up to 9 doses, targeting residual clot ≤15 mL) vs standard medical care; it did not meet its primary functional-outcome endpoint [25]. **Basis for the craniotomy indications listed above:** AHA/ASA 2022 [1] and ESO/EANS 2025 [2], which grade routine early craniotomy for supratentorial ICH as not beneficial, reserving surgery for deterioration or life-threatening mass effect.',
    citation: [1, 2, 9, 10, 11, 25],
    next: 'ich-seizures',
    summary: 'Supratentorial ICH: neurosurgery for large (>30mL), superficial, or deteriorating — deep basal ganglia usually conservative',
  },

  {
    id: 'ich-cerebellar-surg',
    type: 'info',
    module: 4,
    title: 'Cerebellar Hematoma — Surgical Emergency',
    body: '**The cerebellum is unique — patients may deteriorate rapidly (12–24h).**\n\nRisks of cerebellar hemorrhage:\n• Direct brainstem compression → catastrophic damage\n• 4th ventricle compression → obstructive hydrocephalus\n• Upward transtentorial herniation\n\n**Paradox:** Cerebellar ICH patients tend to have better prognosis than other ICH types IF timely surgical intervention is performed.\n\n**AHA/ASA 2022 — Immediate surgical evacuation if:**\n• Hematoma volume **>15 mL**\n• Neurological deterioration\n• Brainstem compression\n• Hydrocephalus\n\n**Important:** Ventriculostomy (EVD) alone without posterior fossa decompression is **NOT recommended** — increases risk of upward transtentorial herniation.\n\nEVD pressure may not accurately reflect posterior fossa pressure.\n\nConsult neurosurgery **immediately** — this is a time-critical surgical emergency.\n\n**Basis for the >15 mL threshold:** Kuramatsu et al. pooled individual participant data from 4 observational ICH cohorts (6,580 patients, 64 US and German hospitals, 2006–2015); of 578 cerebellar ICH patients, 152 surgical were propensity-matched to 152 conservative. Evacuation of hematomas **≥15 mL** was associated with improved survival (74.5% vs 45.1%, p<0.001) without improving functional outcome, whereas evacuation of hematomas **≤12 mL** appeared harmful (favorable outcome 30.6% vs 62.3%, p=0.003) [26]. This analysis is what AHA/ASA 2022 [1] and ESO/EANS 2025 [2] cite for the >15 mL volume indication.',
    citation: [1, 2, 26],
    next: 'ich-seizures',
    summary: 'Cerebellar ICH >3 cm (≈ >15 mL) or hydrocephalus/brainstem compression = emergent surgical evacuation — rapid herniation risk',
    safetyLevel: 'critical',
  },

  {
    id: 'ich-ivh-evd',
    type: 'info',
    module: 4,
    title: 'Intraventricular Hemorrhage & EVD',
    body: '**IVH occurs in >40% of ICH patients and worsens prognosis.**\n\nComplications:\n• Hydrocephalus and elevated ICP\n• Central (neurogenic) fever\n\n**External Ventricular Drain (EVD):**\n• **Indicated** for hydrocephalus contributing to reduced consciousness\n• Ideal candidate: initially well, then develops hydrocephalus with neuroworsening\n• **Caveat:** EVD increases survival but may not increase rate of good neurologic outcome\n\n**Intraventricular tPA (CLEAR III Trial):**\n• 500 patients randomized to intraventricular tPA vs saline via EVD\n• Improved survival but did NOT increase good functional outcomes\n• May be considered when: predominantly IVH without large parenchymal hematoma, and hydrocephalus might resolve with clot dissolution\n\nConsult neurosurgery for EVD placement. Monitor ICP continuously.',
    citation: [1, 12, 13],
    next: 'ich-seizures',
    summary: 'Intraventricular hemorrhage with hydrocephalus: emergent EVD placement by neurosurgery',
    safetyLevel: 'critical',
  },

  // =====================================================================
  // MODULE 5: ICU MANAGEMENT
  // =====================================================================

  {
    id: 'ich-seizures',
    type: 'info',
    module: 5,
    title: 'Seizure Management',
    body: '**Incidence:** ~10% convulsive seizures; subclinical seizure rate is substantially higher.\n\n**Risk factors:**\n• Cortical involvement (lobar hemorrhages)\n• Coexisting subarachnoid or subdural hemorrhage\n• Rebleeding\n\n**Continuous EEG monitoring indications:**\n• Impaired consciousness disproportionate to CT findings\n• Unexplained fluctuations in mental status\n• Any witnessed seizure or clinical signs of seizure\n\n**Treatment:**\n• **Seizure prophylaxis is NOT recommended** — prior evidence showed no benefit with phenytoin, and phenytoin has numerous side effects\n• **Treat witnessed seizure, EEG seizure, or nonconvulsive status epilepticus:**\n  – [Levetiracetam](#/drug/levetiracetam/ich seizure) 20 mg/kg IV (max 3000 mg) — preferred first-line\n  – Avoid phenytoin (may worsen outcomes in ICH)\n\n**Basis:** The recommendation against routine prophylaxis and in favour of treating only clinical or electrographic seizures is AHA/ASA 2022 [1] and ESO/EANS 2025 [2]. Reference [15] is the superseded AHA/ASA 2015 ICH guideline, retained here only to show where the earlier phenytoin-prophylaxis position came from — it has been replaced by [1]. Pathophysiology and seizure-risk background: [14].',
    citation: [1, 2, 14, 15],
    treatment: {
      firstLine: {
        drug: 'Levetiracetam',
        dose: '20 mg/kg IV (max 3000 mg)',
        route: 'IV',
        frequency: 'Loading dose, then q12h maintenance',
        duration: 'Acute phase, taper per neurology',
        notes: 'Preferred first-line. Treat witnessed seizure, EEG seizure, or NCSE only. Prophylaxis NOT recommended.',
      },
      monitoring: 'Continuous EEG if impaired consciousness disproportionate to CT, unexplained mental status changes, or witnessed seizure.',
    },
    next: 'ich-icp-fever',
    summary: 'Treat clinical or EEG seizures with levetiracetam — seizure prophylaxis NOT recommended (AHA/ASA 2022)',
  },

  {
    id: 'ich-icp-fever',
    type: 'info',
    module: 5,
    title: 'ICP, Sodium & Fever',
    body: '**Intracranial Pressure:**\n• ICP elevation from mass effect, perihematomal edema, and/or obstructive hydrocephalus\n• **Edema peaks at ~5–6 days** — anticipate delayed neurological deterioration\n• Boluses of hypertonic saline or hypertonic bicarbonate for acute ICP crisis (bridge to EVD or surgery)\n• Routine hypertonic saline not supported by evidence\n\n**Sodium:**\n• Avoid hyponatremia or rapid decreases in sodium — worsens cerebral edema\n• Target Na >135 mEq/L\n\n**Fever:**\n• Treat aggressively with [acetaminophen](#/drug/acetaminophen/analgesia) — also provides analgesic benefit\n• **Neurogenic fever** may occur, especially with IVH extension — diagnosis of exclusion\n• Work up infection first (blood/urine cultures, CXR)\n• For refractory neurogenic fever: bromocriptine\n• INTREPID trial: automated surface cooling does NOT improve outcomes — do not use enforced normothermia devices routinely\n\n**Basis for the INTREPID statement:** INTREPID was an open-label RCT with blinded outcome assessment in 686 critically ill stroke patients across 43 ICUs in 7 countries, comparing automated surface temperature management targeted to 37.0 °C for up to 14 days vs standardised tiered fever treatment at ≥38 °C. Fever burden fell, but 3-month modified Rankin shift analysis showed no functional benefit, and 8% could not tolerate the device (shivering/discomfort) [27]. **Basis for the ICP, sodium, and perihematomal-edema statements:** AHA/ASA 2022 [1], ESO/EANS 2025 [2], and [16]; edema time course and mechanism: [14].',
    citation: [1, 2, 14, 16, 27],
    next: 'ich-dvt',
    summary: 'Treat fever with acetaminophen and work up infection; do not use automated cooling devices or prophylactic normothermia routinely (INTREPID: no functional benefit)',
    safetyLevel: 'warning',
  },

  {
    id: 'ich-dvt',
    type: 'info',
    module: 5,
    title: 'DVT Prophylaxis',
    body: '**AHA/ASA 2022 recommendations:**\n\n**Immediately:**\n• Intermittent pneumatic compression (IPC) — start on admission\n\n**After 24–48 hours:**\n• If ICH has demonstrated stability on serial imaging:\n  – Low-dose [UFH](#/drug/ufh/dvt prophylaxis) 5000 units SQ q8–12h\n  – OR [Enoxaparin](#/drug/enoxaparin/vte prophylaxis) 40 mg SQ daily\n  – Starting chemical DVT prophylaxis is reasonable\n\n**Caution:**\n• Patients with underlying coagulopathy or imaging evidence of ongoing hemorrhage expansion may require individualized approach\n• Weigh bleeding risk vs thromboembolism risk (ICH patients are immobilized, high VTE risk)\n\nHigh-risk for DVT: immobilization, weakness/paralysis, older age, obesity.',
    citation: [1, 2],
    treatment: {
      firstLine: {
        drug: 'Enoxaparin',
        dose: '40 mg',
        route: 'SQ',
        frequency: 'Daily',
        duration: 'Until ambulatory',
        notes: 'Start after 24-48h if ICH stable on serial imaging. Use IPC immediately on admission.',
      },
      alternative: {
        drug: 'UFH (unfractionated heparin)',
        dose: '5000 units',
        route: 'SQ',
        frequency: 'q8-12h',
        duration: 'Until ambulatory',
        notes: 'Alternative to enoxaparin. Individualize if coagulopathy or ongoing expansion.',
      },
      monitoring: 'Serial CT to confirm hemorrhage stability before starting chemical prophylaxis. Monitor for signs of DVT/PE.',
    },
    next: 'ich-disposition',
    summary: 'Start DVT prophylaxis (pneumatic compression) immediately; pharmacologic prophylaxis at 24–48h if hematoma stable on repeat imaging',
  },

  // =====================================================================
  // MODULE 6: DISPOSITION & PROGNOSIS
  // =====================================================================

  {
    id: 'ich-disposition',
    type: 'result',
    module: 6,
    title: 'Disposition & Prognosis',
    body: '**All ICH patients → ICU admission** for continuous neuro monitoring and BP management.\n\n**Ongoing care:**\n• Neuro checks q1h minimum (more frequent during acute phase)\n• Serial CT: 6h, 24h, and with any neuro decline\n• ICP monitoring if EVD placed\n• Transition IV antihypertensives to PO after >24h if stable\n• DVT prophylaxis per protocol\n• Early rehabilitation consultation\n• Goals of care discussion with family — especially for severe ICH\n\n**Prognostication:**\n• [ICH Score](#/calculator/ich-score) — 30-day mortality prediction (0–6 points)\n• [FUNC Score](#/calculator/func-score) — 90-day functional independence (0–11 points)\n• [Prognostication Details & Limitations](#/info/ich-prognostication)\n\n**Overall prognosis:**\n• 30-day mortality: ~40%\n• 1-year survival: ~50%\n• Functional independence at 1 year: ~20%\n\n**[Cerebral Amyloid Angiopathy](#/info/ich-caa)** — if lobar ICH in elderly, normotensive patient\n\nRestart anticoagulation decisions should be individualized (typically deferred ≥4 weeks, and avoided entirely in CAA).\n\n**Basis for the prognostic tools and figures above:** The **ICH Score** (0–6) was derived at UCSF from consecutive acute ICH admissions; independent predictors of 30-day mortality were GCS, age >80, ICH volume, infratentorial origin, and IVH. All patients scoring 0 survived and all scoring 5 died [28]. The **FUNC Score** (0–11) was derived and validated in 629 consecutive ICH patients using age, GCS, ICH location, volume, and pre-ICH cognitive impairment; no patient scoring ≤4 achieved 90-day functional independence, while >80% of those scoring 11 did [29]. Both are prognostic aids only — neither should be used alone to justify withdrawal of care. Epidemiologic mortality and disability figures: [1], [3], [16].',
    recommendation: 'Admit to ICU. Serial CT at 6h and 24h. IPC for DVT. Transition to PO antihypertensives when stable >24h. Early rehab and goals-of-care discussions.',
    confidence: 'definitive',
    citation: [1, 2, 3, 16, 28, 29],
    calculatorLinks: [
      { id: 'ich-score', label: 'ICH Score' },
      { id: 'func-score', label: 'FUNC Score' },
    ],
    summary: 'ICU admission for all ICH — neuro checks q1h, repeat CT at 6h or with clinical change',
  },

];

export const ICH_NODE_COUNT = ICH_NODES.length;

// -------------------------------------------------------------------
// Module Labels (for progress indicator)
// -------------------------------------------------------------------

export const ICH_MODULE_LABELS = [
  'Initial Assessment',
  'Coagulation Optimization',
  'Blood Pressure Control',
  'Surgical Considerations',
  'ICU Management',
  'Disposition & Prognosis',
];

// -------------------------------------------------------------------
// Evidence Citations
// -------------------------------------------------------------------

export const ICH_CRITICAL_ACTIONS = [
  { text: 'Do NOT delay anticoagulant reversal for labs - start empiric reversal immediately', nodeId: 'ich-anticoag' },
  { text: 'Warfarin ICH: 4-factor PCC fixed 1000 IU (PROPER-3) or institutional INR-tiered 25-50 IU/kg + Vitamin K 10 mg IV - target INR <1.4', nodeId: 'ich-warfarin-rev' },
  { text: 'Dabigatran ICH: Idarucizumab 5g IV (two 2.5g boluses) - immediate complete reversal', nodeId: 'ich-dabi-rev' },
  { text: 'Xa inhibitor ICH: 4-factor PCC 50 IU/kg - most widely available option', nodeId: 'ich-xa-rev' },
  { text: 'Target SBP 130-150 mmHg with nicardipine or clevidipine - avoid drops >70 mmHg first hour', nodeId: 'ich-bp' },
  { text: 'Do NOT transfuse platelets for antiplatelet-associated ICH (PATCH trial: worse outcomes)', nodeId: 'ich-coag-adj' },
  { text: 'Cerebellar hematoma >15 mL: immediate surgical evacuation - do NOT just place EVD', nodeId: 'ich-cerebellar-surg' },
  { text: 'Seizure prophylaxis NOT recommended - treat only witnessed or EEG-confirmed seizures', nodeId: 'ich-seizures' },
  { text: 'IPC immediately, chemical DVT prophylaxis after 24-48h if ICH stable on repeat CT', nodeId: 'ich-dvt' },
  { text: 'Perihematomal edema peaks at 5-6 days - anticipate delayed deterioration', nodeId: 'ich-icp-fever' },
];

export const ICH_CITATIONS: Citation[] = [
  { num: 1, text: 'Greenberg SM, Ziai WC, Cordonnier C, et al. 2022 Guideline for the Management of Patients With Spontaneous Intracerebral Hemorrhage: A Guideline From the American Heart Association/American Stroke Association. Stroke. 2022;53(7):e282-e361. doi:10.1161/STR.0000000000000407. PMID: 35579034. (Current AHA/ASA guideline — supersedes the 2015 guideline listed at [15].)' },
  { num: 2, text: 'Steiner T, Purrucker JC, Aguiar de Sousa D, et al. European Stroke Organisation (ESO) and European Association of Neurosurgical Societies (EANS) guideline on stroke due to spontaneous intracerebral haemorrhage. Eur Stroke J. 2025;10(4):1007-1086. doi:10.1177/23969873251340815. PMID: 40401775. PMCID: PMC12098356 (free full text).' },
  { num: 3, text: 'Nobleza COS. Intracerebral Hemorrhage. Continuum (Minneap Minn). 2021;27(5):1246-1277. doi:10.1212/CON.0000000000001018. PMID: 34618759.' },
  { num: 4, text: 'Tomaselli GF, Mahaffey KW, Cuker A, et al. 2020 ACC Expert Consensus Decision Pathway on Management of Bleeding in Patients on Oral Anticoagulants: A Report of the American College of Cardiology Solution Set Oversight Committee. J Am Coll Cardiol. 2020;76(5):594-622. doi:10.1016/j.jacc.2020.04.053. PMID: 32680646.' },
  { num: 5, text: 'Frontera JA, Lewin JJ 3rd, Rabinstein AA, et al. Guideline for Reversal of Antithrombotics in Intracranial Hemorrhage: A Statement for Healthcare Professionals from the Neurocritical Care Society and Society of Critical Care Medicine. Neurocrit Care. 2016;24(1):6-46. doi:10.1007/s12028-015-0222-x. PMID: 26714677. (Executive summary: Crit Care Med. 2016;44(12):2251-2257. doi:10.1097/CCM.0000000000002057. PMID: 27858808.)' },
  { num: 6, text: 'Baharoglu MI, Cordonnier C, Al-Shahi Salman R, et al; PATCH Investigators. Platelet transfusion versus standard care after acute stroke due to spontaneous cerebral haemorrhage associated with antiplatelet therapy (PATCH): a randomised, open-label, phase 3 trial. Lancet. 2016;387(10038):2605-2613. doi:10.1016/S0140-6736(16)30392-0. PMID: 27178479. (HARM SIGNAL: adjusted common OR 2.05, 95% CI 1.18-3.56, p=0.0114 for death or dependence at 3 months with platelet transfusion.)' },
  { num: 7, text: 'Anderson CS, Heeley E, Huang Y, et al; INTERACT2 Investigators. Rapid blood-pressure lowering in patients with acute intracerebral hemorrhage. N Engl J Med. 2013;368(25):2355-2365. doi:10.1056/NEJMoa1214609. PMID: 23713578.' },
  { num: 8, text: 'Qureshi AI, Palesch YY, Barsan WG, et al; ATACH-2 Trial Investigators. Intensive Blood-Pressure Lowering in Patients with Acute Cerebral Hemorrhage. N Engl J Med. 2016;375(11):1033-1043. doi:10.1056/NEJMoa1603460. PMID: 27276234.' },
  { num: 9, text: 'Mendelow AD, Gregson BA, Fernandes HM, et al; STICH Investigators. Early surgery versus initial conservative treatment in patients with spontaneous supratentorial intracerebral haematomas in the International Surgical Trial in Intracerebral Haemorrhage (STICH): a randomised trial. Lancet. 2005;365(9457):387-397. doi:10.1016/S0140-6736(05)17826-X. PMID: 15680453.' },
  { num: 10, text: 'Mendelow AD, Gregson BA, Rowan EN, et al; STICH II Investigators. Early surgery versus initial conservative treatment in patients with spontaneous supratentorial lobar intracerebral haematomas (STICH II): a randomised trial. Lancet. 2013;382(9890):397-408. doi:10.1016/S0140-6736(13)60986-1. PMID: 23726393.' },
  { num: 11, text: 'Schrag M, Kirshner H. Management of Intracerebral Hemorrhage: JACC Focus Seminar. J Am Coll Cardiol. 2020;75(15):1819-1831. doi:10.1016/j.jacc.2019.10.066. PMID: 32299594.' },
  { num: 12, text: 'Nieuwkamp DJ, de Gans K, Rinkel GJ, Algra A. Treatment and outcome of severe intraventricular extension in patients with subarachnoid or intracerebral hemorrhage: a systematic review of the literature. J Neurol. 2000;247(2):117-121. doi:10.1007/PL00007792. PMID: 10751114.' },
  { num: 13, text: 'Hanley DF, Lane K, McBee N, et al; CLEAR III Investigators. Thrombolytic removal of intraventricular haemorrhage in treatment of severe stroke: results of the randomised, multicentre, multiregion, placebo-controlled CLEAR III trial. Lancet. 2017;389(10069):603-611. doi:10.1016/S0140-6736(16)32410-2. PMID: 28081952.' },
  { num: 14, text: 'Magid-Bernstein J, Girard R, Polster S, et al. Cerebral Hemorrhage: Pathophysiology, Treatment, and Future Directions. Circ Res. 2022;130(8):1204-1229. doi:10.1161/CIRCRESAHA.121.319949. PMID: 35420918. PMCID: PMC10032582 (free full text).' },
  { num: 15, text: 'SUPERSEDED — Hemphill JC 3rd, Greenberg SM, Anderson CS, et al. Guidelines for the Management of Spontaneous Intracerebral Hemorrhage: A Guideline for Healthcare Professionals From the American Heart Association/American Stroke Association. Stroke. 2015;46(7):2032-2060. doi:10.1161/STR.0000000000000069. PMID: 26022637. Retained for historical context only; replaced by the 2022 AHA/ASA guideline at [1].' },
  { num: 16, text: 'O\'Carroll CB, Brown BL, Freeman WD. Intracerebral Hemorrhage: A Common yet Disproportionately Deadly Stroke Subtype. Mayo Clin Proc. 2021;96(6):1639-1654. doi:10.1016/j.mayocp.2020.10.034. PMID: 33952393.' },
  { num: 17, text: 'Kothari RU, Brott T, Broderick JP, et al. The ABCs of measuring intracerebral hemorrhage volumes. Stroke. 1996;27(8):1304-1305. doi:10.1161/01.STR.27.8.1304. PMID: 8711791. (Source of the ABC/2 bedside volume formula; R-squared 0.96 vs planimetry, intraclass correlation 0.99.)' },
  { num: 18, text: 'Pollack CV Jr, Reilly PA, van Ryn J, et al. Idarucizumab for Dabigatran Reversal - Full Cohort Analysis (RE-VERSE AD). N Engl J Med. 2017;377(5):431-441. doi:10.1056/NEJMoa1707278. PMID: 28693366. (Source of the 5 g / two 2.5 g bolus dose.)' },
  { num: 19, text: 'Connolly SJ, Crowther M, Eikelboom JW, et al; ANNEXA-4 Investigators. Full Study Report of Andexanet Alfa for Bleeding Associated with Factor Xa Inhibitors. N Engl J Med. 2019;380(14):1326-1335. doi:10.1056/NEJMoa1814051. PMID: 30730782. PMCID: PMC6699827.' },
  { num: 20, text: 'Connolly SJ, Sharma M, Cohen AT, et al; ANNEXA-I Investigators. Andexanet for Factor Xa Inhibitor-Associated Acute Intracerebral Hemorrhage. N Engl J Med. 2024;390(19):1745-1755. doi:10.1056/NEJMoa2313040. PMID: 38749032. (HARM SIGNAL: thrombotic events 10.3% vs 5.6%; ischemic stroke 6.5% vs 1.5%.)' },
  { num: 21, text: 'US Food and Drug Administration. FDA Safety Communication / voluntary withdrawal of the Andexxa (coagulation factor Xa [recombinant], inactivated-zhzo) biologics license application; US commercial availability ceased 22 December 2025 after FDA determined thromboembolic risks outweighed benefits. US Food and Drug Administration. Update on the Safety of Andexxa (coagulation factor Xa [recombinant], inactivated-zhzo). 18 December 2025: FDA considers risks to outweigh benefits; manufacturer requested voluntary BLA withdrawal and ended US commercial sales by 22 December 2025. https://www.fda.gov/vaccines-blood-biologics/safety-availability-biologics/update-safety-andexxa' },
  { num: 22, text: 'Sprigg N, Flaherty K, Appleton JP, et al; TICH-2 Investigators. Tranexamic acid for hyperacute primary IntraCerebral Haemorrhage (TICH-2): an international randomised, placebo-controlled, phase 3 superiority trial. Lancet. 2018;391(10135):2107-2115. doi:10.1016/S0140-6736(18)31033-X. PMID: 29778325. PMCID: PMC5976950 (free full text). (Primary outcome mRS at day 90: adjusted OR 0.88, 95% CI 0.76-1.03, p=0.11.)' },
  { num: 23, text: 'Naidech AM, Maas MB, Levasseur-Franklin KE, et al. Desmopressin improves platelet activity in acute intracerebral hemorrhage. Stroke. 2014;45(8):2451-2453. doi:10.1161/STROKEAHA.114.006061. PMID: 25005444.' },
  { num: 24, text: 'Desborough MJR, Al-Shahi Salman R, Stanworth SJ, et al. Desmopressin for patients with spontaneous intracerebral haemorrhage taking antiplatelet drugs (DASH): a UK-based, phase 2, randomised, placebo-controlled, multicentre feasibility trial. Lancet Neurol. 2023;22(7):557-567. doi:10.1016/S1474-4422(23)00157-6.' },
  { num: 25, text: 'Hanley DF, Thompson RE, Rosenblum M, et al; MISTIE III Investigators. Efficacy and safety of minimally invasive surgery with thrombolysis in intracerebral haemorrhage evacuation (MISTIE III): a randomised, controlled, open-label, blinded endpoint phase 3 trial. Lancet. 2019;393(10175):1021-1032. doi:10.1016/S0140-6736(19)30195-3. PMID: 30739747. PMCID: PMC6894906 (free full text).' },
  { num: 26, text: 'Kuramatsu JB, Biffi A, Gerner ST, et al. Association of Surgical Hematoma Evacuation vs Conservative Treatment With Functional Outcome in Patients With Cerebellar Intracerebral Hemorrhage. JAMA. 2019;322(14):1392-1403. doi:10.1001/jama.2019.13014. PMID: 31593272. PMCID: PMC6784768 (free full text). (Source of the >15 mL cerebellar evacuation threshold cited by AHA/ASA 2022 and ESO/EANS 2025.)' },
  { num: 27, text: 'Greer DM, Helbok R, Badjatia N, et al; INTREPID Investigators. Fever Prevention in Patients With Acute Vascular Brain Injury: The INTREPID Randomized Clinical Trial. JAMA. 2024;332(18):1525-1534. doi:10.1001/jama.2024.14745. PMCID: PMC11425189 (free full text). ClinicalTrials.gov NCT02996266.' },
  { num: 28, text: 'Hemphill JC 3rd, Bonovich DC, Besmertis L, Manley GT, Johnston SC. The ICH score: a simple, reliable grading scale for intracerebral hemorrhage. Stroke. 2001;32(4):891-897. doi:10.1161/01.STR.32.4.891. PMID: 11283388.' },
  { num: 29, text: 'Rost NS, Smith EE, Chang Y, et al. Prediction of functional outcome in patients with primary intracerebral hemorrhage: the FUNC score. Stroke. 2008;39(8):2304-2309. doi:10.1161/STROKEAHA.107.512202. PMID: 18556582.' },
  { num: 30, text: 'Abdoellakhan RA, Khorsand N, ter Avest E, et al. Fixed Versus Variable Dosing of Prothrombin Complex Concentrate for Bleeding Complications of Vitamin K Antagonists—The PROPER3 Randomized Clinical Trial. Ann Emerg Med. 2022;79(1):20-30. doi:10.1016/j.annemergmed.2021.06.016. PMID: 34535300. (Non-intracranial bleeds only; noninferiority not demonstrated.)' },
  { num: 31, text: 'Prabhakaran S, et al. 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke: AHA/ASA. Stroke. 2026;57:e316-e436. Table 5. doi:10.1161/STR.0000000000000513' },
];

// -------------------------------------------------------------------
// Clinical Notes (for reference table)
// -------------------------------------------------------------------

export const ICH_CLINICAL_NOTES: string[] = [
  'Do NOT delay anticoagulant reversal while awaiting labs — empiric reversal should begin immediately upon identifying the agent.',
  'SBP target 130–150 mmHg when presenting SBP is 150–220. Avoid drops >70 mmHg in the first hour and avoid SBP <130.',
  'Platelet transfusion is NOT recommended for ICH on antiplatelets (PATCH trial — worse outcomes).',
  'Seizure prophylaxis is NOT recommended. Treat only witnessed or EEG-confirmed seizures.',
  'Cerebellar hematoma >15 mL with brainstem compression or hydrocephalus requires immediate surgical evacuation.',
  'EVD alone without posterior fossa decompression is NOT recommended for cerebellar hemorrhage — risk of upward herniation.',
  'Perihematomal edema peaks at ~5–6 days — anticipate delayed deterioration.',
];
