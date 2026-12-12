// myMedKitt: "Who Gets What: IVT, EVT, Antiplatelet" for acute ischemic stroke.
// Pure functions plus a structural calculator definition (no runtime imports, so the Node tests and the
// calculator registry load the same code). Source of every rule: 2026 AHA/ASA acute ischemic stroke guideline
// (reference 1). The tool prints what the guideline says for the answers entered and the class of
// recommendation (COR). It supports, and does not replace, stroke neurology and neuro-IR judgment.

// -------------------------------------------------------------------
// References (shared with the stroke-eligibility-grid info page; numbers are the same in both)
// -------------------------------------------------------------------

export const STROKE_RX_REFERENCES: { num: number; text: string }[] = [
  { num: 1, text: 'Prabhakaran S, Gonzalez NR, Zachrison KS, et al. 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke: A Guideline From the American Heart Association/American Stroke Association. Stroke. 2026;57(8):e316-e436. doi:10.1161/STR.0000000000000513. PMID 41582814. The 2026 Table 8 contraindication wording was read from an image of a pre-print copy and is flagged for re-check against the published table.' },
  { num: 2, text: 'Khatri P, et al; PRISMS Investigators. Effect of Alteplase vs Aspirin on Functional Outcome for Patients With Acute Ischemic Stroke and Minor Nondisabling Neurologic Deficits (PRISMS). JAMA. 2018;320(2):156-166. PMID 29998337.' },
  { num: 3, text: 'Chen HS, et al; ARAMIS Investigators. Effect of Dual Antiplatelet Therapy vs Alteplase on Functional Outcomes in Patients With Acute Ischemic Stroke and Minor Nondisabling Neurologic Deficits (ARAMIS). JAMA. 2023;329(24):2135-2144. PMID 37367978.' },
  { num: 4, text: 'Menon BK, et al. Intravenous tenecteplase compared with alteplase for acute ischaemic stroke in Canada (AcT). Lancet. 2022;400(10347):161-169. PMID 35779553. Tenecteplase 0.25 mg/kg, maximum 25 mg.' },
  { num: 5, text: 'Ma H, et al; EXTEND Investigators. Thrombolysis Guided by Perfusion Imaging up to 9 Hours after Onset of Stroke (EXTEND). N Engl J Med. 2019;380(19):1795-1803. PMID 31067369.' },
  { num: 6, text: 'Thomalla G, et al; WAKE-UP Investigators. MRI-Guided Thrombolysis for Stroke with Unknown Time of Onset (WAKE-UP). N Engl J Med. 2018;379(7):611-622. PMID 29766770.' },
  { num: 7, text: 'Xiong Y, et al; TRACE-III Investigators. Tenecteplase for Ischemic Stroke at 4.5 to 24 Hours without Thrombectomy (TRACE-III). N Engl J Med. 2024;391(3):203-212. PMID 38884324. Tenecteplase 0.25 mg/kg, maximum 25 mg.' },
  { num: 8, text: 'Albers GW, et al; TIMELESS Investigators. Tenecteplase for Stroke at 4.5 to 24 Hours with Perfusion-Imaging Selection (TIMELESS). N Engl J Med. 2024;390(8):701-711. PMID 38329148. Neutral; most patients also had thrombectomy.' },
  { num: 9, text: 'Nogueira RG, et al; DAWN Trial Investigators. Thrombectomy 6 to 24 Hours after Stroke with a Mismatch between Deficit and Infarct (DAWN). N Engl J Med. 2018;378(1):11-21. PMID 29129157. The numeric age, NIHSS and core tiers shown in this tool were read from secondary reviews (references 22 and 23), not from this paper.' },
  { num: 10, text: 'Albers GW, et al; DEFUSE 3 Investigators. Thrombectomy for Stroke at 6 to 16 Hours with Selection by Perfusion Imaging (DEFUSE 3). N Engl J Med. 2018;378(8):708-718. PMID 29364767.' },
  { num: 11, text: 'Sarraj A, et al; SELECT2 Investigators. Trial of Endovascular Thrombectomy for Large Ischemic Strokes (SELECT2). N Engl J Med. 2023;388(14):1259-1271. PMID 36762865.' },
  { num: 12, text: 'Huo X, et al; ANGEL-ASPECT Investigators. Trial of Endovascular Therapy for Acute Ischemic Stroke with Large Infarct (ANGEL-ASPECT). N Engl J Med. 2023;388(14):1272-1283. PMID 36762852.' },
  { num: 13, text: 'Costalat V, et al; LASTE Investigators. Trial of Thrombectomy for Stroke with a Large Infarct of Unrestricted Size (LASTE). N Engl J Med. 2024. PMID 38718358.' },
  { num: 14, text: 'Goyal M, et al; ESCAPE-MeVO Investigators. Endovascular Treatment of Medium Vessel Occlusion Stroke (ESCAPE-MeVO). N Engl J Med. 2025. PMID 39908448.' },
  { num: 15, text: 'Psychogios M, et al; DISTAL Investigators. Endovascular Treatment for Stroke Due to Occlusion of Medium or Distal Vessels (DISTAL). N Engl J Med. 2025;392(14):1374-1384. PMID 39908430.' },
  { num: 16, text: 'Hu W, et al. Endovascular Treatment of Medium-Vessel-Occlusion Strokes. N Engl J Med. 2026;394(19):1894-1904. PMID 42127389. Published after the 2026 guideline; abstract read only. Not reflected in guideline recommendations.' },
  { num: 17, text: 'Tao C, et al; ATTENTION Investigators. Trial of Endovascular Treatment of Acute Basilar-Artery Occlusion (ATTENTION). N Engl J Med. 2022;387(15):1361-1372. PMID 36239644.' },
  { num: 18, text: 'Jovin TG, et al; BAOCHE Investigators. Trial of Thrombectomy 6 to 24 Hours after Stroke Due to Basilar-Artery Occlusion (BAOCHE). N Engl J Med. 2022;387(15):1373-1384. PMID 36239645.' },
  { num: 19, text: 'Wang Y, et al; CHANCE Investigators. Clopidogrel with Aspirin in Acute Minor Stroke or Transient Ischemic Attack (CHANCE). N Engl J Med. 2013;369(1):11-19. PMID 23803136.' },
  { num: 20, text: 'Johnston SC, et al; POINT Investigators. Clopidogrel and Aspirin in Acute Ischemic Stroke and High-Risk TIA (POINT). N Engl J Med. 2018;379(3):215-225. PMID 29766750.' },
  { num: 21, text: 'Gao Y, et al; INSPIRES Investigators. Clopidogrel and Aspirin in Acute Ischemic Stroke or TIA of Presumed Atherosclerotic Cause (INSPIRES). N Engl J Med. 2023;389(26):2413-2424. PMID 38157499.' },
  { num: 22, text: 'Kargiotis O, et al. Medicina (Kaunas). 2025;61(9):1700. doi:10.3390/medicina61091700. PMID 41011091. Secondary review; source of the DAWN age, NIHSS and core tiers shown in this tool.' },
  { num: 23, text: 'Ordonez DAS, et al. J Clin Med. 2026. doi:10.3390/jcm15166496. PMID 42652900. Secondary review; repeats the same DAWN tiers.' },
];

// -------------------------------------------------------------------
// Input codes (select values). 0 always means "not answered yet", so the tool never judges an empty form.
// -------------------------------------------------------------------

export const TIME = { none: 0, w0to45: 1, w45to6: 2, w6to9: 3, w9to24: 4, unknown: 5, over24: 6 } as const;
export const DEFICIT = { none: 0, disabling: 1, minor03: 2, minor45: 3 } as const;
export const MRS = { none: 0, m01: 1, m2: 2, m3plus: 3 } as const;
export const AGE = { none: 0, under80: 1, over80: 2 } as const;
export const NCCT = { none: 0, aspects610: 1, aspects35: 2, aspects02: 3, ich: 4, hypodensity: 5 } as const;
export const VESSEL = { none: 0, noLvo: 1, icaM1: 2, domM2: 3, distal: 4, basilar: 5 } as const;
export const PC = { na: 0, pc6plus: 1, pcUnder6: 2 } as const;
export const ADV = { notDone: 0, mismatch: 1, noMismatch: 2, dwiFlair: 3 } as const;
export const ABS = { none: 0, clear: 1, present: 2 } as const;
export const REL = { none: 0, present: 1 } as const;
export const EVT_ACCESS = { yes: 0, no: 1 } as const;

export type RxStatus = 'ELIGIBLE' | 'CONSIDER' | 'NOT ELIGIBLE' | 'DISCUSS WITH NEURO-IR' | 'INCOMPLETE';

export interface RxLine {
  status: RxStatus;
  /** Guideline class of recommendation and level of evidence, or why none applies. */
  cor: string;
  reason: string;
  imaging: string;
  source: string;
}

export interface ReperfusionInput {
  time?: number; deficit?: number; nihss?: number; mrs?: number; ageGroup?: number; ncct?: number;
  vessel?: number; pcAspects?: number; advanced?: number; absCI?: number; relCI?: number; evtAccess?: number;
}

export interface ReperfusionResult { ivt: RxLine; evt: RxLine; apt: RxLine }

const n = (v: number | undefined): number => (typeof v === 'number' && Number.isFinite(v) ? v : 0);

const TNK = 'Tenecteplase 0.25 mg/kg (maximum 25 mg) or alteplase 0.9 mg/kg (maximum 90 mg), both COR 1. Do not delay for an exact weight.';

const incomplete = (what: string, imaging: string): RxLine => ({
  status: 'INCOMPLETE', cor: 'No class assigned until answered', reason: `Answer first: ${what}.`, imaging, source: 'Reference 1',
});

// -------------------------------------------------------------------
// IVT
// -------------------------------------------------------------------

export function ivtLine(i: ReperfusionInput): RxLine {
  const time = n(i.time), deficit = n(i.deficit), ncct = n(i.ncct), abs = n(i.absCI), adv = n(i.advanced), vessel = n(i.vessel);
  const rel = n(i.relCI) === REL.present;
  const noEvt = n(i.evtAccess) === EVT_ACCESS.no;
  const lvo = vessel === VESSEL.icaM1 || vessel === VESSEL.domM2;
  const relNote = rel ? ' A relative contraindication is present (Table 8): individualize benefit against risk with stroke neurology.' : '';
  const ncctOnly = 'Non-contrast CT only (bleed, clear hypodensity). Do not wait for CTA, CTP or MRI.';

  if (ncct === NCCT.ich) {
    return { status: 'NOT ELIGIBLE', cor: 'Table 8 absolute tier', reason: 'Acute intracranial hemorrhage on CT. IV thrombolysis is not given.', imaging: ncctOnly, source: 'Reference 1, Table 8' };
  }
  if (ncct === NCCT.hypodensity) {
    return { status: 'NOT ELIGIBLE', cor: 'Table 8 absolute tier', reason: 'Clear hypodensity in the region that explains the symptoms. Extensive early change or frank hypodensity should lead to revisiting the onset time.', imaging: ncctOnly, source: 'Reference 1, Table 8 and Sec 4.6.1 rec 7' };
  }
  if (abs === ABS.present) {
    return { status: 'NOT ELIGIBLE', cor: 'Table 8 absolute tier', reason: 'One or more absolute contraindications are present (open the grid for the list). Keep the stroke pathway moving: EVT may still apply.', imaging: ncctOnly, source: 'Reference 1, Table 8' };
  }
  const missing: string[] = [];
  if (!time) missing.push('time from last known well');
  if (!deficit) missing.push('deficit type');
  if (!ncct) missing.push('CT result');
  if (!abs) missing.push('screen the Table 8 absolute tier');
  if (missing.length) return incomplete(missing.join(', '), ncctOnly);

  if (time === TIME.over24) {
    return { status: 'NOT ELIGIBLE', cor: 'No recommendation beyond 24 h', reason: 'More than 24 hours from last known well. The guideline gives no IVT recommendation past 24 hours.', imaging: 'Not applicable.', source: 'Reference 1, Sec 4.6.3' };
  }
  if (deficit !== DEFICIT.disabling) {
    const early = time === TIME.w0to45;
    return { status: 'NOT ELIGIBLE', cor: early ? 'COR 3: No Benefit (B-R)' : 'No extended-window recommendation for non-disabling deficits', reason: 'Mild non-disabling deficit. IVT did not beat dual antiplatelet therapy (PRISMS, ARAMIS). Re-check with the disabling definition in the deficit field; if the deficit is disabling, change that answer. Use the antiplatelet line.', imaging: ncctOnly, source: early ? 'Reference 1, Sec 4.6.1 rec 8; references 2, 3' : 'Reference 1, Sec 4.6.1 rec 8 (0-4.5 h), Sec 4.6.3' };
  }
  if (ncct === NCCT.aspects02) {
    return { status: 'DISCUSS WITH NEURO-IR', cor: 'COR 1 covers mild to moderate early change (A)', reason: 'ASPECTS 0-2 is extensive early ischemic change. The guideline says extensive change should lead to revisiting the onset time. Review the CT with stroke neurology before treating.' + relNote, imaging: ncctOnly, source: 'Reference 1, Sec 4.6.1 rec 7' };
  }

  if (time === TIME.w0to45) {
    if (ncct === NCCT.aspects35) {
      return { status: 'CONSIDER', cor: 'COR 1 covers mild to moderate early change (A)', reason: 'Disabling deficit within 4.5 h, but ASPECTS 3-5 is more than mild early change. Treat if stroke neurology judges the change mild to moderate and not frank hypodensity. Do not let the review delay treatment.' + relNote, imaging: ncctOnly, source: 'Reference 1, Sec 4.6.1 rec 7' };
    }
    const bridge = lvo ? ' LVO is present: give IVT as fast as possible and do not delay EVT for it or wait to watch the response (COR 1).' : '';
    if (rel) {
      return { status: 'CONSIDER', cor: 'COR 1 base; relative tier is individualized', reason: 'Disabling deficit within 4.5 h and no absolute contraindication, but a relative contraindication is present (Table 8). Individualize benefit against risk with stroke neurology; this is not an automatic stop.' + bridge, imaging: ncctOnly, source: 'Reference 1, Sec 4.6.1 rec 1 and Table 8' };
    }
    return { status: 'ELIGIBLE', cor: 'COR 1 (A)', reason: `Disabling deficit within 4.5 h, no hemorrhage or clear hypodensity, no absolute contraindication. The NIHSS number does not decide this. Before the bolus: BP below 185/110 and a glucose check. ${TNK}${bridge}`, imaging: ncctOnly, source: 'Reference 1, Sec 4.6.1 rec 1-2, 5, 7, Sec 4.6.2 rec 1, Sec 4.3 rec 5; reference 4' };
  }

  const extImaging = 'Non-contrast CT, then automated CT perfusion or MR DWI-PWI (EXTEND: penumbra to core ratio above 1.2, penumbra minus core above 10 mL, core under 70 mL).';
  if (time === TIME.w45to6 || time === TIME.w6to9) {
    if (adv === ADV.mismatch) {
      return { status: 'CONSIDER', cor: 'COR 2a (B-R)', reason: 'Salvageable penumbra on automated perfusion imaging, 4.5 to 9 h from last known well: IVT may be reasonable (EXTEND). Symptomatic ICH was higher (6.2% vs 0.9%).' + relNote, imaging: extImaging, source: 'Reference 1, Sec 4.6.3 rec 2; reference 5' };
    }
    if (adv === ADV.noMismatch) {
      return { status: 'NOT ELIGIBLE', cor: 'No recommendation without mismatch', reason: 'Perfusion imaging shows no salvageable penumbra. The 4.5 to 9 h recommendation requires it.', imaging: extImaging, source: 'Reference 1, Sec 4.6.3 rec 2' };
    }
    return { status: 'CONSIDER', cor: 'COR 2a only if perfusion shows mismatch (B-R)', reason: 'Beyond 4.5 h IVT needs perfusion imaging showing salvageable penumbra. Get automated CTP or MR perfusion only if it does not delay care. (DWI-FLAIR mismatch applies to unknown onset, not to a known time.)' + relNote, imaging: extImaging, source: 'Reference 1, Sec 4.6.3 rec 2; reference 5' };
  }

  if (time === TIME.unknown) {
    const wakeImaging = 'MRI DWI-FLAIR is for this question (wake-up or unknown onset IVT), or automated CTP / MR DWI-PWI.';
    if (adv === ADV.dwiFlair) {
      return { status: 'CONSIDER', cor: 'COR 2a (B-R)', reason: 'Unknown onset, MRI DWI lesion under one third of the MCA territory with no marked FLAIR signal change, and within 4.5 h of symptom recognition: IVT can be beneficial (WAKE-UP).' + relNote, imaging: wakeImaging, source: 'Reference 1, Sec 4.6.3 rec 1; reference 6' };
    }
    if (adv === ADV.mismatch) {
      return { status: 'CONSIDER', cor: 'COR 2a (B-R)', reason: 'Salvageable penumbra on automated perfusion imaging and awake with symptoms within 9 h of the midpoint of sleep: IVT may be reasonable (EXTEND).' + relNote, imaging: wakeImaging, source: 'Reference 1, Sec 4.6.3 rec 2; reference 5' };
    }
    if (adv === ADV.noMismatch) {
      return { status: 'NOT ELIGIBLE', cor: 'No recommendation without mismatch', reason: 'No DWI-FLAIR or perfusion mismatch. The wake-up and unknown-onset recommendations require one.', imaging: wakeImaging, source: 'Reference 1, Sec 4.6.3 rec 1-2' };
    }
    return { status: 'CONSIDER', cor: 'COR 2a only if mismatch is shown (B-R)', reason: 'Unknown onset needs an advanced image first: MRI DWI-FLAIR mismatch (within 4.5 h of symptom recognition) or perfusion mismatch (within 9 h of the midpoint of sleep). Get it only if it does not delay care.' + relNote, imaging: wakeImaging, source: 'Reference 1, Sec 4.6.3 rec 1-2, Sec 3.2 rec 6-7' };
  }

  // 9 to 24 h: only the TRACE-III branch (LVO, salvageable tissue, EVT not obtainable in time)
  const lateImaging = 'Non-contrast CT, CTA for the occlusion, automated perfusion (TRACE-III: ratio above 1.8, mismatch above 15 mL, core under 70 mL).';
  if (lvo && adv === ADV.mismatch && noEvt) {
    return { status: 'CONSIDER', cor: 'COR 2b (B-R)', reason: 'LVO with salvageable penumbra, 9 to 24 h, and EVT cannot be done in time (TRACE-III): tenecteplase 0.25 mg/kg (maximum 25 mg) directed by thrombolysis expertise may be beneficial.' + relNote, imaging: lateImaging, source: 'Reference 1, Sec 4.6.3 rec 3; reference 7' };
  }
  if (lvo && adv === ADV.mismatch && !noEvt) {
    return { status: 'NOT ELIGIBLE', cor: 'COR 2b only if EVT is unavailable', reason: 'The 9 to 24 h IVT recommendation is limited to patients who cannot receive EVT. When EVT is given, tenecteplase was not beneficial (TIMELESS). Use the EVT line.', imaging: lateImaging, source: 'Reference 1, Sec 4.6.3 rec 3; reference 8' };
  }
  if (lvo && adv === ADV.notDone && noEvt) {
    return { status: 'CONSIDER', cor: 'COR 2b only if perfusion shows mismatch (B-R)', reason: 'LVO with no EVT access, 9 to 24 h: tenecteplase is a COR 2b option only if perfusion imaging shows salvageable tissue. Get CTP if it does not delay care.' + relNote, imaging: lateImaging, source: 'Reference 1, Sec 4.6.3 rec 3; reference 7' };
  }
  return { status: 'NOT ELIGIBLE', cor: 'No recommendation', reason: '9 to 24 h: the guideline supports IVT only for an LVO with salvageable penumbra when EVT is not obtainable (COR 2b). Those conditions are not met.', imaging: lateImaging, source: 'Reference 1, Sec 4.6.3 rec 3' };
}

// -------------------------------------------------------------------
// EVT
// -------------------------------------------------------------------

export function evtLine(i: ReperfusionInput, ivtStatus?: RxStatus): RxLine {
  const time = n(i.time), ncct = n(i.ncct), vessel = n(i.vessel), nihss = n(i.nihss), mrs = n(i.mrs), age = n(i.ageGroup), adv = n(i.advanced), pc = n(i.pcAspects);
  const early = time === TIME.w0to45 || time === TIME.w45to6;
  const bridge = ivtStatus === 'ELIGIBLE' ? ' If IVT-eligible too, give IVT and do not delay EVT for it (COR 1).' : '';
  const imgEarly = 'Non-contrast CT for ASPECTS and CTA head and neck for the vessel. Perfusion is not required in the first 6 h.';
  const imgLate = 'Non-contrast CT ASPECTS plus CTA is enough for the COR 1 rules. CTP or MRI (DWI-FLAIR, DWI-PWI) is optional, COR 2a, and only if immediately available. FLAIR is not needed to pick EVT. If used: DEFUSE-3 (6-16 h) core under 70 mL, ratio 1.8 or more, mismatch 15 mL or more; DAWN tiers are in the grid (from secondary reviews).';
  const imgBasilar = 'Non-contrast CT plus CTA for the basilar occlusion; pc-ASPECTS (CT or MRI). CTP or MRI picks up posterior and large cores better than CT.';
  const imgFor = vessel === VESSEL.basilar ? imgBasilar : early ? imgEarly : imgLate;

  if (ncct === NCCT.ich) {
    return { status: 'NOT ELIGIBLE', cor: 'Not applicable', reason: 'Acute hemorrhage on CT. The EVT recommendations are for ischemic stroke.', imaging: 'Non-contrast CT.', source: 'Reference 1, Sec 4.7' };
  }
  const missing: string[] = [];
  if (!time) missing.push('time from last known well');
  if (!ncct) missing.push('CT result');
  if (!vessel) missing.push('vessel on CTA (get CTA head and neck now; never delay IVT for it)');
  if (missing.length) return incomplete(missing.join(', '), imgEarly);

  if (vessel === VESSEL.noLvo) {
    return { status: 'NOT ELIGIBLE', cor: 'No target', reason: 'No large vessel occlusion on CTA. The EVT recommendations require an occlusion. The IVT and antiplatelet lines still apply.', imaging: 'CTA head and neck.', source: 'Reference 1, Sec 3.2 rec 8, Sec 4.7.2' };
  }
  if (vessel === VESSEL.distal) {
    return { status: 'NOT ELIGIBLE', cor: 'COR 3: No Benefit (A)', reason: 'Non-dominant or co-dominant proximal M2, distal MCA, ACA or PCA: EVT is not recommended (ESCAPE-MeVO, DISTAL). A 2026 NEJM trial of medium-vessel occlusion with NIHSS 6 or more (Hu W, PMID 42127389) was positive and post-dates the guideline: discuss with neuro-IR; this tool does not auto-qualify it.', imaging: 'CTA head and neck.', source: 'Reference 1, Sec 4.7.2 rec 8; references 14, 15, 16' };
  }
  if (time === TIME.over24) {
    return { status: 'DISCUSS WITH NEURO-IR', cor: 'No recommendation beyond 24 h', reason: 'More than 24 hours from last known well. No guideline EVT recommendation applies; a call to neuro-IR is the route if an occlusion is present.', imaging: 'CTA head and neck.', source: 'Reference 1, Sec 4.7' };
  }
  if (!nihss) {
    return incomplete('enter the NIHSS (every EVT recommendation needs it: 6 or more, or 10 or more for basilar)', imgFor);
  }
  if (nihss < 6) {
    return { status: 'DISCUSS WITH NEURO-IR', cor: 'Below the guideline NIHSS threshold, no COR', reason: 'NIHSS under 6 is below the threshold of every EVT recommendation in the guideline. A disabling deficit with an LVO is a call to neuro-IR, not an automatic yes or no.', imaging: imgFor, source: 'Reference 1, Sec 4.7.2 and 4.7.3' };
  }
  if (!mrs) return incomplete('pre-stroke mRS', imgFor);

  if (vessel === VESSEL.basilar) {
    if (!pc) return incomplete('pc-ASPECTS for the basilar occlusion', imgBasilar);
    if (mrs !== MRS.m01) {
      return { status: 'DISCUSS WITH NEURO-IR', cor: 'No recommendation for pre-stroke mRS 2 or more', reason: 'Basilar occlusion with pre-stroke mRS 2 or more: the guideline recommendations cover mRS 0-1 only.', imaging: imgBasilar, source: 'Reference 1, Sec 4.7.3 rec 1-2' };
    }
    if (pc === PC.pcUnder6) {
      return { status: 'DISCUSS WITH NEURO-IR', cor: 'No recommendation for pc-ASPECTS under 6', reason: 'Basilar occlusion with pc-ASPECTS under 6: both basilar recommendations need pc-ASPECTS 6 or more. Neuro-IR decides.', imaging: imgBasilar, source: 'Reference 1, Sec 4.7.3 rec 1-2' };
    }
    if (nihss >= 10) {
      return { status: 'ELIGIBLE', cor: 'COR 1 (A)', reason: 'Basilar occlusion, mRS 0-1, NIHSS 10 or more, pc-ASPECTS 6 or more, within 24 h (ATTENTION, BAOCHE).' + bridge, imaging: imgBasilar, source: 'Reference 1, Sec 4.7.3 rec 1; references 17, 18' };
    }
    return { status: 'CONSIDER', cor: 'COR 2b (B-R)', reason: 'Basilar occlusion with NIHSS 6 to 9 and pc-ASPECTS 6 or more: effectiveness is not well established.' + bridge, imaging: imgBasilar, source: 'Reference 1, Sec 4.7.3 rec 2; references 17, 18' };
  }

  if (vessel === VESSEL.domM2) {
    if (early && mrs === MRS.m01 && ncct === NCCT.aspects610) {
      return { status: 'CONSIDER', cor: 'COR 2a (B-NR)', reason: 'Dominant proximal M2 (supplies 50% or more of the MCA territory) within 6 h, mRS 0-1, NIHSS 6 or more, ASPECTS 6 or more: EVT is reasonable, but the benefit is uncertain.' + bridge, imaging: imgEarly, source: 'Reference 1, Sec 4.7.2 rec 7' };
    }
    return { status: 'DISCUSS WITH NEURO-IR', cor: 'Outside the dominant M2 recommendation', reason: 'The dominant M2 recommendation covers within 6 h, mRS 0-1, NIHSS 6 or more and ASPECTS 6 or more. This case is outside it.', imaging: imgFor, source: 'Reference 1, Sec 4.7.2 rec 7' };
  }

  // ICA or M1
  if (ncct === NCCT.hypodensity) {
    return { status: 'DISCUSS WITH NEURO-IR', cor: 'Re-score ASPECTS', reason: 'Clear hypodensity: score ASPECTS on the CT and rerun with the ASPECTS answer (3-10, 0-2). Neuro-IR reviews the images.', imaging: imgFor, source: 'Reference 1, Sec 4.7.2' };
  }
  if (early) {
    if (ncct === NCCT.aspects610) {
      if (mrs === MRS.m01) return { status: 'ELIGIBLE', cor: 'COR 1 (A)', reason: 'ICA or M1 occlusion within 6 h, NIHSS 6 or more, pre-stroke mRS 0-1, ASPECTS 6 or more. Perfusion is not required.' + bridge, imaging: imgEarly, source: 'Reference 1, Sec 4.7.2 rec 1' };
      if (mrs === MRS.m2) return { status: 'CONSIDER', cor: 'COR 2a (B-NR)', reason: 'ICA or M1 within 6 h, NIHSS 6 or more, ASPECTS 6 or more, pre-stroke mRS 2: EVT is reasonable.' + bridge, imaging: imgEarly, source: 'Reference 1, Sec 4.7.2 rec 5' };
      return { status: 'CONSIDER', cor: 'COR 2b (B-NR)', reason: 'ICA or M1 within 6 h, NIHSS 6 or more, ASPECTS 6 or more, pre-stroke mRS 3-4: EVT might be reasonable. No recommendation at mRS 5. Goals of care matter.' + bridge, imaging: imgEarly, source: 'Reference 1, Sec 4.7.2 rec 6' };
    }
    if (ncct === NCCT.aspects35) {
      if (mrs === MRS.m01) return { status: 'ELIGIBLE', cor: 'COR 1 (A)', reason: 'ICA or M1 within 6 h, NIHSS 6 or more, mRS 0-1, ASPECTS 3-5 (large core): EVT is recommended. Discuss with the patient or family when feasible.' + bridge, imaging: imgEarly, source: 'Reference 1, Sec 4.7.2 rec 1; references 11, 12' };
      return { status: 'DISCUSS WITH NEURO-IR', cor: 'Outside the large-core recommendation', reason: 'ASPECTS 3-5 with pre-stroke mRS 2 or more: the guideline gives no recommendation for this combination.', imaging: imgEarly, source: 'Reference 1, Sec 4.7.2 rec 1, 5-6' };
    }
    // ASPECTS 0-2
    if (!age) return incomplete('age under or over 80 (ASPECTS 0-2 rule)', imgEarly);
    if (age === AGE.under80 && mrs === MRS.m01) {
      return { status: 'CONSIDER', cor: 'COR 2a (B-R) if no significant mass effect', reason: 'ICA or M1 within 6 h, age under 80, NIHSS 6 or more, mRS 0-1, ASPECTS 0-2, and no significant mass effect on imaging: EVT is reasonable in selected patients (LASTE).' + bridge, imaging: imgEarly, source: 'Reference 1, Sec 4.7.2 rec 4; reference 13' };
    }
    return { status: 'DISCUSS WITH NEURO-IR', cor: 'Outside the ASPECTS 0-2 recommendation', reason: 'The ASPECTS 0-2 recommendation needs age under 80 and mRS 0-1. This case is outside it.', imaging: imgEarly, source: 'Reference 1, Sec 4.7.2 rec 4' };
  }

  // 6 to 24 h (and wake-up, using last known well)
  const mmNote = adv === ADV.mismatch ? ' Perfusion mismatch is present, which supports EVT (COR 2a, if immediately available).' : adv === ADV.noMismatch ? ' Perfusion showed no mismatch: the ASPECTS-based COR 1 does not require perfusion, so review with neuro-IR.' : '';
  if (ncct === NCCT.aspects610) {
    if (mrs === MRS.m01) return { status: 'ELIGIBLE', cor: 'COR 1 (A)', reason: 'ICA or M1 occlusion 6 to 24 h from last known well, NIHSS 6 or more, mRS 0-1, ASPECTS 6 or more. The recommendation is ASPECTS-based; perfusion is not required.' + mmNote + bridge, imaging: imgLate, source: 'Reference 1, Sec 4.7.2 rec 2, Sec 3.2 rec 9; references 9, 10' };
    return { status: 'DISCUSS WITH NEURO-IR', cor: 'No recommendation for mRS 2 or more at 6-24 h', reason: 'The 6 to 24 h recommendations cover pre-stroke mRS 0-1 only (the mRS 2 and 3-4 recommendations are for within 6 h).', imaging: imgLate, source: 'Reference 1, Sec 4.7.2 rec 2, 5, 6' };
  }
  if (ncct === NCCT.aspects35) {
    if (!age) return incomplete('age under or over 80 (6-24 h ASPECTS 3-5 rule)', imgLate);
    if (age === AGE.under80 && mrs === MRS.m01) return { status: 'ELIGIBLE', cor: 'COR 1 (A) if no significant mass effect', reason: 'ICA or M1 occlusion 6 to 24 h, age under 80, NIHSS 6 or more, mRS 0-1, ASPECTS 3-5, without significant mass effect: EVT is recommended in selected patients. Not generalizable to renal failure, refractory hypertension (SBP 185 or DBP 110 or more), confounding comorbidity or life expectancy under 3 months.' + mmNote + bridge, imaging: imgLate, source: 'Reference 1, Sec 4.7.2 rec 3; references 11, 12' };
    if (age === AGE.over80 && mrs === MRS.m01 && adv === ADV.mismatch) return { status: 'DISCUSS WITH NEURO-IR', cor: 'No treatment COR for age 80 or over at ASPECTS 3-5; perfusion imaging itself is COR 2a (Sec 3.2 rec 9)', reason: 'Age 80 or over with ASPECTS 3-5 is outside the large-core recommendation, but perfusion mismatch is present, which supports EVT if immediately available (DAWN and DEFUSE-3 selection). Neuro-IR decides.' + bridge, imaging: imgLate, source: 'Reference 1, Sec 3.2 rec 9, Sec 4.7.2; references 9, 10' };
    return { status: 'DISCUSS WITH NEURO-IR', cor: 'Outside the 6-24 h ASPECTS 3-5 recommendation', reason: 'That recommendation needs age under 80 and mRS 0-1 (limited generalizability at 80 or over). Perfusion imaging may help neuro-IR decide.', imaging: imgLate, source: 'Reference 1, Sec 4.7.2 rec 3' };
  }
  return { status: 'DISCUSS WITH NEURO-IR', cor: 'No recommendation at this ASPECTS in 6-24 h', reason: 'ASPECTS 0-2 has a recommendation only within 6 h (COR 2a). Between 6 and 24 h there is none: neuro-IR decides.', imaging: imgLate, source: 'Reference 1, Sec 4.7.2 rec 4' };
}

// -------------------------------------------------------------------
// Antiplatelet
// -------------------------------------------------------------------

export function antiplateletLine(i: ReperfusionInput, ivtStatus: RxStatus, evtStatus: RxStatus): RxLine {
  const time = n(i.time), deficit = n(i.deficit), ncct = n(i.ncct), nihssIn = n(i.nihss);
  const img = 'Non-contrast CT first to exclude hemorrhage. After IVT: repeat CT or MRI at 24 h before any antithrombotic.';
  if (ncct === NCCT.ich) {
    return { status: 'NOT ELIGIBLE', cor: 'Not applicable', reason: 'Acute hemorrhage on CT: no antiplatelet. This is not an ischemic stroke pathway.', imaging: img, source: 'Reference 1, Sec 4.8' };
  }
  const missing: string[] = [];
  if (!time) missing.push('time from last known well');
  if (!deficit) missing.push('deficit type');
  if (!ncct) missing.push('CT result');
  if (missing.length) return incomplete(missing.join(', '), img);

  if (ivtStatus === 'ELIGIBLE') {
    return { status: 'NOT ELIGIBLE', cor: 'COR 2b: risk after IVT uncertain (B-NR)', reason: 'If IVT is given, hold antiplatelets for 24 hours and repeat imaging before starting; early use is not advised. Aspirin is never a substitute for IVT or EVT (COR 3: Harm). Do not give IV aspirin within 90 minutes of IVT (COR 3: Harm).', imaging: img, source: 'Reference 1, Sec 4.8 rec 2, 16, 17 and Table 7' };
  }
  if (evtStatus === 'ELIGIBLE') {
    return { status: 'NOT ELIGIBLE', cor: 'COR 3: Harm as a substitute', reason: 'This patient meets EVT criteria. Aspirin is not a substitute for EVT. Antithrombotic timing after EVT is a stroke neurology decision (use after IVT or EVT is uncertain, COR 2b).', imaging: img, source: 'Reference 1, Sec 4.8 rec 2, 16' };
  }

  const pending = (ivtStatus === 'CONSIDER' || ivtStatus === 'DISCUSS WITH NEURO-IR' || evtStatus === 'CONSIDER' || evtStatus === 'DISCUSS WITH NEURO-IR' || ivtStatus === 'INCOMPLETE' || evtStatus === 'INCOMPLETE')
    ? 'Applies only if IVT or EVT is not given; decide those lines first (after IVT or EVT, hold 24 h and re-image). ' : '';
  const nihss = nihssIn > 0 ? nihssIn : deficit === DEFICIT.minor03 ? 3 : deficit === DEFICIT.minor45 ? 5 : undefined;
  const dapt = 'Aspirin plus clopidogrel with a clopidogrel loading dose, continued 21 days, then a single agent. Noncardioembolic stroke only; link: [DAPT regimen](#/node/stroke-dapt).';

  if (nihss !== undefined && nihss <= 3 && time !== TIME.over24) {
    return { status: 'ELIGIBLE', cor: 'COR 1 (A)', reason: `${pending}Minor stroke (NIHSS 3 or less, noncardioembolic) or high-risk TIA (ABCD2 4 or more), not given IVT: start DAPT within 24 h of onset. ${dapt}`, imaging: img, source: 'Reference 1, Sec 4.8 rec 12; references 19, 20' };
  }
  if (nihss !== undefined && nihss <= 5) {
    return { status: 'CONSIDER', cor: 'COR 2a (B-R)', reason: `${pending}Mild stroke (NIHSS 5 or less, 24 to 72 h from onset; or NIHSS 4-5 within 24 h) with a presumed atherosclerotic cause (50% or more stenosis that explains the stroke, or new infarcts of presumed large-artery origin), not given IVT: DAPT for 21 days is reasonable (INSPIRES). ${dapt} Without that atherosclerotic picture use aspirin within 48 h (COR 1).`, imaging: img, source: 'Reference 1, Sec 4.8 rec 1, 14; reference 21' };
  }
  return { status: 'ELIGIBLE', cor: 'COR 1 (A)', reason: `${pending}Not given IVT or EVT: aspirin within 48 h of onset reduces death and dependency. If the NIHSS is actually 3 or less and noncardioembolic, DAPT (COR 1) replaces aspirin alone: [DAPT regimen](#/node/stroke-dapt).`, imaging: img, source: 'Reference 1, Sec 4.8 rec 1, 12' };
}

export function reperfusion(i: ReperfusionInput): ReperfusionResult {
  const ivt = ivtLine(i);
  const evt = evtLine(i, ivt.status);
  const apt = antiplateletLine(i, ivt.status, evt.status);
  return { ivt, evt, apt };
}

// -------------------------------------------------------------------
// Rendering text (no bold inside bullet lines)
// -------------------------------------------------------------------

const lineBlock = (name: string, r: RxLine): string =>
  `**${name}: ${r.status}** (${r.cor})\n• Why: ${r.reason}\n• Imaging needed: ${r.imaging}\n• Source: ${r.source}`;

const FOOTER = '**THIS SUPPORTS, IT DOES NOT REPLACE, STROKE NEUROLOGY AND NEURO-IR JUDGMENT.** It prints what the 2026 AHA/ASA guideline says for the answers entered. Final decisions, consent and dosing are the stroke team\'s. [Open the full grid](#/info/stroke-eligibility-grid) for criteria, contraindications and doses.';

export function renderReperfusion(i: ReperfusionInput): { value: string; label: string; description: string; colorVar: string } {
  const r = reperfusion(i);
  const all = [r.ivt, r.evt, r.apt];
  const done = all.filter((x) => x.status !== 'INCOMPLETE');
  const description = `${lineBlock('IVT', r.ivt)}\n\n${lineBlock('EVT', r.evt)}\n\n${lineBlock('ANTIPLATELET', r.apt)}\n\n${FOOTER}`;
  const short = (s: RxStatus) => (s === 'INCOMPLETE' ? 'ANSWER' : s);
  if (done.length === 0) {
    return { value: 'Answer the fields', label: 'Nothing is judged from an empty form', colorVar: '--color-warning', description };
  }
  const anyEligible = all.some((x) => x.status === 'ELIGIBLE');
  const anyOpen = all.some((x) => x.status === 'CONSIDER' || x.status === 'DISCUSS WITH NEURO-IR' || x.status === 'INCOMPLETE');
  return {
    value: `IVT ${short(r.ivt.status)} | EVT ${short(r.evt.status)} | ANTIPLATELET ${short(r.apt.status)}`,
    label: 'Guideline view; final call with stroke neurology and neuro-IR',
    colorVar: anyEligible ? '--color-success' : anyOpen ? '--color-warning' : '--color-danger',
    description,
  };
}

// -------------------------------------------------------------------
// Calculator definition (structural, matches CalculatorDefinition in components/calculator.ts)
// -------------------------------------------------------------------

type Opt = { label: string; points: number };
const sel = (name: string, label: string, selectOptions: Opt[], description?: string) =>
  ({ name, label, type: 'select' as const, points: 0, hideOptionPoints: true, selectOptions, ...(description ? { description } : {}) });

export const STROKE_REPERFUSION_CALCULATOR = {
  id: 'stroke-reperfusion',
  title: 'Who Gets What: IVT, EVT, Antiplatelet',
  subtitle: 'Who qualifies for tenecteplase (TNK) or alteplase (tPA) thrombolysis, thrombectomy (EVT) or DAPT: eligibility, criteria, contraindications, minor stroke',
  description: 'Answer top to bottom. The tool prints three lines (IVT, EVT, antiplatelet), each with a status, the guideline class of recommendation, the reason, the imaging needed and the source. It follows the 2026 AHA/ASA guideline. It supports, and does not replace, stroke neurology and neuro-IR judgment. Nothing is judged until the needed fields are answered.',
  fields: [
    sel('time', '1. Time from last known well', [
      { label: 'Select', points: TIME.none },
      { label: '0 to 4.5 hours', points: TIME.w0to45 },
      { label: '4.5 to 6 hours', points: TIME.w45to6 },
      { label: '6 to 9 hours', points: TIME.w6to9 },
      { label: '9 to 24 hours', points: TIME.w9to24 },
      { label: 'Wake-up or unknown onset (last known well under 24 h)', points: TIME.unknown },
      { label: 'More than 24 hours', points: TIME.over24 },
    ], 'Count from last known well, not discovery. For EVT the wake-up answer uses the 6 to 24 h rules.'),
    sel('deficit', '2. Deficit', [
      { label: 'Select', points: DEFICIT.none },
      { label: 'Disabling (any NIHSS)', points: DEFICIT.disabling },
      { label: 'Non-disabling, NIHSS 0 to 3', points: DEFICIT.minor03 },
      { label: 'Non-disabling, NIHSS 4 to 5', points: DEFICIT.minor45 },
    ], 'Disabling means that if it persists the patient could not do basic daily activities or return to work (bathing, dressing, walking, toileting, eating). Clearly disabling: complete hemianopia, severe aphasia, severe neglect, any weakness that cannot sustain effort against gravity. A leg too weak to walk is disabling even at NIHSS 2. Often not disabling: isolated mild aphasia, facial droop alone, mild hand weakness, sensory loss alone. (2026 guideline Table 4, PRISMS definition.)'),
    { name: 'nihss', label: '3. NIHSS', type: 'number' as const, points: 0, valueIsPoints: true, unit: 'points',
      description: 'Needed for EVT (6 or more; basilar 10 or more) and DAPT. Leave 0 if not scored yet. It does not decide IVT.' },
    sel('mrs', '4. Pre-stroke mRS', [
      { label: 'Select', points: MRS.none },
      { label: '0 to 1', points: MRS.m01 },
      { label: '2', points: MRS.m2 },
      { label: '3 or more', points: MRS.m3plus },
    ]),
    sel('ageGroup', '5. Age', [
      { label: 'Select (needed only for large-core EVT)', points: AGE.none },
      { label: 'Under 80', points: AGE.under80 },
      { label: '80 or over', points: AGE.over80 },
    ]),
    sel('ncct', '6. Non-contrast CT', [
      { label: 'Select', points: NCCT.none },
      { label: 'No bleed, ASPECTS 6 to 10', points: NCCT.aspects610 },
      { label: 'No bleed, ASPECTS 3 to 5', points: NCCT.aspects35 },
      { label: 'No bleed, ASPECTS 0 to 2', points: NCCT.aspects02 },
      { label: 'Acute intracranial hemorrhage', points: NCCT.ich },
      { label: 'Clear hypodensity explaining the symptoms', points: NCCT.hypodensity },
    ]),
    sel('vessel', '7. Vessel on CTA', [
      { label: 'CTA not done or not read yet', points: VESSEL.none },
      { label: 'No large vessel occlusion', points: VESSEL.noLvo },
      { label: 'ICA or M1', points: VESSEL.icaM1 },
      { label: 'Dominant proximal M2', points: VESSEL.domM2 },
      { label: 'Non-dominant or co-dominant M2, or distal MCA, ACA, PCA', points: VESSEL.distal },
      { label: 'Basilar', points: VESSEL.basilar },
    ]),
    sel('pcAspects', '8. Basilar only: pc-ASPECTS', [
      { label: 'Not basilar', points: PC.na },
      { label: 'pc-ASPECTS 6 to 10', points: PC.pc6plus },
      { label: 'pc-ASPECTS under 6', points: PC.pcUnder6 },
    ]),
    sel('advanced', '9. Advanced imaging (optional)', [
      { label: 'Not done', points: ADV.notDone },
      { label: 'CTP or MRI perfusion shows mismatch (EXTEND, TRACE-III or DEFUSE-3 style)', points: ADV.mismatch },
      { label: 'Perfusion shows no mismatch', points: ADV.noMismatch },
      { label: 'MRI DWI-FLAIR mismatch (wake-up or unknown onset)', points: ADV.dwiFlair },
    ], 'Needed for IVT after 4.5 h. Optional for EVT. Never delay care for it.'),
    sel('absCI', '10. IVT absolute contraindication (2026 Table 8)', [
      { label: 'Not screened yet', points: ABS.none },
      { label: 'Screened: none present', points: ABS.clear },
      { label: 'One or more present', points: ABS.present },
    ], 'Absolute tier: hemorrhage or clear hypodensity on CT, moderate to severe TBI within 14 days, intracranial or spinal surgery within 14 days, spinal cord injury within 3 months, intra-axial tumor, infective endocarditis, platelets under 100,000 or INR above 1.7 or aPTT above 40 s or PT above 15 s, aortic arch dissection, amyloid antibody therapy (ARIA). Full list in the grid.'),
    sel('relCI', '11. IVT relative contraindication present', [
      { label: 'No', points: REL.none },
      { label: 'Yes (individualize)', points: REL.present },
    ], 'For example DOAC within 48 h, stroke within 3 months, prior ICH, major surgery within 10 days, GI or GU bleed within 21 days, pregnancy, active malignancy. Full list in the grid.'),
    sel('evtAccess', '12. EVT available on site or by transfer in time', [
      { label: 'Yes', points: EVT_ACCESS.yes },
      { label: 'No', points: EVT_ACCESS.no },
    ], 'Matters only for tenecteplase at 9 to 24 h (TRACE-III).'),
  ],
  results: [],
  thresholdNote: 'Source: 2026 AHA/ASA acute ischemic stroke guideline (reference 1). Status words: ELIGIBLE means the guideline recommends it (COR 1) for these answers; CONSIDER means it is reasonable or may be considered (COR 2a, 2b) or needs a pending image or relative-contraindication review; NOT ELIGIBLE means the guideline recommends against it or an absolute contraindication applies; DISCUSS WITH NEURO-IR means the case falls outside the guideline or needs specialist judgment. DAWN age, NIHSS and core tiers come from secondary reviews, not the NEJM paper. The 2026 Table 8 contraindication wording was read from an image and is flagged for re-check against the published table. Supports, and does not replace, stroke neurology and neuro-IR judgment.',
  citations: STROKE_RX_REFERENCES.map((r) => r.text),
  computeResult(values: Record<string, number>) {
    return renderReperfusion({
      time: values.time, deficit: values.deficit, nihss: values.nihss, mrs: values.mrs, ageGroup: values.ageGroup,
      ncct: values.ncct, vessel: values.vessel, pcAspects: values.pcAspects, advanced: values.advanced,
      absCI: values.absCI, relCI: values.relCI, evtAccess: values.evtAccess,
    });
  },
};
