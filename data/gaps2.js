// Gaps from the 5 Dec UWorld block + AMBOSS study recommendations.
GUIDE.push(
  {
    id: "gaps2gi", system: "ugi", title: "Hiatal hernia, FAP & ascariasis", ch: "UWorld 5 Dec: hiatal hernia 77%, FAP, ascariasis 74% (missed in 27s, 37s, 11s)",
    one: "Sliding hernia = a reflux problem → PPI. Paraesophageal = a mechanical problem → repair it.",
    mech: [
      "Type I (sliding, ~95%): the GE junction slides up into the chest, so the LES loses the crural squeeze and abdominal pressure → reflux. Not dangerous in itself.",
      "Types II–IV (paraesophageal): the GE junction stays put (II) or also moves (III), and the FUNDUS or whole stomach (± other organs, IV) rolls up beside the esophagus. The stomach can twist (organoaxial volvulus) and strangulate. Reflux is often mild; fullness, chest pain after meals, anemia from Cameron erosions are common.",
      "FAP: germline APC mutation → hundreds to thousands of adenomas from the teens → colon cancer in nearly 100% by ~40. After colectomy, the leading causes of death are periampullary/duodenal cancer and desmoid tumors.",
      "Ascaris: eggs swallowed (fecal–oral) → larvae cross the gut wall and pass through the lungs (cough, eosinophilic infiltrates = Löffler) → coughed up and swallowed → adult worms in the small bowel. A heavy load forms a bolus that obstructs (children, at the ileocecal valve), or worms climb into the ampulla → biliary obstruction, cholangitis, pancreatitis."
    ],
    ladder: [
      { step: "Sliding hernia with GERD → PPI, weight loss, head of bed up", if: "Refractory, PPI-intolerant, or volume regurgitation/aspiration → laparoscopic fundoplication with crural repair." },
      { step: "Paraesophageal hernia with symptoms → elective laparoscopic repair (reduce, excise sac, close crura, fundoplication ± gastropexy)", if: "Asymptomatic in the elderly/frail → can watch." },
      { step: "Acute gastric volvulus: Borchardt triad (severe epigastric pain, retching without vomiting, can't pass an NG tube) → emergency surgery", if: "Ischemia → resection." },
      { step: "FAP: flexible sigmoidoscopy/colonoscopy yearly from age 10–12 → prophylactic total proctocolectomy with ileal pouch (or colectomy + ileorectal anastomosis if few rectal polyps)", if: "Usually late teens–early 20s. Then upper endoscopy with side-viewing scope for duodenal/ampullary adenomas, lifelong." },
      { step: "Ascariasis → albendazole or mebendazole", if: "Partial SBO → NG decompression, fluids, then anthelmintic. Complete obstruction, volvulus or peritonitis → surgery (milk worms into colon or enterotomy). Biliary ascariasis → ERCP extraction if not settling." }
    ],
    traps: [
      "A paraesophageal hernia isn't 'just reflux'. PPI alone is the wrong answer for a symptomatic one.",
      "Retching with nothing coming up + NG won't pass = gastric volvulus. Don't keep trying the tube; operate.",
      "FAP family member: genetic test the child for the APC mutation; if negative, average-risk screening.",
      "Gardner = FAP + osteomas, desmoids, epidermoid cysts, extra teeth. Turcot = FAP + brain tumor (medulloblastoma).",
      "Worms + Caribbean/tropics + jaundice = biliary ascariasis (your NBME #1 Q26 was this)."
    ],
    pearls: ["Desmoid tumors in FAP often appear after surgery (trauma to the abdominal wall/mesentery) → NSAIDs/tamoxifen first, surgery reluctantly.", "Barium swallow shows hernia type best; EGD for erosions/Barrett."],
    checks: [
      { q: "70F, postprandial chest fullness, iron-deficiency anemia. Barium swallow: GE junction below the diaphragm, fundus beside the esophagus in the chest. Management?", a: "Type II paraesophageal hernia with symptoms → elective laparoscopic repair." },
      { q: "19M with FAP, 300+ colonic polyps, rectum carpeted with polyps. Operation?", a: "Total proctocolectomy with ileal pouch–anal anastomosis, then lifelong duodenal surveillance." },
      { q: "6-year-old from a rural tropical area: colicky pain, vomiting, distension; X-ray shows a 'whirlpool' of linear shadows in the RLQ. No peritonitis. First step?", a: "NG decompression and IV fluids; anthelmintic once the obstruction eases. Surgery if it doesn't resolve or peritonitis develops." }
    ]
  },
  {
    id: "gaps2renal", system: "uro", title: "Kidney gaps: PKD, renal vein thrombosis, stones", ch: "UWorld 5 Dec: PKD 69% (8 s!), renal vein thrombosis, renal calculi",
    one: "Every renal question in this block was a miss. Learn the one surgical complication each disease is famous for.",
    mech: [
      "ADPKD (PKD1 on chr 16 > PKD2 on chr 4): cysts slowly replace both kidneys → hypertension (renin from compressed parenchyma), flank pain, hematuria, stones, cyst infection, CKD by 50s–60s. Extra-renal: hepatic cysts (most common), berry aneurysms, mitral valve prolapse, colonic diverticula, abdominal wall hernias.",
      "Renal vein thrombosis: nephrotic syndrome (membranous nephropathy is the classic) loses antithrombin III in urine and raises fibrinogen → venous clots. Also after kidney transplant, trauma, or a renal tumor growing into the vein (RCC).",
      "The left gonadal vein drains into the LEFT renal vein, so a left RVT or left renal tumor gives a new left varicocele that doesn't empty lying down."
    ],
    ladder: [
      { step: "ADPKD: control BP with ACE inhibitor/ARB; tolvaptan slows cyst growth in rapid progressors", if: "" },
      { step: "Suspected cyst infection (fever, flank pain, cyst not draining into the collecting system) → lipophilic antibiotic: fluoroquinolone or TMP-SMX", if: "Not responding → drain the cyst." },
      { step: "Screen for intracranial aneurysm (MRA) if family history of aneurysm/SAH or a high-risk job", if: "Thunderclap headache in ADPKD = SAH until proven otherwise." },
      { step: "Nephrectomy only for huge symptomatic kidneys (pain, infection, bleeding) or to make room for a transplant", if: "" },
      { step: "Renal vein thrombosis: Doppler US or CT/MR venography → anticoagulation", if: "Catheter thrombectomy/thrombolysis if acute with renal failure." }
    ],
    traps: [
      "Nephrotic patient + sudden flank pain + hematuria + rising creatinine/protein = renal vein thrombosis, not a stone.",
      "PKD with fever and a negative urine culture can still be cyst infection (cysts don't communicate with the urine).",
      "Gross hematuria in PKD is usually a cyst rupturing into the collecting system → rest, fluids, analgesia; it settles.",
      "Stones: >10 mm, infected, or obstructing a solitary kidney → urology now (see the urology topic)."
    ],
    pearls: ["ARPKD = infants, bilateral huge kidneys + congenital hepatic fibrosis → portal hypertension; Potter sequence if oligohydramnios."],
    checks: [
      { q: "ADPKD, fever 39°C, left flank pain, urine culture negative, CT shows a thick-walled left cyst. Antibiotic?", a: "Fluoroquinolone or TMP-SMX (they penetrate cysts). Drain if no response." },
      { q: "Membranous nephropathy, sudden left flank pain, gross hematuria, new left varicocele. Diagnosis and treatment?", a: "Left renal vein thrombosis → anticoagulation." }
    ]
  },
  {
    id: "gaps2mixed", system: "periop", title: "AMBOSS picks: Cushing, endocarditis, asplenia, CRPS, organ donation", ch: "AMBOSS study recommendations 5 Dec + UWorld organ donation 86%",
    one: "Five things AMBOSS flagged. Each has one surgical decision point the shelf tests.",
    mech: [
      "Cushing localization: first PROVE excess cortisol (two of: 24-h urine free cortisol, late-night salivary cortisol, 1-mg overnight dex test). THEN ACTH. Low ACTH = adrenal source. High ACTH = pituitary (Cushing disease, most common) or ectopic (small cell lung, bronchial carcinoid).",
      "Infective endocarditis on the surgery shelf is about who needs the OR: valve destruction causing heart failure, uncontrolled infection (annular abscess, new heart block, bacteremia >5–7 days on antibiotics), fungal or highly resistant organisms, and large mobile vegetations (>10 mm) with embolism.",
      "Asplenia: the spleen filters and makes opsonizing antibody against encapsulated bacteria → overwhelming post-splenectomy infection (S. pneumoniae, H. influenzae, N. meningitidis) can kill in hours. Howell-Jolly bodies on smear.",
      "CRPS: after a fracture, cast, surgery or minor injury → pain out of proportion + allodynia + changes in skin color, temperature, sweating and swelling; later stiffness and atrophy. Clinical diagnosis (Budapest criteria).",
      "Organ donation: every imminent death is referred to the organ procurement organization (OPO). The OPO, not the treating team, approaches the family. Brain death is declared by doctors independent of the transplant team. A registered donor's own decision is legally valid without family consent."
    ],
    ladder: [
      { step: "Cushing, low ACTH → adrenal CT → laparoscopic adrenalectomy", if: "Give perioperative and post-op glucocorticoids: the other adrenal is suppressed." },
      { step: "High ACTH → pituitary MRI + high-dose dex suppression; suppresses / adenoma >6 mm → transsphenoidal resection", if: "No suppression or MRI negative → inferior petrosal sinus sampling; ectopic → CT chest/abdomen. Refractory → bilateral adrenalectomy (watch for Nelson syndrome)." },
      { step: "Endocarditis: 3 sets of blood cultures before antibiotics → echo (TTE → TEE) → IV antibiotics", if: "Surgical indications above → valve repair/replacement. Strep gallolyticus (bovis) → colonoscopy." },
      { step: "Splenectomy: vaccinate (pneumococcal, meningococcal, Hib) ≥14 days before elective, or ≥14 days after emergency splenectomy", if: "Fever later → emergency antibiotics (ceftriaxone ± vancomycin); give a standby antibiotic to take at home. Splenic salvage (observe, embolize, repair) whenever stable." },
      { step: "CRPS → early physical/occupational therapy + NSAIDs; add gabapentin, bisphosphonate or short steroid course; sympathetic block for refractory", if: "Prevention after wrist fracture: vitamin C, early mobilization." },
      { step: "Patient progressing to brain death → refer to OPO; continue full support until they assess", if: "Don't raise donation yourself as the treating physician." }
    ],
    traps: [
      "Never image before biochemistry in Cushing — incidental adrenal and pituitary lesions are common.",
      "Hypokalemia + very high ACTH + rapid onset in a smoker = ectopic ACTH (small cell).",
      "Dental prophylaxis for endocarditis only in high-risk hearts (prosthetic valve, prior IE, certain congenital heart disease, transplant valvulopathy). Not for GI or GU procedures.",
      "Post-splenectomy thrombocytosis is expected; post-splenectomy fever is an emergency.",
      "Organ donation question: the 'ask the family yourself' option is the trap."
    ],
    pearls: [
      "Pituitary adenoma: prolactinoma → cabergoline first. Nonfunctioning macroadenoma with bitemporal hemianopia → transsphenoidal surgery. Pituitary apoplexy (sudden headache, visual loss, ophthalmoplegia, hypotension) → IV hydrocortisone then decompression.",
      "Lung cancer and HCC: see the Lung and Liver topics."
    ],
    checks: [
      { q: "Cushingoid woman, cortisol excess confirmed, ACTH undetectable, 3-cm left adrenal mass. Operation and what must you give after it?", a: "Left laparoscopic adrenalectomy, then glucocorticoid replacement (the right adrenal is suppressed) with a slow taper." },
      { q: "Mitral endocarditis with Staph aureus, on appropriate antibiotics for 7 days, still bacteremic; new PR prolongation. Next?", a: "Surgery — persistent bacteremia and new conduction block suggest an annular abscess." },
      { q: "Six weeks after a cast for a distal radius fracture: burning pain, shiny swollen skin, hand cooler and sweatier than the other. Diagnosis and first-line treatment?", a: "CRPS → early physical therapy with NSAIDs." }
    ]
  }
);

LOOKALIKES.push(
  {
    id: "hiatal", system: "ugi", title: "Sliding vs paraesophageal hiatal hernia",
    cols: ["Type I sliding", "Types II–IV paraesophageal"],
    rows: [
      ["GE junction", "Moves up into the chest", "Stays (II) or also moves (III); other organs (IV)"],
      ["Main problem", "Reflux", "Mechanical: obstruction, volvulus, strangulation, bleeding"],
      ["Symptoms", "Heartburn, regurgitation", "Postprandial fullness/chest pain, dysphagia, anemia (Cameron)"],
      ["Treatment", "PPI → fundoplication if refractory", "Elective repair if symptomatic; emergency if volvulus"]
    ],
    sep: "Fundus beside the esophagus = paraesophageal = surgical. Reflux alone = sliding = medical."
  },
  {
    id: "cushing", system: "endo", title: "Cushing: adrenal vs pituitary vs ectopic",
    cols: ["Adrenal adenoma/carcinoma", "Pituitary (Cushing disease)", "Ectopic ACTH"],
    rows: [
      ["ACTH", "LOW", "High-normal / mildly high", "VERY high"],
      ["High-dose dex", "No suppression", "Suppresses", "No suppression"],
      ["Clue", "Adrenal mass; carcinoma = virilization", "Most common; women", "Smoker, rapid onset, hypokalemia, little cushingoid look"],
      ["Imaging", "Adrenal CT", "Pituitary MRI (± petrosal sinus sampling)", "CT chest (small cell, carcinoid)"],
      ["Treatment", "Adrenalectomy + steroid cover", "Transsphenoidal resection", "Resect tumor; else adrenal blockade/bilateral adrenalectomy"]
    ],
    sep: "Confirm cortisol first, then ACTH decides where to look. Low ACTH = adrenal."
  }
);

// VTE: you missed the same UWorld VTE question (#3608) on 2 Dec and 5 Dec. Core rules added to the post-op lungs topic.
(function () {
  var t = GUIDE.find(function (g) { return g.id === "postoplung"; });
  if (!t) return;
  t.ladder.push(
    { step: "DVT/PE after surgery (provoked) → anticoagulate for 3 months", if: "Unprovoked → at least 3 months, often indefinite. Cancer → LMWH or a DOAC." },
    { step: "Heparin → warfarin: overlap ≥5 days AND until INR ≥2 for 24 h", if: "Warfarin alone first → protein C drops first → skin necrosis / hypercoagulable." },
    { step: "IVC filter ONLY if anticoagulation is contraindicated (active bleeding, fresh neurosurgery) or a clot forms despite therapeutic anticoagulation", if: "A filter doesn't treat the DVT; start anticoagulation as soon as it's safe." }
  );
  t.traps.push("Suspected PE with high pretest probability: start heparin BEFORE the CT if there's no bleeding risk.");
  t.traps.push("Isolated calf DVT, no symptoms or risk factors → serial ultrasound at 1–2 weeks is acceptable; extends to the popliteal → anticoagulate.");
  t.checks.push({ q: "POD 4 after craniotomy, proximal DVT. Anticoagulation contraindicated. Next?", a: "IVC filter, then start anticoagulation once the bleeding risk allows." });
})();
