// Placental Disorders: citations, picture credits and info pages. Built 2026-12-29 from the source files of that date. Pending clinical sign-off.
// The consult (../trees/placental-disorders.ts) imports the citations and pictures from here, so there is one copy of each.

import type { InfoPage, InfoPageImage } from '../info-pages.js';

export const PLAC_CITATIONS = [
  { num: 1, text: 'RCOG Green-top Guideline No. 63. Antepartum Haemorrhage. November 2011. https://www.rcog.org.uk/media/pwdi1tef/gtg_63.pdf' },
  { num: 2, text: 'RCOG Green-top Guideline No. 27a. Placenta Praevia and Placenta Accreta, 2018. Read as the accepted manuscript with tracked changes. A 2026 edition exists and was not read. https://openaccess.sgul.ac.uk/112723/1/PlacentaPraeviaandAccreta%2BGTG27A%2BAccepted%2Bversion.pdf' },
  { num: 3, text: 'RCOG Green-top Guideline No. 27b. Vasa Praevia, May 2018 (repository pre-publication copy). https://ora.ox.ac.uk/objects/uuid:abaf682d-60d5-4893-90eb-b2866ad42226' },
  { num: 4, text: 'SMFM Consult Series 44. Management of bleeding in the late preterm period. January 2018. https://s3.amazonaws.com/cdn.smfm.org/publications/249/download-ebfcbe27b5ecfaf4f003fc31fa64dfb5.pdf' },
  { num: 5, text: 'ACOG/SMFM Obstetric Care Consensus 7. Placenta Accreta Spectrum, December 2018, reaffirmed 2025. https://assets.noviams.com/novi-file-uploads/smfm/Publications_and_Guidelines/Joint_Documents/ACOG_SMFM_OCC__7__Placenta_accreta_spectrum.pdf' },
  { num: 6, text: 'ACOG Committee Opinion 831. Medically indicated late-preterm and early-term deliveries, 2021, interim update. https://s3.amazonaws.com/cdn.smfm.org/attachments/929/8f65197f5c6fe9ae2033887de90df218.pdf' },
  { num: 7, text: 'ACOG Committee Opinion 713. Antenatal corticosteroid therapy for fetal maturation, 2017, reaffirmed 2024 (abstract). https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/08/antenatal-corticosteroid-therapy-for-fetal-maturation' },
  { num: 8, text: 'ACOG-SMFM Practice Advisory. Use of antenatal corticosteroids at 22 weeks of gestation, September 2021. https://www.acog.org/clinical/clinical-guidance/practice-advisory/articles/2021/09/use-of-antenatal-corticosteroids-at-22-weeks-of-gestation' },
  { num: 9, text: 'WHO/FIGO/ICM. Consolidated guidelines for postpartum haemorrhage, 2025. https://www.who.int/publications/i/item/9789240115637' },
  { num: 10, text: 'WHO. Managing complications in pregnancy and childbirth, 2nd edition, 2017. https://www.who.int/publications/i/item/9789241565493' },
  { num: 11, text: 'NICE NG235. Intrapartum care, updated June 2026. https://www.nice.org.uk/guidance/ng235/chapter/recommendations' },
  { num: 12, text: 'NICE NG25. Preterm labour and birth, updated June 2022. https://www.nice.org.uk/guidance/ng25/chapter/Recommendations' },
  { num: 13, text: 'Jain V, et al. SOGC guideline: management of a pregnant trauma patient. JOGC 2015 (abstract with recommendations). https://pubmed.ncbi.nlm.nih.gov/26334607/' },
  { num: 14, text: 'Murphy NJ, Quinlan JD. Trauma in pregnancy. Am Fam Physician 2014. https://www.aafp.org/pubs/afp/issues/2014/1115/p717.html' },
  { num: 15, text: 'Yonke N, et al. Late pregnancy bleeding. Am Fam Physician 2025;112(6) (summary and references read). https://www.aafp.org/pubs/afp/issues/2025/1200/late-pregnancy-bleeding.html' },
  { num: 16, text: 'Norwegian obstetric guideline. Abruptio placentae, 2025/26 (in Norwegian). https://legeforeningen.no/contentassets/d3176bad02024b6e9c215c175a801996/abruptio-placenta_ogm2026.pdf' },
  { num: 17, text: 'FDA label: HyperRHO S/D Full Dose, Rho(D) immune globulin. DailyMed. https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5bfc342e-8dc2-9344-0bd3-09c45a06af99' },
  { num: 18, text: 'ACOG Practice Bulletin 181. Prevention of Rh D alloimmunization, 2017 (read from a third-party copy). https://portaldeboaspraticas.iff.fiocruz.br/wp-content/uploads/2019/08/Practice_Bulletin_No__181__Prevention_of_Rh_D.54.pdf' },
  { num: 19, text: 'SOGC Guideline 448. Prevention of Rh D alloimmunization, April 2024. https://delphi.sogc.org/wp-content/uploads/2025/02/gui448CPG2404E.pdf' },
  { num: 20, text: 'CNGOF Delphi consensus on fetomaternal hemorrhage. Gynecol Obstet Fertil Senol 2026 (abstract). https://pubmed.ncbi.nlm.nih.gov/41371543/' },
  { num: 21, text: 'Fetomaternal hemorrhage, J Perinatol 2026 (abstract). PMID 41490927. https://pubmed.ncbi.nlm.nih.gov/41490927/' },
  { num: 22, text: 'Canadian practice review of fetomaternal hemorrhage testing, 2025. https://pmc.ncbi.nlm.nih.gov/articles/PMC12436229/' },
  { num: 23, text: 'Case report quoting the AABB vial calculation (AABB Technical Manual itself not read). https://pmc.ncbi.nlm.nih.gov/articles/PMC13674137/' },
  { num: 24, text: 'Merck Manual Professional. Uterine inversion and uterine rupture, reviewed November 2026. https://www.merckmanuals.com/professional/gynecology-and-obstetrics/intrapartum-complications/uterine-rupture' },
  { num: 25, text: 'Vasa previa Delphi consensus. Am J Obstet Gynecol 2024. https://discovery.ucl.ac.uk/10190067/1/1-s2.0-S0002937824004423-main.pdf' },
  { num: 26, text: 'Retained products of conception, review. J Clin Med 2025;14:5864. https://pmc.ncbi.nlm.nih.gov/articles/PMC12387724/' },
  { num: 27, text: 'Boivin Z, et al. Emergency department ultrasound for retained products. Am J Emerg Med 2025;90:65 (abstract). https://pubmed.ncbi.nlm.nih.gov/39826241/' },
  { num: 28, text: 'Kirsch, et al. Secondary postpartum hemorrhage. Radiographics 2025;45:e240098 (abstract). https://pubmed.ncbi.nlm.nih.gov/40272998/' },
  { num: 29, text: 'ACOG Committee Opinion 712. Intrapartum management of intraamniotic infection, 2017 (abstract). https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/08/intrapartum-management-of-intraamniotic-infection' },
  { num: 30, text: 'ACOG Clinical Practice Update on criteria for suspected intraamniotic infection, 2024 (read as quoted by OPQIC, not the ACOG text). https://opqic.org/acog-clinical-practice-update-update-on-criteria-for-suspected-diagnosis-of-intraamniotic-infection/' },
  { num: 31, text: 'RCOG patient information. Your baby\'s movements in pregnancy. https://www.rcog.org.uk/for-the-public/browse-our-patient-information/your-babys-movements-in-pregnancy/' },
  { num: 32, text: 'NHS England. Saving Babies\' Lives Care Bundle version 3 (copy hosted by Star Legacy Foundation). https://starlegacyfoundation.org/wp-content/uploads/NHS-England-2025-Saving-babies-lives-v3.pdf' },
  { num: 33, text: 'SMFM Consult Series 52. Fetal growth restriction. Am J Obstet Gynecol 2020 (abstract). https://pubmed.ncbi.nlm.nih.gov/32407785/' },
  { num: 34, text: 'WHO recommendations on antenatal corticosteroids, 2022. https://docs.bvsalud.org/biblioref/2022/10/1398125/9789240057296-eng.pdf' },
  { num: 35, text: 'ACOG Committee Opinion 767. Emergent therapy for acute-onset severe hypertension in pregnancy, 2019 (abstract). https://pubmed.ncbi.nlm.nih.gov/30575639/' },
  { num: 36, text: 'Subchorionic hematoma, retrospective study. Arch Gynecol Obstet 2023. https://pmc.ncbi.nlm.nih.gov/articles/PMC10394775' },
  { num: 37, text: 'Tuuli MG, et al. Subchorionic hematoma and pregnancy outcomes, meta-analysis. Obstet Gynecol 2011;117:1205 (abstract). https://pubmed.ncbi.nlm.nih.gov/21508763/' },
  { num: 38, text: 'NICE NG126. Ectopic pregnancy and miscarriage (research recommendation text). https://www.nice.org.uk/guidance/ng126/chapter/Recommendations' },
  { num: 39, text: 'SMFM Consult Series 63. Cesarean scar ectopic pregnancy. Am J Obstet Gynecol 2022 (abstract). https://pubmed.ncbi.nlm.nih.gov/35850938/' },
  { num: 40, text: 'SMFM Consult Series 72. Twin-twin transfusion syndrome and twin anemia-polycythemia sequence. Am J Obstet Gynecol 2024 (abstract). https://pubmed.ncbi.nlm.nih.gov/39029545/' },
  { num: 41, text: 'RCOG patient information. Multiple pregnancy. https://www.rcog.org.uk/for-the-public/browse-our-patient-information/multiple-pregnancy-having-more-than-one-baby/' },
  { num: 42, text: 'ACOG Committee Opinion 614. Presumptive exposure to Listeria, 2014, reaffirmed 2026 (abstract). https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2014/12/management-of-pregnant-women-with-presumptive-exposure-to-listeria-monocytogenes' },
  { num: 43, text: 'Listeriosis in pregnancy, practice article. CMAJ 2024. https://pmc.ncbi.nlm.nih.gov/articles/PMC11349340' },
  { num: 44, text: 'CDC. Malaria treatment tables, updated August 2026. https://www.cdc.gov/malaria/media/pdfs/2026/06/Malaria-Treatment-Tables-8-11-26.pdf' },
  { num: 45, text: 'CDC STI Treatment Guidelines 2021. Syphilis during pregnancy. https://www.cdc.gov/std/treatment-guidelines/syphilis-pregnancy.htm' },
  { num: 46, text: 'Schwartz DA, et al. COVID-19 placentitis. Am J Obstet Gynecol 2023;228:261 (abstract). https://pmc.ncbi.nlm.nih.gov/articles/PMC9554221' },
  { num: 47, text: 'Siargkas A, et al. Velamentous cord insertion, meta-analysis. AJOG MFM 2023. PMID 36379439. https://pubmed.ncbi.nlm.nih.gov/36379439/' },
  { num: 48, text: 'Marginal cord insertion, meta-analysis. AJOG MFM 2023. PMID 36708965. https://pubmed.ncbi.nlm.nih.gov/36708965/' },
  { num: 49, text: 'Placental shape variants, meta-analysis. Biomedicines 2023. PMID 37371617. https://pubmed.ncbi.nlm.nih.gov/37371617/' },
  { num: 50, text: 'Prenatally diagnosed circumvallate placenta. Am J Perinatol 2024. PMID 37336232. https://pubmed.ncbi.nlm.nih.gov/37336232/' },
  { num: 51, text: 'Giant placental chorioangioma, series (abstract). PMID 25195565. https://pubmed.ncbi.nlm.nih.gov/25195565/' },
  { num: 52, text: 'Nayeri UA, et al. Placental mesenchymal dysplasia. Ultrasound Obstet Gynecol 2013 (abstract). PMID 23239538. https://pubmed.ncbi.nlm.nih.gov/23239538/' },
  { num: 53, text: 'Cornish EF, et al. Villitis, intervillositis and perivillous fibrin. Front Immunol 2022. https://pmc.ncbi.nlm.nih.gov/articles/PMC9072631' },
  { num: 54, text: 'Placental infarction and echogenic or cystic placenta. Clin Obstet Gynecol 2025 (abstract). PMID 39618145. https://pubmed.ncbi.nlm.nih.gov/39618145/' },
  { num: 55, text: 'Placental thickness, review. J Int Med Res 2021. https://pmc.ncbi.nlm.nih.gov/articles/PMC7890726' },
  { num: 56, text: 'Ngan HYS, et al. FIGO 2021 update on gestational trophoblastic disease. Int J Gynaecol Obstet 2021. https://pmc.ncbi.nlm.nih.gov/articles/PMC9298230' },
  { num: 57, text: 'NSW Health GL2014_006. Placental examination and referral, 2014. https://www1.health.nsw.gov.au/pds/ActivePDSDocuments/GL2014_006.pdf' },
  { num: 58, text: 'Charbit B, et al. Fibrinogen and severity of postpartum hemorrhage. J Thromb Haemost 2007;5:266 (abstract). https://pubmed.ncbi.nlm.nih.gov/17087729/' },
  { num: 59, text: 'Meta-analysis of subchorionic hematoma after assisted reproduction. J Assist Reprod Genet 2024 (abstract). PMID 39026123. https://pubmed.ncbi.nlm.nih.gov/39026123/' },
];

const pick = (...nums: number[]) => PLAC_CITATIONS.filter((c) => nums.includes(c.num));

// -------------------------------------------------------------------
// Pictures. Each one: what is visible, then the credit. New pictures for this consult only.
// -------------------------------------------------------------------

const DEED: Record<string, string> = {
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC0': 'https://creativecommons.org/publicdomain/zero/1.0/',
  'Public domain': 'https://en.wikipedia.org/wiki/en:public_domain',
};

interface Picture {
  file: string;
  alt: string;
  says: string;
  credit: string;
  title: string;
  figure: string;
  license: string;
  source: string;
  changed: string;
}

const PICTURES: Record<string, Picture> = {
  vasa: { file: 'vasa-previa-doppler.jpg', alt: 'Color Doppler transvaginal ultrasound: a large fetal vessel crosses between the anterior placenta and a succenturiate lobe, over the cervix and above the fetal head.', says: 'Vasa previa: fetal vessel crossing the internal os to a succenturiate lobe.', credit: 'Reis-de-Carvalho et al., 2020', title: 'An Easy to Miss, but Preventable Tragedy: Vasa Previa', figure: 'Figure 2', license: 'CC BY 4.0', source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10309220/', changed: 'unmodified' },
  previa: { file: 'previa-tvus.jpg', alt: 'Transvaginal ultrasound: placenta lying completely over the internal os with the fetal head above it.', says: 'Complete previa: placenta over the internal os. Accreta spectrum was later found in this patient.', credit: 'Schaefer et al., 2026', title: 'Amniotic Fluid Embolism, previously undiagnosed Placenta Accreta Spectrum', figure: 'Figure 1B', license: 'CC BY 4.0', source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13537079/', changed: 'cropped to panel B' },
  abruptionUs: { file: 'abruption-ultrasound.jpg', alt: 'Two bedside ultrasound views with labels showing fetus, placenta and clots behind the placenta.', says: 'Abruption: clot behind the placenta, nearly as bright as the placenta itself.', credit: 'Orsi et al., 2026', title: 'Concealed Placental Abruption Complicating Hypertensive Disorders of Pregnancy', figure: 'Figure 2, panels A and B', license: 'CC BY 4.0', source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12896437/', changed: 'cropped to panels A and B' },
  abruptionSpecimen: { file: 'abruption-specimen.jpg', alt: 'Opened uterus with the placenta lifted off the wall by a dark clot, with labels for placenta, abruption, uterus, cord and fallopian tube.', says: 'Abruption: dark clot between placenta and uterine wall.', credit: 'Mikael Häggström, Wikimedia Commons, 2022', title: 'Gross pathology of placental abruption', figure: 'single image', license: 'CC0', source: 'https://commons.wikimedia.org/wiki/File:Gross_pathology_of_placental_abruption.jpg', changed: 'unmodified' },
  velamentous: { file: 'velamentous-vessels.jpg', alt: 'Delivered membranes held up, with several large fetal vessels running through bare membrane without placental tissue around them.', says: 'Velamentous insertion: fetal vessels in bare membrane. A tear here bleeds the fetus.', credit: 'Mpourazanis et al., Cureus 2026', title: 'Velamentous Cord Insertion With Vaginal Delivery', figure: 'Figure 3', license: 'CC BY 4.0', source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12813728/', changed: 'unmodified' },
  accretaHigh: { file: 'accreta-highgrade.jpg', alt: 'Four panels: ultrasound with a bulging placenta, lacunae and lost clear zone, color Doppler with vessels at the bladder wall, and the matching surgical photograph.', says: 'High-grade accreta: a and b bulge, lacunae, lost clear zone; c Doppler; d at surgery.', credit: 'Adu-Bredu et al., Ultrasound Obstet Gynecol 2024', title: 'Ultrasound markers for distinguishing placenta accreta spectrum from uterine-scar dehiscence', figure: 'Figure 4', license: 'CC BY 4.0', source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11693827/', changed: 'unmodified' },
  accretaBladder: { file: 'accreta-bladder.jpg', alt: 'Two ultrasound panels: arrows at the interrupted line between uterus and bladder, and color Doppler with dense vessels along the bladder wall.', says: 'Accreta: a, the line at the bladder is interrupted (arrows); b, dense vessels at the bladder.', credit: 'Tan et al., Insights Imaging 2026', title: 'Advancing placenta accreta spectrum diagnosis', figure: 'Figure 3, panels a and b', license: 'CC BY 4.0', source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13782375/', changed: 'cropped to panels a and b, resized' },
  clearZone: { file: 'clear-zone-normal.jpg', alt: 'Two ultrasound panels: a, a bilobed placenta with an arrowhead on the preserved dark zone behind it; b, color Doppler showing fetal vessels near the cervix, labeled CX.', says: 'a, normal clear zone behind the placenta (arrowhead), bilobed. b, vasa previa near the cervix (CX).', credit: 'Tan et al., Insights Imaging 2026', title: 'Advancing placenta accreta spectrum diagnosis', figure: 'Figure 1, panels a and b', license: 'CC BY 4.0', source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13782375/', changed: 'cropped to panels a and b, resized' },
  rpoc: { file: 'retained-products-doppler.jpg', alt: 'Color Doppler ultrasound of the uterus showing vascular echogenic material in the cavity.', says: 'Retained products: echogenic material with blood flow in the cavity.', credit: 'Schonert et al., Cureus 2025', title: 'Point-of-care ultrasound for retained products of conception', figure: 'Figure 2', license: 'CC BY 4.0', source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11954578/', changed: 'unmodified' },
  scar: { file: 'scar-pregnancy.jpg', alt: 'Transvaginal ultrasound at 6 weeks 3 days, grayscale and Doppler: gestational sac low in the front wall at the cesarean scar with marked flow around it.', says: '6 weeks 3 days: sac in the cesarean scar, empty fundus and canal, marked Doppler flow.', credit: 'Huebner et al., Cureus 2023', title: 'Two Cesarean Scar Pregnancies That Developed Into Placenta Percreta', figure: 'Figure 1', license: 'CC BY 3.0', source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10159630/', changed: 'unmodified' },
  sch: { file: 'subchorionic-hematoma.jpg', alt: 'Transabdominal ultrasound with a star in the gestational sac and an arrow to a dark crescent behind the chorion.', says: 'Subchorionic hematoma: dark crescent (arrow) beside the sac (star).', credit: 'Boivin et al., POCUS J 2026', title: 'Evaluation of Pregnancy and Associated Complications Using POCUS', figure: 'Figure 6', license: 'CC BY 4.0', source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13856360/', changed: 'unmodified' },
  normalTrace: { file: 'tracing-normal.jpg', alt: 'Fetal heart rate strip with a baseline of 130 to 140, variability and accelerations.', says: 'Normal for comparison: baseline 130 to 140, variability, accelerations. Paper speed and grid differ from the sinusoidal strip.', credit: 'Mpourazanis et al., Cureus 2026', title: 'Velamentous Cord Insertion With Vaginal Delivery', figure: 'Figure 2, panel A', license: 'CC BY 4.0', source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12813728/', changed: 'cropped to the heart rate strip' },
  sinusoidal: { file: 'tracing-sinusoidal.jpg', alt: 'Fetal heart rate strip with a smooth, regular wave around 140 beats per minute.', says: 'Sinusoidal: smooth regular wave, fetal anemia. This case was fetomaternal hemorrhage. Paper speed 1 cm per minute.', credit: 'Smet et al., 2022', title: 'Massive fetomaternal hemorrhage: a case series and review of literature', figure: 'Figure 1', license: 'CC BY 4.0', source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11800682/', changed: 'cropped to the heart rate panel' },
  maternal: { file: 'maternal-surface.jpg', alt: 'Maternal surface of a delivered placenta in a tray, with all cotyledons present.', says: 'Normal maternal surface: cotyledons complete. Look for a gap.', credit: 'Ravedave, Wikimedia Commons, 2006', title: 'Human placenta uterine side', figure: 'single image', license: 'Public domain', source: 'https://commons.wikimedia.org/wiki/File:Human_placenta_uterine_side.jpg', changed: 'resized' },
  fetal: { file: 'fetal-surface.jpg', alt: 'Fetal surface of a delivered placenta with the cord and vessels tapering before the edge.', says: 'Normal fetal surface: vessels taper before the edge. A vessel running off the edge suggests a lobe left behind.', credit: 'Jeremy Kemp, Wikimedia Commons, 2005', title: 'Human placenta baby side', figure: 'single image', license: 'Public domain', source: 'https://commons.wikimedia.org/wiki/File:Human_placenta_baby_side.jpg', changed: 'unmodified' },
  accessory: { file: 'accessory-lobe.jpg', alt: 'Two views of a delivered placenta with a smaller accessory lobe and the cord inserting into the membranes, labeled.', says: 'Accessory lobe with the cord inserting into the membranes.', credit: 'Chanu et al., Cureus 2024', title: 'Prenatal Ultrasound Diagnosis of Vasa Previa With Careful Intraoperative Management', figure: 'Figure 2', license: 'CC BY 4.0', source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10994209/', changed: 'unmodified' },
  dysplasia: { file: 'mesenchymal-dysplasia-us.jpg', alt: 'Two ultrasound panels of a thick placenta with many small cystic spaces, beside a fetus.', says: 'Mesenchymal dysplasia: thick cystic placenta with a fetus. It is mistaken for a mole.', credit: 'Tang et al., Medicine 2023', title: 'Misdiagnosis of placental mesenchymal dysplasia as hydatidiform mole', figure: 'Figure 1, panels A and B', license: 'CC BY 4.0', source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10101295/', changed: 'cropped to panels A and B' },
  mole: { file: 'complete-mole-us.jpg', alt: 'First-trimester transvaginal ultrasound printout showing a uterus with many small cystic spaces and no fetus.', says: 'Complete mole, first trimester: cystic tissue and no fetus.', credit: 'Glaser et al., Cureus 2026', title: 'Spinal Anaesthesia for Complete Molar Pregnancy', figure: 'Figure 2', license: 'CC BY 4.0', source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12906317/', changed: 'cropped at the bottom' },
};

export function placImage(key: keyof typeof PICTURES): InfoPageImage {
  const p = PICTURES[key];
  return {
    src: `images/placental-disorders/${p.file}`,
    alt: p.alt,
    caption: `${p.says} Image: ${p.credit}, ${p.license}, ${p.changed}.`,
    sourceUrl: p.source,
    licenseUrl: DEED[p.license],
  };
}

const credits = (...keys: string[]) => ({
  heading: 'Image Credits',
  body: keys.map((k) => {
    const p = PICTURES[k];
    return `${p.credit}. [${p.title}](${p.source}), ${p.figure}, [${p.license}](${DEED[p.license]}), ${p.changed}.`;
  }).join('\n\n'),
});

const PAGES: InfoPage[] = [
  {
    id: 'plac-steps',
    title: 'Placental Disorders: Steps',
    subtitle: 'Bleeding in the second half of pregnancy and after birth',
    citations: pick(1, 2, 3, 5, 10, 18),
    sections: [
      { heading: '1. Resuscitate the mother', body: 'Left tilt, two large IVs, crossmatch, fibrinogen. [1]\n\n[First Minutes](#/node/plac-unstable)' },
      { heading: '2. Call early', body: 'Obstetrics, anesthesia, neonatal and the blood bank. [1]\n\n[First Minutes](#/node/plac-unstable)' },
      { heading: '3. Find the placenta', body: 'No digital exam until ultrasound excludes previa. [1]\n\n[Which cause?](#/node/plac-bleeding)' },
      { heading: '4. Treat the cause', body: '[Abruption](#/node/plac-abruption) · [Previa](#/node/plac-previa) · [Vasa previa](#/node/plac-vasa) · [Accreta](#/node/plac-accreta) [1][2][3][5]' },
      { heading: '5. Monitor the fetus', body: 'Continuously once the mother is being resuscitated. [1]\n\n[Abruption](#/node/plac-abruption)' },
      { heading: '6. Rh', body: 'Rh negative: give anti-D. [1][18]\n\n[Rh and KB](#/info/plac-rh)' },
      { heading: '7. After birth', body: 'Retained placenta: do not pull hard. Adherent placenta: stop. [5][10]\n\n[Retained placenta](#/node/plac-retained)' },
    ],
  },
  {
    id: 'plac-stop',
    title: 'Placental Disorders: Do NOT',
    subtitle: 'Critical pitfalls to avoid',
    citations: pick(1, 3, 5, 9, 10, 11, 39),
    sections: [
      { heading: '🛑 Do NOT do a digital exam before the placenta is located', body: 'It can provoke massive bleeding with previa. [1] [First Minutes](#/node/plac-unstable).' },
      { heading: '🛑 Do NOT let a normal ultrasound exclude abruption', body: 'Sensitivity was 24%. [1] [Abruption](#/node/plac-abruption).' },
      { heading: '🛑 Do NOT use the Kleihauer-Betke test to diagnose abruption', body: 'It is for sizing the anti-D dose. [1] [Abruption](#/node/plac-abruption).' },
      { heading: '🛑 Do NOT give tocolytics for major bleeding, instability or fetal compromise', body: 'They delay the delivery that is needed. [1] [First Minutes](#/node/plac-unstable).' },
      { heading: '🛑 Do NOT delay cesarean to confirm vasa previa', body: 'The fetus can bleed out in minutes. [3] [Vasa previa](#/node/plac-vasa).' },
      { heading: '🛑 Do NOT pull on an adherent placenta', body: 'Forced removal causes massive hemorrhage. [5] [Accreta](#/node/plac-accreta).' },
      { heading: '🛑 Do NOT pull hard on the cord or push on the fundus', body: 'Uterine inversion or a torn cord. [10] [Retained placenta](#/node/plac-retained).' },
      { heading: '🛑 Do NOT explore the uterus without anesthesia or analgesia', body: 'NICE requires an anesthetic. [11] [Retained placenta](#/node/plac-retained).' },
      { heading: '🛑 Do NOT curette a cesarean scar pregnancy blind', body: 'Sharp curettage alone is to be avoided. [39] [Scar pregnancy](#/node/plac-scar).' },
    ],
  },
  {
    id: 'plac-compare',
    title: 'Compare: Bleeding After 20 Weeks',
    subtitle: 'Abruption, previa, vasa previa, uterine rupture',
    citations: pick(1, 2, 3, 4, 10, 15, 24),
    sections: [
      { heading: 'What to do', body: '| Cause | Action |\n|---|---|\n| Abruption | Stabilize; deliver if mother or fetus compromised [1] |\n| Previa | No digital exam; cesarean if heavy [4][10] |\n| Vasa previa | Immediate cesarean and neonatal blood [3] |\n| Rupture | Immediate laparotomy [24] |' },
      { heading: 'Pain', body: '| Cause | Pain |\n|---|---|\n| Abruption | Continuous [1] |\n| Previa | Classically painless [4] |\n| Vasa previa | Painless [3] |\n| Rupture | Severe or constant [24]; may lessen after rupture [10] |' },
      { heading: 'Bleeding', body: '| Cause | Bleeding |\n|---|---|\n| Abruption | May be concealed [1] |\n| Previa | Intermittent [15] |\n| Vasa previa | Dark red when membranes rupture; fetal blood [3] |\n| Rupture | Vaginal or intra-abdominal, may be modest [10] |' },
      { heading: 'Uterus', body: '| Cause | Exam |\n|---|---|\n| Abruption | Tense, woody [1] |\n| Previa | Soft, relaxed [1][10] |\n| Vasa previa | Soft, non-tender [1] |\n| Rupture | Abnormal shape, fetal parts easily felt [10]; loss of station [24] |' },
      { heading: 'Fetus', body: '| Cause | Fetus |\n|---|---|\n| Abruption | Abnormal tracing in 69% [1]; distress or death [10] |\n| Previa | Usually normal [10] |\n| Vasa previa | Acute compromise, rapidly fatal [3] |\n| Rupture | Bradycardia, variable decelerations [24] |' },
      { heading: 'History', body: '| Cause | Clues |\n|---|---|\n| Abruption | Prior abruption, hypertension, trauma, cocaine, smoking [1] |\n| Previa | Prior cesarean or previa, IVF, smoking [1][2] |\n| Vasa previa | Velamentous cord, extra lobe, low placenta, IVF, twins [3] |\n| Rupture | Prior cesarean or myomectomy, labor [24] |' },
      { heading: 'Ultrasound', body: '| Cause | Ultrasound |\n|---|---|\n| Abruption | Often normal; sensitivity 24% [1] |\n| Previa | Diagnostic; transvaginal is safe [2] |\n| Vasa previa | Color and pulsed Doppler; do not delay delivery [3][4] |\n| Rupture | History, exam and fetal monitoring; surgery confirms [24] |\n\n[Picture atlas](#/info/plac-us)' },
    ],
  },
  {
    id: 'plac-us',
    title: 'Placenta Ultrasound Atlas',
    subtitle: 'Normal beside abnormal',
    citations: pick(2, 3, 5, 24, 26, 36, 39, 52, 55),
    sections: [
      { heading: 'Normal placenta and clear zone', image: placImage('clearZone'), body: 'Over 16 weeks, an edge 20 mm or more from the internal os is normal. [2] Thickness is usually given as no more than 40 mm, but there is no agreed definition of a thick placenta. [55]' },
      { heading: 'Previa', image: placImage('previa'), body: 'Previa lies over the internal os. Low-lying: edge 20 mm or less from it. Transvaginal is better than transabdominal and is safe. [2]' },
      { heading: 'Vasa previa', image: placImage('vasa'), body: 'Color Doppler over the internal os, then pulsed Doppler showing a fetal heart rate. [3]\n\n[Vasa previa: what to do](#/node/plac-vasa)' },
      { heading: 'Velamentous vessels', image: placImage('velamentous'), body: 'The vessels that are torn in vasa previa. [3]' },
      { heading: 'Abruption', image: placImage('abruptionUs'), body: 'A normal scan does not exclude it.\n\n[Abruption: what to do](#/node/plac-abruption)' },
      { heading: 'Abruption at pathology', image: placImage('abruptionSpecimen'), body: 'Clot lifts the placenta off the wall.' },
      { heading: 'Accreta: the bladder line', image: placImage('accretaBladder'), body: 'Compare with the normal clear zone above. [5]' },
      { heading: 'Accreta: high grade', image: placImage('accretaHigh'), body: 'Lacunae, lost clear zone, thin myometrium, bridging vessels. A normal scan does not exclude accreta. [5]' },
      { heading: 'Retained products', image: placImage('rpoc'), body: 'An echogenic mass is the best sign. Flow alone is not specific. [26]' },
      { heading: 'Subchorionic hematoma', image: placImage('sch'), body: 'A dark or gray crescent between chorion and myometrium. [36]\n\n[Subchorionic hematoma: what to do](#/node/plac-sch)' },
      { heading: 'Scar pregnancy on ultrasound', image: placImage('scar'), body: '[Cesarean scar pregnancy: what to do](#/node/plac-scar) [39]' },
      { heading: 'Mole', image: placImage('mole'), body: '[Molar Pregnancy](#/tree/molar-pregnancy)' },
      { heading: 'Looks like a mole', image: placImage('dysplasia'), body: 'With a live fetus and a cystic placenta, think of mesenchymal dysplasia. [52]' },
      { heading: 'Normal tracing', image: placImage('normalTrace'), body: 'Compare with the next strip.' },
      { heading: 'Sinusoidal tracing', image: placImage('sinusoidal'), body: '[Fetomaternal hemorrhage](#/node/plac-fmh)' },
      credits('clearZone', 'previa', 'vasa', 'velamentous', 'abruptionUs', 'abruptionSpecimen', 'accretaBladder', 'accretaHigh', 'rpoc', 'sch', 'scar', 'mole', 'dysplasia', 'normalTrace', 'sinusoidal'),
    ],
  },
  {
    id: 'plac-rh',
    title: 'Rh and Kleihauer-Betke',
    subtitle: 'One worked dose, and where methods differ',
    citations: pick(1, 14, 17, 18, 19, 20, 22, 23),
    sections: [
      { heading: 'Who gets anti-D', body: 'Rh-negative, not sensitized, with bleeding after 20 weeks: give it and measure the bleed. [1][18] After 12 weeks the dose is 300 mcg. [18] RCOG gives at least 500 IU (100 mcg) after 20 weeks, then tests. [1] Give within 72 hours. [17]\n\nUnder 20 weeks: [Early pregnancy Rh guidance](#/tree/rhogam-early-pregnancy)' },
      { heading: 'Worked example: KB 1.2%', body: 'Maternal blood volume taken as 5000 mL. [22]\n\n1. Fetal whole blood: 1.2 ÷ 100 × 5000 = 60 mL [22]\n2. One 300 mcg vial covers 30 mL fetal blood (15 mL red cells): 60 ÷ 30 = 2.0 vials [17]\n3. Add one vial: 2 + 1 = 3 vials = 900 mcg [23]\n\nThe KB Dosing calculator gives the same 3 vials.\n\n[KB Dosing calculator](#/calculator/kb-dosing) · [Rh decision tool](#/calculator/rhig-calculator)' },
      { heading: 'The same result by other methods', body: '| Method | Dose for KB 1.2% |\n|---|---|\n| AABB rule and app calculator | 3 vials, 900 mcg [23] |\n| US label | 30 mL red cells ÷ 15 = 2 vials, 600 mcg [17] |\n| SOGC 2024 | 300 + (30 extra mL × 10 mcg) = 600 mcg [19] |\n\nUse your blood bank\'s calculation.' },
      { heading: 'Rounding', body: 'The AABB rule rounds to the nearest whole vial, then adds one. [23] The app calculator always rounds up, then adds one. They differ when the first decimal is below 5: KB 2.5% is 4.2 vials, which is 5 by the AABB rule and 6 on the calculator. The US label rounds a fraction up and adds nothing. [17]' },
      { heading: 'Who gets tested', body: '| Source | Test for fetal blood |\n|---|---|\n| ACOG 2017 | Rh-negative with bleeding; repeat if recurrent [18] |\n| AFP 2014 | All major trauma, whatever the Rh type [14] |\n| French college 2026 | Not routinely for bleeding in pregnancy [20] |\n\nA 5000 mL estimate may understate the bleed in a larger patient. [22] The test does not diagnose abruption. [1]' },
    ],
  },
  {
    id: 'plac-weeks',
    title: 'By Weeks of Gestation',
    subtitle: 'Steroids, magnesium, viability, Rh',
    citations: pick(1, 4, 7, 8, 12, 13, 18, 33, 34),
    sections: [
      { heading: 'Under 22 weeks', body: 'Steroids not recommended at 20 to 21 6/7. [8]\n\nRh: [Early pregnancy guidance](#/tree/rhogam-early-pregnancy)' },
      { heading: '22 to 23 6/7 weeks', body: '| Question | Guidance |\n|---|---|\n| Viability | Depends on many factors; counsel the family [8] |\n| Steroids, ACOG-SMFM 2021 | May be given at 22 if resuscitation is planned [8] |\n| Steroids, NICE 2022 | Discuss case by case 22+0 to 23+6 [12] |\n| Steroids, ACOG 2017 | May be considered from 23 0/7 [7] |\n| Magnesium, NICE 2022 | Discuss at 23+0 to 23+6 [12] |\n| Fetal monitoring after trauma | Viable from 23 weeks in SOGC [13] |' },
      { heading: '24 to 33 6/7 weeks', body: '| Question | Guidance |\n|---|---|\n| Steroids, ACOG 2017 | Single course, birth likely within 7 days [7] |\n| Steroids, NICE 2022 | Offer 24+0 to 33+6 [12] |\n| Steroids, WHO 2022 | 24 to 34 weeks, no maternal infection [34] |\n| Steroids, RCOG 2011 bleeding | 24+0 to 34+6 [1] |\n| Magnesium, NICE 2022 | Offer 24+0 to 29+6, consider 30+0 to 33+6 [12] |\n| Magnesium, SMFM 2020 | Under 32 weeks (growth restriction) [33] |' },
      { heading: '34 to 36 6/7 weeks', body: '| Source | Late preterm steroids |\n|---|---|\n| ACOG 2017 | May be considered if no earlier course [7] |\n| SMFM 2018 | If waiting and birth likely within 7 days [4] |\n| NICE 2022 | Consider 34+0 to 35+6 [12] |\n\nActive bleeding with previa in this window: do not delay delivery for steroids. [4]' },
      { heading: 'Doses', body: '**Steroid course, 24 mg total** [34]\n• Betamethasone 12 mg IM, 2 doses 24 hours apart\n• Or dexamethasone 6 mg IM every 12 hours, 4 doses\n\n**Magnesium for the baby\'s brain, NICE** [12]\n• 4 g IV over 15 minutes, then 1 g per hour until birth or for 24 hours\n\nNo current ACOG magnesium document was found.' },
      { heading: 'Rh', body: 'Bleeding after 20 weeks in an Rh-negative patient: anti-D. [18]\n\n[Rh and KB](#/info/plac-rh)' },
    ],
  },
  {
    id: 'plac-timing',
    title: 'Delivery Timing by Disorder',
    subtitle: 'Stable patients. Guidelines side by side. Obstetrics decides.',
    citations: pick(1, 2, 3, 4, 5, 6, 25, 32, 33, 39),
    sections: [
      { heading: 'Any disorder, unstable', body: 'Heavy bleeding, coagulopathy, abnormal tracing or maternal instability: deliver now, whatever the table says. [4]' },
      { heading: 'Previa', body: '| Source | Weeks |\n|---|---|\n| SMFM 2018 | 36 0/7 to 37 6/7 [4] |\n| ACOG 2021 | 36 0/7 to 37 6/7 [6] |\n| RCOG 2018, no complications | 36 to 37 [2] |\n| RCOG 2018, with bleeding or other risk | 35+1 to 36+6 [2] |\n\nRisk of emergency bleeding by week: 4.7% by 35, 15% by 36, 30% by 37, 59% by 38. [2] A 2026 RCOG edition exists and was not read.' },
      { heading: 'Accreta spectrum', body: '| Source | Weeks |\n|---|---|\n| ACOG/SMFM 2018 | 34 0/7 to 35 6/7 [5] |\n| ACOG 2021 | 34 0/7 to 35 6/7 [6] |\n| SMFM 2018 | 34 to 37 [4] |\n| RCOG 2018, no other risk | 35+0 to 36+6 [2] |\n\nWaiting beyond 36 0/7 is not advised. [5]' },
      { heading: 'Vasa previa', body: '| Source | Weeks |\n|---|---|\n| RCOG 2018 | 34 to 36 [3] |\n| SMFM 2018 | 34 to 37 [4] |\n| ACOG 2021 | 34 0/7 to 37 0/7 [6] |\n| Delphi 2024 | 35 to 37 [25] |' },
      { heading: 'Abruption', body: '| Source | Plan |\n|---|---|\n| SMFM 2018, stable | Late preterm or early term [4] |\n| RCOG 2011, under 37, settled | No elective preterm delivery [1] |\n| RCOG 2011, 37 or more | Consider induction [1] |\n| ACOG 2021, chronic | Individualize [6] |' },
      { heading: 'Growth restriction (SMFM 2020)', body: '| Finding | Weeks |\n|---|---|\n| 3rd to 10th centile, normal Doppler | 38 to 39 [33] |\n| Under 3rd centile or less diastolic flow | 37 [33] |\n| Absent end-diastolic flow | 33 to 34 [33] |\n| Reversed end-diastolic flow | 30 to 32 [33] |' },
      { heading: 'Others', body: '• Cesarean scar pregnancy that continues: repeat cesarean at 34 0/7 to 35 6/7 [39]\n• Reduced fetal movement after 38+6: discuss induction [32]' },
    ],
  },
  {
    id: 'plac-exam',
    title: 'Examine the Placenta',
    subtitle: 'Complete or not, and what to send',
    citations: pick(3, 10, 49, 57),
    sections: [
      { heading: '1. Maternal surface', image: placImage('maternal'), body: 'All cotyledons present, no torn edge. A missing piece: tell obstetrics. [10]' },
      { heading: '2. Fetal surface and membranes', image: placImage('fetal'), body: 'Follow vessels past the edge. Note where the cord inserts.' },
      { heading: '3. Extra lobe', image: placImage('accessory'), body: 'An extra lobe or a membranous cord insertion matters for retained tissue and for vasa previa. [3][49]' },
      { heading: '4. Send to pathology', body: '**Send it** [57]\n• Unexplained bleeding or abruption\n• Severe trauma\n• Fever or suspected infection\n• Preeclampsia or growth restriction\n• Abnormal size, cord lesion, vasa previa or velamentous cord\n• Stillbirth, neonatal death or NICU transfer\n• Twins with unclear chorionicity or over 20% weight difference' },
      { heading: '5. How', body: 'Fresh, in a sealed container, not in formalin and not frozen. Some laboratories want otherwise: check yours. [57]\n\nOn the form: indication, history, gestational age, cord length including any missing part, ultrasound results, number of fetuses, birth weight. [57]' },
      credits('maternal', 'fetal', 'accessory'),
    ],
  },
  {
    id: 'plac-index',
    title: 'All Placental Disorders',
    subtitle: 'Find it by name',
    citations: pick(1),
    sections: [
      { heading: 'Bleeding', body: '[Placental abruption (abruptio placentae), including concealed](#/node/plac-abruption)\n[Placenta previa and low-lying placenta](#/node/plac-previa)\n[Vasa previa](#/node/plac-vasa)\n[Placenta accreta, increta, percreta](#/node/plac-accreta)\n[Subchorionic hematoma or hemorrhage](#/node/plac-sch)\n[Cesarean scar pregnancy](#/node/plac-scar)' },
      { heading: 'After birth', body: '[Retained placenta and manual removal of the placenta](#/node/plac-retained)\n[Retained products and subinvolution of the placental site](#/node/plac-late)\n[Postpartum hemorrhage](#/tree/pph)' },
      { heading: 'Infection, blood and fetus', body: '[Intraamniotic infection (chorioamnionitis)](#/node/plac-iai)\n[Fetomaternal hemorrhage](#/node/plac-fmh)\n[Placental insufficiency, growth restriction, reduced fetal movement](#/node/plac-dfm)\n[Preeclampsia and HELLP](#/node/plac-preeclampsia)' },
      { heading: 'Shape, cord and masses', body: '[Velamentous and marginal cord insertion](#/node/plac-names)\n[Succenturiate, bilobed, circumvallate, membranacea](#/node/plac-names)\n[Chorioangioma](#/node/plac-names)\n[Mesenchymal dysplasia](#/node/plac-names)\n[Infarction](#/node/plac-names)' },
      { heading: 'Twins, infections, lesions', body: '[Twin-twin transfusion and TAPS](#/node/plac-other)\n[Listeria, malaria, syphilis, COVID, CMV](#/node/plac-other)\n[Perivillous fibrin, intervillositis, villitis](#/node/plac-other)' },
      { heading: 'Trophoblast', body: '[Molar pregnancy](#/tree/molar-pregnancy)\n[Choriocarcinoma, PSTT, ETT](#/node/plac-other)' },
    ],
  },
];

export const PLACENTAL_DISORDERS_INFO_PAGES: Record<string, InfoPage> = Object.fromEntries(PAGES.map((p) => [p.id, p]));
