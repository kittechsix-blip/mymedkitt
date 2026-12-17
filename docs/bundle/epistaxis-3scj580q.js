import"./shared-wxh6z97e.js";var b=[{text:"Firm compression of fleshy part of nose for 15-20 min (not bony bridge)",nodeId:"epi-initial-measures"},{text:"Apply topical vasoconstrictor (oxymetazoline or phenylephrine) + lidocaine",nodeId:"epi-initial-measures"},{text:"Never cauterize BOTH sides of septum (risk septal perforation)",nodeId:"epi-anterior-cautery"},{text:"All posterior packs require admission + continuous SpO2 monitoring",nodeId:"epi-posterior-pack"},{text:"ENT consultation for all posterior epistaxis",nodeId:"epi-posterior"},{text:"Do NOT routinely reverse anticoagulation (local hemostasis is effective)",nodeId:"epi-warfarin"},{text:"Topical TXA helpful for antiplatelet/anticoagulated patients",nodeId:"epi-antiplatelet"},{text:"BP usually normalizes after bleeding controlled (anxiety response)",nodeId:"epi-htn-management"}],a=[{id:"epi-start",type:"info",module:1,title:"Epistaxis Assessment",body:`[Epistaxis Steps Summary](#/info/epistaxis-summary) - quick reference.

**Immediate assessment:**
• Hemodynamic stability (HR, BP, mental status)
• Estimate blood loss (usually overestimated)
• Establish IV access if significant bleeding
• Type and screen if severe/recurrent

**History:**
• Duration and severity of current episode
• Prior episodes and treatments
• Anticoagulant/antiplatelet use
• Bleeding diathesis (personal/family)
• Recent trauma or nasal surgery
• Hypertension history

90% of epistaxis is anterior (Kiesselbach plexus). Posterior bleeds are less common but more severe.`,citation:[1,2],images:[{src:"images/epistaxis/kiesselbach-plexus.svg",alt:"Side view of the nasal septum showing the anterior ethmoidal, sphenopalatine (posterior septal branch), greater palatine and superior labial arteries converging on Kiesselbach's plexus (Little's area) at the anterior septum",caption:"Kiesselbach's plexus (Little's area): anterior ethmoidal, sphenopalatine (posterior septal branch), greater palatine and superior labial arteries converge at the anterior septum (original diagram).",uncapped:!0}],next:"epi-stability",summary:"90% anterior (Kiesselbach plexus) — assess hemodynamics, history, and anticoagulant use"},{id:"epi-stability",type:"question",module:1,title:"Hemodynamic Status",body:`Assess hemodynamic stability before proceeding.

**Unstable indicators:**
• Tachycardia (HR >100)
• Hypotension (SBP <90)
• Altered mental status
• Active hemorrhage with continuous swallowing/spitting blood
• Signs of hypovolemia`,citation:[1,3],options:[{label:"Hemodynamically unstable",description:"Tachycardia, hypotension, or signs of significant blood loss",next:"epi-resuscitate",urgency:"critical"},{label:"Hemodynamically stable",description:"Normal vital signs, no signs of significant blood loss",next:"epi-initial-measures"}],summary:"Assess hemodynamic stability — tachycardia, hypotension, or active hemorrhage = unstable"},{id:"epi-resuscitate",type:"info",module:1,title:"Resuscitation",body:`**Simultaneous resuscitation and hemorrhage control:**

• Large-bore IV access x 2
• NS bolus 500-1000 mL
• Type and crossmatch
• CBC, BMP, coagulation studies
• Consider transfusion if Hgb <7 g/dL or ongoing hemorrhage

**While resuscitating:**
• Apply firm compression to bilateral nares (pinch fleshy part below nasal bones)
• Patient upright with head slightly forward (reduces swallowing blood)
• Suction oropharynx if needed

**Early ENT notification** for unstable epistaxis - may require OR intervention.`,citation:[1,3],next:"epi-initial-measures",summary:"Two large-bore IVs, type and crossmatch, compress nares while resuscitating — early ENT notification",safetyLevel:"critical"},{id:"epi-initial-measures",type:"info",module:2,title:"Initial Hemostasis",body:`**Step 1: Compression**
Patient applies firm, sustained pressure over the **fleshy part** of nose (not bony bridge) for **15-20 minutes** without releasing to check.

**Step 2: Topical vasoconstrictor + anesthetic**
• [Oxymetazoline](#/drug/oxymetazoline/epistaxis) 0.05% spray 2-3 sprays per nostril
• OR [Phenylephrine](#/drug/phenylephrine/epistaxis) / [Epinephrine](#/drug/epinephrine/epistaxis) soaked pledget
• Add [Lidocaine](#/drug/lidocaine/epistaxis) 4% for anesthesia

**Step 3: Visualization**
After 10-15 min with vasoconstrictor:
• Have patient gently blow out clots
• Suction if needed
• Use nasal speculum + headlamp for visualization
• Look for anterior bleeding site on septum (Kiesselbach plexus)`,citation:[1,2],images:[{src:"images/epistaxis/pressure-technique.svg",alt:"Front view of a face tilted slightly forward with the thumb and index finger pinching the soft alae of the nose below the nasal bones",caption:"Correct pressure technique: pinch the soft cartilaginous part of the nose (alae), not the bony bridge (original diagram).",uncapped:!0}],next:"epi-localize",summary:"Firm compression of FLESHY part (not bony bridge) x 15-20min + oxymetazoline spray"},{id:"epi-localize",type:"question",module:2,title:"Bleeding Site Localization",body:`After topical vasoconstriction and visualization:

**Anterior bleed indicators (90%):**
• Visible bleeding point on septum (Kiesselbach plexus)
• Unilateral bleeding
• Blood drips from anterior nares

**Posterior bleed indicators (10%):**
• Blood flows down posterior pharynx
• Bilateral bleeding
• No visible anterior source despite adequate visualization
• Associated with: age >50, HTN, anticoagulation, bleeding disorder`,citation:[1,2,4],options:[{label:"Anterior bleed identified",description:"Visible bleeding site on anterior septum",next:"epi-anterior-cautery"},{label:"Anterior bleed - no visible site",description:"Suspected anterior but cannot identify source",next:"epi-anterior-pack"},{label:"Posterior bleed suspected",description:"Blood in oropharynx, no anterior source visible",next:"epi-posterior",urgency:"urgent"},{label:"Bleeding controlled with compression",description:"No active bleeding after initial measures",next:"epi-controlled-disposition"}],summary:"After vasoconstriction: visualize source — posterior if blood in oropharynx, no anterior source"},{id:"epi-anterior-cautery",type:"question",module:3,title:"Chemical Cautery",body:`**Silver nitrate cautery technique:**

1. Ensure adequate anesthesia (topical lidocaine)
2. Dry the area with cotton-tipped applicator
3. Apply silver nitrate stick to bleeding point for 5-10 seconds
4. Work from periphery toward center
5. Apply to limited area only (excessive cautery causes necrosis)

**CAUTION:** Never cauterize **both sides** of septum in same session - risk of septal perforation.

**Topical TXA option:**
If cautery unsuccessful or unavailable, apply [Tranexamic Acid](#/drug/tranexamic-acid/epistaxis) 500 mg in 5 mL soaked pledget x 10-20 minutes.`,citation:[1,5,6],options:[{label:"Cautery successful",description:"Bleeding controlled after silver nitrate",next:"epi-controlled-disposition"},{label:"Cautery unsuccessful",description:"Continued bleeding despite cautery",next:"epi-anterior-pack"}],summary:"Silver nitrate from periphery to center, 5-10 sec — NEVER cauterize both sides of septum",safetyLevel:"warning"},{id:"epi-anterior-pack",type:"result",module:3,title:"Anterior Nasal Packing",body:`**Packing options (in order of preference):**

**1. Inflatable balloon device (Rapid Rhino, Epistat):**
• Lubricate with water-soluble gel
• Insert along floor of nose parallel to palate
• Inflate with air (follow device instructions)
• Secure with tape to prevent posterior displacement

**2. Expanding sponge (Merocel, Rhino Rocket):**
• Coat with antibiotic ointment
• Insert along floor of nose
• Hydrate with saline to expand
• Apply anterior tape/clip if needed

**3. Petrolatum gauze ribbon (traditional):**
• Layer from posterior to anterior in accordion fashion
• Pack firmly but avoid excessive pressure
• More uncomfortable, higher complication rate

**Apply topical [Oxymetazoline](#/drug/oxymetazoline/epistaxis) or [TXA](#/drug/tranexamic-acid/epistaxis) to packing before insertion.**

[IMAGE: Anterior Nasal Packing in Place](#/image/epistaxis/anterior-packing.jpg)`,recommendation:"Anterior nasal packing with balloon device or expanding sponge. Consider topical TXA-soaked packing for anticoagulated patients.",confidence:"definitive",citation:[1,2,7],treatment:{firstLine:{drug:"Rapid Rhino / Epistat",dose:"Single device per nostril",route:"Intranasal",frequency:"Once",duration:"24-72 hours",notes:"Inflate with air per device instructions. Leave in place 24-72h."},alternative:{drug:"Merocel sponge",dose:"8 cm or 10 cm sponge",route:"Intranasal",frequency:"Once",duration:"24-72 hours",notes:"Hydrate with saline after insertion. Coat with antibiotic ointment."},monitoring:"Monitor for continued bleeding, pack displacement, or signs of posterior bleed. Antibiotic prophylaxis controversial but often given (cephalexin or amox-clav)."},next:"epi-pack-check",summary:"Inflatable balloon or expanding sponge preferred — apply topical TXA or oxymetazoline to packing"},{id:"epi-pack-check",type:"question",module:3,title:"Packing Assessment",body:`After anterior packing placement:

Observe for 15-30 minutes to confirm hemostasis.

Check posterior pharynx for ongoing bleeding (may indicate posterior source or failed anterior pack).`,citation:[1],options:[{label:"Packing successful - bleeding controlled",description:"No blood in posterior pharynx, pack in good position",next:"epi-anticoag-check"},{label:"Continued bleeding despite pack",description:"Blood in posterior pharynx or around pack",next:"epi-posterior",urgency:"urgent"}],summary:"Observe 15-30min post-packing — check posterior pharynx for ongoing bleeding"},{id:"epi-posterior",type:"info",module:3,title:"Posterior Epistaxis",body:`**Posterior bleeds are more serious** - often require admission and ENT intervention.

**Risk factors:**
• Age >50
• Hypertension
• Anticoagulation
• Bleeding disorders
• Hereditary hemorrhagic telangiectasia (HHT)

**Source:** Usually sphenopalatine artery (branch of internal maxillary)

**Call ENT early** - 18% of posterior epistaxis patients require surgical intervention.

**Options:**
1. Dual-balloon device (Epistat, Rapid Rhino Epistaxis)
2. Foley catheter technique
3. Surgical intervention (endoscopic sphenopalatine artery ligation, embolization)`,citation:[3,4,8],next:"epi-posterior-pack",summary:"Posterior bleeds are more serious — 18% need surgery, call ENT early",safetyLevel:"warning"},{id:"epi-posterior-pack",type:"result",module:3,title:"Posterior Packing",body:`**Option 1: Dual-balloon device (preferred)**
Devices designed for posterior epistaxis (Epistat, Rapid Rhino Epistaxis):
• Insert along nasal floor
• Inflate posterior balloon first (5-10 mL air)
• Then inflate anterior balloon (10-15 mL air)
• Secure to prevent displacement

**Option 2: Foley catheter technique**
• 10-14 French Foley catheter
• Insert through nostril until tip visible in oropharynx
• Inflate balloon with 10-15 mL saline
• Gently pull forward until seated in posterior choana
• Secure with umbilical clamp padded at nostril
• Pack anterior nose with gauze or Merocel in front of Foley

**All posterior packs require:**
• Continuous SpO2 monitoring (20 mmHg PaO2 drop reported)
• ENT consultation
• Hospital admission
• Consideration of antibiotic prophylaxis`,recommendation:"Place posterior pack using dual-balloon device or Foley catheter. ENT consultation required. Admit to monitored bed.",confidence:"definitive",citation:[3,4,8],treatment:{firstLine:{drug:"Dual-balloon device (Epistat)",dose:"Posterior: 5-10 mL, Anterior: 10-15 mL",route:"Intranasal",frequency:"Once",duration:"48-72 hours",notes:"Inflate posterior balloon first. Secure externally."},alternative:{drug:"Foley catheter",dose:"10-14 Fr, inflate balloon 10-15 mL saline",route:"Intranasal to posterior choana",frequency:"Once",duration:"48-72 hours",notes:"Pack anterior nose after Foley positioned. Secure with padded clamp."},monitoring:"Continuous SpO2 monitoring. Watch for hypoxia, arrhythmias. ENT within 24h for definitive management."},next:"epi-posterior-disposition",summary:"Dual-balloon device or Foley catheter — inflate posterior balloon first, then anterior",safetyLevel:"warning"},{id:"epi-posterior-disposition",type:"result",module:3,title:"Posterior Epistaxis Disposition",body:`**All posterior packs require admission.**

**Admission orders:**
• Continuous pulse oximetry
• Cardiac monitoring (consider ICU/step-down)
• Head of bed elevated
• NPO if surgical intervention anticipated
• IV access maintained
• Serial H/H if significant blood loss

**Antibiotic prophylaxis (controversial):**
[Cephalexin](#/drug/cephalexin/epistaxis) 500 mg PO QID or [Amoxicillin-clavulanate](#/drug/amoxicillin-clavulanate/epistaxis) 875/125 mg PO BID

**ENT follow-up:**
Pack removal typically at 48-72 hours by ENT.
May require surgical intervention (sphenopalatine artery ligation, embolization).`,recommendation:"Admit to monitored bed. Continuous SpO2. ENT consultation for pack removal at 48-72h or surgical intervention if needed.",confidence:"definitive",citation:[3,4,8],treatment:{firstLine:{drug:"Cephalexin",dose:"500 mg",route:"PO",frequency:"QID",duration:"While pack in place",notes:"Prophylaxis for toxic shock - evidence sparse but commonly given"},alternative:{drug:"Amoxicillin-clavulanate",dose:"875/125 mg",route:"PO",frequency:"BID",duration:"While pack in place"},monitoring:"Continuous SpO2. Serial H/H. Watch for rebleeding, hypoxia, aspiration."},summary:"ALL posterior packs require admission with continuous SpO2 and ENT consultation",safetyLevel:"warning"},{id:"epi-anticoag-check",type:"question",module:4,title:"Anticoagulation Status",body:`Is the patient on anticoagulant or antiplatelet therapy?

**Agents to consider:**
• Warfarin
• DOACs (apixaban, rivaroxaban, dabigatran, edoxaban)
• Heparin / LMWH
• Aspirin
• P2Y12 inhibitors (clopidogrel, ticagrelor, prasugrel)

**50-60% of ED epistaxis patients are on antithrombotic therapy.**`,citation:[9,10],options:[{label:"On warfarin",description:"Check INR",next:"epi-warfarin"},{label:"On DOAC",description:"Apixaban, rivaroxaban, dabigatran, edoxaban",next:"epi-doac"},{label:"On antiplatelet only",description:"Aspirin, clopidogrel, etc.",next:"epi-antiplatelet"},{label:"Not anticoagulated",description:"No antithrombotic medications",next:"epi-controlled-disposition"}],summary:"Assess anticoagulant/antiplatelet status — 50-60% of ED epistaxis patients are on antithrombotics"},{id:"epi-warfarin",type:"result",module:4,title:"Warfarin Management",body:`**Check INR immediately.**

**Supratherapeutic INR (>3):**
• [Vitamin K](#/drug/vitamin-k/warfarin) 2.5-5 mg PO (effect in 12-24h)
• Hold warfarin until INR therapeutic

**Therapeutic INR but refractory bleeding:**
• Local hemostasis is still the priority
• Consider holding 1-2 doses
• [Vitamin K](#/drug/vitamin-k/warfarin) 1-2.5 mg PO if persistent

**Life-threatening hemorrhage (rare):**
• [4-factor PCC](#/drug/pcc-4factor/warfarin) 25-50 units/kg + [Vitamin K](#/drug/vitamin-k/warfarin) 10 mg IV
• See [Anticoagulant Reversal](#/tree/anticoag-reversal) consult

**Do NOT routinely reverse anticoagulation for epistaxis** - most can be managed with local measures. Reversal increases stroke/VTE risk.

**Higher CHADS-VASC = more cautious about reversal.**`,recommendation:"Check INR. Local hemostasis first. Consider holding 1-2 doses or low-dose Vitamin K only if supratherapeutic or refractory. Do not routinely reverse.",confidence:"recommended",citation:[9,10,11],treatment:{firstLine:{drug:"Vitamin K (Phytonadione)",dose:"2.5-5 mg",route:"PO",frequency:"Once",duration:"Single dose",notes:"For supratherapeutic INR or refractory bleeding. Effect takes 12-24h."},monitoring:"Repeat INR at 24h. Reassess anticoagulation need with prescribing physician."},next:"epi-controlled-disposition",summary:"Do NOT routinely reverse warfarin — local hemostasis first, Vitamin K only if supratherapeutic",safetyLevel:"warning"},{id:"epi-doac",type:"result",module:4,title:"DOAC Management",body:`**DOACs and epistaxis:**
• DOACs cause LESS severe epistaxis than warfarin
• Most can be managed without reversal
• Holding 1-2 doses is reasonable (12-24h effect similar to vitamin K for warfarin)

**Management approach:**
• Aggressive local hemostasis
• Consider holding 1-2 doses if severe/recurrent
• Do NOT hold if high CHADS-VASC (stroke risk > bleed risk)

**Life-threatening hemorrhage (very rare):**
• Dabigatran: [Idarucizumab](#/drug/idarucizumab/dabigatran) 5 g IV
• Xa inhibitors: [4-factor PCC](#/drug/pcc-4factor/doac) (andexanet alfa is no longer marketed in the US)
• See [Anticoagulant Reversal](#/tree/anticoag-reversal) consult

**When to resume:**
Typically resume 24-48h after bleeding controlled if high stroke risk.`,recommendation:"Local hemostasis is sufficient for most DOAC-associated epistaxis. Consider holding 1-2 doses for severe cases. Reversal rarely needed.",confidence:"recommended",citation:[9,10,11],treatment:{firstLine:{drug:"Hold DOAC",dose:"Skip 1-2 doses",route:"N/A",frequency:"As needed",duration:"24-48 hours",notes:"Only if severe/recurrent. Weigh stroke risk (CHADS-VASC) vs bleeding."},monitoring:"Resume DOAC 24-48h after bleeding controlled. Coordinate with prescribing physician."},next:"epi-controlled-disposition",summary:"DOACs cause less severe epistaxis than warfarin — local hemostasis, hold 1-2 doses if severe"},{id:"epi-antiplatelet",type:"result",module:4,title:"Antiplatelet Management",body:`**Antiplatelet agents and epistaxis:**
• Aspirin and P2Y12 inhibitors may prolong bleeding
• Local hemostasis is still effective
• Generally do NOT hold antiplatelet therapy for epistaxis

**Topical TXA particularly helpful:**
[Tranexamic Acid](#/drug/tranexamic-acid/epistaxis) 500 mg in 5 mL on pledget x 10-20 min
Studies show faster hemostasis than packing in antiplatelet patients.

**Consider holding only if:**
• Severe/life-threatening hemorrhage
• No recent ACS/stent (minimum 1 month bare metal, 6-12 months drug-eluting)
• Coordination with cardiology

**DDAVP for refractory cases:**
[Desmopressin](#/drug/desmopressin/bleeding) 0.3 mcg/kg IV may help override antiplatelet effect.`,recommendation:"Local hemostasis. Topical TXA is helpful. Generally do not hold antiplatelets unless severe hemorrhage and no recent coronary intervention.",confidence:"recommended",citation:[5,6,11],treatment:{firstLine:{drug:"Tranexamic Acid (topical)",dose:"500 mg in 5 mL",route:"Topical (pledget)",frequency:"Once",duration:"10-20 minutes",notes:"Apply TXA-soaked pledget to bleeding site or pack."},alternative:{drug:"Desmopressin",dose:"0.3 mcg/kg",route:"IV",frequency:"Once",duration:"Single dose over 30 min",notes:"For refractory bleeding on antiplatelets. Max 20 mcg."},monitoring:"If holding antiplatelet: coordinate with cardiology. Watch for thrombotic complications."},next:"epi-controlled-disposition",summary:"Topical TXA especially helpful for antiplatelet patients — generally do NOT hold antiplatelets"},{id:"epi-controlled-disposition",type:"question",module:5,title:"Disposition Decision",body:`Bleeding is now controlled.

**Assess disposition based on:**
• Need for nasal packing
• Anticoagulation status
• Hemoglobin level
• Ability to follow up
• Risk of recurrence`,citation:[1,2],options:[{label:"No packing required",description:"Bleeding controlled with compression/cautery alone",next:"epi-discharge-no-pack"},{label:"Anterior packing in place",description:"Stable patient with anterior pack",next:"epi-discharge-with-pack"},{label:"Requires admission",description:"Ongoing concerns, significant blood loss, or high-risk features",next:"epi-admit-anterior"}],summary:"Determine: no pack (discharge), anterior pack (ENT follow-up 24-48h), or admission"},{id:"epi-discharge-no-pack",type:"result",module:5,title:"Discharge - No Packing",body:`**Discharge instructions:**

**Prevention:**
• Saline nasal spray 2-3x daily
• Petroleum jelly to anterior septum BID
• Humidifier at night
• Avoid nose picking, forceful blowing
• Avoid NSAIDs

**If bleeding recurs:**
• Pinch fleshy part of nose firmly x 15-20 min
• Lean forward (not back)
• [Oxymetazoline](#/drug/oxymetazoline/epistaxis) spray if available
• Return if not controlled in 20 min

**Follow-up:**
• PCP within 1-2 weeks
• ENT referral if recurrent (>2 episodes/month)

**Return precautions:**
• Bleeding not controlled with 20 min pressure
• Large volume blood loss
• Dizziness, weakness, palpitations`,recommendation:"Discharge with prevention instructions and return precautions. PCP follow-up in 1-2 weeks. ENT if recurrent.",confidence:"definitive",citation:[1,2],summary:"Saline spray, petroleum jelly BID, humidifier, avoid nose picking — return if not controlled in 20 min"},{id:"epi-discharge-with-pack",type:"result",module:5,title:"Discharge - Anterior Pack",body:`**Patient is stable with anterior packing in place.**

**Discharge instructions:**
• Keep pack in place - do not remove or adjust
• Sleep with head elevated
• Take soft diet
• Avoid strenuous activity

**Antibiotic prophylaxis:**
[Cephalexin](#/drug/cephalexin/epistaxis) 500 mg PO QID or [Amoxicillin-clavulanate](#/drug/amoxicillin-clavulanate/epistaxis) 875/125 mg PO BID while pack in place. (Evidence limited but commonly prescribed to prevent toxic shock.)

**Follow-up:**
ENT within **24-48 hours** for pack removal and reassessment.

**Return immediately if:**
• Bleeding around or behind pack
• Difficulty breathing
• Fever
• Worsening pain
• Signs of infection`,recommendation:"Discharge with anterior pack. Antibiotic prophylaxis. Mandatory ENT follow-up at 24-48h for pack removal.",confidence:"definitive",citation:[1,2,7],treatment:{firstLine:{drug:"Cephalexin",dose:"500 mg",route:"PO",frequency:"QID",duration:"While pack in place (24-72h)",notes:"Prophylaxis for toxic shock syndrome."},alternative:{drug:"Amoxicillin-clavulanate",dose:"875/125 mg",route:"PO",frequency:"BID",duration:"While pack in place"},monitoring:"ENT follow-up in 24-48h for pack removal. Return if bleeding, fever, or difficulty breathing."},summary:"Antibiotic prophylaxis while packed, mandatory ENT follow-up at 24-48h for pack removal"},{id:"epi-admit-anterior",type:"result",module:5,title:"Admit - Anterior Epistaxis",body:`**Admission indications for anterior epistaxis:**
• Significant anemia (Hgb <8 g/dL) requiring transfusion
• Unable to achieve hemostasis in ED
• High-risk anticoagulated patient
• Coagulopathy requiring correction
• Unreliable patient / unable to follow up
• Multiple ED visits for recurrent epistaxis

**Admission orders:**
• Cardiac/SpO2 monitoring
• Serial H/H if significant blood loss
• IV access
• Head of bed elevated
• Antibiotic prophylaxis if packed
• ENT consultation

**Goal:** Definitive hemostasis, correction of coagulopathy, and safe discharge with ENT follow-up.`,recommendation:"Admit for monitoring, serial labs, ENT consultation, and definitive management.",confidence:"recommended",citation:[1,2],treatment:{firstLine:{drug:"Cephalexin",dose:"500 mg",route:"PO",frequency:"QID",duration:"While pack in place",notes:"Prophylaxis while nasal pack in place."},monitoring:"Serial H/H. Continuous SpO2 if posterior pack. ENT for pack management."},summary:"Admit if Hgb <8, unable to achieve hemostasis, high-risk anticoagulation, or coagulopathy"},{id:"epi-ent-triggers",type:"info",module:5,title:"ENT Consultation Triggers",body:`**Emergent ENT consultation:**
• Posterior epistaxis (any)
• Uncontrolled bleeding despite anterior packing
• Hemodynamic instability
• Need for surgical intervention (ligation, embolization)

**Urgent ENT consultation:**
• Bilateral anterior packs
• Recurrent epistaxis (>2 episodes)
• Suspected septal abnormality
• Suspected HHT (hereditary hemorrhagic telangiectasia)

**Outpatient ENT referral:**
• Recurrent anterior epistaxis
• Nasal mass or abnormality on exam
• Family history of bleeding disorders
• Chronic nasal obstruction`,citation:[1,2,3],next:"epi-controlled-disposition",summary:"Emergent ENT for posterior or uncontrolled bleeding; urgent for bilateral packs or recurrent episodes",skippable:!0},{id:"epi-htn-management",type:"info",module:1,title:"Hypertension and Epistaxis",body:`**Common misconception:** Hypertension CAUSES epistaxis.

**Reality:**
• Epistaxis causes anxiety which raises BP
• HTN may exacerbate but rarely initiates bleeding
• BP usually normalizes after bleeding controlled

**Management:**
1. **Control the bleeding first** - local hemostasis is the priority
2. Recheck BP after hemorrhage controlled and patient calm
3. If BP remains severely elevated (>180/120) after bleeding controlled, consider oral antihypertensive
4. Do NOT delay local treatment to manage BP
5. Do NOT use IV antihypertensives for epistaxis (may cause hypotension)

**AAO-HNS guideline:** Elevated BP should not alter immediate management of epistaxis. [1]`,citation:[1,2],summary:"HTN rarely causes epistaxis — BP usually normalizes after bleeding controlled, treat bleeding first",skippable:!0},{id:"epi-topical-txa",type:"info",module:3,title:"Topical TXA in Epistaxis",body:`**Topical Tranexamic Acid:**
[Tranexamic Acid](#/drug/tranexamic-acid/epistaxis) 500 mg in 5 mL solution applied via pledget.

**Evidence:**
• RCT (124 patients on antiplatelets): TXA vs anterior packing
  - Faster hemostasis at 10 min
  - Less rebleeding at 24h and 1 week
  - Shorter ED stay
  - Higher patient satisfaction [5]

• NoPAC trial: TXA vs placebo for epistaxis uncontrolled with first aid
  - No significant difference in this population [6]

**Interpretation:**
TXA may be most useful:
• In antiplatelet/anticoagulated patients
• As adjunct to packing
• Before proceeding to more invasive interventions

**Application:**
Soak dental roll or cotton pledget in TXA solution, insert into bleeding nostril, hold with compression x 10-20 min.`,summary:"Topical TXA on pledget x 10-20min — faster hemostasis in antiplatelet patients than packing alone",skippable:!0,citation:[5,6]}],c=a.length,d=["Assessment","Localization","Treatment","Anticoagulation","Disposition"],e=[{num:1,text:"Tunkel DE, et al. Clinical Practice Guideline: Nosebleed (Epistaxis). Otolaryngol Head Neck Surg. 2020;162(1_suppl):S1-S38. doi:10.1177/0194599819890327"},{num:2,text:"EB Medicine. Management of Epistaxis in the Urgent Care Setting. Evidence-Based Urgent Care. 2024;3(11)."},{num:3,text:"Tintinalli JE, et al. Tintinalli's Emergency Medicine: A Comprehensive Study Guide. 9th ed. McGraw-Hill; 2020."},{num:4,text:"REBEL EM. Posterior Epistaxis Core Cast. rebelem.com. Accessed 2024."},{num:5,text:"Zahed R, et al. Topical Tranexamic Acid Compared With Anterior Nasal Packing for Treatment of Epistaxis in Patients Taking Antiplatelet Drugs. Acad Emerg Med. 2018;25(3):261-266."},{num:6,text:"Reuben A, et al. A randomised controlled trial of tranexamic acid for the treatment of spontaneous epistaxis (NoPAC). Ann Emerg Med. 2021;77(6):631-640."},{num:7,text:"ALiEM. Epistaxis Management in the Emergency Department: A Helpful Mnemonic. aliem.com. Accessed 2024."},{num:8,text:"REBEL EM. Do Patients with Posterior Epistaxis Managed by Posterior Packs Require ICU Admission? rebelem.com. Accessed 2024."},{num:9,text:"The role of oral anticoagulants in epistaxis. J Laryngol Otol. 2018;132(7):583-587."},{num:10,text:"Emergency Medicine Cases. Episode 89: DOACs Part 2 - Bleeding and Reversal Agents. emergencymedicinecases.com."},{num:11,text:"Tomaselli GF, et al. 2020 ACC Expert Consensus Decision Pathway on Management of Bleeding in Patients on Oral Anticoagulants. J Am Coll Cardiol. 2020;76(5):594-622."}],f=["90% of epistaxis is anterior (Kiesselbach plexus). Most can be managed with compression + topical vasoconstriction.","Posterior epistaxis is rare but serious - 18% require surgical intervention. All require admission.","Topical TXA (500 mg in 5 mL) may be particularly helpful in antiplatelet/anticoagulated patients.","Do NOT routinely reverse anticoagulation for epistaxis - local hemostasis is effective in most cases.","Hypertension is often a result of epistaxis (anxiety/pain), not the cause. Control bleeding first, then reassess BP.","Never cauterize both sides of the septum in the same session - risk of septal perforation.","Anterior packs should be removed at 24-72h by ENT. Prophylactic antibiotics controversial but commonly given."];export{c as EPISTAXIS_NODE_COUNT,a as EPISTAXIS_NODES,d as EPISTAXIS_MODULE_LABELS,b as EPISTAXIS_CRITICAL_ACTIONS,f as EPISTAXIS_CLINICAL_NOTES,e as EPISTAXIS_CITATIONS};
