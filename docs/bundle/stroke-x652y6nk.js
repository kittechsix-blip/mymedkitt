import"./shared-5v15kf1h.js";var a=[{id:"stroke-start",type:"info",module:1,title:"Ischemic Stroke Assumed",body:`[Ischemic Stroke Steps Summary](#/info/stroke-summary) — time-critical reperfusion pathway.

We do not yet know if this is ischemic or hemorrhagic. If ICH (intracerebral hemorrhage) is highly suspicious, rule out with **CT head non-contrast** before proceeding.

Establish **last known well** time.

**Immediate actions:**
• Fingerstick glucose (only pre-tPA lab required)
• Obtain [NIHSS (NIH Stroke Scale) score](#/calculator/nihss)
• Use [Syndrome Calculator](#/calculator/stroke-syndrome-calculator) for fast vascular-territory localization
• Establish IV access × 2
• Activate stroke team if not already done
• [Stroke Syndromes](#/info/stroke-syndromes) — localize vascular territory and avoid low-NIHSS traps
• [MRI vs CT Stroke Protocol](#/info/stroke-imaging) — determine best imaging modality
• [Stroke Intervention Calculator](#/calculator/stroke-reperfusion) — see who qualifies for each treatment, and the [eligibility grid](#/info/stroke-eligibility-grid)

All other labs (CBC, BMP, coags, troponin) should be drawn but should NOT delay thrombolysis in patients without known coagulopathy.`,citation:[1,2],calculatorLinks:[{id:"post-lytic-bleed",label:"Bleeding after tPA/TNK",kind:"tree",slot:"top",tone:"critical"},{id:"nihss",label:"NIHSS Calculator"},{id:"stroke-syndrome-calculator",label:"Syndrome Calculator"}],images:[{src:"images/stroke/stroke-ct-hemorrhage.jpg",alt:"CT head showing intracerebral hemorrhage",caption:"Hemorrhagic stroke on CT: hyperdense blood in cerebellum — MUST rule out before thrombolytics. IVT and EVT contraindicated if ICH present Bobjgalindo, Wikimedia Commons, CC BY-SA 4.0 (link to the confirmed file page and licence; add to ATTRIBUTION.md)"}],next:"stroke-deficit",summary:"Establish last-known-well time, get NIHSS, fingerstick glucose — CT to rule out hemorrhage before thrombolytics",skippable:!0},{id:"stroke-deficit",type:"question",module:1,title:"Deficit Severity",body:`Is a **disabling deficit** present?

Use the NIHSS calculator below to score the deficit, but **the NIHSS number does not decide this. A low score (0-5) can still be disabling** (e.g., aphasia, hemianopia, hand weakness, gait impairment). Judge whether the deficit would impair work or activities of daily living. Use the [Syndrome Calculator](#/calculator/stroke-syndrome-calculator) when the pattern matters more than the number: aphasia, neglect, field cut, posterior circulation signs, retinal ischemia, or lacunar-appearing deficits.

Disabling = deficit that would impair activities of daily living (e.g., limb weakness, aphasia, neglect, visual field cut, gait impairment).

Nondisabling = isolated minor symptoms (e.g., mild sensory change, mild dysarthria, isolated facial droop without other deficits).`,citation:[2,3],calculatorLinks:[{id:"nihss",label:"NIHSS Calculator"},{id:"stroke-syndrome-calculator",label:"Syndrome Calculator"}],options:[{label:"Yes — Disabling deficit",description:"Any deficit that would impair ADLs or work, regardless of NIHSS (most NIHSS ≥6 qualify)",next:"stroke-timing"},{label:"No — Minor / nondisabling",description:"Low NIHSS (typically 0-5) AND clearly nondisabling symptoms",next:"stroke-minor"}],summary:"Classify the deficit as disabling or nondisabling by function, not by NIHSS alone. Disabling routes to reperfusion, minor nondisabling to the DAPT pathway"},{id:"stroke-timing",type:"question",module:1,title:"Time from Last Known Well",body:`How long since the patient was **last known well** (not time of symptom discovery)?

For wake-up strokes or unknown onset: treat as time from when last seen normal. MRI DWI-FLAIR mismatch may help identify candidates within 4.5h window.

[Stroke Intervention Calculator](#/calculator/stroke-reperfusion) — who qualifies at each time window, plus the [eligibility grid](#/info/stroke-eligibility-grid).`,citation:[1],options:[{label:"0–4.5 hours",description:"Standard IVT (intravenous thrombolysis) window",next:"stroke-ivt-check",urgency:"critical"},{label:"4.5–9 hours",description:"Extended IVT window — perfusion imaging required",next:"stroke-extended-ivt",urgency:"urgent"},{label:"9–24 hours",description:"EVT (endovascular thrombectomy) window only — requires LVO (large vessel occlusion) + perfusion mismatch",next:"stroke-evt-window"},{label:">24 hours",description:"Beyond reperfusion window",next:"stroke-late"}],summary:"Time from last known well determines treatment window — 0-4.5h IVT, 4.5-9h extended, 9-24h EVT only"},{id:"stroke-ivt-check",type:"question",module:2,title:"IVT Eligibility",body:`Review [Thrombolysis Contraindications](#/info/stroke-contraindications) before proceeding.

**BP requirement:** Must be <185/110 mmHg
• [Labetalol](#/drug/labetalol/thrombolysis) 10–20 mg IV bolus (first-line)
• [Nicardipine](#/drug/nicardipine/stroke) 5 mg/hr IV infusion (second-line)

If BP cannot be controlled to <185/110, thrombolysis is contraindicated.

**Labs:** Do NOT wait for coags unless patient is on anticoagulants or has known coagulopathy. Fingerstick glucose is the only required pre-treatment lab.`,citation:[1,2],treatment:{firstLine:{drug:"Labetalol",dose:"10-20 mg",route:"IV bolus",frequency:"May repeat every 10-20 min",duration:"Until BP <185/110",notes:"Max cumulative dose 300 mg"},alternative:{drug:"Nicardipine",dose:"5 mg/hr",route:"IV infusion",frequency:"Continuous",duration:"Until BP <185/110",notes:"Titrate by 2.5 mg/hr every 5-15 min; max 15 mg/hr"},monitoring:"Continuous BP monitoring. Recheck BP every 5 min until stable <185/110."},options:[{label:"Eligible for IVT",description:"No contraindications, BP controlled",next:"stroke-ivt-treat",urgency:"critical"},{label:"IVT Contraindicated",description:"Absolute contraindication or uncontrolled BP",next:"stroke-no-ivt"}],summary:"Check contraindications and BP <185/110 before IVT — labetalol or nicardipine to control BP",safetyLevel:"critical"},{id:"stroke-ivt-treat",type:"info",module:2,title:"Administer Thrombolysis",calculatorLinks:[{id:"post-lytic-bleed",label:"Bleeding after tPA/TNK",kind:"tree",slot:"top",tone:"critical"}],body:`**Preferred:** [Tenecteplase](#/drug/tenecteplase/stroke) 0.25 mg/kg IV bolus (max 25 mg) — single dose over 5 seconds.

**Alternative:** [Alteplase](#/drug/alteplase/stroke) 0.9 mg/kg IV (max 90 mg) — 10% bolus over 1 min, remainder over 60 min.

The 2026 AHA/ASA guideline recommends either agent within 4.5 h. Tenecteplase was non-inferior to alteplase in AcT and is given as a single bolus, which simplifies administration and transfer.

[IVT Consent Infographic](#/calculator/ivt-consent) | [Patient Consent Info](#/info/stroke-consent)

**Post-thrombolysis orders:**
• BP <180/105 × 24h ([Labetalol](#/drug/labetalol/thrombolysis) or [Nicardipine](#/drug/nicardipine/stroke))
• Neuro checks q15min × 2h, then q30min × 6h, then q1h × 16h
• No antithrombotics × 24h
• No arterial/central lines, NG tube, or Foley × 24h if possible
• Any neuro decline → emergent NCCT`,citation:[1,4,5],treatment:{firstLine:{drug:"Tenecteplase",dose:"0.25 mg/kg",route:"IV bolus",frequency:"Once",duration:"Single dose over 5 seconds",notes:"Max 25 mg"},alternative:{drug:"Alteplase",dose:"0.9 mg/kg",route:"IV",frequency:"Once",duration:"10% bolus over 1 min, remainder over 60 min",notes:"Max 90 mg"},monitoring:"BP <180/105 x 24h. Neuro checks q15min x 2h, then q30min x 6h, then q1h x 16h. Any decline = emergent NCCT."},next:"stroke-lvo-check",summary:"Tenecteplase 0.25 mg/kg (max 25 mg) preferred single bolus — BP <180/105 x24h, no antithrombotics x24h, neuro checks q15min",safetyLevel:"critical"},{id:"stroke-lvo-check",type:"question",module:2,title:"Large Vessel Occlusion?",body:`Review CTA results. Is a **large vessel occlusion (LVO)** present?

LVO targets for EVT:
• ICA (internal carotid artery)
• M1 segment of MCA (middle cerebral artery)
• M2 (proximal) MCA — may be considered
• Basilar artery`,citation:[6,7],options:[{label:"Yes — LVO identified",description:"ICA, M1, proximal M2, or basilar occlusion",next:"stroke-evt-eligible",urgency:"critical"},{label:"No LVO",description:"No large vessel occlusion on CTA",next:"stroke-post-treatment"}],summary:"Review CTA for LVO (ICA, M1, basilar) — LVO present activates neurointerventional team for EVT"},{id:"stroke-no-ivt",type:"question",module:2,title:"IVT Contraindicated",body:`IVT is contraindicated. However, **EVT is NOT contraindicated by thrombolysis exclusion criteria** — patients with contraindications to IVT may still qualify for mechanical thrombectomy.

Obtain CTA if not already done.`,citation:[1,6],options:[{label:"LVO present on CTA",description:"Evaluate for endovascular thrombectomy",next:"stroke-evt-eligible",urgency:"critical"},{label:"No LVO on CTA",description:"Start antiplatelet therapy",next:"stroke-antiplatelet-start"}],summary:"IVT contraindicated but EVT still possible — get CTA for LVO regardless of thrombolysis eligibility"},{id:"stroke-extended-ivt",type:"question",module:3,title:"Extended IVT Window (4.5–9h)",body:`Perfusion imaging is required to determine eligibility.

See [Stroke Imaging Guide](#/info/stroke-imaging) for details on CT perfusion and MRI protocols.

**EXTEND trial criteria (alteplase 4.5–9h):**
• DWI-FLAIR (diffusion-weighted imaging / fluid-attenuated inversion recovery) mismatch on MRI (DWI+, FLAIR− suggests <4.5h)
• OR CT perfusion showing salvageable tissue
• Ischemic core <70 mL
• Penumbra/core mismatch ratio >1.2

**TRACE-III (2024):** Tenecteplase 0.25 mg/kg at 4.5–24h improved 90-day outcome (mRS 0–1 33.0% vs 24.2%; symptomatic ICH 3.0% vs 0.8%) only in patients with large-vessel occlusion (ICA or MCA), perfusion mismatch, and no access to EVT. It does not apply to patients without large-vessel occlusion or to those who can reach thrombectomy. TIMELESS was neutral.

**Evidence basis (for independent review):** TRACE-III [14] was positive (mRS 0–1 at 90 days 33% vs 24%) in patients who largely did NOT undergo thrombectomy. TIMELESS [19] was neutral — tenecteplase did not improve functional outcome vs placebo, and most TIMELESS patients did go on to thrombectomy. Review both before applying the extended window.`,citation:[5,8,14,19],options:[{label:"Salvageable tissue present",description:"Favorable mismatch on perfusion imaging",next:"stroke-ivt-treat",urgency:"critical"},{label:"Not eligible for IVT",description:"No mismatch or large completed infarct",next:"stroke-evt-window"}],summary:"Extended 4.5-9h window requires perfusion imaging — DWI-FLAIR mismatch or CT perfusion with salvageable tissue (core <70mL)"},{id:"stroke-evt-window",type:"question",module:3,title:"EVT Eligibility (6–24h)",body:`**Anterior circulation (DAWN/DEFUSE-3 criteria):**
• NIHSS ≥6
• ICA or M1 occlusion on CTA
• Small ischemic core on CT perfusion (<70 mL at 6–16h; <21 mL at 16–24h)
• Large penumbra with mismatch ratio >1.8

**Large-core (SELECT2/ANGEL-ASPECT):** EVT benefit extends to large ischemic cores (ASPECTS 3–5 or core ≥50 mL) in selected patients up to 24h.

**Posterior circulation ([basilar artery](#/tree/basilar-occlusion)):**
• NIHSS ≥10
• Basilar artery occlusion on CTA
• PC-ASPECTS ≥6
• Up to 24h from onset (ATTENTION [16] randomised within 12h; the 6–24h basilar window rests on BAOCHE [17])`,citation:[6,7,8,15,16,17,18],options:[{label:"Meets EVT criteria",description:"LVO + favorable perfusion profile",next:"stroke-evt-eligible",urgency:"critical"},{label:"Does not meet criteria",description:"Large core, no LVO, or unfavorable imaging",next:"stroke-antiplatelet-start"}],summary:"EVT 6-24h window: DAWN/DEFUSE-3 criteria for anterior (NIHSS >=6, ICA/M1, small core), ATTENTION for basilar up to 24h"},{id:"stroke-evt-eligible",type:"result",module:3,title:"Activate Neurointerventional Team",body:`**Endovascular thrombectomy (EVT) indicated.**

Goal: arterial puncture within 60 minutes of arrival.

• Bridging IVT: If within 4.5h and no IVT contraindications, administer [Tenecteplase](#/drug/tenecteplase/stroke) or [Alteplase](#/drug/alteplase/stroke) before/during transfer to angio suite — do NOT delay EVT for thrombolytic infusion to complete
• NPO for sedation/general anesthesia
• Continuous BP monitoring (arterial line)
• Goal BP post-recanalization: <180/105 (same as post-IVT)

HERMES meta-analysis: EVT achieved functional independence in 46% vs 27% with medical therapy alone (NNT ~5).

**Evidence basis for the post-recanalization BP target (for independent review):** ENCHANTED2/MT [26] randomised a systolic target of <120 mmHg vs 140–180 mmHg after thrombectomy and found worse 90-day functional outcomes with the intensive target (common OR 1.37). BP-TARGET [27] randomised 100–129 mmHg vs 130–185 mmHg and found no reduction in intraparenchymal hemorrhage. Neither trial tested a 140 mmHg threshold directly.`,recommendation:"Activate neurointerventional team immediately. Administer bridging IVT if within window and no contraindications. Target door-to-puncture <60 min.",confidence:"definitive",citation:[1,6,7,26,27],treatment:{firstLine:{drug:"Tenecteplase (bridging)",dose:"0.25 mg/kg",route:"IV bolus",frequency:"Once",duration:"Single dose before/during transfer",notes:"Max 25 mg. Do NOT delay EVT for thrombolytic to complete."},alternative:{drug:"Alteplase (bridging)",dose:"0.9 mg/kg",route:"IV",frequency:"Once",duration:"10% bolus, start remainder during transfer",notes:"Max 90 mg. Can stop infusion once in angio suite."},monitoring:"Goal BP post-recanalization <180/105. Continuous arterial line monitoring. NPO for sedation/GA."}},{id:"stroke-late",type:"info",module:3,title:"Beyond Reperfusion Window",body:`>24 hours from last known well.

Not a candidate for IVT or EVT. Focus on:
• Antiplatelet initiation
• Stroke etiology workup
• Secondary prevention
• Admission for neuro monitoring and rehab evaluation`,citation:[1],next:"stroke-antiplatelet-start",summary:"Beyond 24h — no IVT or EVT, focus on antiplatelet initiation, stroke etiology workup, secondary prevention, and admission",skippable:!0},{id:"stroke-minor",type:"question",module:4,title:"Minor Stroke Workup",body:`NIHSS 0–5, nondisabling deficit.

MRI with DWI is preferred (identifies small infarcts missed on CT).

**ABCD2 Score** (TIA risk stratification):
Age ≥60 (+1), BP ≥140/90 (+1), Clinical features: unilateral weakness (+2) or speech impairment (+1), Duration ≥60min (+2) or 10–59min (+1), Diabetes (+1).

Infarct on imaging or ABCD2 ≥4 = higher risk of recurrent stroke.`,citation:[3,9,20],options:[{label:"ABCD2 ≥4 or infarct on imaging",description:"Higher risk — dual antiplatelet therapy",next:"stroke-dapt",urgency:"urgent"},{label:"Low risk (ABCD2 <4, no infarct)",description:"Single antiplatelet, complete workup",next:"stroke-single-antiplatelet"},{label:"Atrial fibrillation detected",description:"Cardioembolic mechanism identified",next:"stroke-afib"}],summary:"Minor stroke (NIHSS 0-5): MRI preferred, ABCD2 score for risk — high risk gets DAPT, low risk gets single antiplatelet"},{id:"stroke-dapt",type:"result",module:4,title:"Dual Antiplatelet Therapy (DAPT)",body:`**Loading (Day 1):**
• [Aspirin](#/drug/aspirin/stroke) 325 mg + [Clopidogrel](#/drug/clopidogrel/stroke) 300 mg

**Maintenance:**
• Aspirin 81 mg + Clopidogrel 75 mg daily × 21 days
• Then single antiplatelet (either agent)

**Alternative (CYP2C19 poor metabolizer):**
• [Ticagrelor](#/drug/ticagrelor/stroke) 180 mg load + Aspirin 300 mg, then Ticagrelor 90 mg BID × 90 days total + Aspirin 81 mg × 21 days only — aspirin discontinued after day 21, ticagrelor continues alone through day 90 (CHANCE-2 protocol)

POINT trial: DAPT (dual antiplatelet therapy) reduced 90-day stroke from 6.5% to 5.0% (NNT 67). Duration beyond 21 days increases bleeding without additional benefit.

Also initiate statin (high-intensity) and complete stroke workup (telemetry, echo, vascular imaging).`,recommendation:"Start DAPT immediately. Limit duration to 21 days. Add high-intensity statin. Complete stroke etiology workup.",confidence:"definitive",citation:[3,9,10,12],treatment:{firstLine:{drug:"Aspirin + Clopidogrel",dose:"Load: Aspirin 325 mg + Clopidogrel 300 mg; Maintenance: Aspirin 81 mg + Clopidogrel 75 mg",route:"PO",frequency:"Daily",duration:"21 days, then single antiplatelet",notes:"Do NOT extend DAPT beyond 21 days (increases bleeding without benefit)"},alternative:{drug:"Ticagrelor + Aspirin",dose:"Load: Ticagrelor 180 mg + Aspirin 300 mg; Days 2-21: Ticagrelor 90 mg BID + Aspirin 81 mg; Days 22-90: Ticagrelor 90 mg BID alone",route:"PO",frequency:"Ticagrelor BID, Aspirin daily (days 1-21 only)",duration:"90 days total (aspirin discontinued after day 21)",notes:"For CYP2C19 poor metabolizers who cannot activate clopidogrel (CHANCE-2 protocol)"},monitoring:"Monitor for bleeding (GI, intracranial). Complete stroke etiology workup. Add high-intensity statin."}},{id:"stroke-single-antiplatelet",type:"result",module:4,title:"Single Antiplatelet Therapy",body:`[Aspirin](#/drug/aspirin/stroke) 160–325 mg within 24–48h of symptom onset, then 81 mg daily.

Complete stroke workup:
• Telemetry / cardiac monitoring × 24h minimum
• Echocardiogram (TTE (transthoracic); TEE (transesophageal) if suspected PFO (patent foramen ovale) or valve pathology)
• Lipid panel → high-intensity statin
• HbA1c
• Extended cardiac monitoring if etiology unclear (14–30 day event recorder)`,recommendation:"Start aspirin. Complete stroke etiology workup. Initiate statin therapy.",confidence:"recommended",citation:[1,3],treatment:{firstLine:{drug:"Aspirin",dose:"160-325 mg loading, then 81 mg",route:"PO",frequency:"Daily",duration:"Indefinite (secondary prevention)",notes:"Give loading dose within 24-48h of symptom onset"},monitoring:"Complete stroke workup: telemetry x 24h, echo, lipid panel, HbA1c. Add high-intensity statin."}},{id:"stroke-post-treatment",type:"info",module:5,title:"Post-Thrombolysis Management",calculatorLinks:[{id:"post-lytic-bleed",label:"Bleeding after tPA/TNK",kind:"tree",slot:"top",tone:"critical"}],body:`**BP management × 24h:**
• Target <180/105 mmHg
• [Labetalol](#/drug/labetalol/thrombolysis) bolus ± infusion (first-line)
• [Nicardipine](#/drug/nicardipine/stroke) infusion (alternative)
• [Clevidipine](#/drug/clevidipine/stroke) (if faster titration needed)

**Neuro checks protocol:**
• Every 15 min × 2h
• Then every 30 min × 6h
• Then hourly × 16h
• Any decline → emergent NCCT

**Antithrombotics:**
• NO aspirin, heparin, or anticoagulants × 24h post-thrombolysis
• Repeat NCCT at 24h
• If no hemorrhage: start antiplatelets`,citation:[1,2,13],treatment:{firstLine:{drug:"Labetalol",dose:"10-20 mg IV bolus; may infuse 2-8 mg/min",route:"IV",frequency:"Bolus every 10-20 min PRN; or continuous infusion",duration:"24 hours post-thrombolysis",notes:"Max cumulative bolus 300 mg"},alternative:{drug:"Nicardipine",dose:"5 mg/hr",route:"IV infusion",frequency:"Continuous",duration:"24 hours post-thrombolysis",notes:"Titrate by 2.5 mg/hr every 5-15 min; max 15 mg/hr. Clevidipine if faster titration needed."},monitoring:"BP <180/105 x 24h. Neuro checks q15min x 2h, q30min x 6h, q1h x 16h. No antithrombotics x 24h. NCCT at 24h before starting antiplatelets."},next:"stroke-etiology",summary:"Post-tPA: BP <180/105 x24h, neuro checks q15min, no antithrombotics x24h, repeat NCCT at 24h before starting antiplatelets",safetyLevel:"critical"},{id:"stroke-antiplatelet-start",type:"info",module:5,title:"Antiplatelet Initiation",body:`**If no IVT given:**
• [Aspirin](#/drug/aspirin/stroke) 160–325 mg within 24–48h of onset

**If post-IVT:**
• Wait 24h, obtain NCCT first
• If no hemorrhage: start aspirin 81–325 mg

Consider DAPT (aspirin + [clopidogrel](#/drug/clopidogrel/stroke)) for minor stroke with high-risk features (see minor stroke pathway).`,citation:[1,3],treatment:{firstLine:{drug:"Aspirin",dose:"160-325 mg loading, then 81-325 mg",route:"PO",frequency:"Daily",duration:"Indefinite",notes:"If no IVT: give within 24-48h. If post-IVT: wait 24h and obtain NCCT first."},alternative:{drug:"Aspirin + Clopidogrel (DAPT)",dose:"Aspirin 325 mg + Clopidogrel 300 mg load; then 81 mg + 75 mg",route:"PO",frequency:"Daily",duration:"21 days, then single agent",notes:"Consider for minor stroke with high-risk features"},monitoring:"If post-IVT: NCCT at 24h to rule out hemorrhage before starting antiplatelets."},next:"stroke-etiology",summary:"Aspirin 160-325mg within 24-48h if no IVT, or after 24h NCCT if post-IVT — consider DAPT for high-risk minor stroke"},{id:"stroke-etiology",type:"question",module:5,title:"Stroke Etiology Workup",body:`Determine stroke mechanism to guide secondary prevention.

**Standard workup:**
• Continuous telemetry (≥24h, ideally ≥48h)
• Echocardiogram (TTE ± TEE)
• Carotid/vertebral imaging (CTA or duplex)
• Lipid panel, HbA1c, BMP
• Hypercoagulability panel if age <60 and cryptogenic`,citation:[1,2],options:[{label:"Cardioembolic (AF detected)",description:"Atrial fibrillation or other cardiac source",next:"stroke-afib"},{label:"Large artery atherosclerosis",description:"Carotid or intracranial stenosis ≥50%",next:"stroke-atherosclerotic"},{label:"Other / Cryptogenic",description:"Small vessel, cryptogenic, or rare etiology",next:"stroke-other-prevention"}],summary:"Determine stroke mechanism: telemetry >=24h, echo, carotid/vertebral imaging, lipids, HbA1c — guides secondary prevention"},{id:"stroke-afib",type:"result",module:5,title:"Cardioembolic Stroke — Anticoagulation",body:`**DOAC (direct oral anticoagulant) preferred over warfarin** (unless mechanical valve or moderate-severe mitral stenosis).

Recommended agents:
• [Apixaban](#/drug/apixaban/atrial fibrillation) 5 mg BID (preferred for stroke prevention, ARISTOTLE trial)
• [Rivaroxaban](#/drug/rivaroxaban/atrial fibrillation) 20 mg daily with the evening meal

**Timing of anticoagulation initiation** (based on stroke severity):
• TIA: 1–3 days
• Minor stroke (NIHSS <8): 4–7 days
• Moderate stroke (NIHSS 8–15): 7–14 days
• Severe stroke (NIHSS >15 or large infarct): ≥14 days

**Do NOT bridge with heparin** — no benefit over delayed DOAC, increases bleeding.

Discontinue antiplatelet when DOAC initiated (unless concurrent ACS/stent).`,recommendation:"Start DOAC based on stroke severity timing. Do not bridge with heparin. Ensure rate/rhythm control of AF.",confidence:"definitive",citation:[1,2,11,21],treatment:{firstLine:{drug:"Apixaban",dose:"5 mg",route:"PO",frequency:"BID",duration:"Indefinite",notes:"Preferred DOAC for stroke prevention (ARISTOTLE). Reduce to 2.5 mg BID if 2+ of: age >=80, weight <=60 kg, Cr >=1.5"},alternative:{drug:"Rivaroxaban",dose:"20 mg",route:"PO",frequency:"Daily with food",duration:"Indefinite",notes:"Reduce to 15 mg daily if CrCl 15-50 mL/min"},monitoring:"Timing based on severity: TIA 1-3d, minor (NIHSS<8) 4-7d, moderate (NIHSS 8-15) 7-14d, severe (NIHSS>15) >=14d. Do NOT bridge with heparin. D/C antiplatelet when DOAC started unless concurrent ACS/stent."}},{id:"stroke-atherosclerotic",type:"result",module:5,title:"Large Artery Atherosclerotic Stroke",body:`**Antiplatelet:**
• [Aspirin](#/drug/aspirin/stroke) 325 mg daily (or DAPT × 21–90 days for intracranial stenosis)

**Statin:**
• High-intensity statin ([Atorvastatin](#/drug/atorvastatin/stroke) 40–80 mg or rosuvastatin 20–40 mg)
• Target LDL <70 mg/dL

**Carotid stenosis management:**
• Symptomatic 70–99% stenosis: CEA (carotid endarterectomy) within 2 weeks (Class I)
• Symptomatic 50–69%: CEA is reasonable (Class IIa)
• CEA preferred over CAS (carotid artery stenting) for most patients

**Intracranial stenosis 70–99%:**
• DAPT (aspirin + [clopidogrel](#/drug/clopidogrel/stroke)) × 90 days
• Then single antiplatelet
• Aggressive risk factor management (BP <140/90, LDL <70)`,recommendation:"Aspirin + high-intensity statin. Refer for CEA within 2 weeks if symptomatic carotid stenosis 70–99%. DAPT × 90d for intracranial stenosis.",confidence:"definitive",citation:[1,2,11,22],treatment:{firstLine:{drug:"Aspirin + Atorvastatin",dose:"Aspirin 325 mg; Atorvastatin 40-80 mg",route:"PO",frequency:"Daily",duration:"Indefinite",notes:"Target LDL <70 mg/dL. Rosuvastatin 20-40 mg is alternative statin."},alternative:{drug:"DAPT (Aspirin + Clopidogrel) + Statin",dose:"Aspirin 81 mg + Clopidogrel 75 mg; Atorvastatin 40-80 mg",route:"PO",frequency:"Daily",duration:"DAPT x 90 days for intracranial stenosis 70-99%, then single antiplatelet",notes:"Use DAPT for intracranial stenosis. Aggressive risk factor management: BP <140/90, LDL <70."},monitoring:"Lipid panel at 4-12 weeks. Refer for CEA within 2 weeks if symptomatic carotid stenosis 70-99%."}},{id:"stroke-other-prevention",type:"result",module:5,title:"Secondary Prevention — Other/Cryptogenic",body:`**Antiplatelet:**
• [Aspirin](#/drug/aspirin/stroke) 81 mg daily

**Statin:**
• High-intensity statin regardless of baseline LDL

**Blood pressure:**
• Target <130/80 mmHg (after acute phase)
• Initiate antihypertensive before discharge if stable

**Extended cardiac monitoring:**
• If cryptogenic: 14–30 day ambulatory cardiac monitor
• An insertable cardiac monitor detected AF in 8.9% at 6 months and 12.4% at 12 months, vs 1.4% and 2.0% with conventional follow-up (CRYSTAL AF) [23]
• If AF detected: transition to anticoagulation

**PFO closure:**
• Consider if age <60, PFO with atrial septal aneurysm or large shunt, and cryptogenic stroke
• Refer cardiology for RESPECT/CLOSE trial-based evaluation

**Lifestyle:**
• Smoking cessation
• Exercise: moderate intensity ≥40 min, 3–4x/week
• Mediterranean or DASH diet
• Weight management (BMI <25)`,recommendation:"Aspirin 81 mg + high-intensity statin. BP target <130/80. Extended cardiac monitoring for cryptogenic. PFO closure if criteria met.",confidence:"recommended",citation:[1,2,11,23,24,25],treatment:{firstLine:{drug:"Aspirin + High-intensity Statin",dose:"Aspirin 81 mg; Atorvastatin 40-80 mg (or Rosuvastatin 20-40 mg)",route:"PO",frequency:"Daily",duration:"Indefinite",notes:"BP target <130/80 after acute phase"},monitoring:"Extended cardiac monitoring (14-30 day ambulatory monitor) if cryptogenic. AF detection rate ~12%. Transition to anticoagulation if AF detected. Consider PFO closure if age <60 with ASA or large shunt."}}],b=a.length,c=["Initial Assessment","Standard IVT (0–4.5h)","Extended Windows & EVT","Minor Stroke","Prevention"],d=[{num:1,text:"Prabhakaran S, Gonzalez NR, Zachrison KS, et al. 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke: A Guideline From the American Heart Association/American Stroke Association. Stroke. 2026;57. Published online January 26, 2026. doi:10.1161/STR.0000000000000513. Full text: https://www.ahajournals.org/doi/10.1161/STR.0000000000000513"},{num:2,text:"Mendelson SJ, Prabhakaran S. Diagnosis and Management of TIA and Acute Ischemic Stroke: A Review. JAMA. 2021;325(11):1088-1098."},{num:3,text:"Johnston SC, et al. Clopidogrel and Aspirin in Acute Ischemic Stroke and High-Risk TIA (POINT). N Engl J Med. 2018;379(3):215-225."},{num:4,text:"Menon BK, et al. Intravenous tenecteplase compared with alteplase for acute ischaemic stroke in Canada (AcT): a pragmatic, multicentre, open-label, registry-linked, randomised, controlled, non-inferiority trial. Lancet. 2022;400(10347):161-169."},{num:5,text:"Ma H, et al. Thrombolysis Guided by Perfusion Imaging up to 9 Hours after Onset of Stroke (EXTEND). N Engl J Med. 2019;380(19):1795-1803."},{num:6,text:"Goyal M, Menon BK, van Zwam WH, et al; HERMES collaborators. Endovascular thrombectomy after large-vessel ischaemic stroke: a meta-analysis of individual patient data from five randomised trials. Lancet. 2016;387(10029):1723-1731. doi:10.1016/S0140-6736(16)00163-X. PMID:26898852"},{num:7,text:"Nogueira RG, et al. Thrombectomy 6 to 24 Hours after Stroke with a Mismatch between Deficit and Infarct (DAWN). N Engl J Med. 2018;378(1):11-21."},{num:8,text:"Albers GW, et al. Thrombectomy for Stroke at 6 to 16 Hours with Selection by Perfusion Imaging (DEFUSE-3). N Engl J Med. 2018;378(8):708-718."},{num:9,text:"Wang Y, et al. Clopidogrel with Aspirin in Acute Minor Stroke or TIA (CHANCE). N Engl J Med. 2013;369(1):11-19."},{num:10,text:"Johnston SC, et al. Ticagrelor and Aspirin or Aspirin Alone in Acute Ischemic Stroke or TIA (THALES). N Engl J Med. 2020;383(3):207-217."},{num:11,text:"Kleindorfer DO, et al. 2021 Guideline for the Prevention of Stroke in Patients with Stroke and TIA. Stroke. 2021;52(7):e364-e467."},{num:12,text:"Wang Y, et al. Ticagrelor versus Clopidogrel in CYP2C19 Loss-of-Function Carriers with Stroke or TIA (CHANCE-2). N Engl J Med. 2021;385(27):2520-2530."},{num:13,text:"Powers WJ, Rabinstein AA, Ackerson T, et al. Guidelines for the Early Management of Patients With Acute Ischemic Stroke: 2019 Update. Stroke. 2019;50(12):e344-e418. [Superseded by the 2026 AHA/ASA guideline (reference 1); retained for historical context.]"},{num:14,text:"Xiong Y, Campbell BCV, Schwamm LH, et al; TRACE-III Investigators. Tenecteplase for Ischemic Stroke at 4.5 to 24 Hours without Thrombectomy (TRACE-III). N Engl J Med. 2024;391(3):203-212. doi:10.1056/NEJMoa2402980"},{num:15,text:"Sarraj A, et al; SELECT2 Investigators. Trial of Endovascular Thrombectomy for Large Ischemic Strokes (SELECT2). N Engl J Med. 2023;388(14):1259-1271. doi:10.1056/NEJMoa2214403. PMID:36762865"},{num:16,text:"Tao C, Nogueira RG, Zhu Y, et al; ATTENTION Investigators. Trial of Endovascular Treatment of Acute Basilar-Artery Occlusion. N Engl J Med. 2022;387(15):1361-1372. doi:10.1056/NEJMoa2206317. PMID:36239644. [Scope note: ATTENTION randomised patients within 12 hours of estimated basilar occlusion time, not 24 hours.]"},{num:17,text:"Jovin TG, Li C, Wu L, et al; BAOCHE Investigators. Trial of Thrombectomy 6 to 24 Hours after Stroke Due to Basilar-Artery Occlusion. N Engl J Med. 2022;387(15):1373-1384. doi:10.1056/NEJMoa2207576. [Basis for the 6-24 hour basilar thrombectomy window.]"},{num:18,text:"Huo X, Ma G, Tong X, et al; ANGEL-ASPECT Investigators. Trial of Endovascular Therapy for Acute Ischemic Stroke with Large Infarct. N Engl J Med. 2023;388(14):1272-1283. doi:10.1056/NEJMoa2213379. PMID:36762852"},{num:19,text:"Albers GW, Jumaa M, Purdon B, et al; TIMELESS Investigators. Tenecteplase for Stroke at 4.5 to 24 Hours with Perfusion-Imaging Selection (TIMELESS). N Engl J Med. 2024;390(8):701-711. doi:10.1056/NEJMoa2310392. PMID:38329148. [Result note: TIMELESS was neutral - tenecteplase did not improve functional outcome vs placebo; most enrolled patients also underwent thrombectomy. The extended-window tenecteplase position rests on TRACE-III (reference 14), not on TIMELESS.]"},{num:20,text:"Johnston SC, Rothwell PM, Nguyen-Huynh MN, et al. Validation and refinement of scores to predict very early stroke risk after transient ischaemic attack (derivation of the ABCD2 score). Lancet. 2007;369(9558):283-292. doi:10.1016/S0140-6736(07)60150-0. PMID:17258668"},{num:21,text:"Granger CB, Alexander JH, McMurray JJV, et al; ARISTOTLE Committees and Investigators. Apixaban versus Warfarin in Patients with Atrial Fibrillation (ARISTOTLE). N Engl J Med. 2011;365(11):981-992. doi:10.1056/NEJMoa1107039. PMID:21870978"},{num:22,text:"Chimowitz MI, Lynn MJ, Derdeyn CP, et al; SAMMPRIS Trial Investigators. Stenting versus Aggressive Medical Therapy for Intracranial Arterial Stenosis (SAMMPRIS). N Engl J Med. 2011;365(11):993-1003. doi:10.1056/NEJMoa1105335. PMID:21899409. [Source of the aspirin 325 mg + clopidogrel 75 mg x 90 day regimen and the LDL <70 mg/dL target for intracranial stenosis.]"},{num:23,text:"Sanna T, Diener HC, Passman RS, et al; CRYSTAL AF Investigators. Cryptogenic Stroke and Underlying Atrial Fibrillation (CRYSTAL AF). N Engl J Med. 2014;370(26):2478-2486. doi:10.1056/NEJMoa1313600. PMID:24963567. [Source of the prolonged-monitoring atrial fibrillation detection rate in cryptogenic stroke.]"},{num:24,text:"Saver JL, Carroll JD, Thaler DE, et al; RESPECT Investigators. Long-Term Outcomes of Patent Foramen Ovale Closure or Medical Therapy after Stroke (RESPECT). N Engl J Med. 2017;377(11):1022-1032. doi:10.1056/NEJMoa1610057. PMID:28902590"},{num:25,text:"Mas JL, Derumeaux G, Guillon B, et al; CLOSE Investigators. Patent Foramen Ovale Closure or Anticoagulation vs. Antiplatelets after Stroke (CLOSE). N Engl J Med. 2017;377(11):1011-1021. doi:10.1056/NEJMoa1705915. PMID:28902593. [Enrolled ages 16-60 with atrial septal aneurysm or large right-to-left shunt.]"},{num:26,text:"Yang P, Song L, Zhang Y, et al; ENCHANTED2/MT Investigators. Intensive blood pressure control after endovascular thrombectomy for acute ischaemic stroke (ENCHANTED2/MT): a multicentre, open-label, blinded-endpoint, randomised controlled trial. Lancet. 2022;400(10363):1585-1596. doi:10.1016/S0140-6736(22)01882-7. PMID:36341753. [Systolic target <120 mmHg produced worse functional outcomes than 140-180 mmHg after thrombectomy.]"},{num:27,text:"Mazighi M, Richard S, Lapergue B, et al; BP-TARGET Investigators. Safety and efficacy of intensive blood pressure lowering after successful endovascular therapy in acute ischaemic stroke (BP-TARGET): a multicentre, open-label, randomised controlled trial. Lancet Neurol. 2021;20(4):265-274. doi:10.1016/S1474-4422(20)30483-X. PMID:33647246. [Systolic target 100-129 mmHg did not reduce intraparenchymal haemorrhage vs 130-185 mmHg.]"}],e=[{text:"Establish last known well time immediately - determines IVT window",nodeId:"stroke-timing"},{text:"Fingerstick glucose is the ONLY required pre-tPA lab - do not delay for others",nodeId:"stroke-start"},{text:"BP <185/110 mmHg required before IVT - give labetalol 10-20 mg IV bolus",nodeId:"stroke-ivt-check"},{text:"Tenecteplase 0.25 mg/kg single bolus preferred over alteplase 60-min infusion",nodeId:"stroke-ivt-treat"},{text:"Activate cath lab for LVO on CTA - EVT within 24h for select patients",nodeId:"stroke-evt-eligible"},{text:"DAPT x21 days only for minor stroke (NIHSS 0-5) with high risk features",nodeId:"stroke-dapt"},{text:"Avoid aggressive BP lowering to <140 systolic post-EVT — may worsen outcomes (2026 AHA/ASA)",nodeId:"stroke-evt-eligible"},{text:"Do NOT bridge with heparin when starting DOAC for cardioembolic stroke",nodeId:"stroke-afib"},{text:"Post-tPA: BP <180/105 x24h, neuro checks q15min x2h, no antiplatelets x24h",nodeId:"stroke-post-treatment"}],f=["[Tenecteplase](#/drug/tenecteplase/stroke) 0.25 mg/kg single IV bolus is now preferred over alteplase 60-min infusion per the 2022 AcT non-inferiority trial (Lancet 2022;400:161-169) — equivalent efficacy with simpler administration.","Door-to-needle time goal: <45 minutes. Every 15-minute reduction in onset-to-treatment time saves ~4 weeks of disability-free life.","CTA should be obtained alongside initial NCCT but should NOT delay thrombolysis — start tPA/TNK first, then review CTA.","EVT extends the treatment window to 24 hours for select patients with LVO and favorable perfusion imaging. HERMES meta-analysis: NNT ~5 for functional independence.","DAPT (aspirin + clopidogrel) for minor stroke/TIA should be limited to 21 days — extending beyond increases bleeding risk without additional stroke reduction benefit.","Do NOT bridge with heparin when initiating anticoagulation for cardioembolic stroke — delayed DOAC initiation based on stroke severity is preferred.","Early CEA (within 2 weeks) for symptomatic carotid stenosis 70-99% provides the greatest benefit when performed early after the index event."];export{b as STROKE_NODE_COUNT,a as STROKE_NODES,c as STROKE_MODULE_LABELS,e as STROKE_CRITICAL_ACTIONS,f as STROKE_CLINICAL_NOTES,d as STROKE_CITATIONS};
