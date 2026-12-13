export const HEMORRHOIDS_MODULE_LABELS = ['First look', 'Identify the lesion', 'Timing and pain', 'Excision', 'Aftercare'];
export const HEMORRHOIDS_CRITICAL_ACTIONS = [
    { text: 'Shock, sepsis or perineal necrosis requires immediate escalation.', nodeId: 'hemorrhoids-emergency' },
    { text: 'Progressive deep pain can signal an abscess despite a normal surface exam.', nodeId: 'hemorrhoids-abscess' },
    { text: 'Never reduce or band an external thrombosis. Assess early severe pain for excision.', nodeId: 'hemorrhoids-timing' },
];
export const HEMORRHOIDS_CITATIONS = [
    { num: 1, text: 'Hawkins AT et al. ASCRS Clinical Practice Guidelines for the Management of Hemorrhoids. Dis Colon Rectum. 2024. https://pubmed.ncbi.nlm.nih.gov/38294832/' },
    { num: 2, text: 'Management of Acute Hemorrhoidal Crisis: Evaluation, Treatment, and Special Considerations. Clin Colon Rectal Surg. https://pmc.ncbi.nlm.nih.gov/articles/PMC11466518/' },
    { num: 3, text: 'Tarasconi A et al. Anorectal emergencies: WSES-AAST guidelines. World J Emerg Surg. 2021. https://pmc.ncbi.nlm.nih.gov/articles/PMC8447593/' },
    { num: 4, text: 'Zuber TJ. Hemorrhoidectomy for Thrombosed External Hemorrhoids. Am Fam Physician. 2002. Technique reference. https://www.aafp.org/pubs/afp/issues/2002/0415/p1629.html' },
    { num: 5, text: 'AGA Clinical Practice Update on Diagnosis and Treatment of Hemorrhoids: Expert Review. 2026. https://pubmed.ncbi.nlm.nih.gov/42067175/' },
];
export const HEMORRHOIDS_NODES = [
    {
        id: 'hemorrhoids-start', type: 'question', module: 1, title: 'Thrombosed external hemorrhoid management',
        body: '**Severe pain within 72 hours of onset** with a discrete, uncomplicated external thrombosis → offer elliptical excision under local anesthesia by a trained ED clinician. Avoid a simple incision. [1,2,3,4]\n\n**Improving or >72 hours** → usually conservative care. Persistent severe pain or necrosis warrants urgent reassessment. Never reduce or band an external lesion. [1,2]\n\n**First exclude major bleeding, sepsis and tissue compromise.**',
        summary: 'Severe pain ≤72 h with uncomplicated external thrombosis? Offer elliptical excision under local anesthesia if trained. Improving or >72 h usually favors conservative care. Reassess severe late pain urgently.',
        calculatorLinks: [{ id: 'hemorrhoids-72h', label: '72 h decision' }],
        options: [
            { label: 'Major bleeding, shock, sepsis, necrosis or pain out of proportion', next: 'hemorrhoids-emergency', urgency: 'critical' },
            { label: 'Stable adult without these red flags', next: 'hemorrhoids-exam' },
        ], citation: [1, 2, 3, 4], safetyLevel: 'warning',
    },
    {
        id: 'hemorrhoids-emergency', type: 'result', module: 1, title: 'Escalate immediately',
        body: 'Resuscitate and obtain emergency surgical input. For significant bleeding, activate the [Rectal Bleeding Hub](#/tree/anorectal-bleeding-hub). Do not assume hemorrhoids are the source.\n\nRapid progression, crepitus, perineal discoloration or disproportionate pain may indicate Fournier gangrene. Start broad-spectrum IV antibiotics and arrange immediate operative evaluation. Imaging must not delay debridement. [3]',
        recommendation: 'Defer bedside hemorrhoid procedures. Treat shock and obtain immediate surgical evaluation.', safetyLevel: 'critical', citation: [3], confidence: 'recommended',
    },
    {
        id: 'hemorrhoids-exam', type: 'question', module: 2, title: 'Skin-covered nodule or mucosal prolapse?',
        body: 'Inspect with consent and a chaperone. Perform DRE and anoscopy as tolerated. Avoid forcing a painful examination. [Anatomy](#/info/hemorrhoids-anatomy) · [Differential](#/info/hemorrhoids-differential) [1,2,3]',
        options: [
            { label: 'Sudden focal pain, tense blue or purple anal verge nodule', next: 'hemorrhoids-timing' },
            { label: 'Progressive deep pain, warmth, erythema, induration, pus or fluctuance', next: 'hemorrhoids-abscess', urgency: 'urgent' },
            { label: 'Mucosal prolapse or bright red rectal bleeding', next: 'hemorrhoids-internal' },
            { label: 'Linear tear with defecation pain', next: 'hemorrhoids-fissure' },
            { label: 'Unclear, mixed or extensive lesion', next: 'hemorrhoids-review', urgency: 'urgent' },
        ], citation: [1, 2, 3],
    },
    {
        id: 'hemorrhoids-abscess', type: 'result', module: 2, title: 'Possible perianal or deep anorectal abscess',
        body: 'Fever and fluctuance may be absent. [Deep collections](#/info/hemorrhoids-differential) can cause severe pain with little skin change. In stable patients with suspected occult or complex disease consider contrast-enhanced pelvic CT and early surgical assessment. [3]\n\nArrange prompt drainage. Add antibiotics for sepsis, surrounding cellulitis or immune compromise. Antibiotics alone do not provide source control. [3]',
        recommendation: 'Evaluate for drainage now. Involve surgery urgently for deep, complex or systemic infection.', citation: [3], safetyLevel: 'critical', confidence: 'recommended',
    },
    {
        id: 'hemorrhoids-internal', type: 'result', module: 2, title: 'Internal hemorrhoids and prolapse',
        body: 'Internal hemorrhoids originate above the dentate line. Bleeding is often painless. Only viable prolapsed internal tissue may be gently reduced. Painful irreducible or dusky tissue requires urgent surgical assessment. Concentric rings suggest [full-thickness rectal prolapse](#/tree/rectal-prolapse-reduction). [1,2,3]\n\nStart fiber and stool regulation. Rubber band ligation is an outpatient option for selected internal hemorrhoids only. See [grading](#/info/hemorrhoids-anatomy). Persistent bleeding, anemia, weight loss, altered bowel habits or uncertain source require [further evaluation](#/tree/anorectal-bleeding-hub). [1,5]',
        recommendation: 'Check tissue viability and investigate bleeding independently of visible hemorrhoids.', citation: [1, 2, 3, 5], confidence: 'recommended', safetyLevel: 'warning',
    },
    {
        id: 'hemorrhoids-fissure', type: 'result', module: 2, title: 'Likely anal fissure',
        body: 'A linear tear with sharp pain during and after defecation suggests a fissure. Offer stool softening, fiber and warm sitz baths. Persistent, atypical, lateral or multiple fissures require further evaluation for secondary disease. [3]',
        recommendation: 'Avoid hemorrhoid excision. Arrange reassessment if symptoms persist.', citation: [3], confidence: 'recommended',
    },
    {
        id: 'hemorrhoids-timing', type: 'question', module: 3, title: 'When did the pain start?',
        body: 'A thrombosed external hemorrhoid is a subcutaneous clot below the dentate line under somatically innervated skin. **Do not reduce or band it. No routine antibiotics.** [2,5]\n\nCount from symptom onset. The 72-hour window is a practical guide. ASCRS supports selected early excision with low-quality evidence and no proven absolute cutoff. [1,2]',
        options: [
            { label: '≤72 hours and severe persistent pain', next: 'hemorrhoids-eligible' },
            { label: '>72 hours or timing uncertain with persistent severe pain', next: 'hemorrhoids-review', urgency: 'urgent' },
            { label: 'Tolerable or clearly improving at any time', next: 'hemorrhoids-care' },
        ], citation: [1, 2, 5],
    },
    {
        id: 'hemorrhoids-review', type: 'result', module: 3, title: 'Reassess before intervention',
        body: 'Re-examine for an occult abscess, ischemia, strangulated internal prolapse or another diagnosis. Obtain urgent colorectal or general surgical assessment for severe persistent pain, unclear anatomy or extensive disease. Necrosis or systemic illness requires emergency management. [2,3]',
        recommendation: 'Defer bedside excision pending reassessment. Do not discharge based on elapsed time alone.', citation: [2, 3], safetyLevel: 'warning', confidence: 'recommended',
    },
    {
        id: 'hemorrhoids-eligible', type: 'question', module: 4, title: 'Can this be excised safely in the ED?',
        body: 'Confirm focal external thrombosis, adequate anesthesia and exposure, trained operator, bleeding control and follow-up. Review anticoagulation, coagulopathy, pregnancy, immunosuppression and Crohn disease with a specialist when relevant. [1,2,3,4]\n\nDiscuss faster symptom relief and possibly lower recurrence versus wound pain, bleeding, infection and sphincter injury. Conservative treatment remains reasonable by preference. [1,2,4]',
        options: [
            { label: 'Eligible and consents to excision', next: 'hemorrhoids-excision' },
            { label: 'High risk, inadequate resources or uncertainty', next: 'hemorrhoids-review' },
            { label: 'Uncomplicated and prefers conservative care', next: 'hemorrhoids-care' },
        ], citation: [1, 2, 3, 4],
    },
    {
        id: 'hemorrhoids-excision', type: 'question', module: 4, title: 'Elliptical excision under local anesthesia',
        body: 'Follow the [Excision guide](#/info/hemorrhoids-excision). Remove the clot with the involved external plexus while protecting the sphincter. Avoid a simple stab incision because of recurrent thrombosis. Confirm hemostasis before discharge. [3,4]',
        options: [
            { label: 'Hemostasis confirmed and pain controlled', next: 'hemorrhoids-care' },
            { label: 'Persistent bleeding or instability', next: 'hemorrhoids-emergency', urgency: 'critical' },
            { label: 'Unclear anatomy or uncontrolled pain', next: 'hemorrhoids-review', urgency: 'urgent' },
        ], citation: [3, 4], safetyLevel: 'warning',
    },
    {
        id: 'hemorrhoids-care', type: 'result', module: 5, title: 'Conservative care and wound follow-up',
        body: 'Stool softener or osmotic laxative for constipation, fiber, hydration as appropriate, warm sitz baths and nonopioid pain relief. Avoid straining. No routine antibiotics after uncomplicated excision. [2,4,5]\n\nArrange wound review after excision and colorectal follow-up for recurrence. [Aftercare](#/info/hemorrhoids-aftercare) includes return precautions. Reassess promptly for worsening symptoms, fever, drainage, urinary retention or significant bleeding.',
        recommendation: 'Discharge only if stable with controlled pain, no ongoing significant bleeding and reliable follow-up.', citation: [2, 4, 5], confidence: 'recommended',
    },
];
