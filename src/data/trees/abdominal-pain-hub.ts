// MedKitt — Abdominal Pain Hub (Rule-In / Rule-Out Engine, type: 'hub')
//
// 5-Module rule-in/rule-out skeleton (matches dyspnea-hub / chest-pain-hub template
// codified in CLAUDE.md "Chief-Complaint Hub Template"):
//   1. Sick Check
//   2. Rule In / Rule Out — per-differential chains: entry -> gate(s) -> verdict
//      (excluded verdicts loop back to ap-triage; confirmed verdicts link out to deep-dive)
//   3. Rescue / Reassess
//   4. Imaging
//   5. Disposition
//
// EBM-only citations (guidelines / primary literature). Decision instruments live in the
// bottom toolbar (Alvarado, BISAP, Glasgow-Blatchford, AIMS65) and are named in the nodes.
//
// BASIS DISCLOSURE (FDA 21st Century Cures Act CDS exemption, Prong 4): every recommendation
// node in this hub carries a non-empty citation[] pointing into ABDOMINAL_PAIN_HUB_CITATIONS
// below. Each reference carries a DOI and/or PMID so a clinician can independently retrieve
// and review the primary source rather than relying on this tool's output. Named risk scores
// (Alvarado, BISAP, Glasgow-Blatchford, AIMS65, Oakland, Revised Atlanta, Tokyo Guidelines 18)
// are cited to their derivation/consensus publications, not to secondary summaries.
// This hub does not analyze patient-specific images, signals, or waveforms.
//
// Citation audit: Prong-4 review 2026-07-28. All references web-verified against PubMed/DOI;
// superseded guidelines are retained with a SUPERSEDED marker plus the current replacement.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const ABDOMINAL_PAIN_HUB_NODES: DecisionNode[] = [
  // ============================================================
  // Module 1 — Sick Check
  // ============================================================
  {
    id: 'ap-start',
    type: 'info',
    module: 1,
    title: 'Abdominal Pain — Sick Check First',
    body: '**\u26A0\uFE0F 5 DO NOT MISS:**\n1. **Ruptured AAA** \u2014 age \u226550 + back/flank pain, pulsatile mass, syncope.\n2. **Mesenteric ischemia** \u2014 pain out of proportion to exam, AF/vascular disease.\n3. **Ruptured ectopic** \u2014 positive \u03B2-hCG + pain/shock.\n4. **Perforated viscus** \u2014 rigid peritonitic abdomen, free air.\n5. **Inferior MI / aortic dissection presenting as epigastric pain** \u2014 get an ECG.\n\n**First 60 seconds:**\n- **General appearance** \u2014 still + quiet (peritoneal) vs writhing (colic), diaphoretic, gray, end-of-bed ill?\n- **Vitals trend** \u2014 tachycardia, hypotension, fever, narrow pulse pressure.\n- **Abdomen at the door** \u2014 distended? pulsatile mass? rigid / guarding?\n- **The 4 screening questions:** (1) Pregnant or could you be? (2) Pain out of proportion to exam? (3) Back / flank / pulsatile pain? (4) Any chest / above-the-belt pain?\n\n**If ANY of:** hypotension, altered, peritonitic abdomen, pulsatile mass, lactate >4, end-of-life appearance \u2014 **start resuscitation in parallel with the workup.** Bay 1, two large-bore IVs, monitor, type and cross, lactate, surgery/IR on notice. Do not funnel an unstable patient down a "belly pain" pathway.\n\n**If stable + protecting airway:** go to Rule In / Rule Out.',
    citation: [1, 2],
    next: 'ap-triage',
    summary: 'Gestalt sick check + vitals trend + 4-question screen. If unstable: resuscitate in parallel with workup.',
    safetyLevel: 'critical',
  },

  // ============================================================
  // Module 2 — Rule In / Rule Out
  // ============================================================
  {
    id: 'ap-triage',
    type: 'question',
    module: 2,
    title: 'Rule In / Rule Out — Pick the Differential',
    body: 'Work the dangerous causes to an explicit verdict, one at a time. Each differential walks its instrument (score or imaging) to **excluded**, **test further**, or **rule in + treat**. Excluded loops back here for the next differential.',
    options: [
      { label: 'Aortic catastrophe (AAA / dissection)', description: 'Age \u226550 + back/flank/pulsatile; bedside aorta US', next: 'ap-aaa-entry', urgency: 'critical' },
      { label: 'Mesenteric ischemia', description: 'Pain out of proportion; AF / vascular / postprandial', next: 'ap-mesenteric-entry', urgency: 'critical' },
      { label: 'Pelvic emergency (reproductive-age female)', description: '\u03B2-hCG + pelvic US; ectopic / torsion / TOA', next: 'ap-female-entry', urgency: 'critical' },
      { label: 'Perforated viscus', description: 'Rigid abdomen, free air, sepsis physiology', next: 'ap-perf-entry', urgency: 'critical' },
      { label: 'Above-the-belt mimic (MI / dissection / Boerhaave)', description: 'Epigastric pain + diaphoresis / vomiting; get an ECG', next: 'ap-cardiac-entry', urgency: 'critical' },
      { label: 'Appendicitis (RLQ)', description: 'Migration + anorexia; Alvarado score', next: 'ap-appy-entry', urgency: 'urgent' },
      { label: 'Biliary (RUQ)', description: 'Murphy / fever / jaundice; US + labs', next: 'ap-ruq-entry', urgency: 'urgent' },
      { label: 'Pancreatitis (epigastric band)', description: 'Lipase + Atlanta criteria; BISAP severity', next: 'ap-panc-entry', urgency: 'urgent' },
      { label: 'Diverticulitis / colonic (LLQ)', description: 'Age \u226540 + fever + altered bowel habits; CT', next: 'ap-llq-entry', urgency: 'urgent' },
      { label: 'GI bleed', description: 'Hematemesis / melena / hematochezia; Glasgow-Blatchford', next: 'ap-gib-entry', urgency: 'urgent' },
      { label: 'None fit — undifferentiated, stable', description: 'Initial bundle + reassess', next: 'ap-rescue' },
    ],
    citation: [1, 2, 12],
    summary: 'Pick the most acute differential; walk its instrument to an explicit verdict. Excluded loops back.',
    safetyLevel: 'critical',
  },

  // -------------------- AORTIC (AAA / dissection) --------------------
  {
    id: 'ap-aaa-entry',
    type: 'question',
    module: 2,
    title: 'Aortic Catastrophe — Bedside US Gate',
    body: 'In age \u226550 with new abdominal / back / flank pain, the aorta is the instrument. **Point-of-care aorta US is ~98% sensitive for AAA presence** and takes <5 min. A pulsatile mass has poor sensitivity (~50%) \u2014 its absence does NOT rule out AAA.\n\n- **Aorta \u22653 cm + symptoms**, or any instability / syncope with back pain \u2192 rupture pathway.\n- **Aorta <3 cm and normal**, low suspicion \u2192 AAA effectively excluded; consider dissection (tearing pain, BP differential) before clearing the aorta.',
    options: [
      { label: 'Aorta \u22653 cm + symptoms, or unstable / syncope', description: 'Ruptured AAA until proven otherwise', next: 'ap-aaa-verdict', urgency: 'critical' },
      { label: 'Aorta <3 cm, normal, low suspicion', description: 'AAA excluded \u2014 reconsider dissection then move on', next: 'ap-aaa-excluded', urgency: 'routine' },
    ],
    citation: [3, 4],
    summary: 'Bedside aorta US: \u22653 cm + symptoms = rupture pathway; <3 cm normal = excluded.',
    safetyLevel: 'critical',
  },
  {
    id: 'ap-aaa-verdict',
    type: 'result',
    module: 2,
    title: 'Ruptured / Symptomatic AAA — Treat',
    body: 'Open [Aortic Aneurysm](#/tree/aortic-aneurysm).\n\n**Next 5 minutes:**\n- Two large-bore IVs, **type and CROSS 4-6 units** (not just type-and-screen).\n- **Permissive hypotension** \u2014 target SBP 70-90 mmHg if active rupture; over-resuscitation worsens bleeding.\n- Activate massive transfusion protocol if unstable + rupture suspected.\n- **Vascular surgery + IR (for EVAR) now** \u2014 do NOT delay consult for confirmatory CT if unstable with bedside AAA.\n- CTA only if stable enough; the unstable patient goes to OR / EVAR suite from the ED.',
    recommendation: 'Bedside US, type and cross, permissive hypotension, vascular + IR before imaging if unstable.',
    citation: [4],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'ap-aaa-excluded',
    type: 'result',
    module: 2,
    title: 'AAA — Excluded by Bedside US',
    body: 'A normal aorta on an adequate POCUS study makes AAA very unlikely. **Document the diameter.** Before leaving the aorta, make sure dissection is not the story \u2014 tearing pain, inter-arm BP differential, pulse deficit, or a widened mediastinum needs CTA regardless of aortic diameter.\n\nReturn to the hub for the next differential.',
    recommendation: 'AAA excluded by POCUS; document diameter and reconsider dissection before moving on.',
    citation: [3, 4, 25],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'definitive',
  },

  // -------------------- MESENTERIC ISCHEMIA --------------------
  {
    id: 'ap-mesenteric-entry',
    type: 'question',
    module: 2,
    title: 'Mesenteric Ischemia — Pretest Probability Gate',
    body: 'There is **no validated exclusion score** \u2014 this is a pretest-probability + CTA diagnosis. Suspect it with pain out of proportion to a benign exam plus an embolic source (AF, recent MI, valve disease) or vascular risk. **A normal lactate does NOT rule it out early** \u2014 lactate rises only after transmural infarction.',
    options: [
      { label: 'Pain out of proportion + embolic/vascular risk', description: 'High suspicion \u2014 CTA now', next: 'ap-mesenteric-verdict', urgency: 'critical' },
      { label: 'Low suspicion, benign exam, no vascular risk', description: 'Mesenteric ischemia unlikely \u2014 move on', next: 'ap-mesenteric-excluded', urgency: 'routine' },
    ],
    citation: [5, 16],
    summary: 'Pretest probability + CTA. Normal lactate does not exclude. High suspicion = image now.',
    safetyLevel: 'critical',
  },
  {
    id: 'ap-mesenteric-verdict',
    type: 'result',
    module: 2,
    title: 'Mesenteric Ischemia — Image + Treat',
    body: 'Open [Mesenteric Ischemia](#/tree/mesenteric-ischemia).\n\n**Next 5 minutes:**\n- **CTA mesenteric (arterial + venous phases)** \u2014 do not delay for renal function unless eGFR <30; the diagnosis is more dangerous than the contrast.\n- Vascular surgery + IR early \u2014 endovascular or open intervention within hours.\n- Broad-spectrum antibiotics (transmural ischemia \u2192 bacterial translocation).\n- Fluid resuscitation, NPO, anticoagulation per vascular service (heparin gtt for embolic / venous thrombotic).',
    recommendation: 'CTA now, vascular + IR early, heparin per vascular. Normal lactate does not exclude \u2014 image anyway.',
    citation: [5, 16],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'ap-mesenteric-excluded',
    type: 'result',
    module: 2,
    title: 'Mesenteric Ischemia — Low Probability',
    body: 'With a benign exam, no vascular / embolic risk, and pain that fits the exam, mesenteric ischemia is unlikely and does not warrant immediate CTA. **Do not anchor on "GI bug" or "ileus" in an AF patient with severe pain and minimal findings** \u2014 if that picture emerges, come back and image.\n\nReturn to the hub for the next differential.',
    recommendation: 'Low probability; no immediate CTA. Re-image if out-of-proportion pain or vascular risk emerges.',
    citation: [5, 16],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- PELVIC EMERGENCY (female) --------------------
  {
    id: 'ap-female-entry',
    type: 'question',
    module: 2,
    title: 'Pelvic Emergency — \u03B2-hCG Gate',
    body: '**\u03B2-hCG (urine or serum) on EVERY reproductive-age female with abdominal/pelvic pain.** The result forks the pathway.',
    options: [
      { label: '\u03B2-hCG POSITIVE', description: 'Ectopic until proven otherwise \u2014 pelvic US + OB', next: 'ap-female-verdict', urgency: 'critical' },
      { label: '\u03B2-hCG negative, concerning pelvic findings', description: 'Torsion / TOA / ruptured cyst \u2014 pelvic US Doppler', next: 'ap-female-verdict', urgency: 'urgent' },
      { label: '\u03B2-hCG negative, benign pelvic exam', description: 'Pelvic emergency unlikely \u2014 move on', next: 'ap-female-excluded', urgency: 'routine' },
    ],
    citation: [6, 30],
    summary: '\u03B2-hCG on every reproductive-age female. Positive = ectopic pathway; concerning = US now.',
    safetyLevel: 'critical',
  },
  {
    id: 'ap-female-verdict',
    type: 'result',
    module: 2,
    title: 'Pelvic Emergency — Image + Treat',
    body: 'If \u03B2-hCG POSITIVE: open [First Trimester Bleeding](#/tree/first-trimester). Transvaginal US to locate IUP vs no IUP; **OB consult with a low threshold \u2014 ruptured ectopic kills in minutes**; type and cross for any hemodynamic concern; avoid pelvic exam before US if rupture suspected.\n\nIf \u03B2-hCG NEGATIVE with concern:\n- **Ovarian torsion** \u2014 pelvic US with Doppler (sensitivity ~70-85%; clinical concern overrides a negative US, especially intermittent torsion) \u2192 emergent OB.\n- **Ruptured ovarian cyst** \u2014 free fluid in cul-de-sac.\n- **Tubo-ovarian abscess / PID** \u2014 ceftriaxone + doxycycline \u00B1 metronidazole; OB consult for TOA.',
    recommendation: 'Positive \u03B2-hCG = ectopic pathway + OB. Negative + concern = pelvic US Doppler; clinical concern overrides negative US for torsion.',
    citation: [6, 29, 30],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'ap-female-excluded',
    type: 'result',
    module: 2,
    title: 'Pelvic Emergency — Excluded',
    body: 'Negative \u03B2-hCG with a benign pelvic exam and no torsion / TOA features makes an immediate pelvic surgical emergency unlikely. **Do not discharge a reproductive-age female without a documented \u03B2-hCG and a pelvic exam (or documented reason it was deferred).**\n\nReturn to the hub for the next differential.',
    recommendation: 'Pelvic emergency excluded; document \u03B2-hCG and pelvic exam before discharge.',
    citation: [6],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- PERFORATED VISCUS --------------------
  {
    id: 'ap-perf-entry',
    type: 'question',
    module: 2,
    title: 'Perforated Viscus — Peritonitis Gate',
    body: 'Rigid / board-like abdomen + sepsis physiology + free air = perforation until proven otherwise. Etiology: peptic ulcer (most common), diverticular, malignancy, ischemic, iatrogenic, appendiceal.',
    options: [
      { label: 'Peritoneal signs + sepsis, or free air on imaging', description: 'Perforated viscus \u2014 surgery now', next: 'ap-perf-verdict', urgency: 'critical' },
      { label: 'Soft abdomen, no peritoneal signs, no free air', description: 'Perforation unlikely \u2014 move on', next: 'ap-perf-excluded', urgency: 'routine' },
    ],
    citation: [14],
    summary: 'Peritonitis + sepsis or free air = perforation pathway; soft abdomen = unlikely.',
    safetyLevel: 'critical',
  },
  {
    id: 'ap-perf-verdict',
    type: 'result',
    module: 2,
    title: 'Perforated Viscus — Surgical Emergency',
    body: '**Emergent surgical consult \u2014 do not delay for confirmatory CT if the patient is septic with peritoneal signs.** The CT can run in parallel.\n\n**Next 5 minutes:**\n- Two large-bore IVs, LR/NS 1-2 L bolus, type and CROSS 4 units.\n- Broad-spectrum antibiotics within 1 h: **piperacillin-tazobactam 4.5 g IV**, OR **ceftriaxone 2 g IV + metronidazole 500 mg IV**.\n- NPO, NG tube if obstructive features, Foley + UOP.\n- Upright CXR (free air ~75% sensitive) or CT abdomen/pelvis with IV contrast (more sensitive, finds source).\n- Reverse anticoagulation if surgery imminent; do not withhold analgesia.',
    recommendation: 'Emergent surgical consult, broad-spectrum abx within 1 h, CT in parallel, reverse anticoagulation.',
    citation: [14, 24],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'ap-perf-excluded',
    type: 'result',
    module: 2,
    title: 'Perforated Viscus — Unlikely',
    body: 'A soft, non-peritonitic abdomen without free air makes perforation unlikely at this moment. **Peritonitis can evolve** \u2014 if the exam changes on reassessment, come back and treat as perforation.\n\nReturn to the hub for the next differential.',
    recommendation: 'Perforation unlikely now; re-examine and re-image if peritoneal signs evolve.',
    citation: [14],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- ABOVE-THE-BELT MIMIC --------------------
  {
    id: 'ap-cardiac-entry',
    type: 'question',
    module: 2,
    title: 'Above-the-Belt Mimic — ECG Gate',
    body: '**Get an ECG on every middle-aged-or-older patient with epigastric pain**, especially with diaphoresis, dyspnea, or nausea. Inferior MI, aortic dissection, and Boerhaave all masquerade as "abdominal" pain.',
    options: [
      { label: 'Inferior STE, tearing/back pain + BP differential, or vomiting + subcut emphysema', description: 'Thoracic catastrophe \u2014 treat', next: 'ap-cardiac-verdict', urgency: 'critical' },
      { label: 'ECG non-ischemic, no dissection or Boerhaave features', description: 'Thoracic mimic unlikely \u2014 move on', next: 'ap-cardiac-excluded', urgency: 'routine' },
    ],
    citation: [11, 17, 25, 26],
    summary: 'ECG on every older epigastric-pain patient. Inferior STE / dissection / Boerhaave features = treat.',
    safetyLevel: 'critical',
  },
  {
    id: 'ap-cardiac-verdict',
    type: 'result',
    module: 2,
    title: 'Thoracic Catastrophe — Treat',
    body: '**Inferior STEMI:** open [STEMI](#/tree/stemi). ST elevation II/III/aVF \u2014 get **right-sided leads (V4R)**; RV infarction needs fluid loading and nitroglycerin is contraindicated. Aspirin 325 mg chewed, cath activation.\n\n**Aortic dissection:** CTA chest/abdomen/pelvis; **rate before pressure** \u2014 esmolol/labetalol to HR ~60 BEFORE a vasodilator; cardiothoracic surgery. Do NOT anticoagulate.\n\n**Boerhaave (esophageal rupture):** Mackler triad (vomiting + lower chest/epigastric pain + subcutaneous emphysema); CT chest/abdomen with water-soluble oral contrast; broad-spectrum antibiotics; surgical / thoracic consult; NPO.',
    recommendation: 'Inferior MI \u2192 STEMI pathway (V4R, no nitrate if RV). Dissection \u2192 rate before pressure + CTA. Boerhaave \u2192 water-soluble contrast CT + surgery.',
    citation: [11, 17, 25, 26],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'ap-cardiac-excluded',
    type: 'result',
    module: 2,
    title: 'Thoracic Mimic — Unlikely',
    body: 'A non-ischemic ECG with no dissection or Boerhaave features makes a thoracic catastrophe unlikely as the driver. Keep a single troponin + repeat ECG if the story is at all concerning.\n\nReturn to the hub for the next differential.',
    recommendation: 'Thoracic mimic unlikely; repeat ECG / troponin if the story is concerning.',
    citation: [11, 17],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- APPENDICITIS --------------------
  {
    id: 'ap-appy-entry',
    type: 'question',
    module: 2,
    title: 'Appendicitis — Alvarado Gate',
    body: 'Classic sequence: anorexia \u2192 periumbilical pain \u2192 migration to RLQ over 6-24 h \u2192 vomiting AFTER pain (reverse order favors gastroenteritis). Open **Alvarado** in the toolbar to risk-stratify (analgesia does NOT mask the exam \u2014 that dogma is dead).',
    options: [
      { label: 'Alvarado \u22654 (moderate/high) or high clinical suspicion', description: 'Image / surgical consult', next: 'ap-appy-verdict', urgency: 'urgent' },
      { label: 'Alvarado \u22643 with reassuring exam', description: 'Low probability \u2014 move on / observe', next: 'ap-appy-excluded', urgency: 'routine' },
    ],
    citation: [9, 27, 28],
    summary: 'Alvarado score. \u22654 or high suspicion = image/surgery; \u22643 with benign exam = low probability.',
    safetyLevel: 'warning',
  },
  {
    id: 'ap-appy-verdict',
    type: 'result',
    module: 2,
    title: 'Appendicitis — Image + Treat',
    body: 'Open [Adult Appendicitis](#/tree/adult-appendicitis) (pediatric \u2192 [Pediatric Appendicitis](#/tree/peds-appendicitis)).\n\n**Next 5 minutes:**\n- CBC, CMP, lipase, UA, \u03B2-hCG (always in reproductive-age female); IV access + analgesia.\n- Imaging by profile: **US first** (lean / young / female / pregnant); **CT first** (older / obese / equivocal); **MRI (no gad)** for pregnant if US non-diagnostic.\n- Surgical consult early in high pretest probability \u2014 do not wait for CT if the score and story are convincing.\n- Preoperative antibiotics within 1 h of an OR decision.\n\n**Image early in atypical populations:** elderly (missed-mortality 5-10%), pregnant (cephalad appendix), immunocompromised (blunted exam).',
    recommendation: 'Alvarado-driven imaging by patient profile; surgical consult early; preop antibiotics within 1 h.',
    citation: [9],
    safetyLevel: 'warning',
    confidence: 'definitive',
  },
  {
    id: 'ap-appy-excluded',
    type: 'result',
    module: 2,
    title: 'Appendicitis — Low Probability',
    body: 'A low Alvarado with a reassuring exam makes appendicitis unlikely; consider a short period of observation with a serial exam rather than immediate CT in a young low-risk patient. **US non-visualization of the appendix is NOT a negative study** \u2014 escalate if suspicion persists.\n\nReturn to the hub for the next differential.',
    recommendation: 'Low probability; serial exam / observe rather than reflex CT. US non-visualization is not negative.',
    citation: [9, 27],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- BILIARY (RUQ) --------------------
  {
    id: 'ap-ruq-entry',
    type: 'question',
    module: 2,
    title: 'Biliary — RUQ Gate',
    body: 'Recognize the spectrum: **biliary colic** (intermittent post-fatty-meal pain, afebrile, normal labs) \u2192 **cholecystitis** (Murphy + fever + leukocytosis, US wall thickening/pericholecystic fluid) \u2192 **cholangitis** (Charcot: fever + jaundice + RUQ pain; Reynolds adds shock + AMS). Get CBC, CMP, **lipase** (overlap with pancreatitis), and RUQ US.',
    options: [
      { label: 'Cholangitis (Charcot/Reynolds) or septic cholecystitis', description: 'Antibiotics + urgent source control', next: 'ap-ruq-verdict', urgency: 'critical' },
      { label: 'Cholecystitis \u2014 Murphy + US findings', description: 'Antibiotics + surgical consult', next: 'ap-ruq-verdict', urgency: 'urgent' },
      { label: 'Biliary colic \u2014 afebrile, normal labs, normal US', description: 'PO challenge \u2192 outpatient surgery referral', next: 'ap-ruq-excluded', urgency: 'routine' },
    ],
    citation: [7, 20],
    summary: 'RUQ US + labs incl lipase. Cholangitis = abx + ERCP; cholecystitis = abx + surgery; colic = outpatient.',
    safetyLevel: 'warning',
  },
  {
    id: 'ap-ruq-verdict',
    type: 'result',
    module: 2,
    title: 'Biliary Disease — Treat',
    body: 'Open [Gallbladder Disease](#/tree/gallbladder) (biliary colic \u2192 cholecystitis \u2192 cholangitis with Tokyo grading).\n\n**Cholangitis** is a surgical/GI emergency: broad-spectrum antibiotics (pip-tazo, or ceftriaxone + metronidazole), blood cultures \u00D7 2, **GI consult for emergent ERCP within 24 h** \u2014 source control is the priority.\n\n**Acute cholecystitis:** antibiotics + surgical consult for cholecystectomy; percutaneous cholecystostomy if a poor surgical candidate.\n\n**Choledocholithiasis:** elevated bili + dilated CBD \u2192 MRCP / ERCP.',
    recommendation: 'Cholangitis \u2192 abx within 1 h + urgent ERCP. Cholecystitis \u2192 abx + surgery. Check lipase in all RUQ pain.',
    citation: [7, 20, 24],
    safetyLevel: 'warning',
    confidence: 'definitive',
  },
  {
    id: 'ap-ruq-excluded',
    type: 'result',
    module: 2,
    title: 'Biliary Colic — Outpatient',
    body: 'Uncomplicated biliary colic: afebrile, normal WBC, normal LFTs, normal or gallstones-only US. **PO challenge**, analgesia, antiemetic, and outpatient cholecystectomy referral with strict return precautions (fever, jaundice, persistent pain).\n\n**Do not discharge RUQ pain without checking lipase** (pancreatitis overlap) and at least a CBC + CMP if any fever, jaundice, or rebound.\n\nReturn to the hub if another differential is still open.',
    recommendation: 'Biliary colic \u2192 PO challenge + outpatient surgery referral. Confirm lipase and LFTs are clean first.',
    citation: [7],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- PANCREATITIS --------------------
  {
    id: 'ap-panc-entry',
    type: 'question',
    module: 2,
    title: 'Pancreatitis — Atlanta + BISAP Gate',
    body: '**Atlanta diagnosis needs 2 of 3:** (1) classic pain (epigastric, band-like, radiates to back, better leaning forward), (2) **lipase >3\u00D7 ULN**, (3) imaging consistent with pancreatitis. If diagnosed, open **BISAP** in the toolbar to triage severity (ICU vs floor).',
    options: [
      { label: 'Meets Atlanta criteria (2 of 3)', description: 'Resuscitate, score severity (BISAP)', next: 'ap-panc-verdict', urgency: 'urgent' },
      { label: 'Lipase normal, pain not classic', description: 'Pancreatitis unlikely \u2014 move on', next: 'ap-panc-excluded', urgency: 'routine' },
    ],
    citation: [8, 18, 19],
    summary: 'Atlanta 2-of-3 (lipase >3x ULN). BISAP for severity. Normal lipase + atypical pain = unlikely.',
    safetyLevel: 'warning',
  },
  {
    id: 'ap-panc-verdict',
    type: 'result',
    module: 2,
    title: 'Acute Pancreatitis — Treat',
    body: 'Open [Acute Pancreatitis](#/tree/acute-pancreatitis).\n\n**Next 5 minutes:**\n- **Goal-directed fluids \u2014 LR preferred over NS** (less SIRS); target UOP 0.5-1 mL/kg/h, HR <120, MAP >65.\n- Labs: lipase, CBC, CMP, **triglycerides, ionized calcium, magnesium**, ABG, lactate, type and screen.\n- RUQ US for a gallstone source (commonest etiology).\n- Analgesia (opioid PRN \u2014 the "morphine causes sphincter of Oddi spasm" concern is not clinically significant), antiemetic.\n- **Early enteral nutrition as tolerated** \u2014 the old "rest the gut / NPO for days" approach is obsolete.\n- **BISAP** at presentation / APACHE-II to triage ICU vs floor. Watch for hypocalcemia (saponification).',
    recommendation: 'LR resuscitation + early enteral nutrition + BISAP severity. Image for gallstone source; check ionized calcium.',
    citation: [8, 18, 19],
    safetyLevel: 'warning',
    confidence: 'definitive',
  },
  {
    id: 'ap-panc-excluded',
    type: 'result',
    module: 2,
    title: 'Pancreatitis — Unlikely',
    body: 'A normal lipase with atypical pain makes acute pancreatitis unlikely (lipase >3\u00D7 ULN is one of the Atlanta pillars). If pain is classic but lipase is borderline, imaging can still satisfy the criteria.\n\nReturn to the hub for the next differential.',
    recommendation: 'Pancreatitis unlikely with normal lipase + atypical pain; image if the story is classic.',
    citation: [8, 18],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- DIVERTICULITIS / COLONIC (LLQ) --------------------
  {
    id: 'ap-llq-entry',
    type: 'question',
    module: 2,
    title: 'Diverticulitis / Colonic — LLQ Gate',
    body: 'Diverticulitis is the dominant LLQ diagnosis in age \u226540 ("left-sided appendicitis"): LLQ pain \u00B1 low-grade fever, altered bowel habits, localized tenderness, elevated WBC/CRP. **CT abdomen/pelvis with IV contrast** (oral not required) confirms and stratifies complicated (abscess, perforation, fistula) vs uncomplicated (Hinchey).',
    options: [
      { label: 'Complicated (abscess, free air, peritonitis) or systemically ill', description: 'Admit + IV abx \u00B1 IR / surgery', next: 'ap-llq-verdict', urgency: 'urgent' },
      { label: 'Uncomplicated, tolerating PO, well-appearing', description: 'Outpatient management candidate', next: 'ap-llq-excluded', urgency: 'routine' },
    ],
    citation: [10],
    summary: 'CT confirms + stratifies. Complicated = admit/IV abx/IR; uncomplicated = outpatient candidate.',
    safetyLevel: 'warning',
  },
  {
    id: 'ap-llq-verdict',
    type: 'result',
    module: 2,
    title: 'Complicated Diverticulitis / Colonic Emergency — Treat',
    body: 'Complicated diverticulitis, immunocompromise, or inability to tolerate PO: **admit, IV antibiotics** (ceftriaxone + metronidazole or pip-tazo), bowel rest, surgical consult.\n- **Abscess \u22653-4 cm** \u2192 IR drainage.\n- **Hinchey III-IV / sepsis / free air** \u2192 emergent surgery.\n\n**Keep alive on the differential:** sigmoid volvulus (elderly, distension, "coffee bean" sign \u2014 endoscopic decompression first), colorectal cancer (colonoscopy 6 weeks after a first episode), and ischemic colitis (bloody diarrhea + LLQ pain + "thumbprinting").',
    recommendation: 'Complicated diverticulitis \u2192 admit + IV abx; abscess \u22653-4 cm \u2192 IR drain; Hinchey III-IV \u2192 surgery.',
    citation: [10, 24],
    safetyLevel: 'warning',
    confidence: 'definitive',
  },
  {
    id: 'ap-llq-excluded',
    type: 'result',
    module: 2,
    title: 'Uncomplicated Diverticulitis — Outpatient',
    body: 'Uncomplicated diverticulitis in a well-appearing patient tolerating PO: outpatient management \u2014 ciprofloxacin + metronidazole (or amoxicillin-clavulanate) \u00D7 7-10 d, or **antibiotic-free management in selected uncomplicated cases** (shared decision), clear liquids advancing as tolerated, follow-up. **Colonoscopy 6 weeks after recovery** for a first episode to exclude a malignancy mimic.\n\nReturn to the hub if another differential remains open.',
    recommendation: 'Uncomplicated \u2192 outpatient (antibiotics or selected antibiotic-free) + colonoscopy 6 wk post-recovery for first episode.',
    citation: [10],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // -------------------- GI BLEED --------------------
  {
    id: 'ap-gib-entry',
    type: 'question',
    module: 2,
    title: 'GI Bleed — Glasgow-Blatchford Gate',
    body: 'Hematemesis, melena, or hematochezia. Open **Glasgow-Blatchford (GBS)** in the toolbar for upper GI bleed \u2014 **GBS 0-1 identifies very-low-risk patients who may be managed as outpatients**. Use **AIMS65** for mortality risk; **Oakland** for lower GI bleed discharge suitability.',
    options: [
      { label: 'Unstable, active bleeding, or GBS \u22652 / high AIMS65', description: 'Resuscitate + admit + endoscopy', next: 'ap-gib-verdict', urgency: 'critical' },
      { label: 'GBS 0-1, stable, no high-risk features', description: 'Very low risk \u2014 outpatient candidate', next: 'ap-gib-excluded', urgency: 'routine' },
    ],
    citation: [15, 21, 23],
    summary: 'Glasgow-Blatchford. GBS 0-1 = outpatient candidate; GBS \u22652 / unstable = resuscitate + endoscopy.',
    safetyLevel: 'critical',
  },
  {
    id: 'ap-gib-verdict',
    type: 'result',
    module: 2,
    title: 'GI Bleed — Resuscitate + Treat',
    body: 'Open [GI Bleed](#/tree/gi-bleed-hub).\n\n**Next 5 minutes:**\n- Two large-bore IVs, monitor, **type and cross**; transfuse to a **restrictive threshold (Hb ~7 g/dL**, higher if active ischemia).\n- **Upper GI bleed:** IV PPI, and if cirrhotic add octreotide + ceftriaxone; GI for endoscopy within 24 h (urgently if unstable).\n- Reverse anticoagulation / correct coagulopathy per severity.\n- Massive transfusion protocol if exsanguinating; consider IR / surgery for uncontrolled bleeding.',
    recommendation: 'Two large-bore IVs, type and cross, restrictive transfusion (Hb ~7), PPI \u00B1 octreotide/ceftriaxone if cirrhotic, endoscopy.',
    citation: [15, 21, 22],
    safetyLevel: 'critical',
    confidence: 'definitive',
  },
  {
    id: 'ap-gib-excluded',
    type: 'result',
    module: 2,
    title: 'GI Bleed — Very Low Risk',
    body: 'A **Glasgow-Blatchford score of 0-1** identifies patients at very low risk for intervention or death who may be considered for outpatient management with early endoscopy follow-up \u2014 provided vitals are normal, Hb is reassuring, and follow-up is reliable. Any melena with anemia, hemodynamic change, or anticoagulation raises the risk tier.\n\nReturn to the hub if another differential remains open.',
    recommendation: 'GBS 0-1 + stable = outpatient candidate with early endoscopy follow-up.',
    citation: [15, 21],
    next: 'ap-triage',
    safetyLevel: 'warning',
    confidence: 'recommended',
  },

  // ============================================================
  // Module 3 — Rescue / Reassess
  // ============================================================
  {
    id: 'ap-rescue',
    type: 'info',
    module: 3,
    title: 'Initial Bundle — Undifferentiated Abdominal Pain',
    body: 'No life-threat ruled in; pain fits a common workup. Standard ED bundle while labs/imaging cook:\n\n- **IV access \u00D7 1-2, monitor** (two large-bore if any surgical/hemorrhagic concern).\n- **IV crystalloid for documented volume deficit or resuscitation need**, with reassessment. In renal colic, do not force fluids to promote passage.\n- **Antiemetic:** [Ondansetron 4 mg IV](#/drug/ondansetron/nausea-vomiting) (QT caution).\n- **Analgesia:** opioid PRN for moderate-severe pain \u2014 does NOT mask the exam. Morphine 0.1 mg/kg IV or fentanyl 1 mcg/kg IV; For **suspected renal colic, an NSAID is first-line even for severe pain** when renal function and bleeding/GI risk permit; use opioids for inadequate relief or when alternatives are unsuitable. See [Renal Colic: pain treatment and contraindications](#/info/renal-colic-pain). [31]\n- **Focused labs:** CBC, CMP, lipase, lactate, UA, **\u03B2-hCG (every reproductive-age female)**, LFTs if RUQ, type and screen if surgical concern, coags if anticoagulated, blood cultures if febrile, troponin + ECG for any above-the-belt features.\n- **NPO** until disposition.\n\n**Reassess at 60-90 minutes** for bundle response + emerging red flags.',
    citation: [1, 12, 28, 31],
    next: 'ap-reassess',
    summary: 'IV + fluids + ondansetron + analgesia (does NOT mask exam) + focused labs + \u03B2-hCG. NPO. Reassess 60-90 min.',
    safetyLevel: 'warning',
  },
  {
    id: 'ap-reassess',
    type: 'question',
    module: 3,
    title: 'Reassess at 60-90 Minutes',
    body: 'Re-examine: pain trend, vitals trend, exam evolution, results back, ability to tolerate PO.',
    options: [
      { label: 'Improving + benign exam + labs unremarkable + tolerating PO', description: 'Likely benign \u2014 discharge bundle', next: 'ap-disposition' },
      { label: 'Equivocal \u2014 needs imaging or extended observation', description: 'Imaging decision', next: 'ap-imaging', urgency: 'urgent' },
      { label: 'New peritoneal signs / vitals worsening / new red flag', description: 'STOP \u2014 return to Rule In / Rule Out, surgical consult', next: 'ap-triage', urgency: 'critical' },
      { label: 'Specific diagnosis confirmed on labs/imaging', description: 'Leave the hub \u2014 work that deep-dive consult', next: 'ap-disposition' },
    ],
    citation: [1, 12],
    summary: 'Improving = discharge; equivocal = image/observe; new red flag = STOP and return to triage.',
  },

  // ============================================================
  // Module 4 — Imaging
  // ============================================================
  {
    id: 'ap-imaging',
    type: 'info',
    module: 4,
    title: 'Imaging Decision Cheat-Sheet',
    body: 'Do NOT image every abdominal pain. Choose by suspected pathology:\n\n**CT abdomen/pelvis with IV contrast (oral not required):** older (\u226550) / unexplained pain, equivocal appendicitis, diverticulitis, SBO/LBO, suspected perforation, sepsis with abdominal source, trauma, postoperative concern.\n\n**CT angiography:** [Mesenteric Ischemia](#/tree/mesenteric-ischemia) (arterial + venous), [AAA](#/tree/aortic-aneurysm) rupture concern (if stable), dissection extending into abdomen.\n\n**US (first-line):** RUQ \u2192 [Gallbladder Disease](#/tree/gallbladder); pregnant; young/lean/female appendicitis; ectopic / ovarian (transvaginal); hydronephrosis; bedside aorta.\n\n**MRI (no gadolinium preferred):** pregnant with non-diagnostic US, MRCP for biliary obstruction.\n\n**Plain film / upright CXR:** SBO/LBO, free air under diaphragm (~75% sensitive), sigmoid volvulus (coffee bean).\n\n**Sensitivity caveats:** US for cholecystitis ~80-85% (negative US + clinical suspicion \u2192 HIDA); plain film misses 25% of perforations; CT can miss early mesenteric ischemia; US non-visualization of the appendix is NOT a negative study.',
    citation: [3, 7, 13, 14],
    next: 'ap-disposition',
    summary: 'CT with IV contrast (no oral) for most older/equivocal; US first for RUQ/pregnant/lean female; image only when indicated.',
  },

  // ============================================================
  // Module 5 — Disposition
  // ============================================================
  {
    id: 'ap-disposition',
    type: 'question',
    module: 5,
    title: 'Disposition',
    body: 'Defer to the deep-dive consult\u2019s admit criteria once a phenotype is committed. The framework below applies to undifferentiated patients.',
    options: [
      { label: 'Admit \u2014 diagnosis-driven (perforation, ischemia, sepsis, complicated diagnosis)', description: 'Admit per the deep-dive consult\u2019s criteria', next: 'ap-dispo-admit', urgency: 'urgent' },
      { label: 'Observe \u2014 partial response, awaiting labs/imaging, equivocal', description: 'ED observation + serial exams', next: 'ap-dispo-observe' },
      { label: 'Discharge \u2014 pain controlled + tolerating PO + no red flags + reliable', description: 'Standard discharge bundle', next: 'ap-dispo-discharge' },
    ],
    citation: [1, 12],
    summary: 'Admit per deep-dive criteria; observe if equivocal; discharge if controlled + PO + no flags + reliable.',
  },
  {
    id: 'ap-dispo-admit',
    type: 'result',
    module: 5,
    title: 'Admit',
    body: 'Admit for a specific diagnosis (severe/moderate pancreatitis, cholangitis, complicated appendicitis/diverticulitis, perforation, ischemia, sepsis, AAA), surgical need, uncontrolled pain, inability to tolerate PO, refractory vomiting with electrolyte derangement, elderly with vague pain, immunocompromise, pregnancy with concern, or active hemorrhage.\n\n**Service:** Surgery (appendicitis, complicated diverticulitis, perforation, complicated cholecystitis, SBO for OR, mesenteric ischemia, ruptured AAA); Medicine (uncomplicated pancreatitis / diverticulitis on IV abx, gastroenteritis, IBD flare without surgical features); GI (ERCP-needing biliary, severe GI bleed); OB (torsion, TOA, ectopic); ICU (severe pancreatitis, septic shock, ruptured AAA pre-OR, mesenteric ischemia with shock, unstable GI bleed).\n\n**Handoff:** onset time, exam (peritoneal signs?), lab trend, imaging + findings, antibiotics given (drug + time), fluids given + response, pregnancy status, anticoagulation / last meal / allergies / prior surgery, vitals trend.',
    recommendation: 'Admit per deep-dive criteria; match service to dominant diagnosis; ICU for instability; standard handoff.',
    citation: [1, 12],
    safetyLevel: 'warning',
    confidence: 'recommended',
  },
  {
    id: 'ap-dispo-observe',
    type: 'result',
    module: 5,
    title: 'Observe — Partial Response or Pending Workup',
    body: 'ED observation when: equivocal exam + intermediate concern, awaiting imaging or lab trends, pain partially controlled with social/safety barriers, reliable patient.\n\n**Protocol:** serial exam q2-4h (same provider when possible), documented each time; repeat WBC + CRP at 4-6 h if intermediate; repeat lactate at 2-4 h if any sepsis concern; continue fluids/analgesia/antiemetic; reassess HR + BP trend.\n\n**Escalate** (imaging or surgery) for new peritoneal signs, labs trending wrong, vitals destabilizing, or subjectively worse. **Discharge** with strict 24 h recheck if pain resolving, exam unchanged/improving, labs favorable, tolerating PO, reliable follow-up.',
    recommendation: 'Obs + q2-4h serial exams + repeat labs; escalate if worsening, discharge with 24 h recheck if improving.',
    citation: [12],
    confidence: 'recommended',
  },
  {
    id: 'ap-dispo-discharge',
    type: 'result',
    module: 5,
    title: 'Discharge — Universal Checklist',
    body: 'Before discharge: (1) pain reduced to acceptable/baseline, (2) **tolerating PO** (give a PO challenge), (3) vitals normal (orthostatics if any hypovolemia concern), (4) no new exam findings on recheck, (5) labs reviewed / trending favorably, (6) **\u03B2-hCG documented** in reproductive-age females, (7) **written return precautions**, (8) **24-48 h follow-up arranged** (booked, not just recommended).\n\n**Return precautions:** worsening / migrating pain, fever \u226538\u00B0C, persistent vomiting, bloody or black stool / blood in vomitus, rigidity or distension, inability to walk normally, light-headedness / fainting; females \u2014 vaginal bleeding heavier than menses, shoulder-tip pain.\n\n**Do NOT discharge if:** unclear/atypical pattern, any peritoneal sign, rising labs, unreliable follow-up, pregnant without an OB plan, elderly with vague pain, immunocompromised, or anticoagulated with any concerning feature. Counsel: "Abdominal pain evolves over 6-24 h \u2014 a reassuring visit today does not rule out a problem tomorrow; the recheck is the safety net."',
    recommendation: 'Discharge only after pain controlled, PO tolerated, no red flags, \u03B2-hCG documented, written precautions, 24-48 h recheck.',
    citation: [1, 12],
    confidence: 'definitive',
  },
];

export const ABDOMINAL_PAIN_HUB_CRITICAL_ACTIONS = [
  { text: 'Sick check FIRST \u2014 vitals trend + 4-question screen (preg, pain-out-of-proportion, AAA, chest pain). Resuscitate in parallel if unstable.', nodeId: 'ap-start' },
  { text: 'Age \u226550 + abdominal/back pain \u2192 bedside aorta US now. \u22653 cm + symptoms = ruptured AAA pathway.', nodeId: 'ap-aaa-entry' },
  { text: 'Pain out of proportion + cardiac/vascular risk \u2192 CTA for mesenteric ischemia. A normal lactate does NOT rule it out.', nodeId: 'ap-mesenteric-entry' },
  { text: '\u03B2-hCG on EVERY reproductive-age female with abdominal pain. Positive = ectopic pathway; ruptured ectopic kills in minutes.', nodeId: 'ap-female-entry' },
];

export const ABDOMINAL_PAIN_HUB_CITATIONS: Citation[] = [
  { num: 31, text: "NICE NG118. Renal and ureteric stones: pain management recommendations 1.2.1-1.2.3. https://www.nice.org.uk/guidance/ng118/chapter/Recommendations" },
  { num: 1, text: 'Macaluso CR, McNamara RM. Evaluation and management of acute abdominal pain in the emergency department. Int J Gen Med. 2012;5:789-797. doi:10.2147/IJGM.S25936. PMID: 23055768. PMCID: PMC3468117.' },
  { num: 2, text: 'Cervellin G, Mora R, Ticinesi A, et al. Epidemiology and outcomes of acute abdominal pain in a large urban Emergency Department: retrospective analysis of 5,340 cases. Ann Transl Med. 2016;4(19):362. doi:10.21037/atm.2016.09.10. PMID: 27826565. PMCID: PMC5075866.' },
  { num: 3, text: 'Rubano E, Mehta N, Caputo W, Paladino L, Sinert R. Systematic review: emergency department bedside ultrasonography for diagnosing suspected abdominal aortic aneurysm. Acad Emerg Med. 2013;20(2):128-138. doi:10.1111/acem.12080. PMID: 23406071.' },
  { num: 4, text: 'Chaikof EL, Dalman RL, Eskandari MK, et al. The Society for Vascular Surgery practice guidelines on the care of patients with an abdominal aortic aneurysm. J Vasc Surg. 2018;67(1):2-77. doi:10.1016/j.jvs.2017.10.044. PMID: 29268916.' },
  { num: 5, text: 'SUPERSEDED \u2014 Bala M, Kashuk J, Moore EE, et al. Acute mesenteric ischemia: guidelines of the World Society of Emergency Surgery. World J Emerg Surg. 2017;12:38. doi:10.1186/s13017-017-0150-5. PMID: 28794797. Superseded by the 2022 WSES update (see ref 16).' },
  { num: 6, text: 'American College of Obstetricians and Gynecologists. ACOG Practice Bulletin No. 193: Tubal ectopic pregnancy. Obstet Gynecol. 2018;131(3):e91-e103. doi:10.1097/AOG.0000000000002560. PMID: 29470343. (Correction: Obstet Gynecol. 2019;133(5):1059. Reaffirmed 2025.)' },
  { num: 7, text: 'Yokoe M, Hata J, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis (with videos). J Hepatobiliary Pancreat Sci. 2018;25(1):41-54. doi:10.1002/jhbp.515. PMID: 29032636.' },
  { num: 8, text: 'Crockett SD, Wani S, Gardner TB, Falck-Ytter Y, Barkun AN. American Gastroenterological Association Institute Guideline on Initial Management of Acute Pancreatitis. Gastroenterology. 2018;154(4):1096-1101. doi:10.1053/j.gastro.2018.01.032. PMID: 29409760.' },
  { num: 9, text: 'Di Saverio S, Podda M, De Simone B, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World J Emerg Surg. 2020;15(1):27. doi:10.1186/s13017-020-00306-3. PMID: 32295644. PMCID: PMC7386163.' },
  { num: 10, text: 'Hall J, Hardiman K, Lee S, et al. The American Society of Colon and Rectal Surgeons Clinical Practice Guidelines for the Treatment of Left-Sided Colonic Diverticulitis. Dis Colon Rectum. 2020;63(6):728-747. doi:10.1097/DCR.0000000000001679. PMID: 32384404.' },
  { num: 11, text: 'SUPERSEDED \u2014 O\'Gara PT, Kushner FG, Ascheim DD, et al. 2013 ACCF/AHA Guideline for the Management of ST-Elevation Myocardial Infarction. Circulation. 2013;127(4):e362-e425. doi:10.1161/CIR.0b013e3182742cf6. PMID: 23247304. Superseded by the 2025 ACC/AHA/ACEP/NAEMSP/SCAI acute coronary syndromes guideline (see ref 17).' },
  { num: 12, text: 'Gans SL, Pols MA, Stoker J, Boermeester MA. Guideline for the diagnostic pathway in patients with acute abdominal pain. Dig Surg. 2015;32(1):23-31. doi:10.1159/000371583. PMID: 25659265.' },
  { num: 13, text: 'Expert Panel on Gastrointestinal Imaging; Scheirey CD, Fowler KJ, Therrien JA, et al. ACR Appropriateness Criteria: Acute Nonlocalized Abdominal Pain. J Am Coll Radiol. 2018;15(11S):S217-S231. doi:10.1016/j.jacr.2018.09.010. PMID: 30392591.' },
  { num: 14, text: 'S\u00F8reide K, Thorsen K, Harrison EM, et al. Perforated peptic ulcer. Lancet. 2015;386(10000):1288-1298. doi:10.1016/S0140-6736(15)00276-7. PMID: 26460663. PMCID: PMC4618390.' },
  { num: 15, text: 'Stanley AJ, Laine L, Dalton HR, et al. Comparison of risk scoring systems for patients presenting with upper gastrointestinal bleeding: international multicentre prospective study. BMJ. 2017;356:i6432. doi:10.1136/bmj.i6432. PMID: 28053181. PMCID: PMC5217768.' },
  { num: 16, text: 'Bala M, Catena F, Kashuk J, et al. Acute mesenteric ischemia: updated guidelines of the World Society of Emergency Surgery. World J Emerg Surg. 2022;17(1):54. doi:10.1186/s13017-022-00443-x. PMID: 36261857. PMCID: PMC9580452.' },
  { num: 17, text: 'Rao SV, O\'Donoghue ML, Ruel M, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes. Circulation. 2025;151(13):e771-e862. doi:10.1161/CIR.0000000000001309. PMID: 40014670.' },
  { num: 18, text: 'Banks PA, Bollen TL, Dervenis C, et al. Classification of acute pancreatitis \u2014 2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62(1):102-111. doi:10.1136/gutjnl-2012-302779. PMID: 23100216.' },
  { num: 19, text: 'Wu BU, Johannes RS, Sun X, Tabak Y, Conwell DL, Banks PA. The early prediction of mortality in acute pancreatitis: a large population-based study. Gut. 2008;57(12):1698-1703. doi:10.1136/gut.2008.152702. PMID: 18519429. (BISAP derivation and validation.)' },
  { num: 20, text: 'Kiriyama S, Kozaka K, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholangitis (with videos). J Hepatobiliary Pancreat Sci. 2018;25(1):17-30. doi:10.1002/jhbp.512. PMID: 29032610.' },
  { num: 21, text: 'Laine L, Barkun AN, Saltzman JR, Martel M, Leontiadis GI. ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding. Am J Gastroenterol. 2021;116(5):899-917. doi:10.14309/ajg.0000000000001245. PMID: 33929377.' },
  { num: 22, text: 'Villanueva C, Colomo A, Bosch A, et al. Transfusion strategies for acute upper gastrointestinal bleeding. N Engl J Med. 2013;368(1):11-21. doi:10.1056/NEJMoa1211801. PMID: 23281973.' },
  { num: 23, text: 'Oakland K, Jairath V, Uberoi R, et al. Derivation and validation of a novel risk score for safe discharge after acute lower gastrointestinal bleeding: a modelling study. Lancet Gastroenterol Hepatol. 2017;2(9):635-643. doi:10.1016/S2468-1253(17)30150-4. PMID: 28651935.' },
  { num: 24, text: 'Huston JM, Barie PS, Dellinger EP, et al. The Surgical Infection Society Revised Guidelines on the Management of Intra-Abdominal Infection. Surg Infect (Larchmt). 2024;25(6):419-435. doi:10.1089/sur.2024.137. PMID: 38990709. (Revises Mazuski JE, et al. Surg Infect. 2017;18(1):1-76. doi:10.1089/sur.2016.261. PMID: 28085573.)' },
  { num: 25, text: 'Isselbacher EM, Preventza O, Hamilton Black J 3rd, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation. 2022;146(24):e334-e482. doi:10.1161/CIR.0000000000001106. PMID: 36322642.' },
  { num: 26, text: 'Chirica M, Kelly MD, Siboni S, et al. Esophageal emergencies: WSES guidelines. World J Emerg Surg. 2019;14:26. doi:10.1186/s13017-019-0245-2. PMID: 31164915. PMCID: PMC6544956.' },
  { num: 27, text: 'Alvarado A. A practical score for the early diagnosis of acute appendicitis. Ann Emerg Med. 1986;15(5):557-564. doi:10.1016/S0196-0644(86)80993-3. PMID: 3963537.' },
  { num: 28, text: 'Manterola C, Vial M, Moraga J, Astudillo P. Analgesia in patients with acute abdominal pain. Cochrane Database Syst Rev. 2011;2011(1):CD005660. doi:10.1002/14651858.CD005660.pub3. PMID: 21249672.' },
  { num: 29, text: 'Workowski KA, Bachmann LH, Chan PA, et al. Sexually Transmitted Infections Treatment Guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187. doi:10.15585/mmwr.rr7004a1. PMID: 34292926. PMCID: PMC8344968.' },
  { num: 30, text: 'American College of Obstetricians and Gynecologists. ACOG Committee Opinion No. 783: Adnexal Torsion in Adolescents. Obstet Gynecol. 2019;134(2):e56-e63. doi:10.1097/AOG.0000000000003373. PMID: 31348225. (Reaffirmed 2021.)' },
];

export const ABDOMINAL_PAIN_HUB_NODE_COUNT = ABDOMINAL_PAIN_HUB_NODES.length;
export const ABDOMINAL_PAIN_HUB_MODULE_LABELS = [
  'Sick Check',
  'Rule In / Rule Out',
  'Rescue / Reassess',
  'Imaging',
  'Disposition',
];
