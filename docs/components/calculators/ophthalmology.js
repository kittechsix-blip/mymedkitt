// ---------------------------------------------------------------------------
// AACG IOP Assessment Calculator
// ---------------------------------------------------------------------------
export const AACG_IOP_CALCULATOR = {
    id: 'aacg-iop',
    title: 'IOP Assessment',
    subtitle: 'Acute Angle-Closure Glaucoma',
    description: 'Interpret IOP measurements and guide treatment urgency.',
    fields: [
        {
            name: 'iop',
            label: 'IOP (mmHg)',
            type: 'number',
            points: 0,
            description: 'Measured by tonometry. Enter 99 if palpation only.',
        },
        {
            name: 'palpation',
            label: 'Globe Palpation',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Normal (soft, symmetric)', points: 0 },
                { label: 'Firm (harder than contralateral)', points: 1 },
                { label: 'Rock hard', points: 2 },
            ],
        },
        { name: 'midDilated', label: 'Fixed mid-dilated pupil (4-6mm)', type: 'toggle', points: 0 },
        { name: 'cornealEdema', label: 'Corneal edema/haze', type: 'toggle', points: 0 },
        { name: 'halos', label: 'Halos around lights', type: 'toggle', points: 0 },
        { name: 'pain', label: 'Severe eye pain', type: 'toggle', points: 0 },
        { name: 'nv', label: 'Nausea/vomiting', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'EB Medicine. Ophthalmic Emergencies. 2024.',
        'UpToDate. Acute angle-closure glaucoma. 2024.',
    ],
    computeResult: (values) => {
        const iop = values.iop || 0;
        const palpation = values.palpation || 0;
        const midDilated = values.midDilated || 0;
        const cornealEdema = values.cornealEdema || 0;
        const halos = values.halos || 0;
        const pain = values.pain || 0;
        const nv = values.nv || 0;
        const clinicalScore = midDilated + cornealEdema + halos + pain + nv;
        // IOP-based assessment
        if (iop >= 40 || palpation === 2) {
            return {
                value: 'CRISIS',
                label: 'Acute Angle-Closure Crisis',
                description: `**⛔ IOP ${iop >= 40 ? iop + ' mmHg' : 'Rock hard globe'} — EMERGENT TREATMENT**

**Immediate Actions:**
1. Position patient SUPINE
2. Call ophthalmology STAT
3. Begin treatment cascade

**Phase 1 — Reduce Aqueous Production:**
• Acetazolamide 500mg IV
• Timolol 0.5% 1 drop q15min × 3
• Brimonidine 0.15% 1 drop q15min × 3

**Phase 2 — If IOP still elevated:**
• Mannitol 1-2 g/kg IV over 20 min

**Phase 3 — Once IOP <40:**
• Pilocarpine 2% 1 drop q15min × 2

**Do NOT delay treatment for ophthalmology consult.**`,
                colorVar: '--color-danger',
            };
        }
        if (iop >= 22 && iop < 40) {
            return {
                value: 'ELEVATED',
                label: 'Elevated IOP — Subacute',
                description: `**IOP ${iop} mmHg — Elevated but not crisis**

**May be subacute or intermittent angle closure.**

**Management:**
• Timolol 0.5% 1 drop BID
• Brimonidine 0.15% 1 drop TID
• Acetazolamide 250mg PO
• Monitor closely for progression

**Urgent ophthalmology consult** (not emergent)

**Escalate to full treatment cascade if:**
• IOP rises to ≥40 mmHg
• Symptoms worsen
• Corneal edema develops`,
                colorVar: '--color-warning',
            };
        }
        if (palpation === 1 || clinicalScore >= 3) {
            return {
                value: 'SUSPICIOUS',
                label: 'Clinical Features Concerning',
                description: `**IOP ${iop} mmHg but clinical features present**

**Concerning findings:**
${midDilated ? '• Fixed mid-dilated pupil\n' : ''}${cornealEdema ? '• Corneal edema\n' : ''}${halos ? '• Halos around lights\n' : ''}${pain ? '• Severe eye pain\n' : ''}${nv ? '• Nausea/vomiting\n' : ''}${palpation === 1 ? '• Firm globe on palpation\n' : ''}

**Consider:**
• Repeat IOP measurement (may have spontaneously reduced)
• Gonioscopy if available
• Ophthalmology consult
• Monitor closely for recurrence

**Intermittent angle closure** can present with normal IOP between episodes.`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'NORMAL',
            label: 'IOP Normal',
            description: `**IOP ${iop} mmHg — Within normal range**

Normal IOP: 10-21 mmHg

**If clinical suspicion for AACG:**
• May be between episodes (intermittent)
• Repeat exam and IOP
• Consider other diagnoses

**If low clinical suspicion:**
• Unlikely AACG
• Consider alternative diagnoses:
  - Migraine
  - Iritis/uveitis
  - Conjunctivitis
  - Keratitis`,
            colorVar: '--color-primary',
        };
    },
};
// ---------------------------------------------------------------------------
// AACG Treatment Cascade Calculator
// ---------------------------------------------------------------------------
export const AACG_TREATMENT_CALCULATOR = {
    id: 'aacg-treatment',
    title: 'Treatment Cascade',
    subtitle: 'AACG Medical Management',
    description: 'Step-by-step IOP-lowering treatment protocol.',
    fields: [
        {
            name: 'currentIOP',
            label: 'Current IOP (mmHg)',
            type: 'number',
            points: 0,
        },
        {
            name: 'phase',
            label: 'Treatment Phase',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Initial — Starting treatment', points: 1 },
                { label: 'Phase 2 — After topicals + acetazolamide', points: 2 },
                { label: 'Phase 3 — After osmotics', points: 3 },
                { label: 'Controlled — IOP <35', points: 4 },
            ],
        },
        { name: 'chf', label: 'CHF or volume overload', type: 'toggle', points: 0 },
        { name: 'asthma', label: 'Asthma / severe COPD', type: 'toggle', points: 0 },
        { name: 'renal', label: 'Renal impairment', type: 'toggle', points: 0 },
        { name: 'sulfa', label: 'Sulfa allergy', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'EB Medicine. Ophthalmic Emergencies. 2024.',
        'REBEL EM. AACG Core Cast. 2023.',
    ],
    computeResult: (values) => {
        const iop = values.currentIOP || 50;
        const phase = values.phase || 1;
        const chf = values.chf || 0;
        const asthma = values.asthma || 0;
        const renal = values.renal || 0;
        const sulfa = values.sulfa || 0;
        if (phase === 4 || iop < 35) {
            return {
                value: 'CONTROLLED',
                label: 'IOP Controlled',
                description: `**IOP ${iop} mmHg — Initial control achieved**

**Maintenance Therapy:**
• Timolol 0.5% BID${asthma ? ' ⚠️ Use with caution (asthma)' : ''}${chf ? ' ⚠️ Use cautiously if decompensated CHF (systemic beta-blockade)' : ''}
• Brimonidine 0.15% TID
• Prednisolone 1% q1-4h
• Acetazolamide 250mg PO q6h${sulfa ? ' ⚠️ Sulfa allergy — use with caution or omit' : ''}${renal ? ' ⚠️ Renal impairment — reduce dose (avoid if GFR <10 / dialysis), monitor electrolytes + bicarbonate' : ''}

**Fellow Eye Prophylaxis:**
• Pilocarpine 2% 1 drop × 1

**Next Steps:**
• Continue monitoring q1-2h
• Ophthalmology for laser iridotomy
• Usually within 24-48 hours

**Disposition:**
• Admit if required osmotics
• May observe/discharge if on drops only with 24h follow-up`,
                colorVar: '--color-primary',
            };
        }
        if (phase === 1) {
            let meds = `**PHASE 1 — Reduce Aqueous Production:**

| Drug | Dose | Route | Frequency |
|------|------|-------|-----------|
| **Acetazolamide** | 500mg | IV (or PO) | Once |
| **Timolol 0.5%** | 1 drop | Topical | q15min × 3 |
| **Brimonidine 0.15%** | 1 drop | Topical | q15min × 3 |`;
            if (sulfa)
                meds += '\n\n⚠️ **Sulfa allergy:** Acetazolamide cross-reactivity rare but monitor.';
            if (asthma)
                meds += '\n\n⚠️ **Asthma/COPD:** Use timolol with caution. Consider brimonidine only.';
            if (renal)
                meds += '\n\n⚠️ **Renal impairment:** Acetazolamide is renally cleared. AVOID if GFR <10 mL/min or on dialysis (true contraindication — risk of metabolic acidosis/accumulation). For GFR 10-30 reduce dose ~75%, GFR 30-50 reduce ~50%; monitor electrolytes + bicarbonate. Topical timolol/brimonidine and osmotics carry the IOP-lowering load instead.';
            if (chf)
                meds += '\n\n⚠️ **CHF / volume overload:** Acetazolamide itself is acceptable (not contraindicated), but anticipate Phase 2 — give osmotics as glycerol PO, NOT IV mannitol, to avoid precipitating pulmonary edema. Use timolol cautiously if decompensated.';
            meds += `\n\n**Also:**
• Position SUPINE
• Antiemetics (ondansetron 4-8mg IV)
• IV access

**Recheck IOP in 30-60 minutes.**
If IOP still ≥40 → proceed to Phase 2 (osmotics).`;
            return {
                value: 'PHASE 1',
                label: 'Initial Treatment',
                description: meds,
                colorVar: '--color-warning',
            };
        }
        if (phase === 2) {
            let osmotics = `**PHASE 2 — Osmotic Agents:**

**IOP still elevated after topicals + acetazolamide.**`;
            if (chf || renal) {
                osmotics += `\n\n⚠️ **Caution: CHF/renal impairment**
Use glycerol PO if possible:
• Glycerol 1 mL/kg PO (mix with cold juice)`;
            }
            else {
                osmotics += `\n\n**Mannitol 20%:**
• Dose: 1-2 g/kg IV over 20-30 min
• Example: 70kg → 70-140g (350-700 mL of 20%)

**Alternative (if can take PO):**
• Glycerol 1 mL/kg PO`;
            }
            osmotics += `\n\n**Monitoring:**
• Urine output (Foley if large volume)
• Electrolytes

**Recheck IOP in 30-60 minutes.**
If IOP <40 → give pilocarpine.`;
            return {
                value: 'PHASE 2',
                label: 'Osmotic Agents',
                description: osmotics,
                colorVar: '--color-warning',
            };
        }
        if (phase === 3) {
            return {
                value: 'PILOCARPINE',
                label: 'Ready for Pilocarpine',
                description: `**PHASE 3 — Pilocarpine (IOP ${iop} mmHg):**

${iop < 40 ? '✅ IOP <40 — Pilocarpine can be effective' : '⚠️ IOP still ≥40 — pilocarpine may not work (ischemic iris)'}

**Pilocarpine 2% (or 4%):**
• 1 drop to affected eye
• Repeat in 15 minutes × 2 doses

**Mechanism:**
• Constricts pupil (miosis)
• Pulls iris away from angle
• Opens drainage

**Fellow Eye:**
• Pilocarpine 2% 1 drop × 1 (prophylaxis)

**If IOP remains elevated after pilocarpine:**
• Consult ophthalmology for paracentesis
• Refractory AACG — may need emergent iridotomy/surgery`,
                colorVar: iop < 40 ? '--color-primary' : '--color-warning',
            };
        }
        return {
            value: 'ASSESS',
            label: 'Assess Phase',
            description: 'Select current treatment phase.',
            colorVar: '--color-primary',
        };
    },
};
// ---------------------------------------------------------------------------
// AACG Precipitating Medications Calculator
// ---------------------------------------------------------------------------
export const AACG_MEDS_CALCULATOR = {
    id: 'aacg-meds',
    title: 'Precipitating Meds',
    subtitle: 'Drug-Induced Angle Closure',
    description: 'Identify medications that can trigger AACG.',
    fields: [
        { name: 'bilateral', label: 'Bilateral presentation', type: 'toggle', points: 0 },
        { name: 'topiramate', label: 'Taking topiramate', type: 'toggle', points: 0 },
        { name: 'sulfa', label: 'Started sulfa drug (HCTZ, TMP-SMX) in past 2 weeks', type: 'toggle', points: 0 },
        { name: 'anticholinergic', label: 'Taking anticholinergic (atropine, scopolamine, ipratropium)', type: 'toggle', points: 0 },
        { name: 'antihistamine', label: 'Taking antihistamine (diphenhydramine, hydroxyzine)', type: 'toggle', points: 0 },
        { name: 'decongestant', label: 'Using decongestant (pseudoephedrine, phenylephrine)', type: 'toggle', points: 0 },
        { name: 'tca', label: 'Taking TCA or SSRI/SNRI', type: 'toggle', points: 0 },
        { name: 'mydriatic', label: 'Recent eye dilation (tropicamide, cyclopentolate)', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'Drug-Induced Acute Angle Closure Glaucoma Review. J Curr Glaucoma Pract. 2015.',
        'UpToDate. Acute angle-closure glaucoma. 2024.',
    ],
    computeResult: (values) => {
        const bilateral = values.bilateral || 0;
        const topiramate = values.topiramate || 0;
        const sulfa = values.sulfa || 0;
        const anticholinergic = values.anticholinergic || 0;
        const antihistamine = values.antihistamine || 0;
        const decongestant = values.decongestant || 0;
        const tca = values.tca || 0;
        const mydriatic = values.mydriatic || 0;
        if (topiramate || (bilateral && sulfa)) {
            return {
                value: 'CILIARY EFFUSION',
                label: 'Non-Pupillary Block Mechanism',
                description: `**⚠️ TOPIRAMATE/SULFA-INDUCED AACG**

**Different mechanism — ciliary body effusion (NOT pupillary block)**

**Key Features:**
• Bilateral presentation
• Myopic shift (up to -17 diopters)
• Occurs 1-2 weeks after starting drug

**CRITICAL DIFFERENCES IN MANAGEMENT:**

**❌ Iridotomy NOT effective** (wrong mechanism)

**✅ Correct management:**
1. **STOP THE OFFENDING DRUG** (coordinate with prescriber)
2. **Cycloplegics (atropine)** — OPPOSITE of standard AACG!
3. IOP-lowering agents (acetazolamide, timolol, brimonidine)
4. Topical steroids

**Drugs implicated:**
${topiramate ? '• **Topiramate** (most common)\n' : ''}${sulfa ? '• Sulfonamide (HCTZ, TMP-SMX, acetazolamide)\n' : ''}

**Prognosis:** Usually resolves within days of stopping drug.`,
                colorVar: '--color-danger',
            };
        }
        const triggers = [];
        if (anticholinergic)
            triggers.push('Anticholinergic');
        if (antihistamine)
            triggers.push('Antihistamine');
        if (decongestant)
            triggers.push('Decongestant/sympathomimetic');
        if (tca)
            triggers.push('TCA/SSRI/SNRI');
        if (mydriatic)
            triggers.push('Mydriatic eye drops');
        if (triggers.length > 0) {
            return {
                value: 'PUPILLARY BLOCK',
                label: 'Drug-Induced Pupillary Block',
                description: `**Medication(s) may have precipitated AACG:**

${triggers.map(t => `• ${t}`).join('\n')}

**Mechanism:** These drugs cause mydriasis (pupil dilation) which can trigger pupillary block in susceptible patients.

**Management:**
• **Standard AACG treatment cascade applies**
• Discontinue offending agent if possible
• Pilocarpine to constrict pupil (once IOP <40)
• Laser iridotomy is definitive treatment

**Prevention:**
• Patient should avoid these drug classes in future
• Alert all providers to AACG history
• MedicAlert bracelet recommended

**Common OTC culprits:**
• Benadryl (diphenhydramine)
• Sudafed (pseudoephedrine)
• Afrin (oxymetazoline)`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'NO TRIGGER',
            label: 'No Drug Trigger Identified',
            description: `**No obvious medication trigger identified.**

**AACG can occur spontaneously** in patients with anatomic risk factors:
• Shallow anterior chamber
• Hyperopia
• Age >50
• Asian ethnicity
• Family history

**Still ask about:**
• OTC medications (antihistamines, decongestants)
• Recent eye exams (mydriatic drops)
• Herbal supplements

**Prevention counseling:**
• Avoid anticholinergics, sympathomimetics
• Alert providers to AACG history
• Prophylactic iridotomy to fellow eye`,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// Chemical Eye Burn — pH Monitor Calculator
// -------------------------------------------------------------------
export const CHEMBURN_PH_CALCULATOR = {
    id: 'chemburn-ph',
    title: 'pH Monitor',
    subtitle: 'Chemical Eye Burn Irrigation',
    description: 'Track pH during irrigation for chemical eye burns. Target pH 7.0-7.4, must be stable for 30 minutes.',
    fields: [
        {
            name: 'agent',
            label: 'Agent Type',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Alkali (drain cleaner, cement, ammonia)', points: 1 },
                { label: 'Acid (battery, pool chemicals)', points: 2 },
                { label: 'Hydrofluoric acid', points: 1 },
                { label: 'Unknown', points: 1 },
            ],
        },
        {
            name: 'initial-ph',
            label: 'Initial pH (before irrigation)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not checked', points: 0 },
                { label: '< 4.0 (severe acid)', points: 10 },
                { label: '4.0-5.5 (acidic)', points: 5 },
                { label: '5.5-7.0 (mildly acidic)', points: 2 },
                { label: '7.0-7.5 (normal)', points: 0 },
                { label: '7.5-9.0 (mildly alkaline)', points: 2 },
                { label: '9.0-11.0 (alkaline)', points: 5 },
                { label: '> 11.0 (severe alkali)', points: 10 },
            ],
        },
        {
            name: 'current-ph',
            label: 'Current pH (after irrigation pause)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not checked yet', points: 0 },
                { label: '< 6.5', points: 10 },
                { label: '6.5-6.9', points: 5 },
                { label: '7.0-7.4 (target)', points: 0 },
                { label: '7.5-8.0', points: 2 },
                { label: '> 8.0', points: 5 },
            ],
        },
        { name: 'waited', label: 'Waited 5-10 min after stopping irrigation', type: 'toggle', points: 0 },
        { name: 'stable', label: 'pH stable on recheck (30 min later)', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'Target pH 7.0-7.4. Must be stable for 30 minutes before stopping irrigation.',
    citations: [
        'AAO EyeNet. Treating Acute Chemical Injuries of the Cornea. 2023.',
        'StatPearls. Ocular Burns. 2024.',
    ],
    computeResult: (values) => {
        const agent = values['agent'] || 0;
        const currentPh = values['current-ph'] || 0;
        const waited = values['waited'] || 0;
        const stable = values['stable'] || 0;
        const isAlkali = agent === 1;
        if (currentPh === 0) {
            return {
                value: 'CHECK pH',
                label: 'pH Not Yet Checked',
                description: `**Check pH after irrigation pause:**

1. STOP irrigation
2. Wait **5-10 minutes** (allows chemical release from tissues)
3. Touch litmus paper to **inferior fornix** (NOT cornea)
4. Read pH using narrow-range paper (5.0-8.0)

**Target:** 7.0-7.4

${isAlkali ? '⚠️ **Alkali exposure** — may need 30+ min to 2+ hours irrigation' : ''}`,
                colorVar: '--color-warning',
            };
        }
        if (!waited) {
            return {
                value: 'WAIT',
                label: 'Wait Before Checking',
                description: `**Must wait 5-10 minutes after stopping irrigation.**

Chemical may still be releasing from tissues ("reservoir effect").

If you check immediately after stopping irrigation, pH may falsely appear normal.

**Protocol:**
1. Stop irrigation
2. Wait 5-10 minutes
3. Check pH in inferior fornix
4. If normal, recheck in 30 minutes to confirm stability`,
                colorVar: '--color-warning',
            };
        }
        // pH not in target range
        if (currentPh !== 0 && (currentPh === 10 || currentPh === 5 || currentPh === 2)) {
            return {
                value: 'CONTINUE',
                label: 'Continue Irrigation',
                description: `**pH not normalized — continue irrigation.**

**Current status:** pH still abnormal

**Actions:**
1. Resume irrigation for 15-30 more minutes
2. Re-sweep fornices for retained particles
3. Ensure adequate flow rate
4. Recheck pH after 5-10 min pause

${isAlkali ? '⚠️ **Alkali burns may require 2+ hours of irrigation.**' : ''}

**If pH keeps rising after stopping:**
Chemical still present — keep irrigating.

**Refractory pH:**
• May indicate deep penetration (severe alkali)
• May indicate retained particulate
• Consult ophthalmology`,
                colorVar: '--color-danger',
            };
        }
        // pH in target range (currentPh === 0 points = 7.0-7.4)
        if (!stable) {
            return {
                value: 'RECHECK',
                label: 'Confirm Stability',
                description: `**pH appears normalized (7.0-7.4).**

**CRITICAL: Must confirm stability.**

1. Wait 30 minutes
2. Recheck pH
3. If pH remains 7.0-7.4 → proceed to exam
4. If pH rises → resume irrigation

**Why stability matters:**
Chemical can continue releasing from deep tissues.
"Reservoir effect" causes delayed pH rise.

**Do NOT stop monitoring until 2 consecutive normal readings 30 min apart.**`,
                colorVar: '--color-warning',
            };
        }
        // pH normalized AND stable
        return {
            value: 'NORMALIZED',
            label: 'pH Stable — Proceed to Exam',
            description: `**pH normalized and stable.**

✅ pH 7.0-7.4
✅ Stable on 30-minute recheck

**Now perform complete eye exam:**
1. Visual acuity
2. Fluorescein staining
3. Limbal ischemia (clock hours)
4. Corneal clarity
5. Anterior chamber
6. IOP

**Grade injury using Roper-Hall or Dua classification.**`,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// Chemical Eye Burn — Roper-Hall Grading Calculator
// -------------------------------------------------------------------
export const CHEMBURN_GRADE_CALCULATOR = {
    id: 'chemburn-grade',
    title: 'Roper-Hall Grading',
    subtitle: 'Chemical Eye Burn Severity',
    description: 'Grade chemical eye burn severity using corneal clarity and limbal ischemia.',
    fields: [
        {
            name: 'cornea',
            label: 'Corneal Findings',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Clear cornea, epithelial damage only', points: 1 },
                { label: 'Hazy cornea, iris details visible', points: 2 },
                { label: 'Total epithelial loss, stromal haze, iris obscured', points: 3 },
                { label: 'Opaque cornea, cannot see iris/pupil', points: 4 },
            ],
        },
        {
            name: 'limbus',
            label: 'Limbal Ischemia (clock hours)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None (0 hours)', points: 0 },
                { label: '< 3 hours (<25%)', points: 1 },
                { label: '3-4 hours (25-33%)', points: 2 },
                { label: '4-6 hours (33-50%)', points: 3 },
                { label: '> 6 hours (>50%)', points: 4 },
            ],
        },
        {
            name: 'agent',
            label: 'Agent Type',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Acid', points: 0 },
                { label: 'Alkali', points: 1 },
                { label: 'Hydrofluoric acid', points: 1 },
                { label: 'Unknown', points: 1 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Limbal ischemia is the key prognostic indicator — more ischemia = worse prognosis.',
    citations: [
        'Roper-Hall MJ. Thermal and chemical burns. Trans Ophthalmol Soc UK. 1965;85:631-53.',
        'AAO EyeNet. Treating Acute Chemical Injuries of the Cornea. 2023.',
    ],
    computeResult: (values) => {
        const cornea = values['cornea'] || 0;
        const limbus = values['limbus'] || 0;
        const agent = values['agent'] || 0;
        if (cornea === 0) {
            return {
                value: '--',
                label: 'Select Findings Above',
                description: 'Select corneal and limbal findings to determine injury grade.',
                colorVar: '--color-text-muted',
            };
        }
        const isAlkali = agent === 1;
        // Grade I: Clear cornea, no ischemia
        if (cornea === 1 && limbus <= 1) {
            return {
                value: 'GRADE I',
                label: 'Excellent Prognosis',
                description: `**Grade I — Mild Injury**

| Finding | Status |
|---------|--------|
| Cornea | Clear, epithelial damage only |
| Limbal ischemia | None to minimal |
| Prognosis | **Excellent** |

**Treatment:**
• Cyclopentolate 1% TID
• Erythromycin ointment QID
• Prednisolone 1% QID × 7 days
• Preservative-free tears hourly
• Oral analgesics PRN

**Disposition:**
• May discharge home
• Ophthalmology follow-up 24-48 hours

**Expected course:**
• Epithelial healing in 1-3 days
• No long-term sequelae expected`,
                colorVar: '--color-primary',
            };
        }
        // Grade II: Hazy cornea, <1/3 ischemia
        if (cornea === 2 && limbus <= 2) {
            return {
                value: 'GRADE II',
                label: 'Good Prognosis',
                description: `**Grade II — Moderate Injury**

| Finding | Status |
|---------|--------|
| Cornea | Hazy, iris details visible |
| Limbal ischemia | <1/3 (33%) |
| Prognosis | **Good** |

**Treatment:**
• Atropine 1% or scopolamine daily-BID
• Fluoroquinolone drops QID
• Prednisolone 1% Q1-2H while awake
• **Ascorbate 10% drops Q1H + 2g PO QID**
• **Citrate 10% drops Q2H**
• Doxycycline 100mg PO BID
• Preservative-free tears Q1-2H

**Disposition:**
• Consider admission if significant ischemia
• Otherwise: discharge with 24h mandatory follow-up

${isAlkali ? '⚠️ **Alkali burn** — closer monitoring needed.' : ''}`,
                colorVar: '--color-warning',
            };
        }
        // Grade III: Stromal haze, 1/3-1/2 ischemia
        if ((cornea === 3 || (cornea === 2 && limbus === 3)) && limbus <= 3) {
            return {
                value: 'GRADE III',
                label: 'Guarded Prognosis',
                description: `**Grade III — Severe Injury**

| Finding | Status |
|---------|--------|
| Cornea | Total epithelial loss, stromal haze |
| Limbal ischemia | 1/3-1/2 (33-50%) |
| Prognosis | **Guarded** |

**Treatment — Intensive Regimen:**
• Prednisolone 1% **Q1H around the clock** (days 0-10)
• **TAPER steroids by day 10-14** (corneal melting risk)
• Ascorbate 10% drops Q1H + 2g PO QID
• Citrate 10% drops Q1H
• Fluoroquinolone QID
• Atropine 1% daily
• Doxycycline 100mg PO BID
• Preservative-free tears Q1-2H

**Disposition:**
• **ADMIT** for hourly medications
• Ophthalmology consultation STAT
• Consider amniotic membrane transplant

⚠️ **Risk of limbal stem cell deficiency (LSCD)**`,
                colorVar: '--color-danger',
            };
        }
        // Grade IV: Opaque cornea, >1/2 ischemia
        return {
            value: 'GRADE IV',
            label: 'Poor Prognosis',
            description: `**Grade IV — Severe Injury**

| Finding | Status |
|---------|--------|
| Cornea | **Opaque**, cannot see iris/pupil |
| Limbal ischemia | **>1/2 (>50%)** |
| Prognosis | **Poor** |

**Critical points:**
• High risk of corneal perforation
• Limbal stem cell deficiency likely
• May require multiple surgeries

**Treatment — Maximum Intensity:**
• Prednisolone 1% Q1H around the clock
• **TAPER steroids by day 10-14**
• All Grade III medications
• **Amniotic membrane transplant likely needed**
• Consider autologous serum tears

**Disposition:**
• **ADMIT — mandatory**
• Ophthalmology at bedside STAT
• May need OR for debridement/AMT

**Long-term:**
• Limbal stem cell transplant
• Corneal transplant (after inflammation controlled)
• Multiple reconstructive procedures

⚠️ **Vision prognosis poor without aggressive intervention.**`,
            colorVar: '--color-danger',
        };
    },
};
// -------------------------------------------------------------------
// Chemical Eye Burn — Treatment Protocol Calculator
// -------------------------------------------------------------------
export const CHEMBURN_TREATMENT_CALCULATOR = {
    id: 'chemburn-treatment',
    title: 'Treatment Protocol',
    subtitle: 'Chemical Eye Burn Medications',
    description: 'Treatment protocol based on injury grade and timing.',
    fields: [
        {
            name: 'grade',
            label: 'Injury Grade (Roper-Hall)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Grade I (clear cornea, no ischemia)', points: 1 },
                { label: 'Grade II (hazy, <1/3 ischemia)', points: 2 },
                { label: 'Grade III (stromal haze, 1/3-1/2 ischemia)', points: 3 },
                { label: 'Grade IV (opaque, >1/2 ischemia)', points: 4 },
            ],
        },
        {
            name: 'day',
            label: 'Day Since Injury',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Day 0-7 (acute phase)', points: 0 },
                { label: 'Day 8-10 (transition)', points: 1 },
                { label: 'Day 11-14 (taper phase)', points: 2 },
                { label: 'Day 15+ (late phase)', points: 3 },
            ],
        },
        { name: 'iop-elevated', label: 'IOP elevated', type: 'toggle', points: 0 },
        { name: 'epithelial-defect', label: 'Persistent epithelial defect', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'CRITICAL: Taper steroids by day 10-14 to prevent corneal melting.',
    citations: [
        'AAO EyeNet. Treating Acute Chemical Injuries of the Cornea. 2023.',
        'OpenEvidence. Chemical Eye Injury ED Management. 2024.',
    ],
    computeResult: (values) => {
        const grade = values['grade'] || 0;
        const day = values['day'] || 0;
        const iopElevated = values['iop-elevated'] || 0;
        const epithelialDefect = values['epithelial-defect'] || 0;
        if (grade === 0) {
            return {
                value: '--',
                label: 'Select Grade Above',
                description: 'Select injury grade to see treatment protocol.',
                colorVar: '--color-text-muted',
            };
        }
        // Late phase warning
        if (day === 3) {
            let protocol = `**Day 15+ — Late Phase Treatment**

⚠️ **AVOID or minimize steroids** (corneal melting risk)

**If anti-inflammatory needed:**
• Medroxyprogesterone drops (steroid alternative)
• Very low-dose prednisolone if must use

**Continue:**
• Preservative-free tears Q1-2H
• Fluoroquinolone if epithelial defect present
• Vitamin C 2g PO QID (ongoing)
• Doxycycline 100mg PO BID

**If persistent epithelial defect:**
• Amniotic membrane transplant
• Prokera device
• Bandage contact lens
• Autologous serum tears`;
            if (epithelialDefect) {
                protocol += `\n\n⚠️ **Persistent epithelial defect present:**
Consider surgical options (AMT, tarsorrhaphy)`;
            }
            return {
                value: 'LATE PHASE',
                label: 'Minimize Steroids',
                description: protocol,
                colorVar: '--color-warning',
            };
        }
        // Transition/taper phase
        if (day >= 1) {
            return {
                value: 'TAPER',
                label: 'Steroid Taper Phase',
                description: `**Day ${day === 1 ? '8-10' : '11-14'} — ${day === 1 ? 'Begin Transition' : 'Active Taper'}**

⚠️ **CRITICAL: ${day === 2 ? 'TAPER STEROIDS NOW' : 'Prepare for steroid taper'}**

**Steroid Taper Protocol:**
• Day 8-10: Reduce frequency by 25-50%
• Day 11-14: Rapid taper to QID or less
• Day 14: Discontinue or switch to medroxyprogesterone

**Why taper matters:**
• Steroids inhibit collagen synthesis
• Damaged cornea + prolonged steroids = perforation risk
• After day 14, risks outweigh benefits

**Continue:**
• Ascorbate drops (supports collagen)
• Citrate drops (inhibits MMPs)
• Vitamin C PO
• Doxycycline
• Preservative-free tears
• Antibiotic if epithelial defect

**Ophthalmology should be managing by this phase.**`,
                colorVar: '--color-warning',
            };
        }
        // Acute phase (days 0-7)
        let protocol = '';
        if (grade === 1) {
            protocol = `**Grade I — Mild Injury (Days 0-7)**

| Medication | Dose | Frequency |
|------------|------|-----------|
| **Cyclopentolate 1%** | 1 drop | TID |
| **Erythromycin oint** | Ribbon | QID |
| **Prednisolone 1%** | 1 drop | QID |
| **PF tears** | 1 drop | Q1-2H PRN |

**Oral:** Analgesics PRN

**Duration:** 7 days, then reassess

**Follow-up:** 24-48 hours`;
        }
        else if (grade === 2) {
            protocol = `**Grade II — Moderate Injury (Days 0-7)**

| Medication | Dose | Frequency |
|------------|------|-----------|
| **Atropine 1%** | 1 drop | Daily-BID |
| **Moxifloxacin** | 1 drop | QID |
| **Prednisolone 1%** | 1 drop | Q1-2H while awake |
| **Ascorbate 10%** | 1 drop | Q1H while awake |
| **Citrate 10%** | 1 drop | Q2H |
| **PF tears** | 1 drop | Q1-2H |

**Oral:**
• Vitamin C 2g QID
• Doxycycline 100mg BID`;
        }
        else {
            protocol = `**Grade ${grade === 3 ? 'III' : 'IV'} — Severe Injury (Days 0-7)**

| Medication | Dose | Frequency |
|------------|------|-----------|
| **Atropine 1%** | 1 drop | Daily |
| **Moxifloxacin** | 1 drop | QID |
| **Prednisolone 1%** | 1 drop | **Q1H AROUND THE CLOCK** |
| **Ascorbate 10%** | 1 drop | Q1H while awake |
| **Citrate 10%** | 1 drop | Q1H while awake |
| **PF tears** | 1 drop | Q1-2H |

**Oral:**
• Vitamin C 2g QID
• Doxycycline 100mg BID

**Consider:**
• Amniotic membrane transplant (AMT)
• Prokera device
• Bandage contact lens
• Autologous serum tears

⚠️ **ADMIT for hourly medications**
⚠️ **Begin steroid taper by day 10**`;
        }
        if (iopElevated) {
            protocol += `\n\n**IOP Management:**
• Timolol 0.5% BID
• ± Brimonidine 0.15% TID
• ± Acetazolamide 250mg PO q6h`;
        }
        return {
            value: `GRADE ${grade === 1 ? 'I' : grade === 2 ? 'II' : grade === 3 ? 'III' : 'IV'}`,
            label: `Acute Phase (Days 0-7)`,
            description: protocol,
            colorVar: grade >= 3 ? '--color-danger' : grade === 2 ? '--color-warning' : '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// Orbital Cellulitis — Chandler Classification Calculator
// -------------------------------------------------------------------
export const ORBITAL_CHANDLER_CALCULATOR = {
    id: 'orbital-chandler',
    title: 'Chandler Classification',
    subtitle: 'Orbital Infection Staging',
    description: 'Classify orbital infections using the Chandler staging system (I-V) based on clinical and imaging findings.',
    fields: [
        {
            name: 'proptosis',
            label: 'Proptosis present',
            type: 'toggle',
            points: 0,
        },
        {
            name: 'ophthalmoplegia',
            label: 'Ophthalmoplegia (restricted EOM)',
            type: 'toggle',
            points: 0,
        },
        {
            name: 'vision-loss',
            label: 'Vision loss or APD',
            type: 'toggle',
            points: 0,
        },
        {
            name: 'eom-pain',
            label: 'Pain with eye movement',
            type: 'toggle',
            points: 0,
        },
        {
            name: 'chemosis',
            label: 'Chemosis present',
            type: 'toggle',
            points: 0,
        },
        {
            name: 'ct-abscess',
            label: 'CT: Abscess present',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'No CT yet / No abscess', points: 0 },
                { label: 'Subperiosteal abscess (medial wall)', points: 1 },
                { label: 'Intraconal/orbital abscess', points: 2 },
            ],
        },
        {
            name: 'bilateral',
            label: 'Bilateral involvement',
            type: 'toggle',
            points: 0,
        },
        {
            name: 'cn-palsy',
            label: 'Cranial nerve palsy (III, IV, or VI)',
            type: 'toggle',
            points: 0,
        },
    ],
    results: [],
    thresholdNote: 'Chandler I = preseptal, II-V = postseptal orbital involvement.',
    citations: [
        'Chandler JR, et al. The pathogenesis of orbital complications in acute sinusitis. Laryngoscope. 1970.',
        'StatPearls. Orbital Cellulitis. 2024.',
    ],
    computeResult: (values) => {
        const proptosis = values['proptosis'] || 0;
        const ophthalmoplegia = values['ophthalmoplegia'] || 0;
        const visionLoss = values['vision-loss'] || 0;
        const eomPain = values['eom-pain'] || 0;
        const chemosis = values['chemosis'] || 0;
        const ctAbscess = values['ct-abscess'] || 0;
        const bilateral = values['bilateral'] || 0;
        const cnPalsy = values['cn-palsy'] || 0;
        // Chandler V: Cavernous Sinus Thrombosis
        if (bilateral || (cnPalsy && (proptosis || ophthalmoplegia))) {
            return {
                value: 'CHANDLER V',
                label: 'Cavernous Sinus Thrombosis',
                description: `**⚠️ LIFE-THREATENING EMERGENCY ⚠️**

**Chandler V — Cavernous Sinus Thrombosis**

**Clinical Signs:**
• Bilateral involvement (pathognomonic)
• CN VI palsy (earliest) — limited abduction
• Complete ophthalmoplegia
• V1/V2 sensory loss
• Severe headache, high fever

**Mortality: 20-30%**

**Management:**
1. **ICU admission**
2. IV vancomycin + ceftriaxone + metronidazole
3. MRI/MRV for confirmation
4. Neurosurgery consultation
5. Consider anticoagulation

**Imaging:** MRI with MR venography is gold standard.`,
                colorVar: '--color-danger',
            };
        }
        // Chandler IV: Orbital Abscess
        if (ctAbscess === 2) {
            return {
                value: 'CHANDLER IV',
                label: 'Orbital Abscess',
                description: `**Chandler IV — Intraconal Orbital Abscess**

**CT Findings:**
• Ring-enhancing intraconal collection
• Marked proptosis
• Severe mass effect

**This is a SURGICAL EMERGENCY.**

**Management:**
1. Emergent ophthalmology + ENT
2. IV antibiotics (broad-spectrum)
3. **Surgical drainage indicated**
4. Neurosurgery if intracranial extension

**Complications:**
• Vision loss (optic nerve compression)
• Cavernous sinus thrombosis
• Intracranial extension`,
                colorVar: '--color-danger',
            };
        }
        // Chandler III: Subperiosteal Abscess
        if (ctAbscess === 1) {
            return {
                value: 'CHANDLER III',
                label: 'Subperiosteal Abscess',
                description: `**Chandler III — Subperiosteal Abscess**

**CT Findings:**
• Rim-enhancing lenticular collection
• Along medial wall (lamina papyracea)
• May contain gas

**Medical vs Surgical Decision:**

**May trial medical management if:**
• Age <9 years
• Small abscess (<0.5-1.0 mL)
• Medial location
• No vision compromise

**Surgery indicated if:**
• Vision deterioration/APD
• Abscess >1.0 mL
• Non-medial location
• No improvement 24-48h on IV abx
• Age >9 with large abscess

**Consult ophthalmology and ENT.**`,
                colorVar: '--color-danger',
            };
        }
        // Chandler II: Orbital Cellulitis
        const orbitalSigns = proptosis + ophthalmoplegia + visionLoss + eomPain + chemosis;
        if (orbitalSigns >= 1) {
            return {
                value: 'CHANDLER II',
                label: 'Orbital Cellulitis',
                description: `**Chandler II — Orbital Cellulitis (No Abscess)**

**Clinical Signs Present:**
${proptosis ? '• Proptosis\n' : ''}${ophthalmoplegia ? '• Ophthalmoplegia\n' : ''}${visionLoss ? '• Vision loss/APD\n' : ''}${eomPain ? '• Pain with eye movement\n' : ''}${chemosis ? '• Chemosis\n' : ''}
**CT shows:** Post-septal fat stranding, no discrete abscess

**Management:**
1. Admit to hospital
2. IV antibiotics (vanc + ceftriaxone ± metronidazole)
3. Ophthalmology + ENT consult
4. Serial exams q4-6h
5. Repeat CT if no improvement 48h

**Watch for progression to abscess.**`,
                colorVar: '--color-warning',
            };
        }
        // Chandler I: Preseptal
        return {
            value: 'CHANDLER I',
            label: 'Preseptal Cellulitis',
            description: `**Chandler I — Preseptal (Periorbital) Cellulitis**

**Clinical Signs:**
• Eyelid erythema and edema
• Warmth, tenderness
• **NO orbital signs** (normal vision, EOM, no proptosis)

**Location:** Anterior to orbital septum only

**Etiology:**
• Local skin trauma (insect bite, laceration)
• Upper respiratory infection
• Sinusitis (less common)

**Management:**
• May be outpatient if age >1, well-appearing
• Oral amoxicillin-clavulanate × 10 days
• Follow-up 24-48 hours
• Admit if age <1, toxic, failed outpatient

**Key Point:** Preseptal does NOT progress to orbital (septum = barrier).`,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// Orbital Cellulitis — Antibiotic Calculator
// -------------------------------------------------------------------
export const ORBITAL_ABX_CALCULATOR = {
    id: 'orbital-abx',
    title: 'Antibiotic Calculator',
    subtitle: 'Orbital Cellulitis IV Regimen',
    description: 'Calculate IV antibiotic dosing for orbital cellulitis based on age, weight, and clinical scenario.',
    fields: [
        {
            name: 'age',
            label: 'Patient Age',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Pediatric (<18 years)', points: 1 },
                { label: 'Adult (≥18 years)', points: 2 },
            ],
        },
        {
            name: 'weight',
            label: 'Weight (kg)',
            type: 'number',
            points: 0,
            unit: 'kg',
        },
        {
            name: 'source',
            label: 'Suspected Source',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Sinusitis (most common)', points: 0 },
                { label: 'Dental infection', points: 1 },
                { label: 'Trauma/skin wound', points: 2 },
                { label: 'Intracranial extension suspected', points: 3 },
            ],
        },
        { name: 'mrsa', label: 'MRSA risk factors', type: 'toggle', points: 0, description: 'Recent hospitalization, IVDU, prior MRSA' },
        { name: 'pcn-allergy', label: 'PCN allergy', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'Duration: 1-2 weeks IV until afebrile 48h, then oral step-down for total 3-4 weeks.',
    citations: [
        'EB Medicine. Pediatric Ophthalmologic Emergencies. 2024.',
        'StatPearls. Orbital Cellulitis. 2024.',
    ],
    computeResult: (values) => {
        const age = values['age'] || 0;
        const weight = values['weight'] || 0;
        const source = values['source'] || 0;
        const mrsa = values['mrsa'] || 0;
        const pcnAllergy = values['pcn-allergy'] || 0;
        if (age === 0 || weight === 0) {
            return {
                value: '--',
                label: 'Enter Age and Weight',
                description: 'Select patient age category and enter weight to calculate dosing.',
                colorVar: '--color-text-muted',
            };
        }
        const isPeds = age === 1;
        const needsAnaerobic = source === 1 || source === 3; // dental or intracranial
        const traumaSource = source === 2;
        // Calculate doses
        const vancPedsDose = Math.min(Math.round(60 * weight / 4), 1000); // 60 mg/kg/day div q6h, max 1g/dose
        const ceftriaxonePedsDose = Math.min(Math.round(100 * weight), 4000); // 100 mg/kg/day, max 4g
        const metroPedsDose = Math.min(Math.round(30 * weight / 3), 500); // 30 mg/kg/day div q8h, max 500mg/dose
        let regimen = '';
        if (pcnAllergy) {
            regimen = isPeds
                ? `**PCN Allergy Regimen (Pediatric):**

| Drug | Dose | Frequency |
|------|------|-----------|
| **Vancomycin** | ${vancPedsDose} mg IV | q6h |
| **Ciprofloxacin** | ${Math.round(15 * weight)} mg PO/IV | q12h |
${needsAnaerobic ? `| **Metronidazole** | ${metroPedsDose} mg IV | q8h |` : ''}

*Note: Fluoroquinolones in pediatrics only for serious infections.*`
                : `**PCN Allergy Regimen (Adult):**

| Drug | Dose | Frequency |
|------|------|-----------|
| **Vancomycin** | ${Math.round(weight * 15)} mg IV | q8-12h |
| **Levofloxacin** | 750 mg IV/PO | q24h |
${needsAnaerobic ? '| **Metronidazole** | 500 mg IV | q8h |' : ''}`;
        }
        else {
            regimen = isPeds
                ? `**Standard Regimen (Pediatric, ${weight} kg):**

| Drug | Dose | Frequency |
|------|------|-----------|
| **Vancomycin** | ${vancPedsDose} mg IV | q6h |
| **Ceftriaxone** | ${Math.round(ceftriaxonePedsDose / 2)} mg IV | q12h |
${needsAnaerobic ? `| **Metronidazole** | ${metroPedsDose} mg IV | q8h |` : ''}

**Alternative Monotherapy:**
• Ampicillin-sulbactam ${Math.round(300 * weight / 4)} mg IV q6h`
                : `**Standard Regimen (Adult):**

| Drug | Dose | Frequency |
|------|------|-----------|
| **Vancomycin** | ${Math.round(weight * 15)} mg IV | q8-12h |
| **Ceftriaxone** | 2000 mg IV | q24h |
${needsAnaerobic ? '| **Metronidazole** | 500 mg IV | q8h |' : ''}

**Alternative Monotherapy:**
• Ampicillin-sulbactam 3g IV q6h
• Piperacillin-tazobactam 4.5g IV q6h`;
        }
        let notes = '';
        if (needsAnaerobic) {
            notes += '\n\n⚠️ **Anaerobic coverage included** (dental source or intracranial extension).';
        }
        if (traumaSource) {
            notes += '\n\n**Trauma source:** S. aureus predominates. Ensure MRSA coverage with vancomycin.';
        }
        if (mrsa && !pcnAllergy) {
            notes += '\n\n⚠️ **MRSA risk factors present** — vancomycin included for coverage.';
        }
        notes += `\n\n**Duration:**
• IV: 1-2 weeks until afebrile 48h + improving
• Oral step-down: 2-3 weeks additional
• **Total: 3-4 weeks**`;
        return {
            value: isPeds ? 'PEDS' : 'ADULT',
            label: 'IV Antibiotic Regimen',
            description: regimen + notes,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// Orbital Cellulitis — Surgical Decision Tool
// -------------------------------------------------------------------
export const ORBITAL_SURGERY_CALCULATOR = {
    id: 'orbital-surgery',
    title: 'Surgical Decision Tool',
    subtitle: 'SPA Drainage Criteria',
    description: 'Determine if subperiosteal abscess requires surgical drainage vs medical management.',
    fields: [
        {
            name: 'age',
            label: 'Patient Age',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '< 9 years', points: 0 },
                { label: '≥ 9 years', points: 1 },
            ],
        },
        {
            name: 'abscess-size',
            label: 'Abscess Size',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Small (< 0.5 mL or < 10mm)', points: 0 },
                { label: 'Medium (0.5-1.0 mL)', points: 1 },
                { label: 'Large (> 1.0 mL or > 10mm)', points: 2 },
            ],
        },
        {
            name: 'location',
            label: 'Abscess Location',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Medial (along lamina papyracea)', points: 0 },
                { label: 'Superior', points: 1 },
                { label: 'Lateral or inferior', points: 2 },
            ],
        },
        { name: 'vision-loss', label: 'Vision loss or APD present', type: 'toggle', points: 0 },
        { name: 'no-improvement', label: 'No improvement on IV abx 24-48h', type: 'toggle', points: 0 },
        { name: 'frontal', label: 'Frontal sinusitis as source', type: 'toggle', points: 0 },
        { name: 'dental', label: 'Dental origin', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'Garcia-Harris criteria: Age <9, small medial SPA, no vision compromise may trial medical management.',
    citations: [
        'Garcia GH, Harris GJ. Criteria for nonsurgical management of subperiosteal abscess of the orbit. Ophthalmology. 2000.',
        'PMC. Pediatric Subperiosteal Orbital Abscess. 2021.',
    ],
    computeResult: (values) => {
        const age = values['age'] || 0;
        const size = values['abscess-size'] || 0;
        const location = values['location'] || 0;
        const visionLoss = values['vision-loss'] || 0;
        const noImprovement = values['no-improvement'] || 0;
        const frontal = values['frontal'] || 0;
        const dental = values['dental'] || 0;
        // Absolute surgical indications
        if (visionLoss) {
            return {
                value: 'SURGERY',
                label: 'Urgent Surgical Drainage',
                description: `**⚠️ VISION LOSS/APD = ABSOLUTE SURGICAL INDICATION**

**Immediate surgical drainage required.**

Vision deterioration indicates optic nerve compromise.

**Contact:**
1. Ophthalmology — STAT
2. ENT — for sinus drainage
3. OR notification

**Do NOT delay for further medical trial.**`,
                colorVar: '--color-danger',
            };
        }
        // Count surgical indications
        let surgicalScore = 0;
        const factors = [];
        if (age === 1) {
            surgicalScore += 1;
            factors.push('Age ≥9 years');
        }
        if (size === 2) {
            surgicalScore += 2;
            factors.push('Large abscess (>1.0 mL)');
        }
        else if (size === 1) {
            surgicalScore += 1;
            factors.push('Medium abscess (0.5-1.0 mL)');
        }
        if (location >= 1) {
            surgicalScore += 2;
            factors.push('Non-medial location');
        }
        if (noImprovement) {
            surgicalScore += 2;
            factors.push('No improvement on IV abx 24-48h');
        }
        if (frontal) {
            surgicalScore += 1;
            factors.push('Frontal sinusitis source');
        }
        if (dental) {
            surgicalScore += 2;
            factors.push('Dental origin');
        }
        if (surgicalScore >= 3 || noImprovement) {
            return {
                value: 'SURGERY',
                label: 'Surgical Drainage Recommended',
                description: `**Surgical drainage indicated.**

**Factors favoring surgery:**
${factors.map(f => `• ${f}`).join('\n')}

**Surgical approach:**
• Medial abscess: Endoscopic drainage (ENT)
• Lateral/intraconal: Open orbitotomy (ophthalmology)

**Consult:**
• Ophthalmology
• ENT

**Continue IV antibiotics perioperatively.**`,
                colorVar: '--color-danger',
            };
        }
        if (surgicalScore >= 1) {
            return {
                value: 'BORDERLINE',
                label: 'Close Monitoring Required',
                description: `**May trial medical management with close monitoring.**

**Factors present:**
${factors.length > 0 ? factors.map(f => `• ${f}`).join('\n') : '• None — favorable for medical trial'}

**Medical trial criteria (Garcia-Harris):**
✓ Age <9 years
✓ Small medial abscess
✓ No vision compromise
✓ No frontal sinusitis
✓ Not dental origin

**If medical trial:**
• Serial exams q4-6h
• Repeat CT in 48-72h
• Low threshold for surgery if no improvement

**Proceed to surgery if:**
• Vision deteriorates
• Abscess size increases
• No improvement by 48h`,
                colorVar: '--color-warning',
            };
        }
        // Good candidate for medical management
        return {
            value: 'MEDICAL',
            label: 'Medical Management Appropriate',
            description: `**Good candidate for medical management trial.**

**Favorable factors:**
• Age <9 years
• Small medial abscess
• No vision compromise
• No frontal sinusitis
• Not dental origin

**Medical Management:**
• IV antibiotics (vanc + ceftriaxone ± metro)
• Serial exams q4-6h
• Repeat CT in 48-72h

**Proceed to surgery if:**
• Vision deteriorates
• New APD
• Abscess size increases on repeat CT
• No improvement by 48 hours

**Success rate:** High in young children with small medial SPAs.`,
            colorVar: '--color-primary',
        };
    },
};
// -------------------------------------------------------------------
// CRAO — Treatment Window Calculator
// -------------------------------------------------------------------
export const CRAO_WINDOW_CALCULATOR = {
    id: 'crao-window',
    title: 'tPA Window',
    subtitle: 'CRAO Treatment Timeline',
    description: 'Assess treatment window for CRAO based on symptom onset time.',
    fields: [
        {
            name: 'onset-time',
            label: 'Time Since Symptom Onset',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '< 90 minutes', points: 0 },
                { label: '90 min - 4.5 hours', points: 1 },
                { label: '4.5 - 6 hours', points: 2 },
                { label: '6 - 12 hours', points: 3 },
                { label: '> 12 hours', points: 4 },
                { label: 'Unknown / Wake-up', points: 5 },
            ],
        },
        { name: 'gca-suspected', label: 'GCA suspected (age ≥50 with symptoms)', type: 'toggle', points: 0 },
        { name: 'tpa-contraindication', label: 'tPA contraindication present', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'Irreversible retinal damage begins at 90-100 minutes. IV tPA window is 4.5 hours (same as stroke).',
    citations: [
        'AHA Scientific Statement. Management of CRAO. Stroke. 2021.',
        'StatPearls. Central Retinal Artery Occlusion. 2024.',
    ],
    computeResult: (values) => {
        const onset = values['onset-time'] || 0;
        const gca = values['gca-suspected'] || 0;
        const contraindicated = values['tpa-contraindication'] || 0;
        if (gca) {
            return {
                value: 'STEROIDS',
                label: 'GCA Suspected - Give Steroids',
                description: `**⚠️ GCA-CRAO: Do NOT give tPA**

**Arteritic CRAO requires steroids, not thrombolytics.**

**Treatment:**
• IV Methylprednisolone 1000 mg daily × 3-5 days
• Then oral prednisone 1 mg/kg/day

**Why urgent?**
• Fellow eye at risk (25-50% bilateral)
• Steroids prevent fellow eye involvement
• Do NOT wait for biopsy

**Consults:** Rheumatology, Ophthalmology`,
                colorVar: '--color-danger',
            };
        }
        if (onset === 0) {
            return {
                value: '< 90 MIN',
                label: 'Optimal Treatment Window',
                description: `**Best chance for visual recovery.**

**Irreversible damage begins at 90-100 minutes.**

**Actions:**
1. Activate stroke protocol NOW
2. CT head to rule out hemorrhage
3. Labs including GCA screen if ≥50
4. Consider IV tPA if no contraindications (benefit uncertain)

**IV tPA:**
• 0.9 mg/kg (max 90 mg)
• 10% bolus, 90% over 1 hour

**Benefit uncertain** (2026 AHA/ASA Class 2b). THEIA and TenCRAOS showed no significant benefit over aspirin 300 mg. Decide with the patient.`,
                colorVar: '--color-danger',
            };
        }
        if (onset === 1) {
            if (contraindicated) {
                return {
                    value: 'NO tPA',
                    label: 'Within Window But Contraindicated',
                    description: `**Within tPA window but contraindicated.**

**Alternative considerations:**
• HBO if available (may help within 12h)
• IA tPA at interventional center (extended window)

**Still required:**
• Admit for stroke workup
• GCA evaluation if ≥50
• Embolic source workup
• Secondary prevention

**Do NOT use traditional treatments:**
• Ocular massage - no benefit
• Paracentesis - no benefit
• IOP drops - no benefit`,
                    colorVar: '--color-warning',
                };
            }
            return {
                value: '4.5 HR',
                label: 'Within tPA Treatment Window',
                description: `**Within IV tPA window (≤4.5 hours).**

**Actions:**
1. Activate stroke protocol
2. CT head (rule out hemorrhage)
3. Confirm GCA ruled out
4. Consider IV tPA after shared decision-making

**IV tPA Dosing:**
• 0.9 mg/kg (max 90 mg)
• 10% as bolus over 1 min
• 90% as infusion over 60 min

**Expected outcome:**
• Benefit uncertain (2026 AHA/ASA Class 2b)
• THEIA and TenCRAOS: no significant benefit over aspirin 300 mg

**Post-tPA:** Standard stroke monitoring.`,
                colorVar: '--color-warning',
            };
        }
        if (onset === 2) {
            return {
                value: '4.5-6 HR',
                label: 'Extended Window',
                description: `**Outside IV tPA window (>4.5 hours).**

**IV tPA NOT indicated** - no benefit shown >4.5 hours.

**Possible options:**
• **IA tPA** at interventional center (some extend to 6h)
• **HBO** if available and <12 hours

**Primary focus:**
1. Admit for stroke workup
2. GCA evaluation if ≥50
3. Embolic source workup
4. Secondary prevention

**Do NOT use:** ocular massage, paracentesis, IOP drops (no benefit).`,
                colorVar: '--color-warning',
            };
        }
        if (onset === 3) {
            return {
                value: '6-12 HR',
                label: 'Late Presentation',
                description: `**Late presentation (6-12 hours).**

**Reperfusion therapy unlikely to help.**

**Consider:**
• HBO if available (mixed evidence, some benefit <12h)

**Focus on:**
1. Admit for stroke workup
2. 20-32% have concurrent brain infarcts
3. High stroke/MI risk in coming days
4. Secondary prevention critical

**Required workup:**
• MRI brain with DWI
• Carotid imaging
• Echocardiogram
• Telemetry/Holter`,
                colorVar: '--color-primary',
            };
        }
        if (onset === 4) {
            return {
                value: '> 12 HR',
                label: 'Beyond Treatment Window',
                description: `**Presentation >12 hours.**

**No reperfusion benefit expected.**

**Focus entirely on:**

**1. Stroke Prevention:**
• 30%+ have concurrent cerebral ischemia
• Stroke risk highest days 1-7

**2. Required Workup:**
• MRI brain (20-32% have infarcts)
• Carotid ultrasound/MRA
• Echocardiogram
• Telemetry

**3. Secondary Prevention:**
• Aspirin or anticoagulation (if AFib)
• High-intensity statin
• BP control
• Risk factor modification

**Admit all patients.**`,
                colorVar: '--color-primary',
            };
        }
        // Unknown onset
        return {
            value: 'UNKNOWN',
            label: 'Unknown Onset Time',
            description: `**Unknown symptom onset (wake-up CRAO).**

**Use "last known well" time.**

**If last known well was:**
• <4.5 hours ago → Consider tPA candidate
• >4.5 hours ago → Outside window

**If truly unknown:**
• tPA generally not given
• Admit for stroke workup
• GCA evaluation if ≥50
• Full embolic source workup

**Some centers:** May use MRI-based selection for extended windows (research only).`,
            colorVar: '--color-warning',
        };
    },
};
// -------------------------------------------------------------------
// CRAO — Fundus Findings Calculator
// -------------------------------------------------------------------
export const CRAO_FUNDUS_CALCULATOR = {
    id: 'crao-fundus',
    title: 'Fundus Findings',
    subtitle: 'CRAO Diagnostic Features',
    description: 'Assess fundoscopic findings consistent with CRAO.',
    fields: [
        { name: 'cherry-red', label: 'Cherry-red spot present', type: 'toggle', points: 0 },
        { name: 'pale-retina', label: 'Pale/white retina', type: 'toggle', points: 0 },
        { name: 'boxcarring', label: 'Boxcarring (cattle-trucking) in arteries', type: 'toggle', points: 0 },
        { name: 'attenuated', label: 'Attenuated arteries (thread-like)', type: 'toggle', points: 0 },
        { name: 'embolus', label: 'Visible embolus', type: 'toggle', points: 0 },
        { name: 'apd', label: 'APD (Marcus Gunn pupil) present', type: 'toggle', points: 0 },
        { name: 'pain', label: 'Eye pain present', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'Cherry-red spot present in 90% of acute CRAO. APD is 92-98% sensitive.',
    citations: [
        'EyeWiki. Retinal Artery Occlusion. 2024.',
        'StatPearls. Central Retinal Artery Occlusion. 2024.',
    ],
    computeResult: (values) => {
        const cherryRed = values['cherry-red'] || 0;
        const paleRetina = values['pale-retina'] || 0;
        const boxcarring = values['boxcarring'] || 0;
        const attenuated = values['attenuated'] || 0;
        const embolus = values['embolus'] || 0;
        const apd = values['apd'] || 0;
        const pain = values['pain'] || 0;
        const findings = [];
        if (cherryRed)
            findings.push('Cherry-red spot (90% of CRAO)');
        if (paleRetina)
            findings.push('Pale/white retina (58%)');
        if (boxcarring)
            findings.push('Boxcarring/cattle-trucking (19%)');
        if (attenuated)
            findings.push('Attenuated arteries (32%)');
        if (embolus)
            findings.push('Visible embolus');
        if (apd)
            findings.push('APD present (92-98% sensitive)');
        if (pain) {
            return {
                value: 'ATYPICAL',
                label: 'Pain Present - Consider Alternatives',
                description: `**⚠️ CRAO is typically PAINLESS.**

**Pain suggests alternative diagnosis:**

| Condition | Key Features |
|-----------|--------------|
| **GCA/AION** | Age ≥50, headache, jaw claudication |
| **Optic neuritis** | Young, painful EOM, MS history |
| **Acute glaucoma** | Rock-hard globe, halos, N/V |
| **Orbital pathology** | Proptosis, injection |

**If suspecting GCA:**
• Check ESR, CRP, platelets
• Consider empiric steroids
• Temporal artery exam

**Still evaluate for CRAO features but consider broader differential.**`,
                colorVar: '--color-warning',
            };
        }
        if (apd && cherryRed) {
            return {
                value: 'CLASSIC',
                label: 'Classic CRAO Presentation',
                description: `**Findings consistent with CRAO:**

${findings.map(f => `✓ ${f}`).join('\n')}

**Cherry-red spot explained:**
The fovea has no inner retinal layers. You see the red choroid through the thin fovea, surrounded by pale, edematous, ischemic inner retina.

${embolus ? `\n**Visible embolus type:**
• Orange/refractile = Cholesterol (Hollenhorst) — carotid source
• White = Calcific — cardiac valve source
• Dull white = Platelet-fibrin — atherosclerotic plaque` : ''}

**Proceed with:**
1. Stroke protocol activation
2. Treatment window assessment
3. GCA evaluation if ≥50`,
                colorVar: '--color-danger',
            };
        }
        if (apd && (paleRetina || attenuated || boxcarring)) {
            return {
                value: 'LIKELY',
                label: 'Likely CRAO',
                description: `**Findings suggestive of CRAO:**

${findings.map(f => `✓ ${f}`).join('\n')}

**Note:** Cherry-red spot may not be visible early or may be subtle.

**APD present = significant asymmetric retinal/optic nerve disease.**

**If clinical picture fits:**
• Sudden, painless, monocular vision loss
• APD present
• +/- other fundus findings

**Proceed with CRAO workup and treatment.**`,
                colorVar: '--color-warning',
            };
        }
        if (!apd && findings.length > 0) {
            return {
                value: 'UNCERTAIN',
                label: 'APD Absent - Reconsider',
                description: `**APD absent with "complete" vision loss is atypical.**

**Fundus findings present:**
${findings.map(f => `• ${f}`).join('\n')}

**If no APD:**
• Reconsider diagnosis
• May be incomplete CRAO
• May be BRAO (branch occlusion)
• May be non-organic visual loss

**Still possible CRAO if:**
• Bilateral symmetric disease (rare)
• Very recent onset (APD may develop)
• Technical difficulty with pupil exam

**Consider ophthalmology consultation for diagnosis confirmation.**`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: '--',
            label: 'Assess Fundus Findings',
            description: 'Select the fundoscopic findings present to assess diagnostic certainty for CRAO.',
            colorVar: '--color-text-muted',
        };
    },
};
// -------------------------------------------------------------------
// CRAO — Disposition Calculator
// -------------------------------------------------------------------
export const CRAO_DISPO_CALCULATOR = {
    id: 'crao-dispo',
    title: 'Disposition Tool',
    subtitle: 'CRAO Admission Checklist',
    description: 'Disposition and required workup for CRAO patients.',
    fields: [
        { name: 'gca', label: 'GCA confirmed or highly suspected', type: 'toggle', points: 0 },
        { name: 'tpa', label: 'Received tPA', type: 'toggle', points: 0 },
        { name: 'concurrent-stroke', label: 'Concurrent cerebral ischemia on imaging', type: 'toggle', points: 0 },
        { name: 'afib', label: 'AFib identified', type: 'toggle', points: 0 },
        { name: 'carotid', label: 'Significant carotid stenosis (>50%)', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: 'ALL CRAO patients should be admitted for stroke workup. Outpatient management is not appropriate.',
    citations: [
        'AHA Scientific Statement. Management of CRAO. Stroke. 2021.',
        'StatPearls. Central Retinal Artery Occlusion. 2024.',
    ],
    computeResult: (values) => {
        const gca = values['gca'] || 0;
        const tpa = values['tpa'] || 0;
        const concurrentStroke = values['concurrent-stroke'] || 0;
        const afib = values['afib'] || 0;
        const carotid = values['carotid'] || 0;
        let disposition = `**ALL CRAO Patients Require Admission.**

**Rationale:**
• 20-32% have concurrent cerebral infarcts
• Stroke/MI risk peaks days 1-7
• Comprehensive embolic workup needed

**Admission Service:** Neurology/Stroke (primary)

**Required Consults:**
• Ophthalmology (diagnosis, follow-up)`;
        if (gca) {
            disposition += `
• **Rheumatology** (GCA management)`;
        }
        if (afib || carotid) {
            disposition += `
• **Cardiology** (AFib/source evaluation)`;
        }
        if (carotid) {
            disposition += `
• **Vascular Surgery** (CEA consideration if >70%)`;
        }
        disposition += `\n\n**Required Workup:**`;
        const workup = [];
        if (!concurrentStroke)
            workup.push('☐ MRI brain with DWI');
        else
            workup.push('☑ MRI brain - concurrent infarcts found');
        if (!carotid)
            workup.push('☐ Carotid ultrasound/MRA');
        else
            workup.push('☑ Carotid imaging - stenosis found');
        workup.push('☐ Echocardiogram (TTE, consider TEE)');
        if (!afib)
            workup.push('☐ Telemetry/Holter for AFib');
        else
            workup.push('☑ AFib identified');
        workup.push('☐ Lipid panel, HbA1c');
        disposition += '\n' + workup.join('\n');
        disposition += `\n\n**Secondary Prevention:**
• Aspirin 81-325mg daily (or anticoagulation if AFib)
• High-intensity statin
• BP goal <130/80
• Smoking cessation
• Diabetes management`;
        if (tpa) {
            disposition += `\n\n**Post-tPA Monitoring:**
• Neuro checks q15min × 2h, q30min × 6h, q1h × 16h
• BP <180/105
• No antiplatelet/anticoagulant × 24h`;
        }
        return {
            value: 'ADMIT',
            label: 'Admission Required',
            description: disposition,
            colorVar: '--color-danger',
        };
    },
};
// -------------------------------------------------------------------
// Globe Rupture Calculators
// -------------------------------------------------------------------
export const GLOBE_OTS_CALCULATOR = {
    id: 'globe-ots',
    title: 'Ocular Trauma Score',
    subtitle: 'Predicting Visual Outcome',
    description: 'The OTS predicts 6-month visual prognosis after open globe injury with ~80% accuracy.',
    fields: [
        {
            name: 'va',
            label: 'Initial Visual Acuity',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'NLP (No Light Perception)', points: 60 },
                { label: 'LP/HM (Light Perception/Hand Motion)', points: 70 },
                { label: '1/200 to 19/200', points: 80 },
                { label: '20/200 to 20/50', points: 90 },
                { label: '≥20/40', points: 100 },
            ],
        },
        { name: 'rupture', label: 'Globe rupture (vs penetrating)', type: 'toggle', points: -23 },
        { name: 'endophthalmitis', label: 'Endophthalmitis', type: 'toggle', points: -17 },
        { name: 'perforating', label: 'Perforating injury', type: 'toggle', points: -14 },
        { name: 'rd', label: 'Retinal detachment', type: 'toggle', points: -11 },
        { name: 'rapd', label: 'RAPD (Relative Afferent Pupillary Defect)', type: 'toggle', points: -10 },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'Kuhn F, et al. The Ocular Trauma Score (OTS). Ophthalmol Clin North Am. 2002;15(2):163-165.',
        'EyeWiki. Ocular Trauma Score. 2024.',
    ],
    computeResult: (values) => {
        const va = values['va'] || 60;
        const rupture = values['rupture'] === 1 ? -23 : 0;
        const endoph = values['endophthalmitis'] === 1 ? -17 : 0;
        const perf = values['perforating'] === 1 ? -14 : 0;
        const rd = values['rd'] === 1 ? -11 : 0;
        const rapd = values['rapd'] === 1 ? -10 : 0;
        const raw = va + rupture + endoph + perf + rd + rapd;
        let ots;
        let outcomes;
        if (raw <= 44) {
            ots = 1;
            outcomes = 'NLP 73%, LP/HM 17%, 1/200-19/200 7%, 20/200-20/50 2%, ≥20/40 1%';
        }
        else if (raw <= 65) {
            ots = 2;
            outcomes = 'NLP 28%, LP/HM 26%, 1/200-19/200 18%, 20/200-20/50 13%, ≥20/40 15%';
        }
        else if (raw <= 80) {
            ots = 3;
            outcomes = 'NLP 2%, LP/HM 11%, 1/200-19/200 15%, 20/200-20/50 28%, ≥20/40 44%';
        }
        else if (raw <= 91) {
            ots = 4;
            outcomes = 'NLP 1%, LP/HM 2%, 1/200-19/200 2%, 20/200-20/50 21%, ≥20/40 74%';
        }
        else {
            ots = 5;
            outcomes = 'NLP 0%, LP/HM 1%, 1/200-19/200 2%, 20/200-20/50 5%, ≥20/40 92%';
        }
        const colorVar = ots >= 4 ? '--color-primary' : ots === 3 ? '--color-warning' : '--color-danger';
        return {
            value: `OTS ${ots}`,
            label: `Raw Score: ${raw}`,
            description: `**6-Month Visual Outcome Probabilities:**\n${outcomes}\n\n**Interpretation:**\nOTS 1 = worst prognosis (73% NLP)\nOTS 5 = best prognosis (92% ≥20/40)\n\n**Note:** OTS guides counseling but should NOT drive enucleation decisions. Even OTS 1 has some chance of functional vision.`,
            colorVar,
        };
    },
};
export const GLOBE_EXAM_CALCULATOR = {
    id: 'globe-exam',
    title: 'Open Globe Exam Findings',
    subtitle: 'Clinical Signs Checklist',
    description: 'Key examination findings suggestive of open globe injury.',
    fields: [
        { name: 'teardrop', label: 'Teardrop pupil (pathognomonic)', type: 'toggle', points: 0 },
        { name: 'irregular', label: 'Irregular pupil', type: 'toggle', points: 0 },
        { name: 'shallow-ac', label: 'Shallow anterior chamber', type: 'toggle', points: 0 },
        { name: 'deep-ac', label: 'Deep anterior chamber', type: 'toggle', points: 0 },
        { name: 'hyphema', label: 'Hyphema', type: 'toggle', points: 0 },
        { name: 'schem', label: 'Subconjunctival hemorrhage (may mask rupture)', type: 'toggle', points: 0 },
        { name: 'seidel', label: 'Positive Seidel test', type: 'toggle', points: 0 },
        { name: 'uveal', label: 'Uveal/vitreous prolapse', type: 'toggle', points: 0 },
        { name: 'rapd', label: 'RAPD present', type: 'toggle', points: 0 },
        { name: 'va-loss', label: 'Significant VA loss', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'StatPearls. Globe Rupture. 2024.',
        'WikEM. Globe Rupture. 2024.',
    ],
    computeResult: (values) => {
        const teardrop = values['teardrop'] === 1;
        const irregular = values['irregular'] === 1;
        const shallowAC = values['shallow-ac'] === 1;
        const deepAC = values['deep-ac'] === 1;
        const hyphema = values['hyphema'] === 1;
        const schem = values['schem'] === 1;
        const seidel = values['seidel'] === 1;
        const uveal = values['uveal'] === 1;
        const rapd = values['rapd'] === 1;
        const vaLoss = values['va-loss'] === 1;
        const definitive = teardrop || seidel || uveal;
        const suggestive = irregular || shallowAC || deepAC || hyphema || schem || rapd || vaLoss;
        let interpretation = '';
        let colorVar = '--color-primary';
        if (definitive) {
            interpretation = `**⚠️ DEFINITIVE OPEN GLOBE FINDINGS**\n\n`;
            if (teardrop)
                interpretation += '• **Teardrop pupil** — pathognomonic, iris drawn to wound\n';
            if (seidel)
                interpretation += '• **Positive Seidel** — confirmed aqueous leak\n';
            if (uveal)
                interpretation += '• **Uveal/vitreous prolapse** — contents herniated\n';
            interpretation += '\n**STOP EXAM. SHIELD IMMEDIATELY. CALL OPHTHALMOLOGY.**';
            colorVar = '--color-danger';
        }
        else if (suggestive) {
            interpretation = `**HIGH SUSPICION — Suggestive Findings:**\n\n`;
            if (irregular)
                interpretation += '• Irregular pupil\n';
            if (shallowAC)
                interpretation += '• Shallow anterior chamber (anterior leak)\n';
            if (deepAC)
                interpretation += '• Deep anterior chamber (posterior rupture)\n';
            if (hyphema)
                interpretation += '• Hyphema\n';
            if (schem)
                interpretation += '• Subconjunctival hemorrhage (may mask scleral rupture)\n';
            if (rapd)
                interpretation += '• RAPD (poor prognostic sign)\n';
            if (vaLoss)
                interpretation += '• Significant vision loss\n';
            interpretation += '\n**Treat as open globe until proven otherwise.**\nProtect eye, CT orbits, emergent ophthalmology consult.';
            colorVar = '--color-warning';
        }
        else {
            interpretation = '**No definitive or suggestive findings selected.**\n\nIf mechanism is high-risk (metal-on-metal, penetrating object), maintain suspicion.\n\nConsider CT orbits if any uncertainty.';
            colorVar = '--color-primary';
        }
        return {
            value: definitive ? 'OPEN GLOBE' : suggestive ? 'HIGH SUSPICION' : 'LOW SUSPICION',
            label: definitive ? 'Definitive Findings' : suggestive ? 'Suggestive Findings' : 'No Findings',
            description: interpretation,
            colorVar,
        };
    },
};
export const GLOBE_DISPO_CALCULATOR = {
    id: 'globe-dispo',
    title: 'Disposition Tool',
    subtitle: 'Open Globe ED Checklist',
    description: 'ED management checklist and disposition for open globe injury.',
    fields: [
        { name: 'shield', label: 'Rigid eye shield placed (NO pressure patch)', type: 'toggle', points: 0 },
        { name: 'hob', label: 'HOB elevated 30°', type: 'toggle', points: 0 },
        { name: 'antiemetic', label: 'Antiemetics given (ondansetron)', type: 'toggle', points: 0 },
        { name: 'npo', label: 'NPO for OR', type: 'toggle', points: 0 },
        { name: 'abx', label: 'IV Vancomycin + Ceftazidime given', type: 'toggle', points: 0 },
        { name: 'tetanus', label: 'Tetanus updated', type: 'toggle', points: 0 },
        { name: 'ct', label: 'CT orbits obtained', type: 'toggle', points: 0 },
        { name: 'ophtho', label: 'Ophthalmology consulted', type: 'toggle', points: 0 },
    ],
    results: [],
    thresholdNote: '',
    citations: [
        'StatPearls. Globe Rupture. 2024.',
        'EB Medicine. Evaluation and Management of Ocular Injuries. 2024.',
    ],
    computeResult: (values) => {
        const items = [
            { key: 'shield', done: values['shield'] === 1, text: 'Rigid eye shield (NO pressure patch)' },
            { key: 'hob', done: values['hob'] === 1, text: 'HOB 30°' },
            { key: 'antiemetic', done: values['antiemetic'] === 1, text: 'Antiemetics (prevent vomiting/IOP spike)' },
            { key: 'npo', done: values['npo'] === 1, text: 'NPO for OR' },
            { key: 'abx', done: values['abx'] === 1, text: 'IV Vanc + Ceftazidime' },
            { key: 'tetanus', done: values['tetanus'] === 1, text: 'Tetanus prophylaxis' },
            { key: 'ct', done: values['ct'] === 1, text: 'CT orbits (rule out IOFB)' },
            { key: 'ophtho', done: values['ophtho'] === 1, text: 'Ophthalmology consulted' },
        ];
        const done = items.filter(i => i.done).length;
        const total = items.length;
        const pending = items.filter(i => !i.done);
        let status = '**ED Management Checklist:**\n\n';
        items.forEach(i => {
            status += i.done ? `✅ ${i.text}\n` : `⬜ ${i.text}\n`;
        });
        if (done === total) {
            status += '\n**✓ ALL COMPLETE — Ready for OR**';
        }
        else {
            status += `\n**${total - done} items pending**\n\n`;
            status += '**Pending:**\n';
            pending.forEach(i => {
                status += `• ${i.text}\n`;
            });
        }
        status += '\n---\n\n**Disposition:** ALL open globe injuries are **ADMITTED** for surgical repair.\n\n**Goal:** Primary repair within 12-24 hours';
        const colorVar = done === total ? '--color-primary' : '--color-warning';
        return {
            value: `${done}/${total}`,
            label: 'Checklist Complete',
            description: status,
            colorVar,
        };
    },
};
// =====================================================================
// OCULAR POCUS CALCULATORS
// =====================================================================
export const OPOCUS_RUPTURE_SCREEN_CALCULATOR = {
    id: 'opocus-rupture-screen',
    title: 'Globe Rupture Screen',
    subtitle: 'Pre-scan safety check',
    description: 'Screen for globe rupture signs before performing ocular ultrasound. ANY positive finding = do NOT scan, protect eye, emergent ophthalmology.',
    results: [],
    thresholdNote: '',
    citations: ['ACEP Sonoguide. Ocular Ultrasound. 2024.', 'EB Medicine. Ocular Emergencies. 2024.'],
    fields: [
        { name: 'teardrop', label: 'Teardrop/peaked pupil', type: 'toggle', points: 10 },
        { name: 'shallow-ac', label: 'Shallow anterior chamber', type: 'toggle', points: 10 },
        { name: 'uveal-tissue', label: 'Visible uveal tissue through wound', type: 'toggle', points: 10 },
        { name: 'scleral-lac', label: 'Full-thickness scleral laceration', type: 'toggle', points: 10 },
        { name: 'hypotony', label: 'Soft globe on palpation (hypotony)', type: 'toggle', points: 10 },
        { name: 'severe-sch', label: '360° subconjunctival hemorrhage', type: 'toggle', points: 5 },
        { name: 'severe-va', label: 'Severely reduced visual acuity (LP/NLP)', type: 'toggle', points: 3 },
    ],
    computeResult(values) {
        const findings = [];
        if (values['teardrop'])
            findings.push('Teardrop pupil');
        if (values['shallow-ac'])
            findings.push('Shallow AC');
        if (values['uveal-tissue'])
            findings.push('Uveal extrusion');
        if (values['scleral-lac'])
            findings.push('Scleral laceration');
        if (values['hypotony'])
            findings.push('Hypotony');
        if (values['severe-sch'])
            findings.push('360° SCH');
        if (values['severe-va'])
            findings.push('Severe VA loss');
        const highRisk = values['teardrop'] || values['shallow-ac'] || values['uveal-tissue'] || values['scleral-lac'] || values['hypotony'];
        if (highRisk) {
            return {
                value: 'STOP',
                label: '⚠️ DO NOT SCAN — Rupture Suspected',
                description: `**GLOBE RUPTURE SUSPECTED**\n\nFindings: ${findings.join(', ')}\n\n**IMMEDIATE ACTIONS:**\n1. Do NOT scan or apply ANY pressure\n2. Place rigid eye shield (tape to forehead)\n3. NPO — patient will need OR\n4. Antiemetics (prevent IOP spike)\n5. IV antibiotics (Vanc + Ceftaz or Levo)\n6. Update tetanus\n7. Emergent ophthalmology consult\n\n**Do NOT:**\n• Apply eye patch (use rigid shield only)\n• Attempt to remove foreign body\n• Check IOP\n• Instill any eye drops`,
                colorVar: '--color-danger',
            };
        }
        if (findings.length > 0) {
            return {
                value: 'CAUTION',
                label: 'Low-moderate risk — proceed with caution',
                description: `**Some concerning features present:**\n${findings.join(', ')}\n\n**May proceed with scan if:**\n• Clinical suspicion for rupture is LOW\n• Mechanism does not suggest penetration\n\n**Technique:**\n• Use extra gel standoff\n• MINIMAL pressure\n• If any resistance or patient pain: STOP\n\n**If uncertain:** Do NOT scan. Protect eye, consult ophthalmology.`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'SAFE',
            label: 'No rupture signs — safe to scan',
            description: '**No clinical signs of globe rupture**\n\n**Safe to proceed with ocular ultrasound**\n\n**Technique reminders:**\n• High-frequency linear probe\n• Copious gel over closed lid\n• MINIMAL pressure (rest on gel, not lid)\n• Scan systematically: AC → lens → vitreous → retina → ONSD',
            colorVar: '--color-primary',
        };
    },
};
export const OPOCUS_RD_VS_PVD_CALCULATOR = {
    id: 'opocus-rd-vs-pvd',
    title: 'RD vs PVD',
    subtitle: 'Differentiate retinal from vitreous detachment',
    description: 'Distinguish retinal detachment (surgical emergency) from posterior vitreous detachment (outpatient follow-up) based on ultrasound findings.',
    results: [],
    thresholdNote: '',
    citations: ['POCUS 101. Ocular Ultrasound. 2024.', 'ACEP Now. Point-of-Care Ocular US. 2023.'],
    fields: [
        {
            name: 'shape',
            label: 'Membrane shape',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'V-shaped or tent-shaped', points: 10 },
                { label: 'Undulating, free-floating', points: 0 },
                { label: 'Funnel/morning glory (total)', points: 15 },
            ],
        },
        {
            name: 'attachment',
            label: 'Attachment to optic disc',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Tethered to optic disc', points: 10 },
                { label: 'Floats freely, not attached', points: 0 },
                { label: 'Cannot clearly assess', points: 3 },
            ],
        },
        {
            name: 'movement',
            label: 'Movement after eye stops',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Stops when eye stops (restricted)', points: 10 },
                { label: 'Continues undulating after eye stops', points: 0 },
                { label: 'Cannot clearly assess', points: 3 },
            ],
        },
        {
            name: 'thickness',
            label: 'Membrane thickness',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Thick, highly echogenic', points: 5 },
                { label: 'Thin, less echogenic', points: 0 },
            ],
        },
    ],
    computeResult(values) {
        const shape = values['shape'] || 0;
        const attachment = values['attachment'] || 0;
        const movement = values['movement'] || 0;
        const thickness = values['thickness'] || 0;
        const score = shape + attachment + movement + thickness;
        if (score >= 25 || shape >= 10) {
            return {
                value: 'RD',
                label: '⚠️ RETINAL DETACHMENT — Surgical Emergency',
                description: '**RETINAL DETACHMENT IDENTIFIED**\n\n**Key findings:**\n• V-shaped or funnel membrane\n• Tethered to optic disc (anatomic constraint)\n• Restricted movement ("leashed")\n\n**IMMEDIATE ACTIONS:**\n1. Emergent ophthalmology consult\n2. Position with detached area DOWN\n3. Bilateral eye patching (reduce movement)\n4. Determine if macula-on vs macula-off\n\n**Timing:**\n• **Macula-ON:** Surgery within 24 hours\n• **Macula-OFF:** Within 72 hours\n\n**Do NOT discharge without ophtho eval.**',
                colorVar: '--color-danger',
            };
        }
        if (score <= 6 && shape === 0 && attachment === 0 && movement === 0) {
            return {
                value: 'PVD',
                label: 'PVD — Outpatient Follow-Up',
                description: '**POSTERIOR VITREOUS DETACHMENT**\n\n**Key findings:**\n• Undulating membrane floating freely\n• NOT attached to optic disc\n• Continues moving after eye stops ("seaweed in water")\n\n**PVD is usually benign BUT:**\n• 10-15% have concurrent retinal tear/detachment\n• Needs outpatient ophtho within 24-48h\n\n**Discharge instructions:**\n• Return for: increased floaters, new flashes, curtain/shadow vision, decreased acuity\n\n**Higher risk:** High myopia, prior surgery, family Hx RD',
                colorVar: '--color-primary',
            };
        }
        return {
            value: 'UNCERTAIN',
            label: 'Indeterminate — treat as RD',
            description: '**CANNOT CLEARLY DIFFERENTIATE**\n\n**When uncertain: Treat as RD**\n\n**Recommended approach:**\n1. Ophthalmology consultation\n2. Protect eye, limit movement\n3. Formal dilated fundus exam needed\n\n**Clinical pearl:**\nThe consequence of missing RD far outweighs unnecessary consultation.\n\n"If you can\'t tell, call."',
            colorVar: '--color-warning',
        };
    },
};
export const OPOCUS_ONSD_CALCULATOR = {
    id: 'opocus-onsd-calc',
    title: 'ONSD Calculator',
    subtitle: 'Optic nerve sheath diameter for ICP',
    description: 'Interpret optic nerve sheath diameter measurement as surrogate for elevated intracranial pressure.',
    results: [],
    thresholdNote: '',
    citations: ['Dubourg J, et al. Intensive Care Med. 2011.', 'Robba C, et al. Intensive Care Med. 2018.'],
    fields: [
        {
            name: 'age-group',
            label: 'Age group',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Adult (>15 years)', points: 1 },
                { label: 'Child (1-15 years)', points: 2 },
                { label: 'Infant (<1 year)', points: 3 },
            ],
        },
        { name: 'onsd-r', label: 'Right eye ONSD (mm)', type: 'number', points: 0, unit: 'mm', description: 'Measured 3mm behind globe' },
        { name: 'onsd-l', label: 'Left eye ONSD (mm)', type: 'number', points: 0, unit: 'mm', description: 'Measured 3mm behind globe' },
    ],
    computeResult(values) {
        const ageGroup = values['age-group'] || 1;
        const onsdR = values['onsd-r'] || 0;
        const onsdL = values['onsd-l'] || 0;
        if (onsdR <= 0 && onsdL <= 0) {
            return {
                value: '--',
                label: 'Enter ONSD measurements',
                description: '**ONSD Measurement Technique:**\n\n1. Linear probe, sagittal plane\n2. Marker superior\n3. Measure **3mm posterior to globe**\n4. Outer edge to outer edge\n5. Perpendicular to long axis of nerve\n6. Measure BOTH eyes\n\n**Report average or highest value**',
                colorVar: '--color-text-muted',
            };
        }
        const validMeasurements = [onsdR, onsdL].filter(v => v > 0);
        const avgONSD = validMeasurements.reduce((a, b) => a + b, 0) / validMeasurements.length;
        const maxONSD = Math.max(onsdR, onsdL);
        let threshold;
        let ageLabel;
        if (ageGroup === 3) {
            threshold = 4.0;
            ageLabel = 'Infant (<1y)';
        }
        else if (ageGroup === 2) {
            threshold = 4.5;
            ageLabel = 'Child (1-15y)';
        }
        else {
            threshold = 5.0;
            ageLabel = 'Adult';
        }
        const display = validMeasurements.length === 2
            ? `R: ${onsdR.toFixed(1)}mm | L: ${onsdL.toFixed(1)}mm\nAvg: ${avgONSD.toFixed(1)}mm | Max: ${maxONSD.toFixed(1)}mm`
            : `${avgONSD.toFixed(1)} mm`;
        if (maxONSD > threshold + 0.8) {
            return {
                value: `${maxONSD.toFixed(1)}mm`,
                label: '⚠️ ELEVATED — High likelihood ICP',
                description: `**ONSD SIGNIFICANTLY ELEVATED**\n\n${display}\n\n**Age group:** ${ageLabel}\n**Threshold:** >${threshold}mm\n\n**Strongly suggests ICP >20 mmHg (PPV 88-93%)**\n\n**ACTIONS:**\n1. HOB 30°\n2. Avoid hypoxia/hypercapnia\n3. CT Head urgently\n4. Neurosurgery consult\n\n**If herniation signs:**\n• Mannitol 1-1.5 g/kg IV\n• OR hypertonic saline 23.4% 30mL\n• Brief hyperventilation PCO2 30-35`,
                colorVar: '--color-danger',
            };
        }
        if (maxONSD >= threshold) {
            return {
                value: `${maxONSD.toFixed(1)}mm`,
                label: 'BORDERLINE — Correlate clinically',
                description: `**ONSD BORDERLINE ELEVATED**\n\n${display}\n\n**Age group:** ${ageLabel}\n**Threshold:** >${threshold}mm\n\n**Interpretation:**\n• May represent early/mild ICP elevation\n• Clinical correlation essential\n\n**Next steps:**\n• CT head if not done\n• Consider LP with opening pressure\n• Serial ONSD monitoring\n• Neurology/Neurosurgery consultation\n\n**Trend is more valuable than single measurement**`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: `${avgONSD.toFixed(1)}mm`,
            label: 'NORMAL — Elevated ICP unlikely',
            description: `**ONSD NORMAL**\n\n${display}\n\n**Age group:** ${ageLabel}\n**Threshold:** >${threshold}mm\n\n**Interpretation:**\n• Elevated ICP is unlikely (NPV 95%+)\n• Does not completely exclude ICP elevation\n\n**If high clinical suspicion persists:**\n• CT head, LP\n• Serial ONSD\n• Formal ophthalmology fundoscopy`,
            colorVar: '--color-primary',
        };
    },
};
export const OPOCUS_CHECKLIST_CALCULATOR = {
    id: 'opocus-checklist',
    title: 'Ocular POCUS Checklist',
    subtitle: 'Systematic scan documentation',
    description: 'Systematic checklist for ocular ultrasound examination ensuring all structures assessed.',
    results: [],
    thresholdNote: '',
    citations: ['ACEP Sonoguide. 2024.'],
    fields: [
        { name: 'ac', label: 'Anterior chamber assessed', type: 'toggle', points: 1, description: 'Depth, hyphema, foreign body' },
        { name: 'iris', label: 'Iris/pupil evaluated', type: 'toggle', points: 1, description: 'Shape, position' },
        { name: 'lens', label: 'Lens position documented', type: 'toggle', points: 1, description: 'Dislocation, clarity' },
        { name: 'vitreous', label: 'Vitreous assessed', type: 'toggle', points: 1, description: 'Anechoic vs echoes' },
        { name: 'retina', label: 'Retina attachment evaluated', type: 'toggle', points: 1, description: 'RD, PVD assessment' },
        { name: 'onsd', label: 'ONSD measured (if indicated)', type: 'toggle', points: 1, description: '3mm behind globe, bilateral' },
        { name: 'dynamic', label: 'Dynamic assessment performed', type: 'toggle', points: 1, description: 'Eye movement to differentiate RD/PVD' },
    ],
    computeResult(values) {
        const items = [
            { key: 'ac', label: 'Anterior Chamber' },
            { key: 'iris', label: 'Iris/Pupil' },
            { key: 'lens', label: 'Lens Position' },
            { key: 'vitreous', label: 'Vitreous' },
            { key: 'retina', label: 'Retina' },
            { key: 'onsd', label: 'ONSD' },
            { key: 'dynamic', label: 'Dynamic Assessment' },
        ];
        const completed = items.filter(i => values[i.key]).map(i => `✓ ${i.label}`);
        const incomplete = items.filter(i => !values[i.key]).map(i => `○ ${i.label}`);
        const count = completed.length;
        const total = items.length;
        if (count === total) {
            return {
                value: 'COMPLETE',
                label: 'Full systematic exam documented',
                description: `**OCULAR POCUS COMPLETE**\n\n${completed.join('\n')}\n\n**Documentation complete.**\n\nRemember to document:\n• Any abnormal findings\n• ONSD measurement values\n• Interpretation and clinical correlation`,
                colorVar: '--color-primary',
            };
        }
        if (count >= 5) {
            return {
                value: `${count}/${total}`,
                label: 'Nearly complete — consider finishing',
                description: `**COMPLETED:**\n${completed.join('\n')}\n\n**REMAINING:**\n${incomplete.join('\n')}\n\nConsider completing remaining items for thorough documentation.`,
                colorVar: '--color-info',
            };
        }
        return {
            value: `${count}/${total}`,
            label: 'Partial exam — complete systematic scan',
            description: `**COMPLETED:**\n${completed.length > 0 ? completed.join('\n') : 'None'}\n\n**REMAINING:**\n${incomplete.join('\n')}\n\n**Systematic approach:**\n1. Anterior chamber\n2. Iris/pupil\n3. Lens\n4. Vitreous\n5. Retina\n6. ONSD\n7. Dynamic assessment`,
            colorVar: '--color-warning',
        };
    },
};
export const OPOCUS_VH_GRADE_CALCULATOR = {
    id: 'opocus-vh-grade',
    title: 'Vitreous Hemorrhage',
    subtitle: 'Grade and disposition',
    description: 'Grade vitreous hemorrhage severity and determine appropriate disposition.',
    results: [],
    thresholdNote: '',
    citations: ['EMRA Ultrasound Guide. 2024.'],
    fields: [
        {
            name: 'density',
            label: 'Hemorrhage density',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Mild — scattered echoes, can see retina', points: 1 },
                { label: 'Moderate — dense echoes, partial retinal view', points: 2 },
                { label: 'Severe — complete obscuration of posterior segment', points: 3 },
            ],
        },
        {
            name: 'swirl',
            label: 'Swirling with eye movement',
            type: 'toggle',
            points: 0,
            description: '"Washing machine sign" — characteristic of VH',
        },
        {
            name: 'layering',
            label: 'Blood layering inferiorly',
            type: 'toggle',
            points: 0,
            description: 'Suggests significant hemorrhage volume',
        },
        {
            name: 'acute',
            label: 'Acute onset vision loss',
            type: 'toggle',
            points: 0,
        },
    ],
    computeResult(values) {
        const density = values['density'] || 0;
        const swirl = values['swirl'] || 0;
        const layering = values['layering'] || 0;
        const acute = values['acute'] || 0;
        const features = [];
        if (density === 1)
            features.push('Mild density (retina visible)');
        if (density === 2)
            features.push('Moderate density (partial retinal view)');
        if (density === 3)
            features.push('Dense VH (retina obscured)');
        if (swirl)
            features.push('Swirling pattern');
        if (layering)
            features.push('Inferior layering');
        if (acute)
            features.push('Acute vision loss');
        if (density >= 3 || (acute && density >= 2)) {
            return {
                value: 'SEVERE',
                label: 'Emergent Ophthalmology Consult',
                description: `**SEVERE VITREOUS HEMORRHAGE**\n\n**Findings:** ${features.join(', ')}\n\n**Key concern:** Cannot visualize retina = cannot rule out retinal detachment\n\n**ACTION:**\n• Emergent ophthalmology consultation\n• Cannot exclude concurrent retinal tear/detachment\n• May need vitrectomy\n\n**Common causes:**\n• Diabetic retinopathy\n• Retinal tear\n• Trauma\n• PVD with vessel traction`,
                colorVar: '--color-danger',
            };
        }
        if (density === 2) {
            return {
                value: 'MODERATE',
                label: 'Urgent Ophthalmology (Same Day)',
                description: `**MODERATE VITREOUS HEMORRHAGE**\n\n**Findings:** ${features.join(', ')}\n\n**Partial retinal view — concerning but can partially assess**\n\n**Disposition:**\n• Urgent ophthalmology same day\n• May need dilated exam\n• Evaluate for underlying cause\n\n**Patient instructions:**\n• HOB elevated (allows blood to layer inferiorly)\n• Avoid strenuous activity`,
                colorVar: '--color-warning',
            };
        }
        if (density === 1) {
            return {
                value: 'MILD',
                label: 'Outpatient Ophthalmology 24-48h',
                description: `**MILD VITREOUS HEMORRHAGE**\n\n**Findings:** ${features.join(', ')}\n\n**Retina visible — can adequately assess for RD**\n\n**Disposition:**\n• Outpatient ophthalmology 24-48 hours\n• Return precautions for worsening vision\n• Evaluate underlying etiology (DM, HTN)\n\n**Patient instructions:**\n• HOB elevated at night\n• Avoid straining, heavy lifting`,
                colorVar: '--color-primary',
            };
        }
        return {
            value: '--',
            label: 'Select hemorrhage density',
            description: 'Select the density of vitreous hemorrhage to determine disposition.',
            colorVar: '--color-text-muted',
        };
    },
};
// =====================================================================
// DIPLOPIA CALCULATORS
// =====================================================================
export const DIPLOPIA_MONO_VS_BINO_CALCULATOR = {
    id: 'diplopia-mono-vs-bino',
    title: 'Monocular vs Binocular',
    subtitle: 'First step in diplopia evaluation',
    description: 'Differentiate monocular (ocular) from binocular (neurologic) diplopia.',
    results: [],
    thresholdNote: '',
    citations: ['ACEP Now. Evaluate Diplopia. 2024.', 'emDocs. Diplopia Evaluation. 2024.'],
    fields: [
        {
            name: 'cover-test',
            label: 'Does diplopia resolve when EITHER eye is covered?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'YES - Resolves when either eye covered', points: 10 },
                { label: 'NO - Persists with one eye covered', points: 0 },
            ],
        },
        {
            name: 'pinhole',
            label: 'If monocular, does it improve with pinhole?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Not applicable (binocular)', points: 0 },
                { label: 'Yes - improves with pinhole', points: 1 },
                { label: 'No - does not improve', points: 2 },
            ],
        },
    ],
    computeResult(values) {
        const coverTest = values['cover-test'] || 0;
        const pinhole = values['pinhole'] || 0;
        if (coverTest === 10) {
            return {
                value: 'BINOCULAR',
                label: '⚠️ Binocular Diplopia - Needs Neuro Workup',
                description: '**BINOCULAR DIPLOPIA**\n\nDiplopia resolves when either eye is covered.\n\n**This indicates ocular misalignment - potential neurologic emergency.**\n\n**Next Steps:**\n1. Determine direction (horizontal vs vertical)\n2. Systematic CN exam\n3. Check for red flags\n4. Imaging based on findings\n\n**Can\'t Miss Diagnoses:**\n• PCommA aneurysm (CN III + pupil)\n• Stroke (posterior circulation)\n• Myasthenia gravis\n• Giant cell arteritis (age >50)\n• Cavernous sinus thrombosis',
                colorVar: '--color-danger',
            };
        }
        if (pinhole === 1) {
            return {
                value: 'MONOCULAR',
                label: 'Monocular - Likely Refractive',
                description: '**MONOCULAR DIPLOPIA - REFRACTIVE CAUSE**\n\nDiplopia persists with opposite eye covered AND improves with pinhole.\n\n**Most likely:**\n• Uncorrected refractive error\n• Astigmatism\n\n**NOT a neurologic emergency.**\n\n**Disposition:**\n• Outpatient ophthalmology/optometry\n• Glasses/contact lens refraction\n• No emergent workup needed',
                colorVar: '--color-primary',
            };
        }
        if (coverTest === 0) {
            return {
                value: 'MONOCULAR',
                label: 'Monocular - Ocular Cause',
                description: '**MONOCULAR DIPLOPIA - OCULAR CAUSE**\n\nDiplopia persists with opposite eye covered.\n\n**Common Causes:**\n• Cataract\n• Corneal irregularity (dry eye, keratoconus)\n• Lens subluxation (trauma, Marfan)\n• Macular pathology\n\n**NOT a neurologic emergency.**\n\n**Disposition:**\n• Outpatient ophthalmology\n• If recent trauma + lens concern: same-day ophtho\n• Artificial tears for dry eye',
                colorVar: '--color-primary',
            };
        }
        return {
            value: '--',
            label: 'Perform cover test',
            description: 'Cover one eye at a time and ask if diplopia resolves.',
            colorVar: '--color-text-muted',
        };
    },
};
export const DIPLOPIA_CN3_RISK_CALCULATOR = {
    id: 'diplopia-cn3-risk',
    title: 'CN III Palsy Risk',
    subtitle: 'Aneurysm vs microvascular assessment',
    description: 'Assess risk of compressive etiology (aneurysm) in CN III palsy.',
    results: [],
    thresholdNote: '',
    citations: ['AAO. Acquired Isolated Third Nerve Palsy. 2024.', 'StatPearls. CN III Palsy. 2024.'],
    fields: [
        { name: 'pupil', label: 'Pupil involvement (dilated, unreactive)', type: 'toggle', points: 30 },
        { name: 'pain', label: 'Associated pain or headache', type: 'toggle', points: 15 },
        { name: 'complete', label: 'Complete palsy (full ptosis + down-and-out)', type: 'toggle', points: 10 },
        { name: 'young', label: 'Age <50 years', type: 'toggle', points: 10 },
        { name: 'no-vrf', label: 'No vascular risk factors (no DM, HTN)', type: 'toggle', points: 10 },
        { name: 'progressive', label: 'Progressive worsening', type: 'toggle', points: 15 },
        { name: 'other-cn', label: 'Other cranial nerve involvement', type: 'toggle', points: 20 },
    ],
    computeResult(values) {
        const findings = [];
        if (values['pupil'])
            findings.push('Pupil involved');
        if (values['pain'])
            findings.push('Pain/headache');
        if (values['complete'])
            findings.push('Complete palsy');
        if (values['young'])
            findings.push('Age <50');
        if (values['no-vrf'])
            findings.push('No vascular RF');
        if (values['progressive'])
            findings.push('Progressive');
        if (values['other-cn'])
            findings.push('Multiple CN');
        const score = (values['pupil'] ? 30 : 0) + (values['pain'] ? 15 : 0) + (values['complete'] ? 10 : 0) +
            (values['young'] ? 10 : 0) + (values['no-vrf'] ? 10 : 0) + (values['progressive'] ? 15 : 0) +
            (values['other-cn'] ? 20 : 0);
        if (values['pupil'] || score >= 40) {
            return {
                value: 'HIGH RISK',
                label: '⚠️ HIGH Risk - Emergent CTA Required',
                description: `**HIGH RISK FOR COMPRESSIVE ETIOLOGY**\n\nFindings: ${findings.join(', ')}\n\n**⚠️ EMERGENT CTA HEAD REQUIRED**\n\n**Key concern:** PCommA aneurysm\n• Rupture carries 50% mortality\n• Pupil involvement = external compression until proven otherwise\n\n**Important caveats:**\n• Up to 36% of compressive lesions are initially pupil-sparing\n• Up to 20% of ischemic lesions involve pupil\n\n**Bottom line:** ALL CN III palsies need CTA regardless of pupil.`,
                colorVar: '--color-danger',
            };
        }
        if (score >= 20) {
            return {
                value: 'MODERATE',
                label: 'Moderate Risk - CTA Still Recommended',
                description: `**MODERATE RISK**\n\nFindings: ${findings.join(', ')}\n\n**CTA recommended** even without pupil involvement.\n\n**The "rule of the pupil" has limitations:**\n• Not 100% reliable\n• Pupil involvement can be delayed 5-7 days\n• Consequences of missing aneurysm are severe\n\n**If CTA negative:**\n• Consider MRI/MRA if high suspicion\n• Close follow-up for any changes\n• Return if pupil becomes involved`,
                colorVar: '--color-warning',
            };
        }
        return {
            value: 'LOWER RISK',
            label: 'Lower Risk - But CTA Still Indicated',
            description: `**LOWER RISK - LIKELY MICROVASCULAR**\n\n**Classic microvascular pattern:**\n• Age >50\n• Vascular risk factors (DM, HTN)\n• Pupil-sparing\n• Isolated CN III\n\n**However:**\n⚠️ **ALL acute CN III palsies warrant CTA**\n\n**If CTA negative:**\n• Can discharge with close follow-up\n• Expect improvement in 2-3 months\n• Return immediately if pupil involvement develops`,
            colorVar: '--color-info',
        };
    },
};
export const DIPLOPIA_3STEP_CALCULATOR = {
    id: 'diplopia-3step',
    title: 'Parks-Bielschowsky',
    subtitle: '3-Step test for CN IV palsy',
    description: 'Isolate the paretic muscle in vertical diplopia using the 3-step test.',
    results: [],
    thresholdNote: '',
    citations: ['EyeWiki. Three Step Test. 2024.', 'StatPearls. Trochlear Nerve Palsy. 2024.'],
    fields: [
        {
            name: 'step1',
            label: 'Step 1: Which eye is higher in primary gaze?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Right eye higher (right hypertropia)', points: 1 },
                { label: 'Left eye higher (left hypertropia)', points: 2 },
            ],
        },
        {
            name: 'step2',
            label: 'Step 2: Hypertropia worse in which gaze?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Worse looking RIGHT', points: 1 },
                { label: 'Worse looking LEFT', points: 2 },
            ],
        },
        {
            name: 'step3',
            label: 'Step 3: Hypertropia worse with which head tilt?',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Worse with RIGHT head tilt', points: 1 },
                { label: 'Worse with LEFT head tilt', points: 2 },
            ],
        },
    ],
    computeResult(values) {
        const step1 = values['step1'] || 0;
        const step2 = values['step2'] || 0;
        const step3 = values['step3'] || 0;
        if (!step1 || !step2 || !step3) {
            return {
                value: '--',
                label: 'Complete all 3 steps',
                description: '**Parks-Bielschowsky 3-Step Test:**\n\n**Step 1:** Identify which eye is higher (hypertropic) in primary gaze\n\n**Step 2:** Determine if hypertropia worsens in right or left gaze\n\n**Step 3:** Bielschowsky head tilt test - tilt head to each shoulder, note which worsens hypertropia',
                colorVar: '--color-text-muted',
            };
        }
        // Right hypertropia (step1=1), worse in LEFT gaze (step2=2), worse with RIGHT tilt (step3=1) = RIGHT CN IV
        // Left hypertropia (step1=2), worse in RIGHT gaze (step2=1), worse with LEFT tilt (step3=2) = LEFT CN IV
        let result = '';
        let explanation = '';
        if (step1 === 1 && step2 === 2 && step3 === 1) {
            result = 'RIGHT CN IV PALSY';
            explanation = '**RIGHT SUPERIOR OBLIQUE PALSY**\n\n✓ Right hypertropia\n✓ Worse in LEFT gaze\n✓ Worse with RIGHT head tilt\n\nThis is the classic pattern for RIGHT CN IV palsy.';
        }
        else if (step1 === 2 && step2 === 1 && step3 === 2) {
            result = 'LEFT CN IV PALSY';
            explanation = '**LEFT SUPERIOR OBLIQUE PALSY**\n\n✓ Left hypertropia\n✓ Worse in RIGHT gaze\n✓ Worse with LEFT head tilt\n\nThis is the classic pattern for LEFT CN IV palsy.';
        }
        else if (step1 === 1 && step2 === 1 && step3 === 2) {
            result = 'LEFT IR or RIGHT SO';
            explanation = '**Pattern suggests LEFT inferior rectus OR RIGHT superior oblique weakness.**\n\nFurther testing (forced ductions, muscle sequelae) needed to differentiate.\n\nIf no restriction: likely CN IV palsy.\nIf restriction present: consider thyroid eye disease or orbital pathology.';
        }
        else if (step1 === 2 && step2 === 2 && step3 === 1) {
            result = 'RIGHT IR or LEFT SO';
            explanation = '**Pattern suggests RIGHT inferior rectus OR LEFT superior oblique weakness.**\n\nFurther testing needed to differentiate.';
        }
        else {
            result = 'ATYPICAL';
            explanation = `**ATYPICAL PATTERN**\n\nResults:\n• Step 1: ${step1 === 1 ? 'Right' : 'Left'} hypertropia\n• Step 2: Worse in ${step2 === 1 ? 'right' : 'left'} gaze\n• Step 3: Worse with ${step3 === 1 ? 'right' : 'left'} head tilt\n\nThis pattern does not fit classic CN IV palsy.\n\n**Consider:**\n• Bilateral CN IV palsy\n• Restrictive strabismus (thyroid)\n• CN III palsy\n• Skew deviation (brainstem lesion)`;
        }
        return {
            value: result,
            label: result,
            description: explanation + '\n\n**Sensitivity:** ~75% for unilateral superior oblique palsy\n\n**Next steps:**\n• If classic pattern + trauma history: likely microvascular or traumatic CN IV\n• If no clear cause: MRI with contrast',
            colorVar: result.includes('CN IV') ? '--color-primary' : '--color-warning',
        };
    },
};
export const DIPLOPIA_EXAM_CHECKLIST_CALCULATOR = {
    id: 'diplopia-exam-checklist',
    title: 'Diplopia Exam',
    subtitle: 'Systematic examination checklist',
    description: 'Ensure complete diplopia examination with all key elements.',
    results: [],
    thresholdNote: '',
    citations: ['EB Medicine. Abnormal Vision. 2024.'],
    fields: [
        { name: 'pupils', label: 'Pupils assessed (size, reactivity, APD)', type: 'toggle', points: 1 },
        { name: 'eom', label: 'Extraocular movements (H-pattern)', type: 'toggle', points: 1 },
        { name: 'lids', label: 'Eyelids examined (ptosis, fatigability)', type: 'toggle', points: 1 },
        { name: 'cover', label: 'Cover-uncover test performed', type: 'toggle', points: 1 },
        { name: 'proptosis', label: 'Proptosis assessment', type: 'toggle', points: 1 },
        { name: 'sensation', label: 'Facial sensation (V1, V2)', type: 'toggle', points: 1 },
        { name: 'fundus', label: 'Fundoscopy (papilledema check)', type: 'toggle', points: 1 },
        { name: 'neuro', label: 'Other neurological exam', type: 'toggle', points: 1 },
    ],
    computeResult(values) {
        const items = [
            { key: 'pupils', label: 'Pupils' },
            { key: 'eom', label: 'EOMs' },
            { key: 'lids', label: 'Lids' },
            { key: 'cover', label: 'Cover test' },
            { key: 'proptosis', label: 'Proptosis' },
            { key: 'sensation', label: 'Sensation' },
            { key: 'fundus', label: 'Fundoscopy' },
            { key: 'neuro', label: 'Neuro exam' },
        ];
        const completed = items.filter(i => values[i.key]).map(i => `✓ ${i.label}`);
        const missing = items.filter(i => !values[i.key]).map(i => `○ ${i.label}`);
        const count = completed.length;
        if (count === 8) {
            return {
                value: 'COMPLETE',
                label: 'Full exam documented',
                description: `**COMPLETE DIPLOPIA EXAM**\n\n${completed.join('\n')}\n\n**Key findings to document:**\n• Pupil size and reactivity\n• Direction of diplopia\n• Which movements limited\n• Presence/absence of ptosis\n• Papilledema status`,
                colorVar: '--color-primary',
            };
        }
        const critical = ['pupils', 'eom', 'fundus'].filter(k => !values[k]);
        if (critical.length > 0) {
            return {
                value: `${count}/8`,
                label: `⚠️ Missing critical elements`,
                description: `**INCOMPLETE - CRITICAL ELEMENTS MISSING**\n\n**Must assess:**\n${critical.includes('pupils') ? '• PUPILS - essential for CN III evaluation\n' : ''}${critical.includes('eom') ? '• EOMs - core of diplopia exam\n' : ''}${critical.includes('fundus') ? '• FUNDOSCOPY - rule out papilledema\n' : ''}\n**Completed:**\n${completed.join('\n')}\n\n**Still needed:**\n${missing.join('\n')}`,
                colorVar: '--color-danger',
            };
        }
        return {
            value: `${count}/8`,
            label: 'Partial exam - consider completing',
            description: `**COMPLETED:**\n${completed.join('\n')}\n\n**REMAINING:**\n${missing.join('\n')}`,
            colorVar: '--color-warning',
        };
    },
};
export const DIPLOPIA_LOCALIZE_CALCULATOR = {
    id: 'diplopia-localize',
    title: 'Localize Lesion',
    subtitle: 'Multiple CN involvement patterns',
    description: 'Localize the lesion based on which cranial nerves are involved.',
    results: [],
    thresholdNote: '',
    citations: ['StatPearls. Cavernous Sinus Thrombosis. 2024.', 'EB Medicine. 2024.'],
    fields: [
        { name: 'cn2', label: 'CN II - Vision loss', type: 'toggle', points: 0 },
        { name: 'cn3', label: 'CN III - Ptosis, down-and-out, pupil', type: 'toggle', points: 0 },
        { name: 'cn4', label: 'CN IV - Vertical diplopia, head tilt', type: 'toggle', points: 0 },
        { name: 'v1', label: 'V1 - Forehead/eye sensation loss', type: 'toggle', points: 0 },
        { name: 'v2', label: 'V2 - Cheek sensation loss', type: 'toggle', points: 0 },
        { name: 'cn6', label: 'CN VI - Cannot abduct eye', type: 'toggle', points: 0 },
        { name: 'horner', label: 'Horner syndrome (ptosis, miosis, anhydrosis)', type: 'toggle', points: 0 },
        { name: 'proptosis', label: 'Proptosis present', type: 'toggle', points: 0 },
    ],
    computeResult(values) {
        const cn2 = values['cn2'];
        const cn3 = values['cn3'];
        const cn4 = values['cn4'];
        const v1 = values['v1'];
        const v2 = values['v2'];
        const cn6 = values['cn6'];
        const motorsInvolved = [cn3, cn4, cn6].filter(Boolean).length;
        const sensoryInvolved = [v1, v2].filter(Boolean).length;
        // Orbital apex: CN II + motor nerves
        if (cn2 && motorsInvolved >= 1) {
            return {
                value: 'ORBITAL APEX',
                label: '⚠️ Orbital Apex Syndrome',
                description: '**ORBITAL APEX SYNDROME**\n\n**Key finding:** Vision loss (CN II) + ocular motor deficits\n\n**Contents of orbital apex:**\n• Optic nerve (CN II)\n• CN III, IV, VI\n• V1 (ophthalmic division)\n\n**Differentiates from cavernous sinus:** Vision loss!\n\n**Causes:**\n• Infection (sinusitis extension)\n• Tumor\n• Inflammation\n• Trauma\n\n**Workup:**\n• MRI with contrast (focus on apex)\n• Consider CT for bony detail\n• ESR/CRP\n• Consider LP',
                colorVar: '--color-danger',
            };
        }
        // Cavernous sinus: multiple motors + sensory, NO vision loss
        if (motorsInvolved >= 2 || (motorsInvolved >= 1 && sensoryInvolved >= 1)) {
            return {
                value: 'CAVERNOUS SINUS',
                label: '⚠️ Cavernous Sinus Syndrome',
                description: '**CAVERNOUS SINUS SYNDROME**\n\n**Contents of cavernous sinus:**\n• CN III, IV, VI (motor)\n• V1, V2 (sensory)\n• Sympathetics (Horner)\n• Internal carotid artery\n\n**CN II is NOT in cavernous sinus** (differentiates from orbital apex)\n\n**Causes:**\n• **Thrombosis** (septic or aseptic)\n• Carotid-cavernous fistula\n• Tumor (meningioma, pituitary)\n• Tolosa-Hunt (inflammatory)\n\n**Red flags for septic CST:**\n• Fever\n• Periorbital swelling\n• Recent sinusitis/dental infection\n\n**Workup:** MRI/MRA, CTV/MRV if thrombosis suspected',
                colorVar: '--color-danger',
            };
        }
        // Superior orbital fissure
        if (motorsInvolved >= 1 && v1 && !cn2) {
            return {
                value: 'SUP ORBITAL FISSURE',
                label: 'Superior Orbital Fissure Syndrome',
                description: '**SUPERIOR ORBITAL FISSURE SYNDROME**\n\n**Location:** Between cavernous sinus and orbital apex\n\n**Contents:**\n• CN III, IV, VI\n• V1 only (not V2)\n\n**Differentiating features:**\n• No vision loss (vs orbital apex)\n• No V2 involvement (vs cavernous sinus)\n\n**Causes:**\n• Trauma\n• Tumor\n• Inflammation\n\n**Workup:** MRI with thin cuts through fissure',
                colorVar: '--color-warning',
            };
        }
        if (motorsInvolved === 1 && !sensoryInvolved && !cn2) {
            return {
                value: 'ISOLATED PALSY',
                label: 'Isolated Cranial Nerve Palsy',
                description: '**ISOLATED CRANIAL NERVE PALSY**\n\nSingle nerve involved without other cranial nerve findings.\n\n**Most common causes:**\n• Microvascular (diabetes, HTN)\n• Aneurysm (especially CN III)\n• Trauma\n• Tumor (rare)\n\n**Workup depends on which nerve:**\n• CN III: CTA mandatory\n• CN IV: MRI if no trauma/vascular RF\n• CN VI: MRI if <50 or no vascular RF\n\nSee specific nerve sections.',
                colorVar: '--color-info',
            };
        }
        return {
            value: '--',
            label: 'Select involved structures',
            description: '**Mark which cranial nerves/structures are affected to help localize the lesion.**\n\nMultiple nerve involvement suggests:\n• Cavernous sinus (III, IV, V1, V2, VI)\n• Orbital apex (II + motors)\n• Superior orbital fissure (III, IV, V1, VI)',
            colorVar: '--color-text-muted',
        };
    },
};
// =====================================================================
// OCULAR TRAUMA CALCULATORS
// =====================================================================
export const OTS_CALCULATOR = {
    id: 'ots',
    title: 'OTS — Ocular Trauma Score',
    subtitle: 'Prognostic VA at 6 months (Kuhn 2002)',
    description: 'Sum the initial VA score plus any negative-modifier variables to predict 6-month visual acuity outcome. Use for counseling, NOT for triage decisions. Shield + OR are still indicated regardless of OTS.',
    fields: [
        {
            name: 'initialVA',
            label: 'Initial visual acuity',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'NLP (no light perception)', points: 60 },
                { label: 'LP to HM (light perception to hand motion)', points: 70 },
                { label: '1/200 to 19/200', points: 80 },
                { label: '20/200 to 20/50', points: 90 },
                { label: '20/40 or better', points: 100 },
            ],
        },
        { name: 'rupture', label: 'Globe rupture', type: 'toggle', points: -23 },
        { name: 'endophthalmitis', label: 'Endophthalmitis', type: 'toggle', points: -17 },
        { name: 'perforating', label: 'Perforating injury', type: 'toggle', points: -14 },
        { name: 'rd', label: 'Retinal detachment', type: 'toggle', points: -11 },
        { name: 'apd', label: 'Afferent pupillary defect (RAPD)', type: 'toggle', points: -10 },
    ],
    results: [],
    thresholdNote: 'Counseling tool only. Outcome categories from Kuhn 2002 USEIR cohort.',
    citations: [
        'Kuhn F, Maisiak R, Mann L, Mester V, Morris R, Witherspoon CD. The Ocular Trauma Score (OTS). Ophthalmol Clin North Am. 2002;15(2):163-165.',
    ],
    computeResult: (values) => {
        const initialVA = Number(values.initialVA) || 0;
        if (!initialVA) {
            return {
                value: '—',
                label: 'Select initial visual acuity',
                description: '**Initial VA required** to compute OTS.',
                colorVar: '--color-text-muted',
            };
        }
        const rupture = Number(values.rupture) || 0;
        const endo = Number(values.endophthalmitis) || 0;
        const perf = Number(values.perforating) || 0;
        const rd = Number(values.rd) || 0;
        const apd = Number(values.apd) || 0;
        const total = initialVA + rupture + endo + perf + rd + apd;
        let category, label, outcome, color;
        if (total <= 44) {
            category = 1;
            label = 'Category 1 (≤44)';
            outcome = '**6-mo VA distribution:**\n• NLP: **74%**\n• LP-HM: 15%\n• 1/200-19/200: 7%\n• 20/200-20/50: 3%\n• ≥20/40: 1%';
            color = '--color-danger';
        }
        else if (total <= 65) {
            category = 2;
            label = 'Category 2 (45-65)';
            outcome = '**6-mo VA distribution:**\n• NLP: 28%\n• LP-HM: 26%\n• 1/200-19/200: 18%\n• 20/200-20/50: 13%\n• **≥20/40: 15%**';
            color = '--color-danger';
        }
        else if (total <= 80) {
            category = 3;
            label = 'Category 3 (66-80)';
            outcome = '**6-mo VA distribution:**\n• NLP: 2%\n• LP-HM: 11%\n• 1/200-19/200: 15%\n• 20/200-20/50: 28%\n• **≥20/40: 44%**';
            color = '--color-warning';
        }
        else if (total <= 91) {
            category = 4;
            label = 'Category 4 (81-91)';
            outcome = '**6-mo VA distribution:**\n• NLP: 1%\n• LP-HM: 2%\n• 1/200-19/200: 2%\n• 20/200-20/50: 21%\n• **≥20/40: 74%**';
            color = '--color-primary';
        }
        else {
            category = 5;
            label = 'Category 5 (92-100)';
            outcome = '**6-mo VA distribution:**\n• NLP: 0%\n• LP-HM: 1%\n• 1/200-19/200: 2%\n• 20/200-20/50: 5%\n• **≥20/40: 92%**';
            color = '--color-primary';
        }
        return {
            value: `${total} → Cat ${category}`,
            label,
            description: `**OTS total: ${total}** (Category ${category})\n\n${outcome}\n\n*Use for counseling. Continue surgical management regardless of OTS — this score does not change the need for OR.*`,
            colorVar: color,
        };
    },
};
export const HYPHEMA_CALCULATOR = {
    id: 'hyphema-calc',
    title: 'Hyphema Grader',
    subtitle: 'AC blood-layer staging + sickle considerations',
    description: 'Grade traumatic hyphema by amount of layered blood. Sickle screen drives separate IOP-control and surgical thresholds — Black, Mediterranean, Middle Eastern, Indian patients should be screened.',
    fields: [
        {
            name: 'grade',
            label: 'Hyphema grade',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Microhyphema (RBCs visible, no layered blood)', points: 1 },
                { label: 'Grade I (<1/3 AC layered)', points: 2 },
                { label: 'Grade II (1/3-1/2 AC layered)', points: 3 },
                { label: 'Grade III (>1/2 AC, not full)', points: 4 },
                { label: 'Grade IV (full AC, "eight-ball")', points: 5 },
            ],
        },
        { name: 'sickle', label: 'Sickle trait/disease (or unknown in at-risk patient)', type: 'toggle', points: 10 },
        { name: 'iopHigh', label: 'IOP >24 mmHg', type: 'toggle', points: 5 },
        { name: 'rebleed', label: 'Re-bleed (day 2-5 spike)', type: 'toggle', points: 3 },
    ],
    results: [],
    thresholdNote: 'Use to drive disposition (admit threshold, surgical washout threshold differ by sickle status).',
    citations: [
        'AAO Hyphema and Microhyphema Preferred Practice Pattern. 2022.',
        'Walton W, Von Hagen S, Grigorian R, Zarbin M. Management of traumatic hyphema. Surv Ophthalmol. 2002;47(4):297-334.',
    ],
    computeResult: (values) => {
        const grade = Number(values.grade) || 0;
        if (!grade) {
            return {
                value: '—',
                label: 'Select hyphema grade',
                description: '**Grade required.**',
                colorVar: '--color-text-muted',
            };
        }
        const gradeLabels = ['', 'Microhyphema', 'Grade I (<1/3)', 'Grade II (1/3-1/2)', 'Grade III (>1/2)', 'Grade IV (8-ball)'];
        const sickle = Number(values.sickle) >= 10;
        const iopHigh = Number(values.iopHigh) >= 5;
        const rebleed = Number(values.rebleed) >= 3;
        let bullets = [];
        let dispo = 'Outpatient with daily ophtho';
        let color = '--color-primary';
        bullets.push(`• Bedrest with HOB 30-45°`);
        bullets.push(`• Rigid Fox shield`);
        bullets.push(`• Atropine 1% BID (cycloplegic)`);
        bullets.push(`• Prednisolone acetate 1% q2-4h`);
        bullets.push(`• Tranexamic acid 25 mg/kg PO TID OR aminocaproic acid 50 mg/kg q4h × 5d`);
        bullets.push(`• AVOID ASA, NSAID, contact sports`);
        if (sickle) {
            color = '--color-danger';
            bullets.push(`• ❌ AVOID acetazolamide, methazolamide, dorzolamide (CAIs acidify AC, worsen sickling)`);
            bullets.push(`• ❌ AVOID mannitol`);
            bullets.push(`• ✅ For IOP: timolol 0.5% BID + brimonidine 0.2% TID + latanoprost qHS`);
            bullets.push(`• Surgical AC washout threshold: IOP >24 ×24h (vs >50 ×5d non-sickle)`);
            dispo = 'ADMIT (sickle + hyphema)';
        }
        else if (grade >= 4 || iopHigh || rebleed) {
            color = '--color-warning';
            bullets.push(`• Consider admit for IOP monitoring (grade III-IV, elevated IOP, or re-bleed)`);
            dispo = 'Consider admit';
        }
        return {
            value: gradeLabels[grade],
            label: dispo,
            description: `**${gradeLabels[grade]}**${sickle ? ' + SICKLE' : ''}${iopHigh ? ' + IOP >24' : ''}${rebleed ? ' + re-bleed' : ''}\n\n**Management:**\n${bullets.join('\n')}`,
            colorVar: color,
        };
    },
};
export const BETT_CALCULATOR = {
    id: 'bett-classifier',
    title: 'BETT Classifier',
    subtitle: 'Birmingham Eye Trauma Terminology (Kuhn 2002)',
    description: 'Standardized injury type for accurate ophthalmology communication and outcome studies. Open globe = full-thickness wound of eye wall (sclera + cornea).',
    fields: [
        {
            name: 'wallStatus',
            label: 'Eye wall status',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Full-thickness wound (open globe)', points: 1 },
                { label: 'Wall intact (closed globe)', points: 2 },
            ],
        },
        {
            name: 'mechanism',
            label: 'Mechanism',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Blunt (no sharp edge, inside-out)', points: 1 },
                { label: 'Sharp (laceration, outside-in)', points: 2 },
            ],
        },
        {
            name: 'lacerationType',
            label: 'If laceration: type',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'N/A (rupture or closed globe)', points: 0 },
                { label: 'Penetrating (entry only)', points: 1 },
                { label: 'Perforating (entry + exit)', points: 2 },
                { label: 'IOFB (laceration + retained body)', points: 3 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Use BETT terminology in ophtho consult and chart documentation for accurate communication.',
    citations: [
        'Kuhn F, Morris R, Witherspoon CD, Mester V. The Birmingham Eye Trauma Terminology system (BETT). J Fr Ophtalmol. 2004;27(2):206-210.',
    ],
    computeResult: (values) => {
        const wall = Number(values.wallStatus) || 0;
        const mech = Number(values.mechanism) || 0;
        const lac = Number(values.lacerationType) || 0;
        if (!wall || !mech) {
            return {
                value: '—',
                label: 'Select wall status and mechanism',
                description: '**Wall status and mechanism required.**',
                colorVar: '--color-text-muted',
            };
        }
        let dx = '', detail = '', color = '--color-warning';
        if (wall === 2) {
            // Closed globe
            color = '--color-primary';
            if (mech === 1) {
                dx = 'Closed-globe Contusion';
                detail = '**Definition:** blunt injury, no full-thickness wound.\n\n**Common findings:** hyphema, traumatic iritis, commotio retinae, vitreous hemorrhage, retinal tear/detachment, orbital fracture.\n\n**Management:** mechanism-driven (see closed-globe pathway).';
            }
            else {
                dx = 'Closed-globe Lamellar Laceration';
                detail = '**Definition:** partial-thickness wound, eye wall intact.\n\n**Management:** clean, abx ointment, ophtho follow-up.';
            }
        }
        else {
            // Open globe
            color = '--color-danger';
            if (mech === 1) {
                dx = 'Open-globe Rupture';
                detail = '**Definition:** blunt mechanism, inside-out wall failure (often equator/posterior, hardest to see).\n\n**Management:** Fox shield, NPO, IV vanc + ceftaz, antiemetic, CT 1mm cuts, OR <24h. Worst OTS prognosis (-23 modifier).';
            }
            else if (lac === 1) {
                dx = 'Open-globe Penetrating Laceration';
                detail = '**Definition:** sharp mechanism, entry wound only, no exit.\n\n**Management:** Fox shield, NPO, IV vanc + ceftaz, CT, OR <24h.';
            }
            else if (lac === 2) {
                dx = 'Open-globe Perforating Laceration';
                detail = '**Definition:** sharp mechanism, entry + exit wound (-14 OTS modifier).\n\n**Management:** Fox shield, NPO, IV vanc + ceftaz, CT, OR <24h.';
            }
            else if (lac === 3) {
                dx = 'Open-globe with IOFB';
                detail = '**Definition:** laceration with retained intraocular foreign body.\n\n**Management:** Fox shield, NPO, IV vanc + ceftaz, CT 1mm cuts (NOT MRI until metal excluded), urgent OR. Organic IOFB = highest endophthalmitis risk.';
            }
            else {
                dx = 'Open-globe Laceration (specify type)';
                detail = '**Specify:** penetrating, perforating, or IOFB.';
            }
        }
        return {
            value: dx,
            label: dx,
            description: detail,
            colorVar: color,
        };
    },
};
export const ROPER_HALL_DUA_CALCULATOR = {
    id: 'roper-hall-dua',
    title: 'Chemical Burn Stager',
    subtitle: 'Roper-Hall + Dua classifications',
    description: 'Stages chemical injury severity by limbal ischemia (clock hours) and conjunctival involvement. Limbal stem cell loss = chronic non-healing, pannus, scarring. Most prognostic single finding.',
    fields: [
        {
            name: 'limbalIschemia',
            label: 'Limbal ischemia (clock hours of "white" / blanched limbus)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'None (0 cl-hr)', points: 1 },
                { label: '<3 clock hours', points: 2 },
                { label: '3-6 clock hours', points: 3 },
                { label: '6-9 clock hours', points: 4 },
                { label: '9-12 clock hours', points: 5 },
                { label: 'Total (12 cl-hr)', points: 6 },
            ],
        },
        {
            name: 'conjInvolvement',
            label: 'Conjunctival involvement (% surface)',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: '0%', points: 1 },
                { label: '<30%', points: 2 },
                { label: '30-50%', points: 3 },
                { label: '50-75%', points: 4 },
                { label: '75-100%', points: 5 },
                { label: 'Total', points: 6 },
            ],
        },
        {
            name: 'corneaHaze',
            label: 'Corneal clarity',
            type: 'select',
            points: 0,
            selectOptions: [
                { label: 'Clear / epithelial defect only', points: 1 },
                { label: 'Hazy but iris details visible', points: 2 },
                { label: 'Hazy, iris obscured', points: 3 },
                { label: 'Opaque, no view', points: 4 },
            ],
        },
    ],
    results: [],
    thresholdNote: 'Stage drives treatment intensity. Limbal ischemia is the strongest single prognostic finding.',
    citations: [
        'Roper-Hall MJ. Thermal and chemical burns. Trans Ophthalmol Soc UK. 1965;85:631-653.',
        'Dua HS, King AJ, Joseph A. A new classification of ocular surface burns. Br J Ophthalmol. 2001;85(11):1379-1383.',
    ],
    computeResult: (values) => {
        const limbal = Number(values.limbalIschemia) || 0;
        const conj = Number(values.conjInvolvement) || 0;
        const haze = Number(values.corneaHaze) || 0;
        if (!limbal || !conj || !haze) {
            return {
                value: '—',
                label: 'Complete all fields',
                description: '**Limbal ischemia + conjunctival involvement + corneal clarity all required.**',
                colorVar: '--color-text-muted',
            };
        }
        // Roper-Hall (1-4)
        let rhGrade = 1, rhPrognosis = '';
        if (haze >= 4 || limbal >= 5) {
            rhGrade = 4;
            rhPrognosis = 'very poor';
        }
        else if (haze >= 3 || limbal >= 4) {
            rhGrade = 3;
            rhPrognosis = 'guarded';
        }
        else if (haze >= 2 || limbal >= 2) {
            rhGrade = 2;
            rhPrognosis = 'good';
        }
        else {
            rhGrade = 1;
            rhPrognosis = 'excellent';
        }
        // Dua (1-6) — driven primarily by limbal + conj
        const duaGrade = Math.max(limbal, conj);
        const duaLabels = ['', 'I', 'II', 'III', 'IV', 'V', 'VI'];
        // Severity bucket
        let severity, color, mgmt;
        if (rhGrade === 1) {
            severity = 'Mild';
            color = '--color-primary';
            mgmt = '**Mild burn pathway:**\n• Topical abx (erythro QID or moxi QID)\n• Cycloplegic (cyclopentolate 1% TID)\n• Preservative-free tears q1-2h\n• Oral analgesic\n• Ophtho follow-up 24-48h';
        }
        else if (rhGrade === 2) {
            severity = 'Moderate';
            color = '--color-warning';
            mgmt = '**Moderate burn pathway:**\n• Topical abx q2h (moxi or cipro)\n• Cycloplegic (cyclopentolate or atropine)\n• Topical steroid (prednisolone 1% q1-2h, ophtho input)\n• Topical citrate 10% QID\n• Topical ascorbate 10% QID\n• Doxy 100 mg PO BID (anti-MMP)\n• Vit C 1-2 g/day PO\n• Same-day ophtho';
        }
        else {
            severity = rhGrade === 3 ? 'Severe' : 'Very Severe / Vision-threatening';
            color = '--color-danger';
            mgmt = '**Severe burn pathway:**\n• ADMIT — multi-spec (ophtho + oculoplastics)\n• Continue irrigation if pH unstable\n• All moderate meds intensified\n• AMG / PROKERA per ophtho\n• AC paracentesis if alkali in AC + IOP refractory\n• Plan limbal stem cell transplant / tarsorrhaphy\n• Counsel poor visual prognosis';
        }
        return {
            value: `RH ${rhGrade} / Dua ${duaLabels[duaGrade]}`,
            label: `${severity} (RH ${rhGrade}, Dua ${duaLabels[duaGrade]})`,
            description: `**Roper-Hall: Grade ${rhGrade}** (prognosis: ${rhPrognosis})\n**Dua: Grade ${duaLabels[duaGrade]}** (limbal ${limbal - 1 < 0 ? 0 : (limbal === 1 ? 0 : (limbal === 2 ? '<3' : (limbal === 3 ? '3-6' : (limbal === 4 ? '6-9' : (limbal === 5 ? '9-12' : 'total')))))} cl-hr, conj ${conj === 1 ? '0' : (conj === 2 ? '<30' : (conj === 3 ? '30-50' : (conj === 4 ? '50-75' : (conj === 5 ? '75-100' : 'total'))))}%)\n\n${mgmt}`,
            colorVar: color,
        };
    },
};
export const CANTHOLYSIS_CALCULATOR = {
    id: 'cantholysis-decision',
    title: 'Cantholysis Decision',
    subtitle: 'Should I cut NOW?',
    description: 'Bedside decision aid for orbital compartment syndrome. 90-120 min vision-loss window. Do NOT wait for CT, ophthalmology, or transfer if YES — cantholysis is the definitive ED procedure.',
    fields: [
        { name: 'proptosis', label: 'Proptosis (eye protrudes beyond orbital rim)', type: 'toggle', points: 1 },
        { name: 'iopHigh', label: 'IOP >40 mmHg (or "rock-hard" globe on palpation)', type: 'toggle', points: 1 },
        { name: 'visionLoss', label: 'Vision loss / decreased VA', type: 'toggle', points: 1 },
        { name: 'apd', label: 'RAPD (afferent pupillary defect)', type: 'toggle', points: 1 },
        { name: 'eomLimited', label: 'Limited or absent EOM', type: 'toggle', points: 1 },
        { name: 'painSevere', label: 'Severe orbital pain', type: 'toggle', points: 1 },
        { name: 'retropulsion', label: 'Resistance to retropulsion', type: 'toggle', points: 1 },
    ],
    results: [],
    thresholdNote: 'Two or more findings + plausible mechanism = cut. Do not delay for CT or ophthalmology.',
    citations: [
        'Ballard SR, Enzenauer RW, et al. Emergency lateral canthotomy and cantholysis. J Spec Oper Med. 2009;9(3):26-32.',
        'EyeWiki. Orbital Compartment Syndrome. AAO. 2024.',
    ],
    computeResult: (values) => {
        const total = Object.values(values).reduce((a, b) => a + (Number(b) || 0), 0);
        if (total === 0) {
            return {
                value: '—',
                label: 'Select findings',
                description: '**Mark findings present.**',
                colorVar: '--color-text-muted',
            };
        }
        if (total >= 2) {
            return {
                value: 'CUT NOW',
                label: 'Lateral canthotomy + INFERIOR CANTHOLYSIS at bedside',
                description: `**${total}/7 findings present — Orbital Compartment Syndrome.**\n\n**Procedure (4 steps):**\n1. Anesthetize lateral canthus with 1-2% lido + epi (or do dry if catastrophic)\n2. Hemostat crush lateral canthus 60-90 sec\n3. Straight scissors — horizontal cut from canthus to orbital rim (~1-1.5 cm)\n4. **INFERIOR CANTHOLYSIS** — pull lower lid laterally, palpate taut inferior crus of lateral canthal tendon, strum-and-cut\n\n**Tendon cut = actual decompression. Canthotomy alone is inadequate.**\n\nAdd superior cantholysis if IOP not relieved. Recheck IOP after — should drop <30.\n\n**90-120 min vision-loss window. Do NOT wait for CT, ophtho, or transfer.**`,
                colorVar: '--color-danger',
            };
        }
        return {
            value: 'Not yet',
            label: 'Insufficient findings — re-examine',
            description: `**${total}/7 findings.** Continue serial exam, image (CT orbits no contrast), call ophtho. If proptosis/IOP/RAPD/vision loss develop together → cut.\n\n**Don't anchor on a "negative" — OCS can declare itself rapidly post-trauma or post-op.**`,
            colorVar: '--color-warning',
        };
    },
};
