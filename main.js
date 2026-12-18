/* Tara P. Menon: site script
   Edit SHELF (selected papers and poems) and PUBS (full list) below.
   img: first-page image in assets/pages. Without img, the page is drawn from fig. */

const PM = id => `https://pubmed.ncbi.nlm.nih.gov/${id}/`;
const DOI = d => `https://doi.org/${d}`;
const PMC = id => `https://pmc.ncbi.nlm.nih.gov/articles/${id}/`;

/* ---------------------------------------------------------
   THE SHELF
   shape: upright (default) | lean | flat (poems, stacked)
   --------------------------------------------------------- */
const SHELF = [
  {
    spine: "Corruption & cancer",
    title: "Corruption as a structural correlate of global cancer outcomes",
    journal: "Journal of the National Cancer Institute", jshort: "JNCI", year: 2026,
    kind: "Original article", first: true,
    authors: "<b>Menon TP</b>, Jella TK, Swami N, Pramesh CS, et al., Dee EC",
    blurb: "Countries with lower perceived corruption have lower cancer mortality-to-incidence ratios. Across 173 countries, we found that this link overlaps heavily with development and health system capacity: adjusting for GDP, universal health coverage, the Human Development Index, and health spending shrank it by 94%. Good governance still matters for population health, but these comparisons alone can't show that reducing corruption improves survival.",
    links: [{ label: "PubMed", url: PM("43150553") }, { label: "Journal", url: DOI("10.1093/jnci/djag482") }],
    color: "#8e1c22", h: 286, w: 60, fig: "scatter",
    cap: "Corruption Perceptions Index vs. MIR, 173 countries (schematic)"
  },
  {
    spine: "Childhood cancer, SAARC",
    title: "The burden of childhood cancers in the SAARC region: a population-based, cross-sectional GLOBOCAN 2022 analysis",
    journal: "The Lancet Regional Health: Southeast Asia", jshort: "Lancet RH SEA", year: 2026,
    kind: "Research paper", first: true,
    authors: "<b>Menon TP</b>, Selvasingh J, Jella TK, Pramesh CS, et al., Gyawali B, Dee EC",
    blurb: "South Asia is home to about 600 million children aged 0 to 14, a quarter of the world's. Across the eight SAARC countries we estimated 37,716 new childhood cancer diagnoses and 17,698 deaths in 2022. Leukemia led everywhere, and mortality-to-incidence ratios ranged from 0.30 in Sri Lanka to 0.57 in Afghanistan, with the widest gaps in CNS tumors.",
    links: [{ label: "PubMed", url: PM("42519114") }, { label: "Free full text", url: PMC("PMC13382643") }, { label: "Journal", url: DOI("10.1016/j.lansea.2026.100815") }],
    color: "#1f4e5a", h: 304, w: 64, img: "saarc"
  },
  {
    spine: "Intersectionality",
    title: "Intersectionality of cancer disparities in South Asia",
    journal: "The Lancet Global Health", year: 2026,
    kind: "Health Policy", first: true, img: "intersectionality",
    authors: "<b>Menon TP</b>, Mathew A, Iyengar P, Gyawali B, Pramesh CS, Dee EC",
    blurb: "More than 2 billion people live in SAARC countries, and cancer outcomes there depend on more than income. Gender, caste, religion, language, geography, and sexual or gender minority status overlap to shape who gets screened, diagnosed, and treated. We propose an agenda built on disaggregated registry data, equitable financing and workforce deployment, and bias mitigation in clinical training.",
    links: [{ label: "PubMed", url: PM("41519156") }, { label: "Free full text", url: PMC("PMC12810684") }, { label: "Journal", url: DOI("10.1016/S2214-109X(25)00444-9") }],
    color: "#c08a2e", h: 268, w: 54
  },
  {
    spine: "Foundation models",
    title: "Foundation model embeddings for multimodal oncology data integration",
    journal: "npj Digital Medicine", year: 2026,
    kind: "News & Views", first: true, img: "embeddings",
    authors: "<b>Menon TP</b>, Mahajan A, Powell D",
    blurb: "Cancer care produces clinical notes, pathology slides, radiology scans, and molecular profiles that rarely meet in one place. Using the HONeYBEE platform as a case, we look at how foundation model embeddings could combine them into a single patient representation, and at the clinical and technical problems between that idea and routine care.",
    links: [{ label: "PubMed", url: PM("41514042") }, { label: "Free full text", url: PMC("PMC12881576") }, { label: "Journal", url: DOI("10.1038/s41746-025-02312-8") }],
    color: "#1e2a3a", h: 294, w: 52
  },
  {
    spine: "AI & AF screening",
    title: "Reimagining atrial fibrillation screening beyond age-based thresholds using AI",
    journal: "npj Digital Medicine", year: 2026,
    kind: "News & Views", first: true, img: "afib",
    authors: "<b>Menon TP</b>, Mahajan A, Powell D",
    blurb: "Many atrial fibrillation screening programs start at an age cutoff. AI applied to handheld single-lead ECGs can predict incident AF about as well as established clinical risk scores, but noisy signals, workflow complexity, and unclear risk thresholds still limit real-world use. We discuss what risk-based screening would need to work in practice.",
    links: [{ label: "PubMed", url: PM("41888221") }, { label: "Free full text", url: PMC("PMC13187120") }, { label: "Journal", url: DOI("10.1038/s41746-026-02485-w") }],
    color: "#5b3a55", h: 256, w: 48
  },
  {
    spine: "AI-resilient interviews",
    title: "Designing AI-resilient admissions interviews for health professions training in the age of generative AI",
    journal: "npj Digital Medicine", year: 2026,
    kind: "News & Views", first: true, img: "interviews",
    authors: "<b>Menon T</b>, Mahajan A, Powell D",
    blurb: "Generative AI raised real concerns about fairness in virtual admissions interviews, and many programs responded with detection software, proctoring, or bans. Drawing on a randomized trial of AI use during virtual Multiple Mini-Interviews, we argue that interview design is a more durable answer than detection.",
    links: [{ label: "PubMed", url: PM("42026111") }, { label: "Free full text", url: PMC("PMC13316052") }, { label: "Journal", url: DOI("10.1038/s41746-026-02667-6") }],
    color: "#66785c", h: 276, w: 50
  },
  {
    spine: "AI & gastric cancer",
    title: "Diagnosis to dissection: AI's role in early detection and surgical intervention for gastric cancer",
    journal: "Journal of Robotic Surgery", year: 2024,
    kind: "Review", first: true, img: "gastric",
    authors: "<b>Pattilachan TM</b>, Christodoulou M, Ross S",
    blurb: "Early gastric cancer is easy to miss, and late diagnosis lowers survival. This review covers how AI is being used to find gastric cancer earlier through image analysis and to support surgical decisions before, during, and after an operation, along with the ethical, legal, and practical problems that come with deploying it, including the need for training and standard protocols.",
    links: [{ label: "PubMed", url: PM("38900376") }, { label: "Journal", url: DOI("10.1007/s11701-024-02005-6") }],
    color: "#b5573a", h: 262, w: 46
  },
  {
    spine: "Tampa score & costs",
    title: "Internal validation of the Tampa Robotic Difficulty Scoring System: real-time assessment of the novel robotic scoring system in predicting financial costs of hepatectomy",
    journal: "Surgical Endoscopy", year: 2026,
    kind: "Original article", first: true, img: "tampa-costs",
    authors: "<b>Pattilachan TM</b>, Christodoulou M, Ross SB, Sucandy I",
    blurb: "The Tampa Robotic Difficulty Score was built to help plan robotic liver surgery. Across 124 robotic hepatectomies, harder cases brought higher total charges, variable costs, and fixed costs, but hospital reimbursement did not rise with complexity, leaving hospitals with a disproportionate burden in the most complex cases.",
    links: [{ label: "PubMed", url: PM("41545571") }, { label: "Journal", url: DOI("10.1007/s00464-025-12543-1") }],
    color: "#2d2c2a", h: 290, w: 56
  },
  {
    spine: "Bubble drug delivery",
    title: "Bubble-based drug delivery systems: next-generation diagnosis to therapy",
    journal: "Journal of Functional Biomaterials", jshort: "J Funct Biomater", year: 2023,
    kind: "Review", first: false, shape: "lean", img: "jfb",
    authors: "Kancheva M, Aronson L, <b>Pattilachan T</b>, Sautto F, Daines B, Thommes D, Shar A, Razavi M",
    blurb: "Microbubbles and nanobubbles can carry drugs and genes and release them where ultrasound is applied, which could mean fewer systemic side effects than standard administration. This review covers work from 2016 to 2022 on their use in imaging, cancer, osteoporosis, gene delivery, and infections, including clinical trials under way.",
    links: [{ label: "PubMed", url: PM("37504868") }, { label: "Free full text", url: PMC("PMC10382061") }, { label: "Journal", url: DOI("10.3390/jfb14070373") }],
    color: "#ddcbb0", text: "#2b2721", h: 256, w: 46
  },
  {
    spine: "Nanobubble siRNA",
    title: "Bone-targeted ultrasound-responsive nanobubbles for siRNA delivery to treat osteoporosis in mice",
    journal: "Biomaterials Advances", jshort: "Biomater Adv", year: 2025,
    kind: "Original article", first: false, shape: "lean",
    authors: "Sotoudehbagha P, Flores AC, Hartmann T, <b>Pattilachan T</b>, Razavi M",
    blurb: "We loaded cathepsin K siRNA into bone-targeted nanobubbles that release their cargo under low-intensity ultrasound, and tested them in ovariectomized mice as a model of osteoporosis. Treated mice had thicker distal cortical bone (174 vs. 144 μm) and a higher bone volume fraction (16.5% vs. 6.6%), with no adverse findings in the liver, kidney, or heart.",
    links: [{ label: "PubMed", url: PM("39447239") }, { label: "Journal", url: DOI("10.1016/j.bioadv.2024.214078") }],
    color: "#9db3bf", text: "#1d2a31", h: 244, w: 42, fig: "compare",
    figData: { a: "NB-siRNA", b: "Control", groups: [["Cortical bone (μm)", 174.4, 144.3], ["Bone volume (%)", 16.5, 6.55]] },
    cap: "Ovariectomized mice after 4 weeks of treatment, as reported in the abstract"
  },

  /* poems, lying flat (first one sits at the bottom of the stack) */
  {
    spine: "Phase I, Arms Crossed",
    title: "Phase I, Arms Crossed",
    journal: "JAMA, Poetry and Medicine", year: 2025,
    kind: "Poem", first: true, shape: "flat", img: "phase-one",
    authors: "<b>Menon TP</b>",
    blurb: "A poem from the chair of an early-phase cancer trial, where the drug probably won't save you and might help someone later.",
    links: [{ label: "Read in JAMA", url: DOI("10.1001/jama.2025.12308") }],
    color: "#7c1d22", h: 30, w: 236
  },
  {
    spine: "Alignment Mark",
    title: "Alignment Mark",
    journal: "International Journal of Radiation Oncology, Biology, Physics (A Dose of Poetry)", year: 2025,
    kind: "Poem", first: true, shape: "flat", img: "alignment-mark",
    authors: "<b>Menon TP</b>",
    blurb: "A poem about the small tattoo dot used to line up radiation: a fixed point in a body that keeps shifting.",
    links: [{ label: "Read in the Red Journal", url: DOI("10.1016/j.ijrobp.2025.07.1421") }],
    color: "#eadfce", text: "#2b2721", h: 27, w: 190
  },
  {
    spine: "This one ritual",
    title: "This one ritual",
    journal: "Palliative and Supportive Care", year: 2025,
    kind: "Poem", first: true, shape: "flat", img: "this-one-ritual",
    authors: "<b>Menon TP</b>",
    blurb: "A poem about mouth care for a dying patient, and why it is the one ritual not to rush.",
    links: [{ label: "Read in Palliative and Supportive Care", url: DOI("10.1017/S1478951525100539") }],
    color: "#42505e", h: 28, w: 200
  }
];

/* ---------------------------------------------------------
   FULL PUBLICATION LIST
   tags: global | ai | surgery | poetry ; first: first or sole author
   pm = PubMed ID, doi = DOI, status = shown when there is no link yet
   --------------------------------------------------------- */
const PUBS = [
  { y: 2026, t: "Corruption as a structural correlate of global cancer outcomes", j: "Journal of the National Cancer Institute", pm: "43150553", doi: "10.1093/jnci/djag482", first: 1, tags: ["global"] },
  { y: 2026, t: "Single-session laparoscopic cholecystectomy with transcystic balloon sphincteroplasty and rendezvous ERCP for sphincter of Oddi hypertrophy: a case report", j: "Journal of Surgical Case Reports", pm: "43054578", doi: "10.1093/jscr/rjag1047", first: 1, tags: ["surgery"] },
  { y: 2026, t: "Community-based interventions to improve hepatitis C linkage to care among people with substance use disorders in Southwest Virginia: a pragmatic sequential cohort study", j: "Research Connections", pm: "42866691", doi: "10.1093/rescon/vmag171", tags: ["global"] },
  { y: 2026, t: "Rare case of ALK-positive large B-cell lymphoma in a young adult: diagnostic and therapeutic challenges", j: "Case Reports in Hematology", pm: "42597426", doi: "10.1155/crh/8134782", first: 1, tags: ["surgery"] },
  { y: 2026, t: "Global burden of elevated LDL-C: findings from the Global Burden of Disease Study 2023", j: "JAMA (GBD 2023 LDL Cholesterol Collaborators)", pm: "42525403", doi: "10.1001/jama.2026.8628", tags: ["global"] },
  { y: 2026, t: "The burden of childhood cancers in the South Asian Association for Regional Cooperation (SAARC) region: a population-based, cross-sectional GLOBOCAN 2022 analysis", j: "The Lancet Regional Health: Southeast Asia", pm: "42519114", doi: "10.1016/j.lansea.2026.100815", first: 1, tags: ["global"] },
  { y: 2026, t: "From residency to fellowship: gender and race in neurotology fellowships compared with otolaryngology residency", j: "Otology & Neurotology", doi: "10.1097/MAO.0000000000004946", tags: ["surgery"] },
  { y: 2026, t: "Designing AI-resilient admissions interviews for health professions training in the age of generative AI", j: "npj Digital Medicine", pm: "42026111", doi: "10.1038/s41746-026-02667-6", first: 1, tags: ["ai"] },
  { y: 2026, t: "Reimagining atrial fibrillation screening beyond age-based thresholds using AI", j: "npj Digital Medicine", pm: "41888221", doi: "10.1038/s41746-026-02485-w", first: 1, tags: ["ai"] },
  { y: 2026, t: "Internal validation of the Tampa Robotic Difficulty Scoring System: real-time assessment in predicting financial costs of hepatectomy", j: "Surgical Endoscopy", pm: "41545571", doi: "10.1007/s00464-025-12543-1", first: 1, tags: ["surgery"] },
  { y: 2026, t: "Foundation model embeddings for multimodal oncology data integration", j: "npj Digital Medicine", pm: "41514042", doi: "10.1038/s41746-025-02312-8", first: 1, tags: ["ai"] },
  { y: 2026, t: "Intersectionality of cancer disparities in South Asia", j: "The Lancet Global Health", pm: "41519156", doi: "10.1016/S2214-109X(25)00444-9", first: 1, tags: ["global"] },
  { y: 2026, t: "Global burden of lower respiratory infections and aetiologies, 1990–2023: a systematic analysis for the Global Burden of Disease Study 2023", j: "The Lancet Infectious Diseases (GBD 2023 Collaborators)", pm: "41412141", doi: "10.1016/S1473-3099(25)00689-9", tags: ["global"] },
  { y: 2026, t: "Elevated red cell distribution width is associated with adverse outcomes following anterior cervical discectomy and fusion: a multi-institutional propensity-matched study", j: "Clinical Spine Surgery", status: "In press", tags: ["surgery"] },
  { y: 2026, t: "Comparing the utility of the modified 5-item frailty index and Risk Analysis Index in elderly patients undergoing anterior cervical discectomy and fusion", j: "HSS Journal", status: "In press", tags: ["surgery"] },
  { y: 2026, t: "Nanotechnology and bone regeneration", j: "Musculoskeletal Repair and Regeneration (book chapter)", status: "Book chapter", tags: [] },
  { y: 2025, t: "The global, regional, and national burden of cancer, 1990–2023, with forecasts to 2050: a systematic analysis for the Global Burden of Disease Study 2023", j: "The Lancet (GBD 2023 Cancer Collaborators)", doi: "10.1016/S0140-6736(25)01635-6", tags: ["global"] },
  { y: 2025, t: "Phase I, Arms Crossed (poem)", j: "JAMA, Poetry and Medicine", doi: "10.1001/jama.2025.12308", first: 1, tags: ["poetry"] },
  { y: 2025, t: "Alignment Mark (poem)", j: "International Journal of Radiation Oncology, Biology, Physics", doi: "10.1016/j.ijrobp.2025.07.1421", first: 1, tags: ["poetry"] },
  { y: 2025, t: "This one ritual (poem)", j: "Palliative and Supportive Care", doi: "10.1017/S1478951525100539", first: 1, tags: ["poetry"] },
  { y: 2025, t: "Exploring the neurological impact of prematurity: shared mechanisms in periventricular leukomalacia, intraventricular hemorrhage, and hydrocephalus", j: "Early Human Development", doi: "10.1016/j.earlhumdev.2025.106435", tags: [] },
  { y: 2025, t: "The future of pain management", j: "Neurologic Clinics", pm: "40675668", doi: "10.1016/j.ncl.2025.04.007", tags: [] },
  { y: 2025, t: "A decade-long prospective analysis of the learning curve after 435 robotic pancreaticoduodenectomies from a single tertiary institution", j: "Journal of Robotic Surgery", pm: "40643746", doi: "10.1007/s11701-025-02553-5", tags: ["surgery"] },
  { y: 2025, t: "The role of the AST-to-platelet ratio index (APRI) score on outcomes following robotic minor, technically major, and major hepatectomy for liver tumors", j: "Journal of Robotic Surgery", pm: "40353909", doi: "10.1007/s11701-025-02372-8", tags: ["surgery"] },
  { y: 2025, t: "Robotic extended right posterior sectionectomy for epithelioid hemangioendothelioma", j: "Journal of Gastrointestinal Surgery", pm: "40049510", doi: "10.1016/j.gassur.2025.102010", first: 1, tags: ["surgery"] },
  { y: 2025, t: "Implications of robotic platforms for repeat hepatectomies: a propensity score matched study of clinical outcomes", j: "Updates in Surgery", pm: "39946054", doi: "10.1007/s13304-025-02117-0", tags: ["surgery"] },
  { y: 2025, t: "Bone-targeted ultrasound-responsive nanobubbles for siRNA delivery to treat osteoporosis in mice", j: "Biomaterials Advances", pm: "39447239", doi: "10.1016/j.bioadv.2024.214078", tags: [] },
  { y: 2025, t: "Caudate lobe and posterosuperior segment hepatectomy using the robotic approach: outcome analysis of liver resection in difficult locations", j: "American Journal of Surgery", pm: "39393300", doi: "10.1016/j.amjsurg.2024.115996", tags: ["surgery"] },
  { y: 2025, t: "When and how to convert during robotic pancreaticoduodenectomy", j: "Pancreatoduodenectomy for Cancer (Springer, book chapter)", status: "Book chapter", tags: ["surgery"] },
  { y: 2024, t: "Tampa difficulty score: a scoring system for difficulty of robotic pancreaticoduodenectomy", j: "Journal of Robotic Surgery", pm: "39681738", doi: "10.1007/s11701-024-02189-x", tags: ["surgery"] },
  { y: 2024, t: "An institutional analysis of hospital readmission following a robotic pancreaticoduodenectomy", j: "Journal of Robotic Surgery", pm: "39661231", doi: "10.1007/s11701-024-02186-0", tags: ["surgery"] },
  { y: 2024, t: "Detection of polio virus in Gaza's sewage demands immediate action", j: "Frontiers in Public Health", pm: "39691657", doi: "10.3389/fpubh.2024.1474554", first: 1, tags: ["global"] },
  { y: 2024, t: "Internal validation of the Tampa Robotic Difficulty Scoring System: real-time assessment in predicting clinical outcomes after hepatectomy", j: "Surgical Endoscopy", pm: "39347959", doi: "10.1007/s00464-024-11291-y", first: 1, tags: ["surgery"] },
  { y: 2024, t: "Diagnosis to dissection: AI's role in early detection and surgical intervention for gastric cancer", j: "Journal of Robotic Surgery", pm: "38900376", doi: "10.1007/s11701-024-02005-6", first: 1, tags: ["ai", "surgery"] },
  { y: 2024, t: "ASO Author Reflections: expanding minimally invasive options for perihilar cholangiocarcinoma, the use of robotic platform in biliovascular reconstruction", j: "Annals of Surgical Oncology", pm: "38705939", first: 1, tags: ["surgery"] },
  { y: 2024, t: "ASO Author Reflections: technical approach to inferior vena cava resection and replacement during liver resection", j: "Annals of Surgical Oncology", pm: "38709363", first: 1, tags: ["surgery"] },
  { y: 2024, t: "Robotic left hepatectomy with en bloc biliary resection and Roux-en-Y hepaticojejunostomy: a technique of portal venous tangential vascular reconstruction", j: "Annals of Surgical Oncology", pm: "38656639", doi: "10.1245/s10434-024-15301-0", tags: ["surgery"] },
  { y: 2024, t: "A comparative assessment of ACS NSQIP-predicted and actual surgical risk outcomes of robotic transhiatal esophagectomy for esophageal adenocarcinoma", j: "Journal of Robotic Surgery", pm: "38967816", tags: ["surgery"] },
  { y: 2024, t: "Do pre-operative endoscopic procedures impact the surgical outcomes of robotic pancreaticoduodenectomy?", j: "Journal of Robotic Surgery", pm: "38967695", tags: ["surgery"] },
  { y: 2024, t: "A single institution's experience with robotic resections of biliary tract cancers: short-term outcomes and long-term survival", j: "Journal of Gastrointestinal Surgery", pm: "38942191", tags: ["surgery"] },
  { y: 2024, t: "A decade of experience with 530 minimally invasive robotic hepatectomies from a single tertiary hepatobiliary center", j: "Journal of Gastrointestinal Surgery", pm: "38821208", tags: ["surgery"] },
  { y: 2024, t: "Effect of IWATE laparoscopic difficulty score on postoperative outcomes and costs for robotic hepatectomy", j: "Journal of Hepato-Biliary-Pancreatic Sciences", pm: "38800881", tags: ["surgery"] },
  { y: 2024, t: "Initial clinical outcomes of robotic resection for perihilar cholangiocarcinoma: is it safe and effective?", j: "Journal of Surgical Oncology", pm: "38739865", tags: ["surgery"] },
  { y: 2024, t: "ASO Author Reflections: application of robotic technique for treatment of biliary sclerosis from hepatic artery infusion pump chemotherapy", j: "Annals of Surgical Oncology", pm: "38689170", tags: ["surgery"] },
  { y: 2024, t: "The robotic-assisted laparoscopic approach to biliary tract resection and reconstruction for benign indications", j: "World Journal of Surgery", pm: "38686796", tags: ["surgery"] },
  { y: 2024, t: "A comparative analysis of robotic versus open pancreaticoduodenectomy in octogenarians", j: "Journal of Robotic Surgery", pm: "38668931", tags: ["surgery"] },
  { y: 2024, t: "Learning curve analysis after 500 robotic hepatectomies", j: "Journal of Gastrointestinal Surgery", pm: "38636723", tags: ["surgery"] },
  { y: 2024, t: "The oncological stress test of neoadjuvant therapy: a systematic review in outcomes of neoadjuvant therapy compared to upfront resection approach for borderline resectable pancreatic adenocarcinoma", j: "The American Surgeon", pm: "38635295", doi: "10.1177/00031348241248703", tags: ["surgery"] },
  { y: 2024, t: "Robotic biliary stricturoplasty and Roux-en-Y hepaticojejunostomy after hepatic artery infusion pump injury", j: "Annals of Surgical Oncology", pm: "38632219", tags: ["surgery"] },
  { y: 2024, t: "Robotic biliary resection for type I choledochal cyst with dual hepaticojejunostomy", j: "The American Surgeon", pm: "38565320", tags: ["surgery"] },
  { y: 2024, t: "Is the robotic approach the future of distal pancreatectomy with splenectomy? A propensity score matched analysis", j: "Journal of Robotic Surgery", pm: "38564045", tags: ["surgery"] },
  { y: 2024, t: "Deconstructing the operative times of robotic pancreaticoduodenectomy", j: "The American Surgeon", pm: "38563300", tags: ["surgery"] },
  { y: 2024, t: "Comparison of IWATE, Institut Mutualiste Montsouris, and Southampton laparoscopic liver resection difficulty scoring systems in robotic hepatectomy", j: "The American Surgeon", pm: "38520138", tags: ["surgery"] },
  { y: 2024, t: "Hospital readmissions after robotic hepatectomy for neoplastic disease: risk factors, survival, and economic impact", j: "American Journal of Surgery", pm: "38519401", tags: ["surgery"] },
  { y: 2024, t: "A decade of experience with minimally invasive anti-reflux operations: robot vs. LESS", j: "Surgical Endoscopy", pm: "38503903", tags: ["surgery"] },
  { y: 2024, t: "Weighing the outcomes: the role of BMI in complex robotic esophageal and hepatobiliary operations", j: "Updates in Surgery", pm: "38460102", tags: ["surgery"] },
  { y: 2024, t: "Effect of insurance status on perioperative outcomes after robotic pancreaticoduodenectomy: a propensity-score matched analysis", j: "Journal of Robotic Surgery", pm: "38386222", tags: ["surgery"] },
  { y: 2024, t: "The effects of smoking history on robotic transhiatal esophagectomy patient outcomes", j: "Journal of Robotic Surgery", pm: "38353887", tags: ["surgery"] },
  { y: 2024, t: "The weight of BMI in impacting postoperative and oncologic outcomes in pancreaticoduodenectomy is attenuated by a robotic approach", j: "Journal of Robotic Surgery", pm: "38353858", tags: ["surgery"] },
  { y: 2024, t: "Cost comparison between Medicare and private insurance for robotic transhiatal esophagectomy", j: "Journal of Robotic Surgery", pm: "38231356", tags: ["surgery"] },
  { y: 2024, t: "The implications of readmission on cost and patient outcomes following distal pancreatectomy and splenectomy", j: "The American Surgeon", pm: "37961894", tags: ["surgery"] },
  { y: 2023, t: "Bubble-based drug delivery systems: next-generation diagnosis to therapy", j: "Journal of Functional Biomaterials", pm: "37504868", tags: [] }
];

/* ---------------------------------------------------------
   Helpers
   --------------------------------------------------------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const DOTS = '<svg aria-hidden="true"><use href="#dots"/></svg>';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function rng(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }

/* ---------------------------------------------------------
   Drawn figures for papers without a first-page image
   --------------------------------------------------------- */
function figure(type, c, data) {
  const svg = inner => `<svg viewBox="0 0 240 120" role="img" aria-hidden="true">${inner}</svg>`;
  const axis = `<path d="M18 8 V104 H232" stroke="currentColor" stroke-opacity=".35" fill="none" stroke-width="1"/>`;
  const t = (x, y, s, a = "start", o = .6) => `<text x="${x}" y="${y}" font-size="7.5" font-family="Figtree, sans-serif" fill="currentColor" fill-opacity="${o}" text-anchor="${a}">${s}</text>`;
  switch (type) {
    case "scatter": {
      const r = rng(7); let pts = "";
      for (let i = 0; i < 64; i++) {
        const x = 24 + r() * 200;
        const y = 22 + ((x - 24) / 200) * 64 + (r() - .5) * 34;
        pts += `<circle cx="${x.toFixed(1)}" cy="${Math.min(100, Math.max(10, y)).toFixed(1)}" r="2.3" fill="${c}" fill-opacity=".55"/>`;
      }
      return svg(axis + pts + `<path d="M24 24 L226 88" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 3"/>` + t(232, 116, "CPI →", "end") + t(4, 12, "MIR"));
    }
    case "compare": {
      const d = data || { a: "NAT", b: "Upfront", groups: [] };
      let b = "";
      d.groups.forEach(([k, x, y], i) => {
        const m = Math.max(x, y), hx = x / m * 80, hy = y / m * 80, X = 44 + i * 100;
        b += `<rect x="${X}" y="${104 - hx}" width="26" height="${hx}" rx="2" fill="${c}" fill-opacity=".95"/>` + t(X + 13, 101 - hx, x, "middle", .85);
        b += `<rect x="${X + 30}" y="${104 - hy}" width="26" height="${hy}" rx="2" fill="currentColor" fill-opacity=".25"/>` + t(X + 43, 101 - hy, y, "middle", .85);
        b += t(X + 28, 115, k, "middle");
      });
      return svg(axis + b + `<rect x="184" y="12" width="7" height="7" fill="${c}"/>` + t(194, 18.5, d.a) + `<rect x="184" y="24" width="7" height="7" fill="currentColor" fill-opacity=".25"/>` + t(194, 30.5, d.b));
    }
  }
  return "";
}

/* ---------------------------------------------------------
   Shelf
   --------------------------------------------------------- */
const booksEl = $("#shelf-books"), stackEl = $("#shelf-stack"), spreadEl = $("#spread");
let current = 0;
const LEAN = 7 * Math.PI / 180;

function bookHTML(b, i) {
  const shape = b.shape || "upright";
  const prevLean = i > 0 && SHELF[i - 1].shape === "lean";
  const style = shape === "flat"
    ? `--c:${b.color};--t:${b.text || "#f6f1e7"};height:${b.h}px;width:${b.w}px`
    : `--c:${b.color};--t:${b.text || "#f6f1e7"};height:${b.h}px;width:${b.w}px${shape === "lean" ? `;margin-left:${prevLean ? -3 : Math.round(b.h * Math.sin(LEAN)) - 10}px` : ""}`;
  return `<button class="book${shape === "upright" ? "" : " " + shape}" role="tab" id="book-${i}" aria-controls="spread"
      aria-selected="${i === current}" tabindex="${i === current ? 0 : -1}" style="${style}"
      aria-label="${esc(b.title)}, ${esc(b.journal)}, ${b.year}">
      <span class="bands" aria-hidden="true"></span>
      <svg class="spine-dots${b.first ? "" : " hidden"}" aria-hidden="true"><use href="#dots"/></svg>
      <span class="spine-title">${esc(b.spine)}</span>
      <span class="spine-foot">${b.year}</span>
          </button>`;
}

function renderShelf() {
  booksEl.innerHTML = SHELF.map((b, i) => (b.shape === "flat" ? "" : bookHTML(b, i))).join("");
  stackEl.innerHTML = SHELF.map((b, i) => (b.shape === "flat" ? bookHTML(b, i) : "")).join("");
  $$(".book").forEach(el => {
    const i = +el.id.split("-")[1];
    el.addEventListener("click", () => select(i));
    el.addEventListener("keydown", e => {
      if (["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)) {
        e.preventDefault();
        const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
        const n = (i + step + SHELF.length) % SHELF.length;
        select(n); $("#book-" + n).focus();
      }
    });
  });
}

function madePage(b) {
  const lines = [100, 92, 97, 80, 100, 88, 95, 60, 100, 90, 85, 70].map(w => `<i style="width:${w}%"></i>`).join("");
  return `<div class="page page-made" aria-hidden="true">
      <div class="page-head"><span>${esc(b.jshort || b.journal)}</span><span>${b.year}</span></div>
      <p class="page-kind">${esc(b.kind)}</p>
      <h4>${esc(b.title)}</h4>
      <p class="page-authors">${b.authors}</p>
      <div class="page-fig">${figure(b.fig, b.text ? "#5d7d8e" : b.color, b.figData)}</div>
      <p class="page-cap">${esc(b.cap)}</p>
      <div class="page-lines">${lines}</div>
    </div>`;
}

function renderSpread() {
  const b = SHELF[current];
  spreadEl.style.setProperty("--c", b.color);
  const page = b.img
    ? `<a class="page" href="${b.links[0].url}" target="_blank" rel="noopener" aria-label="Open ${esc(b.title)}"><img src="assets/pages/${b.img}.jpg" alt="First page of ${esc(b.title)}, ${esc(b.journal)}"></a>`
    : madePage(b);
  const firstLabel = b.kind === "Poem" ? "Author" : "First author";
  spreadEl.innerHTML = `
    ${page}
    <div class="detail">
      <div class="meta">
        <span class="tag">${b.year}</span>
        <span class="tag">${esc(b.kind)}</span>
        ${b.first ? `<span class="tag first">${DOTS} ${firstLabel}</span>` : ""}
      </div>
      <h3>${esc(b.title)}</h3>
      <p class="journal">${esc(b.journal)}</p>
      <p class="authors">${b.authors.replace(/<\/?b>/g, "")}</p>
      <p class="blurb">${esc(b.blurb)}</p>
      <div class="actions">
        ${b.links.map((l, k) => `<a class="btn${k === 0 ? " primary" : ""}" href="${l.url}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}
      </div>
      <div class="shelf-nav">
        <button type="button" data-step="-1" aria-label="Previous">←</button>
        <button type="button" data-step="1" aria-label="Next">→</button>
        <span>${current + 1} of ${SHELF.length}</span>
      </div>
    </div>`;
  $$(".shelf-nav button", spreadEl).forEach(btn =>
    btn.addEventListener("click", () => select((current + +btn.dataset.step + SHELF.length) % SHELF.length)));
  spreadEl.classList.remove("swap"); void spreadEl.offsetWidth; spreadEl.classList.add("swap");
}

function select(i) {
  current = i;
  $$(".book").forEach(el => {
    const k = +el.id.split("-")[1];
    el.setAttribute("aria-selected", k === i);
    el.tabIndex = k === i ? 0 : -1;
  });
  renderSpread();
}

/* preload page images so switching books is instant */
SHELF.filter(b => b.img).forEach(b => { const im = new Image(); im.src = `assets/pages/${b.img}.jpg`; });

/* ---------------------------------------------------------
   Publications
   --------------------------------------------------------- */
const pubsEl = $("#pubs"), moreBtn = $("#pubs-more");
let filter = "all", expanded = false;
const PREVIEW = 8;

function renderPubs() {
  const list = PUBS.filter(p => filter === "all" ? true : filter === "first" ? p.first : p.tags.includes(filter));
  const shown = expanded ? list : list.slice(0, PREVIEW);
  pubsEl.innerHTML = shown.map(p => {
    const main = p.pm ? PM(p.pm) : p.doi ? DOI(p.doi) : null;
    const title = main ? `<a class="ttl" href="${main}" target="_blank" rel="noopener">${esc(p.t)}</a>` : `<span class="ttl">${esc(p.t)}</span>`;
    const go = [];
    if (p.pm) go.push(`<a href="${PM(p.pm)}" target="_blank" rel="noopener">PubMed ↗</a>`);
    if (p.doi) go.push(`<a href="${DOI(p.doi)}" target="_blank" rel="noopener">DOI ↗</a>`);
    return `<li class="pub">
      <span class="yr">${p.y}</span>
      <span class="fa" title="${p.first ? "First or sole author" : ""}">${p.first ? DOTS : ""}</span>
      <div>${title}<span class="jr">${esc(p.j)}</span></div>
      ${go.length ? `<span class="go">${go.join("")}</span>` : `<span class="status">${esc(p.status || "")}</span>`}
    </li>`;
  }).join("");
  moreBtn.hidden = list.length <= PREVIEW;
  moreBtn.textContent = expanded ? "Show fewer" : `Show all ${list.length}`;
  $("#pub-count").textContent = `${PUBS.length} papers, chapters, commentaries, and poems`;
}

$$(".chip").forEach(ch => ch.addEventListener("click", () => {
  $$(".chip").forEach(c => c.classList.toggle("is-on", c === ch));
  filter = ch.dataset.filter; expanded = false; renderPubs();
}));
moreBtn.addEventListener("click", () => {
  expanded = !expanded; renderPubs();
  if (!expanded) $("#publications").scrollIntoView({ behavior: "smooth" });
});

/* ---------------------------------------------------------
   Theme toggle (Teeku naps in dark mode)
   --------------------------------------------------------- */
const toggle = $("#theme-toggle");
function setTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  localStorage.setItem("theme", t);
  toggle.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
}
toggle.addEventListener("click", () =>
  setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"));
setTheme(document.documentElement.getAttribute("data-theme") || "light");

/* ---------------------------------------------------------
   Nav: mobile menu, scrolled state, active section
   --------------------------------------------------------- */
const menuBtn = $("#menu-btn"), links = $(".nav-links");
menuBtn.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
$$(".nav-links a").forEach(a => a.addEventListener("click", () => { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); }));

const nav = $(".nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), { passive: true });

const navMap = { questions: "questions", shelf: "shelf", publications: "shelf", projects: "projects", writing: "writing", about: "about" };
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const id = navMap[e.target.id];
    $$(".nav-links a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => io.observe(s));

/* gentle reveal on scroll */
const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }), { threshold: .08 });
$$(".section").forEach(s => { s.classList.add("reveal"); rv.observe(s); });

/* Teeku tilts his head when clicked */
const teeku = $(".teeku");
teeku.addEventListener("click", () => { teeku.classList.add("tilt"); setTimeout(() => teeku.classList.remove("tilt"), 900); });

$("#year").textContent = new Date().getFullYear();

/* ---------------------------------------------------------
   Shelf fit: one plank if everything fits, otherwise the poems and
   Teeku move to a second plank; each tier scales down to fit its width.
   --------------------------------------------------------- */
const unit = $("#shelf-unit");
function fitShelf() {
  const tiers = $$(".tier-inner", unit);
  tiers.forEach(t => (t.style.zoom = 1));
  unit.classList.remove("two-tier");
  const W = unit.clientWidth;
  const need = tiers.reduce((n, t) => n + t.offsetWidth, 0);
  if (need <= W) return;
  if (W / need >= .8) {                        // nearly fits: keep one plank, shrink a little
    const z = (Math.floor(W / need * 1000) - 4) / 1000;
    tiers.forEach(t => (t.style.zoom = z));
    return;
  }
  unit.classList.add("two-tier");
  tiers.forEach(t => { const w = t.offsetWidth; if (w > W) t.style.zoom = (Math.floor(W / w * 1000) - 4) / 1000; });
}
let fitFrame;
addEventListener("resize", () => { cancelAnimationFrame(fitFrame); fitFrame = requestAnimationFrame(fitShelf); });

/* ---------------------------------------------------------
   Hero field: a sheet of cells, like tissue under a microscope.
   The cursor works as the lens: cells near it spread apart and take up
   stain, and a few clusters of atypical cells show up in red.
   Desktop with a mouse only; static if reduced motion is on.
   --------------------------------------------------------- */
(function heroField() {
  const cv = $("#hero-field"), hero = $(".hero");
  if (!cv || !cv.getContext) return;
  const usable = matchMedia("(hover: hover) and (pointer: fine) and (min-width: 861px)");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const ctx = cv.getContext("2d");
  const S = 38, L = 125;                     // cell spacing, lens radius
  const lens = { x: -1e4, y: -1e4, a: 0, on: false };
  let W = 0, H = 0, cells = [], col = {}, raf = 0, visible = true, tick = 0;

  const colors = () => {
    const cs = getComputedStyle(document.documentElement);
    col = { ink: cs.getPropertyValue("--ink").trim(), accent: cs.getPropertyValue("--accent").trim() };
  };

  function build() {
    const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const rnd = rng(23);
    const clusters = [[.58, .3], [.86, .72], [.38, .8]].map(([x, y]) => [x * W, y * H]);
    cells = [];
    for (let y = -S, row = 0; y < H + S; y += S * .87, row++) {
      for (let x = -S + (row % 2) * S / 2; x < W + S; x += S) {
        const hx = x + (rnd() - .5) * S * .5, hy = y + (rnd() - .5) * S * .5;
        const near = Math.min(...clusters.map(([cx, cy]) => Math.hypot(hx - cx, hy - cy)));
        cells.push({
          hx, hy, x: hx, y: hy, vx: 0, vy: 0, ph: rnd() * 6.283,
          tumor: rnd() < (near < S * 1.6 ? .7 : near < S * 2.6 ? .25 : .015),
          rot: rnd() * 3.14, asp: .72 + rnd() * .3, nr: .17 + rnd() * .05,
          wob: Array.from({ length: 8 }, () => .78 + rnd() * .44)
        });
      }
    }
    cells.forEach(c => (c.nb = cells.filter(o => o !== c && Math.hypot(o.hx - c.hx, o.hy - c.hy) < S * 2.1)));
  }

  /* Voronoi cell: clip a box by the bisector with each neighbour */
  function poly(c) {
    const R = S * 1.4;
    let P = [[c.x - R, c.y - R], [c.x + R, c.y - R], [c.x + R, c.y + R], [c.x - R, c.y + R]];
    for (const n of c.nb) {
      const nx = n.x - c.x, ny = n.y - c.y, mx = (n.x + c.x) / 2, my = (n.y + c.y) / 2, out = [];
      for (let i = 0; i < P.length; i++) {
        const a = P[i], b = P[(i + 1) % P.length];
        const da = (a[0] - mx) * nx + (a[1] - my) * ny, db = (b[0] - mx) * nx + (b[1] - my) * ny;
        if (da <= 0) out.push(a);
        if ((da <= 0) !== (db <= 0)) { const t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
      }
      P = out;
      if (P.length < 3) break;
    }
    return P;
  }

  function trace(P, k) {                       // rounded, slightly shrunken outline
    let gx = 0, gy = 0;
    P.forEach(p => { gx += p[0]; gy += p[1]; }); gx /= P.length; gy /= P.length;
    const Q = P.map(p => [gx + (p[0] - gx) * k, gy + (p[1] - gy) * k]), n = Q.length;
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let m = mid(Q[n - 1], Q[0]);
    ctx.moveTo(m[0], m[1]);
    for (let i = 0; i < n; i++) { m = mid(Q[i], Q[(i + 1) % n]); ctx.quadraticCurveTo(Q[i][0], Q[i][1], m[0], m[1]); }
    ctx.closePath();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;
    for (const c of cells) {
      if (c.x < -S || c.y < -S || c.x > W + S || c.y > H + S) continue;
      const P = poly(c);
      if (P.length < 3) continue;
      const d = Math.hypot(c.x - lens.x, c.y - lens.y);
      const u = Math.max(0, 1 - d / L), k = lens.a * u * u * (3 - 2 * u);   // smoothstep
      const red = c.tumor && k > .02;

      ctx.beginPath(); trace(P, .88);
      if (k > .01) { ctx.globalAlpha = (c.tumor ? .1 : .035) * k; ctx.fillStyle = c.tumor ? col.accent : col.ink; ctx.fill(); }
      ctx.globalAlpha = .055 + (red ? .45 : .24) * k; ctx.strokeStyle = red ? col.accent : col.ink; ctx.stroke();

      const r = S * c.nr * (c.tumor ? 1.5 : 1);
      ctx.beginPath();
      if (c.tumor) {
        const w = c.wob, n = w.length;
        for (let i = 0; i <= n; i++) {
          const a = c.rot + i / n * 6.283, rr = r * w[i % n];
          const px = c.x + Math.cos(a) * rr, py = c.y + Math.sin(a) * rr * c.asp;
          i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        }
      } else ctx.ellipse(c.x, c.y, r, r * c.asp, c.rot, 0, 6.283);
      ctx.globalAlpha = .06 + .34 * k; ctx.fillStyle = col.ink; ctx.fill();
      if (red) { ctx.globalAlpha = .85 * k; ctx.fillStyle = col.accent; ctx.fill(); }
    }
    ctx.globalAlpha = 1;
  }

  function step(now) {
    raf = requestAnimationFrame(step);
    if (lens.a < .01 && !lens.on && (tick++ & 1)) return;   // idle: half rate
    const t = now / 1000;
    lens.a += ((lens.on ? 1 : 0) - lens.a) * .07;
    for (const c of cells) {
      let tx = c.hx + Math.sin(t * .55 + c.ph) * 1.6, ty = c.hy + Math.cos(t * .45 + c.ph * 1.3) * 1.6;
      if (lens.a > .01) {
        const dx = c.hx - lens.x, dy = c.hy - lens.y, d = Math.hypot(dx, dy);
        if (d < L && d > .5) { const f = (1 - d / L) ** 2 * 15 * lens.a; tx += dx / d * f; ty += dy / d * f; }
      }
      c.vx = (c.vx + (tx - c.x) * .07) * .8; c.vy = (c.vy + (ty - c.y) * .07) * .8;
      c.x += c.vx; c.y += c.vy;
    }
    draw();
  }

  const play = () => { if (!raf && visible && !still.matches && !document.hidden) raf = requestAnimationFrame(step); };
  const pause = () => { cancelAnimationFrame(raf); raf = 0; };

  function start() {
    if (!usable.matches) { pause(); cv.classList.remove("on"); return; }
    colors(); build(); draw(); cv.classList.add("on"); play();
  }

  hero.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const r = cv.getBoundingClientRect();
    lens.x = e.clientX - r.left; lens.y = e.clientY - r.top; lens.on = true;
  });
  hero.addEventListener("pointerleave", () => (lens.on = false));
  new IntersectionObserver(es => { visible = es[0].isIntersecting; visible ? play() : pause(); }).observe(hero);
  document.addEventListener("visibilitychange", () => (document.hidden ? pause() : play()));
  new MutationObserver(() => { colors(); if (still.matches) draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  let rs;
  addEventListener("resize", () => { clearTimeout(rs); rs = setTimeout(start, 200); });
  usable.addEventListener?.("change", start);
  start();
})();

renderShelf();
renderSpread();
renderPubs();
fitShelf();
