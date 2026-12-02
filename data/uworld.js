// UWorld blocks, entered from your screenshots. Each item:
// [block Q#, UWorld id, UW system, topic, % of others correct, your seconds, correct?, site system]
// Misses get added to your miss log automatically (once per device).
window.UWORLD_BLOCKS = [
  {
    id: "uw-2026-12-02", date: "2026-12-02", label: "Block · 2 Dec (40 Qs)",
    items: [
      [1, 3224, "Pulmonary & Critical Care", "Acute respiratory failure", 65, 157, true, "periop"],
      [2, 19432, "Hematology & Oncology", "Breast mass", 70, 269, true, "endo"],
      [3, 16185, "Gastrointestinal & Nutrition", "Esophageal rupture", 47, 172, true, "ugi"],
      [4, 115741, "Rheum/Ortho & Sports", "Bone tumor", 59, 47, false, "ortho"],
      [5, 3064, "Gastrointestinal & Nutrition", "Appendicitis", 47, 498, false, "lgi"],
      [6, 16923, "Gastrointestinal & Nutrition", "Zenker diverticulum", 80, 17, false, "ugi"],
      [7, 19881, "Nervous System", "Penetrating neck trauma", 61, 207, true, "trauma"],
      [8, 19411, "Female Reproductive & Breast", "Breast cancer", 74, 168, true, "endo"],
      [9, 17501, "Endocrine, Diabetes & Metabolism", "Hyperprolactinemia", 41, 47, false, "endo"],
      [10, 4252, "Pulmonary & Critical Care", "Lung nodule", 52, 24, false, "chest"],
      [11, 15837, "Cardiovascular System", "Mechanical valve", 55, 516, false, "periop"],
      [12, 12142, "Gastrointestinal & Nutrition", "Perforated viscus", 23, 715, false, "ugi"],
      [13, 3556, "Rheum/Ortho & Sports", "Upper extremity long bone fracture", 47, 171, true, "ortho"],
      [14, 3608, "Hematology & Oncology", "Venous thromboembolism", 75, 446, false, "periop"],
      [15, 15953, "Male Reproductive System", "Benign prostatic hyperplasia", 69, 786, true, "uro"],
      [16, 107695, "Cardiovascular System", "Perioperative medical management", 68, 67, true, "periop"],
      [17, 20191, "Rheum/Ortho & Sports", "Bursitis", 36, 173, true, "ortho"],
      [18, 19256, "Infectious Diseases", "Thermal burn", 68, 138, true, "trauma"],
      [19, 19910, "Rheum/Ortho & Sports", "Dupuytren contracture", 59, 243, true, "ortho"],
      [20, 22509, "Gastrointestinal & Nutrition", "GI hemorrhage (peds)", 47, 237, true, "peds"],
      [21, 16582, "Poisoning & Environmental", "Thermal burn", 80, 68, false, "trauma"],
      [22, 17169, "Cardiovascular System", "Adrenal insufficiency", 67, 247, true, "periop"],
      [23, 2968, "Infectious Diseases", "Liver abscess", 54, 76, false, "hpb"],
      [24, 19966, "Rheum/Ortho & Sports", "Clavicle fracture", 59, 73, false, "ortho"],
      [25, 18467, "Ear, Nose & Throat", "Osteonecrosis", 61, 32, true, "chest"],
      [26, 16772, "Nervous System", "Copper deficiency", 41, 126, false, "ugi"],
      [27, 3302, "Rheum/Ortho & Sports", "Fat embolism", 48, 106, true, "trauma"],
      [28, 12203, "Psychiatric & Substance Use", "Antipsychotics", 38, 145, true, "periop"],
      [29, 16099, "Gastrointestinal & Nutrition", "Cholangiocarcinoma", 51, 256, true, "hpb"],
      [30, 19897, "Gastrointestinal & Nutrition", "Acute pancreatitis", 45, 248, true, "hpb"],
      [31, 16521, "Pulmonary & Critical Care", "Pneumothorax", 58, 311, true, "chest"],
      [32, 3354, "Cardiovascular System", "Gunshot injury", 53, 757, false, "trauma"],
      [33, 20117, "Rheum/Ortho & Sports", "Colles fracture", 56, 12, true, "ortho"],
      [34, 17014, "Gastrointestinal & Nutrition", "Transplant rejection", 76, 1305, true, "periop"],
      [35, 17851, "Gastrointestinal & Nutrition", "Ascites", 60, 83, false, "hpb"],
      [36, 107059, "Ophthalmology", "Ocular trauma", 47, 110, true, "trauma"],
      [37, 20224, "Rheum/Ortho & Sports", "Bursitis", 65, 285, true, "ortho"],
      [38, 15921, "Cardiovascular System", "CABG", 77, 112, true, "periop"],
      [39, 3557, "Rheum/Ortho & Sports", "Clavicle fracture", 36, 100, false, "ortho"],
      [40, 3734, "Pulmonary & Critical Care", "Atelectasis", 22, 12, true, "periop"]
    ]
  }
];

// Topic names from your UWorld misses → the Guide topic that covers them
window.UW_TOPIC_MAP = {
  "Bone tumor": "pedsbone", "Appendicitis": "appendicitis", "Zenker diverticulum": "achalasia",
  "Hyperprolactinemia": "uwgaps", "Lung nodule": "lung", "Mechanical valve": "uwgaps",
  "Perforated viscus": "perfpud", "Venous thromboembolism": "postoplung", "Thermal burn": "burns",
  "Liver abscess": "liver", "Clavicle fracture": "uwgaps", "Copper deficiency": "uwgaps",
  "Gunshot injury": "pen", "Ascites": "uwgaps"
};

// Short topic for the gaps this block exposed that the Guide didn't cover
GUIDE.push({
  id: "uwgaps", system: "periop", title: "Gaps from your 2 Dec UWorld block", ch: "UWorld 2 Dec: clavicle ×2, copper, prolactin, valve, ascites",
  one: "Five small topics you missed that weren't in the Guide yet. Each is one rule.",
  mech: [
    "Clavicle: middle third is most common. Most heal in a sling. Operate for an open fracture, skin tenting about to break through, nerve or vessel injury, a 'floating shoulder', or marked shortening/displacement (about 2 cm) in an active patient. Check the subclavian vessels, brachial plexus and for a pneumothorax.",
    "Copper deficiency: after gastric bypass or with excess zinc (denture cream, supplements). Copper is absorbed in the duodenum and proximal jejunum, which the bypass skips. Gives a B12-like picture: dorsal column loss (sensory ataxia, positive Romberg), spastic gait, plus anemia and neutropenia, with a NORMAL B12.",
    "High prolactin: first rule out pregnancy (hCG), hypothyroidism (TSH; TRH stimulates prolactin), drugs (antipsychotics, metoclopramide) and kidney failure. A large non-secreting pituitary tumor raises prolactin only mildly by pressing on the stalk (dopamine can't reach the lactotrophs).",
    "Mechanical heart valve and surgery: stop warfarin about 5 days before. Bridge with heparin only if clot risk is high: any mechanical MITRAL valve, an older caged-ball/tilting-disc aortic valve, or an aortic valve plus AF, prior stroke or other risk factors. A bileaflet aortic valve without risk factors needs no bridge.",
    "Ascites: SAAG (serum albumin minus ascitic albumin) ≥1.1 g/dL = portal hypertension (cirrhosis, heart failure, Budd-Chiari). Under 1.1 = the peritoneum itself: carcinomatosis, TB, pancreatic ascites, nephrotic syndrome. In a cancer patient, malignant ascites has a low SAAG and positive cytology."
  ],
  ladder: [
    { step: "Prolactinoma, even a macroadenoma with visual field loss → cabergoline FIRST", if: "Transsphenoidal surgery only if it fails, isn't tolerated, or there's apoplexy." },
    { step: "Copper deficiency → oral or IV copper; stop the zinc", if: "Neuro deficits may only partly recover." },
    { step: "Clavicle → sling and early motion", if: "Operative criteria above → plate or nail." },
    { step: "New ascites → diagnostic paracentesis: cell count, albumin (SAAG), protein, culture, cytology", if: "PMNs ≥250/mm³ = spontaneous bacterial peritonitis → cefotaxime/ceftriaxone + albumin." }
  ],
  traps: [
    "You missed clavicle fractures twice in one block. Learn the operative indications as a list.",
    "Copper deficiency looks exactly like B12 deficiency. After bariatric surgery with normal B12 → check copper.",
    "Mild prolactin rise + a big pituitary mass = stalk effect from a nonfunctioning adenoma. Dopamine agonists won't shrink it → surgery.",
    "Spontaneous bacterial peritonitis is one organism, treated with antibiotics. Many organisms or free air = secondary peritonitis from a perforation → surgery."
  ],
  pearls: ["Zinc and copper compete for absorption: zinc induces metallothionein in gut cells, which traps copper.", "You took 17 sec on the Zenker question (80% of others got it right) and missed it. That's speed, not knowledge."],
  checks: [
    { q: "2 years after gastric bypass: numb feet, wide-based gait, positive Romberg, anemia, neutropenia. B12 and folate are normal. Diagnosis?", a: "Copper deficiency myeloneuropathy." },
    { q: "Midshaft clavicle fracture with the bone fragment tenting the skin, which looks white. Management?", a: "Operative fixation. Impending open fracture." },
    { q: "Bileaflet mechanical AORTIC valve, no AF or stroke, for elective colectomy. Bridge?", a: "No. Stop warfarin ~5 days before, restart after; no heparin bridge needed." },
    { q: "Ascites with SAAG 0.8 and malignant cells. Mechanism?", a: "Peritoneal carcinomatosis (exudative, low SAAG), not portal hypertension." }
  ]
});
