import"./shared-eyvtjz05.js";var b=[{text:"Acute pale, pulseless, painful, cold limb = acute limb ischemia until proven otherwise — vascular emergency",nodeId:"il-start"},{text:"Start IV unfractionated heparin immediately unless contraindicated — do NOT wait for imaging",nodeId:"il-heparin"},{text:"Rutherford category drives urgency: IIb = emergent revascularization, III = primary amputation",nodeId:"il-revasc"},{text:"Emergent vascular surgery / endovascular consult for any Rutherford IIa/IIb/III; transfer if no vascular service",nodeId:"il-dispo"},{text:"After revascularization watch for reperfusion syndrome: hyperkalemia, rhabdo/AKI, and compartment syndrome — a CLINICAL diagnosis; if pressures are measured, fasciotomy for delta pressure (diastolic BP minus compartment pressure) <30 mmHg, not an absolute >30",nodeId:"il-reperfusion"},{text:"Do NOT reperfuse a nonviable (Rutherford III) limb — lethal reperfusion; primary amputation pathway",nodeId:"il-cat3"}],a=[{id:"il-start",type:"info",module:1,title:"Acute Limb Ischemia — Recognize It Fast",body:`A sudden pale, painful, pulseless, cold limb is a **true vascular emergency**. Skeletal muscle tolerates only about **6 hours** of ischemia before irreversible necrosis — the neuro signs (paresthesia, paralysis) are the early ominous markers. [4][5]

**The 6 P's** (distal to the occlusion):
- **Pain** — early, severe
- **Pallor** — pale/marble-white skin
- **Pulselessness** — absent distal pulses
- **Paresthesia** — sensory loss (early, ominous)
- **Paralysis** — motor deficit (late, limb-threatening)
- **Poikilothermia** — perishingly cold

See the [6 P's reference](#/info/il-six-ps).

**First moves (in parallel):**
- Two large-bore IVs, IV analgesia, NPO (likely OR)
- Keep the limb **dependent and warm-not-hot** — never apply direct heat to insensate skin (burn risk)
- Handheld Doppler of pedal arterial + venous signals — this is the priority bedside test
- Send labs and call vascular EARLY

\uD83D\uDED1 Do NOT delay anticoagulation or the vascular consult to chase advanced imaging in an obviously threatened limb. [2][7]`,citation:[2,4,5,7],next:"il-acute-chronic",summary:"6 P's of acute limb ischemia. ~6h muscle-viability window. Doppler + heparin + vascular consult early.",safetyLevel:"critical"},{id:"il-acute-chronic",type:"question",module:1,title:"Acute or Acute-on-Chronic?",body:`How did this come on, and is there a background of peripheral arterial disease?

- **Acute** = sudden, symptoms <2 weeks, often no collaterals.
- **Chronic PAD** = gradual claudication history, collateral-supported, prior known disease.
- **Fixed mottling/skin staining that does NOT blanch** = irreversible (Rutherford III). [1][4]`,citation:[1,4,7],options:[{label:"Sudden, acutely threatened limb (6 P's present)",description:"Acute limb ischemia pathway",next:"il-embolic-thrombotic",urgency:"critical"},{label:"Gradual claudication / rest pain / tissue loss, no acute threat",description:"Chronic PAD / CLTI pathway",next:"il-pad-spectrum",urgency:"routine"}]},{id:"il-embolic-thrombotic",type:"info",module:1,title:"Embolic vs Thrombotic — It Changes the Plan",body:`Distinguishing the mechanism shapes both the source hunt and the revascularization strategy. [1][3]

| Feature | Embolic | Thrombotic |
|---|---|---|
| Onset | Abrupt | More gradual |
| Prior claudication | Usually none | Often present |
| Contralateral pulses | Normal | Often diminished |
| Source | AFib, recent MI/mural thrombus, valve | Pre-existing PAD plaque rupture |
| Classic intervention | Embolectomy (Fogarty) | Thrombolysis / bypass / hybrid |

**Saddle embolus** at the aortic bifurcation → marble-white/mottled to the waist, femoral pulses may persist, can cause paraplegia from cauda equina ischemia (don't anchor on a pure neuro cause). [3]

**Skin evolution (LITFL):** marble-white (spasm) → light-blue/purple reticular mottling that *blanches* (still salvageable) → fixed staining/blistering/liquefaction (nonviable). [3]`,citation:[1,3],next:"il-rutherford",summary:"Embolic = abrupt, no claudication, normal contralateral pulses, cardiac source. Thrombotic = on PAD."},{id:"il-rutherford",type:"question",module:2,title:"Rutherford Category — The Central Triage Decision",body:`Classify by the bedside exam — this single decision drives urgency. Use the [Rutherford classifier](#/calculator/rutherford-acute-limb).

| Category | Sensory | Motor | Arterial Doppler | Venous Doppler |
|---|---|---|---|---|
| **I — Viable** | None | None | Audible | Audible |
| **IIa — Marginal** | Minimal (toes) | None | Often inaudible | Audible |
| **IIb — Immediate** | > toes + rest pain | Mild–moderate | Usually inaudible | Audible |
| **III — Irreversible** | Profound/anesthetic | Profound/paralysis | Inaudible | Inaudible |

**The inflection point:** a woody, paralyzed limb that cannot wiggle toes (IIb/III) vs subjective sensory change with preserved motor function (IIa). Neither IIa nor IIb has an audible *arterial* pedal signal — the motor/sensory exam and venous signal separate them. [1][6][9]`,citation:[1,6,7,9],calculatorLinks:[{id:"rutherford-acute-limb",label:"Rutherford Classifier"}],options:[{label:"I — Viable (no sensory/motor loss, audible Doppler)",next:"il-cat1",urgency:"urgent"},{label:"IIa — Marginally threatened (minimal toe sensory loss, no motor)",next:"il-cat2a",urgency:"urgent"},{label:"IIb — Immediately threatened (sensory > toes + motor deficit)",next:"il-cat2b",urgency:"critical"},{label:"III — Irreversible (profound anesthesia + paralysis, no venous signal)",next:"il-cat3",urgency:"critical"}]},{id:"il-cat1",type:"result",module:2,title:"Rutherford I — Viable",body:`Limb is **not immediately threatened**: no sensory or motor loss, audible arterial AND venous Doppler.

- Start [IV heparin](#/node/il-heparin) anticoagulation now.
- Urgent (not emergent) revascularization — often after [CT angiography](#/node/il-workup).
- Admit, serial exams, vascular planning.`,citation:[1,2,6],recommendation:"Anticoagulate. Urgent — not emergent — revascularization, typically after imaging. Admit for serial vascular exams.",confidence:"recommended",next:"il-heparin",summary:"Viable limb: heparin + urgent (not emergent) revascularization after imaging."},{id:"il-cat2a",type:"result",module:2,title:"Rutherford IIa — Marginally Threatened",body:`Salvageable **if promptly treated**: minimal (toe) sensory loss, no motor deficit, often inaudible arterial Doppler but audible venous.

- [IV heparin](#/node/il-heparin) immediately.
- **Urgent endovascular or open revascularization.**
- **Catheter-directed thrombolysis (CDT)** is well-suited here — there is time and no motor threat.
- Emergent vascular consult.`,citation:[1,2,6],recommendation:"Heparin now. Urgent endovascular or open revascularization; CDT well-suited when no motor threat. Vascular consult.",confidence:"recommended",next:"il-heparin",safetyLevel:"warning",summary:"Marginal limb: heparin + urgent revascularization; CDT suitable when no motor deficit."},{id:"il-cat2b",type:"result",module:2,title:"Rutherford IIb — Immediately Threatened",body:`Salvageable **only with IMMEDIATE revascularization**: sensory loss beyond the toes with rest pain, plus mild-to-moderate motor deficit, usually inaudible arterial Doppler.

- **[IV heparin](#/node/il-heparin) NOW.**
- **EMERGENT** surgical embolectomy/thrombectomy (Fogarty) or bypass; mechanical/aspiration thrombectomy.
- Catheter-directed lysis alone is usually **too slow** for a motor-deficit limb.
- Vascular surgery to the bedside immediately; mobilize the OR.
- Anticipate reperfusion injury — see [reperfusion & compartment syndrome](#/node/il-reperfusion).`,citation:[1,2,6,7],recommendation:"EMERGENT revascularization (embolectomy/thrombectomy or bypass). Heparin now. Lysis alone too slow with motor deficit.",confidence:"definitive",next:"il-heparin",safetyLevel:"critical",summary:"Immediately threatened: heparin + EMERGENT surgical/mechanical revascularization. Lysis too slow."},{id:"il-cat3",type:"result",module:2,title:"Rutherford III — Irreversible",body:`Major tissue and nerve loss is **inevitable**: profound anesthesia and paralysis (rigor), inaudible arterial AND venous Doppler, fixed non-blanching skin staining.

- **→ Primary amputation pathway.**
- \uD83D\uDED1 **Do NOT reperfuse a dead limb** — releases potassium, myoglobin and acid load and can be lethal. [5][12]
- Supportive IV fluids; consider empiric antibiotics.
- Vascular surgery for amputation planning; ICU as needed for systemic effects.`,citation:[1,5,6,12],recommendation:"Nonviable limb → primary amputation. Do NOT reperfuse (lethal reperfusion). Supportive care + vascular surgery.",confidence:"definitive",next:"il-dispo",safetyLevel:"critical",summary:"Irreversible limb: primary amputation. Do NOT reperfuse a dead limb."},{id:"il-workup",type:"info",module:3,title:"Workup — Labs, Imaging, Source Hunt",body:`**Labs (reperfusion/rhabdo baseline — NOT gatekeepers for revascularization):** CK, myoglobin, potassium, creatinine, lactate, CBC, coags (PT/PTT **before** heparin), type & screen. Do not use CK/lactate to decide whether to revascularize. [2][5][12]

**Imaging:**
- **CT angiography = first-line** (ESVS 2020): fast, available, single acquisition of aorta + iliacs + runoff; finds the embolic source and relevant findings in up to 74%. Extend through the entire aorta/iliacs. [8]
- **Handheld / duplex ultrasound** — best initial bedside test for flow; helps plan in still-viable limbs. [1][3]
- **Catheter angiography (DSA)** — preferred for the immediately threatened limb because it doubles as the therapeutic platform (lysis/thrombectomy). Do NOT delay revascularization for imaging when ischemia is severe. [1][8]

**Embolic source hunt:** ECG (AFib), echocardiography (mural thrombus, valve, LV aneurysm), and the CTA aorta itself. [3][7]

Check perfusion non-invasively with the [ABI calculator](#/calculator/abi-il) when the limb is viable.`,citation:[1,2,3,5,7,8,12],next:"il-heparin",calculatorLinks:[{id:"abi-il",label:"ABI Calculator"}],summary:"CTA first-line (extend to aorta/iliacs). Labs are baselines, not gatekeepers. Hunt the embolic source."},{id:"il-heparin",type:"result",module:4,title:"Anticoagulation — The Cornerstone",body:`Start **IV unfractionated heparin immediately** unless contraindicated — do NOT wait for imaging. It halts thrombus propagation and recurrent embolism. This is a Class 1 recommendation. [2][7]

**Dosing (FOLLOW YOUR INSTITUTIONAL HEPARIN PROTOCOL):**
- Bolus **~80 U/kg** IV, then infusion **~18 U/kg/hr**, titrated to aPTT 1.5–2.5× control. [19]
- These figures trace to the Raschke weight-based heparin nomogram (Ann Intern Med 1993), which is the basis of most institutional UFH protocols; they are an ESVS-aligned/institutional range, not a single guideline-stamped number — use your hospital's weight-based heparin nomogram. [2][19]

**Cautions:**
- **HIT history → use a direct thrombin inhibitor** (e.g., argatroban, bivalirudin) instead. [2]
- Contraindications: active major hemorrhage, recent intracranial bleed — weigh against limb loss.
- Adjunctive heparin *during* catheter-directed lysis is debated; current guidance is against routine infusion during lysis. [2]

Next: revascularization is category-driven — see [Rutherford triage](#/node/il-rutherford).`,citation:[2,7,19],recommendation:"IV unfractionated heparin immediately per institutional protocol (~80 U/kg bolus, ~18 U/kg/hr). DTI if HIT. Do not wait for imaging.",confidence:"definitive",next:"il-revasc",safetyLevel:"critical",summary:"IV heparin immediately per local protocol (~80 U/kg bolus, ~18 U/kg/hr). DTI if HIT history."},{id:"il-revasc",type:"info",module:4,title:"Revascularization by Rutherford Category",body:`**Category I (viable):** anticoagulate; urgent (not emergent) endo or open revascularization, often after imaging.

**Category IIa (marginal):** urgent endovascular OR open; catheter-directed thrombolysis well-suited when there is time and no motor threat.

**Category IIb (immediately threatened):** EMERGENT — surgical embolectomy/thrombectomy (Fogarty) or bypass; mechanical/aspiration thrombectomy. Lysis alone usually too slow.

**Category III (nonviable):** primary amputation — do NOT reperfuse.

**Etiology nuance:** embolic classically favors embolectomy; thrombotic-on-PAD often favors thrombolysis/bypass/hybrid based on anatomy. [1][2][3][5][6]`,citation:[1,2,3,5,6],next:"il-reperfusion",summary:"I = urgent revasc; IIa = urgent ± CDT; IIb = emergent surgical/mechanical; III = amputation."},{id:"il-reperfusion",type:"result",module:4,title:"Reperfusion Injury & Compartment Syndrome",body:`Reperfusion washes potassium, myoglobin and reactive oxygen species into the circulation → **hyperkalemia (arrhythmia), metabolic acidosis, myoglobinuria/AKI, and DIC**. [5][12]

**Compartment syndrome:**
- It is primarily a **clinical diagnosis** (pain out of proportion, pain on passive stretch). When pressures are measured, **delta pressure (diastolic BP − compartment pressure) <30 mmHg** is more reliable than an absolute compartment pressure >30 mmHg. **Fasciotomy** is the gold standard. The calf is most vulnerable (4-compartment release). [2][5][18]
- Note: already-ischemic muscle tolerates pressure *worse*, so post-reperfusion clinicians often have a low threshold and may use a delta-P cutoff up to ~40 mmHg — but in practice prophylactic fasciotomy after prolonged ischemia is common regardless of the number. [18]
- 2024 ACC/AHA: monitor and treat with fasciotomy after revascularization (Class 1); **prophylactic fasciotomy is reasonable for Category IIa/IIb**, especially when ischemia time >6 h (Class 2a). [7]

**Rhabdo / hyperkalemia management:**
- Aggressive IV fluids; monitor CK, myoglobin, K⁺, creatinine.
- Treat hyperkalemia aggressively; ECG monitoring.
- **Dialysis** for refractory hyperkalemia, oliguric AKI, or severe acidosis. [5][12]

Related: [Compartment Syndrome consult](#/tree/compartment-syndrome)`,citation:[2,5,7,12,18],recommendation:"After revascularization: monitor for hyperkalemia, rhabdo/AKI, and compartment syndrome. Fasciotomy for clinical compartment syndrome / delta pressure <30 mmHg.",confidence:"definitive",next:"il-dispo",safetyLevel:"warning",summary:"Reperfusion → hyperkalemia, rhabdo/AKI, compartment syndrome. Fasciotomy for delta-P <30 mmHg. Dialysis for refractory K+."},{id:"il-pad-spectrum",type:"info",module:5,title:"Chronic PAD Spectrum → CLTI",body:`Chronic disease runs: asymptomatic → **intermittent claudication** → **ischemic rest pain** → **tissue loss** (ulcer/gangrene). The end stage = **Chronic Limb-Threatening Ischemia (CLTI)**, formerly "critical limb ischemia." [13][14]

**Staging:**

| Fontaine | Rutherford (chronic) |
|---|---|
| I asymptomatic | 0 asymptomatic |
| IIa claudication >200 m | 1–3 mild→severe claudication |
| IIb claudication <200 m | — |
| III rest pain | 4 rest pain |
| IV ulcer/gangrene | 5 minor / 6 major tissue loss |

**CLTI = Rutherford 4–6 / Fontaine III–IV.**

Quantify perfusion with the [ABI calculator](#/calculator/abi-il). CLTI hemodynamic criteria (Global Vascular Guidelines 2019): ischemic rest pain >2 weeks plus ABI <0.40, ankle pressure <50 mmHg, **or** toe pressure <30 mmHg (TP is the preferred measure, especially in diabetics with incompressible vessels). [10][17]`,citation:[10,13,14,17],next:"il-pad-management",calculatorLinks:[{id:"abi-il",label:"ABI Calculator"}],summary:"Claudication → rest pain → tissue loss. CLTI = Rutherford 4–6 / Fontaine III–IV. ABI quantifies it."},{id:"il-pad-management",type:"result",module:5,title:"PAD Medical Management (GDMT)",body:`Guideline-directed medical therapy (2024 ACC/AHA): [11][13]

- **Antiplatelet** — aspirin or clopidogrel for all symptomatic PAD/CLTI.
- **Moderate-to-high-intensity statin** — reduces all-cause and CV mortality (Class 1).
- **Smoking cessation** — offered to every tobacco user.
- **BP** to <140/90; **metformin** first-line for diabetic CLTI.
- **Cilostazol 100 mg BID** — improves pain-free walking distance and ABI in claudication; **avoid in HFrEF**; benefit in CLTI less clear. [13]
- **Supervised exercise therapy — Class 1A** first-line for intermittent claudication: 30–60 min sessions, walk-to-moderate-discomfort/rest cycles; ~+180 m max walking distance. [11][15]
- Avoid vitamin K antagonists for the atherosclerosis itself. [13]`,citation:[11,13,15],recommendation:"Antiplatelet + high-intensity statin + smoking cessation + supervised exercise (Class 1A). Cilostazol for claudication (not HFrEF).",confidence:"recommended",next:"il-pad-referral",summary:"GDMT: antiplatelet, statin, smoking cessation, supervised exercise (1A), cilostazol (avoid HFrEF)."},{id:"il-pad-referral",type:"result",module:5,title:"When to Refer to Vascular (Chronic)",body:`Refer to vascular surgery for:
- **Ischemic rest pain**
- **Non-healing ulcer or gangrene** (CLTI)
- **Lifestyle-limiting claudication** failing medical therapy
- Any ABI/TBI meeting CLTI criteria (ABI <0.40, ankle pressure <50 mmHg, or toe pressure <30 mmHg per GVG 2019) [17]

CLTI without an acute threat → **urgent (not emergent)** vascular referral; start GDMT in parallel. [11][13]`,citation:[11,13,17],recommendation:"Refer for rest pain, non-healing ulcer/gangrene, or claudication failing therapy. CLTI = urgent vascular referral + GDMT.",confidence:"recommended",next:"il-dispo",summary:"Refer for rest pain, tissue loss, or refractory claudication. CLTI = urgent referral + GDMT."},{id:"il-dispo",type:"result",module:6,title:"Disposition",body:`- **Emergent vascular surgery / endovascular consult NOW** for any Rutherford IIa/IIb/III (and Category I urgently). [1][6][7]
- **ICU** for hemodynamic instability, large muscle mass at risk, anticipated reperfusion syndrome, or post-revascularization monitoring. [5][12]
- **Floor/telemetry** for stable Category I on heparin awaiting planned intervention.
- **No vascular service → transfer immediately** to a vascular-capable center. Start heparin and analgesia before/during transfer; keep the limb warm-not-hot and dependent. [1][2]
- **Category III** → surgery for amputation planning + supportive care.
- **CLTI without acute threat** → urgent (not emergent) vascular referral; start GDMT. [11][13]

Review the [things that kill / Stop checklist](#/info/il-stop) before disposition.`,citation:[1,2,5,6,7,11,12,13],recommendation:"Emergent vascular consult for any threatened limb. ICU for reperfusion risk. Transfer + heparin if no vascular service.",confidence:"definitive",next:"il-mimics",summary:"Emergent vascular consult for threatened limb; ICU for reperfusion risk; transfer + heparin if no vascular."},{id:"il-mimics",type:"info",module:6,title:"Mimics / Don't Miss",body:`- **Phlegmasia cerulea dolens** (massive iliofemoral DVT): swollen, **warm**, cyanotic limb with initially audible arterial Doppler — the opposite of the pale/cold/pulseless arterial limb. Up to 40% mortality, ~50% amputation; can coexist with ALI. Confirm with venous duplex. Malignancy in 20–40%; left leg favored (May-Thurner). [16]
- **Acute compartment syndrome from another cause** (trauma, crush, prolonged immobilization) — pain out of proportion, pressure >30 mmHg. [5]
- **Aortic dissection extending to the iliacs** — can present as a unilateral pulseless cold leg; CTA aorta catches it. [7][8]
- **Neurologic causes of weakness** — cord compression, cauda equina, peripheral nerve compression — mimic "paralysis" but with preserved pulses/perfusion. (A saddle embolus can itself cause paraplegia — don't anchor on a pure neuro cause.) [3][16]
- Also consider necrotizing soft-tissue infection masquerading as ischemic skin change.`,citation:[3,5,7,8,16],summary:"Phlegmasia cerulea dolens (warm, swollen), compartment syndrome, dissection-to-iliac, neuro mimics."}],f=a.length,g=["Recognition / Sick Check","Rutherford Triage","Workup","Management","Chronic PAD / CLTI","Disposition & Mimics"],h=[{num:1,text:"Rutherford classification & ALI clinical overview (SVS/ISCVS criteria). Angiologist.com, 2024."},{num:2,text:"Björck M, Earnshaw JJ, Acosta S, et al. Editor's Choice — European Society for Vascular Surgery (ESVS) 2020 Clinical Practice Guidelines on the Management of Acute Limb Ischaemia. Eur J Vasc Endovasc Surg. 2020;59(2):173-218. doi:10.1016/j.ejvs.2019.09.006 (PMID 31899099) — UFH dosing, CDT heparin guidance; confirm against local protocol."},{num:3,text:"Acute Ischaemic Limb. Life in the Fast Lane (LITFL); PMC7577793 — embolic vs thrombotic, skin evolution, saddle embolus."},{num:4,text:"Limb Embolism and Ischaemia — 6 P's; fixed mottling = irreversible. Patient.info, 2023."},{num:5,text:"Acute Limb Ischemia: An Update on Diagnosis and Management. PMC6723825, 2019; Frontiers in Surgery fasciotomy review 2021 — reperfusion syndrome, compartment >30 mmHg."},{num:6,text:"Rutherford RB, Baker JD, Ernst C, et al. Recommended standards for reports dealing with lower extremity ischemia: revised version. J Vasc Surg. 1997;26:517-538."},{num:7,text:"Gornik HL, Aronow HD, Goodney PP, et al. 2024 ACC/AHA/AACVPR/APMA/ABC/SCAI/SVM/SVN/SVS/SIR/VESS Guideline for the Management of Lower Extremity Peripheral Artery Disease. Circulation. 2024;149(24):e1313-e1410. doi:10.1161/CIR.0000000000001251 (PMID 38743805) — Class 1 anticoagulation in ALI, fasciotomy Class 1/2a."},{num:8,text:"ESVS 2020 CPG on ALI + 2021 COVID update — CTA first-line, extend to aorta/iliacs, 74% relevant findings."},{num:9,text:"Rutherford classification for ALI — Doppler/sensory/motor criteria. NCBI Bookshelf Table 20.3 (NBK553864)."},{num:10,text:"Aboyans V, et al. Measurement and Interpretation of the Ankle-Brachial Index. AHA Scientific Statement. Circulation. 2012;126:2890-2909."},{num:11,text:"2024 ACC/AHA PAD Guideline — ABI Class 1, TBI when ABI >1.40, supervised exercise Class 1A. J Am Coll Cardiol. 2024."},{num:12,text:"Rhabdomyolysis treatment & biochemical markers of limb ischemia — myoglobin/CK, hyperkalemia, dialysis criteria. Medscape, 2023."},{num:13,text:"APDVS Medical Student Curriculum — CLTI; ESC antithrombotic statement 2025; cilostazol position paper — GDMT and cilostazol caveats."},{num:14,text:"Fontaine & Rutherford chronic staging. Interventional radiology / vascular references."},{num:15,text:"Optimal Exercise Programs for Patients With PAD. AHA Scientific Statement. Circulation; ESC/ESVS exercise consensus 2024."},{num:16,text:"Phlegmasia Alba and Cerulea Dolens. StatPearls NBK563137; RCEMLearning differential — PCD vs ALI, neuro mimics."},{num:17,text:"Conte MS, Bradbury AW, et al. Global Vascular Guidelines on the Management of Chronic Limb-Threatening Ischemia (GVG). J Vasc Surg. 2019;69(6S):3S-125S — CLTI hemodynamic criteria: ABI <0.40, AP <50 mmHg, TP <30 mmHg; TP preferred in diabetics."},{num:18,text:"Acute Compartment Syndrome. StatPearls NBK448124; McQueen & Court-Brown delta-pressure data; Heckman et al. on antecedent-ischemia tolerance — clinical diagnosis, delta-P <30 mmHg (up to ~40 mmHg post-ischemia)."},{num:19,text:'Raschke RA, Reilly BM, Guidry JR, Fontana JR, Srinivas S. The weight-based heparin dosing nomogram compared with a "standard care" nomogram: a randomized controlled trial. Ann Intern Med. 1993;119(9):874-881. doi:10.7326/0003-4819-119-9-199311010-00002 (PMID 8214998) — origin of the 80 U/kg bolus + 18 U/kg/hr weight-based UFH regimen; trial titrated to aPTT 1.5-2.3x control.'}];export{f as ISCHEMIC_LIMB_NODE_COUNT,a as ISCHEMIC_LIMB_NODES,g as ISCHEMIC_LIMB_MODULE_LABELS,b as ISCHEMIC_LIMB_CRITICAL_ACTIONS,h as ISCHEMIC_LIMB_CITATIONS};
