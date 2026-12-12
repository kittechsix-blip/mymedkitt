// MedKitt: Head of Bed (HOB) reference cards for acute ischemic stroke and intracerebral hemorrhage.
// Ported from myStroke-Kitt (packages/core/src/data/info-pages/support.ts and citations/support.ts).
// Wording, evidence labels and citations are copied unchanged. Only the format differs:
// myMedKitt prints no bold inside bullet lines, so the evidence label stays as plain text at the start of the bullet,
// and each citation carries its PubMed link. Reference numbers match the myStroke-Kitt "support" citation set.
// Evidence labels, one per line: Guideline (graded recommendation, COR/LOE as printed), Trial (named trial),
// Expert practice (no graded source on this card supports the line), Protocol (institutional routine, not evidence).
import type { InfoPage, InfoCitation } from '../info-pages.js';

const NEWER =
  "Grades on this card were checked against the 2026 AHA/ASA guideline [2] (full text, 2026-10-24). Where a 2019 grade [1] is quoted, it is shown only because the 2026 guideline has no matching recommendation.";

const SUPPORT_CITATIONS: Record<number, InfoCitation> = {
  1: { num: 1, text: "Powers WJ, Rabinstein AA, Ackerson T, et al. Guidelines for the Early Management of Patients With Acute Ischemic Stroke: 2019 Update to the 2018 Guidelines. Stroke. 2019;50(12):e344-e418. PMID 31662037.", url: "https://pubmed.ncbi.nlm.nih.gov/31662037/" },
  2: { num: 2, text: "Prabhakaran S, Gonzalez NR, Zachrison KS, et al. 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke. Stroke. 2026;57(8):e316-e436. PMID 41582814. Supersedes [1]. Full text read and the AIS COR/LOE on these cards checked against it 2026-10-24.", url: "https://pubmed.ncbi.nlm.nih.gov/41582814/" },
  3: { num: 3, text: "Greenberg SM, Ziai WC, Cordonnier C, et al. 2022 Guideline for the Management of Patients With Spontaneous Intracerebral Hemorrhage. Stroke. 2022;53(7):e282-e361. PMID 35579034.", url: "https://pubmed.ncbi.nlm.nih.gov/35579034/" },
  5: { num: 5, text: "Anderson CS, Arima H, Lavados P, et al. Cluster-Randomized, Crossover Trial of Head Positioning in Acute Stroke (HeadPoST). N Engl J Med. 2017;376(25):2437-2447. PMID 28636854. ICH figures: trial supplementary appendix, Table S9.", url: "https://pubmed.ncbi.nlm.nih.gov/28636854/" },
  6: { num: 6, text: "Hunter AJ, Snodgrass SJ, Quain D, Parsons MW, Levi CR. HOBOE (Head-of-Bed Optimization of Elevation) Study: association of higher angle with reduced cerebral blood flow velocity in acute ischemic stroke. Phys Ther. 2011;91(10):1503-1512. PMID 21868612.", url: "https://pubmed.ncbi.nlm.nih.gov/21868612/" },
  7: { num: 7, text: "Stevens RD, Shoykhet M, Cadena R. Emergency Neurological Life Support: Intracranial Hypertension and Herniation. Neurocrit Care. 2015;23(Suppl 2):S76-S82. PMID 26438459.", url: "https://pubmed.ncbi.nlm.nih.gov/26438459/" },
  8: { num: 8, text: "Feldman Z, Kanter MJ, Robertson CS, et al. Effect of head elevation on intracranial pressure, cerebral perfusion pressure, and cerebral blood flow in head-injured patients. J Neurosurg. 1992;76(2):207-211. PMID 1730949. (Head injury, not stroke.)", url: "https://pubmed.ncbi.nlm.nih.gov/1730949/" },
};

const cites = (nums: number[]): InfoCitation[] => nums.map(n => SUPPORT_CITATIONS[n]);

export const STROKE_HOB_INFO_PAGES: Record<string, InfoPage> = {
  'stroke-hob': {
    id: 'stroke-hob',
    title: 'Head of Bed: Ischemic',
    subtitle: 'HOB: head of bed, flat versus 30 degrees in acute ischemic stroke, with an evidence label on every line',
    sections: [
      {
        heading: 'Bottom line',
        body:
          "**In the one large trial, flat vs 30° made no difference to 90-day outcome, but it enrolled mostly minor strokes and started late. Sit up at 30° when aspiration, vomiting, low consciousness, raised ICP, heart failure or hypoxia is a worry.**\n" +
          "• Guideline (2026 AIS, COR 3: No Benefit, LOE B-R): in AIS overall, there is no benefit of routine 0-degree head positioning compared with 30 degrees for 24 hours to improve functional outcome [2].\n" +
          "• Trial HeadPoST: 11,093 patients, hospitals randomized to lying flat or sitting up (≥30°) for 24 h. 90-day disability: no difference (adjusted common OR 1.01, 95% CI 0.92–1.10) [5]. Mostly minor strokes (median NIHSS 4), position started a median of 14 h after onset [1]. It did not test flat positioning in a large-vessel occlusion.\n" +
          "• Flat is harder to keep: many patients cannot tolerate it [5].\n" +
          "• " + NEWER,
      },
      {
        heading: 'When flat may be considered',
        body:
          "• Expert practice: a large-vessel occlusion with a fluctuating or head-position-sensitive deficit, while waiting for reperfusion and with a low aspiration risk.\n" +
          "• Physiology, tiny study: in 8 participants 24 h after ischemic stroke (incompletely recanalized MCA subgroup), median flow velocity was 51.5 cm/s at 30° vs 85.0 cm/s flat [6]. Hypothesis-generating only. No outcome data. HeadPoST did not show benefit from flat [5].\n" +
          "• Expert practice: if you lie someone flat, keep it short, reassess, sit up the moment they vomit, are drowsy, or cannot clear secretions.",
      },
      {
        heading: 'Sit up (≥30°) when',
        body:
          "None of these is a graded ischemic stroke recommendation; all are Expert practice.\n" +
          "• Expert practice: vomiting, dysphagia or poor cough, reduced consciousness, or any aspiration concern.\n" +
          "• Expert practice: raised ICP or herniation concern: 30°, head midline (source in the ICH variant of this card [7]).\n" +
          "• Expert practice: heart failure, orthopnea or hypoxia.",
      },
      {
        heading: 'After thrombolysis or thrombectomy',
        body:
          "• Protocol, not evidence: nursing orders vary. After femoral access thrombectomy, units often keep the leg straight and the head at a set angle for a set number of hours. Follow your unit's access-site protocol.\n" +
          "• Guideline gap: no guideline or trial we could find sets a head angle after thrombolysis or thrombectomy.\n" +
          "• Neuro checks and the BP targets in Post-treatment do not change with head angle [1].",
      },
    ],
    citations: cites([1, 2, 5, 6, 7]),
  },
  'ich-hob': {
    id: 'ich-hob',
    title: 'Head of Bed: ICH',
    subtitle: 'HOB: head of bed elevation in intracerebral hemorrhage (ICH), with an evidence label on every line',
    sections: [
      {
        heading: 'Bottom line',
        body:
          "**Head of bed at least 30°, head midline, for ICH with raised-ICP or aspiration concern. This is standard practice, but graded evidence is thin.**\n" +
          "• Expert consensus (ENLS 2015, no class of recommendation): head of bed above 30° and head midline to help venous drainage; a Tier Zero measure [7].\n" +
          "• Guideline (2022 AHA/ASA ICH): no graded head-position recommendation. The text mentions a sitting-up position at ≥30° for the first 24 h only as the HeadPoST trial design [3, 5].\n" +
          "• Physiology: in 22 head-injured patients, 30° lowered ICP from 19.7 to 14.1 mm Hg without lowering CPP or cerebral blood flow [8]. Head injury, not ICH.",
      },
      {
        heading: 'What HeadPoST showed in ICH',
        body:
          "• Trial: ICH was included on purpose but as an underpowered group (planned about 2,800 patients; the appendix says it could only detect large effects) [5].\n" +
          "• ICH patients analyzed for 90-day mRS: 374 lying flat, 445 sitting up. Independent (mRS 0-2), flat vs sitting: 50.8% vs 50.6%. Dead at 90 days, flat vs sitting: 13.2% vs 11.5% [5].\n" +
          "• Trial reading: no signal of harm from sitting up in ICH; a modest difference cannot be ruled out [5].",
      },
      {
        heading: 'Practice points',
        body:
          "• Expert practice: keep the neck straight, no tight collar ties or tubes across the neck (venous outflow).\n" +
          "• Expert practice: stay at 30° if drowsy, vomiting or if ICP/herniation is a concern.\n" +
          "• Expert practice: flat only briefly for a procedure or a hypotensive crisis, then back up.",
      },
      {
        heading: 'After surgery or EVD',
        body:
          "• Protocol, not evidence: head angle after craniotomy or with an EVD is set by neurosurgery and the EVD level reference. Follow the order.",
      },
    ],
    citations: cites([3, 5, 7, 8]),
  },
};
