/* Tara P. Menon: content
   Edit SHELF (selected papers and poems) and PUBS (full list) here.
   img: first-page image in assets/pages. color: book colour; text: spine text colour when the book is light. */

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
    color: "#c3202f", h: 286, w: 60, img: "corruption"
  },
  {
    spine: "Childhood cancer, SAARC",
    title: "The burden of childhood cancers in the SAARC region: a population-based, cross-sectional GLOBOCAN 2022 analysis",
    journal: "The Lancet Regional Health: Southeast Asia", jshort: "Lancet RH SEA", year: 2026,
    kind: "Research paper", first: true,
    authors: "<b>Menon TP</b>, Selvasingh J, Jella TK, Pramesh CS, et al., Gyawali B, Dee EC",
    blurb: "South Asia is home to about 600 million children aged 0 to 14, a quarter of the world's. Across the eight SAARC countries we estimated 37,716 new childhood cancer diagnoses and 17,698 deaths in 2022. Leukemia led everywhere, and mortality-to-incidence ratios ranged from 0.30 in Sri Lanka to 0.57 in Afghanistan, with the widest gaps in CNS tumors.",
    links: [{ label: "PubMed", url: PM("42519114") }, { label: "Free full text", url: PMC("PMC13382643") }, { label: "Journal", url: DOI("10.1016/j.lansea.2026.100815") }],
    color: "#1f5c6b", h: 304, w: 64, img: "saarc"
  },
  {
    spine: "Intersectionality",
    title: "Intersectionality of cancer disparities in South Asia",
    journal: "The Lancet Global Health", year: 2026,
    kind: "Health Policy", first: true, img: "intersectionality",
    authors: "<b>Menon TP</b>, Mathew A, Iyengar P, Gyawali B, Pramesh CS, Dee EC",
    blurb: "More than 2 billion people live in SAARC countries, and cancer outcomes there depend on more than income. Gender, caste, religion, language, geography, and sexual or gender minority status overlap to shape who gets screened, diagnosed, and treated. We propose an agenda built on disaggregated registry data, equitable financing and workforce deployment, and bias mitigation in clinical training.",
    links: [{ label: "PubMed", url: PM("41519156") }, { label: "Free full text", url: PMC("PMC12810684") }, { label: "Journal", url: DOI("10.1016/S2214-109X(25)00444-9") }],
    color: "#dda035", text: "#2a1c05", h: 268, w: 54
  },
  {
    spine: "Foundation models",
    title: "Foundation model embeddings for multimodal oncology data integration",
    journal: "npj Digital Medicine", year: 2026,
    kind: "News & Views", first: true, img: "embeddings",
    authors: "<b>Menon TP</b>, Mahajan A, Powell D",
    blurb: "Cancer care produces clinical notes, pathology slides, radiology scans, and molecular profiles that rarely meet in one place. Using the HONeYBEE platform as a case, we look at how foundation model embeddings could combine them into a single patient representation, and at the clinical and technical problems between that idea and routine care.",
    links: [{ label: "PubMed", url: PM("41514042") }, { label: "Free full text", url: PMC("PMC12881576") }, { label: "Journal", url: DOI("10.1038/s41746-025-02312-8") }],
    color: "#1f2f4d", h: 294, w: 52
  },
  {
    spine: "AI & AF screening",
    title: "Reimagining atrial fibrillation screening beyond age-based thresholds using AI",
    journal: "npj Digital Medicine", year: 2026,
    kind: "News & Views", first: true, img: "afib",
    authors: "<b>Menon TP</b>, Mahajan A, Powell D",
    blurb: "Many atrial fibrillation screening programs start at an age cutoff. AI applied to handheld single-lead ECGs can predict incident AF about as well as established clinical risk scores, but noisy signals, workflow complexity, and unclear risk thresholds still limit real-world use. We discuss what risk-based screening would need to work in practice.",
    links: [{ label: "PubMed", url: PM("41888221") }, { label: "Free full text", url: PMC("PMC13187120") }, { label: "Journal", url: DOI("10.1038/s41746-026-02485-w") }],
    color: "#6a3d63", h: 256, w: 48
  },
  {
    spine: "AI-resilient interviews",
    title: "Designing AI-resilient admissions interviews for health professions training in the age of generative AI",
    journal: "npj Digital Medicine", year: 2026,
    kind: "News & Views", first: true, img: "interviews",
    authors: "<b>Menon T</b>, Mahajan A, Powell D",
    blurb: "Generative AI raised real concerns about fairness in virtual admissions interviews, and many programs responded with detection software, proctoring, or bans. Drawing on a randomized trial of AI use during virtual Multiple Mini-Interviews, we argue that interview design is a more durable answer than detection.",
    links: [{ label: "PubMed", url: PM("42026111") }, { label: "Free full text", url: PMC("PMC13316052") }, { label: "Journal", url: DOI("10.1038/s41746-026-02667-6") }],
    color: "#5b744d", h: 276, w: 50
  },
  {
    spine: "AI & gastric cancer",
    title: "Diagnosis to dissection: AI's role in early detection and surgical intervention for gastric cancer",
    journal: "Journal of Robotic Surgery", year: 2024,
    kind: "Review", first: true, img: "gastric",
    authors: "<b>Pattilachan TM</b>, Christodoulou M, Ross S",
    blurb: "Early gastric cancer is easy to miss, and late diagnosis lowers survival. This review covers how AI is being used to find gastric cancer earlier through image analysis and to support surgical decisions before, during, and after an operation, along with the ethical, legal, and practical problems that come with deploying it, including the need for training and standard protocols.",
    links: [{ label: "PubMed", url: PM("38900376") }, { label: "Journal", url: DOI("10.1007/s11701-024-02005-6") }],
    color: "#b94f30", h: 262, w: 46
  },
  {
    spine: "Tampa score & costs",
    title: "Internal validation of the Tampa Robotic Difficulty Scoring System: real-time assessment of the novel robotic scoring system in predicting financial costs of hepatectomy",
    journal: "Surgical Endoscopy", year: 2026,
    kind: "Original article", first: true, img: "tampa-costs",
    authors: "<b>Pattilachan TM</b>, Christodoulou M, Ross SB, Sucandy I",
    blurb: "The Tampa Robotic Difficulty Score was built to help plan robotic liver surgery. Across 124 robotic hepatectomies, harder cases brought higher total charges, variable costs, and fixed costs, but hospital reimbursement did not rise with complexity, leaving hospitals with a disproportionate burden in the most complex cases.",
    links: [{ label: "PubMed", url: PM("41545571") }, { label: "Journal", url: DOI("10.1007/s00464-025-12543-1") }],
    color: "#26262b", h: 290, w: 56
  },
  {
    spine: "Bubble drug delivery",
    title: "Bubble-based drug delivery systems: next-generation diagnosis to therapy",
    journal: "Journal of Functional Biomaterials", jshort: "J Funct Biomater", year: 2023,
    kind: "Review", first: false, shape: "lean", img: "jfb",
    authors: "Kancheva M, Aronson L, <b>Pattilachan T</b>, Sautto F, Daines B, Thommes D, Shar A, Razavi M",
    blurb: "Microbubbles and nanobubbles can carry drugs and genes and release them where ultrasound is applied, which could mean fewer systemic side effects than standard administration. This review covers work from 2016 to 2022 on their use in imaging, cancer, osteoporosis, gene delivery, and infections, including clinical trials under way.",
    links: [{ label: "PubMed", url: PM("37504868") }, { label: "Free full text", url: PMC("PMC10382061") }, { label: "Journal", url: DOI("10.3390/jfb14070373") }],
    color: "#ead9bb", text: "#2b2721", h: 256, w: 46
  },
  {
    spine: "Nanobubble siRNA",
    title: "Bone-targeted ultrasound-responsive nanobubbles for siRNA delivery to treat osteoporosis in mice",
    journal: "Biomaterials Advances", jshort: "Biomater Adv", year: 2025,
    kind: "Original article", first: false, shape: "lean",
    authors: "Sotoudehbagha P, Flores AC, Hartmann T, <b>Pattilachan T</b>, Razavi M",
    blurb: "We loaded cathepsin K siRNA into bone-targeted nanobubbles that release their cargo under low-intensity ultrasound, and tested them in ovariectomized mice as a model of osteoporosis. Treated mice had thicker distal cortical bone (174 vs. 144 μm) and a higher bone volume fraction (16.5% vs. 6.6%), with no adverse findings in the liver, kidney, or heart.",
    links: [{ label: "PubMed", url: PM("39447239") }, { label: "Journal", url: DOI("10.1016/j.bioadv.2024.214078") }],
    color: "#9cbccd", text: "#14262f", h: 244, w: 42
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
    color: "#8c1c26", h: 30, w: 236
  },
  {
    spine: "Alignment Mark",
    title: "Alignment Mark",
    journal: "International Journal of Radiation Oncology, Biology, Physics (A Dose of Poetry)", year: 2025,
    kind: "Poem", first: true, shape: "flat", img: "alignment-mark",
    authors: "<b>Menon TP</b>",
    blurb: "A poem about the small tattoo dot used to line up radiation: a fixed point in a body that keeps shifting.",
    links: [{ label: "Read in the Red Journal", url: DOI("10.1016/j.ijrobp.2025.07.1421") }],
    color: "#f3e7cf", text: "#2b2721", h: 27, w: 190
  },
  {
    spine: "This one ritual",
    title: "This one ritual",
    journal: "Palliative and Supportive Care", year: 2025,
    kind: "Poem", first: true, shape: "flat", img: "this-one-ritual",
    authors: "<b>Menon TP</b>",
    blurb: "A poem about mouth care for a dying patient, and why it is the one ritual not to rush.",
    links: [{ label: "Read in Palliative and Supportive Care", url: DOI("10.1017/S1478951525100539") }],
    color: "#47607a", h: 28, w: 200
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

