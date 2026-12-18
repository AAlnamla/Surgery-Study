// Content built from YOUR NBME reviews (Form 1 mic review + Form 7, 43/50).
// Original vignettes; the topics, traps and separators come from what you actually missed or got right without being able to explain.

window.NBME_HISTORY = [
  {
    form: "Surgery Form 6 (NBME #1, mic review)", date: "2026-11-26", score: null,
    note: "Confirmed wrong: Q20, 27, 32, 35, 41, 44, 50. Fragile-correct: 4, 6, 17, 28, 36, 46, 48. Pattern: elimination instead of naming the dx, keyword hijacking, no consistent management order.",
    calib: null
  },
  {
    form: "Surgery Form 7", date: "2026-11-28", score: "43/50 (86%)",
    note: "Missed Q1, 11, 19, 28, 38, 44, 46. 4 of 7 misses were 50s — the separator was already in the stem. Dx written on only 3 questions → write it on every one.",
    calib: [["Sure", 25, 25], ["Down to 2", 13, 9], ["Guess", 3, 2], ["Unmarked / ?", 9, 7]]
  },
  {
    form: "Surgery Form 8", date: "early Dec 2026", score: "42/50 (84%)",
    note: "Missed Q5 (IIH → LP), 7 (BCC margins), 8 (frostbite → observe), 11 (post-op MI → ECG), 13 (femoral embolus), 22 (Crohn), 23 (juvenile polyposis), 24 (UC surveillance now). New problem: 4 misses marked SURE (5, 8, 11, 23) — confident knowledge gaps. 50s improved to 9/11. 3 of 8 misses were colorectal.",
    calib: [["Sure (incl. S?)", 27, 23], ["Down to 2", 11, 9], ["Guess", 4, 2], ["Unmarked / ?", 8, 8]]
  }
];

// Red flags across both forms → topic ids in the Guide
window.RED_FLAGS = [
  { name: "Transfusion reactions", level: "Missed in both", topics: ["transfusion2", "heme"] },
  { name: "Ca / PTH / phosphate", level: "Missed in both", topics: ["calcium"] },
  { name: "Peds surgery emergencies", level: "Missed in both", topics: ["pedsgi", "nec"] },
  { name: "Hyponatremia / SIADH", level: "Form 7", topics: ["sodium"] },
  { name: "GU trauma & nerve injuries", level: "Form 7", topics: ["gutrauma", "nerves"] },
  { name: "Pleural space / post-op lungs", level: "Form 7 + Form 1", topics: ["pleura", "postoplung"] },
  { name: "Vascular: embolus vs thrombosis", level: "Form 8 (Q13)", topics: ["ali", "gaps4"] },
  { name: "Colorectal: IBD, polyposis, UC surveillance", level: "Form 8 ×3 (was improving)", topics: ["ibd", "gaps4", "colonca"] },
  { name: "Post-op MI / shock physiology", level: "Form 8 + UWorld", topics: ["gaps3shock"] },
  { name: "Confident misses: optic disc, frostbite, skin cancer margins", level: "Form 8 (marked S)", topics: ["gaps3eye", "gaps4", "melanoma"] }
];

GUIDE.push(
  {
    id: "transfusion2", system: "periop", title: "Transfusion reactions — all of them, by timing", ch: "de Virgilio ch 39 · NBME F7 Q1–2, F1 Q4",
    one: "Ask 3 things: when did it start, is BP up or down, did the Hb rise? That sorts every reaction.",
    mech: [
      "FNHTR: cytokines (IL-1, IL-6, TNF) from donor WBCs accumulate in the stored bag → fever/chills 1–6 h in. Nothing hemolyzes, so the Hb RISES as expected. Leukoreduction prevents it.",
      "AHTR: preformed recipient anti-ABO IgM → complement → intravascular hemolysis within MINUTES → fever, flank pain, hypotension, hemoglobinuria, DIC. Hb does NOT rise.",
      "Delayed HTR: prior sensitization (transfusion/pregnancy) → low titer IgG re-boosted (anamnestic) → extravascular hemolysis 3–10 days later. Hb falls back, mild jaundice, DAT +. Kidd (Jk) antigen is the classic culprit.",
      "TACO: too much volume too fast in an old/cardiac pt → hydrostatic pulmonary edema: HTN, ↑JVP, ↑BNP, responds to furosemide.",
      "TRALI: donor anti-HLA/anti-neutrophil Ab → neutrophils activate in the recipient's lung → NONcardiogenic edema ≤6 h: hypoxia, often fever and HYPOtension, normal JVP, doesn't respond to diuretics.",
      "Anaphylaxis: IgA-deficient recipient with anti-IgA → seconds–minutes, hypotension + wheeze/angioedema, NO fever."
    ],
    ladder: [
      { step: "Any reaction → STOP the transfusion, keep the IV open", if: "" },
      { step: "Fever only, stable, Hb rising → FNHTR: antipyretic; future products leukoreduced", if: "Must still exclude AHTR (DAT, recheck labels) before restarting anything." },
      { step: "Fever + hypotension + flank pain + red urine → AHTR: fluids (UOP >1 mL/kg/h), DAT, recheck ABO, watch for DIC/AKI", if: "" },
      { step: "Dyspnea: CXR + BNP. HTN/JVP/↑BNP → TACO → furosemide. Hypotension/no overload → TRALI → O2/ventilation, no diuretics", if: "" },
      { step: "Days later, Hb drops + jaundice + DAT+ → delayed HTR: supportive; antibody screen; antigen-negative blood next time", if: "" }
    ],
    traps: [
      "F7 Q1: you picked hemolytic — but the Hb went 8.2 → 10 after 2 units. If it rose, nothing hemolyzed.",
      "F7 Q2: you wrote 'pneumonia'. CXR is the right test either way, but the next question will be furosemide (TACO) vs antibiotics (pneumonia). TACO = sudden, hours after volume, HTN, no fever.",
      "TRALI vs TACO: BP down + no fluid overload = TRALI. BP up + JVD = TACO."
    ],
    pearls: ["Irradiated products → prevent TA-GVHD (immunocompromised, directed donation from relatives).", "Washed products → IgA deficiency / recurrent allergic reactions."],
    checks: [
      { q: "Day 2 after transfusion: Hb didn't rise as expected, mild jaundice, DAT +, multiple prior transfusions. Reaction + classic antigen?", a: "Delayed hemolytic transfusion reaction (anamnestic IgG, extravascular). Kidd (Jk)." },
      { q: "Fever 2 h into a unit, BP normal, no flank pain, Hb rose 2 points. Dx?", a: "Febrile nonhemolytic reaction — cytokines from donor leukocytes. Prevent with leukoreduction." }
    ]
  },
  {
    id: "calcium", system: "endo", title: "Calcium, PTH & phosphate — reading the pattern", ch: "de Virgilio ch 12 · NBME F7 Q45, Q47 · F1 Q45, Q49",
    one: "Read PTH first, then phosphate, then vitamin D. Three labs name the disease.",
    mech: [
      "PTH: ↑bone resorption, ↑distal Ca reabsorption, ↓proximal PO4 reabsorption (phosphaturia), ↑1α-hydroxylase → ↑calcitriol. So high PTH → high Ca, LOW phos.",
      "Secondary HPT (CKD): kidneys can't excrete PO4 or make calcitriol → ↑PO4, ↓Ca → glands hypertrophy. Ca low/normal, phos high, PTH high.",
      "Tertiary HPT: after years of secondary HPT the glands become autonomous → high Ca with high PTH, persisting after renal transplant. The new kidney now responds to PTH → dumps phosphate (low phos).",
      "PTHrP (squamous cell lung, renal, breast, ovary): acts like PTH on bone and kidney → high Ca, LOW phos, SUPPRESSED PTH, calcitriol usually low.",
      "Granulomas (sarcoid, TB) and lymphoma make 1α-hydroxylase → HIGH calcitriol → ↑gut Ca and PO4 absorption → high Ca, phos normal/HIGH, PTH suppressed.",
      "Osteolytic mets / myeloma: local bone destruction → high Ca, PTH suppressed, phos normal."
    ],
    ladder: [
      { step: "Confirm true hypercalcemia (corrected Ca or ionized)", if: "" },
      { step: "PTH high/inappropriately normal → primary HPT (or FHH — check 24-h urine Ca: low in FHH, no surgery)", if: "" },
      { step: "PTH suppressed → PTHrP, calcitriol, SPEP, imaging for malignancy", if: "" },
      { step: "Severe/symptomatic hypercalcemia → aggressive IV NS → calcitonin (fast, short) → IV bisphosphonate (slow, lasting)", if: "Loop diuretic only after volume restored. Steroids for granulomatous/lymphoma. Dialysis if refractory/renal failure." },
      { step: "Primary HPT surgery indications: symptoms, Ca >1 mg/dL above ULN, age <50, osteoporosis, stones, CrCl <60", if: "Sestamibi/US only to LOCALIZE after biochemical dx. Tertiary HPT → subtotal (3½ gland) parathyroidectomy." }
    ],
    traps: [
      "Sarcoid is NOT PTHrP — it's calcitriol. Phosphate tells them apart (sarcoid high/normal, PTHrP low).",
      "Post-parathyroidectomy 'hungry bone': hypocalcemia + hypophosphatemia from rapid remineralization → IV Ca.",
      "Tumor lysis / massive transfusion / pancreatitis → HYPOcalcemia (chelation by phosphate/citrate, saponification)."
    ],
    pearls: ["Stones, bones, groans, thrones, psychiatric overtones — and pancreatitis, PUD (Ca stimulates gastrin)."],
    checks: [
      { q: "High Ca, low phos, low PTH. Two causes — which one has low 1,25-vit D?", a: "PTHrP (humoral hypercalcemia of malignancy) — low calcitriol. Others with suppressed PTH: granulomas (high calcitriol, phos not low), lytic mets. Low phos points to PTHrP." },
      { q: "Renal transplant 6 months ago, Ca 11.6, PTH very high, phos low. Dx and tx?", a: "Tertiary HPT → subtotal parathyroidectomy (or total + autotransplant)." }
    ]
  },
  {
    id: "sodium", system: "periop", title: "Post-op hyponatremia & SIADH", ch: "de Virgilio ch 40 · NBME F7 Q46",
    one: "Low serum Osm + urine Osm >100 + urine Na >20–40 + euvolemic + a trigger = SIADH.",
    mech: [
      "Post-op: pain, nausea, opioids, positive-pressure ventilation, anesthesia → all ↑ADH. Hypotonic fluids on top → dilutional hyponatremia.",
      "ADH inserts aquaporins → free water retained → expanded volume → natriuresis (so urine Na stays high despite low serum Na).",
      "Drugs: SSRIs (fluoxetine), carbamazepine, cyclophosphamide, morphine. Tumor: SCLC (ectopic). CNS: SAH, trauma, meningitis. Lung: pneumonia."
    ],
    ladder: [
      { step: "Serum Osm: high/normal → hyperglycemia/mannitol ('water shift'), pseudohyponatremia", if: "Correct Na for glucose: +1.6–2.4 per 100 mg/dL above 100." },
      { step: "Low serum Osm → urine Osm: <100 = primary polydipsia/beer potomania", if: "" },
      { step: "Urine Osm >100 → volume status + urine Na", if: "Dry + UNa <20 = GI/third-space losses. Euvolemic + UNa >40 = SIADH (or hypothyroid, adrenal insufficiency). Overloaded = CHF/cirrhosis/nephrotic." },
      { step: "SIADH: fluid restriction → salt tabs ± loop diuretic → tolvaptan/demeclocycline", if: "Stop the drug. Isotonic saline can WORSEN SIADH (Na excreted, water kept)." },
      { step: "Severe symptoms (seizure, coma) → 3% saline boluses", if: "Raise ≤8–10 mEq/L in 24 h → osmotic demyelination if too fast." }
    ],
    traps: [
      "F7 Q46: you picked 'water shift' — that's hyperglycemia/mannitol. Glucose was 100. Post-op + morphine + fluoxetine + ventilator + UOsm 500 + UNa 40 = SIADH.",
      "Ectopic ADH needs a tumor. A post-op patient on drugs = hypothalamic (appropriate secretion stimulus) ADH.",
      "Cerebral salt wasting (SAH) looks the same in urine but the pt is HYPOvolemic → give saline, don't restrict."
    ],
    pearls: ["TURP syndrome: absorbed glycine irrigation → hyponatremia + visual changes."],
    checks: [{ q: "Why can NS make SIADH hyponatremia worse?", a: "Kidney excretes the Na (UOsm fixed high by ADH) but keeps some of the water → net free water gain." }]
  },
  {
    id: "gutrauma", system: "trauma", title: "GU trauma: urethra, bladder, kidney", ch: "de Virgilio ch 44 · NBME F7 Q38",
    one: "Blood at meatus / high-riding prostate / perineal bruising → retrograde urethrogram BEFORE any Foley.",
    mech: [
      "Posterior (membranous) urethra: shears with pelvic fractures; pelvic hematoma lifts the prostate → 'high-riding/non-palpable prostate'.",
      "Anterior (bulbar) urethra: straddle injury → butterfly perineal hematoma (Colles fascia limits it).",
      "Bladder: full bladder + blow to lower abdomen → INTRAperitoneal (dome, weakest) rupture → urinary ascites, ↑creatinine from peritoneal reabsorption. Pelvic fx → EXTRAperitoneal rupture."
    ],
    ladder: [
      { step: "Urethral signs → RUG first", if: "Injury confirmed → suprapubic cystostomy, delayed repair. Never blindly pass a Foley (converts partial to complete tear)." },
      { step: "Gross hematuria + pelvic fx, urethra intact → retrograde CT cystogram", if: "Plain CT with clamped Foley is not enough — bladder must be distended with contrast." },
      { step: "Extraperitoneal bladder rupture → Foley drainage 10–14 d", if: "" },
      { step: "Intraperitoneal rupture → operative repair", if: "Contrast outlining bowel loops/paracolic gutters." },
      { step: "Renal trauma: CT with delayed images; most nonoperative", if: "Unstable/expanding/pulsatile retroperitoneal hematoma → OR/angioembolization." }
    ],
    traps: ["F7 Q38: you wrote 'why?' next to the non-palpable prostate — that's the separator. High-riding prostate = posterior urethral transection."],
    pearls: ["Penile fracture (snap during intercourse, eggplant deformity) → surgical repair; check urethra."],
    checks: [{ q: "Pelvic fx, gross hematuria, normal prostate exam, no meatal blood. Test?", a: "Retrograde CT cystogram (bladder rupture)." }]
  },
  {
    id: "nerves", system: "ortho", title: "Peripheral nerve injuries by fracture/procedure", ch: "de Virgilio ortho section · NBME F7 Q11",
    one: "Match the injury site to the nerve, then check which branches leave ABOVE the lesion.",
    mech: [
      "Radial nerve in the spiral groove (humeral shaft fx): wrist drop + finger drop + dorsal hand numbness. Triceps usually spared (branches leave higher).",
      "Posterior interosseous nerve (radial head/elbow): finger drop, but wrist extension PRESERVED (ECRL branch leaves above the elbow) with radial deviation; no sensory loss.",
      "Axillary (surgical neck fx, anterior shoulder dislocation): deltoid weakness, numb 'regimental badge' patch.",
      "Median/AIN (supracondylar humerus in kids): can't make the OK sign. Ulnar (medial epicondyle): claw hand, interossei.",
      "Common peroneal (fibular neck fx, tight cast, crossed legs): foot drop, numb dorsum of foot.",
      "Long thoracic (axillary dissection/mastectomy): winged scapula. Thoracodorsal: latissimus. Intercostobrachial: numb medial upper arm (common, benign)."
    ],
    ladder: [
      { step: "Closed fx with nerve palsy → usually neurapraxia → observe", if: "EMG/NCS at ~3–4 weeks if not recovering; explore if no recovery ~3–4 months." },
      { step: "Open fx or palsy appearing AFTER reduction → explore", if: "Nerve may be trapped in the fracture." }
    ],
    traps: ["F7 Q11: no wrist extension AT ALL = lesion above the elbow (radial nerve). Musculocutaneous = elbow flexion (biceps) + lateral forearm sensation."],
    pearls: ["Recurrent laryngeal (thyroid) → hoarseness. Superior laryngeal external branch → can't hit high notes. Hypoglossal (CEA) → tongue deviates TOWARD the injured side."],
    checks: [{ q: "Elbow dislocation, can't extend fingers at MCPs, wrist extends with radial deviation, sensation normal. Nerve?", a: "Posterior interosseous nerve." }]
  },
  {
    id: "pleura", system: "periop", title: "Pleural space: effusion, empyema, iatrogenic PTX", ch: "de Virgilio ch 1 · NBME F7 Q19 · F1 Q24",
    one: "Recurrent fluid with falling yield per tap + fever = loculating empyema → chest tube ± VATS.",
    mech: [
      "Parapneumonic effusion evolves: exudative (free-flowing) → fibrinopurulent (fibrin septations → loculations, each tap gets less) → organizing (pleural peel traps the lung).",
      "Complicated effusion markers: pH <7.2, glucose <60, LDH >1000, organisms on Gram stain/culture, frank pus = empyema."
    ],
    ladder: [
      { step: "Free-flowing, uncomplicated → antibiotics ± thoracentesis", if: "" },
      { step: "Complicated / empyema → antibiotics + chest tube", if: "Loculated → intrapleural tPA/DNase." },
      { step: "Failed drainage or organized peel → VATS decortication", if: "Open decortication if VATS fails." },
      { step: "Unstable after central line (subclavian/IJ) with ↓breath sounds → needle decompression/chest tube now", if: "No CT. Stable small PTX → observe/O2 or small-bore tube." }
    ],
    traps: ["F7 Q19: atelectasis doesn't make recurrent fluid with fever. Falling yield on repeat taps = loculation = empyema (esp. immunosuppressed transplant pt).", "Hemothorax after line placement: dull to percussion, falling Hb → chest tube; >1500 mL → OR."],
    pearls: ["Chylothorax (after esophagectomy/thoracic duct injury): milky, TG >110 → NPO/MCT diet/octreotide → duct ligation."],
    checks: [{ q: "Pleural fluid pH 7.05, glucose 40, loculations on CT. Thoracentesis again?", a: "No — complicated effusion/empyema → chest tube (± fibrinolytics) → VATS if it fails." }]
  },
  {
    id: "postoplung", system: "periop", title: "Post-op respiratory failure: opioids, OSA, PE, fat embolism", ch: "de Virgilio ch 1, 40 · NBME F1 Q23, Q25 · F7 Q18",
    one: "Low RR + high CO2 = hypoventilation (opioids/OSA). High RR + hypoxia + clear lungs = PE. Long-bone fx + petechiae + confusion = fat embolism.",
    mech: [
      "Opioids blunt the brainstem CO2 response → low RR, hypercapnia, pinpoint pupils. Obese/OSA patients are most vulnerable.",
      "PE: day 5–10, after pelvic/orthopedic/cancer surgery, sudden on first ambulation, tachycardia, tachypnea, clear lungs. Pelvic-vein clots → normal leg exam.",
      "Fat embolism: marrow fat enters veins after long-bone/pelvic fx → 24–72 h → hypoxemia (ARDS-like), neuro changes, petechiae on upper trunk/axilla/conjunctiva."
    ],
    ladder: [
      { step: "Hypoventilation on opioids → naloxone (titrate small doses), stop/reduce opioid", if: "Known OSA → CPAP/BiPAP. Failing → intubate." },
      { step: "Suspected PE, stable → CTA chest → anticoagulate", if: "Can't anticoagulate (fresh neurosurgery, bleeding) → IVC filter. Massive (hypotensive) → thrombolysis or embolectomy." },
      { step: "Fat embolism → supportive (O2, ventilation)", if: "Prevention = early fracture fixation." }
    ],
    traps: [
      "F1 Q25: 'naloxone — hell no' was a gut reaction. RR 10 + hypercapnia after surgery = opioid respiratory depression until proven otherwise. Need a reason to reject naloxone (e.g. no opioids given, or OSA without opioids → CPAP).",
      "F7 Q18 (fragile): post-op day decides it — day 1–2 atelectasis, 3–5 pneumonia/UTI, 5–10 PE/wound. Day 6, clear lungs, tachycardic = PE."
    ],
    pearls: ["Aspiration under anesthesia → chemical pneumonitis (Mendelson): supportive, no abx initially."],
    checks: [{ q: "POD 1 after RYGB, RR 8, PaCO2 62, pinpoint pupils, PCA morphine. First step?", a: "Naloxone (stop PCA), then CPAP for OSA if needed." }]
  },
  {
    id: "nec", system: "peds", title: "NEC, Hirschsprung & neonatal distension", ch: "de Virgilio ch 36 · NBME F7 Q30",
    one: "Preemie + formula + distension + bloody stool + pneumatosis = NEC → NPO, NG, abx; OR for free air.",
    mech: [
      "Immature mucosal barrier + formula (no IgA/growth factors) + hypoperfusion → bacteria invade the bowel wall → gas in the wall (pneumatosis intestinalis) → portal venous gas → perforation.",
      "Hirschsprung: neural crest cells fail to migrate → distal aganglionic segment can't relax → functional obstruction. Term baby, no meconium in 48 h, explosive stool after rectal exam (squirt sign)."
    ],
    ladder: [
      { step: "NEC: NPO, NG decompression, broad-spectrum IV abx, TPN, serial AXR", if: "" },
      { step: "Free air (perforation) or deterioration despite max medical → laparotomy (or peritoneal drain in very small preemies)", if: "" },
      { step: "Hirschsprung: contrast enema (transition zone) → rectal suction biopsy (no ganglion cells) = dx", if: "Pull-through. Enterocolitis = most dangerous complication." }
    ],
    traps: [
      "Periumbilical erythema in NEC = abdominal wall cellulitis from peritonitis — not omphalitis.",
      "Meconium ileus = cystic fibrosis (Gastrografin enema can be therapeutic). Meconium plug = small left colon, maternal diabetes."
    ],
    pearls: ["Bilious vomiting = malrotation until proven otherwise; NEC is distension/feeding intolerance in a preemie."],
    checks: [{ q: "X-ray sign of NEC?", a: "Pneumatosis intestinalis (± portal venous gas; free air = perforation → OR)." }]
  },
  {
    id: "vascmisc", system: "vascular", title: "Vascular odds & ends from your NBMEs", ch: "de Virgilio ch 56–59 · NBME F1 Q5, Q15, Q18 · F7 Q3, Q16, Q43",
    one: "Subclavian steal, FMD, atheroemboli, splenic vein thrombosis, suppurative thrombophlebitis, ulcer types.",
    mech: [
      "Subclavian steal: proximal subclavian stenosis → arm exercise pulls blood BACKWARD down the vertebral → vertebrobasilar sx. Arm BP difference >15–20.",
      "FMD: young woman, renovascular HTN, 'string of beads' mid/distal renal artery, may involve carotids (bruit). Tx: angioplasty (no stent).",
      "Atheroemboli after catheterization: cholesterol crystals → blue toes, livedo, AKI, eosinophilia, ↓complement — pedal PULSES PRESERVED.",
      "Splenic vein thrombosis: runs along the posterior pancreas → pancreatitis/pancreatic cancer → ISOLATED GASTRIC varices with a NORMAL liver → splenectomy if bleeding.",
      "Suppurative thrombophlebitis: pus at an old IV site + hard tender cord → the vein IS the abscess → excise the vein (abx alone fail)."
    ],
    ladder: [
      { step: "Ulcer: name the type by location + pain + pulses before choosing tx", if: "Arterial → revascularize. Venous → compression. Neuropathic → offload, debride, glucose control." }
    ],
    traps: ["F7 Q43: you read 'dorsal' for 'plantar' — reading error. Plantar, painless, over a pressure point, pulses normal = neuropathic.", "Budd-Chiari vs splenic vein thrombosis: Budd-Chiari = big tender liver + ascites + esophageal AND gastric varices."],
    pearls: ["Thoracic outlet: hyperabduction (Wright) test; venous form (Paget-Schroetter) = effort thrombosis of subclavian vein in athletes."],
    checks: [{ q: "Pancreatitis 6 months ago, now hematemesis from gastric fundal varices, normal LFTs, splenomegaly. Definitive tx?", a: "Splenectomy (splenic vein thrombosis → left-sided/sinistral portal HTN)." }]
  },
  {
    id: "ethics", system: "uro", title: "Ethics & consent (free points)", ch: "NBME F1 Q50 · F7 Q50",
    one: "Competent adult decides — even if you disagree. Elective + refusal = stop.",
    mech: ["Capacity is decision-specific: understands, appreciates, reasons, communicates a choice. Any physician can assess it.", "Consent is ongoing — it can be withdrawn at any time, including in the holding area."],
    ladder: [
      { step: "Competent adult (≥18) refuses → respect it, even life-saving treatment (e.g. Jehovah's Witness and blood)", if: "Document, explore reasons, offer alternatives." },
      { step: "Lacks capacity + emergency → treat (implied consent)", if: "Non-emergency → surrogate / advance directive." },
      { step: "Minor + emergency → treat; parents refuse life-saving tx for child → treat in emergency / court order", if: "Minors can consent to STI, contraception, prenatal care, substance treatment (varies)." }
    ],
    traps: ["Delirious after premedication + 'I don't want surgery' (elective) → postpone. Not 'proceed because he signed earlier'.", "An 18-year-old's wishes beat the parents'."],
    pearls: ["Disclosing errors: tell the patient. Impaired colleague: report."],
    checks: [{ q: "18 yo competent, refuses elective hernia repair; parents insist. Do?", a: "Respect his refusal." }]
  }
);

// Misconceptions you actually said out loud — fixed
window.MISCONCEPTIONS = [
  ["Pontine bleed → blown pupil", "PINPOINT pupils. Blown pupil = uncal herniation compressing CN III."],
  ["Dilated pupil + ptosis = Pancoast/Horner", "Horner = MIOSIS + ptosis + anhidrosis. Dilated + ptosis (down and out) = CN III palsy."],
  ["Sarcoid hypercalcemia via PTHrP", "Granulomas make 1α-hydroxylase → ↑calcitriol. Phos normal/high (vs ↓ in PTH/PTHrP)."],
  ["Diphenhydramine urinary retention = H1 effect", "Antimuscarinic (M3 blockade → detrusor can't contract)."],
  ["ATN needs hemorrhage", "Any prolonged hypotension/ischemia or nephrotoxin causes ATN."],
  ["Leaning forward = tripod", "Tripod = COPD. Leaning forward relieves pericarditis."],
  ["BCC 'bleeds' (SCC doesn't)", "Both can bleed. BCC = pearly, rolled borders, telangiectasia. SCC = scaly, crusted, from actinic keratosis / burn scar (Marjolin)."],
  ["Hemolytic reaction whenever there's fever", "If the Hb rose as expected, nothing hemolyzed → FNHTR."],
  ["Thyroid nodule → scan", "Scan only if TSH is LOW. Normal/high TSH + suspicious nodule → FNA."],
  ["Hyponatremia post-op = 'water shift'", "Water shift = hyperglycemia/mannitol. Post-op + drugs + UNa >40 = SIADH."]
];

LOOKALIKES.push(
  {
    id: "hypercal", system: "endo", title: "Hypercalcemia: read PTH, phos, calcitriol",
    cols: ["Primary HPT", "Tertiary HPT", "PTHrP (malignancy)", "Granulomatous / lymphoma", "Lytic mets / myeloma", "FHH"],
    rows: [
      ["PTH", "↑ / inappropriately normal", "↑↑", "↓", "↓", "↓", "Normal / mild ↑"],
      ["Phosphate", "↓", "↓ (after transplant)", "↓", "↑ / normal", "Normal", "Normal"],
      ["1,25-vit D", "↑", "↑ / normal", "↓ / normal", "↑↑", "↓", "Normal"],
      ["Key clue", "Asymptomatic outpatient, stones", "Years of dialysis → transplant", "SCC lung, renal, breast", "Sarcoid, TB, lymphoma", "Bone pain, anemia, M-spike", "Low urine Ca, family hx"],
      ["Tx", "Parathyroidectomy if indicated", "Subtotal parathyroidectomy", "Fluids → calcitonin → bisphosphonate; treat tumor", "Steroids", "Bisphosphonate, treat cancer", "Nothing"]
    ],
    sep: "Phosphate splits the PTH-suppressed group: low = PTHrP, high/normal = calcitriol (granuloma)."
  },
  {
    id: "hypona", system: "periop", title: "Hyponatremia: SIADH vs hypovolemic vs water shift vs cerebral salt wasting",
    cols: ["SIADH", "Hypovolemic (GI/3rd space)", "Hyperglycemia / mannitol", "Cerebral salt wasting"],
    rows: [
      ["Serum Osm", "↓", "↓", "↑ / normal", "↓"],
      ["Volume", "Euvolemic", "Dry", "Variable", "DRY"],
      ["Urine Na", ">40", "<20", "—", ">40"],
      ["Setting", "Post-op, opioids, SSRIs, SCLC, ventilator", "Vomiting, diarrhea, NG losses, pancreatitis", "DKA/HHS, neurosurgery", "SAH, neurosurgery"],
      ["Tx", "Fluid restriction", "Isotonic saline", "Treat glucose (correct Na)", "Saline + fludrocortisone"]
    ],
    sep: "Same urine as SIADH but DRY = cerebral salt wasting. Glucose high = not true hyponatremia."
  },
  {
    id: "urethra-bladder", system: "trauma", title: "Posterior urethra vs anterior urethra vs bladder (intra vs extra)",
    cols: ["Posterior urethra", "Anterior urethra", "Extraperitoneal bladder", "Intraperitoneal bladder"],
    rows: [
      ["Mechanism", "Pelvic fracture", "Straddle injury", "Pelvic fracture", "Blow to FULL bladder"],
      ["Clues", "Blood at meatus, HIGH-RIDING prostate, can't void", "Butterfly perineal hematoma", "Gross hematuria, normal prostate", "Hematuria, ascites, ↑Cr (urine absorbed)"],
      ["Test", "Retrograde urethrogram", "Retrograde urethrogram", "Retrograde CT cystogram", "Retrograde CT cystogram"],
      ["Tx", "Suprapubic cystostomy, delayed repair", "Suprapubic / primary repair", "Foley 10–14 days", "Surgical repair"]
    ],
    sep: "Urethral signs → RUG before Foley. Intraperitoneal bladder rupture is the one that needs the OR."
  },
  {
    id: "ulcers", system: "vascular", title: "Arterial vs venous vs neuropathic ulcer",
    cols: ["Arterial", "Venous", "Neuropathic"],
    rows: [
      ["Where", "Toes, lateral malleolus, distal", "Medial malleolus (gaiter area)", "Plantar, pressure points (metatarsal heads, heel)"],
      ["Pain", "Painful (worse elevated)", "Mild, aching (better elevated)", "Painless"],
      ["Look", "Punched out, pale base, dry", "Shallow, irregular, exudative, hyperpigmentation", "Callus rim, deep"],
      ["Pulses", "Absent/↓, ABI low", "Normal, edema", "Often NORMAL (diabetic)"],
      ["Tx", "Revascularize", "Compression ± ablation", "Offload, debride, glucose"]
    ],
    sep: "Plantar + painless + pulses present = neuropathic. Read 'plantar' vs 'dorsal' carefully."
  },
  {
    id: "portal", system: "ugi", title: "Budd-Chiari vs splenic vein thrombosis vs cirrhotic portal HTN",
    cols: ["Budd-Chiari", "Splenic vein thrombosis", "Cirrhosis"],
    rows: [
      ["Block", "Hepatic veins (post-hepatic)", "Splenic vein (pre-hepatic, left-sided)", "Sinusoidal"],
      ["Liver", "Big, tender + ascites", "NORMAL", "Small, nodular, ascites"],
      ["Varices", "Esophageal + gastric", "ISOLATED gastric", "Esophageal ± gastric"],
      ["Setting", "Hypercoagulable, PCV, OCPs", "Pancreatitis / pancreatic cancer", "Alcohol, viral hepatitis, NASH"],
      ["Tx", "Anticoagulation → TIPS → transplant", "Splenectomy", "Banding, octreotide, β-blocker, TIPS"]
    ],
    sep: "Gastric varices + normal liver + pancreatitis history = splenic vein thrombosis."
  },
  {
    id: "horner-cn3", system: "trauma", title: "Horner vs CN III palsy vs uncal herniation vs pontine lesion",
    cols: ["Horner", "CN III palsy", "Uncal herniation", "Pontine hemorrhage"],
    rows: [
      ["Pupil", "Small (miosis)", "Dilated", "Ipsilateral dilated, fixed", "Bilateral PINPOINT"],
      ["Lid", "Mild ptosis", "Complete ptosis", "Ptosis", "—"],
      ["Other", "Anhidrosis", "Down and out", "↓LOC, contralateral hemiparesis", "Coma, quadriparesis"],
      ["Classic cause", "Pancoast tumor, carotid dissection, CEA", "PCom aneurysm, diabetes (pupil-sparing)", "Epidural/subdural mass effect", "Hypertensive bleed"]
    ],
    sep: "Small pupil = Horner. Big pupil = CN III. Pinpoint both = pons (or opioids)."
  },
  {
    id: "bcc-scc", system: "endo", title: "BCC vs SCC vs melanoma",
    cols: ["BCC", "SCC", "Melanoma"],
    rows: [
      ["Look", "Pearly, rolled borders, telangiectasia, central ulcer", "Scaly, crusted, hyperkeratotic", "ABCDE, changing pigmented lesion"],
      ["Origin", "Sun-exposed, upper face", "Actinic keratosis, lower lip, chronic wounds/burns (Marjolin)", "Nevi or de novo"],
      ["Spread", "Local only", "Can metastasize (lip, scar)", "Early lymph/blood spread"],
      ["Tx", "Excision / Mohs (face)", "Excision / Mohs", "Excisional biopsy → WLE by depth ± SLNB"]
    ],
    sep: "Both BCC and SCC bleed — use pearly/telangiectasia vs scaly/crusted."
  }
);
// Upgrade the original transfusion table with delayed HTR
(function () {
  var t = LOOKALIKES.find(function (l) { return l.id === "transfusion"; });
  if (t) {
    t.cols.push("Delayed HTR");
    var extra = ["3–10 days", "Anamnestic IgG (Kidd), extravascular", "Hb falls back, mild jaundice, DAT+", "Supportive; antigen-negative blood"];
    t.rows.forEach(function (r, i) { r.push(extra[i]); });
    t.title = "Transfusion reactions (all six)";
    t.sep = "Did the Hb rise? Yes + fever = FNHTR. Hypoxia + no overload = TRALI. Hypoxia + HTN/JVD = TACO. Days later + jaundice = delayed HTR.";
  }
})();

QUESTIONS.push(
  {
    id: "n1", system: "periop", topic: "transfusion2", nbme: "F7 Q1",
    stem: "A 70-year-old woman receives 2 units of PRBCs for symptomatic anemia (Hb 7.6 g/dL). Three hours after the second unit she has a temperature of 38.6°C and chills. BP 136/80, HR 98. She has no back pain or dyspnea; urine is clear yellow. Post-transfusion Hb is 9.5 g/dL. Which is the most likely mechanism?",
    options: [
      { t: "Recipient anti-A antibodies binding donor red cells", why: "AHTR: minutes, hypotension, flank pain, red urine — and the Hb wouldn't rise." },
      { t: "Cytokines released from donor leukocytes during storage", why: "Correct. FNHTR: fever/chills 1–6 h, stable, Hb rose appropriately. Prevent with leukoreduction." },
      { t: "Donor anti-HLA antibodies activating recipient neutrophils", why: "TRALI: hypoxia and bilateral infiltrates within 6 h." },
      { t: "Anamnestic IgG response to a minor red cell antigen", why: "Delayed HTR: 3–10 days later, Hb falls, jaundice." },
      { t: "Bacterial contamination of the unit", why: "Septic reaction: high fever, rigors, HYPOtension, usually platelets (stored warm)." }
    ],
    a: 1, takeaway: "Fever + stable + Hb rose = FNHTR (cytokines)."
  },
  {
    id: "n2", system: "periop", topic: "transfusion2", nbme: "F7 Q2",
    stem: "An 84-year-old man with ischemic cardiomyopathy receives 3 units of PRBCs over 4 hours after a hip fracture repair. Two hours later he is short of breath. BP 172/96, HR 112, RR 28, SpO2 86% on room air, temperature 37.0°C. JVP is elevated and there are bilateral crackles. CXR shows bilateral perihilar opacities and small effusions. Which is the most appropriate next step?",
    options: [
      { t: "IV furosemide", why: "Correct. TACO: volume + elderly cardiac pt + HTN + JVD + no fever → diuresis." },
      { t: "IV piperacillin-tazobactam", why: "Pneumonia: fever, focal consolidation, develops over days." },
      { t: "IV methylprednisolone", why: "No role in TACO; TRALI is supportive." },
      { t: "Continue observation; TRALI resolves in 48–96 h", why: "TRALI: hypotension, normal JVP, no response to diuretics — the opposite of this pt." },
      { t: "IM epinephrine", why: "Anaphylaxis: hypotension, wheeze, angioedema." }
    ],
    a: 0, takeaway: "Hypoxia after transfusion: HTN/JVD = TACO (diurese). Hypotension/no overload = TRALI."
  },
  {
    id: "n3", system: "periop", topic: "transfusion2",
    stem: "A 38-year-old woman with three prior pregnancies received 2 units of crossmatch-compatible PRBCs after a postpartum hemorrhage. On day 6 she has fatigue and scleral icterus. Hb has fallen from 10.1 to 7.9 g/dL. Indirect bilirubin 3.4 mg/dL, LDH elevated, direct antiglobulin test positive. Antibody to which antigen system is most commonly responsible?",
    options: [
      { t: "ABO", why: "ABO mismatch → acute intravascular hemolysis within minutes." },
      { t: "Kidd (Jk)", why: "Correct. Delayed HTR — anamnestic IgG to an antigen whose antibody titer fell below detection (Kidd is notorious for this)." },
      { t: "HLA class I", why: "Platelet refractoriness, FNHTR, TRALI — not hemolysis." },
      { t: "IgA", why: "Anaphylaxis in IgA-deficient pts." },
      { t: "Duffy", why: "Can cause delayed HTR too, but Kidd is the classic exam answer; Duffy is more famous for malaria resistance." }
    ],
    a: 1, takeaway: "Days later + falling Hb + jaundice + DAT+ = delayed HTR (Kidd)."
  },
  {
    id: "n4", system: "endo", topic: "calcium",
    stem: "A 62-year-old man who smokes has 3 weeks of confusion, polyuria, and constipation. Serum calcium 14.2 mg/dL, phosphate 2.1 mg/dL (low), PTH 6 pg/mL (low), 1,25-dihydroxyvitamin D low-normal. CXR shows a central hilar mass. Which is the most likely mechanism?",
    options: [
      { t: "Parathyroid adenoma", why: "PTH would be high." },
      { t: "Increased 1α-hydroxylase activity", why: "Granulomas/lymphoma: calcitriol HIGH, phosphate normal/high." },
      { t: "PTH-related peptide secretion", why: "Correct. Squamous cell lung cancer → PTHrP: ↑Ca, ↓phos, ↓PTH, low/normal calcitriol." },
      { t: "Osteolytic bone metastases", why: "Possible in cancer, but phosphate isn't low and the hilar squamous picture fits PTHrP." },
      { t: "Ectopic ADH secretion", why: "SCLC → SIADH (hyponatremia), not hypercalcemia." }
    ],
    a: 2, takeaway: "↑Ca, ↓phos, ↓PTH = PTHrP."
  },
  {
    id: "n5", system: "endo", topic: "calcium", nbme: "F7 Q45",
    stem: "A 46-year-old woman had a deceased-donor kidney transplant 8 months ago after 9 years of hemodialysis. Graft function is excellent. Serum calcium 11.8 mg/dL, phosphate 2.0 mg/dL, PTH 640 pg/mL. Neck ultrasound shows four enlarged parathyroid glands. Which is the most appropriate management?",
    options: [
      { t: "Cinacalcet indefinitely as sole therapy", why: "Can bridge, but persistent symptomatic tertiary HPT after transplant → surgery." },
      { t: "Subtotal (3½ gland) parathyroidectomy", why: "Correct. Tertiary HPT = autonomous four-gland hyperplasia → subtotal parathyroidectomy (or total + autotransplant)." },
      { t: "Excision of the single largest gland", why: "Single-gland excision is for an adenoma (primary HPT)." },
      { t: "Phosphate binders", why: "For secondary HPT in CKD (high phos). Her phos is low." },
      { t: "Sestamibi scan before deciding", why: "Localization doesn't change a four-gland operation." }
    ],
    a: 1, takeaway: "Years of dialysis → hypercalcemia + very high PTH post-transplant = tertiary HPT → subtotal parathyroidectomy."
  },
  {
    id: "n6", system: "periop", topic: "sodium", nbme: "F7 Q46",
    stem: "A 58-year-old woman is POD 3 after open colectomy. She is on PCA morphine and her home fluoxetine; she was extubated yesterday. She is confused. Na 121 mEq/L, glucose 104 mg/dL, serum Osm 252 mOsm/kg, urine Osm 480 mOsm/kg, urine Na 46 mEq/L. Mucous membranes moist, no edema, BP 128/76. Which is the most likely mechanism?",
    options: [
      { t: "Osmotic shift of water from the intracellular space", why: "Hyperglycemia/mannitol. Glucose is normal; serum Osm is LOW." },
      { t: "Ectopic ADH from a neoplasm", why: "Needs a tumor (SCLC). Here the triggers are post-op, opioids, SSRI, ventilation." },
      { t: "Excess hypothalamic ADH release", why: "Correct. Euvolemic + UOsm >100 + UNa >40 + drug/post-op triggers = SIADH." },
      { t: "Renal sodium loss from diuretic use", why: "No diuretic, and she'd be dry." },
      { t: "Mineralocorticoid deficiency", why: "Adrenal insufficiency: hypotension, hyperkalemia — check if refractory, but the drug triggers explain it." }
    ],
    a: 2, takeaway: "Post-op + opioid/SSRI + euvolemic + UNa >40 = SIADH → fluid restriction."
  },
  {
    id: "n7", system: "trauma", topic: "gutrauma", nbme: "F7 Q38",
    stem: "A 27-year-old man is in a motorcycle crash. BP 118/74 after 1 L crystalloid. Pelvic X-ray shows a pubic rami fracture with symphysis widening. There is blood at the urethral meatus and perineal ecchymosis; the prostate is not palpable on rectal exam. He cannot void. Which is the most appropriate next step?",
    options: [
      { t: "Insert a Foley catheter", why: "Can turn a partial into a complete transection. Never before imaging the urethra." },
      { t: "Retrograde urethrogram", why: "Correct. Meatal blood + high-riding prostate + pelvic fx = posterior urethral injury." },
      { t: "CT cystogram", why: "Needs a catheter in the bladder; image the urethra first." },
      { t: "Intravenous pyelogram", why: "Evaluates kidneys/ureters; not the question." },
      { t: "Immediate open urethral repair", why: "Initial management is suprapubic cystostomy; repair is delayed." }
    ],
    a: 1, takeaway: "High-riding prostate / meatal blood → RUG before Foley."
  },
  {
    id: "n8", system: "ortho", topic: "nerves", nbme: "F7 Q11",
    stem: "A 34-year-old man has a closed midshaft humerus fracture after a fall. He cannot extend his wrist or fingers and has numbness over the dorsum of the hand between the thumb and index finger. Elbow flexion and extension are normal. Which nerve is injured, and where?",
    options: [
      { t: "Posterior interosseous nerve at the radial head", why: "PIN spares wrist extension (ECRL branch above elbow) and has no sensory loss." },
      { t: "Radial nerve in the spiral groove", why: "Correct. Wrist + finger drop + dorsal first web space numbness; triceps spared because its branches leave higher." },
      { t: "Musculocutaneous nerve", why: "Elbow flexion (biceps) weakness + lateral forearm numbness." },
      { t: "Median nerve at the elbow", why: "Thenar weakness, can't flex index finger (benediction), palmar numbness." },
      { t: "Ulnar nerve at the medial epicondyle", why: "Claw hand, intrinsic weakness, 4th–5th finger numbness." }
    ],
    a: 1, takeaway: "No wrist extension = radial nerve ABOVE the elbow (humeral shaft)."
  },
  {
    id: "n9", system: "periop", topic: "pleura", nbme: "F7 Q19",
    stem: "A 54-year-old man is 5 weeks post liver transplant on tacrolimus and prednisone. He has persistent fevers and a right pleural effusion. Three thoracenteses over 2 weeks yielded 900 mL, then 400 mL, then 150 mL despite unchanged effusion size on X-ray. CT shows multiple fluid pockets with thickened enhancing pleura. Which is the most likely diagnosis?",
    options: [
      { t: "Chronic atelectasis", why: "Doesn't cause fever or a recurrent, loculated collection." },
      { t: "Empyema", why: "Correct. Falling yield per tap = loculation; fever + immunosuppression + thickened enhancing pleura ('split pleura')." },
      { t: "Hepatic hydrothorax", why: "Free-flowing transudate; taps drain easily." },
      { t: "Chylothorax", why: "Milky, high triglycerides, after thoracic duct injury." },
      { t: "Malignant effusion", why: "Possible post-transplant (PTLD) but fever + loculation + falling yield = empyema." }
    ],
    a: 1, takeaway: "Falling yield + fever + loculations = empyema → chest tube ± VATS."
  },
  {
    id: "n10", system: "peds", topic: "pedsgi", nbme: "F7 Q28",
    stem: "An 11-month-old boy who had a viral illness last week has episodes of screaming with knees drawn up every 15–20 minutes, with lethargy between them. He passed a stool of blood and mucus. A mass is palpable in the right upper quadrant. He is afebrile with a soft abdomen and no peritoneal signs. Which is the most appropriate next step?",
    options: [
      { t: "Exploratory laparotomy", why: "Only for peritonitis, perforation, shock, or failed enema." },
      { t: "Ultrasound followed by air contrast enema", why: "Correct. US confirms (target sign); enema diagnoses AND reduces. Least invasive that works." },
      { t: "Barium upper GI series", why: "For malrotation (bilious emesis)." },
      { t: "Technetium-99m pertechnetate scan", why: "Meckel diverticulum (painless bleeding in a toddler)." },
      { t: "Stool culture and observation", why: "Untreated intussusception → ischemia/perforation." }
    ],
    a: 1, takeaway: "Intussusception → US → air enema. OR only if peritonitis/perf/failure."
  },
  {
    id: "n11", system: "endo", topic: "endocrine", nbme: "F7 Q44",
    stem: "A 41-year-old woman has a 2-cm firm, irregular nodule in the left thyroid lobe found on exam. TSH is 1.8 μU/mL (normal). Ultrasound shows a solid hypoechoic nodule with microcalcifications. Which is the most appropriate next step?",
    options: [
      { t: "Radioactive iodine uptake scan", why: "Only when TSH is LOW (looking for a hot nodule)." },
      { t: "Ultrasound-guided fine-needle aspiration", why: "Correct. Normal TSH + suspicious nodule ≥1 cm → FNA." },
      { t: "Levothyroxine suppression and repeat US in 6 months", why: "Outdated; doesn't give a tissue dx." },
      { t: "Total thyroidectomy", why: "Not without cytology (Bethesda) first." },
      { t: "Serum thyroglobulin", why: "Used for post-thyroidectomy surveillance, not diagnosis." }
    ],
    a: 1, takeaway: "Thyroid nodule: TSH low → scan; TSH normal/high → US → FNA."
  },
  {
    id: "n12", system: "ugi", topic: "vascmisc", nbme: "F7 Q3",
    stem: "A 49-year-old man with an episode of severe alcohol-related pancreatitis 6 months ago has hematemesis. Endoscopy shows isolated gastric fundal varices; the esophagus is normal. Liver function tests and liver ultrasound are normal; the spleen is enlarged. Which is the most appropriate definitive treatment?",
    options: [
      { t: "TIPS", why: "Treats intrahepatic portal hypertension; the problem here is a pre-hepatic splenic vein block." },
      { t: "Splenectomy", why: "Correct. Splenic vein thrombosis → left-sided portal HTN → splenectomy removes the inflow to the short gastrics." },
      { t: "Endoscopic band ligation", why: "Used for esophageal varices; gastric varices band poorly, and it doesn't fix the cause." },
      { t: "Liver transplantation", why: "The liver is normal." },
      { t: "Propranolol", why: "Prophylaxis for cirrhotic varices; not definitive here." }
    ],
    a: 1, takeaway: "Pancreatitis + isolated gastric varices + normal liver = splenic vein thrombosis → splenectomy."
  },
  {
    id: "n13", system: "vascular", topic: "vascmisc", nbme: "F7 Q16",
    stem: "A 63-year-old woman is on day 9 of IV antibiotics for pneumonia. She has fever 39°C and WBC 18,000. At a peripheral IV site removed 3 days ago, there is erythema and a firm, tender cord along the cephalic vein; pressure expresses pus. Blood cultures grow S. aureus despite appropriate antibiotics. Which is the most appropriate next step?",
    options: [
      { t: "Change to a broader antibiotic", why: "Antibiotics can't sterilize a thrombosed, infected vein." },
      { t: "Excision of the involved vein", why: "Correct. Suppurative thrombophlebitis: the vein is the abscess." },
      { t: "Warm compresses and elevation", why: "Fine for sterile superficial phlebitis, not with pus and bacteremia." },
      { t: "Systemic anticoagulation", why: "Doesn't drain the infected focus." },
      { t: "Incision and drainage at the old IV site only", why: "The whole infected segment needs excision." }
    ],
    a: 1, takeaway: "Pus + cord + persistent bacteremia = suppurative thrombophlebitis → excise the vein."
  },
  {
    id: "n14", system: "vascular", topic: "vascmisc", nbme: "F7 Q43",
    stem: "A 58-year-old man with type 2 diabetes has a painless ulcer on the plantar surface under the first metatarsal head with a thick callus rim. Dorsalis pedis and posterior tibial pulses are 2+. He cannot feel a monofilament on either foot. Probe-to-bone is negative. Which is the most appropriate management?",
    options: [
      { t: "Angiography and revascularization", why: "Pulses are normal — this isn't arterial." },
      { t: "Debridement and total-contact cast offloading", why: "Correct. Neuropathic ulcer → offload pressure, debride callus, control glucose." },
      { t: "Multilayer compression bandaging", why: "Venous ulcer treatment (medial malleolus)." },
      { t: "Transmetatarsal amputation", why: "No osteomyelitis/gangrene." },
      { t: "Topical antibiotic only", why: "Doesn't address pressure — it won't heal." }
    ],
    a: 1, takeaway: "Plantar + painless + pulses present = neuropathic → offload."
  },
  {
    id: "n15", system: "peds", topic: "nec", nbme: "F7 Q30",
    stem: "A 10-day-old boy born at 29 weeks and fed formula develops feeding intolerance, abdominal distension, and bloody stools. He has temperature instability and apneic episodes; platelets 62,000. AXR shows bubbly lucencies in the bowel wall; there is no free air. Which is the most appropriate next step?",
    options: [
      { t: "Laparotomy with bowel resection", why: "Surgery is for free air (perforation) or deterioration despite medical tx." },
      { t: "Bowel rest, NG decompression, and IV broad-spectrum antibiotics", why: "Correct. Medical management of NEC with pneumatosis but no perforation." },
      { t: "Rectal suction biopsy", why: "Hirschsprung workup (term baby, delayed meconium)." },
      { t: "Upper GI contrast series", why: "For bilious emesis/malrotation." },
      { t: "Gastrografin enema", why: "Meconium ileus (cystic fibrosis); contraindicated in NEC." }
    ],
    a: 1, takeaway: "NEC: pneumatosis → NPO/NG/abx. Free air → OR."
  },
  {
    id: "n16", system: "periop", topic: "postoplung", nbme: "F7 Q18",
    stem: "A 66-year-old man is POD 6 after abdominoperineal resection for rectal cancer. While walking to the bathroom for the first time, he becomes acutely short of breath and anxious. HR 132, RR 32, BP 118/72, SpO2 88%, temperature 37.2°C. Lungs are clear. Both calves are nontender without swelling. Which is the most likely diagnosis?",
    options: [
      { t: "Atelectasis", why: "POD 1–2, low-grade fever, decreased basal breath sounds." },
      { t: "Pneumonia", why: "Fever, crackles, productive cough." },
      { t: "Pulmonary embolism", why: "Correct. POD 5–10 + cancer + pelvic surgery + sudden on first ambulation + clear lungs. Pelvic-vein clots leave the legs normal." },
      { t: "Myocardial infarction", why: "Possible but nothing points to it — no chest pain or ECG changes given." },
      { t: "Anastomotic leak", why: "APR has no anastomosis (end colostomy)." }
    ],
    a: 2, takeaway: "Normal legs don't rule out PE after pelvic surgery."
  },
  {
    id: "n17", system: "periop", topic: "postoplung", nbme: "F1 Q25",
    stem: "A 41-year-old man (BMI 52) with OSA is 10 hours after laparoscopic Roux-en-Y gastric bypass. He is on a morphine PCA and is difficult to arouse. RR 8, SpO2 89% on 4 L nasal cannula, BP 150/88. Pupils are 1 mm. ABG: pH 7.24, PaCO2 64. Which is the most appropriate next step?",
    options: [
      { t: "Increase oxygen to a non-rebreather mask", why: "More O2 doesn't fix hypoventilation — CO2 keeps rising." },
      { t: "Stop the PCA and give IV naloxone", why: "Correct. Opioid-induced hypoventilation (low RR, pinpoint pupils, hypercapnia). Then CPAP for OSA." },
      { t: "Immediate reintubation", why: "If naloxone fails or airway unprotected — try the reversible cause first." },
      { t: "Nebulized albuterol", why: "No bronchospasm." },
      { t: "CT pulmonary angiography", why: "PE causes tachypnea and hypocapnia, not RR 8 with CO2 64." }
    ],
    a: 1, takeaway: "Low RR + high CO2 + pinpoint pupils post-op = opioids → naloxone."
  },
  {
    id: "n18", system: "trauma", topic: "postoplung", nbme: "F1 Q23",
    stem: "A 24-year-old man has bilateral femoral shaft fractures from a car crash, placed in traction awaiting fixation. 40 hours later he becomes confused and tachypneic. SpO2 84%. There are petechiae over the axillae and conjunctivae. Platelets 140,000. CXR shows diffuse bilateral infiltrates. Which measure would most likely have prevented this?",
    options: [
      { t: "Prophylactic enoxaparin", why: "Prevents DVT/PE, not fat embolism." },
      { t: "Early operative fixation of the fractures", why: "Correct. Fat embolism syndrome; early stabilization reduces it." },
      { t: "Prophylactic corticosteroids", why: "Studied, not standard." },
      { t: "IVC filter", why: "Blocks thrombi, not fat microemboli." },
      { t: "Restrictive transfusion strategy", why: "Unrelated." }
    ],
    a: 1, takeaway: "Long-bone fx + 1–3 days + hypoxia, confusion, petechiae = fat embolism. Prevent with early fixation."
  },
  {
    id: "n19", system: "trauma", topic: "headtrauma", nbme: "F7 Q49",
    stem: "A 30-year-old man has a severe traumatic brain injury. Off sedation for 48 hours with normal temperature and electrolytes, he has no brainstem reflexes, but an apnea test cannot be completed because of hypoxemia. Which test best confirms brain death?",
    options: [
      { t: "Noncontrast head CT", why: "Shows the injury, not the absence of brain function." },
      { t: "MRI brain with diffusion imaging", why: "Same — structure, not function/flow." },
      { t: "Cerebral blood flow study (nuclear perfusion scan)", why: "Correct. Ancillary test when the clinical exam/apnea test can't be completed — no intracranial flow ('hollow skull')." },
      { t: "Lumbar puncture", why: "Irrelevant and dangerous with raised ICP." },
      { t: "Serum neuron-specific enolase", why: "Prognostic marker after cardiac arrest, not a brain death test." }
    ],
    a: 2, takeaway: "Brain death = clinical exam + apnea test; ancillary = cerebral blood flow study (or EEG)."
  },
  {
    id: "n20", system: "vascular", topic: "vascmisc", nbme: "F1 Q15",
    stem: "A 28-year-old woman has BP 186/118 on two visits despite 3 drugs. There is an epigastric bruit and a right carotid bruit. Creatinine rises after starting lisinopril. CTA shows a 'string of beads' appearance of the mid right renal artery. Which is the most appropriate treatment?",
    options: [
      { t: "Renal artery bypass", why: "Reserved for failed angioplasty/complex lesions." },
      { t: "Percutaneous transluminal angioplasty without stenting", why: "Correct. FMD responds well to balloon angioplasty alone." },
      { t: "Angioplasty with stent placement", why: "Stents are for atherosclerotic ostial lesions; FMD usually doesn't need one." },
      { t: "Nephrectomy", why: "Last resort for a non-functioning kidney." },
      { t: "Increase ACE inhibitor dose", why: "Rising creatinine on ACEi = renovascular disease; don't push it." }
    ],
    a: 1, takeaway: "Young woman + renovascular HTN + beads (± carotid) = FMD → angioplasty."
  },
  {
    id: "n21", system: "uro", topic: "ethics", nbme: "F1 Q50",
    stem: "An 18-year-old man with decision-making capacity has a symptomatic reducible inguinal hernia. After discussing risks and benefits, he declines repair because he is starting a new job. His parents insist the surgeon schedule the operation. Which is the most appropriate action?",
    options: [
      { t: "Schedule the repair at the parents' request", why: "He's a competent adult; parents have no authority." },
      { t: "Respect his decision, explain warning signs of incarceration, and arrange follow-up", why: "Correct. Competent adult refusal of elective surgery is final." },
      { t: "Obtain a court order", why: "For incapacitated pts/emergencies in minors, not this." },
      { t: "Request a psychiatric evaluation of capacity", why: "Nothing suggests he lacks capacity; disagreement isn't incapacity." },
      { t: "Ask the ethics committee to decide", why: "Not needed." }
    ],
    a: 1, takeaway: "Competent adult + elective + refusal = respect it."
  },
  {
    id: "n22", system: "ugi", topic: "achalasia", nbme: "F7 Q27",
    stem: "A 76-year-old man has 1 year of dysphagia, regurgitation of undigested food eaten hours earlier, halitosis, gurgling in the neck, and nocturnal cough. Which is the most appropriate initial diagnostic study?",
    options: [
      { t: "Upper endoscopy", why: "Blind passage risks perforating the pouch; done carefully after contrast imaging if needed." },
      { t: "Barium swallow", why: "Correct. Zenker diverticulum — posterior pouch above the cricopharyngeus (Killian triangle)." },
      { t: "Esophageal manometry", why: "Achalasia/DES workup." },
      { t: "CT neck", why: "Not first-line." },
      { t: "24-hour pH monitoring", why: "GERD." }
    ],
    a: 1, takeaway: "Zenker: barium swallow; tx cricopharyngeal myotomy ± diverticulectomy/endoscopic stapling."
  }
);
