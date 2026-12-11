// myMedKitt: Pyloric Stenosis info pages (steps summary and image credits, ultrasound criteria, red flags and differential, risk factors).
// Citation numbers match the tree's PYLORIC_STENOSIS_CITATIONS. Abstract-only, institutional and teaching-page sources are labeled there.
// Where sources conflict (bolus, bicarbonate cut-off, ultrasound length cut-off, blood in vomit) both values are shown with their sources.
import { PYLORIC_STENOSIS_CITATIONS } from '../trees/pyloric-stenosis.js';
const pick = (...nums) => PYLORIC_STENOSIS_CITATIONS.filter((c) => nums.includes(c.num));
export const PYLORIC_STENOSIS_INFO_PAGES = [
    {
        id: 'ps-summary',
        title: 'Pyloric Stenosis: Steps Summary',
        subtitle: 'Green vomit out, ultrasound first, correct before cutting',
        sections: [
            { heading: '1 · Green or sick', body: 'Bilious vomiting is malrotation with volvulus until proven otherwise: a surgical emergency, not pyloric stenosis. [5][18] A shocked or lethargic infant is not the typical picture. [6] Open [First look](#/tree/pyloric-stenosis/node/ps-start).' },
            { heading: '2 · Recognize it', body: 'Progressive non-bilious, forceful vomiting at about 2 to 12 weeks, hungry after vomiting. [1][2][3][5] An olive is felt in 48% and peristalsis seen in 25%, so do not wait for them. [12] Open [Presentation](#/node/ps-presentation).' },
            { heading: '3 · Labs and ultrasound', body: 'Electrolytes, glucose and gas; the classic alkalosis is now the exception, and 62% had a normal serum CO2. [11] Ultrasound is the test: muscle thickness 3 mm or more, canal length over 15 mm (Glasgow) or 16 mm or more (meta-analysis). [3][13] Open [Labs](#/node/ps-labs) and [Imaging](#/node/ps-us-q).' },
            { heading: '4 · Medical first', body: 'NPO, IV, glucose, labs, bolus only if dehydrated or abnormal electrolytes, then dextrose-containing maintenance. Not a surgical emergency: correct dehydration and alkalosis first. [1][2][4] Open [ED management](#/node/ps-manage).' },
            { heading: '5 · Where the sources disagree', body: 'Bolus: 10 mL/kg (NHS Greater Glasgow and Clyde) versus 20 mL/kg (CHOC, Dalton 2016, Saleem 2026). [1][3][8][10]\n\nBicarbonate target before surgery: under 26 (Delphi 2020), under 28 (Glasgow), 30 or less (CHOC), under 30 (OpenAnesthesia). [1][3][4][7]\n\nCanal length on ultrasound: over 15 mm (Glasgow) versus 16 mm or more (meta-analysis). [3][13]\n\nBlood in the vomit: 16% (Taylor 2013) versus under 10% (Royal Children\'s Hospital). [2][12]' },
            { heading: '6 · Pre-op and surgery', body: 'Delphi 2020 targets: chloride 100 or more, bicarbonate under 26, potassium 3.5 or more, glucose 4.0 mmol/L or more. [7] The surgeon and anesthesiologist decide timing. Pyloromyotomy, open or laparoscopic; transfer early if there is no pediatric surgical service. [2][25] Open [Pre-op readiness](#/node/ps-preop) and [Definitive care](#/node/ps-surgery).' },
            {
                heading: 'Evidence status',
                body: 'Read in full: Shaligram 2024 (case report), van den Bunder 2022 (Br J Radiol), the CHOC guideline PDF. Read through web-fetch extracts: Royal Children\'s Hospital, NHS Greater Glasgow and Clyde, OpenAnesthesia, Penn Peds in Practice, Kimura 2000. Abstract only: all other papers. Institutional guidelines are not society guidelines; no society guideline was found. [1][2][3][4][5][6][7][8][9][10][11][12][13][14][15][16][17][18][19][20][21][22][23][24][25][26][27][28][29]',
            },
            {
                heading: 'Left out for lack of a verified source',
                body: 'Paradoxical aciduria as a mechanism, pylorospasm, an FDA or AAP statement on macrolides, an APSA guideline, the CHOC flowsheet bolus-count mapping, upper GI signs such as the string sign, Ludvigsson 2016 (Swedish macrolide study, content not read), Elveos 2025 on post-operative feeding, a numeric first-degree family-history risk beyond Krogh 2010, and a Radiopaedia-origin ultrasound image.',
            },
            {
                heading: 'Image credits',
                body: 'Thick pyloric muscle before surgery and after surgery: BruceBlaus, CC BY-SA 4.0, Wikimedia Commons (File:Pyloric_Stenosis.png). Served at 1024 px, not edited.\n\nUltrasound measurement schematic: original work, Kittech Six.\n\nPyloromyotomy schematic: original work, Kittech Six.',
                image: {
                    src: 'images/pyloric-stenosis/pyloric-anatomy.png',
                    alt: 'Illustration of the stomach and duodenum in cross-section. Left: a thickened pyloric muscle narrows the outlet, labeled before surgery. Right: the pyloric muscle after surgery',
                    caption: 'Thick pyloric muscle before surgery (left) and after (right). Illustration: BruceBlaus, CC BY-SA 4.0, via Wikimedia Commons.',
                },
            },
        ],
        citations: pick(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29),
    },
    {
        id: 'ps-us-criteria',
        title: 'Ultrasound Criteria for Pyloric Stenosis',
        subtitle: 'Where to measure, the cut-offs and how accurate they are',
        sections: [
            {
                heading: 'Where to measure',
                image: {
                    src: 'images/pyloric-stenosis/us-measurements.svg',
                    alt: 'Schematic of a long-axis pyloric ultrasound showing a caliper across one thickened muscle wall and a caliper along the canal from gastric antrum to duodenal cap',
                    caption: 'Where to measure. Muscle thickness is one wall, excluding mucosa and lumen; canal length runs from the base of the duodenal cap to the gastric antrum [13]. Original work, Kittech Six.',
                },
                body: 'Muscle thickness is one muscle layer and excludes the mucosa and lumen. Canal length runs from the base of the duodenal cap to the gastric antrum. [13] Studies also measure muscle diameter, and sometimes a ratio or index. [13]',
            },
            {
                heading: 'Cut-offs and pooled accuracy (van den Bunder 2022)',
                body: 'Meta-analysis of 31 ultrasound studies (3,685 infants): [13]\n- Muscle thickness 3 mm or more: sensitivity 97.6%, specificity 98.8%\n- Muscle thickness 4 mm or more: sensitivity 94.0%, specificity 98.0%\n- Thickness 4 mm or more and/or canal length 16 mm or more: sensitivity 94.0%, specificity 91.7%',
            },
            {
                heading: 'Where the sources differ',
                body: 'NHS Greater Glasgow and Clyde: single-wall thickness above 3 mm, transverse diameter above 14 mm, length above 15 mm. [3] That is "above" 3 mm and above 15 mm; the meta-analysis uses 3 mm "or more" and 16 mm "or more". [13]\n\nThe Royal Children\'s Hospital page gives ultrasound as 95% sensitive and lists no millimetre cut-offs. [2]',
            },
            {
                heading: 'Point-of-care ultrasound and palpation',
                body: 'Meta-analysis of point-of-care ultrasound: sensitivity 97.7% (95% CI 93.1 to 99.3) and specificity 94.1% (95% CI 88.7 to 97.1). Palpation of a pyloric mass: sensitivity 73.5% (95% CI 62.6 to 82.1) and specificity 97.5% (95% CI 93.8 to 99.0). [15]\n\nIn the pooled data from van den Bunder 2022 the sensitivity of palpation ranged from 10.0% to 93.4% and decreased over time. [13]',
            },
            {
                heading: 'Borderline and early cases',
                body: 'A single-centre retrospective study of 607 infants found that canal length is the single most important discriminator, that the usual 16.0 mm cut-off is too long and could be reduced to 10.0 mm without false positives, that muscle thickness in some infants with pyloric stenosis was as low as 2.0 mm, and that the transverse diameter is not a useful discriminator. [14] It is one centre and a caveat, not a replacement for the cut-offs above.',
            },
            {
                heading: 'If the ultrasound is negative',
                body: 'In a cost-effectiveness study of non-bilious vomiting an upper GI series was done when the ultrasound was negative; 6 of 89 infants (7%) needed both. The study used an NG aspirate to triage and is not an ED standard. [16] If ultrasound is not available, the Royal Children\'s Hospital guideline says to transfer early once an initial plan is in place. [2]',
            },
        ],
        citations: pick(2, 3, 13, 14, 15, 16),
    },
    {
        id: 'ps-red-flags',
        title: 'Pyloric Stenosis: Red Flags and Differential',
        subtitle: 'Bilious vomiting, adrenal crisis, sepsis and the common mimics',
        sections: [
            {
                heading: 'Bilious vomiting: surgical emergency',
                body: 'Bilious emesis in an infant under 1 month old who is ill appearing is a surgical emergency; obstructions are surgical emergencies. [5] When a neonate develops bilious vomiting, suspect a surgical condition; midgut volvulus carries a mortality of 28%. [18]\n\nBilious vomiting is uncommon in pyloric stenosis (1.4%, 5 of 354) but does not rule it out. [17] Malrotation with volvulus must be excluded first. See [Crying Infant Hub: GI emergency](#/tree/crying-infant-hub) and [Intussusception](#/tree/intussusception).',
            },
            {
                heading: 'Congenital adrenal hyperplasia pattern',
                body: 'Hyponatremia, hyperkalemia and hypoglycemia in a neonate is congenital adrenal hyperplasia until proven otherwise. [6] Pyloric stenosis is typically without hypotension or lethargy. [6]\n\nThe two can coexist: a report of two brothers with salt-wasting 21-hydroxylase deficiency and pyloric stenosis concluded that each diagnosis may mask the other. [29] Open the [Adrenal Insufficiency consult](#/tree/adrenal-insufficiency).',
            },
            {
                heading: 'Shock or lethargy',
                body: 'Not typical of pyloric stenosis. [6] Think of sepsis (excluded from the CHOC pathway), malrotation with volvulus and adrenal crisis. [1][5][6]',
            },
            {
                heading: 'Common mimics',
                body: 'Penn Peds in Practice: [5]\n- Gastroesophageal reflux: common in infants, due to low lower esophageal sphincter tone\n- Overfeeding\n- Gastroenteritis: fever, poor feeding and symptoms depending on the illness\n\nPyloric stenosis: forceful or projectile vomiting, hungry, an olive-shaped mass, hypochloremic hypokalemic metabolic alkalosis. [5]',
            },
            {
                heading: 'Normal labs do not exclude it',
                body: 'In 205 infants 62% had a normal serum CO2, 57% a normal potassium and 69% a normal chloride. [11] Do not stop the work-up because the chemistry is normal.',
            },
        ],
        citations: pick(1, 5, 6, 11, 17, 18, 29),
    },
    {
        id: 'ps-risk-factors',
        title: 'Pyloric Stenosis: Risk Factors',
        subtitle: 'Sex, birth order, family, feeding and macrolides',
        sections: [
            {
                heading: 'Perinatal factors (Obaid 2023 meta-analysis)',
                body: 'Twenty-one studies, 18,104,753 participants. [20]\n- Male sex: RR 2.71 (95% CI 1.93 to 3.78)\n- Maternal smoking: RR 1.75 (1.54 to 2.00)\n- Bottle-feeding: RR 1.68 (1.42 to 1.98)\n- Cesarean section: RR 1.57 (1.49 to 1.66)\n- First-born: RR 1.23 (1.07 to 1.40)\n- African ethnicity: RR 0.51 (0.35 to 0.75)\n- No significant association: multiple gestation, preterm labour, summer birth, small for gestational age',
            },
            {
                heading: 'Family history (Krogh 2010)',
                body: 'Danish cohort of 1,999,738 children, 3,362 with surgery for pyloric stenosis. Rate ratios: [19]\n- Siblings: 18.5 (95% CI 13.7 to 25.1)\n- Dizygotic twins: 29.4 (9.45 to 91.5)\n- Monozygotic twins: 182 (70.7 to 467)\n- Heritability 87%',
            },
            {
                heading: 'Macrolides in early infancy',
                body: 'Eberly 2015 (military health system cohort, 2,466 of 1,074,236 children developed pyloric stenosis): [21]\n- Azithromycin, first 14 days: adjusted OR 8.26 (2.62 to 26.0); days 15 to 42: 2.98 (1.24 to 7.20)\n- Erythromycin, first 14 days: aOR 13.3 (6.80 to 25.9); days 15 to 42: 4.10 (1.69 to 9.91)\n- No association for either between days 43 and 90\n\nSystematic reviews: erythromycin OR 2.45 (1.12 to 5.35), heterogeneity I2 = 84% [22]; postnatal macrolide exposure RR 3.17 (2.38 to 4.23), while prenatal exposure and maternal exposure through breastfeeding were not conclusive. [23]\n\nThese are observational associations. Ask about early-infancy macrolide exposure; it raises suspicion and does not diagnose.',
            },
            {
                heading: 'Age and sex in contemporary patients',
                body: '362 infants over 7 years: 84.8% male, mean age at admission 5.4 weeks. [12] A case report states male-to-female ratios of 3:1 to 5:1. [27]',
            },
        ],
        citations: pick(12, 19, 20, 21, 22, 23, 27),
    },
];
