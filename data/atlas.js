// Image atlas. Images are open-licensed files hot-linked from Wikimedia Commons
// (credited on each card). "case" links go to Radiopaedia for more examples.
// Add your own (UWorld/Amboss screenshots) from the Atlas tab — those stay on your device.

window.ATLAS = [
  {
    id: "edh", system: "trauma", dx: "Epidural hematoma",
    file: "Epidural_hematoma.png", license: "CC BY-SA 3.0 · Jfdwolff",
    look: ["Biconvex (lens-shaped) hyperdense collection", "Sharp margins — stopped by suture lines", "Mass effect / midline shift"],
    so: "Temporal bone fx → middle meningeal artery. Lucid interval. → Craniotomy.",
    link: "https://radiopaedia.org/articles/1309"
  },
  {
    id: "sdh", system: "trauma", dx: "Acute subdural hematoma",
    file: "Trauma_subdural_arrows.jpg", license: "Wikimedia Commons (see file page)",
    look: ["Crescent-shaped collection hugging the hemisphere", "Crosses suture lines", "Midline shift (double arrow)"],
    so: "Bridging veins. Elderly/anticoagulated/alcohol. >10 mm or shift >5 mm → evacuate; reverse anticoagulation.",
    link: "https://radiopaedia.org/articles/subdural-haematoma?lang=us"
  },
  {
    id: "sdh-bilat", system: "trauma", dx: "Bilateral subdural hematomas",
    file: "BilateralSubDur.png", license: "Wikimedia Commons (see file page)",
    look: ["Crescents over BOTH hemispheres", "Mixed density = acute on chronic", "Midline may stay central (balanced) — don't be fooled"],
    so: "Elderly falls, anticoagulation. Bilateral SDH can hide mass effect because pressure is symmetric."
  },
  {
    id: "tptx", system: "trauma", dx: "Tension pneumothorax",
    file: "Pneumothorax_CXR.jpg", license: "CC BY-SA 2.5 · Clinical Cases",
    look: ["Hemithorax devoid of lung markings", "Collapsed lung at hilum", "Trachea + heart shifted AWAY", "Flattened/inverted hemidiaphragm, widened rib spaces"],
    so: "Clinical dx — you should never actually see this film. Needle decompression → chest tube.",
    link: "https://radiopaedia.org/cases/151352/studies/125554?lang=us"
  },
  {
    id: "ptx-ct", system: "trauma", dx: "Pneumothorax on CT (chest tube in place)",
    file: "Pneumothorax_CT.jpg", license: "Wikimedia Commons (see file page)",
    look: ["Black pleural air anterior (supine pt — air rises anteriorly)", "Chest tube in pleural space", "Subcutaneous emphysema"],
    so: "Supine trauma films miss anterior PTX → 'deep sulcus sign' on CXR, CT/US picks it up."
  },
  {
    id: "achalasia", system: "ugi", dx: "Achalasia (barium swallow)",
    file: "Acha.JPG", license: "CC BY 2.0 · Farrokhi & Vaezi, Orphanet J Rare Dis 2007",
    look: ["Dilated esophagus with retained barium column", "Smooth tapered 'bird's beak' at GEJ", "Air-fluid level in esophagus"],
    so: "Manometry confirms; EGD to exclude pseudoachalasia (GEJ cancer). Heller + partial fundoplication or POEM.",
    link: "https://radiopaedia.org/cases/7948"
  },
  {
    id: "volvulus-xr", system: "lgi", dx: "Sigmoid volvulus — coffee bean sign",
    file: "Sigmavolvulus_-_Coffee-bean-sign_-_LSL.jpg", license: "Wikimedia Commons (see file page)",
    look: ["Massively dilated, ahaustral inverted-U loop", "Central cleft = the two opposed walls (the bean's crease)", "Tapers down to the LLQ (twist point)", "Apex toward RUQ"],
    so: "No peritonitis → endoscopic detorsion + rectal tube → sigmoidectomy same admission.",
    link: "https://radiopaedia.org/cases/10633"
  },
  {
    id: "volvulus-or", system: "lgi", dx: "Volvulus at operation",
    file: "Volvulus_(Dickdarm).JPG", license: "Wikimedia Commons (see file page)",
    look: ["Twisted, massively distended colon", "Dusky/purple wall = ischemia"],
    so: "Gangrene/perforation/failed detorsion → resection (Hartmann)."
  },
  {
    id: "chole-us", system: "hpb", dx: "Acute cholecystitis (ultrasound)",
    file: "Ultrasonography_of_cholecystitis.jpg", license: "Wikimedia Commons (see file page)",
    look: ["Gallstones with posterior acoustic shadowing", "Gallbladder wall thickening (>3 mm)", "Pericholecystic fluid", "(+ sonographic Murphy at the bedside)"],
    so: "Abx + lap chole same admission. Equivocal US → HIDA (non-filling GB)."
  },
  {
    id: "dissection", system: "vascular", dx: "Aortic dissection (CT reconstruction)",
    file: "AoDiss_CTRekonstr.jpg", license: "Wikimedia Commons (see file page)",
    look: ["Intimal flap dividing true and false lumen", "Check: does it involve the ascending aorta? (Stanford A vs B)", "False lumen usually larger, slower filling"],
    so: "A → OR. B → esmolol first (HR <60), then nitroprusside; TEVAR if complicated.",
    link: "https://radiopaedia.org/cases/aortic-dissection-13"
  },
  {
    id: "aaa-ill", system: "vascular", dx: "AAA — anatomy",
    file: "Blausen_0001_AbdominalAorticAneurysm_01.png", license: "CC BY 3.0 · BruceBlaus (Blausen Medical)",
    look: ["Infrarenal fusiform dilation (most common)", "Measure outer wall to outer wall", "Mural thrombus lines the sac"],
    so: "Repair ≥5.5 cm ♂ / ≥5.0 cm ♀, growth >0.5 cm/6 mo, or symptoms."
  },
  {
    id: "free-air", system: "ugi", dx: "Pneumoperitoneum (free air under diaphragm)",
    file: null, license: "",
    look: ["Erect CXR: crescent of lucency under the RIGHT hemidiaphragm", "Diaphragm outlined as a thin line on both sides", "Left side harder (stomach bubble mimics)"],
    so: "Perforated viscus → OR (Graham patch for PUD). Normal for days after laparoscopy.",
    link: "https://radiopaedia.org/cases/56776"
  },
  {
    id: "sbo-xr", system: "lgi", dx: "Small bowel obstruction (AXR)",
    file: null, license: "",
    look: ["Central dilated loops >3 cm", "Valvulae conniventes cross the FULL width (vs haustra partial)", "Step-ladder air-fluid levels on erect film", "Little/no colonic or rectal gas"],
    so: "Prior surgery → NPO/NG/Gastrografin. Strangulation signs or virgin abdomen → OR.",
    link: "https://www.radiopaedia.org/cases/96955/studies/116889?lang=us"
  },
  {
    id: "aaa-rupture", system: "vascular", dx: "Ruptured AAA (CT)",
    file: null, license: "",
    look: ["Large aneurysm with retroperitoneal hematoma", "Stranding/blood around the aorta, displacing kidney/bowel", "'Draped aorta' / crescent sign = impending rupture"],
    so: "Stable enough for CT → straight to repair. Unstable → no CT, OR.",
    link: "https://radiopaedia.org/cases/abdominal-aortic-aneurysm-rupture?lang=gb"
  }
];
