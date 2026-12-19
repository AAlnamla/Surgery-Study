// From the 19 Dec UWorld blocks: blunt thoracic trauma missed in 4 different questions, aortic dissection ×2
// (Turner Q #15893 picked flail mitral leaflet), and questions that flipped from right to wrong.
GUIDE.push(
  {
    id: "gaps6chest", system: "trauma", title: "Acute chest pain killers + blunt chest trauma (Turner dissection, flail leaflet, BAI, BCI)", ch: "UWorld 19 Dec: blunt thoracic trauma ×5 misses (#16349, 16316, 16455, 19889), aortic dissection ×2 (#15888, #15893)",
    one: "Sudden tearing/sharp chest pain + a weak aorta (Turner, Marfan, bicuspid valve, coarctation, pregnancy, cocaine) = dissection until CTA says no. In blunt chest trauma, decide by what kills first: tension pneumothorax, massive hemothorax, tamponade, aortic injury.",
    mech: [
      "Turner (45,X): primary amenorrhea (streak ovaries), short stature, webbed neck, shield chest, CUBITUS VALGUS, micrognathia, lymphedema, horseshoe kidney. The heart: BICUSPID aortic valve (~30%; systolic ejection murmur), COARCTATION (~10%; arm > leg BP, hypertension), and a dilated aorta → the aortic wall (cystic medial degeneration) is weak from birth → DISSECTION young, especially with hypertension or pregnancy (IVF with donor eggs!).",
      "Dissection mechanism: intimal tear → blood splits the media → false lumen. Sudden maximal pain (tearing or sharp), often hypertensive and tachycardic early, pulse/BP difference between arms, new aortic regurgitation (diastolic murmur) if the root is involved, ECG often normal (unless it dissects into the RCA → inferior STEMI).",
      "Flail mitral leaflet = acute severe mitral regurgitation: a chorda or papillary muscle tears → the leaflet flips into the atrium → a sudden large volume goes back into a small, stiff LA → pressure shoots up into the lungs → acute PULMONARY EDEMA (crackles, hypoxia), hypotension, a holosystolic apical murmur (can be soft or absent because pressures equalize fast). Causes: papillary rupture 3–5 days after an inferior MI, endocarditis, myxomatous MVP (Marfan), trauma.",
      "Blunt aortic injury (BAI): rapid deceleration (high-speed crash, fall) → the mobile arch keeps moving while the aorta is fixed at the ligamentum arteriosum (isthmus, just past the left subclavian) → tear. Most die at the scene; survivors have a contained hematoma. CXR: widened mediastinum (>8 cm), lost aortic knob, trachea/NG tube deviated to the RIGHT, depressed left main bronchus, apical cap, left hemothorax, 1st/2nd rib fractures.",
      "Blunt cardiac injury (BCI, 'contusion'): sternal impact → arrhythmias (sinus tachycardia, PVCs, AF, new bundle branch block) ± wall motion abnormality ± rarely free-wall or valve rupture. Screen with ECG (+ troponin).",
      "Flail chest: ≥3 adjacent ribs each broken in ≥2 places → a free segment moves paradoxically (in on inspiration). The real killer is the underlying PULMONARY CONTUSION (bruised lung → shunt → hypoxia, worsens over 24–72 h, worse with too much IV fluid).",
      "Tracheobronchial injury: pneumothorax that won't re-expand + a large CONTINUOUS air leak through the chest tube, pneumomediastinum, subcutaneous emphysema → bronchoscopy → repair.",
      "Diaphragm rupture: usually LEFT (liver protects the right) → bowel/stomach in the chest, NG tube coiled above the diaphragm → laparotomy repair."
    ],
    ladder: [
      { step: "Suspected dissection, stable → CTA chest/abdomen/pelvis (TEE if unstable or renal failure)", if: "Turner/Marfan with chest pain: dissection first, even at 18." },
      { step: "Dissection → IV β-blocker (esmolol/labetalol) to HR <60, SBP 100–120, then nitroprusside if needed; analgesia", if: "Type A (ascending) → emergency surgery. Type B → medical; TEVAR if complicated (malperfusion, rupture, refractory pain/HTN)." },
      { step: "Tension pneumothorax (hypotension, JVD, absent breath sounds, tracheal shift) → needle/finger decompression NOW, then chest tube", if: "Don't wait for a chest X-ray." },
      { step: "Hemothorax → chest tube (28–32 Fr or smaller)", if: "Thoracotomy if ≥1500 mL immediately, or >200 mL/h for 2–4 h, or unstable." },
      { step: "Tamponade (Beck: hypotension, JVD, muffled sounds; FAST pericardial fluid) → pericardiocentesis as a bridge / pericardial window / sternotomy", if: "Traumatic arrest from penetrating chest → ED thoracotomy." },
      { step: "Deceleration + abnormal mediastinum → CTA chest", if: "BAI → β-blocker (SBP <100–120, HR <80) then TEVAR. If also unstable from abdominal bleeding (positive FAST) → laparotomy FIRST." },
      { step: "Sternal fracture/precordial impact → ECG (+ troponin)", if: "Normal ECG and troponin → BCI excluded. Abnormal → telemetry 24–48 h; echo if unstable or arrhythmia." },
      { step: "Flail chest/contusion → oxygen, aggressive analgesia (epidural/regional block), pulmonary toilet, judicious fluids", if: "Failing → intubation + PEEP. Rib fixation for selected flail segments." },
      { step: "Acute severe MR (flail leaflet/papillary rupture) → afterload reduction (nitroprusside), ± inotrope, intra-aortic balloon pump → emergency valve surgery", if: "" }
    ],
    traps: [
      "Young woman + sharp chest pain + short stature + cubitus valgus + primary amenorrhea = Turner → dissection (you chose flail mitral leaflet: clear lungs + SYSTOLIC EJECTION murmur = bicuspid valve, not acute MR).",
      "Acute MR needs pulmonary edema (crackles) and a holosystolic apical murmur. Clear lungs argue against it.",
      "Normal ECG doesn't exclude dissection. Inferior STEMI + tearing pain + arm BP difference → dissection into the RCA → NO heparin/thrombolysis.",
      "Pneumothorax: decreased breath sounds + hyperresonance; spontaneous = tall thin young man or smoker. PE: hypoxia + risk factors (immobility, OCP, cancer), usually normotensive or hypotensive, not hypertensive.",
      "Unstable + positive FAST + widened mediastinum → laparotomy first; BAI is held with BP control.",
      "Persistent air leak after chest tube = tracheobronchial injury, not a misplaced tube.",
      "Don't flood a pulmonary contusion with crystalloid.",
      "A 'stable' trauma patient who gets new arrhythmia after a steering-wheel impact = blunt cardiac injury → telemetry, echo."
    ],
    pearls: [
      "Turner aortic size is judged INDEXED to body size (short stature): aortic size index >2.0–2.5 cm/m² = high risk.",
      "Coarctation: rib notching, '3' sign on CXR, radiofemoral delay, arm > leg BP.",
      "Marfan → root dilation + AR + MVP; Loeys-Dietz → arterial tortuosity, bifid uvula, dissects at smaller sizes; vascular Ehlers-Danlos → arterial/bowel/uterine rupture.",
      "Cocaine chest pain → benzodiazepines first; avoid pure β-blockers in acute intoxication (unopposed α)."
    ],
    checks: [
      { q: "18F, primary amenorrhea, 142 cm, cubitus valgus, systolic ejection murmur, BP 166/92, sudden sharp chest pain, normal ECG, clear lungs. Most likely cause and next test?", a: "Aortic dissection (Turner: bicuspid valve/coarctation/aortopathy) → CTA (TEE if unstable)." },
      { q: "Day 4 after inferior MI: sudden dyspnea, crackles to the apices, BP 82/50, new soft holosystolic apical murmur. Diagnosis and bridge?", a: "Papillary muscle rupture → acute severe MR (flail leaflet) → nitroprusside ± IABP → emergency surgery." },
      { q: "Unrestrained driver, 70 km/h head-on; stable. CXR: widened mediastinum, NG tube deviated right, left apical cap. Next?", a: "CTA chest → blunt aortic injury → β-blocker BP/HR control → TEVAR." },
      { q: "After a chest tube for traumatic pneumothorax, the lung stays down and there is a large continuous air leak. Next?", a: "Bronchoscopy for tracheobronchial injury." }
    ]
  },
  {
    id: "gaps6misc", system: "periop", title: "Repeat UWorld misses: osteomyelitis, OA, TR, otosclerosis, AV fistula, popliteal aneurysm, pregnancy abdomen, infected necrosis, dumping, gastroparesis, PG", ch: "UWorld 19 Dec: questions you got right once and wrong another time",
    one: "These flipped between right and wrong, which means you remembered an answer, not a rule. One rule each.",
    mech: [
      "Osteomyelitis: diabetic foot ulcer you can probe to bone, or ESR >70 → osteomyelitis until proven otherwise. Best initial imaging X-ray (normal for ~2 weeks) → MRI most sensitive → BONE BIOPSY (culture) is the gold standard and guides antibiotics. Sickle cell → Salmonella (and S. aureus); IV drug use → vertebral, Pseudomonas/S. aureus; after puncture through a sneaker → Pseudomonas. Chronic dead bone (sequestrum) → surgical debridement + 6 weeks antibiotics.",
      "Osteoarthritis: mechanical pain (worse with use, better with rest), morning stiffness <30 min, bony enlargement (Heberden DIP, Bouchard PIP), crepitus; X-ray: joint-space narrowing, osteophytes, subchondral sclerosis/cysts; normal ESR/CRP. Ladder: weight loss + exercise/PT → topical NSAID (knee/hand) → oral NSAID/acetaminophen → intra-articular steroid → total joint replacement when function fails. Arthroscopic debridement for OA doesn't help.",
      "Tricuspid regurgitation: holosystolic murmur at the left lower sternal border that gets LOUDER with inspiration (Carvallo), large V waves in the JVP, pulsatile liver, edema, ascites. Causes: RV dilation (pulmonary HTN, left heart failure) most common; IV drug use endocarditis (S. aureus); carcinoid (with pulmonary stenosis); blunt chest trauma; pacemaker leads. Surgery mostly when operating on the left valves anyway.",
      "Otosclerosis: young adult (often woman, pregnancy worsens it), family history, progressive CONDUCTIVE hearing loss with a normal eardrum; stapes footplate fixed by abnormal bone. Rinne: bone > air; Weber lateralizes to the affected ear. Treatment: hearing aid or stapedectomy (prosthesis).",
      "AV fistula for dialysis: radiocephalic (wrist) first choice, then brachiocephalic, then graft. Mature 'rule of 6s' (~6 weeks, ≥6 mm, ≤6 mm deep, 600 mL/min). Complications: thrombosis (no thrill/bruit → thrombectomy), steal syndrome (cold painful pale hand, worse during dialysis → ligation or DRIL; emergency if motor/sensory loss), high-output heart failure, aneurysm, infection (grafts).",
      "Peripheral (popliteal) aneurysm: most common peripheral aneurysm; pulsatile mass behind the knee; ~50% bilateral and ~1/3 with AAA → image the other knee AND the aorta. Danger is thrombosis/embolism (acute limb ischemia), not rupture. Repair if ≥2 cm, thrombus, or symptoms (bypass + exclusion, or stent graft). Femoral pseudoaneurysm after catheterization → US-guided thrombin injection.",
      "Acute abdomen in pregnancy: appendicitis is the most common non-obstetric surgical emergency; the appendix moves UP (RUQ/flank pain late in pregnancy). Imaging: ultrasound first → MRI without gadolinium → CT if needed (fetal risk of missing perforation > radiation). Treatment: laparoscopic appendectomy in ANY trimester (perforation kills the fetus). Cholecystitis → cholecystectomy (2nd trimester ideal, but don't delay if indicated).",
      "Sepsis in necrotizing pancreatitis: fever/sepsis/organ failure ≥7–10 days after onset with gas in the necrosis on CT = INFECTED necrosis → broad antibiotics (carbapenem) → 'step-up': percutaneous or endoscopic drainage → delay necrosectomy ≥4 weeks (walled-off). No prophylactic antibiotics for sterile necrosis.",
      "Dumping after gastrectomy: EARLY (15–30 min): hyperosmolar food dumps into the small bowel → fluid shift → cramps, diarrhea, tachycardia, flushing. LATE (1–3 h): rapid glucose absorption → insulin overshoot → hypoglycemia. Fix: small frequent meals, protein/fat > simple sugar, no fluids with meals, lie down after eating; octreotide; surgery rarely (Roux-en-Y conversion).",
      "Gastroparesis: diabetics/post-vagotomy; nausea, early satiety, vomiting of undigested food hours later, bloating. Exclude obstruction (EGD) → 4-h gastric emptying scintigraphy. Treatment: glucose control, small low-fat low-fiber meals, metoclopramide (tardive dyskinesia), erythromycin short-term; refractory → gastric stimulator/G-POEM. Bezoar risk.",
      "Pyoderma gangrenosum: sterile neutrophilic ulcer with purple undermined edge, often near stomas/wounds, with IBD/RA/myeloma; pathergy → don't debride; treat with topical/systemic steroids (or cyclosporine/infliximab)."
    ],
    ladder: [
      { step: "Diabetic foot ulcer probing to bone → X-ray → MRI → bone biopsy + culture → targeted antibiotics ± debridement/amputation", if: "Revascularize first if ischemic (check ABI/TBI)." },
      { step: "Dialysis access with cold painful hand → check pulses/Doppler (steal)", if: "Mild → observe; motor/sensory loss → ligation or DRIL." },
      { step: "Popliteal aneurysm found → duplex the other knee + ultrasound the aorta", if: "≥2 cm, thrombus, or symptoms → repair." },
      { step: "Pregnant with RLQ/RUQ pain + fever → ultrasound → MRI", if: "Appendicitis → laparoscopic appendectomy now, any trimester." },
      { step: "Necrotizing pancreatitis + new sepsis after week 1 → CT (gas) ± FNA → antibiotics → percutaneous/endoscopic drainage", if: "Necrosectomy only if needed, ideally after 4 weeks." }
    ],
    traps: [
      "Normal X-ray doesn't rule out early osteomyelitis (2 weeks to show changes).",
      "Superficial swab of an ulcer ≠ bone culture.",
      "TR murmur louder with inspiration; MR murmur doesn't change (or softens).",
      "Conductive loss + normal eardrum in a young adult = otosclerosis, not cerumen or otitis media.",
      "Popliteal aneurysm → look for AAA.",
      "Pregnant woman with appendicitis: don't delay surgery to 'protect the baby'; perforation is the danger.",
      "Prophylactic antibiotics for sterile necrotizing pancreatitis = wrong.",
      "Late dumping looks like insulinoma: hypoglycemia 1–3 h after meals in a post-gastrectomy patient = dumping."
    ],
    pearls: ["Charcot (neurogenic) foot: warm, swollen, red but painless foot in a diabetic with neuropathy, normal or mildly raised WBC → offload (total-contact cast), not antibiotics."],
    checks: [
      { q: "Dialysis patient 2 weeks after a brachiocephalic fistula: hand cold, painful during dialysis, weak grip. Diagnosis and fix?", a: "Steal syndrome with motor deficit → ligation or DRIL." },
      { q: "Pulsatile mass behind the right knee in a 72-year-old smoker. What else do you image?", a: "Left popliteal artery (bilateral ~50%) and the abdominal aorta (AAA ~1/3)." },
      { q: "Day 14 of necrotizing pancreatitis: new fever, rising WBC, CT shows gas in the necrosis. Next?", a: "IV carbapenem + percutaneous/endoscopic drainage (step-up); delay necrosectomy." }
    ]
  }
);

LOOKALIKES.push(
  {
    id: "chestPain", system: "trauma", title: "Sudden chest pain: the killers side by side",
    cols: ["Aortic dissection", "Acute MI (coronary thrombosis)", "Acute MR / flail leaflet", "Pulmonary embolism", "Spontaneous pneumothorax", "Tension pneumothorax"],
    rows: [
      ["Who", "HTN; young with Marfan/Turner/bicuspid/coarctation/pregnancy/cocaine", "Older, risk factors", "Post-MI day 3–5, endocarditis, MVP", "Immobile, OCP, cancer, post-op", "Tall thin young man, smoker", "Trauma, ventilated"],
      ["Pain", "Tearing/sharp, max at onset, to back", "Pressure, builds", "Dyspnea > pain", "Pleuritic + dyspnea", "Pleuritic, sudden", "Distress"],
      ["Exam", "Arm BP difference, AR murmur", "S4, ± crackles", "Holosystolic apical murmur, CRACKLES", "Tachycardia, hypoxia, clear lungs", "↓ breath sounds, hyperresonant", "Hypotension, JVD, tracheal shift"],
      ["ECG", "Often normal (inferior STEMI if RCA)", "ST changes", "Tachycardia ± ischemia", "Sinus tachycardia, S1Q3T3, RV strain", "Normal", "Tachycardia"],
      ["Test", "CTA / TEE", "ECG, troponin, cath", "Echo", "CTA (V/Q if contrast issue)", "CXR", "None: decompress"],
      ["First move", "β-blocker → surgery (A) / medical (B)", "Aspirin, heparin, PCI", "Nitroprusside, IABP, surgery", "Anticoagulate; thrombolyse if unstable", "Observe/aspirate/chest tube", "Needle/finger decompression"]
    ],
    sep: "Clear lungs + young syndromic woman + sharp pain = dissection. Crackles + new holosystolic murmur = acute MR."
  },
  {
    id: "bluntChest", system: "trauma", title: "Blunt chest trauma: what kills and what you do",
    cols: ["Tension PTX", "Massive hemothorax", "Tamponade", "Blunt aortic injury", "Blunt cardiac injury", "Flail + contusion", "Tracheobronchial", "Diaphragm"],
    rows: [
      ["Clue", "JVD, absent breath sounds, shift, hypotension", "Dull, absent breath sounds, flat neck veins, shock", "Beck triad, FAST fluid", "Deceleration, widened mediastinum, trachea shifts right", "Sternal impact, new arrhythmia", "Paradoxical segment, hypoxia over 24–72 h", "Persistent air leak, pneumomediastinum", "NG/bowel in left chest"],
      ["Test", "Clinical", "CXR/eFAST, chest tube output", "FAST/echo", "CTA chest", "ECG + troponin", "CXR/CT", "Bronchoscopy", "CXR/CT"],
      ["Do", "Decompress → chest tube", "Chest tube; thoracotomy if ≥1500 mL or >200 mL/h", "Pericardiocentesis/window/sternotomy", "β-blocker → TEVAR (laparotomy first if FAST + unstable)", "Telemetry; echo if unstable", "Analgesia, toilet, careful fluids; intubate if failing", "Repair", "Laparotomy repair"]
    ],
    sep: "Hypotension + JVD: tension PTX (absent breath sounds) vs tamponade (equal breath sounds). Hypotension + flat veins: bleeding."
  },
  {
    id: "aortopathy", system: "vascular", title: "Young aortas that dissect",
    cols: ["Turner", "Marfan", "Loeys-Dietz", "Vascular Ehlers-Danlos", "Bicuspid valve alone"],
    rows: [
      ["Genetics", "45,X", "FBN1 (AD)", "TGF-β receptor (AD)", "COL3A1 (AD)", "Often sporadic"],
      ["Clues", "Short, webbed neck, cubitus valgus, primary amenorrhea, coarctation", "Tall, arachnodactyly, lens up-and-out, pectus, MVP", "Bifid uvula, hypertelorism, tortuous arteries", "Thin translucent skin, easy bruising, bowel/uterine rupture", "Systolic ejection click/murmur"],
      ["Aorta", "Bicuspid + coarctation + root dilation; dissects young (pregnancy!)", "Root dilation → AR, dissection", "Dissects at small sizes", "Arterial rupture (no surgery if avoidable)", "Ascending dilation, AS"]
    ],
    sep: "Short + amenorrhea = Turner. Tall + lens = Marfan. Bifid uvula = Loeys-Dietz. Fragile skin + bowel rupture = vascular EDS."
  }
);

QUESTIONS.push(
  {
    id: "g6q1", hard: true, system: "vascular", topic: "gaps6chest",
    stem: "A 24-year-old woman, 34 weeks pregnant after IVF with donor oocytes, has sudden severe sharp pain between her shoulder blades. She is 147 cm tall with a low posterior hairline and a short fourth metacarpal. BP is 172/96 mm Hg in the right arm and 150/88 mm Hg in the left; pulse 110/min. Lungs are clear. There is a systolic ejection murmur and a new early diastolic murmur at the left sternal border. ECG shows sinus tachycardia. Which is the most appropriate next step?",
    options: [
      { t: "Transthoracic echocardiography to look for a flail mitral leaflet", why: "Clear lungs and an early DIASTOLIC murmur (aortic regurgitation) point to the aortic root, not acute MR." },
      { t: "IV esmolol and urgent CT angiography of the chest", why: "Correct. Turner + pregnancy + hypertension + arm BP difference + new AR = dissection: control shear (β-blocker) and confirm (CTA; MRI/TEE also acceptable in pregnancy if available)." },
      { t: "IV heparin and CT pulmonary angiography", why: "Heparin could be lethal in dissection; the picture isn't PE (hypertensive, clear lungs, BP difference)." },
      { t: "Emergency cesarean delivery", why: "Stabilize and diagnose the mother first; delivery decisions follow." },
      { t: "Aspirin and cardiac catheterization", why: "Treats coronary thrombosis; ECG shows no ischemia and aspirin worsens dissection bleeding." }
    ],
    a: 1, takeaway: "Turner (or Marfan) + sudden chest/back pain → β-blocker + CTA for dissection. Pregnancy multiplies the risk."
  },
  {
    id: "g6q2", hard: true, system: "trauma", topic: "gaps6chest",
    stem: "A 41-year-old man is brought in after a high-speed head-on collision. He's alert. BP 128/76 mm Hg, pulse 102/min, SpO₂ 97%. FAST is negative. Chest X-ray shows a mediastinal width of 9.5 cm, obscured aortic knob, rightward deviation of the nasogastric tube and a fracture of the left first rib. Which is the most appropriate next step?",
    options: [
      { t: "Emergency thoracotomy", why: "For massive hemothorax output or arrest; he's stable." },
      { t: "CT angiography of the chest", why: "Correct. Deceleration + mediastinal signs = blunt aortic injury until excluded → CTA, then β-blocker and TEVAR." },
      { t: "Transthoracic echocardiography", why: "Poor view of the aortic isthmus; TEE if CTA impossible." },
      { t: "Repeat chest X-ray in 6 hours", why: "Delays diagnosis of a contained rupture that can free-rupture any time." },
      { t: "Bilateral chest tubes", why: "No pneumothorax or hemothorax described." }
    ],
    a: 1, takeaway: "Deceleration + widened mediastinum/NG deviated right/1st rib fracture → CTA for blunt aortic injury."
  },
  {
    id: "g6q3", hard: true, system: "periop", topic: "gaps6chest",
    stem: "Four days after an inferior STEMI treated medically, a 68-year-old man develops sudden severe dyspnea. BP 84/52 mm Hg, pulse 118/min, SpO₂ 86% on 4 L. There are crackles to the mid-lung fields and a new soft holosystolic murmur at the apex. Which is the most likely cause?",
    options: [
      { t: "Ventricular free-wall rupture", why: "Gives tamponade (JVD, muffled sounds, PEA), not a murmur with pulmonary edema." },
      { t: "Ventricular septal rupture", why: "Holosystolic murmur at the LEFT STERNAL BORDER with a thrill and a step-up in O₂ saturation in the RV; usually less pulmonary edema." },
      { t: "Papillary muscle rupture", why: "Correct. Posteromedial papillary muscle (single RCA supply) → flail leaflet → acute severe MR → flash pulmonary edema, shock, apical murmur." },
      { t: "Dressler syndrome", why: "Weeks later; pericarditis with fever and a rub." },
      { t: "Right ventricular infarction", why: "Hypotension with clear lungs and JVD." }
    ],
    a: 2, takeaway: "Day 3–5 after inferior MI + flash pulmonary edema + apical holosystolic murmur = papillary rupture (flail leaflet)."
  }
);
