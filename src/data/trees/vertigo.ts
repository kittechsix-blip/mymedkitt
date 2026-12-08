// MedKitt — Vertigo: Evidence-Based ED Approach
// TITRATE triage → Central screen → BPPV (Dix-Hallpike/Epley) → HINTS/AVS → Vestibular Migraine → Disposition
// 6 modules: Initial Assessment → Central Screen → BPPV → HINTS → VM/s-EVS → Disposition
// 40 nodes total. Covers the "Big Three": BPPV, Vestibular Neuritis, Posterior Circulation Stroke.

import type { DecisionNode } from '../../models/types.js';
import type { Citation } from './neurosyphilis.js';

export const VERTIGO_NODES: DecisionNode[] = [

  // =====================================================================
  // MODULE 1: INITIAL ASSESSMENT & TRIAGE
  // =====================================================================

  {
    id: 'vert-start',
    type: 'info',
    module: 1,
    title: 'Vertigo: Initial Assessment',
    body: '[Vertigo Steps Summary](#/info/vertigo-summary) — timing-and-triggers approach (TITRATE), not quality of dizziness.\n\n**Core principle:** The word "dizzy" means different things. Focus on **timing** (constant vs episodic), **triggers** (spontaneous vs positional), and **exam findings** — NOT "is it vertigo or lightheadedness." Patients are unreliable on quality descriptors.\n\n**First actions:**\n• Full vitals **including orthostatic BP** — POTS and orthostatic hypotension masquerade as vertigo\n• Fingerstick glucose\n• Full neuro exam (cranial nerves, cerebellar, gait)\n• If altered, focal deficit, or severe headache → immediate central workup\n\n**The "Big Three" diagnoses to distinguish:**\n1. **BPPV** — brief, positional, Dix-Hallpike positive\n2. **Vestibular Neuritis** — acute, constant, HINTS peripheral\n3. **Posterior Circulation Stroke** — acute, constant, HINTS central or any red flag',
    citation: [1, 11],
    images: [{ src: 'images/vertigo/semicircular-canals.svg', alt: 'Human ear anatomy with semicircular canals', caption: 'Human ear anatomy: three semicircular canals (posterior, horizontal, superior), cochlea, utricle, and saccule. Posterior canal BPPV is most common (~85%). (Chittka & Brockmann, Wikimedia Commons, CC BY 2.5)' }],
    next: 'vert-true-vertigo',

    summary: 'TITRATE approach: classify dizziness by timing and triggers, not symptom quality — distinguish BPPV, vestibular neuritis, posterior stroke',
    skippable: true,
  },

  {
    id: 'vert-true-vertigo',
    type: 'question',
    module: 1,
    title: 'Characterize the Dizziness',
    body: 'Ask: "Can you describe what you feel without using the word dizzy?"\n\n**True vertigo** = illusory sense of motion (spinning, tilting, rocking). Often with nausea, nystagmus, gait disturbance.\n\n**Non-vertigo dizziness** = lightheaded, presyncope, "about to pass out," faint, weak. Points to orthostatic, cardiac, metabolic, or anemia etiology.\n\n**Disequilibrium** = unsteadiness without illusory motion. Often multifactorial (neuropathy, cerebellar, medication).\n\n**Remember:** patients often use "dizzy" for any of these. The history of **timing and triggers** is more reliable than how they describe the sensation.',
    citation: [1, 25, 26],
    options: [
      {
        label: 'True vertigo (illusory motion)',
        description: 'Spinning / tilting / rocking sensation',
        next: 'vert-vitals-check',
      },
      {
        label: 'Non-vertigo / lightheaded',
        description: 'Presyncope, near-faint, "about to pass out"',
        next: 'vert-non-vertigo-exit',
      },
    ],

    summary: 'Differentiate true vertigo (illusory motion) from presyncope/disequilibrium — patient descriptors are unreliable',
  },

  {
    id: 'vert-vitals-check',
    type: 'question',
    module: 1,
    title: 'Orthostatic Vital Signs',
    body: '**Get orthostatic vitals BEFORE assuming peripheral vestibular cause.** POTS and orthostatic hypotension frequently masquerade as vertigo — especially in young women and elderly.\n\n**Orthostatic criteria:**\n• **Orthostatic hypotension:** SBP drop ≥20 mmHg OR DBP drop ≥10 mmHg within 3 minutes of standing\n• **POTS:** HR increase ≥30 bpm (≥40 in adolescents) within 10 minutes of standing, without orthostatic hypotension\n\n**Pearl:** A patient who describes their "vertigo" as worse on standing, relieved by sitting, and lasts seconds-minutes likely has orthostatic intolerance, NOT peripheral vestibular disease. Treatment (hydration, salt, compression) is entirely different.\n\n*Basis:* The orthostatic hypotension threshold (SBP fall ≥20 mmHg or DBP fall ≥10 mmHg within 3 minutes of standing) and the POTS heart-rate criterion (≥30 bpm, ≥40 bpm in adolescents) are the 2011 consensus definitions of the American Autonomic Society / American Academy of Neurology / European Federation of Autonomic Societies [36]. These are consensus definitions, not outcome-validated decision thresholds, and they were not derived in a dizziness population. The recommendation to obtain orthostatic vitals before attributing symptoms to a vestibular cause reflects GRACE-3 diagnostic strategy for undifferentiated ED dizziness [1] and the physical-examination review in [24]; neither reports a diagnostic yield figure for this step.',
    citation: [1, 24, 36],
    options: [
      {
        label: 'Normal vitals / no orthostatic change',
        description: 'Proceed with vertigo workup',
        next: 'vert-time-course',
      },
      {
        label: 'Orthostatic hypotension or POTS pattern',
        description: 'Route to non-vestibular pathway',
        next: 'vert-non-vertigo-exit',
      },
    ],

    summary: 'Check orthostatic vitals before assuming vestibular cause — POTS and orthostatic hypotension masquerade as vertigo',
  },

  {
    id: 'vert-non-vertigo-exit',
    type: 'result',
    module: 1,
    title: 'Non-Vestibular Dizziness',
    body: 'This is likely **not peripheral or central vestibular disease.** Consider alternate etiologies:\n\n**Cardiovascular:**\n• Orthostatic hypotension (volume, meds, autonomic)\n• POTS / dysautonomia\n• Arrhythmia — consider [Syncope Evaluation](#/tree/syncope)\n• Aortic stenosis, HOCM\n\n**Metabolic / Hematologic:**\n• Hypoglycemia\n• Severe anemia / GI bleed\n• Electrolyte derangement\n• Thyroid disease\n\n**Medication side effects** — review med list (antihypertensives, diuretics, alpha-blockers, SSRIs, anticholinergics).\n\n**Disposition:** Address underlying cause. If syncope-spectrum → syncope workup + risk stratification. If medication-related → adjust. Patient education on fall prevention.\n\n*Basis:* The premise for routing away from a vestibular diagnosis is that symptom-quality descriptions ("spinning" vs "lightheaded") are unreliable in acute care and should not drive the differential — demonstrated in a cross-sectional ED study in which patients gave inconsistent quality descriptors on repeat questioning [25]. The breadth of non-vestibular causes reflected here is consistent with national ED dizziness epidemiology [26], which is descriptive data only and not a validated differential-diagnosis instrument. Orthostatic and POTS definitions are consensus criteria [36]. No validated ED rule exists for excluding vestibular disease; the routing here is a diagnostic-strategy recommendation [1], not an outcome-tested pathway.',
    citation: [1, 25, 26, 36],
    confidence: 'definitive',
  },

  {
    id: 'vert-time-course',
    type: 'question',
    module: 1,
    title: 'Time Course & Triggers (TITRATE)',
    body: 'Classify the vertigo syndrome by **timing and triggers** — this drives the rest of the workup:\n\n**Acute Vestibular Syndrome (AVS):**\n• Constant vertigo lasting hours to days\n• Persistent nausea/vomiting, gait instability\n• Spontaneous nystagmus present\n• → HINTS exam pathway\n\n**Triggered Episodic Vestibular Syndrome (t-EVS):**\n• Brief episodes <1 minute\n• **Triggered** by head position change (rolling over, looking up)\n• Asymptomatic between episodes\n• → BPPV pathway\n\n**Spontaneous Episodic Vestibular Syndrome (s-EVS):**\n• Episodes lasting minutes to hours\n• **No positional trigger** — occur at rest\n• Asymptomatic between episodes\n• → Vestibular migraine / TIA / Ménière pathway',
    citation: [1, 11, 24],
    options: [
      {
        label: 'AVS — Constant hours to days',
        description: 'Acute vestibular syndrome — HINTS pathway',
        next: 'vert-avs-path',
      },
      {
        label: 't-EVS — Brief, positional, <1 min',
        description: 'Triggered episodic — BPPV pathway',
        next: 'vert-tevs-path',
      },
      {
        label: 's-EVS — Spontaneous, min-hours',
        description: 'Spontaneous episodic — VM / TIA pathway',
        next: 'vert-sevs-path',
      },
    ],

    summary: 'Classify vertigo by timing/triggers: AVS (constant hours-days), t-EVS (brief positional), s-EVS (spontaneous episodic)',
  },

  {
    id: 'vert-avs-path',
    type: 'info',
    module: 1,
    title: 'Acute Vestibular Syndrome (AVS)',
    body: '**Definition:** Acute onset of continuous vertigo lasting >24 hours, with nausea/vomiting, head motion intolerance, unsteady gait, and **spontaneous nystagmus** on exam.\n\n**Key differential:**\n• **Vestibular neuritis** (peripheral) — viral inflammation of vestibular nerve\n• **Labyrinthitis** (peripheral) — vestibular neuritis + hearing loss\n• **Posterior circulation stroke** (central) — cerebellar or brainstem infarct\n• **Less common:** MS demyelination, vestibular schwannoma (subacute)\n\n**The critical challenge:** Vestibular neuritis and cerebellar stroke look nearly identical on history. **HINTS exam is more sensitive than early MRI** for distinguishing them (Kattah 2009).\n\n**Before HINTS:** Screen for red flags and central features first. HINTS is only valid in patients with spontaneous nystagmus and NO central findings.',
    citation: [2, 11, 12],
    next: 'vert-central-screen',

    summary: 'AVS = constant vertigo >24h with spontaneous nystagmus — key DDx: vestibular neuritis vs cerebellar stroke, HINTS exam is next',
    skippable: true,
  },

  {
    id: 'vert-tevs-path',
    type: 'info',
    module: 1,
    title: 'Triggered Episodic Vertigo (t-EVS)',
    body: '**Definition:** Brief episodes of vertigo (seconds to <1 minute) triggered by **head position change** — rolling over in bed, looking up ("top-shelf vertigo"), bending down.\n\n**Classic features:**\n• Episodes <1 minute, often seconds\n• No vertigo between episodes\n• Triggered reliably by specific head positions\n• No hearing loss, no tinnitus\n• No focal neurologic signs\n\n**Most common cause: BPPV** (Benign Paroxysmal Positional Vertigo) — ~85% posterior canal, ~15% horizontal canal, <1% anterior canal.\n\n**Critical pitfall:** Do NOT assume positional = benign. Central positional vertigo (cerebellar lesions) can mimic BPPV. Red flag features: vertical nystagmus on Dix-Hallpike without torsional component, direction-changing nystagmus, or associated neurologic signs → image instead.',
    citation: [7, 17, 19],
    next: 'vert-bppv-history',

    summary: 't-EVS = brief (<1min) positional episodes — most commonly BPPV, but central positional vertigo can mimic it',
    skippable: true,
  },

  {
    id: 'vert-sevs-path',
    type: 'info',
    module: 1,
    title: 'Spontaneous Episodic Vertigo (s-EVS)',
    body: '**Definition:** Episodes of vertigo lasting minutes to hours, occurring **without a positional trigger**. Patient is normal between episodes.\n\n**Differential:**\n• **Vestibular migraine** — most common cause; 50% have NO headache with vertigo\n• **Ménière disease** — vertigo + fluctuating hearing loss + tinnitus + aural fullness\n• **TIA (posterior circulation)** — especially in vascular risk patients\n• **Panic attack / anxiety** — diagnosis of exclusion\n• **Cardiac arrhythmia** — rule out with ECG\n\n**The critical question:** Is this vestibular migraine (benign) or TIA (stroke risk)? Vascular risk factors shift the workup toward imaging and secondary prevention.',
    citation: [8, 18, 22],
    next: 'vert-vm-criteria',

    summary: 's-EVS = spontaneous episodes min-hours — vestibular migraine most common, distinguish from TIA in vascular risk patients',
    skippable: true,
  },

  // =====================================================================
  // MODULE 2: CENTRAL FEATURE SCREEN
  // =====================================================================

  {
    id: 'vert-central-screen',
    type: 'question',
    module: 2,
    title: 'Central Feature Screen (Deadly D\'s)',
    body: '**Before performing HINTS**, screen for central red flags. ANY positive finding routes directly to stroke workup — HINTS is not needed and should not be used.\n\n**The Deadly D\'s:**\n• **D**ysarthria\n• **D**ysphagia\n• **D**iplopia\n• **D**ysmetria (finger-to-nose, heel-to-shin)\n• **D**ysphonia / hoarseness\n• **D**ownbeat or direction-changing nystagmus\n\n**Additional red flags:**\n• New severe headache or neck pain (dissection risk)\n• Focal weakness, sensory loss, or facial droop\n• Horner syndrome (ptosis, miosis, anhidrosis)\n• **Truncal ataxia — cannot sit or stand unassisted**\n• Altered mental status\n• Hiccups or loss of pain/temperature sensation (Wallenberg)\n• Unilateral hearing loss (AICA stroke)\n\n**Gait test:** Ask the patient to walk. Vestibular neuritis patients CAN walk (unsteady but ambulatory). Cerebellar stroke patients often CANNOT walk unaided.',
    citation: [1, 11, 12, 24],
    options: [
      {
        label: 'Any central feature present',
        description: 'Immediate stroke workup',
        next: 'vert-central-present',
        urgency: 'critical',
      },
      {
        label: 'No central features',
        description: 'Proceed to HINTS exam',
        next: 'vert-hints-check',
      },
    ],

    summary: 'Screen for Deadly Ds (dysarthria/dysphagia/diplopia/dysmetria) and red flags — ANY positive finding skips HINTS, goes to stroke workup',
    safetyLevel: 'critical',
  },

  {
    id: 'vert-central-present',
    type: 'info',
    module: 2,
    title: 'Central Features Present — Stroke Pathway',
    body: '**STOP. Do not perform HINTS exam.** Central features indicate posterior circulation stroke until proven otherwise.\n\n**Immediate actions:**\n• Activate stroke team / neurology consult\n• **Last known well time** — determines thrombolytic window\n• Continuous cardiac monitoring\n• IV access × 2\n• NPO\n• BP management if >220/120 (permissive hypertension in acute stroke)\n• [NIHSS](#/calculator/nihss) — note: NIHSS underscores posterior circulation strokes\n\n**Cross-link:** If meets stroke criteria, consider [Stroke Consult](#/tree/stroke) for time-based reperfusion decisions.\n\n**Key pearl:** Posterior circulation strokes are missed far more often than anterior. In a large ED cohort, initial misdiagnosis occurred in **~37% of posterior circulation strokes vs ~16% of anterior** — dizziness is the single most common presenting symptom of a missed stroke. Any AVS patient with central features or inability to walk should be imaged and admitted, **regardless of age** (over half of vertigo-stroke patients under 50 are initially misdiagnosed). [33]',
    citation: [6, 12, 24, 33],
    next: 'vert-stroke-imaging',
    calculatorLinks: [{ id: 'nihss', label: 'NIHSS Calculator' }],

    summary: 'Central features present — activate stroke team, establish last known well. Posterior circulation strokes are misdiagnosed ~37% of the time vs ~16% anterior',
    safetyLevel: 'critical',
  },

  {
    id: 'vert-stroke-imaging',
    type: 'info',
    module: 2,
    title: 'Posterior Circulation Stroke Workup',
    body: '[Imaging Decision Guide](#/info/vertigo-imaging-guide)\n\n**CT head non-contrast is NOT adequate to rule out posterior circulation stroke.**\n• CT sensitivity for acute *ischemic* stroke overall: **~42%** (Hwang 2012, n=1,356) — and substantially worse in the posterior fossa, where beam-hardening artifact from the skull base obscures the brainstem and cerebellum\n• CT is useful only to exclude hemorrhage or mass effect before treatment. **A negative CT does not rule out a posterior circulation stroke.** [29]\n\n**MRI with DWI is the test of choice — but beware:**\n• DWI misses **12-20% of acute posterior circulation strokes in the first 24-48 hours**\n• For **small (≤ 10 mm) brainstem strokes the false-negative rate is ~53%** — exactly the lesions that present as isolated vertigo (Saber Tehrani 2014)\n• **Repeat MRI at 48-72 hours** if first negative and clinical suspicion remains\n• A well-performed HINTS exam by a trained examiner outperforms early MRI-DWI for this presentation [1,30]\n\n**Vascular imaging:** CTA head/neck or MRA to evaluate for:\n• Vertebral or basilar artery occlusion / stenosis\n• Vertebral artery dissection (especially with neck pain)\n• PICA / AICA / SCA distribution infarct\n\n**Labs:** CBC, BMP, coags, troponin, lipids, HbA1c. Do NOT delay imaging for labs.',
    citation: [4, 5, 6, 12, 29, 30],
    next: 'vert-stroke-disposition',

    summary: 'CT ~42% sensitive for ischemic stroke and worse in the posterior fossa — MRI-DWI misses 12-20% at 24-48h and ~53% of strokes <=10mm; repeat at 48-72h if negative with high suspicion',
    safetyLevel: 'warning',
  },

  {
    id: 'vert-stroke-disposition',
    type: 'result',
    module: 2,
    title: 'Posterior Circulation Stroke — Admit',
    body: '**Disposition: Stroke unit admission.** Neurology consult. Continuous telemetry.\n\n**If within thrombolytic window (<4.5h from last known well):**\n• Follow [Stroke Consult](#/tree/stroke) for IVT/EVT decisions\n• Posterior circulation strokes are eligible for tPA — do NOT withhold based on isolated vertigo presentation\n• EVT for large vessel occlusion (basilar, vertebral) — time-sensitive\n\n**Ongoing workup:**\n• Repeat MRI at 48-72h if initial study negative but clinical suspicion persists\n• Echocardiogram (cardioembolic source)\n• Telemetry for paroxysmal AF\n• Consider hypercoagulable workup in young patients\n\n**Secondary prevention:**\n• [Aspirin](#/drug/aspirin/stroke) 325 mg loading, then 81 mg daily\n• Consider [Clopidogrel](#/drug/clopidogrel/stroke) for minor stroke (CHANCE/POINT criteria)\n• Statin: [Atorvastatin](#/drug/atorvastatin/acs) 80 mg daily\n• BP control after acute phase\n\n**Counseling:** Early rehab improves outcomes. Posterior circulation strokes have higher mortality than anterior — 20-30% 1-year mortality in brainstem strokes.',
    citation: [6, 12, 24],
    confidence: 'definitive',
    treatment: {
      firstLine: {
        drug: 'Aspirin',
        dose: '325 mg',
        route: 'PO (load) then 81 mg daily',
        frequency: 'Daily',
        duration: 'Indefinite',
        notes: 'If not receiving thrombolytics',
      },
      monitoring: 'Continuous telemetry, serial neuro exams, repeat imaging as indicated.',
    },
  },

  // =====================================================================
  // MODULE 3: BPPV PATHWAY
  // =====================================================================

  {
    id: 'vert-bppv-history',
    type: 'info',
    module: 3,
    title: 'BPPV History Confirmation',
    body: '**Classic BPPV features (all should be present):**\n• Brief episodes <1 minute (often 5-30 seconds)\n• Triggered by head position change — rolling over, looking up, lying down\n• No vertigo at rest\n• No spontaneous nystagmus\n• No hearing loss, tinnitus, or neurologic signs\n• Onset often on waking or rolling in bed\n\n**Epidemiology:**\n• Most common peripheral vestibular disorder\n• Peak incidence 50-70 years old\n• More common in women\n• Risk factors: head trauma, prolonged recumbency, osteoporosis, vitamin D deficiency\n\n**Mechanism:** Calcium carbonate crystals (otoconia) from the utricle displace into a semicircular canal. Posterior canal involvement is most common (85-90%) because gravity pools particles there in the upright position.\n\n[BPPV Nuance](#/info/vertigo-bppv-nuance): loose crystals = canalithiasis, stuck crystals = cupulolithiasis, residual imbalance after negative positional testing may reflect otolith dysfunction.\n\nProceed to **Dix-Hallpike test** to confirm and identify which canal.',
    citation: [7, 17, 19],

    summary: 'Classic BPPV: <1min episodes triggered by head position, no hearing loss — posterior canal 85%, confirm with Dix-Hallpike test',
    skippable: true,
    images: [{ src: 'images/vertigo/canalolithiasis-english.png', alt: 'Vestibular system showing semicircular canals', caption: 'The vestibular apparatus: semicircular canals detect angular head rotation. Displaced otoconia (calcium carbonate crystals) enter a canal, causing BPPV. (BruceBlaus, Wikimedia Commons, CC BY-SA 4.0)' }],
    next: 'vert-dix-hallpike',
  },

  {
    id: 'vert-dix-hallpike',
    type: 'question',
    module: 3,
    title: 'Dix-Hallpike Test',
    body: '[Dix-Hallpike & Epley Technique](#/info/vertigo-dix-hallpike)\n\n**Technique (right side):**\n1. Patient sits upright on exam table, legs extended\n2. Turn head 45° to the right\n3. Rapidly lay patient supine with head extending 20° off the end of the table\n4. **Observe for nystagmus for 30-45 seconds**\n5. Return to sitting, observe for reversal nystagmus\n6. Repeat on left side\n\n**Classic posterior canal BPPV response:**\n• **Upbeat-torsional nystagmus** (top poles of eyes beat toward downward ear)\n• Latency 5-20 seconds before onset\n• Duration <1 minute (crescendo-decrescendo)\n• Reverses on return to upright\n• Vertigo accompanies nystagmus\n\n**Horizontal canal BPPV:**\n• Purely horizontal nystagmus\n• No latency or very brief\n• May be geotropic (toward ground) or apogeotropic (toward ceiling)\n• Requires **supine roll test** to confirm\n\n**Red flags — NOT benign BPPV:**\n• Pure vertical (downbeat) nystagmus\n• Direction-changing nystagmus\n• No latency, no fatigue\n• Duration >1 minute\n• Associated neurologic signs\n→ image for central cause',
    citation: [7, 16, 17],
    options: [
      {
        label: 'Positive — upbeat-torsional (posterior canal)',
        description: 'Classic posterior canal BPPV',
        next: 'vert-posterior-bppv',
      },
      {
        label: 'Horizontal nystagmus',
        description: 'Horizontal canal BPPV — do supine roll test',
        next: 'vert-horizontal-test',
      },
      {
        label: 'Negative or atypical',
        description: 'Not BPPV — reconsider differential',
        next: 'vert-hints-check',
      },
    ],

    summary: 'Dix-Hallpike technique and interpretation — upbeat-torsional = posterior BPPV, pure horizontal = horizontal canal, red flags: pure vertical nystagmus',
    safetyLevel: 'warning',
  },

  {
    id: 'vert-posterior-bppv',
    type: 'info',
    module: 3,
    title: 'Posterior Canal BPPV — Epley Maneuver',
    body: '**Canalith Repositioning Procedure (Epley Maneuver):** first-line treatment. Cochrane 2014: **OR 4.42 for symptom resolution vs sham** — 21% of sham-treated vs 56% of Epley-treated patients resolved, i.e. **NNT ≈ 3**.\n\n**Technique (for right-sided BPPV):**\n1. **Position 1:** Start in Dix-Hallpike right (head 45° right, supine with head hanging). Hold 30-60 seconds or until nystagmus stops.\n2. **Position 2:** Without lifting head, rotate head 90° to the LEFT (now facing left with head still extended). Hold 30-60 seconds.\n3. **Position 3:** Roll entire body to the LEFT side while rotating head another 90° so patient is looking down at the floor. Hold 30-60 seconds.\n4. **Position 4:** Slowly return to sitting position with head tilted down and turned 45° toward the affected side. Hold 30 seconds.\n\n**Post-maneuver:**\n• 80-95% success rate with single maneuver for posterior canal\n• May repeat 2-3 times if first unsuccessful\n• No need for post-maneuver positional restrictions (old advice — not evidence-based)\n\n**Medications:** ⚠️ **AAO-HNS 2017 issues a RECOMMENDATION AGAINST routinely treating BPPV with vestibular suppressants** (meclizine, benzodiazepines) — they do not address the mechanism, they impair central compensation, and in older adults they raise fall and delirium risk. Reserve a single dose strictly for a patient too nauseated to tolerate the repositioning maneuver itself. **Epley is the treatment; meclizine is not a substitute for it.** [17,32]',
    citation: [7, 17, 20, 32],
    images: [
      { src: 'images/vertigo/epley-maneuver-steps.jpg', alt: 'Sequential steps of the Epley canalith repositioning maneuver', caption: 'Epley Maneuver for posterior canal BPPV: sequential positions moving otoconia out of the posterior semicircular canal back into the utricle. Hold each position 30-60 seconds. (Ruhrgur, Wikimedia Commons, CC BY-SA 4.0)' },
      { src: 'images/vertigo/semont-maneuver.svg', alt: 'Semont liberatory maneuver', caption: 'Semont liberatory maneuver: alternative to Epley for posterior canal BPPV. Patient is rapidly moved from sitting to side-lying on the affected side, then swung 180° to the opposite side. (Hariadhi, Wikimedia Commons, CC BY-SA 4.0)' },
    ],
    next: 'vert-verify-cure',

    summary: 'Epley maneuver for posterior canal BPPV — Cochrane OR 4.42 vs sham (56% vs 21%, NNT~3), 80-95% single-maneuver success, no post-maneuver restrictions. AAO-HNS 2017 recommends AGAINST routine vestibular suppressants',
  },

  {
    id: 'vert-horizontal-test',
    type: 'question',
    module: 3,
    title: 'Supine Roll Test — Horizontal Canal',
    body: '**Supine roll test (Pagnini-McClure):** used to confirm and sub-type horizontal canal BPPV.\n\n**Technique:**\n1. Patient supine with head flexed 30° (pillow under head)\n2. Rapidly rotate head 90° to one side\n3. Observe for nystagmus 30-60 seconds\n4. Return head to midline\n5. Rotate 90° to opposite side, observe\n\n**Interpretation:**\n\n**Geotropic nystagmus** (beats toward the ground on both sides):\n• **Canalithiasis** (particles floating in the canal)\n• Affected ear = side with MORE intense nystagmus\n• More common, better prognosis\n\n**Apogeotropic nystagmus** (beats toward the ceiling on both sides):\n• **Cupulolithiasis** (particles adherent to cupula)\n• Affected ear = side with LESS intense nystagmus\n• Less common, harder to treat\n• See [BPPV Nuance](#/info/vertigo-bppv-nuance) if the pattern is persistent or refractory\n\n**Critical:** Do NOT use Epley maneuver for horizontal canal BPPV — different maneuvers (Gufoni, Barbecue Roll) are required.',
    citation: [17, 19],
    images: [{ src: 'images/vertigo/lampert-maneuver.svg', alt: 'Lempert (Barbecue Roll) maneuver for horizontal canal BPPV', caption: 'Lempert / "Barbecue Roll" maneuver for horizontal canal BPPV: patient rolls 90° at a time, from supine toward the unaffected side, through prone, and back to supine. Used INSTEAD of Epley for horizontal canal. (Hariadhi, Wikimedia Commons, CC BY-SA 4.0)' }],
    options: [
      {
        label: 'Geotropic nystagmus',
        description: 'Canalithiasis — use Gufoni or Barbecue',
        next: 'vert-horizontal-bppv',
      },
      {
        label: 'Apogeotropic nystagmus',
        description: 'Cupulolithiasis — use modified Gufoni',
        next: 'vert-horizontal-bppv',
      },
    ],

    summary: 'Supine roll test for horizontal canal BPPV — geotropic = canalithiasis (more intense side affected), apogeotropic = cupulolithiasis',
  },

  {
    id: 'vert-horizontal-bppv',
    type: 'info',
    module: 3,
    title: 'Horizontal Canal BPPV — Treatment',
    body: '**Do NOT use Epley maneuver** — Epley is specific to the posterior canal.\n\n**Gufoni Maneuver (easier for ED):**\n1. Patient sits upright on exam table\n2. Quickly lay patient on the UNAFFECTED side (for geotropic canalithiasis)\n3. Hold for 1-2 minutes until nystagmus stops\n4. Quickly rotate head 45° toward the floor (nose toward bed)\n5. Hold 1-2 minutes\n6. Return to sitting\n\n**Barbecue Roll (Lempert) Maneuver — alternative:**\n1. Patient supine\n2. Roll patient 90° toward unaffected side (onto side)\n3. Continue rolling 90° to face down (prone)\n4. Continue 90° more to the affected side\n5. Return to supine\n• Hold each position 30-60 seconds\n\n**Success rates:** ~70-80% for canalithiasis, lower for cupulolithiasis. May require repeat sessions over days.\n\n**For cupulolithiasis (apogeotropic):** Modified maneuvers are used to convert to canalithiasis first, then treat with Gufoni/Barbecue.\n\n**If unsuccessful after 2-3 attempts:** vestibular physical therapy referral.',
    citation: [17, 19],
    next: 'vert-verify-cure',

    summary: 'Do NOT use Epley for horizontal canal — use Gufoni or Barbecue Roll maneuver, 70-80% success for canalithiasis',
  },

  {
    id: 'vert-verify-cure',
    type: 'question',
    module: 3,
    title: 'Verify Cure — Repeat Dix-Hallpike',
    body: '**Wait 15 minutes after the maneuver**, then repeat Dix-Hallpike (or supine roll for horizontal canal) to verify.\n\n**Resolved:**\n• No nystagmus\n• No vertigo with positional testing\n• Patient can lie down and sit up without symptoms\n\n**Still positive:**\n• Persistent nystagmus on repeat test\n• May repeat maneuver 1-2 more times\n• Consider switching canals (posterior → horizontal conversion can occur)\n• Refer for vestibular PT if ED attempts fail\n\n**Important:** Even with successful in-ED treatment, recurrence rate is **15-30% within 1 year**. Educate patient to return for repeat treatment rather than enduring symptoms.',
    citation: [7, 17],
    options: [
      {
        label: 'Resolved — no nystagmus',
        description: 'Success — discharge with instructions',
        next: 'vert-bppv-disposition',
      },
      {
        label: 'Still positive',
        description: 'Failed in-ED treatment',
        next: 'vert-bppv-failed',
      },
    ],

    summary: 'Wait 15min post-maneuver then repeat Dix-Hallpike — may repeat maneuver 1-2 more times if still positive, 15-30% annual recurrence',
  },

  {
    id: 'vert-bppv-failed',
    type: 'info',
    module: 3,
    title: 'Failed Maneuver — Home Exercises',
    body: '⚠️ **First, reconsider the diagnosis.** A posterior-canal Epley has an 80-95% single-maneuver success rate. If repeated correctly-performed maneuvers fail, the leading possibilities are **wrong canal** (horizontal/anterior — Epley will not treat these), **cupulolithiasis** rather than canalithiasis (responds better to Semont), or **not BPPV at all**. Re-examine before defaulting to home exercises.\n\n**Brandt-Daroff Exercises** — home habituation technique. **AAO-HNS 2017 rates Brandt-Daroff as INFERIOR to canalith repositioning** and does not recommend it as the primary treatment; its role is adjunctive/for patients who cannot access repositioning. It works by habituation, not by relocating otoconia. Comparative trials show single-maneuver Epley success ~80% vs Brandt-Daroff ~25-27% at one week. [17,32]\n\n**Technique:**\n1. Sit on edge of bed with head turned 45° to LEFT\n2. Quickly lie down on RIGHT side (head now facing up)\n3. Hold 30 seconds or until vertigo stops\n4. Return to sitting, hold 30 seconds\n5. Turn head 45° to RIGHT, lie down on LEFT side\n6. Hold 30 seconds, return to sitting\n\n**Regimen:** 5 repetitions per session, 3 sessions per day (morning, afternoon, evening). Continue for **2 weeks or until 2 consecutive days symptom-free**.\n\n**Expected course:**\n• Initial increase in symptoms (due to provocation) — warn patient\n• Gradual reduction over 7-14 days\n• Long-term resolution rates are high with diligent performance, but **short-term efficacy is markedly lower than repositioning** — do not present this as equivalent to Epley\n\n**Vestibular rehabilitation:** Formal PT referral for patients who fail home exercises, elderly patients at fall risk, or those with multiple recurrences. Vestibular-trained PTs can perform advanced maneuvers under Frenzel goggle guidance.',
    citation: [7, 15, 17, 20, 32],
    next: 'vert-bppv-disposition',

    summary: 'Failed Epley: re-check the canal and the diagnosis first. Brandt-Daroff (5 reps x 3 sessions/day x 2 weeks) is rated INFERIOR to repositioning by AAO-HNS 2017 — adjunctive only; refer vestibular PT',
    skippable: true,
  },

  {
    id: 'vert-bppv-disposition',
    type: 'result',
    module: 3,
    title: 'BPPV — Discharge',
    body: '**Disposition: Discharge home** with clear instructions.\n\n**Medications:**\n• [Meclizine](#/drug/meclizine/vertigo) 25 mg PO q8h PRN — **maximum 48-72 hours**. Not curative. Can delay vestibular compensation if overused.\n• Antiemetics PRN: [Ondansetron](#/drug/ondansetron/acute vertigo) 4-8 mg ODT q8h PRN\n• Avoid [Diazepam](#/drug/diazepam/acute vestibular syndrome) for BPPV — benzodiazepines delay recovery\n\n**Patient education:**\n• Movement does NOT cause harm — gradually return to activity\n• Expect mild symptoms for a few days after successful maneuver\n• If repeat Dix-Hallpike or supine roll testing is negative but imbalance persists, consider residual dizziness or otolith dysfunction rather than persistent canalithiasis\n• Persistent positional nystagmus >1 minute or apogeotropic horizontal nystagmus suggests cupulolithiasis and should prompt vestibular PT or ENT follow-up\n• **Fall precautions** — especially in elderly\n• Recurrence rate ~15-30% within 1 year — return for repeat treatment\n• Home Brandt-Daroff exercises if symptoms recur\n\n**Follow-up:**\n• Primary care in 1-2 weeks\n• Vestibular PT referral if recurrent, refractory, or persistent imbalance after negative positional testing\n• ENT referral if atypical, persistent positional nystagmus, or associated hearing symptoms\n\n[Discharge Instructions](#/info/vertigo-rehab-discharge) — shareable patient handout',
    citation: [1, 7, 17],
    confidence: 'definitive',
  },

  // =====================================================================
  // MODULE 4: HINTS / AVS PATHWAY
  // =====================================================================

  {
    id: 'vert-hints-check',
    type: 'question',
    module: 4,
    title: 'HINTS Exam — Patient Appropriate?',
    body: '[HINTS Exam Technique](#/info/vertigo-hints-guide)\n\n**HINTS is ONLY valid when ALL of the following are true:**\n• Patient has **continuous (AVS)** vertigo, not episodic\n• **Spontaneous nystagmus** is present at rest\n• **No central red flags** (already screened)\n• Symptoms currently active (not between episodes)\n\n**HINTS is INVALID and DANGEROUS when:**\n• No spontaneous nystagmus → HIT will appear "normal" in healthy people, falsely suggesting central lesion\n• Episodic/positional vertigo (BPPV) → the maneuvers reproduce symptoms without diagnostic value\n• Patient asymptomatic at time of exam\n\n**Kattah 2009:** In appropriate patients examined by a **trained neuro-otologist**, HINTS outperformed early MRI (sensitivity 100% vs 88%) for identifying central cause.\n\n⚠️ **KNOW WHOSE HANDS THESE NUMBERS COME FROM.** Ohle 2020 (systematic review/meta-analysis) separated examiner types:\n• **Neuro-otologist / trained specialist: sensitivity 96.7%, specificity 94.8%**\n• **Emergency physician (untrained in HINTS): sensitivity 83%, specificity 44%**\n\nAt 83% sensitivity, HINTS performed by an untrained EP **misses roughly 1 in 6 strokes** and its 44% specificity means a "central" result is barely better than a coin flip. **A "peripheral" HINTS in untrained hands is NOT a rule-out.** If you have not been formally trained and observed on head impulse testing, treat a reassuring HINTS as soft evidence only and lower your threshold to image or consult. [1,30]\n\n**If HINTS is not appropriate** (no spontaneous nystagmus) → there is no acute vestibular syndrome. Reconsider the time-course. **GRACE-3 (Rec 4)** advises assessing **gait/truncal instability** in this situation — inability to sit or walk unaided is a strong central marker. If constant vertigo persists without nystagmus, consider central cause anyway — image the posterior fossa. [26]',
    citation: [1, 2, 11, 24, 26, 27, 30],
    options: [
      {
        label: 'Appropriate — spontaneous nystagmus present',
        description: 'Proceed with HINTS',
        next: 'vert-hints-nystagmus',
      },
      {
        label: 'Not appropriate — no spontaneous nystagmus',
        description: 'HINTS invalid — image posterior fossa',
        next: 'vert-central-present',
      },
    ],

    summary: 'HINTS only valid with continuous vertigo + spontaneous nystagmus. 100% sens is neuro-otologist data (Kattah 2009); untrained EPs achieve only 83% sens / 44% spec (Ohle 2020) — a peripheral HINTS in untrained hands is not a rule-out',
    safetyLevel: 'warning',
  },

  {
    id: 'vert-hints-nystagmus',
    type: 'question',
    module: 4,
    title: 'Step 1: Nystagmus Assessment',
    body: '[Nystagmus Interpretation Guide](#/info/vertigo-nystagmus-guide)\n\n**Critical technique: remove visual fixation.**\n\nPeripheral nystagmus **suppresses with fixation** — you may miss it entirely unless you eliminate fixation. Three methods:\n• **Frenzel goggles** (ideal but rarely available in ED)\n• **Ophthalmoscope trick** — look at one fundus while asking patient to cover other eye. Nystagmus direction reverses what you see through the scope.\n• **"Paper trick"** — hold blank white paper ~10 cm from patient\'s face so nothing to fixate on\n\n**Interpretation:**\n\n**Peripheral (reassuring):**\n• **Unidirectional** — fast phase beats in the same direction regardless of gaze\n• Horizontal + torsional (mixed)\n• Suppresses with fixation\n• Follows Alexander\'s law: stronger with gaze toward fast phase\n\n**Central (worrisome):**\n• **Direction-changing** — beats one way on right gaze, opposite way on left gaze\n• **Pure vertical** (downbeat especially) or **pure torsional**\n• Does NOT suppress with fixation\n• May be gaze-evoked',
    citation: [2, 11, 27],
    images: [{ src: 'images/vertigo/nystagmus-patterns.svg', alt: 'Central vs peripheral nystagmus comparison: peripheral beats one direction in all gaze positions, central changes direction with gaze or is purely vertical', caption: 'Comparison of nystagmus in central vs peripheral vestibular disease. Peripheral: unidirectional, suppresses with fixation. Central: direction-changing or pure vertical, does not suppress. Original illustration (Kittech Six).' }],
    options: [
      {
        label: 'Unidirectional horizontal/torsional',
        description: 'Peripheral pattern — continue HINTS',
        next: 'vert-hints-hit',
      },
      {
        label: 'Direction-changing, vertical, or pure torsional',
        description: 'Central — stroke pathway',
        next: 'vert-hints-central',
        urgency: 'critical',
      },
    ],

    summary: 'Assess nystagmus: remove fixation first — unidirectional horizontal = peripheral, direction-changing/vertical/pure torsional = central',
  },

  {
    id: 'vert-hints-hit',
    type: 'question',
    module: 4,
    title: 'Step 2: Head Impulse Test (HIT)',
    body: '**Technique:**\n1. Patient fixates on your nose\n2. Hold head gently with both hands\n3. Rapidly turn head ~20° to one side (high-velocity, small-amplitude thrust)\n4. **Watch the eyes** — do they stay fixated on your nose, or do they drift and make a corrective saccade?\n5. Repeat to the other side\n\n**⚠️ COUNTERINTUITIVE RULE ⚠️**\n\n**Abnormal HIT (corrective saccade present) = REASSURING for peripheral cause.**\n• Peripheral lesion disables the VOR on the affected side\n• Eyes cannot track → drift off target → catch-up saccade brings eyes back\n• This indicates **peripheral vestibular dysfunction**\n\n**Normal HIT (NO corrective saccade, eyes stay fixed) = WORRISOME for stroke.**\n• Intact VOR in a patient with AVS is alarming — means the vestibular apparatus is working, so why are they dizzy?\n• → **central cause until proven otherwise**\n• Sensitivity ~85%, specificity ~95% when combined with rest of HINTS\n\n**Memorable phrase:** "Normal HIT in AVS = NOT nice" (not peripheral).',
    citation: [2, 11, 12, 27],
    options: [
      {
        label: 'Abnormal — catch-up saccade present',
        description: 'Reassuring — peripheral pattern',
        next: 'vert-hints-skew',
      },
      {
        label: 'Normal — no saccade (worrisome)',
        description: 'Central pattern — stroke pathway',
        next: 'vert-hints-central',
        urgency: 'critical',
      },
    ],

    summary: 'COUNTERINTUITIVE: abnormal HIT (catch-up saccade) = peripheral/reassuring, normal HIT = central/worrisome for stroke',
    safetyLevel: 'critical',
  },

  {
    id: 'vert-hints-skew',
    type: 'question',
    module: 4,
    title: 'Step 3: Test of Skew (Alternate Cover Test)',
    body: '**Technique:**\n1. Patient fixates on your nose with both eyes open\n2. Cover one eye with your hand or occluder\n3. Rapidly uncover and immediately cover the other eye\n4. Watch the newly uncovered eye for vertical refixation movement\n5. Repeat several times\n\n**Interpretation:**\n\n**No skew deviation = peripheral (reassuring)**\n• Eyes remain vertically aligned with cover-uncover\n\n**Vertical skew deviation = CENTRAL (worrisome)**\n• One eye drifts upward, the other downward under cover\n• When uncovered, there is a vertical refixation movement (eye drops down or shifts up)\n• Indicates brainstem or cerebellar lesion affecting vertical vestibulo-ocular pathways\n• Often subtle — must look carefully\n\n**This is the most specific finding in HINTS** (specificity ~98%). A positive skew essentially rules in central lesion.',
    citation: [2, 11, 27],
    options: [
      {
        label: 'No skew',
        description: 'Reassuring — continue HINTS+',
        next: 'vert-hints-hearing',
      },
      {
        label: 'Vertical skew present',
        description: 'Central — stroke pathway',
        next: 'vert-hints-central',
        urgency: 'critical',
      },
    ],

    summary: 'Alternate cover test: vertical skew deviation = central lesion (98% specificity), most specific finding in HINTS exam',
  },

  {
    id: 'vert-hints-hearing',
    type: 'question',
    module: 4,
    title: 'Step 4: Bedside Hearing (HINTS+)',
    body: '**HINTS+ (HINTS plus hearing)** extends sensitivity by detecting AICA (anterior inferior cerebellar artery) strokes, which can present with **unilateral hearing loss** due to labyrinthine artery involvement.\n\n**Technique:**\n1. Rub fingers together 6 inches from each ear\n2. Ask patient if they hear it equally on both sides\n3. Whisper a word at each ear\n4. Compare both sides\n\n**If abnormal available: Weber and Rinne with 512 Hz tuning fork** to characterize unilateral loss as sensorineural (central, AICA stroke) vs conductive (unrelated).\n\n**Interpretation:**\n\n**Normal hearing = peripheral (reassuring)**\n• Pure vestibular neuritis does NOT cause hearing loss\n\n**New unilateral hearing loss = CENTRAL (AICA stroke until proven otherwise)**\n• AICA supplies the labyrinth via the labyrinthine artery\n• Infarction causes combined auditory + vestibular symptoms\n• Can mimic "labyrinthitis" — but is actually a stroke\n• Even in young patients, new unilateral SNHL with vertigo warrants MRI + MRA\n\n**Pearl:** "Labyrinthitis" in the ED is often mis-labeled AICA stroke. Any acute unilateral hearing loss + vertigo deserves neurovascular imaging.',
    citation: [2, 11, 13, 27],
    options: [
      {
        label: 'Normal hearing bilaterally',
        description: 'HINTS+ peripheral — vestibular neuritis',
        next: 'vert-hints-peripheral',
      },
      {
        label: 'New unilateral hearing loss',
        description: 'AICA stroke — central pathway',
        next: 'vert-hints-central',
        urgency: 'critical',
      },
    ],

    summary: 'HINTS+: new unilateral hearing loss = AICA stroke until proven otherwise — labyrinthine artery involvement, NOT labyrinthitis',
    safetyLevel: 'critical',
  },

  {
    id: 'vert-hints-peripheral',
    type: 'info',
    module: 4,
    title: 'Peripheral HINTS → Vestibular Neuritis',
    body: '**HINTS "INFARCT" mnemonic — remember the CENTRAL (stroke) pattern:**\n• **I**mpulse **N**ormal\n• **F**ast-phase **A**lternating (direction-changing nystagmus)\n• **R**efixation on **C**over **T**est (skew)\n\nAny of these findings = think INFARCT (central stroke), not peripheral. **Peripheral (reassuring) is the opposite pattern** — the one this patient has: **unidirectional nystagmus + abnormal HIT (catch-up saccade) + no skew + normal hearing**.\n\n**Diagnostic accuracy — and this depends entirely on who did the exam:**\n\n*Kattah 2009 (trained neuro-otologist, n=101):*\n• Sensitivity for stroke: **100%** • Specificity: **96%** • Outperformed early MRI-DWI in first 48 hours\n\n*Ohle 2020 (meta-analysis, by examiner type):*\n• **Specialist/trained examiner: 96.7% sensitivity, 94.8% specificity**\n• **Emergency physician without formal HINTS training: 83% sensitivity, 44% specificity**\n\n⚠️ **Do not carry the 100% figure to the bedside unless you own the training that produced it.** At 83%, roughly **1 in 6 strokes is missed**. A peripheral HINTS in untrained hands is a *supportive* finding, not a discharge license. [1,30]\n\n**⚠️ Other critical caveats:**\n• Only valid in true AVS with spontaneous nystagmus\n• Cannot detect strokes in patients without a clear AVS presentation\n• Missing technique subtleties (e.g., not removing fixation, insufficient head-thrust velocity) leads to errors\n• Nelson 2009 (WJEM) found emergency physicians frequently misapplied HINTS components\n\n**Diagnosis: Vestibular Neuritis** (if no hearing loss) or **Labyrinthitis** (if hearing loss without central findings — rare, still warrants MRI).\n\n**Etiology:** Traditionally attributed to HSV-1 reactivation in the vestibular ganglion, but the **Bárány Society 2022 diagnostic criteria for acute unilateral vestibulopathy note this remains unproven** — no viral etiology is established, and antivirals are not indicated. Self-limited over days to weeks. [31]',
    citation: [1, 2, 11, 14, 27, 30, 31],
    next: 'vert-vn-treatment',

    summary: 'All HINTS peripheral: unidirectional nystagmus + abnormal HIT + no skew + normal hearing = vestibular neuritis. 100% sens is specialist data; untrained EPs achieve 83%',
    skippable: true,
  },

  {
    id: 'vert-hints-central',
    type: 'info',
    module: 4,
    title: 'Central HINTS → Stroke Pathway',
    body: '**ANY central finding in HINTS** → posterior circulation stroke until proven otherwise.\n\n**Central HINTS findings (any one of):**\n• Direction-changing, vertical, or pure torsional nystagmus\n• Normal HIT (no catch-up saccade) in a patient with AVS\n• Vertical skew deviation\n• New unilateral hearing loss (HINTS+)\n\n**Do NOT be reassured by young age.**\n• Vertebral artery dissection can cause cerebellar stroke in patients in their 30s-40s\n• Neck pain or recent trauma (chiropractic, whiplash) raises dissection suspicion\n• Up to 20% of posterior circulation strokes occur in patients <55\n\n**Immediate actions (same as central screen):**\n• Activate stroke team\n• Last known well time\n• MRI-DWI + MRA/CTA head and neck\n• Continuous monitoring, IV × 2, NPO\n• NIHSS (remember: underscores posterior strokes)\n\nRoute to stroke imaging pathway.',
    citation: [2, 6, 12],
    next: 'vert-stroke-imaging',

    summary: 'ANY central HINTS finding = posterior circulation stroke — vertebral dissection possible even in young patients, do not be reassured by age',
    safetyLevel: 'critical',
  },

  {
    id: 'vert-vn-treatment',
    type: 'info',
    module: 4,
    title: 'Vestibular Neuritis — Treatment',
    body: '**Supportive care is the mainstay.** Vestibular neuritis resolves spontaneously over 1-2 weeks as central compensation develops.\n\n**Symptom control (short-term only):**\n• [Ondansetron](#/drug/ondansetron/acute vertigo) 4 mg IV/ODT q6-8h PRN nausea — preferred antiemetic (does not suppress vestibular compensation)\n• [Meclizine](#/drug/meclizine/vertigo) 25 mg PO q8h PRN — **maximum 72 hours** (suppressants delay compensation)\n• [Diazepam](#/drug/diazepam/acute vestibular syndrome) 2-5 mg PO/IV q8-12h PRN for severe refractory symptoms — **maximum 48-72 hours**\n• IV fluids for dehydration from vomiting\n\n**⚠️ Key principle: LIMIT vestibular suppressants to 72 hours.** Longer use prolongs symptom duration and delays recovery.\n\n**Corticosteroids — controversial:**\n• Strupp 2004 methylprednisolone showed improved caloric test recovery but no clear functional benefit\n• GRACE-3 2023 does NOT recommend routine steroids\n• Consider case-by-case in severe presentations within 3 days of onset (methylprednisolone 100 mg PO taper over 21 days) — shared decision making\n\n**Antivirals:** Not indicated (Strupp 2004 valacyclovir showed no benefit).\n\n**Early mobilization and vestibular rehabilitation** are the most effective interventions for recovery.',
    citation: [1, 14, 15],
    next: 'vert-vn-disposition',

    summary: 'Ondansetron preferred antiemetic, meclizine/diazepam max 72h — suppressants delay compensation, steroids controversial, antivirals not indicated',
    safetyLevel: 'warning',
  },

  // =====================================================================
  // MODULE 5: VESTIBULAR MIGRAINE / s-EVS
  // =====================================================================

  {
    id: 'vert-vm-criteria',
    type: 'info',
    module: 5,
    title: 'Vestibular Migraine Criteria',
    body: '[Vestibular Migraine Criteria](#/info/vertigo-migraine-criteria)\n\n**Bárány Society / International Headache Society Criteria (Lempert 2012; reaffirmed with minor revision, Lempert 2022):**\n\n**Definite Vestibular Migraine requires ALL:**\n1. **≥5 episodes** of vestibular symptoms of moderate or severe intensity lasting 5 minutes to 72 hours\n2. **Current or past history of migraine** with or without aura (ICHD-3 criteria)\n3. **≥50% of vestibular episodes** have at least ONE of the following migrainous features:\n   - Headache with migraine characteristics (unilateral, pulsating, moderate/severe, aggravated by routine activity)\n   - Photophobia AND phonophobia\n   - Visual aura\n4. Not better accounted for by another vestibular or ICHD-3 diagnosis\n\n**Probable Vestibular Migraine:**\n• ≥5 episodes of vestibular symptoms 5 min-72 h\n• Either migraine history OR migrainous features in episodes (not both)\n\n**⚠️ Critical teaching point:**\n**~50% of vestibular migraine attacks occur WITHOUT headache.** The diagnosis is often missed because clinicians expect concurrent headache. Ask about migraine history, photophobia/phonophobia during the episode, and family history of migraine.\n\n**Epidemiology:** Vestibular migraine is the **most common cause of recurrent spontaneous vertigo**. Lifetime prevalence **~1%** of the general adult population; **12-month prevalence 0.89%** (Neuhauser 2006, population-based). It accounts for **~7% of dizziness-clinic patients** and is roughly **5-10× more common than Ménière disease**. [34]',
    citation: [8, 18, 22, 34],
    next: 'vert-vm-diagnosis',

    summary: 'Vestibular migraine: >=5 episodes + migraine history + migrainous features in >=50% — 50% occur WITHOUT headache, most common recurrent vertigo cause',
    skippable: true,
  },

  {
    id: 'vert-vm-diagnosis',
    type: 'question',
    module: 5,
    title: 'Meets Vestibular Migraine Criteria?',
    body: 'Apply the Bárány criteria to this patient:\n\n**Criteria checklist:**\n• ≥5 prior episodes of vertigo lasting 5 min-72 h? ☐\n• Current or past migraine headache history (or family history)? ☐\n• ≥50% of episodes have migraine features (headache, photophobia/phonophobia, aura)? ☐\n• No alternative vestibular or neurologic diagnosis? ☐\n\n**Additional supportive features:**\n• Female preponderance\n• Menstrual relationship\n• Triggered by typical migraine triggers (stress, sleep deprivation, foods, barometric change)\n• Family history of migraine or vestibular symptoms\n• History of motion sickness\n\n**If criteria not met** but the patient has spontaneous episodic vertigo, consider:\n• **Ménière disease** — requires fluctuating SNHL, tinnitus, aural fullness (Sajjadi 2008)\n• **TIA** — especially with vascular risk factors\n• **Panic disorder** — diagnosis of exclusion after cardiac/neurologic workup\n• **Cardiac arrhythmia** — ECG mandatory',
    citation: [8, 18, 21],
    options: [
      {
        label: 'Meets criteria — Vestibular Migraine',
        description: 'Treat as acute migraine',
        next: 'vert-vm-treatment',
      },
      {
        label: 'Does not meet criteria',
        description: 'Assess TIA risk',
        next: 'vert-sevs-risk',
      },
    ],

    summary: 'Apply Barany criteria checklist — if not met, consider Meniere (requires hearing loss), posterior circulation TIA, panic, or arrhythmia',
  },

  {
    id: 'vert-vm-treatment',
    type: 'info',
    module: 5,
    title: 'Vestibular Migraine — Acute Treatment',
    body: '**Acute treatment parallels standard migraine care**, with dopamine antagonists particularly useful due to the dual antiemetic and antimigraine effect.\n\n**First-line (combine):**\n• [Metoclopramide](#/drug/metoclopramide/vestibular migraine) 10 mg IV over 15 min\n• [Diphenhydramine](#/drug/diphenhydramine/vestibular suppressant) 25 mg IV — ⚠️ **note the reason.** Friedman 2009 (RCT) showed prophylactic diphenhydramine does **NOT** reduce metoclopramide-induced akathisia (**OR 1.0**); it only adds sedation. Give it for the vestibular/antiemetic effect if you want it, but do not add it purely as akathisia prophylaxis. Slowing the metoclopramide infusion over 15 min is the effective measure. [35]\n• IV fluids 1 L NS bolus\n• [Ketorolac](#/drug/ketorolac/migraine) 30 mg IV or 15 mg IV if elderly/renal concern\n• Consider [Magnesium sulfate](#/drug/magnesium-sulfate/migraine) 1-2 g IV over 15 min (especially if history of aura)\n\n**Second-line:**\n• [Prochlorperazine](#/drug/prochlorperazine/migraine) 10 mg IV (alternative to metoclopramide)\n• Dexamethasone 10 mg IV/PO to reduce recurrence within 72h\n\n**Triptans — controversial in vestibular migraine:**\n• No strong evidence of efficacy for vestibular symptoms\n• May be tried if patient has known triptan-responsive migraine\n• **Contraindicated** in basilar migraine, hemiplegic migraine, uncontrolled HTN, recent stroke/MI\n\n**Cross-reference:** See [Migraine Consult](#/tree/migraine) for full treatment protocols.\n\n**For suppression of severe vertigo nausea only:** Ondansetron 4 mg IV is adjunctive.',
    citation: [1, 8, 18, 35],
    next: 'vert-vm-disposition',

    summary: 'Acute VM: metoclopramide 10mg IV + diphenhydramine 25mg IV + ketorolac + IV fluids — triptans controversial, magnesium if aura history',
  },

  {
    id: 'vert-sevs-risk',
    type: 'question',
    module: 5,
    title: 's-EVS Risk — TIA Workup Needed?',
    body: 'Spontaneous episodic vertigo without migraine features raises concern for **posterior circulation TIA**, especially in vascular risk populations.\n\n**High-risk features (any one triggers TIA workup):**\n• **Age ≥60** — vascular risk increases markedly after 60\n• **Vascular risk factors:** HTN, DM, hyperlipidemia, smoking, prior stroke/TIA, atrial fibrillation\n• **Focal neurologic symptoms** during episodes (diplopia, dysarthria, limb weakness, numbness, visual field cut)\n• **Sudden unilateral hearing loss** with vertigo\n• **Neck pain** before or during episodes (dissection)\n• **Recent trauma** (including chiropractic manipulation)\n• **Hypercoagulable state** or active malignancy\n• **New-onset** spontaneous vertigo in a previously well patient\n\n**Low-risk features:**\n• Young (<50), no vascular risk factors\n• Chronic, recurrent pattern without progression\n• No focal features during episodes\n• Clear non-vascular trigger (stress, sleep, hormonal)\n\n**Pearl:** Recurrent posterior circulation TIAs are a harbinger of impending large vessel stroke. Do not dismiss vertigo in a high-risk patient as "benign" without imaging.',
    citation: [3, 13, 24],
    options: [
      {
        label: 'High-risk — TIA workup needed',
        description: 'CTA/MRA + admission consideration',
        next: 'vert-tia-workup',
        urgency: 'urgent',
      },
      {
        label: 'Low-risk — no vascular features',
        description: 'Outpatient follow-up',
        next: 'vert-transient-low-risk',
      },
    ],

    summary: 'Assess TIA risk: age >=60, vascular risk factors, focal neuro symptoms, hearing loss, neck pain — recurrent TIAs herald large vessel stroke',
    safetyLevel: 'warning',
  },

  {
    id: 'vert-tia-workup',
    type: 'result',
    module: 5,
    title: 'Posterior Circulation TIA Workup',
    body: '[Posterior Circulation Stroke Evidence](#/info/vertigo-post-circ-evidence)\n\n**Workup:**\n• **MRI brain with DWI** — gold standard (beware false negatives; repeat at 48-72h if first negative)\n• **MRA or CTA head and neck** — evaluate for vertebrobasilar stenosis, dissection, occlusion\n• ECG — assess for atrial fibrillation\n• Echocardiogram — cardioembolic source\n• Labs: CBC, BMP, lipids, HbA1c, coags, troponin\n• Consider 30-day event monitor for paroxysmal AF if first workup negative\n\n⚠️ **DO NOT USE ABCD2 AS A RULE-OUT IN DIZZINESS.** Newman-Toker 2013 tested ABCD2 in acute continuous vertigo/dizziness: at a **≥4 threshold it was only 61.1% sensitive** for stroke, and it **missed 28.9% of strokes in patients under 60**. HINTS outperformed it. A low ABCD2 in a dizzy patient is **not** reassurance — the score was derived for classic TIA syndromes, not for vertigo. Use it, if at all, only to escalate, never to discharge. [28]\n\n**Disposition:**\n• **Admit** for expedited workup and monitoring if:\n  - ABCD2 ≥4 (**escalation trigger only — a score <4 does NOT permit discharge**) or otherwise high-risk\n  - Crescendo pattern (increasing frequency)\n  - Unable to obtain rapid outpatient MRI/MRA\n  - Suspected dissection\n  - First episode with abnormal imaging\n• **Discharge** acceptable if low-risk after complete negative workup AND rapid (24-48h) outpatient neurology follow-up guaranteed\n\n**Secondary prevention:**\n• [Aspirin](#/drug/aspirin/stroke) 81 mg daily (or clopidogrel if aspirin intolerant)\n• Consider DAPT (aspirin + clopidogrel × 21 days) for high-risk TIA per CHANCE/POINT\n• [Atorvastatin](#/drug/atorvastatin/acs) 80 mg daily\n• BP management\n• Anticoagulation if AF found',
    citation: [3, 6, 12, 13, 28],
    confidence: 'definitive',
  },

  {
    id: 'vert-transient-low-risk',
    type: 'result',
    module: 5,
    title: 'Transient Vertigo — Low Risk',
    body: '**Disposition: Discharge** with outpatient follow-up.\n\n**Most likely etiologies in young, low-risk patients:**\n• Vestibular migraine (often undiagnosed)\n• Post-concussive vestibular dysfunction\n• Persistent postural-perceptual dizziness (PPPD)\n• Anxiety-related vertigo\n• Mild medication side effect\n• Early Ménière (should have hearing symptoms)\n\n**Outpatient plan:**\n• **Neurology referral** — vestibular specialist if available\n• **Vestibular physical therapy** — especially if positional component\n• Headache diary for 4-6 weeks to evaluate for vestibular migraine\n• Hearing assessment (audiogram) if any auditory symptoms\n\n**Return precautions:**\n• New constant vertigo\n• Focal neurologic symptoms (weakness, diplopia, dysarthria)\n• New severe headache or neck pain\n• Hearing loss\n• Worsening pattern or inability to walk\n\n**Symptomatic medications** (limited role):\n• [Ondansetron](#/drug/ondansetron/acute vertigo) PRN nausea\n• Avoid chronic vestibular suppressants — delay compensation',
    citation: [1, 15, 18],
    confidence: 'recommended',
  },

  // =====================================================================
  // MODULE 6: DISPOSITION & MANAGEMENT
  // =====================================================================

  {
    id: 'vert-vn-disposition',
    type: 'question',
    module: 6,
    title: 'Vestibular Neuritis — Admission Criteria?',
    body: '**Admit for:**\n• **Inability to tolerate oral intake** despite antiemetics — risk of dehydration\n• **Intractable vomiting**\n• **Severe gait instability** — cannot ambulate safely, fall risk\n• **Elderly with comorbidities** or social factors preventing safe home care\n• **Diagnostic uncertainty** — features concerning but HINTS reassuring\n• **Need for IV hydration** beyond ED stay\n• **Hemodynamic instability** from volume depletion\n\n**Discharge criteria:**\n• Tolerating oral fluids and meds\n• Can ambulate (with or without assistance)\n• Has reliable home support\n• Good understanding of return precautions\n• Rapid follow-up arranged (primary care within 1 week, vestibular PT referral)\n• No red flags for progression',
    citation: [1],
    options: [
      {
        label: 'Meets admit criteria',
        description: 'Observation / admission',
        next: 'vert-vn-admit',
      },
      {
        label: 'Safe for discharge',
        description: 'Home with vestibular rehab referral',
        next: 'vert-vn-discharge',
      },
    ],

    summary: 'Admit if: unable to tolerate PO, intractable vomiting, severe gait instability, elderly with comorbidities, or diagnostic uncertainty',
  },

  {
    id: 'vert-vn-admit',
    type: 'result',
    module: 6,
    title: 'Vestibular Neuritis — Admit',
    body: '**Disposition: Admission for symptomatic management.**\n\n**Admission orders:**\n• IV fluids — maintenance + correction for dehydration\n• [Ondansetron](#/drug/ondansetron/acute vertigo) 4 mg IV q6h PRN nausea\n• [Meclizine](#/drug/meclizine/vertigo) 25 mg PO q8h PRN — short-term only\n• [Diazepam](#/drug/diazepam/acute vestibular syndrome) 2-5 mg IV q8h PRN severe symptoms — **maximum 48-72 hours**\n• **Fall precautions** — bed rest initially, assist with ambulation\n• **Early mobilization as tolerated** — do not prolong bed rest, which delays compensation\n• **Physical therapy consult** for vestibular rehabilitation initiation\n• Repeat neuro exam q4-6h for 24 hours — monitor for evolving central signs\n• Consider repeat MRI at 48-72h if original imaging was within first 6 hours of symptom onset (false-negative period)\n\n**Goals of admission:**\n• Hydration\n• Nausea control\n• Early vestibular compensation\n• Rule out evolving central lesion\n• Safe discharge planning',
    citation: [1, 14, 15],
    confidence: 'definitive',
  },

  {
    id: 'vert-vn-discharge',
    type: 'result',
    module: 6,
    title: 'Vestibular Neuritis — Discharge',
    body: '[Discharge Instructions](#/info/vertigo-rehab-discharge) — shareable patient handout\n\n**Medications (limited duration):**\n• [Meclizine](#/drug/meclizine/vertigo) 25 mg PO q8h PRN — **maximum 48-72 hours**. Stop when tolerable.\n• [Ondansetron](#/drug/ondansetron/acute vertigo) 4 mg ODT q8h PRN nausea\n• Avoid benzodiazepines for home use\n\n**Critical discharge counseling:**\n• **Early movement is HELPFUL, not harmful** — bed rest prolongs symptoms\n• Symptoms will gradually improve over 1-2 weeks as the brain compensates\n• Continued improvement over 4-6 weeks expected\n• Vestibular suppressants delay recovery — use sparingly\n\n**Vestibular rehabilitation:**\n• **Refer to vestibular physical therapy** (critical for recovery)\n• Directory: vestibular.org for certified therapists\n• Early initiation (within 1-2 weeks) improves outcomes\n• See [Vestibular Medication Principles](#/node/vert-med-principles) for pharmacologic philosophy\n\n**Return precautions:**\n• Worsening symptoms after 72 hours\n• New focal deficits (weakness, numbness, diplopia, dysarthria)\n• New severe headache or neck pain\n• Inability to walk\n• Hearing loss\n• Persistent vomiting preventing hydration',
    citation: [1, 15],
    confidence: 'definitive',
  },

  {
    id: 'vert-vm-disposition',
    type: 'result',
    module: 6,
    title: 'Vestibular Migraine — Discharge',
    body: '**Disposition: Discharge home** after symptomatic improvement.\n\n**Discharge medications:**\n• Rescue migraine regimen for next attack (NSAID + antiemetic ± triptan if appropriate)\n• Short course of antiemetic: [Ondansetron](#/drug/ondansetron/acute vertigo) 4 mg ODT PRN\n• Avoid chronic vestibular suppressants\n\n**Preventive considerations** (arrange with neurology, not initiated in ED):\n• Lifestyle: regular sleep, hydration, trigger avoidance\n• Magnesium 400 mg daily supplementation (low cost, low risk)\n• Riboflavin 400 mg daily\n• Consider propranolol, topiramate, amitriptyline, or venlafaxine for prophylaxis per specialist\n• CGRP antagonists may be considered (limited vestibular-specific data)\n\n**Trigger education:**\n• Sleep deprivation, stress, skipping meals\n• Caffeine excess or withdrawal\n• Hormonal changes (menstrual)\n• Specific food triggers (variable)\n• Barometric pressure changes, bright/flickering light\n\n**Follow-up:**\n• **Neurology referral** (ideally vestibular migraine specialist)\n• Headache diary to characterize triggers and pattern\n• Vestibular PT if chronic imbalance persists between episodes\n\n**Return precautions:**\n• Red flags: new focal deficit, severe progressive headache, fever, neck stiffness, altered mental status',
    citation: [1, 8, 18],
    confidence: 'definitive',
  },

  {
    id: 'vert-med-principles',
    type: 'info',
    module: 6,
    title: 'Vestibular Medication Principles',
    body: '**Core principle: vestibular suppressants impair central compensation.**\n\nThe brain recovers from peripheral vestibular injury by remapping its reference frame — a process called **central compensation**. This requires sensory input and active movement. Medications that suppress vestibular activity (antihistamines, benzodiazepines, anticholinergics) reduce the afferent signal and **delay recovery**.\n\n**The 72-hour rule:**\n• Use vestibular suppressants only for the acute severe phase\n• Discontinue within 48-72 hours\n• Early mobilization + vestibular rehab is more effective than continued medication\n\n**Drug classes:**\n\n**Antihistamines (H1 antagonists):**\n• [Meclizine](#/drug/meclizine/vertigo) 25 mg PO q8h — first-line symptom relief, max 3-5 days\n• [Diphenhydramine](#/drug/diphenhydramine/vestibular suppressant) 25-50 mg PO/IV — more sedating alternative\n\n**Antiemetics (vestibular-neutral):**\n• [Ondansetron](#/drug/ondansetron/acute vertigo) 4-8 mg IV/ODT — preferred, does not suppress compensation\n• [Metoclopramide](#/drug/metoclopramide/vestibular migraine) 10 mg IV — especially for vestibular migraine\n\n**Benzodiazepines:**\n• [Diazepam](#/drug/diazepam/acute vestibular syndrome) 2-5 mg — rescue only, strict 48-72h limit\n• Falls risk, dependency risk, prolonged vestibular compensation\n\n**Anticholinergics:**\n• [Scopolamine](#/drug/scopolamine/vestibular) 1.5 mg transdermal patch — best for motion-provoked symptoms. Caution in elderly (delirium, falls).\n\n**Chronic vestibular conditions (Meniere, chronic vestibular migraine):**\n• [Betahistine](#/drug/betahistine/vestibular) 16 mg TID (not FDA-approved in US) — histamine agonist, does NOT delay compensation\n• Referral to vestibular specialist for long-term management',
    citation: [1, 10, 15],
    next: 'vert-rehab-referral',

    summary: '72-hour rule: limit suppressants to acute phase only — ondansetron is vestibular-neutral, benzos/antihistamines delay compensation',
    safetyLevel: 'warning',
  },

  {
    id: 'vert-rehab-referral',
    type: 'info',
    module: 6,
    title: 'Vestibular Rehabilitation Guidance',
    body: '**Vestibular rehabilitation therapy (VRT) is the single most effective intervention for persistent peripheral vestibular symptoms.**\n\n**Evidence:**\n• Whitney 2005 and multiple subsequent trials show VRT significantly improves symptoms, balance, and quality of life in vestibular neuritis, BPPV recurrences, PPPD, and post-concussive vestibular dysfunction\n• Earlier initiation = better outcomes\n• Superior to medication for long-term recovery\n\n**Who benefits:**\n• Vestibular neuritis / labyrinthitis (as early as tolerated)\n• Refractory or recurrent BPPV\n• Persistent postural-perceptual dizziness (PPPD)\n• Post-concussive vestibular symptoms\n• Elderly with imbalance / fall risk\n• Bilateral vestibulopathy (rehab vs pharmacotherapy)\n\n**What VRT involves:**\n• Gaze stabilization exercises\n• Habituation exercises\n• Balance retraining\n• Canalith repositioning (for BPPV by specialist)\n• Graduated functional activities\n\n**Referral resources:**\n• **vestibular.org** — directory of certified vestibular therapists\n• Ask local PT clinic about vestibular-trained therapists\n• Academic medical centers often have dedicated vestibular clinics\n\n**ED role:**\n• Identify candidates for VRT\n• Educate patient that PT — not medication — is the key to recovery\n• Provide written referral or request from primary care\n• Emphasize early initiation',
    citation: [1, 14, 15],

    summary: 'Vestibular PT is the single most effective intervention — early initiation improves outcomes, superior to medication long-term',
    skippable: true,
  },
];

export const VERTIGO_MODULE_LABELS = [
  'Initial Assessment',
  'Central Feature Screen',
  'BPPV Pathway',
  'HINTS / AVS Pathway',
  'Vestibular Migraine / s-EVS',
  'Disposition & Management',
];

export const VERTIGO_CITATIONS: Citation[] = [
  { num: 1, text: 'Edlow JA, Carpenter C, Akhter M, et al. Guidelines for reasonable and appropriate care in the emergency department 3 (GRACE-3): Acute dizziness and vertigo in the emergency department. Acad Emerg Med. 2023;30(5):442-486. doi:10.1111/acem.14728. PMID: 37166022. https://onlinelibrary.wiley.com/doi/10.1111/acem.14728 [Scope: ED diagnostic guideline for acute dizziness/vertigo. It addresses diagnostic strategy, not drug selection or dosing — do not cite GRACE-3 as the sole basis for any medication dose.]' },
  { num: 2, text: 'Kattah JC, Talkad AV, Wang DZ, Hsieh YH, Newman-Toker DE. HINTS to diagnose stroke in the acute vestibular syndrome: three-step bedside oculomotor examination more sensitive than early MRI diffusion-weighted imaging. Stroke. 2009;40(11):3504-3510. doi:10.1161/STROKEAHA.109.551234. PMID: 19762709. https://www.ahajournals.org/doi/10.1161/STROKEAHA.109.551234 [Scope: n=101 AVS patients at a single stroke centre; HINTS performed by neuro-ophthalmology/neuro-otology-trained examiners. Sensitivity 100%, specificity 96%; early MRI-DWI false-negative 12%.]' },
  { num: 3, text: 'Navi BB, Kamel H, Shah MP, et al. Application of the ABCD2 score to identify cerebrovascular causes of dizziness in the emergency department. Stroke. 2012;43(6):1484-1489. doi:10.1161/STROKEAHA.111.646414. PMID: 22442167.' },
  { num: 4, text: 'Oppenheim C, Stanescu R, Dormont D, et al. False-negative diffusion-weighted MR findings in acute ischemic stroke. AJNR Am J Neuroradiol. 2000;21(8):1434-1440. PMID: 11003275. (No DOI assigned by the publisher; PMID is the machine identifier.) https://pubmed.ncbi.nlm.nih.gov/11003275/' },
  { num: 5, text: 'Simonsen CZ, Madsen MH, Schmitz ML, Mikkelsen IK, Fisher M, Andersen G. Sensitivity of diffusion- and perfusion-weighted imaging for diagnosing acute ischemic stroke is 97.5%. Stroke. 2015;46(1):98-101. doi:10.1161/STROKEAHA.114.007107. PMID: 25388415. [CORRECTED 2026-07-31: this reference previously appeared as "Sensitivity of diffusion-weighted imaging in posterior circulation. Neurology. 2015;85(20):1785-1788" — a citation that does not exist. Scope limitation: the cohort is acute ischemic stroke overall, NOT posterior-circulation-specific; do not use it as a posterior circulation DWI sensitivity source (see refs 4, 12 for that).]' },
  { num: 6, text: 'Arch AE, Weisman DC, Coca S, Nystrom KV, Wira CR 3rd, Schindler JL. Missed ischemic stroke diagnosis in the emergency department by emergency medicine and neurology services. Stroke. 2016;47(3):668-673. doi:10.1161/STROKEAHA.115.010613. PMID: 26846858. [Reports 22% of ischemic strokes initially missed overall; 37% of posterior circulation vs 16% of anterior circulation. Duplicate of ref 33 — retained because existing nodes cite both indices.]' },
  { num: 7, text: 'Hilton MP, Pinder DK. The Epley (canalith repositioning) manoeuvre for benign paroxysmal positional vertigo. Cochrane Database Syst Rev. 2014;2014(12):CD003162. doi:10.1002/14651858.CD003162.pub3. PMID: 25485940. [Pooled complete symptom resolution 56% Epley vs 21% control, OR 4.42 (95% CI 2.62-7.44); authors also state a high post-treatment recurrence rate of 36%.]' },
  { num: 8, text: 'Lempert T, Olesen J, Furman J, et al. Vestibular migraine: diagnostic criteria. J Vestib Res. 2012;22(4):167-172. doi:10.3233/VES-2012-0453. PMID: 23142830. (Bárány Society / IHS consensus)' },
  { num: 9, text: 'Tarnutzer AA, Berkowitz AL, Robinson KA, Hsieh YH, Newman-Toker DE. Does my dizzy patient have a stroke? A systematic review of bedside diagnosis in acute vestibular syndrome. CMAJ. 2011;183(9):E571-E592. doi:10.1503/cmaj.100174. PMID: 21576300.' },
  { num: 10, text: 'Furman JM, Barton JJS. Treatment of vertigo. UpToDate. Waltham, MA: UpToDate Inc. Accessed 2024. https://www.uptodate.com/contents/treatment-of-vertigo [Subscription point-of-care reference. No PMID or DOI exists for UpToDate topic cards; the topic URL is the only machine identifier available. Where a dose is carried, an indexed primary source is co-cited.]' },
  { num: 11, text: 'Johns P, Quinn J. Clinical diagnosis of benign paroxysmal positional vertigo and vestibular neuritis. CMAJ. 2020;192(8):E182-E186. doi:10.1503/cmaj.190334. PMID: 32094268. See also Johns P, Rosenberg H. Just the Facts: How to assess a patient with constant significant vertigo and nystagmus in the emergency department. CJEM. 2020;22(4):463-467. doi:10.1017/cem.2020.34. PMID: 32456726. [REPLACED 2026-07-31: this index previously pointed to "Johns P. The Big Three of dizziness ... EMRAP / ACEP educational resources. 2019" — a non-indexed item with no PMID, DOI, or retrievable URL, and therefore not independently reviewable under FDA CDS Prong 4. Substituted with the same author\'s peer-reviewed, indexed publications covering the same content.]' },
  { num: 12, text: 'Saber Tehrani AS, Kattah JC, Mantokoudis G, et al. Small strokes causing severe vertigo: frequency of false-negative MRIs and nonlacunar mechanisms. Neurology. 2014;83(2):169-173. doi:10.1212/WNL.0000000000000573. PMID: 24920847. [False-negative early MRI-DWI in 53% of strokes <=10 mm.]' },
  { num: 13, text: 'Kerber KA, Brown DL, Lisabeth LD, Smith MA, Morgenstern LB. Stroke among patients with dizziness, vertigo, and imbalance in the emergency department: a population-based study. Stroke. 2006;37(10):2484-2487. doi:10.1161/01.STR.0000240329.48263.0d. PMID: 16946161.' },
  { num: 14, text: 'Strupp M, Zingler VC, Arbusow V, et al. Methylprednisolone, valacyclovir, or the combination for vestibular neuritis. N Engl J Med. 2004;351(4):354-361. doi:10.1056/NEJMoa033280. PMID: 15269315. [n=141 RCT; methylprednisolone taper improved peripheral vestibular function at 12 months, valacyclovir did not, combination added nothing over steroid alone.]' },
  { num: 15, text: 'Whitney SL, Alghwiri AA, Alghadir A. An overview of vestibular rehabilitation. Handb Clin Neurol. 2016;137:187-205. doi:10.1016/B978-0-444-63437-5.00013-3. PMID: 27638071.' },
  { num: 16, text: 'Dix MR, Hallpike CS. The pathology, symptomatology and diagnosis of certain common disorders of the vestibular system. Proc R Soc Med. 1952;45(6):341-354. doi:10.1177/003591575204500604. PMID: 14941845. (Original description of the positional test.) See also Dmitriew C, Bodunde O, Regis A, Lepage R, Turgeon Z, Johns P, McIsaac S, Ohle R. The use and misuse of the Dix-Hallpike test in the emergency department. CJEM. 2021;23(5):613-616. doi:10.1007/s43678-021-00110-1. PMID: 33677822. [REPLACED 2026-07-31: this index previously carried "Saccomanno S, Paoloni V, Manenti RJ, et al. Dix-Hallpike test and Epley maneuver ... Eur Arch Otorhinolaryngol. 2019;276(11):3009-3015" — a FABRICATED citation. No such article exists in that journal, volume, or page range, and the three named authors are orthodontic/dental researchers with no vestibular publications.]' },
  { num: 17, text: 'Bhattacharyya N, Gubbels SP, Schwartz SR, et al. Clinical practice guideline: benign paroxysmal positional vertigo (update). Otolaryngol Head Neck Surg. 2017;156(3_suppl):S1-S47. doi:10.1177/0194599816689667. PMID: 28248609. (AAO-HNS) [Duplicate of ref 32 — retained because existing nodes cite both indices.]' },
  { num: 18, text: 'Neuhauser H, Leopold M, von Brevern M, Arnold G, Lempert T. The interrelations of migraine, vertigo, and migrainous vertigo. Neurology. 2001;56(4):436-441. doi:10.1212/wnl.56.4.436. PMID: 11222783.' },
  { num: 19, text: 'Fife TD, Iverson DJ, Lempert T, et al. Practice parameter: therapies for benign paroxysmal positional vertigo (an evidence-based review). Neurology. 2008;70(22):2067-2074. doi:10.1212/01.wnl.0000313378.77444.ac. PMID: 18505980. (AAN)' },
  { num: 20, text: 'Gianoli G, Goebel J, Mowry S, Poomipannit P. Anatomic differences in the lateral vestibular nerve channels and their implications in vestibular neuritis. Otol Neurotol. 2005;26(3):489-494. doi:10.1097/01.mao.0000169787.99835.9f. PMID: 15891655. [CORRECTED 2026-07-31: this reference previously appeared as "Anatomic differences in the lateral semicircular canal. Otolaryngol Head Neck Surg. 2001;124(3):270-275" — real authors, but the title, journal, year, volume, and pages were all wrong; that journal/volume/page combination is a parotid surgery paper (PMID 11240989). Scope limitation: this is a temporal-bone study of superior vestibular nerve channel narrowing in VESTIBULAR NEURITIS. It is not a source for lateral (horizontal) canal BPPV anatomy or treatment — use refs 17/19/32 for that.]' },
  { num: 21, text: 'Sajjadi H, Paparella MM. Meniere\'s disease. Lancet. 2008;372(9636):406-414. doi:10.1016/S0140-6736(08)61161-7. PMID: 18675691.' },
  { num: 22, text: 'von Brevern M, Zeise D, Neuhauser H, Clarke AH, Lempert T. Acute migrainous vertigo: clinical and oculographic findings. Brain. 2005;128(Pt 2):365-374. doi:10.1093/brain/awh351. PMID: 15601663.' },
  { num: 23, text: 'Cohn B. Can bedside oculomotor (HINTS) testing differentiate central from peripheral causes of vertigo? Ann Emerg Med. 2014;64(3):265-268. doi:10.1016/j.annemergmed.2014.01.010. PMID: 24530107. [Systematic-review snapshot commentary; explicitly cautions that HINTS performance outside specialist hands is unestablished.]' },
  { num: 24, text: 'Edlow JA, Newman-Toker D. Using the physical examination to diagnose patients with acute dizziness and vertigo. J Emerg Med. 2016;50(4):617-628. doi:10.1016/j.jemermed.2015.10.040. PMID: 26896289.' },
  { num: 25, text: 'Newman-Toker DE, Cannon LM, Stofferahn ME, Rothman RE, Hsieh YH, Zee DS. Imprecision in patient reports of dizziness symptom quality: a cross-sectional study conducted in an acute care setting. Mayo Clin Proc. 2007;82(11):1329-1340. doi:10.4065/82.11.1329. PMID: 17976352.' },
  { num: 26, text: 'Kerber KA, Meurer WJ, West BT, Fendrick AM. Dizziness presentations in U.S. emergency departments, 1995-2004. Acad Emerg Med. 2008;15(8):744-750. doi:10.1111/j.1553-2712.2008.00189.x. PMID: 18638027. [Scope: national epidemiology of ED dizziness visits. It is NOT a diagnostic-accuracy study and is not a source for HINTS performance or for any exam recommendation.]' },
  { num: 27, text: 'Nelson JA, Viirre E. The clinical differentiation of cerebellar infarction from common vertigo syndromes. West J Emerg Med. 2009;10(4):273-277. PMID: 20046249. (No DOI assigned; PMID is the machine identifier.) https://pubmed.ncbi.nlm.nih.gov/20046249/ [Note: the publication year is 2009, not 2011.]' },
  { num: 28, text: 'Newman-Toker DE, Kerber KA, Hsieh YH, et al. HINTS outperforms ABCD2 to screen for stroke in acute continuous vertigo and dizziness. Acad Emerg Med. 2013;20(10):986-996. doi:10.1111/acem.12223. PMID: 24127701. [ABCD2 >=4: sensitivity 61.1%, specificity 62.3% overall. In patients aged <60 the sensitivity of ABCD2 >=4 was 28.9% — i.e. it MISSED roughly 71% of strokes in that age group.]' },
  { num: 29, text: 'Hwang DY, Silva GS, Furie KL, Greer DM. Comparative sensitivity of computed tomography vs. magnetic resonance imaging for detecting acute posterior fossa infarct. J Emerg Med. 2012;42(5):559-565. doi:10.1016/j.jemermed.2011.05.101. PMID: 22305149. [CORRECTED 2026-07-31: the PMID previously recorded here (22137968) belongs to an unrelated theoretical-biology paper. Scope: n=67 patients with MRI-confirmed POSTERIOR FOSSA infarct; non-contrast CT sensitivity 41.8% (95% CI 30.1-54.4) in that posterior fossa population — this figure is not a whole-brain "acute ischemic stroke overall" sensitivity.]' },
  { num: 30, text: 'Ohle R, Montpellier RA, Marchadier V, et al. Can emergency physicians accurately rule out a central cause of vertigo using the HINTS examination? A systematic review and meta-analysis. Acad Emerg Med. 2020;27(9):887-896. doi:10.1111/acem.13960. PMID: 32167642. [Population detail, verified against the abstract: the 96.7% sensitivity / 94.8% specificity pooled estimate comes from NEUROLOGISTS. The 83% sensitivity / 44% specificity estimate comes from a MIXED cohort of board-certified emergency physicians AND fellowship-trained neurologists (neuro-otology or vascular neurology). The paper does not describe either arm as "untrained," and no arm is composed purely of emergency physicians. Read any node text using the shorthand "untrained EP" against this scope note.]' },
  { num: 31, text: 'Strupp M, Bisdorff A, Furman J, et al. Acute unilateral vestibulopathy/vestibular neuritis: diagnostic criteria. Consensus document of the Barany Society. J Vestib Res. 2022;32(5):389-406. doi:10.3233/VES-220201. PMID: 35723133. [Expert consensus diagnostic criteria; not a validated decision rule and not an outcome study.]' },
  { num: 32, text: 'Bhattacharyya N, Gubbels SP, Schwartz SR, et al. Clinical Practice Guideline: Benign Paroxysmal Positional Vertigo (Update). Otolaryngol Head Neck Surg. 2017;156(3_suppl):S1-S47. doi:10.1177/0194599816689667. PMID: 28248609. (Recommendation AGAINST routine vestibular suppressants for BPPV; Brandt-Daroff rated inferior to canalith repositioning.) [Duplicate of ref 17 — retained because existing nodes cite both indices.]' },
  { num: 33, text: 'Arch AE, Weisman DC, Coca S, Nystrom KV, Wira CR 3rd, Schindler JL. Missed ischemic stroke diagnosis in the emergency department by emergency medicine and neurology services. Stroke. 2016;47(3):668-673. doi:10.1161/STROKEAHA.115.010613. PMID: 26846858. [CORRECTED 2026-07-31: the author list previously ended "Wira CR, Greer DM." Greer DM is not an author of this paper (that name belongs to ref 29); the sixth author is Schindler JL. Duplicate of ref 6.]' },
  { num: 34, text: 'Neuhauser HK, Radtke A, von Brevern M, et al. Migrainous vertigo: prevalence and impact on quality of life. Neurology. 2006;67(6):1028-1033. doi:10.1212/01.wnl.0000237539.09942.06. PMID: 17000973.' },
  { num: 35, text: 'Friedman BW, Bender B, Davitt M, et al. A randomized trial of diphenhydramine as prophylaxis against metoclopramide-induced akathisia in nauseated emergency department patients. Ann Emerg Med. 2009;53(3):379-385. doi:10.1016/j.annemergmed.2008.08.003. PMID: 18814935. [CORRECTED 2026-07-31: the PMID previously recorded here (18814936) belongs to a different article ("Letters, libel, and the law," Ann Emerg Med. 2009;53(3):354-7). The correct PMID for this trial is 18814935.]' },
  { num: 36, text: 'Freeman R, Wieling W, Axelrod FB, et al. Consensus statement on the definition of orthostatic hypotension, neurally mediated syncope and the postural tachycardia syndrome. Clin Auton Res. 2011;21(2):69-72. doi:10.1007/s10286-011-0119-5. PMID: 21431947. [Source of the consensus orthostatic hypotension threshold (sustained fall of >=20 mmHg systolic or >=10 mmHg diastolic within 3 minutes of standing) and of the POTS heart-rate criterion.]' },
  { num: 37, text: 'Kleindorfer DO, Towfighi A, Chaturvedi S, et al. 2021 Guideline for the Prevention of Stroke in Patients With Stroke and Transient Ischemic Attack: A Guideline From the American Heart Association/American Stroke Association. Stroke. 2021;52(7):e364-e467. doi:10.1161/STR.0000000000000375. PMID: 34024117. [Basis for secondary-prevention antiplatelet and statin recommendations after TIA/minor stroke, including short-course dual antiplatelet therapy in minor stroke/high-risk TIA.]' },
  { num: 38, text: 'Orr SL, Friedman BW, Christie S, et al. Management of Adults With Acute Migraine in the Emergency Department: The American Headache Society Evidence Assessment of Parenteral Pharmacotherapies. Headache. 2016;56(6):911-940. doi:10.1111/head.12835. PMID: 27300483. [Evidence assessment underlying parenteral antidopaminergic and adjunct dosing for acute migraine in the ED. Note: this assessment addresses acute MIGRAINE; there is no dedicated ED pharmacotherapy trial base for vestibular migraine, which is itself an evidence limitation.]' },
  { num: 39, text: 'Alashram AR. Effectiveness of Brandt-Daroff exercises in the treatment of benign paroxysmal positional vertigo: a systematic review of randomized controlled trials. Eur Arch Otorhinolaryngol. 2024;281(7):3371-3384. doi:10.1007/s00405-024-08502-6. PMID: 38341824. [Indexed evidence base for home Brandt-Daroff exercises as a second-line/adjunct option after canalith repositioning.]' },
  { num: 40, text: 'Newman-Toker DE, Moy E, Valente E, Coffey R, Hines AL. Missed diagnosis of stroke in the emergency department: a cross-sectional analysis of a large population-based sample. Diagnosis (Berl). 2014;1(2):155-166. doi:10.1515/dx-2013-0038. PMID: 28344918. [Population-based analysis of stroke initially discharged from the ED with a benign diagnosis; the source for the young-patient and dizziness/headache-presentation misdiagnosis signal.]' },
  { num: 41, text: 'Meclizine hydrochloride tablet — FDA prescribing information (Structured Product Label). DailyMed, U.S. National Library of Medicine. SETID: dab43efd-bec6-472f-b13a-1c043914dcd1. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=dab43efd-bec6-472f-b13a-1c043914dcd1 [Machine-readable label source for meclizine dosing and labelled indication. Cited alongside ref 32, which recommends AGAINST routine vestibular suppressants in BPPV.]' },
];

export const VERTIGO_CRITICAL_ACTIONS = [
  { text: 'Screen for central features (Deadly D\'s + red flags) BEFORE performing HINTS', nodeId: 'vert-central-screen' },
  { text: 'HINTS is only valid in patients with continuous vertigo AND spontaneous nystagmus — do NOT use on BPPV or episodic vertigo', nodeId: 'vert-hints-check' },
  { text: 'Normal HIT (head impulse test) in an AVS patient is WORRISOME for stroke — counterintuitive rule', nodeId: 'vert-hints-hit' },
  { text: 'A negative CT head does NOT rule out posterior circulation stroke — CT is only ~42% sensitive for acute ischemic stroke and worse in the posterior fossa', nodeId: 'vert-stroke-imaging' },
  { text: 'MRI-DWI misses 12-20% of posterior circulation strokes in the first 24-48 hours, and ~53% of strokes <=10mm — repeat at 48-72h if clinical suspicion remains', nodeId: 'vert-stroke-disposition' },
  { text: 'HINTS sensitivity depends on the examiner: 96.7% for trained specialists but only 83% (spec 44%) for untrained emergency physicians — a peripheral HINTS in untrained hands is not a rule-out', nodeId: 'vert-hints-check' },
  { text: 'ABCD2 is NOT a rule-out in dizziness — only 61.1% sensitive at a >=4 threshold, missing 28.9% of strokes in patients under 60', nodeId: 'vert-tia-workup' },
  { text: 'AAO-HNS 2017 recommends AGAINST routine vestibular suppressants for BPPV — Epley is the treatment, meclizine is not a substitute', nodeId: 'vert-posterior-bppv' },
  { text: 'Vestibular suppressants must be limited to 48-72 hours — longer use delays central compensation', nodeId: 'vert-med-principles' },
  { text: 'Remove visual fixation when assessing nystagmus (Frenzel goggles, ophthalmoscope trick, or paper trick)', nodeId: 'vert-hints-nystagmus' },
  { text: 'New unilateral hearing loss with vertigo = AICA stroke until proven otherwise (HINTS+)', nodeId: 'vert-hints-hearing' },
];
