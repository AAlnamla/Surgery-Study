// Pack 2: fills the gaps your UWorld breakdown showed (ortho 44%, nervous system 44%, pulm/crit care 45%,
// ENT 45%, renal/lytes 50%) plus classic shelf areas the first packs skipped (transplant, pre-op, liver, colorectal ca).

SYSTEMS.push({ id: "chest", name: "Thoracic & Neck" });

GUIDE.push(
  {
    id: "fractures", system: "ortho", title: "Adult fractures & dislocations", ch: "de Virgilio ch 30–33 · your UWorld ortho 44%",
    one: "Name the injury, then name the structure at risk. The exam asks for the nerve or the artery, not the bone.",
    mech: [
      "Anterior shoulder dislocation (abduction + external rotation): arm held abducted and externally rotated; axillary nerve (deltoid, lateral shoulder patch) and axillary artery at risk. Posterior (seizure, electrocution): arm adducted and internally rotated, can't externally rotate, and the AP film can look normal.",
      "Hip: the femoral neck is intracapsular and its blood supply (medial circumflex femoral) runs backward along the neck, so a displaced fracture → AVN and nonunion → replace the head. Intertrochanteric fractures are extracapsular with good blood supply → fix them.",
      "Knee dislocation tears the popliteal artery, which is tethered above and below the joint, even when the knee has reduced by itself and pulses are back.",
      "A femoral shaft fracture can hide 1–1.5 L of blood and is the classic source of fat embolism."
    ],
    ladder: [
      { step: "Any deformity: neurovascular exam → reduce and splint → re-examine → X-ray in 2 views with the joint above and below", if: "Pulseless deformed limb → reduce first, image after." },
      { step: "Shoulder dislocation → closed reduction; check the axillary nerve before and after", if: "Recurrent in a young athlete → surgical (Bankart) repair." },
      { step: "Displaced femoral neck fracture in the elderly → hemiarthroplasty or total hip", if: "Nondisplaced or young patient → screws. Intertrochanteric → sliding hip screw or nail. Operate within 24–48 h; give DVT prophylaxis." },
      { step: "Knee dislocation → reduce → ABI", if: "ABI <0.9 or asymmetric pulses → CT angiography. Hard signs (no pulse, expanding hematoma, bruit) → OR." },
      { step: "Femoral shaft → early intramedullary nail (within 24 h)", if: "Traction splint until then." },
      { step: "Snuffbox tenderness with a normal film → thumb spica, repeat X-ray in 10–14 days or MRI", if: "" }
    ],
    traps: [
      "Hip FRACTURE: leg short and EXTERNALLY rotated. Posterior hip DISLOCATION: short, INTERNALLY rotated, adducted (sciatic nerve).",
      "Posterior shoulder dislocation after a seizure is the classic missed injury. Ask for an axillary or scapular Y view.",
      "Pulses that return after a knee dislocation reduces don't clear the popliteal artery. An intimal tear clots later.",
      "Fall on an outstretched hand: Colles (dorsal displacement, older women → check bone density), scaphoid (snuffbox), and in children supracondylar humerus.",
      "Midshaft humerus → radial nerve. Fibular neck → common peroneal (foot drop). Lunate dislocation → median nerve."
    ],
    pearls: [
      "Achilles rupture: a 'pop', then no plantarflexion when you squeeze the calf (Thompson test). Fluoroquinolones and steroids predispose.",
      "Clavicle: middle third, sling for most. Check for pneumothorax and brachial plexus injury.",
      "Fifth metacarpal neck fracture with a tooth wound = fight bite → operative washout + ampicillin-sulbactam."
    ],
    checks: [
      { q: "72F fell. Right leg short and externally rotated. X-ray: displaced femoral neck fracture. Which operation, and why?", a: "Hemiarthroplasty (or total hip). A displaced intracapsular fracture cuts the retrograde blood supply, so fixing it risks AVN and nonunion." },
      { q: "Knee dislocation reduced in the field, pulses palpable, ABI 0.8. Next?", a: "CT angiography. ABI below 0.9 means a possible popliteal intimal injury." }
    ]
  },
  {
    id: "pedsbone", system: "ortho", title: "Children's fractures & bone tumors", ch: "de Virgilio ch 31–32",
    one: "Where the lesion sits in the bone names the tumor: epiphysis = giant cell, metaphysis = osteosarcoma, diaphysis = Ewing.",
    mech: [
      "In children the growth plate is weaker than the ligaments → Salter-Harris fractures. I: through the physis. II: physis + metaphysis (most common). III: physis + epiphysis (into the joint). IV: through all three. V: crush. III and IV cross the joint surface and the growing layer → need exact reduction, often open.",
      "Nursemaid's elbow: a pull on a pronated arm slips the annular ligament over the radial head (age 2–5).",
      "Osteosarcoma makes bone: metaphysis of the distal femur or proximal tibia, teenagers, sunburst pattern and Codman triangle. Ewing sarcoma: small round blue cells, t(11;22), diaphysis, onion-skin periosteum, with fever and a high ESR so it mimics osteomyelitis."
    ],
    ladder: [
      { step: "Nursemaid's elbow (classic story, no swelling) → reduce without an X-ray: hyperpronation, or supination with flexion", if: "Swelling, point tenderness or a fall → X-ray first." },
      { step: "Supracondylar humerus fracture → check the radial pulse and the anterior interosseous nerve (OK sign) → urgent reduction and pinning if displaced", if: "Pulseless white hand → emergency reduction or exploration. Watch for compartment syndrome (Volkmann contracture)." },
      { step: "Suspected bone tumor: X-ray → MRI of the whole bone → biopsy placed along the future resection incision → chest CT", if: "Osteosarcoma and Ewing: chemotherapy first, then limb-sparing resection." },
      { step: "Hip dysplasia: Ortolani/Barlow in the newborn → ultrasound (under 4–6 months) → Pavlik harness", if: "Risk: breech, female, family history, first-born." },
      { step: "Fractures that don't fit the story → skeletal survey and report", if: "Posterior rib fractures, metaphyseal corner fractures, fractures of different ages, spiral femur fracture in a child who can't walk." }
    ],
    traps: [
      "Night pain relieved by NSAIDs + a small lucent nidus = osteoid osteoma (benign).",
      "Giant cell tumor: age 20–40, epiphysis around the knee, 'soap bubble'. Benign but locally aggressive.",
      "Ewing looks like osteomyelitis (fever, high ESR and WBC). The biopsy decides.",
      "Greenstick and buckle fractures are incomplete → cast only.",
      "Clubfoot → serial casting from birth (Ponseti); surgery only if that fails."
    ],
    pearls: [
      "Osteochondroma: the most common benign bone tumor, a stalk growing away from the joint.",
      "A pathologic fracture through a lytic lesion in an adult over 40 = metastasis or myeloma until proven otherwise."
    ],
    checks: [
      { q: "15M, knee pain for 2 months. X-ray of the distal femur: sclerotic lesion with a sunburst pattern and lifted periosteum. Diagnosis, and the first treatment after biopsy and staging?", a: "Osteosarcoma. Chemotherapy first, then limb-sparing resection." },
      { q: "3F, swung by the arms; now holds the arm pronated and slightly flexed and won't use it. No swelling. Next?", a: "Reduce it (hyperpronation, or supination with flexion). No X-ray needed." }
    ]
  },
  {
    id: "spine", system: "ortho", title: "Back pain, cord compression & cauda equina", ch: "de Virgilio ch 28–29 · your UWorld nervous system 44%",
    one: "Back pain plus a neurologic deficit, urinary retention, fever or a cancer history = MRI now, not NSAIDs.",
    mech: [
      "A disc herniates to the side and back, so it hits the root passing down to the next level: L4–5 disc → L5 root; L5–S1 disc → S1 root. L4: knee jerk, quadriceps. L5: lifting the foot and big toe (foot drop), no reflex. S1: ankle jerk, pushing the foot down.",
      "Cauda equina: a large central herniation or tumor squeezes the lumbosacral roots → lower motor neuron picture: saddle numbness, urinary retention with overflow, loose anal tone, weakness in both legs, absent reflexes.",
      "Epidural abscess: Staph aureus through the blood (injection drug use, diabetes, recent spinal procedure) → fever and focal back pain → then cord signs.",
      "Spinal stenosis: extension narrows the canal → leg pain on walking that eases when leaning forward (shopping cart, uphill, cycling). Pulses are normal."
    ],
    ladder: [
      { step: "Mechanical low back pain, no red flags, under 4–6 weeks → NSAIDs, stay active, no imaging", if: "" },
      { step: "Sciatica without weakness → 6 weeks of conservative care → MRI → steroid injection or discectomy if it persists", if: "Progressive weakness → MRI early." },
      { step: "Cauda equina or cord compression → emergency MRI → surgical decompression", if: "" },
      { step: "Known or suspected cancer + new back pain + neurologic signs → IV dexamethasone FIRST → MRI of the whole spine → radiation and/or surgery", if: "The steroid doesn't wait for the scan." },
      { step: "Fever + back pain + a risk factor → ESR/CRP and blood cultures → MRI with gadolinium → IV antibiotics, plus surgical drainage if there's a deficit", if: "" }
    ],
    traps: [
      "Urinary retention after back pain is not 'the prostate'. Check perineal sensation and anal tone.",
      "Vascular claudication eases on standing still and has weak pulses. Neurogenic claudication needs sitting or bending forward and has normal pulses.",
      "Elderly + osteoporosis + sudden focal pain after a minor strain = vertebral compression fracture.",
      "Young man, morning stiffness over 30 minutes that improves with exercise = ankylosing spondylitis, not a disc."
    ],
    pearls: [
      "Conus medullaris lesions (L1–2) lose bladder and bowel early with mixed upper and lower motor neuron signs, usually symmetric.",
      "Straight leg raise reproduces L5/S1 pain; a crossed straight leg raise is more specific."
    ],
    checks: [
      { q: "Foot drop with numbness over the top of the foot and the first web space; ankle jerk intact. Which root, which disc?", a: "L5 root, from an L4–L5 disc." },
      { q: "Breast cancer history, 2 weeks of mid-back pain, now leg weakness and brisk reflexes. First step?", a: "IV dexamethasone, then an emergency MRI of the spine." }
    ]
  },
  {
    id: "shock", system: "periop", title: "Shock, sepsis & the ventilator", ch: "de Virgilio ch 1 · your UWorld pulm/crit care 45%, 7% left blank",
    one: "Three numbers sort every shock: filling pressure, cardiac output, vascular resistance.",
    mech: [
      "Hypovolemic: empty tank → low CVP and wedge, low output, high resistance (cold, clamped down). Cardiogenic: the pump fails → HIGH wedge, low output, high resistance. Obstructive (tamponade, tension pneumothorax, massive PE): high CVP, low output.",
      "Septic (early): vessels dilate → LOW resistance, HIGH output, warm skin, and high mixed venous oxygen because tissues can't extract it. Neurogenic: sympathetic tone is lost → low resistance with a SLOW heart, warm and dry.",
      "ARDS: inflammatory capillary leak → lung edema that isn't from the heart, stiff lungs, shunting. Defined by PaO2/FiO2 under 300, infiltrates on both sides, within a week of an insult."
    ],
    ladder: [
      { step: "Sepsis: lactate and blood cultures → broad antibiotics within 1 hour → 30 mL/kg crystalloid", if: "Antibiotics don't wait for imaging." },
      { step: "Mean pressure still under 65 → norepinephrine", if: "Then vasopressin, then hydrocortisone if still refractory." },
      { step: "SOURCE CONTROL: drain the abscess, debride, pull the line, resect the dead bowel", if: "This is the surgical answer. Antibiotics don't fix a collection." },
      { step: "ARDS ventilation: tidal volume 6 mL/kg of IDEAL body weight, plateau pressure ≤30, raise PEEP for oxygenation", if: "Severe (ratio under 150) → prone positioning." },
      { step: "Ventilator problems: low oxygen → raise FiO2 or PEEP. High CO2 → raise the rate or tidal volume", if: "FiO2 above 60% for long is toxic, so use PEEP." }
    ],
    traps: [
      "Sudden high peak pressure + hypotension on the ventilator → tension pneumothorax → needle, then chest tube. (Other causes: mucus plug, tube down the right mainstem.)",
      "Hypotension right after intubation or a PEEP increase in a dry patient = less venous return → give fluid.",
      "Warm shock with a slow heart after spine trauma = neurogenic, but rule out bleeding first.",
      "JVD + clear lungs + hypotension after an inferior MI or chest trauma → right ventricular infarct or tamponade: give fluid, not diuretics or nitrates."
    ],
    pearls: [
      "Mixed venous oxygen is high in septic shock and low in every other kind.",
      "Ventilator pneumonia: new infiltrate with fever or pus 48 h or more after intubation → culture, cover MRSA and Pseudomonas."
    ],
    checks: [
      { q: "CVP 2, output low, resistance high. Which shock, and the fix?", a: "Hypovolemic. Volume or blood, and stop the bleeding." },
      { q: "ARDS, ideal weight 70 kg, tidal volume 700 mL, plateau pressure 36. What do you change?", a: "Drop tidal volume to about 6 mL/kg (around 420 mL) and keep the plateau at 30 or less, accepting a higher CO2." }
    ]
  },
  {
    id: "acidbase", system: "periop", title: "Fluids, potassium & acid–base at the bedside", ch: "de Virgilio ch 40 · your UWorld renal/lytes 50%",
    one: "Ask what fluid was lost. From the stomach: acid and chloride gone → alkalosis. From below the pylorus: bicarbonate gone → acidosis.",
    mech: [
      "Vomiting or NG suction: HCl is lost → metabolic alkalosis. Volume loss → aldosterone → the kidney keeps sodium and wastes potassium and acid → low potassium and acidic urine despite alkalosis. Urine chloride under 20 means saline will fix it.",
      "Diarrhea, ileostomy, pancreatic or biliary fistula: bicarbonate is lost → normal-gap (high chloride) metabolic acidosis with low potassium.",
      "Shock, dead bowel, sepsis → lactic acidosis (high gap). Large volumes of normal saline → high-chloride normal-gap acidosis.",
      "Urine diverted through bowel (ileal conduit, ureterosigmoidostomy): the bowel absorbs chloride and secretes bicarbonate → high-chloride acidosis."
    ],
    ladder: [
      { step: "Vomiting alkalosis → normal saline with potassium chloride", if: "It restores volume, chloride and potassium; the kidney then dumps the bicarbonate." },
      { step: "Replace like with like: gastric losses → saline + KCl. Bile, pancreas, small bowel → lactated Ringer's (± bicarbonate)", if: "" },
      { step: "High potassium with ECG changes → IV calcium gluconate first", if: "Then shift it: insulin with glucose, albuterol, bicarbonate. Then remove it: diuretic, binder, dialysis." },
      { step: "Low potassium that won't correct → check and replace magnesium", if: "" },
      { step: "Maintenance: 4-2-1 rule; D5 half-normal saline + 20 mEq KCl once urinating", if: "Resuscitation is always isotonic (LR or saline), never D5W." }
    ],
    traps: [
      "Massive transfusion: citrate binds calcium → low calcium (tingling, long QT, hypotension) → IV calcium. Also high potassium and hypothermia.",
      "Tingling after thyroid or parathyroid surgery → low calcium → calcium ± calcitriol.",
      "Correcting sodium too fast: low → brain demyelination; high → brain edema.",
      "High-gap acidosis after surgery with pain out of proportion → lactate from ischemic bowel, not 'dehydration'."
    ],
    pearls: [
      "Winter's formula: expected PCO2 = 1.5 × bicarbonate + 8 (± 2). If the PCO2 is higher, the patient is also tiring out.",
      "Diabetes insipidus after head trauma or neurosurgery: large dilute urine with a rising sodium → desmopressin."
    ],
    checks: [
      { q: "4 days of NG suction: pH 7.52, bicarbonate 38, potassium 2.9, urine pH 5. Why is the urine acidic?", a: "Volume depletion drives aldosterone: sodium is reabsorbed in exchange for potassium and, once potassium is low, for acid. Fix with saline and KCl." },
      { q: "High-output pancreatic fistula. Which acid–base disorder, and which fluid?", a: "Normal-gap metabolic acidosis from bicarbonate loss. Lactated Ringer's ± bicarbonate, with potassium." }
    ]
  },
  {
    id: "transplant", system: "periop", title: "Transplant: rejection & complications", ch: "your NBME #1 Q1",
    one: "Timing suggests the type, but the graft decides: tender with a rising creatinine = acute rejection at ANY time.",
    mech: [
      "Hyperacute (minutes to hours): antibodies already present against ABO or HLA → complement and clotting → the graft turns mottled on the table. Prevented by crossmatch. Treatment: remove it.",
      "Acute (weeks to months, or years later after missed doses): recipient T cells against donor MHC → tender graft, fever, rising creatinine or liver enzymes. Biopsy: lymphocytes in the tubules and vessel walls. Reversible → pulse steroids.",
      "Chronic (months to years): slow immune injury → thickened vessel intima, fibrosis, atrophy. Painless gradual decline. Not reversible.",
      "Cyclosporine and tacrolimus constrict the kidney's afferent arteriole → kidney toxicity that looks like rejection."
    ],
    ladder: [
      { step: "Rising creatinine after kidney transplant → drug level + ultrasound with Doppler", if: "Looks for obstruction, a fluid collection (lymph or urine), or a clotted renal artery or vein." },
      { step: "→ biopsy", if: "Separates rejection from drug toxicity, recurrent disease and BK virus." },
      { step: "Acute rejection → IV pulse steroids", if: "Drug toxicity → lower the dose." },
      { step: "Fever after transplant, by time: under 1 month = surgical and hospital infections; 1–6 months = opportunistic (CMV, Pneumocystis, fungi); after 6 months = community infections", if: "CMV: fever, low white count, colitis, pneumonitis or hepatitis → ganciclovir." }
    ],
    traps: [
      "NBME #1 Q1: you chose chronic rejection because of '3 years', but the graft was TENDER. Chronic rejection is painless. Late acute rejection usually means missed doses.",
      "Cyclosporine: kidney toxicity, hypertension, gum overgrowth, hair growth, tremor. Tacrolimus: kidney and nerve toxicity, diabetes.",
      "Lymphoma after transplant is driven by EBV → reduce immunosuppression ± rituximab.",
      "Skin squamous cell carcinoma is the most common cancer after transplant."
    ],
    pearls: [
      "No urine right after a kidney transplant: check the catheter → Doppler ultrasound (no arterial flow → back to the OR).",
      "Graft-versus-host disease (bone marrow, liver): donor T cells attack skin (rash), gut (diarrhea) and liver (jaundice)."
    ],
    checks: [
      { q: "3 years after kidney transplant, stopped tacrolimus 2 weeks ago. Graft tender, creatinine 1.2 → 2.6. Type of rejection and treatment?", a: "Acute cellular rejection. Biopsy to confirm, pulse IV steroids, restart immunosuppression." },
      { q: "The kidney turns blue and mottled minutes after the clamps come off. Mechanism?", a: "Hyperacute rejection from preformed antibodies (ABO or HLA). Remove the graft." }
    ]
  },
  {
    id: "preop", system: "periop", title: "Pre-op risk & which drugs to stop", ch: "de Virgilio periop chapters",
    one: "Elective surgery waits for an unstable heart. Emergency surgery waits for nothing.",
    mech: [
      "Surgical stress means catecholamines, a fast heart, fluid shifts and thicker blood → demand ischemia and plaque rupture in the first 2–3 days after the operation.",
      "Heart conditions that postpone ELECTIVE surgery: recent MI (wait at least 60 days), unstable angina, decompensated heart failure, severe aortic stenosis, significant arrhythmia.",
      "Stopping smoking 4–8 weeks ahead lowers lung and wound complications."
    ],
    ladder: [
      { step: "Emergency → operate and optimize on the way", if: "" },
      { step: "Active heart condition → treat it first and delay the elective case", if: "" },
      { step: "No active condition → exercise capacity: can climb a flight of stairs (4 METs) → proceed without testing", if: "Poor or unknown capacity + high-risk surgery + a result that would change the plan → stress test." },
      { step: "CONTINUE: beta-blocker, statin, aspirin (most cases, and always with stents)", if: "Never start a high-dose beta-blocker on the morning of surgery." },
      { step: "HOLD: warfarin 5 days (bridge with heparin only for a mechanical mitral valve, recent clot or very high-risk AF); DOAC 2–3 days; clopidogrel 5–7 days; metformin on the day; ACE inhibitor that morning; SGLT2 inhibitor 3 days", if: "Recent coronary stent on two antiplatelets → postpone elective surgery (bare metal 30 days, drug-eluting 6 months)." },
      { step: "Chronic steroids → stress-dose hydrocortisone. Insulin: reduce the basal dose, hold short-acting while fasting", if: "" }
    ],
    traps: [
      "Decompensated heart failure (JVD) is the worst cardiac predictor. Fix it before elective surgery.",
      "Cirrhosis: Child-Pugh C is prohibitive for elective surgery. Correct clotting and control ascites first.",
      "Malnutrition (albumin under 3, more than 10% weight loss) → 7–10 days of feeding before major elective surgery, through the gut if it works.",
      "Antibiotic prophylaxis: within 60 minutes before the incision (cefazolin; add anaerobic cover for colorectal); stop within 24 h."
    ],
    pearls: [
      "DVT prevention: walking early ± compression for low risk; heparin or LMWH for moderate and high risk (cancer, orthopedic, prior clot).",
      "Emergency surgery on warfarin → 4-factor prothrombin complex concentrate + IV vitamin K."
    ],
    checks: [
      { q: "Elective hernia repair; drug-eluting stent 2 months ago, on aspirin and clopidogrel. Plan?", a: "Postpone until at least 6 months after the stent. Stopping the antiplatelets early risks stent thrombosis." },
      { q: "68M for elective colectomy, climbs 2 flights of stairs without symptoms, stable coronary disease. Cardiac testing?", a: "None. His capacity is above 4 METs, so proceed." }
    ]
  },
  {
    id: "neck", system: "chest", title: "Neck masses & ENT emergencies", ch: "your UWorld ENT 45%",
    one: "Adult with a lateral neck mass for more than 2 weeks = cancer until proven otherwise → examine the upper airway, then needle it. Never cut it out first.",
    mech: [
      "Head and neck squamous cancer (tobacco, alcohol, HPV-16 in the oropharynx) drains to neck nodes, and the node is often the first sign. An open biopsy seeds the neck and spoils the later neck dissection.",
      "Congenital: thyroglossal duct cyst = MIDLINE and rises when the tongue sticks out (attached to the hyoid). Branchial cleft cyst = LATERAL, front edge of the sternocleidomastoid, swells after a cold. Cystic hygroma = posterior triangle, lets light through (Turner syndrome).",
      "Posterior nosebleeds come from the sphenopalatine artery (older, hypertensive, blood down the throat). Anterior ones come from Kiesselbach's plexus (children, nose-picking)."
    ],
    ladder: [
      { step: "Adult neck mass: full head and neck exam with flexible laryngoscopy → fine-needle aspiration → CT of the neck", if: "Needle shows squamous cancer and no primary is seen → endoscopy under anesthesia with directed biopsies." },
      { step: "Thyroglossal duct cyst → confirm a normal thyroid by ultrasound → Sistrunk operation (cyst, tract and the middle of the hyoid)", if: "" },
      { step: "Nosebleed: lean forward, pinch 10–15 minutes with oxymetazoline → cautery → anterior packing", if: "Posterior → posterior pack or balloon and admit → embolization or artery ligation." },
      { step: "Peritonsillar abscess (can't open the mouth, muffled voice, uvula pushed aside) → needle aspiration or incision + antibiotics", if: "" },
      { step: "Ludwig angina, epiglottitis, retropharyngeal abscess → airway first (in the OR if needed), then IV antibiotics ± drainage", if: "Don't lay them flat or examine the throat in the ED." }
    ],
    traps: [
      "Parotid mass with facial nerve weakness = malignant. A slow painless mass = pleomorphic adenoma → superficial parotidectomy (shelling it out lets it recur).",
      "Teenage boy with repeated nosebleeds and a blocked nose = juvenile nasopharyngeal angiofibroma. Don't biopsy it in clinic.",
      "One-sided middle ear fluid in an adult = a nasopharyngeal mass blocking the eustachian tube.",
      "Hoarseness for more than 2–3 weeks in a smoker → laryngoscopy."
    ],
    pearls: [
      "Left supraclavicular node (Virchow) → look below the clavicle: stomach, lung, pancreas.",
      "Malignant otitis externa: elderly diabetic, granulation tissue in the canal, Pseudomonas → IV antipseudomonal antibiotic."
    ],
    checks: [
      { q: "55M smoker, firm 3-cm upper neck node for 6 weeks, normal mouth exam. First test after the exam and laryngoscopy?", a: "Fine-needle aspiration of the node, not an excisional biopsy." },
      { q: "Why is the middle of the hyoid removed in a Sistrunk operation?", a: "The thyroglossal tract runs through or behind it. Leaving it causes recurrence." }
    ]
  },
  {
    id: "lung", system: "chest", title: "Lung nodule, lung cancer & pneumothorax", ch: "de Virgilio thoracic chapters",
    one: "First question for any nodule: is there an old film? Solid and unchanged for 2 years = stop.",
    mech: [
      "Benign signs: under 6 mm, smooth, popcorn or central calcification, stable. Malignant signs: over 2 cm, spiculated, upper lobe, smoker, growing, older age.",
      "Central tumors: squamous (cavitates; PTHrP → high calcium) and small cell (SIADH, ACTH, Lambert-Eaton; spread by the time it's found → chemotherapy and radiation, not surgery). Peripheral: adenocarcinoma (most common; women and nonsmokers) and large cell.",
      "Primary spontaneous pneumothorax: tall thin young smoker with ruptured apical blebs."
    ],
    ladder: [
      { step: "Incidental nodule → compare with older imaging", if: "" },
      { step: "Low risk → repeat CT. Intermediate → PET. High risk or PET-positive → tissue: CT-guided needle if peripheral, bronchoscopy if central, or thoracoscopic wedge", if: "" },
      { step: "Staging: CT chest and upper abdomen + PET, brain MRI, and sample the mediastinal nodes (endobronchial ultrasound or mediastinoscopy) before resection", if: "Nodes on the opposite side or above the clavicle, a malignant effusion, or distant spread = not resectable." },
      { step: "Before lobectomy or pneumonectomy: lung function. The predicted FEV1 left afterward must be enough (about 800 mL or 40%)", if: "" },
      { step: "Pneumothorax: small, stable, first time → observe with oxygen. Large or symptomatic → aspirate or chest tube. Unstable → needle", if: "Recurrence, both sides, persistent air leak, or a pilot or diver → thoracoscopic bleb resection with pleurodesis." }
    ],
    traps: [
      "Pancoast tumor: shoulder and arm pain + Horner syndrome (small pupil, droopy lid, dry face) + wasted hand muscles.",
      "SVC syndrome: swollen face and distended arm veins → small cell or lymphoma → get tissue, then radiation or chemotherapy.",
      "Anterior mediastinal mass: thymoma (myasthenia gravis), teratoma or germ cell tumor (AFP, hCG), thyroid, lymphoma.",
      "Asbestos + smoking multiplies lung cancer risk. Mesothelioma itself is not linked to smoking."
    ],
    pearls: [
      "Massive hemoptysis: bleeding lung down, secure the airway → bronchoscopy → bronchial artery embolization.",
      "Bronchial carcinoid: young nonsmoker, central airway, hemoptysis or repeated pneumonia in one lobe → resection."
    ],
    checks: [
      { q: "62M smoker, 1.8-cm spiculated upper lobe nodule, no old films. Repeat the CT in a year?", a: "No. High probability of cancer → PET and biopsy, or resection." },
      { q: "Second spontaneous pneumothorax on the same side in a 22-year-old. Definitive treatment?", a: "Thoracoscopic bleb resection with pleurodesis." }
    ]
  },
  {
    id: "liver", system: "hpb", title: "Liver masses, abscesses & the spleen", ch: "de Virgilio ch 17, 21",
    one: "Don't needle a liver mass until imaging has ruled out hemangioma, hydatid cyst and liver cancer.",
    mech: [
      "Hemangioma: the most common benign liver tumor; enhances in nodules at the edge and fills toward the center. A biopsy bleeds.",
      "Focal nodular hyperplasia: central scar, no cancer risk. Adenoma: young women on the pill (or anabolic steroids) → can rupture and bleed, and can turn malignant.",
      "Hepatocellular carcinoma: cirrhosis or hepatitis B; bright in the arterial phase and washes out in the venous phase, which is diagnostic without biopsy; high AFP. The most common liver cancer overall is a metastasis.",
      "Amebic abscess: Entamoeba through the portal vein, right lobe, travel history. Pyogenic abscess: from biliary disease, diverticulitis or appendicitis."
    ],
    ladder: [
      { step: "Incidental liver lesion → three-phase CT or MRI", if: "" },
      { step: "Hemangioma or focal nodular hyperplasia → leave it", if: "" },
      { step: "Adenoma → stop the pill; resect if over 5 cm, symptomatic, in a man, or not shrinking", if: "Ruptured with blood in the abdomen → resuscitate → embolize → resect." },
      { step: "Hepatocellular carcinoma → resection (good liver), transplant (within Milan criteria), or ablation/chemoembolization", if: "" },
      { step: "Pyogenic abscess → percutaneous drain + IV antibiotics. Amebic → metronidazole then a luminal agent, no drain. Hydatid → albendazole, then careful aspiration or surgery without spilling", if: "Spilled hydatid fluid → anaphylaxis." }
    ],
    traps: [
      "Colorectal liver metastases are resected for cure when possible. They aren't automatically palliative.",
      "Cyst with eggshell calcification and daughter cysts + sheep or dog exposure = hydatid. Don't aspirate blindly.",
      "After splenectomy: vaccinate against pneumococcus, meningococcus and Haemophilus, 14 days before an elective operation or 14 days after an emergency one. Any later fever is an emergency.",
      "ITP: steroids → IVIG → splenectomy or rituximab for disease that doesn't respond."
    ],
    pearls: [
      "Hereditary spherocytosis: splenectomy, with cholecystectomy if there are pigment stones.",
      "A high platelet count after splenectomy is expected."
    ],
    checks: [
      { q: "28F on the pill, sudden right upper quadrant pain and hypotension. CT: 7-cm liver mass with blood in the abdomen. Diagnosis?", a: "Ruptured hepatic adenoma." },
      { q: "Cirrhotic with a 3-cm lesion that enhances in the arterial phase and washes out; AFP 600. Biopsy?", a: "No. The imaging is diagnostic of hepatocellular carcinoma, and a biopsy risks seeding." }
    ]
  },
  {
    id: "colonca", system: "lgi", title: "Colorectal cancer, polyps & screening", ch: "de Virgilio ch 24–25 · your NBME #1 Q2",
    one: "Iron-deficiency anemia in a man or a postmenopausal woman = colonoscopy, whatever else is going on.",
    mech: [
      "Adenoma to carcinoma: APC first, then KRAS, then p53. Lynch syndrome: mismatch-repair genes → right-sided cancers plus endometrial and ovarian cancer.",
      "Right colon: wide, liquid stool → bleeds silently (anemia, fatigue). Left colon: narrow, solid stool → obstruction, thin stools, visible blood.",
      "Higher-risk polyps (villous, 1 cm or more, high-grade dysplasia, or 3 or more adenomas) → repeat colonoscopy in 3 years."
    ],
    ladder: [
      { step: "Screening: average risk from 45, colonoscopy every 10 years. Parent or sibling with cancer before 60 → from 40 or 10 years before their diagnosis, every 5 years", if: "Ulcerative or Crohn colitis → 8 years after diagnosis, every 1–2 years. Lynch → from 20–25. FAP → from 10–12, with a preventive proctocolectomy." },
      { step: "Cancer found → complete the colonoscopy (second tumors) + CT chest, abdomen, pelvis + baseline CEA", if: "CEA is for follow-up, never for screening or diagnosis." },
      { step: "Colon cancer → segmental colectomy with at least 12 nodes; positive nodes (stage III) → chemotherapy afterward", if: "" },
      { step: "Rectal cancer → pelvic MRI; through the wall (T3–T4) or node-positive → chemoradiation BEFORE surgery → low anterior resection", if: "Abdominoperineal resection only if the sphincter is involved." },
      { step: "Cancer in a polyp, fully removed with clear margins and no vessel invasion → polypectomy is enough", if: "Otherwise → segmental colectomy." }
    ],
    traps: [
      "Strep bovis (gallolyticus) endocarditis or Clostridium septicum infection → colonoscopy for a hidden colon cancer.",
      "NBME #1 Q2: no symptoms, 72F, microcytic anemia, occult blood positive → right-sided (cecal) cancer.",
      "Obstructing left colon cancer: resect with a colostomy (Hartmann) or stent as a bridge. No primary anastomosis in an unprepared, unstable patient.",
      "Appendix carcinoid under 2 cm at the tip → appendectomy is enough; 2 cm or more, or at the base → right hemicolectomy."
    ],
    pearls: [
      "Peutz-Jeghers: hamartomas + dark spots on the lips; higher risk of breast, pancreas and GI cancer. Gardner: FAP + osteomas and desmoid tumors.",
      "Read the HISTOLOGY to name the syndrome: adenomas (100s–1000s) = FAP; hamartomas with dilated cystic mucus-filled glands + abundant inflamed lamina propria = JUVENILE polyposis (child/teen with rectal bleeding, ≥5 polyps, SMAD4/BMPR1A, ↑ CRC risk); hamartomas with branching smooth muscle = Peutz-Jeghers; few flat right-sided adenomas + young CRC/endometrial cancer = Lynch. (Form 8 Q23: you marked FAP as SURE.)",
      "Anal squamous cancer (HPV) → chemoradiation, not surgery."
    ],
    checks: [
      { q: "Father had colon cancer at 52. When does the son start colonoscopy, and how often?", a: "At 40 (earlier of 40 or 10 years before the father's diagnosis), every 5 years." },
      { q: "Rectal adenocarcinoma 6 cm from the anal verge, MRI stage T3N1. First treatment?", a: "Chemoradiation first, then low anterior resection with total mesorectal excision." }
    ]
  },
  {
    id: "urology", system: "uro", title: "Stones, prostate, kidney & bladder", ch: "de Virgilio ch 53–55",
    one: "Stone + fever = an infected, blocked kidney → drain it now with a stent or nephrostomy. Antibiotics don't reach a blocked system.",
    mech: [
      "Obstruction with infection is pus under pressure → sepsis within hours.",
      "Stone types: calcium oxalate (most common; envelope crystals; Crohn's and fat malabsorption), struvite (urease bacteria like Proteus → alkaline urine, staghorn), uric acid (invisible on plain X-ray, acidic urine, gout → alkalinize), cystine (hexagons, children).",
      "Prostate enlargement blocks outflow → retention, overflow leaking, back-pressure on the kidneys. Alpha-blockers relax the muscle within days; 5-alpha-reductase inhibitors shrink the gland over months."
    ],
    ladder: [
      { step: "Renal colic → CT without contrast (ultrasound in pregnancy and children)", if: "" },
      { step: "Under 10 mm, no infection, pain controlled, kidneys working → fluids, NSAIDs, tamsulosin, strain the urine", if: "Under 5 mm usually passes." },
      { step: "Over 10 mm, not passing after 4–6 weeks, uncontrolled pain, or a single kidney → ureteroscopy or shock-wave lithotripsy", if: "Staghorn or over 2 cm in the kidney → percutaneous removal." },
      { step: "Fever or pus in the urine + obstruction → urgent stent or percutaneous nephrostomy + IV antibiotics", if: "Deal with the stone itself later." },
      { step: "Can't urinate → catheter (suprapubic if it won't pass) → alpha-blocker → trial without catheter", if: "After surgery (anesthesia, opioids, anticholinergics): bladder scan → catheterize." },
      { step: "Painless visible blood in the urine over age 35–40 → CT urogram + cystoscopy", if: "Bladder tumor → resect through the scope; invading muscle → radical cystectomy with chemotherapy." }
    ],
    traps: [
      "A solid enhancing kidney mass = renal cell carcinoma → nephrectomy (partial if small) WITHOUT a biopsy. Clues: high red cell count (EPO), high calcium, a new left varicocele that doesn't empty lying down.",
      "Retention after surgery from diphenhydramine, tricyclics or opioids is a drug effect, not a prostate flare.",
      "Prostate cancer spreads to bone as dense (blastic) lesions with a high alkaline phosphatase.",
      "After relieving long-standing retention, a large diuresis follows → replace fluid and watch sodium and potassium."
    ],
    pearls: [
      "Blood at the start of the stream = urethra; at the end = bladder neck or prostate; throughout = bladder or above.",
      "Stress incontinence → pelvic floor training or sling. Urge → antimuscarinic or mirabegron. Overflow → catheterize and treat the cause."
    ],
    checks: [
      { q: "7-mm lower ureteral stone, temperature 39.2°C, heart rate 120, pus in the urine. Tamsulosin and home?", a: "No. Infected obstruction → urgent stent or nephrostomy with IV antibiotics." },
      { q: "Which stone is invisible on plain X-ray but shows on CT, and how do you dissolve it?", a: "Uric acid. Alkalinize the urine with potassium citrate, hydrate, add allopurinol." }
    ]
  }
);

// ---------- look-alikes ----------
(function () {
  var i = LOOKALIKES.findIndex(function (l) { return l.id === "neuro-hemo-shock"; });
  if (i > -1) LOOKALIKES.splice(i, 1); // replaced by the five-way table below
})();
LOOKALIKES.push(
  {
    id: "shock5", system: "periop", title: "The five shocks by the numbers",
    cols: ["Hypovolemic", "Cardiogenic", "Obstructive", "Septic (early)", "Neurogenic"],
    rows: [
      ["Filling pressure (CVP / wedge)", "↓ / ↓", "↑ / ↑", "↑ / varies (↑ tamponade, ↓ PE)", "↓ / ↓", "↓ / ↓"],
      ["Cardiac output", "↓", "↓↓", "↓", "↑", "↓"],
      ["Vascular resistance", "↑", "↑", "↑", "↓↓", "↓"],
      ["Heart rate", "↑", "↑", "↑", "↑", "↓ or normal"],
      ["Skin", "Cold, clammy", "Cold, clammy", "Cold, JVD", "Warm, flushed", "Warm, dry"],
      ["Mixed venous O2", "↓", "↓", "↓", "↑", "↓ / normal"],
      ["Fix", "Volume, blood, stop bleeding", "Inotrope, revascularize, balloon pump", "Relieve it: needle, window, clot removal", "Fluids, antibiotics, norepinephrine, source control", "Fluids, then pressors ± atropine"]
    ],
    sep: "Warm skin = low resistance (septic or neurogenic); a slow heart picks neurogenic. Cold skin + high wedge = cardiogenic."
  },
  {
    id: "rejection", system: "periop", title: "Hyperacute vs acute vs chronic rejection",
    cols: ["Hyperacute", "Acute", "Chronic"],
    rows: [
      ["When", "Minutes to hours", "Weeks to months, or any time doses are missed", "Months to years"],
      ["Mechanism", "Preformed antibodies (ABO, HLA) → complement, clotting", "T cells against donor MHC (± antibodies)", "Slow immune injury → fibrosis, vessel narrowing"],
      ["The graft", "Mottled, blue, no flow", "Swollen and TENDER; function drops fast", "Painless; function fades slowly"],
      ["Biopsy", "Clotted vessels, necrosis", "Lymphocytes in tubules and vessel walls", "Thick intima, scarring, atrophy"],
      ["Treatment", "Remove the graft", "Pulse steroids; works", "Nothing reverses it"]
    ],
    sep: "A tender graft with a fast rise is acute, even years out. A painless slow decline is chronic."
  },
  {
    id: "bonetumors", system: "ortho", title: "Bone tumors by age and place in the bone",
    cols: ["Osteosarcoma", "Ewing sarcoma", "Giant cell tumor", "Osteoid osteoma", "Osteochondroma"],
    rows: [
      ["Age", "10–20 (second peak in the elderly with Paget)", "5–15", "20–40", "10–25", "Teens"],
      ["Where", "Metaphysis, around the knee", "Diaphysis (femur, pelvis)", "Epiphysis, around the knee", "Cortex of long bones", "Metaphysis, on a stalk"],
      ["X-ray", "Sunburst, Codman triangle", "Onion skin, moth-eaten", "Soap bubble", "Small lucent center with dense rim", "Bony outgrowth away from the joint"],
      ["Clue", "High alkaline phosphatase; Rb", "Fever, high ESR; t(11;22)", "Benign but aggressive", "Night pain, NSAIDs relieve it", "Most common benign tumor"],
      ["Treatment", "Chemo → resection", "Chemo → resection or radiation", "Curettage or resection", "NSAIDs or ablation", "Leave unless symptomatic"]
    ],
    sep: "Epiphysis = giant cell. Metaphysis = osteosarcoma. Diaphysis + fever = Ewing."
  },
  {
    id: "hipleg", system: "ortho", title: "Hip fracture vs posterior vs anterior dislocation",
    cols: ["Hip fracture (neck or intertrochanteric)", "Posterior dislocation", "Anterior dislocation"],
    rows: [
      ["Who and how", "Elderly, fall from standing", "Dashboard injury, knee flexed", "Forced abduction and external rotation"],
      ["Leg position", "Short, EXTERNALLY rotated", "Short, INTERNALLY rotated, adducted", "Externally rotated, abducted"],
      ["At risk", "Femoral head (AVN) if the neck is displaced", "Sciatic nerve; femoral head", "Femoral nerve and vessels"],
      ["Treatment", "Neck displaced → replace; otherwise fix", "Emergency reduction (within 6 h)", "Emergency reduction"]
    ],
    sep: "Short + turned OUT = fracture. Short + turned IN = posterior dislocation."
  },
  {
    id: "shoulderdis", system: "ortho", title: "Anterior vs posterior shoulder dislocation",
    cols: ["Anterior (95%)", "Posterior"],
    rows: [
      ["Cause", "Fall or blow with the arm abducted and externally rotated", "Seizure, electric shock"],
      ["Arm position", "Slightly abducted, externally rotated; squared-off shoulder", "Adducted, internally rotated; can't externally rotate"],
      ["X-ray", "Obvious on the AP view", "AP can look normal → axillary or Y view"],
      ["At risk", "Axillary nerve (deltoid, lateral shoulder numbness)", "Missed diagnosis"]
    ],
    sep: "After a seizure, the arm locked in internal rotation is a posterior dislocation, and the AP film won't show it."
  },
  {
    id: "discs", system: "ortho", title: "L4 vs L5 vs S1 root vs cauda equina",
    cols: ["L4 root", "L5 root", "S1 root", "Cauda equina"],
    rows: [
      ["Usual disc", "L3–4", "L4–5", "L5–S1", "Large central disc, tumor, abscess"],
      ["Weakness", "Knee extension", "Foot and big-toe lift (foot drop)", "Push-off (can't stand on toes)", "Both legs"],
      ["Reflex lost", "Knee jerk", "None", "Ankle jerk", "Both ankles, often knees"],
      ["Numbness", "Front of thigh, inner shin", "Top of foot, big toe", "Outer foot, sole", "Saddle area"],
      ["Bladder", "Normal", "Normal", "Normal", "Retention, overflow; loose anal tone"]
    ],
    sep: "Foot drop with a normal ankle jerk = L5. Any bladder change or saddle numbness = cauda equina → MRI now."
  },
  {
    id: "liverlesions", system: "hpb", title: "Liver masses: hemangioma vs FNH vs adenoma vs HCC vs metastasis",
    cols: ["Hemangioma", "Focal nodular hyperplasia", "Adenoma", "Hepatocellular ca", "Metastasis"],
    rows: [
      ["Who", "Anyone; most common benign", "Young women", "Young women on the pill; steroid users", "Cirrhosis, hepatitis B", "Known or hidden primary (colon)"],
      ["Imaging", "Edge nodules filling inward", "Central scar", "Arterial enhancement ± fat or bleed", "Arterial enhancement, venous washout", "Multiple, low density"],
      ["Danger", "Almost none", "None", "Rupture, bleeding, cancer", "Cancer", "Cancer"],
      ["Biopsy?", "Never (bleeds)", "Not needed", "Avoid", "Not needed if imaging is typical", "If the primary is unknown"],
      ["Treatment", "Leave", "Leave", "Stop the pill; resect if >5 cm", "Resect, transplant or ablate", "Resect colorectal mets if possible"]
    ],
    sep: "Central scar = FNH, leave it. On the pill and over 5 cm = adenoma, resect. Cirrhosis + washout = HCC without biopsy."
  },
  {
    id: "stones", system: "uro", title: "Kidney stones by type",
    cols: ["Calcium oxalate", "Struvite", "Uric acid", "Cystine"],
    rows: [
      ["Urine pH", "Any", "Alkaline (above 7)", "Acidic (below 5.5)", "Acidic"],
      ["Crystal", "Envelope", "Coffin lid", "Rhomboid, rosettes", "Hexagon"],
      ["Plain X-ray", "Visible", "Visible, staghorn", "Invisible (CT shows it)", "Faint"],
      ["Setting", "Most common; Crohn's, low citrate, high urine calcium", "Proteus or Klebsiella infection", "Gout, tumor lysis, chronic diarrhea", "Children, inherited"],
      ["Prevention", "Fluids, thiazide, citrate; keep dietary calcium normal", "Clear the stone and the infection", "Alkalinize urine, allopurinol", "Alkalinize urine, tiopronin"]
    ],
    sep: "Can't see it on X-ray = uric acid. Staghorn with alkaline urine = struvite."
  },
  {
    id: "gilosses", system: "periop", title: "Which fluid was lost? Acid–base by source",
    cols: ["Vomiting / NG suction", "Diarrhea / ileostomy", "Pancreatic or biliary fistula", "Too much normal saline"],
    rows: [
      ["What's lost or gained", "Acid, chloride (then potassium by the kidney)", "Bicarbonate, potassium", "Bicarbonate-rich fluid", "Chloride gained"],
      ["Result", "Metabolic alkalosis", "Normal-gap acidosis", "Normal-gap acidosis", "Normal-gap acidosis"],
      ["Potassium", "Low", "Low", "Low", "Normal"],
      ["Chloride", "Low", "High", "High", "High"],
      ["Replace with", "Normal saline + KCl", "Lactated Ringer's + potassium", "Lactated Ringer's ± bicarbonate", "Switch to lactated Ringer's"]
    ],
    sep: "Above the pylorus → alkalosis → saline. Below it → acidosis → lactated Ringer's."
  },
  {
    id: "neckmass", system: "chest", title: "Neck masses",
    cols: ["Thyroglossal duct cyst", "Branchial cleft cyst", "Cystic hygroma", "Cancer in a node", "Lymphoma"],
    rows: [
      ["Where", "Midline, near the hyoid", "Lateral, front edge of SCM", "Posterior triangle", "Lateral, upper or mid neck", "Anywhere, often several"],
      ["Age", "Child", "Child or young adult", "Infant", "Over 40, smoker or drinker", "Young adult or older"],
      ["Clue", "Rises when the tongue sticks out", "Swells with a cold; may drain", "Soft, lets light through", "Firm, fixed, painless, over 2 weeks", "Rubbery; fever, night sweats"],
      ["Workup", "Ultrasound to confirm a normal thyroid", "CT", "Ultrasound or MRI", "Laryngoscopy → needle biopsy", "Excisional biopsy (needs architecture)"],
      ["Treatment", "Sistrunk operation", "Excision", "Excision or sclerotherapy", "By primary and stage", "Chemotherapy"]
    ],
    sep: "Midline and moves with the tongue = thyroglossal. Firm lateral node in an adult smoker = needle it, don't excise it."
  },
  {
    id: "lungca", system: "chest", title: "Lung tumors",
    cols: ["Adenocarcinoma", "Squamous cell", "Small cell", "Carcinoid"],
    rows: [
      ["Where", "Peripheral", "Central", "Central", "Central, inside the bronchus"],
      ["Who", "Most common; women, nonsmokers too", "Smokers", "Heavy smokers", "Young nonsmokers"],
      ["Clue", "Scar or nodule at the edge", "Cavitation; high calcium (PTHrP)", "SIADH, ACTH, Lambert-Eaton", "Hemoptysis, repeat pneumonia in one lobe"],
      ["Treatment", "Resect if stage allows", "Resect if stage allows", "Chemotherapy + radiation", "Resect"]
    ],
    sep: "High calcium = squamous. Low sodium = small cell, and small cell is not operated on."
  }
);
