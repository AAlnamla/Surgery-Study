// Side-by-side comparisons. "sep" = the one feature that separates them on an NBME stem.
window.LOOKALIKES = [
  {
    id: "edh-sdh", system: "trauma", title: "Epidural vs subdural hematoma",
    cols: ["Epidural", "Subdural"],
    rows: [
      ["Vessel", "Middle meningeal ARTERY (temporal bone fx)", "Bridging VEINS"],
      ["Who", "Young, trauma, skull fracture", "Elderly, alcoholics, anticoagulated, shaken baby"],
      ["Course", "Lucid interval → rapid decline", "Gradual confusion over hours–weeks"],
      ["CT shape", "Biconvex (lens), stops at sutures", "Crescent, crosses sutures, not midline"],
      ["Tx", "Craniotomy (most)", "Craniotomy if >10 mm / shift >5 mm; reverse anticoagulation"]
    ],
    sep: "Shape on CT: lens = epidural (sutures stop it). Crescent = subdural."
  },
  {
    id: "embolus-thrombus", system: "vascular", title: "Arterial embolus vs thrombosis (ALI)",
    cols: ["Embolus", "Thrombosis in situ"],
    rows: [
      ["Source", "Heart (AF, post-MI mural thrombus)", "Ruptured plaque in pre-existing PAD"],
      ["Onset", "Sudden, severe", "Less abrupt (collaterals)"],
      ["Other leg", "Normal pulses", "Diminished pulses, PAD signs"],
      ["Tx", "Heparin → Fogarty embolectomy", "Heparin → angiography → thrombolysis / bypass"]
    ],
    sep: "Normal contralateral pulses + AF = embolus."
  },
  {
    id: "acute-chronic-mes", system: "vascular", title: "Acute vs chronic mesenteric ischemia vs ischemic colitis",
    cols: ["Acute mesenteric", "Chronic mesenteric", "Ischemic colitis"],
    rows: [
      ["Vessel", "SMA embolus/thrombus, NOMI", "≥2 vessels atherosclerotic", "IMA watershed (splenic flexure, rectosigmoid)"],
      ["Clinical", "Pain out of proportion, AF", "Postprandial pain, food fear, weight loss", "Crampy LLQ pain + bloody diarrhea, post-AAA repair"],
      ["Test", "CTA", "CTA / duplex", "CT → colonoscopy"],
      ["Tx", "Heparin + revascularize/resect", "Elective stent or bypass", "Supportive; resect if gangrene"]
    ],
    sep: "Bloody diarrhea points to colon (IMA). Pain out of proportion without blood = small bowel (SMA)."
  },
  {
    id: "tpx-tamp", system: "trauma", title: "Tension pneumothorax vs cardiac tamponade vs massive hemothorax",
    cols: ["Tension PTX", "Tamponade", "Massive hemothorax"],
    rows: [
      ["Shared", "Hypotension, tachycardia", "Hypotension, tachycardia", "Hypotension, tachycardia"],
      ["Neck veins", "Distended", "Distended", "FLAT (hypovolemic)"],
      ["Breath sounds", "Absent one side", "Normal", "Absent one side"],
      ["Percussion", "Hyperresonant", "—", "Dull"],
      ["Other", "Trachea deviated away", "Muffled heart sounds, pulsus paradoxus", "Chest tube >1500 mL"],
      ["Tx", "Needle decompression → chest tube", "Pericardial window / sternotomy", "Chest tube → thoracotomy"]
    ],
    sep: "JVD + absent breath sounds = tension. JVD + normal breath sounds = tamponade. Flat neck veins + dull = hemothorax."
  },
  {
    id: "cord", system: "trauma", title: "Incomplete spinal cord syndromes",
    cols: ["Central cord", "Anterior cord", "Brown-Séquard"],
    rows: [
      ["Mechanism", "Hyperextension, elderly with spondylosis", "Flexion / anterior spinal artery infarct (aortic surgery)", "Penetrating hemisection"],
      ["Motor", "Arms > legs weak", "Bilateral paralysis below", "Ipsilateral"],
      ["Pain/temp", "Variable (cape distribution)", "Lost", "Contralateral loss"],
      ["Proprioception", "Usually preserved", "PRESERVED (dorsal columns)", "Ipsilateral loss"],
      ["Prognosis", "Best", "Worst", "Good"]
    ],
    sep: "Anterior cord = everything lost EXCEPT vibration/proprioception."
  },
  {
    id: "neuro-hemo-shock", system: "trauma", title: "Hemorrhagic vs neurogenic vs septic shock",
    cols: ["Hemorrhagic", "Neurogenic", "Septic"],
    rows: [
      ["HR", "↑", "↓ or normal", "↑"],
      ["Skin", "Cold, clammy", "Warm, dry", "Warm early, cold late"],
      ["CVP/PCWP", "↓", "↓", "↓"],
      ["SVR", "↑", "↓", "↓"],
      ["CO", "↓", "↓", "↑ early"],
      ["Tx", "Blood, stop bleeding", "Fluids → pressors (phenylephrine/norepi) ± atropine", "Fluids, abx, source control, norepi"]
    ],
    sep: "Hypotension + bradycardia + warm skin after spine injury = neurogenic."
  },
  {
    id: "colic-cholecystitis", system: "hpb", title: "Biliary colic vs cholecystitis vs choledocholithiasis vs cholangitis",
    cols: ["Colic", "Cholecystitis", "Choledocholithiasis", "Cholangitis"],
    rows: [
      ["Obstruction", "Cystic duct, transient", "Cystic duct, persistent", "CBD", "CBD + infection"],
      ["Fever/WBC", "No", "Yes", "No", "Yes (high)"],
      ["Bilirubin/ALP", "Normal", "Normal–mild ↑", "↑↑", "↑↑"],
      ["Pain", "<6 h", ">6 h, Murphy +", "RUQ ± jaundice", "Charcot ± Reynolds"],
      ["Tx", "Elective lap chole", "Abx + early lap chole", "ERCP → chole", "Abx + urgent ERCP → chole later"]
    ],
    sep: "Bilirubin up means the CBD is involved. Fever + jaundice = cholangitis → ERCP, not OR."
  },
  {
    id: "gastro-omph", system: "peds", title: "Gastroschisis vs omphalocele",
    cols: ["Gastroschisis", "Omphalocele"],
    rows: [
      ["Location", "Right of umbilical cord", "Midline, through umbilicus"],
      ["Sac", "None (bowel exposed, inflamed)", "Covered by membrane; cord inserts into sac"],
      ["Associated anomalies", "Rare (intestinal atresia)", "Common: trisomy 13/18, Beckwith-Wiedemann, cardiac"],
      ["Maternal", "Young (<20), smoking, drugs", "Advanced or very young age"],
      ["Initial", "Wrap bowel (plastic), fluids, NG, silo", "Cover sac, workup for anomalies"]
    ],
    sep: "No sac + right of cord = gastroschisis. Sac + anomalies = omphalocele."
  },
  {
    id: "pyloric-malrot", system: "peds", title: "Pyloric stenosis vs malrotation/volvulus vs duodenal atresia",
    cols: ["Pyloric stenosis", "Malrotation + volvulus", "Duodenal atresia"],
    rows: [
      ["Age", "3–6 weeks", "Any, mostly 1st month", "First day of life"],
      ["Emesis", "NON-bilious, projectile", "BILIOUS", "Bilious (usually)"],
      ["Exam", "Olive, visible peristalsis", "Can look well early → peritonitis", "Down syndrome"],
      ["Imaging", "US", "UGI series: corkscrew, duodenum not crossing midline", "Double bubble, NO distal gas"],
      ["Tx", "Fix alkalosis → pyloromyotomy", "Emergent Ladd procedure", "Duodenoduodenostomy"]
    ],
    sep: "Bilious emesis in an infant is a surgical emergency (volvulus) until proven otherwise."
  },
  {
    id: "achalasia-cancer", system: "ugi", title: "Achalasia vs pseudoachalasia vs DES vs scleroderma",
    cols: ["Achalasia", "Pseudoachalasia", "Diffuse esophageal spasm", "Scleroderma"],
    rows: [
      ["Dysphagia", "Solids + liquids from start", "Progressive, older, weight loss", "Intermittent + chest pain", "Solids + liquids + reflux"],
      ["Barium", "Bird's beak, dilated", "Bird's beak (tumor)", "Corkscrew", "Dilated, patulous LES"],
      ["LES", "↑ pressure, fails to relax", "Mechanical narrowing", "Normal", "↓ pressure (incompetent)"],
      ["Key test", "Manometry", "EGD + biopsy, EUS/CT", "Manometry", "Manometry; Raynaud, sclerodactyly"]
    ],
    sep: "Older + rapid weight loss + 'achalasia' = tumor at GEJ. EGD before myotomy."
  },
  {
    id: "mw-boerhaave", system: "ugi", title: "Mallory-Weiss vs Boerhaave",
    cols: ["Mallory-Weiss", "Boerhaave"],
    rows: [
      ["Depth", "Mucosal tear (GE junction)", "Transmural rupture (distal L esophagus)"],
      ["Presentation", "Hematemesis after retching", "Chest pain, fever, crepitus, sepsis"],
      ["Imaging", "EGD", "CXR (pneumomediastinum) → water-soluble esophagram/CT"],
      ["Tx", "Supportive; most stop spontaneously", "Abx + NPO + surgical repair/drainage"]
    ],
    sep: "Blood = Mallory-Weiss. Pain + air in the mediastinum = Boerhaave."
  },
  {
    id: "uc-crohn", system: "lgi", title: "UC vs Crohn — surgical view",
    cols: ["Ulcerative colitis", "Crohn disease"],
    rows: [
      ["Distribution", "Rectum → continuous proximally", "Mouth → anus, skip lesions, TI"],
      ["Depth", "Mucosa only", "Transmural"],
      ["Complications", "Toxic megacolon, cancer, PSC", "Fistulas, strictures, abscess, perianal"],
      ["Surgery", "Total proctocolectomy = cure (IPAA)", "Bowel-sparing resection / strictureplasty; never IPAA"],
      ["Smoking", "Protective", "Worsens"]
    ],
    sep: "Surgery cures UC, never Crohn. Fistulas = Crohn."
  },
  {
    id: "sbo-ileus", system: "lgi", title: "SBO vs ileus vs Ogilvie",
    cols: ["SBO", "Paralytic ileus", "Ogilvie"],
    rows: [
      ["Bowel sounds", "High-pitched, then absent", "Absent/hypoactive", "Variable"],
      ["X-ray", "Dilated SB, air-fluid levels, little colon gas, transition point", "Diffuse gas incl. colon & rectum", "Massive colonic (esp. cecum) dilation"],
      ["Context", "Prior surgery, hernia", "Post-op, opioids, ↓K, sepsis", "Elderly, post-op ortho/cardiac, ICU"],
      ["Tx", "NPO/NG ± OR", "Treat cause", "Neostigmine → colonoscopic decompression"]
    ],
    sep: "Transition point on CT = mechanical. Gas all the way to the rectum = ileus."
  },
  {
    id: "direct-indirect", system: "uro", title: "Indirect vs direct vs femoral hernia",
    cols: ["Indirect inguinal", "Direct inguinal", "Femoral"],
    rows: [
      ["Relation to inferior epigastrics", "Lateral", "Medial (Hesselbach)", "Below inguinal ligament"],
      ["Cause", "Patent processus vaginalis", "Weak transversalis fascia (age)", "Wide femoral canal"],
      ["Who", "Everyone (most common, incl. women)", "Older men", "Older women"],
      ["Strangulation risk", "Moderate", "Low", "HIGH → always repair"]
    ],
    sep: "Below the inguinal ligament = femoral = fix it."
  },
  {
    id: "transfusion", system: "periop", title: "Transfusion reactions",
    cols: ["AHTR", "FNHTR", "TRALI", "TACO", "Anaphylaxis"],
    rows: [
      ["Timing", "Minutes", "1–6 h", "≤6 h", "≤12 h", "Seconds–minutes"],
      ["Mechanism", "ABO IgM → complement", "Cytokines from donor WBCs", "Donor Ab vs recipient neutrophils", "Volume overload", "Anti-IgA (IgA-deficient)"],
      ["Clues", "Fever, flank pain, hemoglobinuria, DAT+", "Fever/chills only", "Hypoxia, NORMAL BP/fever, no JVD", "HTN, JVD, ↑BNP", "Hypotension, wheeze, NO fever"],
      ["Tx", "Stop, fluids, DAT", "Stop, antipyretic; leukoreduce", "Stop, supportive (ventilation)", "Stop, diuretic", "Epinephrine; washed products"]
    ],
    sep: "Hypoxia + no volume overload = TRALI. Hypoxia + HTN/JVD = TACO."
  },
  {
    id: "hit-dic", system: "periop", title: "HIT vs DIC vs dilutional thrombocytopenia",
    cols: ["HIT", "DIC", "Dilutional / massive transfusion"],
    rows: [
      ["Timing", "Day 5–10 of heparin", "With sepsis, trauma, obstetric, AHTR", "After many units of PRBCs"],
      ["Clotting/bleeding", "THROMBOSIS", "Both; bleeding prominent", "Bleeding"],
      ["Labs", "↓plt only; PF4 Ab, SRA", "↓plt, ↑PT/PTT, ↓fibrinogen, ↑D-dimer, schistocytes", "↓plt, ↓factors, ↓Ca (citrate)"],
      ["Tx", "Stop heparin + argatroban", "Treat cause + replace", "1:1:1, Ca"]
    ],
    sep: "Low platelets with a NEW clot on heparin = HIT."
  },
  {
    id: "scfe-perthes", system: "ortho", title: "SCFE vs Legg-Calvé-Perthes vs septic hip vs transient synovitis",
    cols: ["SCFE", "Perthes", "Septic hip", "Transient synovitis"],
    rows: [
      ["Age", "10–16, obese", "4–8", "Any", "3–8, after URI"],
      ["Mechanism", "Physis slips", "Idiopathic AVN", "Bacterial (S. aureus)", "Post-viral inflammation"],
      ["Fever/labs", "No", "No", "Fever, ↑WBC/ESR/CRP, won't bear weight", "Afebrile/low-grade, normal labs"],
      ["Tx", "NWB + pin in situ", "Observe/brace/osteotomy", "Aspirate → washout", "NSAIDs, rest"]
    ],
    sep: "Fever + refuses to bear weight + ↑ESR = septic → aspirate."
  },
  {
    id: "torsion-epid", system: "uro", title: "Testicular torsion vs epididymitis vs torsion of appendix testis",
    cols: ["Torsion", "Epididymitis", "Appendix testis torsion"],
    rows: [
      ["Onset", "Sudden, severe", "Gradual", "Subacute, focal"],
      ["Age", "Adolescents", "Sexually active / older", "Pre-pubertal"],
      ["Exam", "High-riding horizontal testis, ABSENT cremasteric", "Prehn + (relief), cremasteric present", "Blue dot sign, tender upper pole"],
      ["Tx", "OR detorsion + bilateral orchiopexy", "Abx", "Supportive"]
    ],
    sep: "Lost cremasteric reflex + sudden pain = torsion → OR."
  },
  {
    id: "pheo-carcinoid", system: "endo", title: "Pheo vs carcinoid vs hyperthyroid (episodic symptoms)",
    cols: ["Pheochromocytoma", "Carcinoid syndrome", "Hyperthyroidism"],
    rows: [
      ["Spells", "Headache, palpitations, sweating, HTN", "Flushing, diarrhea, wheeze, R heart valves", "Constant heat intolerance, weight loss"],
      ["Test", "Plasma free metanephrines", "Urine 5-HIAA (needs liver mets for syndrome)", "TSH, free T4"],
      ["Pre-op", "α-blocker THEN β-blocker", "Octreotide (prevents carcinoid crisis)", "Make euthyroid"]
    ],
    sep: "Never β-block a pheo first."
  }
];
