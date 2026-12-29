// -------------------------------------------------------------------
// Anticoagulant Reversal — Clinical Decision Tree
// Category: Heme/Onc
// Source: Farkas IBCC 2025, AHA/ASA 2022, ISTH 2024, ESO/EANS 2025
// -------------------------------------------------------------------
export const ANTICOAG_REVERSAL_NODES = [
    // =====================================================================
    // MODULE 1 — Assessment & Triage
    // =====================================================================
    {
        id: 'acr-start',
        type: 'info',
        module: 1,
        title: 'Anticoagulant Reversal',
        body: '[Reversal Quick Reference](#/info/acr-reversal-summary) — one-glance guide.\n\n**Before reversing, consider:**\n• **How coagulopathic?** Assess ALL meds affecting coagulation + labs. Critically ill patients often have multiple coagulopathies.\n• **Why anticoagulated?** AF or DVT = short interruption generally fine. Mechanical mitral valve = high thrombotic risk.\n• **How important is reversal?** Life-threatening bleeding → aggressive. Minor bleeding → local measures. Minor procedures → often unnecessary.\n• **Cirrhosis or DIC?** INR may not reflect true coagulation state — consider TEG. [1,2,16]',
        images: [{ src: 'images/anticoag-reversal/coagulation-cascade-anticoags.png', alt: 'Coagulation cascade diagram annotated with anticoagulant drug classes showing where warfarin, heparin, dabigatran, and factor Xa inhibitors act in the clotting pathway', caption: 'Anticoagulant mechanism map — warfarin (Factors II,VII,IX,X), UFH/LMWH (Xa + IIa), dabigatran (IIa only), rivaroxaban/apixaban/edoxaban (Xa only). Reversal strategy is agent-specific. (CC BY-SA 4.0)' }],
        citation: [1, 2, 16],
        next: 'acr-bleeding-q',
        summary: 'Before reversing: assess how coagulopathic, why anticoagulated, and how important is reversal — cirrhosis INR may mislead',
        skippable: true,
    },
    {
        id: 'acr-bleeding-q',
        type: 'question',
        module: 1,
        title: 'What Is the Clinical Scenario?',
        body: 'Determine urgency based on bleeding severity and clinical need.',
        citation: [1, 14],
        options: [
            {
                label: 'Life-threatening or major bleeding',
                description: 'ICH, massive GI bleed, hemodynamic instability, or rapidly expanding hematoma',
                next: 'acr-agent-critical',
                urgency: 'critical',
            },
            {
                label: 'Minor bleeding',
                description: 'Hemodynamically stable, no critical organ involvement',
                next: 'acr-agent-minor',
            },
            {
                label: 'Supratherapeutic / no bleeding',
                description: 'Elevated INR or supratherapeutic DOAC level without active bleeding',
                next: 'acr-supra-agent',
            },
            {
                label: 'Pre-procedure reversal',
                description: 'Need to manage anticoagulation before a procedure',
                next: 'acr-pre-proc',
            },
        ],
        summary: 'Triage by urgency: life-threatening = agent-specific reversal, minor = hold dose, supratherapeutic = tiered management',
    },
    // =====================================================================
    // MODULE 2 — Urgent Reversal Protocols
    // =====================================================================
    {
        id: 'acr-agent-critical',
        type: 'question',
        module: 2,
        title: 'Identify the Anticoagulant',
        body: '**Act fast.** For ICH on warfarin, give PCC immediately — do NOT wait for INR result. [1,15]\n\n⚠️ **Massive hemorrhage on unknown anticoagulant:** activate **MTP (1:1:1)** [19] and give **empiric 4-factor PCC 25–50 units/kg** while you identify the specific agent and last dose. Do not delay PCC waiting for agent confirmation in life-threatening bleeding. [1,15]\n\nReview all medications affecting coagulation. Determine last dose and timing.',
        citation: [1, 15, 19],
        options: [
            {
                label: 'Warfarin (Coumadin)',
                description: 'Vitamin K antagonist — check INR',
                next: 'acr-warfarin-critical',
                urgency: 'critical',
            },
            {
                label: 'Dabigatran (Pradaxa)',
                description: 'Direct thrombin inhibitor — check PTT/thrombin time',
                next: 'acr-dabigatran-critical',
                urgency: 'critical',
            },
            {
                label: 'Factor Xa inhibitor',
                description: 'Apixaban (Eliquis), rivaroxaban (Xarelto), edoxaban (Savaysa) — check anti-Xa level',
                next: 'acr-xa-critical',
                urgency: 'critical',
            },
            {
                label: 'Heparin (UFH or LMWH)',
                description: 'Unfractionated heparin or enoxaparin (Lovenox)/dalteparin (Fragmin)',
                next: 'acr-heparin-critical',
            },
            {
                label: 'tPA / Thrombolytics',
                description: 'Post-thrombolysis bleeding — alteplase (Activase), tenecteplase (TNKase)',
                next: 'acr-tpa-critical',
                urgency: 'critical',
            },
            {
                label: 'Antiplatelet agents',
                description: 'Aspirin, clopidogrel (Plavix), prasugrel (Effient), ticagrelor (Brilinta)',
                next: 'acr-antiplatelet',
            },
        ],
        summary: 'Act fast — for ICH on warfarin give PCC immediately without waiting for INR; identify agent and last dose timing',
        safetyLevel: 'critical',
    },
    {
        id: 'acr-warfarin-critical',
        type: 'result',
        module: 2,
        title: 'Urgent Warfarin (Coumadin) Reversal',
        body: '**Two simultaneous therapies — BOTH required:**\n\n**[1] [Vitamin K (phytonadione)](#/drug/vitamin-k/warfarin reversal)** 10 mg IV over 30 minutes\n• Takes 6-12h to work, but prevents INR rebound when PCC wears off (6-8h)\n• **IV only** — SC has erratic absorption, IM causes hematoma\n\n**[2] [4-Factor PCC (Kcentra)](#/drug/pcc-4factor/warfarin reversal)**: Warfarin reversal: 4F-PCC weight- and INR-based dose (table below). Fixed-dose PCC is an institutional-protocol option for non-intracranial bleeding only: PROPER-3 tested fixed 1,000 IU and did NOT demonstrate non-inferiority to weight/INR-based dosing (hemostasis 87.3% vs 89.9%) [23]\n• PROPER-3 excluded intracranial bleeding. For ICH, use the institutional weight-based protocol below.\n• Institutional weight-based protocol (INR-tiered):\n• INR 1.3-2: 15 units/kg (max 1,500 units)\n• INR 2-4: 25 units/kg (max 2,500 units)\n• INR 4-6: 35 units/kg (max 3,500 units)\n• INR >6: 50 units/kg (max 5,000 units)\n• **Alternative if PCC unavailable:** 4 units [FFP](#/drug/ffp/warfarin reversal)\n\n**For ICH:** PCC immediately without waiting for INR. Follow INR q3-6h. [1,2,15]\n\n**Fixed-dose PCC** (non-CNS, non-life-threatening): 1,500 units (or 2,000 if >95 kg or INR >7.5). Repeat INR at 30 min; give more PCC if INR >1.4. [15]',
        citation: [1, 2, 7, 15, 23],
        treatment: {
            firstLine: {
                drug: '4-Factor PCC (Kcentra)',
                dose: 'Warfarin reversal: 4F-PCC fixed dose 1000 IU (PROPER-3) or per institutional protocol. Institutional weight-based protocol (INR-tiered): INR 2-4: 25 units/kg (max 2,500 units) | INR 4-6: 35 units/kg (max 3,500 units) | INR >6: 50 units/kg (max 5,000 units)',
                route: 'IV',
                frequency: 'Once',
                duration: 'Single dose (effect lasts 6-8 hours)',
                notes: 'MUST give with Vitamin K. For ICH: give immediately without waiting for INR. PROPER-3 excluded intracranial bleeding; for ICH use INR-tiered weight-based dosing.',
            },
            alternative: {
                drug: 'Vitamin K (Phytonadione)',
                dose: '10 mg',
                route: 'IV over 30 minutes',
                frequency: 'Once',
                duration: 'Single dose (takes 6-12h to work)',
                notes: 'ALWAYS give with PCC. IV only - SC has erratic absorption, IM causes hematoma.',
            },
            monitoring: 'INR at 30 min post-PCC, then q3-6h. Watch for INR rebound when PCC wears off (6-8h).',
        },
    },
    {
        id: 'acr-dabigatran-critical',
        type: 'result',
        module: 2,
        title: 'Dabigatran (Pradaxa) Reversal',
        body: '**[1] [Idarucizumab (Praxbind)](#/drug/idarucizumab/dabigatran reversal)** — specific reversal agent\n• 5 g IV total: two 2.5 g doses, no more than 15 min apart\n• Monoclonal antibody Fab fragment that binds and inactivates dabigatran\n• Onset: within minutes. Consider if last dose <12-24h (normal renal function)\n• For ICH: consider if dose within past 2-4 days [2]\n\n**[2] If unavailable:** [4-Factor PCC](#/drug/pcc-4factor/doac reversal) [6]\n\n**[3] If ingested <2h:** [Activated Charcoal](#/drug/activated-charcoal/doac decontamination) 50 g\n\n**[4] Hemodialysis** if idarucizumab unavailable — dabigatran is 80% renally cleared, low protein binding (~35%), ~65% removed by dialysis [3]\n\n**Monitoring:** PTT (or thrombin time if available) at baseline, 2-4h after idarucizumab, and q12h\n• Normal TT excludes clinically significant dabigatran effect [3,4]\n• Watch for rebound >12h due to drug redistribution from adipose tissue',
        citation: [2, 3, 4, 6],
        treatment: {
            firstLine: {
                drug: 'Idarucizumab (Praxbind)',
                dose: '5 g total (two 2.5 g vials)',
                route: 'IV',
                frequency: 'Two doses no more than 15 min apart',
                duration: 'Single administration',
                notes: 'Onset within minutes. Consider if last dabigatran dose <12-24h (normal renal function) or within 2-4 days for ICH.',
            },
            alternative: {
                drug: '4-Factor PCC (Kcentra)',
                dose: '50 units/kg (max 5,000 units)',
                route: 'IV',
                frequency: 'Once',
                duration: 'Single dose',
                notes: 'Use if idarucizumab unavailable. Consider hemodialysis as adjunct (removes ~65% of dabigatran).',
            },
            monitoring: 'PTT (or thrombin time) at baseline, 2-4h post-idarucizumab, then q12h. Watch for rebound >12h due to adipose redistribution.',
        },
    },
    {
        id: 'acr-xa-critical',
        type: 'result',
        module: 2,
        title: 'Factor Xa Inhibitor Reversal',
        body: '**Apixaban (Eliquis), Rivaroxaban (Xarelto), Edoxaban (Savaysa), Fondaparinux (Arixtra)**\n\n**[1] [4-Factor PCC (Kcentra)](#/drug/pcc-4factor/doac reversal)** — first-line in the US (off-label for DOACs), where andexanet alfa is no longer marketed [21]\n• CNS bleeding: 50 units/kg (max 5,000 units) [5,6]\n• Non-CNS and all DOAC bleeds: **4F-PCC (off-label for DOACs): 25-50 units/kg IV bolus; use the higher end for life-threatening or intracranial bleeding (50 units/kg), maximum and repeat dosing per institutional protocol.** [22]\n• ⚠️ PCC will NOT change the anti-Xa level (anti-Xa measures DOAC in the body, not clotting factor levels)\n\n**[2] [Andexanet alfa (Andexxa)](#/drug/andexanet/doac reversal) — NO LONGER MARKETED IN THE US** (US sales ended 12/22/2025 [21]). Where available outside the US: specific Xa antidote [1]\n• Not available in the US. Outside-US dosing per local product label.\n• ANNEXA-I (NEJM 2024, n=530): superior hemostatic efficacy vs usual care (mostly PCC) in Xa-associated ICH, stopped early [17]\n• ⚠️ **Thrombotic events 10.3% vs 5.6%** (ischemic stroke 6.5% vs 1.5%) with andexanet vs usual care; no appreciable difference in 30-day death [17]\n• ⚠️ NOT shown superior outside ICH; cost ~$25,000+ per dose vs ~$5,000 for PCC\n• Practical: in the US, use 4-factor PCC; andexanet is not available here. Where andexanet is available outside the US, reserve it for ICH with no acute thrombotic contraindication\n\n**[3] If ingested <2h:** [Activated Charcoal](#/drug/activated-charcoal/doac decontamination) 50 g\n\n**[4] If INR elevated:** [Vitamin K](#/drug/vitamin-k/warfarin reversal) 10 mg IV — exclude concurrent vitamin K deficiency\n\n**NOT dialyzable:** Apixaban/Eliquis (~90% protein bound), Rivaroxaban/Xarelto (~95%). Edoxaban/Savaysa (~50% bound) is somewhat dialyzable.\n\n**Monitoring:**\n• Normal INR argues against significant Xa inhibitor level but doesn\'t exclude it [4]\n• Anti-Xa level correlates well with drug level; normal anti-Xa excludes clinically relevant Xa inhibitors\n• ⚠️ Anti-Xa assays are **unreliable after andexanet** (drug interferes with assay) — do not use to gauge reversal [17]\n• Follow INR after PCC, then q6h (rebounding INR may indicate waning PCC effect) [5]',
        citation: [1, 3, 4, 5, 6, 17, 21, 22],
        treatment: {
            firstLine: {
                drug: '4-Factor PCC (Kcentra)',
                dose: '4F-PCC (off-label for DOACs): 25-50 units/kg IV bolus; use the higher end for life-threatening or intracranial bleeding (50 units/kg), maximum and repeat dosing per institutional protocol.',
                route: 'IV',
                frequency: 'Once',
                duration: 'Single dose',
                notes: 'First-line in the US (off-label for DOACs): andexanet alfa is no longer marketed in the US (US sales ended 12/22/2025). PCC will NOT change anti-Xa level.',
            },
            alternative: {
                drug: 'Andexanet alfa (Andexxa) — NOT marketed in the US',
                dose: 'Not available in the US. Outside-US dosing per local product label.',
                route: 'IV',
                frequency: 'Once',
                duration: '~2 hours',
                notes: 'US sales ended 12/22/2025. Where available outside the US only. ANNEXA-I 2024: superior hemostasis vs usual care, no mortality benefit, higher thrombotic risk (10.3% vs 5.6%; ischemic stroke 6.5% vs 1.5%). Reserve for Xa-ICH with no acute thrombotic contraindication.',
            },
            monitoring: 'INR after PCC, then q6h. Anti-Xa level if available — but UNRELIABLE after andexanet (assay interference). Rebounding INR may indicate waning PCC effect.',
        },
    },
    {
        id: 'acr-heparin-critical',
        type: 'question',
        module: 2,
        title: 'Heparin Type?',
        body: '**In most cases, discontinuing the heparin infusion is sufficient** — UFH has a very short half-life.\n\n[Protamine](#/drug/protamine/heparin reversal) is reserved for **severe bleeding** (e.g., ICH).\n\n⚠️ Protamine may cause anaphylaxis or pulmonary hypertension. Excessive protamine causes paradoxical coagulopathy. [2,13]',
        citation: [2, 13],
        options: [
            {
                label: 'Unfractionated heparin (UFH)',
                description: 'Continuous infusion or bolus dosing',
                next: 'acr-ufh-reversal',
                urgency: 'critical',
            },
            {
                label: 'LMWH (Lovenox, Fragmin)',
                description: 'Enoxaparin, dalteparin — subcutaneous dosing, only partial reversal possible',
                next: 'acr-lmwh-reversal',
                urgency: 'urgent',
            },
        ],
        summary: 'Usually stopping infusion is sufficient (short half-life) — protamine for severe bleeding only; risks anaphylaxis/pulm HTN',
    },
    {
        id: 'acr-ufh-reversal',
        type: 'result',
        module: 2,
        title: 'UFH Reversal — Protamine',
        body: '**[Protamine](#/drug/protamine/heparin reversal)** dosing by time since heparin:\n\n**If given as bolus:**\n• <30 min ago: **1 mg per 100 units** heparin (max 50 mg)\n• 30-60 min: 0.5-0.75 mg per 100 units\n• 1-2h: 0.375-0.5 mg per 100 units\n• 2-6h: 0.25-0.375 mg per 100 units\n\n**If given as infusion:**\n• Calculate heparin given over last 2 hours (rate × 2)\n• Give **1 mg protamine per 100 units** infused in last 2h\n\n**Administration:**\n• Give slowly over **15 minutes** — rapid infusion → hypotension, bradycardia, anaphylactoid reaction\n• **Max 50 mg** single dose — excess causes paradoxical anticoagulation [2]\n\n**Monitoring:**\n• PTT (or anti-Xa) at 10-15 min after dose\n• Recheck at 2h (protamine lasts ~2h)\n• Then q4h × 24h — watch for **heparin rebound** [16]',
        citation: [2, 12, 13, 16],
        treatment: {
            firstLine: {
                drug: 'Protamine Sulfate',
                dose: '1 mg per 100 units heparin (time-adjusted: 0.5-0.75 mg/100u if 30-60min, 0.375-0.5 mg/100u if 1-2h)',
                route: 'IV over 15 minutes',
                frequency: 'Once (may repeat)',
                duration: 'Single dose (effect lasts ~2 hours)',
                notes: 'Max 50 mg single dose. Rapid infusion causes hypotension, bradycardia, anaphylactoid reaction. Excess protamine causes paradoxical anticoagulation.',
            },
            monitoring: 'PTT (or anti-Xa) at 10-15 min post-dose, 2h (protamine wears off), then q4h x 24h. Watch for heparin rebound.',
        },
    },
    {
        id: 'acr-lmwh-reversal',
        type: 'result',
        module: 2,
        title: 'LMWH Reversal — Protamine (Partial)',
        body: '**Protamine only neutralizes ~50% of enoxaparin (Lovenox) anti-Xa activity.**\n\n**[Protamine](#/drug/protamine/lmwh reversal)** dosing for enoxaparin (Lovenox):\n• **<8h** since dose: 1 mg protamine per 1 mg enoxaparin (max 50 mg)\n• **8-12h** since dose: 0.5 mg per 1 mg enoxaparin\n• **>12h** since dose: Protamine unlikely to help\n• May re-dose at 0.5 mg per 1 mg enoxaparin if bleeding persists (max 25 mg)\n\n**Dalteparin (Fragmin) or tinzaparin (Innohep):**\n• <4h: 1 mg protamine per 100 units (repeat half dose at 4h)\n• 4-8h: 0.5 mg per 100 units\n\n**Fondaparinux (Arixtra):** Protamine is **NOT effective**. Consider [PCC](#/drug/pcc-4factor/doac reversal).\n\n**Monitoring:** Anti-Xa level (or PTT) at 10-15 min, then 2h, then q4h × 24h. Don\'t expect normalization of anti-Xa level. [2,14]',
        citation: [2, 12, 14],
        treatment: {
            firstLine: {
                drug: 'Protamine Sulfate',
                dose: 'Enoxaparin <8h: 1 mg per 1 mg enoxaparin (max 50 mg) | 8-12h: 0.5 mg per 1 mg | >12h: unlikely to help',
                route: 'IV over 15 minutes',
                frequency: 'Once (may repeat at 0.5 mg/mg if bleeding persists, max 25 mg)',
                duration: 'Single dose',
                notes: 'Only neutralizes ~50% of LMWH anti-Xa activity. For fondaparinux: protamine NOT effective - use PCC.',
            },
            alternative: {
                drug: '4-Factor PCC (Kcentra)',
                dose: '4F-PCC (off-label for fondaparinux): 25-50 units/kg IV bolus; use the higher end for life-threatening or intracranial bleeding (50 units/kg), maximum and repeat dosing per institutional protocol.',
                route: 'IV',
                frequency: 'Once',
                duration: 'Single dose',
                notes: 'For fondaparinux (Arixtra) since protamine is ineffective. Off-label for fondaparinux.',
            },
            monitoring: 'Anti-Xa level (or PTT) at 10-15 min, 2h, then q4h x 24h. Do not expect full normalization of anti-Xa.',
        },
    },
    // =====================================================================
    // MODULE 3 — Other Reversal Scenarios
    // =====================================================================
    {
        id: 'acr-tpa-critical',
        type: 'result',
        module: 3,
        title: 'tPA / Thrombolytic Reversal',
        body: '**Act immediately — don\'t wait for labs in an actively bleeding patient.**\n\n**Essential interventions:**\n**[1]** Antifibrinolytic — choose whichever is faster to obtain:\n• [Tranexamic acid (Cyklokapron)](#/drug/tranexamic-acid/tpa reversal) 1 g (1,000 mg) IV over 10 min, once [24]\n• [Aminocaproic acid (Amicar)](#/drug/aminocaproic-acid/tpa reversal) 4-5 g IV load, then 1 g/hour\n\n**[2]** Cryoprecipitate 10 units initially (two 5-unit pools)\n• Fibrinogen goal **at least 150 mg/dL** [12,24]\n• Each 10 units raises fibrinogen ~50 mg/dL [18]\n\n**Optional:**\n• FFP ~2 units (may help with fibrinogen degradation product coagulopathy)\n• Platelet transfusion if thrombocytopenic or on antiplatelet agents\n\n**Follow-up labs:** CBC, INR, PTT, fibrinogen (± TEG). Repeat and treat deficiencies.\n• If TEG shows ongoing hyperfibrinolysis → additional antifibrinolytic\n• If INR >1.6 → FFP\n\n**Key:** tPA has very short half-life (gone in minutes) but clotting factor depletion (especially fibrinogen) persists much longer. [16]',
        citation: [8, 12, 14, 16, 18, 24],
        treatment: {
            firstLine: {
                drug: 'Tranexamic Acid (TXA)',
                dose: '1 g IV over 10 min, once',
                route: 'IV',
                frequency: 'Once',
                duration: 'Single dose',
                notes: 'Give whichever antifibrinolytic is faster to obtain. Act immediately - do not wait for labs.',
            },
            alternative: {
                drug: 'Aminocaproic Acid (Amicar)',
                dose: '4-5 g IV load, then 1 g/hour',
                route: 'IV',
                frequency: 'Load then infusion',
                duration: 'Continue until bleeding controlled',
                notes: 'Alternative to TXA. Also give Cryoprecipitate 10 units (fibrinogen goal at least 150 mg/dL).',
            },
            monitoring: 'CBC, INR, PTT, fibrinogen (and TEG if available). Repeat labs and treat deficiencies. If TEG shows hyperfibrinolysis, additional antifibrinolytic. If INR >1.6, FFP.',
        },
    },
    {
        id: 'acr-antiplatelet',
        type: 'result',
        module: 3,
        title: 'Antiplatelet Agent Reversal',
        body: '**Rx #1 (front-line): [DDAVP](#/drug/desmopressin/antiplatelet reversal)** 0.3-0.4 mcg/kg IV over 20-30 min\n• Improves platelet function including P2Y12 inhibitors [10,11]\n• AHA 2022: level 2B recommendation for ICH on antiplatelets [1]\n• Usually single dose (tachyphylaxis with repeated dosing — depletes vWF stores)\n\n**Rx #2:** Consider **higher fibrinogen target** (>200 mg/dL)\n• Platelets cooperate with fibrinogen — increased fibrinogen may compensate [16]\n\n**Rx #3: Generally AVOID platelet transfusion**\n• **PATCH trial:** No benefit in ICH on antiplatelets — worse neurologic outcomes, trend toward more bleeding [16,20]\n• Exception conditions (ALL must be met): permanent platelet inhibitor + >3 half-lives since last dose + laboratory evidence of inhibition + active bleeding + low platelets\n• **Ticagrelor (Brilinta) is reversible** → platelet transfusion will NOT work (new platelets get inhibited) [14]\n\n**Rx #4 (desperate): [TXA (Cyklokapron)](#/drug/tranexamic-acid/antiplatelet reversal)** — inhibits plasmin-mediated platelet GPIb degradation [16]',
        citation: [1, 10, 11, 14, 16, 20],
        treatment: {
            firstLine: {
                drug: 'Desmopressin (DDAVP)',
                dose: '0.3-0.4 mcg/kg',
                route: 'IV over 20-30 minutes',
                frequency: 'Once (tachyphylaxis with repeated dosing)',
                duration: 'Single dose',
                notes: 'AHA 2022 level 2B recommendation for ICH on antiplatelets. Improves platelet function including P2Y12 inhibitors. Depletes vWF stores with repeated dosing.',
            },
            alternative: {
                drug: 'Tranexamic Acid (TXA)',
                dose: '1 g',
                route: 'IV over 10 minutes',
                frequency: 'Once',
                duration: 'Single dose (can repeat)',
                notes: 'Desperate measure. Inhibits plasmin-mediated platelet GPIb degradation. AVOID platelet transfusion (PATCH trial showed harm).',
            },
            monitoring: 'Clinical reassessment. PFA or TEG with platelet mapping if available. Consider higher fibrinogen target (>200 mg/dL).',
        },
    },
    {
        id: 'acr-agent-minor',
        type: 'info',
        module: 3,
        title: 'Minor Bleeding Management',
        body: 'For most agents, **hold the dose + local measures** is sufficient.\n\n• Drug elimination handles most minor bleeding\n• Consider the patient\'s overall coagulation status — ALL meds and coagulopathies\n• Brief anticoagulation interruption is generally safe for AF or DVT\n• Higher-risk indications (mechanical valve) → minimize interruption time\n\n**Warfarin (Coumadin):** Hold dose. Consider low-dose vitamin K if INR significantly elevated.\n**DOACs:** Hold 1-2 doses. Drug clearance is usually sufficient.\n**Heparin / Enoxaparin (Lovenox):** Stop infusion. Short half-life handles the rest.\n**Antiplatelets:** Local hemostatic measures. DDAVP (Desmopressin) if significant concern.',
        citation: [7, 16],
        next: 'acr-monitoring',
        summary: 'Hold dose + local measures usually sufficient for minor bleeding — brief anticoagulation interruption generally safe for AF/DVT',
        skippable: true,
    },
    {
        id: 'acr-supra-agent',
        type: 'question',
        module: 3,
        title: 'Supratherapeutic — Which Agent?',
        body: 'No active bleeding, but anticoagulant levels are above therapeutic range.',
        citation: [5, 7],
        options: [
            {
                label: 'Warfarin / Coumadin (elevated INR)',
                description: 'Supratherapeutic INR — tiered management by INR level',
                next: 'acr-inr-tiers',
            },
            {
                label: 'DOAC (supratherapeutic)',
                description: 'Apixaban (Eliquis), rivaroxaban (Xarelto), dabigatran (Pradaxa), edoxaban (Savaysa)',
                next: 'acr-doac-supra',
            },
        ],
        summary: 'No active bleeding — warfarin uses INR-tiered vitamin K dosing; DOACs usually hold dose and let drug clear',
    },
    // =====================================================================
    // MODULE 4 — Non-Urgent Management
    // =====================================================================
    {
        id: 'acr-inr-tiers',
        type: 'result',
        module: 4,
        title: 'Supratherapeutic INR — Warfarin',
        body: '[Elevated INR Quick Guide](#/info/acr-inr-guide) — detailed reference\n\n**INR 3-5, no bleeding:**\n• Hold warfarin\n• Resume at lower dose when INR is therapeutic\n\n**INR 5-9, no bleeding:**\n• Hold 1-2 doses of warfarin\n• [Vitamin K](#/drug/vitamin-k/supratherapeutic inr) 1-2.5 mg PO/IV if risk for bleeding\n• Resume at lower dose when INR is therapeutic\n\n**INR >9, no bleeding:**\n• Hold 1-2 doses of warfarin\n• [Vitamin K](#/drug/vitamin-k/supratherapeutic inr) 2.5-5 mg PO/IV\n• Repeat Vitamin K in 24h if INR remains elevated\n• Resume at lower dose when INR is therapeutic\n\n**Cirrhosis:** IV Vitamin K may be tried to exclude vitamin K deficiency, but dubious benefit in most patients. [7,16]',
        citation: [7, 16],
        treatment: {
            firstLine: {
                drug: 'Vitamin K (Phytonadione)',
                dose: 'INR 5-9: 1-2.5 mg | INR >9: 2.5-5 mg',
                route: 'PO preferred (IV if rapid correction needed)',
                frequency: 'Once (repeat in 24h if INR still elevated)',
                duration: 'Single dose',
                notes: 'INR 3-5: hold warfarin only, no Vitamin K needed. Resume warfarin at lower dose when therapeutic.',
            },
            monitoring: 'Recheck INR in 24 hours. Repeat Vitamin K if INR remains elevated. Resume warfarin at reduced dose when INR therapeutic.',
        },
    },
    {
        id: 'acr-doac-supra',
        type: 'result',
        module: 4,
        title: 'Supratherapeutic DOAC',
        body: '**Hold dose(s)** — drug elimination is usually sufficient.\n\n⚠️ **Beware: DOAC + new renal failure**\n• Dabigatran (Pradaxa): 80% renally cleared → accumulates quickly in AKI\n• Can be **severely supratherapeutic without obviously abnormal labs** (unlike warfarin with INR of 9)\n• Rivaroxaban (Xarelto): 70% renal. Edoxaban (Savaysa): 50% renal. Apixaban (Eliquis): 25% renal.\n\n**Crude screening (limited sensitivity):**\n• Normal INR argues against significant Xa inhibitor level (but doesn\'t exclude it) [4]\n• Normal PTT argues against significant dabigatran level (but doesn\'t exclude it) [4]\n\n**Better assays:**\n• **Anti-Factor Xa level:** Normal excludes clinically relevant Xa inhibitors [4,5]\n• **Thrombin time:** Normal excludes clinically significant dabigatran effect [3,4]\n\n[Coag Lab Interpreter](#/info/acr-coag-labs) — full lab guide',
        citation: [3, 4, 5],
    },
    {
        id: 'acr-pre-proc',
        type: 'info',
        module: 4,
        title: 'Pre-Procedure Coagulation Management',
        body: '**Common pitfalls (IBCC):**\n**#1** We **overestimate** bleeding risk. Most bedside ICU procedures are LOW risk — SIR 2019 lists CVC, thoracentesis, and paracentesis all as "low risk." [9]\n**#2** We fail to consider the **big picture** — all meds + all coagulopathies together.\n**#3** We put **excess faith in the INR**. INR 2.5 in cirrhosis = rebalanced hemostasis. INR 2.5 on apixaban = high bleeding risk. Context matters.\n**#4** We try to push INR <1.7 with FFP — this is **impossible and dangerous.** FFP cannot achieve INR below ~1.7 (would require infinite volume). [8,16]\n\n**Low-risk procedures (CVC, thoracentesis, paracentesis):**\n• No evidence for specific coag lab thresholds [9]\n• Key: avoid arterial injury — expert operator, ultrasound guidance, proper technique\n• TEG may help when in doubt, especially in cirrhosis [16]\n\n**Lumbar puncture:** Highest risk bedside procedure — individualize management.',
        citation: [8, 9, 16],
        next: 'acr-monitoring',
        summary: 'CVC/thoracentesis/paracentesis = low risk — technique matters more than INR; FFP cannot push INR below 1.7',
        safetyLevel: 'warning',
    },
    // =====================================================================
    // MODULE 5 — Monitoring & Disposition
    // =====================================================================
    {
        id: 'acr-monitoring',
        type: 'info',
        module: 5,
        title: 'Post-Reversal Monitoring',
        body: '**Warfarin (Coumadin):** INR at 30 min post-PCC, then 6h and 24h. Watch for INR rebound when PCC wears off (6-8h). Vitamin K prevents this.\n\n**Dabigatran (Pradaxa):** PTT (or TT) at baseline, 2-4h post-idarucizumab (Praxbind), q12h. Watch for drug rebound >12h (adipose redistribution). [3]\n\n**Xa inhibitors (Eliquis/Xarelto/Savaysa):** INR after PCC (Kcentra), then q6h. Anti-Xa level if available. Rebounding INR may indicate waning PCC. [5]\n\n**UFH:** PTT at 10-15 min, 2h (protamine ~2h duration), then q4h × 24h for heparin rebound.\n\n**LMWH (Lovenox):** Anti-Xa level at 10-15 min, 2h, then q4h × 24h. Don\'t expect full anti-Xa normalization.\n\n**tPA (Activase):** Fibrinogen level + coag panel after treatment. Fibrinogen goal at least 150 mg/dL. [24] Repeat TEG if available.\n\n**Antiplatelets:** Clinical reassessment. PFA or TEG with platelet mapping if available.',
        citation: [1, 3, 5, 16, 24],
        next: 'acr-resume',
        summary: 'Agent-specific monitoring intervals — watch for rebound (PCC wears off 6-8h, idarucizumab >12h adipose redistribution)',
    },
    {
        id: 'acr-resume',
        type: 'info',
        module: 5,
        title: 'Resuming Anticoagulation',
        body: 'Most patients will need anticoagulation **restarted** — the original indication hasn\'t gone away.\n\n• **Timing depends on:** indication, bleeding site, severity, patient factors\n• **ICH:** Timing is individualized with neurosurgery/neurology. Mechanical valve or LVAD: early resumption is reasonable (AHA/ASA, COR 2a), not a 4-8 week delay. Lower-risk indications (e.g., nonvalvular AF): restart around 7-8 weeks may be considered (AHA/ASA 2022, COR 2b)\n• **GI bleed:** May restart earlier (1-2 weeks) once hemostasis is secure\n• **Mechanical valve:** Shortest possible interruption — very high thrombotic risk\n• **Involve hematology** or appropriate specialty for complex cases\n\n**Risk-benefit:** The reason the patient was anticoagulated in the first place still applies. Failure to restart carries its own mortality risk (stroke, PE).',
        citation: [1, 6, 7],
        next: 'acr-pitfalls',
        summary: 'Most patients need anticoagulation restarted — the original indication still applies; failure to restart carries mortality risk',
    },
    {
        id: 'acr-pitfalls',
        type: 'result',
        module: 5,
        title: 'Common Pitfalls',
        body: '**Mistakes to avoid:**\n\n• **PCC or FFP alone for warfarin** → INR rebounds when they wear off (6-8h). **Always give Vitamin K simultaneously.** [2,16]\n\n• **Vitamin K subcutaneously** → erratic absorption. IM → hematoma risk. **Always IV for emergent reversal.** [16]\n\n• **FFP to push INR below 1.7** → impossible (FFP contains factors at normal plasma concentration, not concentrated). Futile and dangerous (volume overload, TRALI). [8,16]\n\n• **DOAC + new renal failure** → patient is silently supratherapeutic with no screaming INR to alert you. Dabigatran (Pradaxa) half-life doubles if GFR <30. [3,4]\n\n• **Aggressive reversal for minor procedures** → CVC, thoracentesis, and paracentesis are low-risk. The bigger danger is arterial injury from poor technique, not the anticoagulant. [9]\n\n• **Platelet transfusion for antiplatelet reversal** → PATCH trial showed no benefit and possible harm. DDAVP is first-line. [1,10,16,20]',
        citation: [1, 2, 3, 4, 8, 9, 10, 16, 20],
    },
];
// -------------------------------------------------------------------
// Module Labels
// -------------------------------------------------------------------
export const ANTICOAG_REVERSAL_MODULE_LABELS = [
    'Assessment',
    'Urgent Reversal',
    'Other Scenarios',
    'Non-Urgent',
    'Monitoring',
];
export const ANTICOAG_REVERSAL_CRITICAL_ACTIONS = [
    { text: 'Warfarin reversal: 10 mg IV vitamin K + 4-factor PCC fixed 1000 IU (PROPER-3; not for intracranial bleeding) or institutional weight-based protocol (INR-tiered)', nodeId: 'acr-warfarin-critical' },
    { text: 'Apixaban/rivaroxaban: 4F-PCC (off-label for DOACs): 25-50 units/kg IV bolus; use the higher end for life-threatening or intracranial bleeding (50 units/kg), maximum and repeat dosing per institutional protocol. (andexanet alfa no longer marketed in the US)', nodeId: 'acr-xa-critical' },
    { text: 'Dabigatran: idarucizumab 5 g IV (2 vials of 2.5 g) - specific reversal agent', nodeId: 'acr-dabigatran-critical' },
    { text: 'Heparin: protamine 1 mg per 100 units heparin (max 50 mg, infuse slowly)', nodeId: 'acr-ufh-reversal' },
    { text: 'Enoxaparin: protamine 1 mg per 1 mg enoxaparin (within 8h: 100% dose, 8-12h: 50% dose)', nodeId: 'acr-lmwh-reversal' },
    { text: 'Massive hemorrhage: activate MTP, give 4-factor PCC empirically while awaiting specific agent', nodeId: 'acr-agent-critical' },
    { text: 'TXA 1 g IV over 10 min for severe bleeding (repeat if ongoing)', nodeId: 'acr-tpa-critical' },
];
// -------------------------------------------------------------------
// Citations — IBCC source (Farkas 2025) + primary literature
// -------------------------------------------------------------------
export const ANTICOAG_REVERSAL_CITATIONS = [
    { num: 1, text: 'Greenberg SM, Ziai WC, Cordonnier C, et al. 2022 Guideline for the Management of Patients With Spontaneous Intracerebral Hemorrhage. Stroke. 2022;53(7):e282-e361. doi:10.1161/STR.0000000000000407' },
    { num: 2, text: 'Bekka E, Liakoni E. Anticoagulation reversal (vitamin K, prothrombin complex concentrates, idarucizumab, andexanet-α, protamine). Br J Clin Pharmacol. 2025;91(3):604-614. doi:10.1111/bcp.16142' },
    { num: 3, text: 'Levy JH, Shaw JR, Castellucci LA, et al. Reversal of direct oral anticoagulants: guidance from the SSC of the ISTH. J Thromb Haemost. 2024;22(10):2889-2899. doi:10.1016/j.jtha.2024.07.009' },
    { num: 4, text: 'Gosselin RC, Cuker A. Assessing Direct Oral Anticoagulants in the Clinical Laboratory. Clin Lab Med. 2024;44(3):551-562. doi:10.1016/j.cll.2024.04.014' },
    { num: 5, text: 'Cuker A, Burnett A, Triller D, et al. Reversal of direct oral anticoagulants: Guidance from the Anticoagulation Forum. Am J Hematol. 2019;94(6):697-709. doi:10.1002/ajh.25475' },
    { num: 6, text: 'Milling TJ, Refaai MA, Sengupta N. Anticoagulant Reversal in Gastrointestinal Bleeding: Review of Treatment Guidelines. Dig Dis Sci. 2021;66(11):3698-3714. doi:10.1007/s10620-020-06728-y' },
    { num: 7, text: 'Holbrook A, Schulman S, Witt DM, et al. Evidence-based management of anticoagulant therapy: ACCP Guidelines 9th ed. Chest. 2012;141(2 Suppl):e152S-e184S. doi:10.1378/chest.11-2295' },
    { num: 8, text: 'Holland LL, Brooks JP. Toward rational fresh frozen plasma transfusion: The effect of plasma transfusion on coagulation test results. Am J Clin Pathol. 2006;126(1):133-139. doi:10.1309/NQXH-UG7H-ND78-LFFK' },
    { num: 9, text: 'Patel IJ, Rahim S, Davidson JC, et al. Society of Interventional Radiology Consensus Guidelines for Periprocedural Management of Thrombotic and Bleeding Risk. J Vasc Interv Radiol. 2019;30(8):1168-1184. doi:10.1016/j.jvir.2019.04.017' },
    { num: 10, text: 'Desborough MJ, Oakland KA, Landoni G, et al. Desmopressin for treatment of platelet dysfunction and reversal of antiplatelet agents: a systematic review and meta-analysis. J Thromb Haemost. 2017;15(2):263-272. doi:10.1111/jth.13576' },
    { num: 11, text: 'Feldman EA, Meola G, Zyck S, et al. Retrospective Assessment of Desmopressin Effectiveness and Safety in Patients With Antiplatelet-Associated Intracranial Hemorrhage. Crit Care Med. 2019;47(12):1759-1765. doi:10.1097/CCM.0000000000004021' },
    { num: 12, text: 'Frontera JA, Lewin JJ 3rd, Rabinstein AA, et al. Guideline for Reversal of Antithrombotics in Intracranial Hemorrhage. Neurocrit Care. 2016;24(1):6-46. doi:10.1007/s12028-015-0222-x' },
    { num: 13, text: 'Wallisch WJ, Kidd B, Shen L, et al. Coagulopathy and Emergent Reversal of Anticoagulation. Anesthesiol Clin. 2023;41(1):249-261. doi:10.1016/j.anclin.2022.10.006' },
    { num: 14, text: 'Sperry JD, Rose AE, Williams E, et al. Emergent Reversal of Antithrombotics and Treatment of Life-Threatening Bleeding from Coagulopathies: A Clinical Review. J Emerg Med. 2022;63(1):17-48. doi:10.1016/j.jemermed.2022.05.011' },
    { num: 15, text: 'ESO/EANS Joint Guidelines Committee. European Stroke Organisation and European Association of Neurosurgical Societies guideline on stroke due to spontaneous ICH. Eur Stroke J. 2025;10(4):1007-1086. doi:10.1177/23969873251327397' },
    { num: 16, text: 'Farkas J. Anticoagulant Reversal. Internet Book of Critical Care (IBCC). Updated April 25, 2025. EMCrit Project.' },
    { num: 17, text: 'Connolly SJ, Sharma M, Cohen AT, et al. Andexanet for Factor Xa Inhibitor-Associated Acute Intracerebral Hemorrhage (ANNEXA-I). N Engl J Med. 2024;390(19):1745-1755. doi:10.1056/NEJMoa2313040' },
    { num: 18, text: 'Levy JH, Goodnough LT. How I use fibrinogen replacement therapy in acquired bleeding. Blood. 2015;125(9):1387-1393. doi:10.1182/blood-2014-08-552000 (cryoprecipitate dosing and fibrinogen targets).' },
    { num: 19, text: 'Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 versus a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471-482. doi:10.1001/jama.2015.12' },
    { num: 20, text: 'Baharoglu MI, Cordonnier C, Al-Shahi Salman R, et al. Platelet transfusion versus standard care after acute stroke due to spontaneous cerebral haemorrhage associated with antiplatelet therapy (PATCH): a randomised, open-label, phase 3 trial. Lancet. 2016;387(10038):2605-2613. doi:10.1016/S0140-6736(16)30392-0' },
    { num: 21, text: 'US Food and Drug Administration. FDA Safety Communication on Andexxa (andexanet alfa), December 18, 2025. https://www.fda.gov/safety/medical-product-safety-information/update-safety-andexxa-astrazeneca-fda-safety-communication — FDA considers the risks to outweigh the benefits; AstraZeneca requested voluntary withdrawal of the biologics license for commercial reasons; US commercial sales ended December 22, 2025. Secondary sources: TCTMD, "Andexanet Alfa Pulled From US Market," December 22, 2025, https://www.tctmd.com/news/andexanet-alfa-pulled-us-market and AABB, "AstraZeneca Withdraws Factor Xa Reversal Agent From U.S. Market," December 23, 2025, https://www.aabb.org/news-resources/news/article/2025/12/23/astrazeneca-withdraws-factor-xa-reversal-agent-from-u.s.-market' },
    { num: 22, text: 'N Engl J Med 2026. Antidotes for Anticoagulation Reversal. doi:10.1056/NEJMra2506021' },
    { num: 23, text: 'PROPER-3 trial: fixed-dose (1,000 IU) 4-factor PCC vs variable-dose (weight- and INR-based) 4-factor PCC for vitamin K antagonist-related bleeding. Intracranial hemorrhage excluded from the trial.' },
    { num: 24, text: 'Prabhakaran S, et al. 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke: AHA/ASA. Stroke. 2026;57:e316-e436. Table 5. doi:10.1161/STR.0000000000000513' },
];
