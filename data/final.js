// Final review (perioperative) — built from the attending's final-review list (22 Dec 2026), expanded and checked.
// Lines marked fix:true are where the shorthand differs from current guidance.
GUIDE.push(
  {
    id: "frTimeline", system: "periop", final: true, title: "Final review: the complication comes from the intervention + the post-op timeline", ch: "Final review (attending) · de Virgilio periop chapters",
    one: "Ask two things for every post-op question: WHAT did they do (what can that break?) and WHEN is it (hours, day 1–2, 3–5, 5–7, 5–10)? Those two answers name the complication before you read the options.",
    mech: [
      "Anastomosis → leak (days 5–10): fever, tachycardia, peritonitis, feculent/bilious drain output, ileus that won't resolve.",
      "Vascular organ (spleen, liver, thyroid) or any raw surface → bleeding (hours): tachycardia → hypotension, falling Hb, distension, drain blood. After splenectomy: left shoulder pain = Kehr sign.",
      "Neck surgery → expanding hematoma → airway. Splenectomy → pancreatic tail injury (amylase-rich drain fluid, collection), left lower lobe atelectasis/effusion, OPSI later (vaccinate).",
      "Central line → pneumothorax at insertion; line sepsis later (TPN!). Foley → UTI (days 3–5). Immobility, pelvic/ortho surgery, cancer → DVT/PE. Long-bone/pelvic fracture → fat embolism. Contrast, aminoglycosides, hypotension → ATN.",
      "Anesthesia itself → atelectasis, aspiration, residual hypercapnia (old COPD smoker, obtunded at 30 min → ABG), malignant hyperthermia (succinylcholine/volatile agents: ↑ EtCO2 first, rigidity, hyperthermia → dantrolene).",
      "Post-op fever by time: hours → malignant hyperthermia, transfusion reaction, necrotizing soft-tissue infection (strep/clostridia: pain out of proportion, bronze skin, crepitus). Days 1–2 → atelectasis (weak link to fever), aspiration. Days 3–5 → UTI, pneumonia. Days 5–7 → wound infection. Days 5–10 → anastomotic leak, abscess. Days 5+ → DVT/PE. Any time → drug fever, line infection, C. difficile."
    ],
    ladder: [
      { step: "Name the intervention → list what it can break", if: "" },
      { step: "Match the timing to the list", if: "Two candidates left? The stem has a line ruling one out (normal ECG, clean wound, bland UA, clear lungs)." },
      { step: "Unstable → treat/resuscitate first; never send an unstable patient or failing airway to CT", if: "" },
      { step: "Stable → the least invasive test that confirms it (CXR, UA, duplex, CT abdomen with contrast for leak/abscess)", if: "" }
    ],
    traps: [
      "Fever on day 1 isn't automatically atelectasis; look for something worse (necrotizing infection, leak in a high-risk anastomosis, aspiration).",
      "Post-op MI is often SILENT (days 1–3): hypotension, new AF, dyspnea, confusion → ECG + troponin.",
      "A wound that drains salmon-colored fluid on day 5–8 = fascial dehiscence, not just a wound infection."
    ],
    pearls: ["The attending's line: 'post-op complication comes from the intervention.' Say the operation out loud before you read the options."],
    checks: [
      { q: "Day 7 after low anterior resection: fever, tachycardia, LLQ pain, feculent drain output. Complication?", a: "Anastomotic leak → CT with contrast; drain/re-operate depending on stability." },
      { q: "Day 4 after hip replacement with a Foley: fever, dysuria. Cause?", a: "UTI (days 3–5, Foley)." }
    ]
  },
  {
    id: "frSepsis", system: "periop", final: true, title: "Final review: septic shock, pressors, empiric antibiotics", ch: "Final review (attending) · Surviving Sepsis Campaign",
    one: "Septic shock: 30 mL/kg crystalloid → norepinephrine (MAP ≥65) → cultures + empiric broad-spectrum antibiotics within 1 hour → source control. Second pressor = vasopressin, not phenylephrine.",
    mech: [
      "Sepsis = infection + organ dysfunction. Septic shock = needs vasopressors to keep MAP ≥65 AND lactate >2 despite fluids.",
      "Distributive physiology: cytokines → vasodilation + capillary leak → low SVR, warm extremities early, high cardiac output, low filling pressures. Fluids refill the tank; pressors tighten the pipes.",
      "Norepinephrine (α1 > β1): raises SVR with some inotropy → first-line. Vasopressin (V1): add-on to reduce norepinephrine dose. Epinephrine: third. Dobutamine: if cardiac output stays low (septic cardiomyopathy).",
      "Phenylephrine (pure α1): no inotropy, can drop cardiac output and cause reflex bradycardia. Its niches: NEUROGENIC shock (with norepinephrine), anesthesia-induced vasodilation in the OR, or when tachyarrhythmias limit other agents.",
      "Post-op infection: cultures (blood ± urine, sputum, wound, drain) BEFORE antibiotics if it doesn't delay them, then empiric broad-spectrum coverage aimed at the likely source (abdominal → gram-negatives + anaerobes, e.g. pip-tazo; line → add vancomycin), then de-escalate by culture.",
      "Source control decides survival: drain the abscess, debride necrosis, remove the infected line, re-operate on a leak."
    ],
    ladder: [
      { step: "Two large-bore IVs, lactate, cultures", if: "" },
      { step: "30 mL/kg balanced crystalloid within 3 h (reassess after each bolus)", if: "Watch for overload in HF/ESRD." },
      { step: "MAP still <65 → norepinephrine (can start peripherally)", if: "" },
      { step: "Rising norepinephrine dose → add vasopressin → then epinephrine; low cardiac output → dobutamine", if: "Refractory → hydrocortisone." },
      { step: "Antibiotics within 1 h + source control (drain, debride, remove line, operate)", if: "" }
    ],
    traps: [
      "Fix: the attending's note said 'nora, then phenyl'. On the exam, the second agent in SEPTIC shock is vasopressin. Phenylephrine fits neurogenic shock or OR vasodilation.",
      "Don't delay antibiotics waiting for imaging or cultures that can't be drawn quickly.",
      "Hypotension + bradycardia + warm skin after spinal injury = neurogenic, not septic."
    ],
    pearls: ["Shock sorter: cold + low output = hypovolemic/cardiogenic/obstructive; warm + high output = distributive (septic, anaphylactic, neurogenic → warm but bradycardic)."],
    checks: [
      { q: "Post-op septic shock on norepinephrine 0.25 μg/kg/min, MAP still 60. Add?", a: "Vasopressin." },
      { q: "T4 cord injury, BP 80/40, HR 48, warm. Pressor?", a: "Norepinephrine ± phenylephrine (neurogenic shock); atropine for bradycardia." }
    ]
  },
  {
    id: "frLungs", system: "periop", final: true, title: "Final review: atelectasis, aspiration (48 h rule), ARDS vs CHF, fat embolism", ch: "Final review (attending)",
    one: "Atelectasis = bilateral basal collapse day 1–2 → incentive spirometry. Aspiration = chemical pneumonitis first → supportive 48 h; antibiotics only if not improving. ARDS = protein-rich LEAK with normal heart pressures; CHF = water pushed out by high LV pressure.",
    mech: [
      "Atelectasis: shallow breathing from pain/opioids/anesthesia + no sighing → dependent alveoli collapse → bilateral, basal, day 1–2, mild hypoxia (shunt) ± low-grade fever. Treat: incentive spirometry, deep breathing, early ambulation, pain control (epidural for thoracoabdominal incisions). Lobar collapse from a mucus plug that doesn't clear → bronchoscopy.",
      "Aspiration: gastric acid burns the airway → chemical PNEUMONITIS within hours (sterile: dyspnea, hypoxia, infiltrate). Antibiotics don't help a chemical burn and breed resistance → supportive care, suction, O2/ventilation. If NOT improving after 48 h, or fever + purulent sputum + new/worsening infiltrate → bacterial aspiration PNEUMONIA → antibiotics (cover anaerobes if poor dentition/abscess).",
      "Where aspirate goes: supine → posterior RUL + superior RLL; upright → basal RLL. Right main bronchus is wider, shorter, more vertical.",
      "ARDS: inflammation injures the alveolar-capillary membrane → PROTEIN-RICH exudate floods alveoli → hyaline membranes → stiff lungs, refractory hypoxemia. Berlin criteria: within 1 week of a trigger, bilateral infiltrates, PaO2/FiO2 ≤300 on PEEP ≥5, NOT explained by heart failure or volume overload (PCWP ≤18 if measured). That's why 'ARDS cannot have CHF'.",
      "ARDS triggers: sepsis (#1), aspiration, pneumonia, pancreatitis, trauma/burns, massive transfusion, TRALI, fat embolism.",
      "Cardiogenic edema: high LV filling pressure pushes WATER out of intact capillaries → crackles, S3, JVD, ↑ BNP, cardiomegaly, effusions, responds to diuretics.",
      "Fat embolism: marrow fat enters the veins DURING the fracture or the surgery (reaming, IM nailing), but the SYNDROME appears 24–72 h later as free fatty acids injure lung and brain capillaries. Triad: hypoxemia + confusion + petechiae (axilla, conjunctiva, oral mucosa). Supportive; prevent with early fixation."
    ],
    ladder: [
      { step: "Post-op hypoxia: O2 → exam → CXR → ABG", if: "" },
      { step: "Bilateral basal opacities day 1–2 → incentive spirometry, ambulate, analgesia", if: "" },
      { step: "Witnessed aspiration → suction, O2/ventilation, no antibiotics → reassess at 48 h", if: "Not improving / fever + purulent sputum → antibiotics." },
      { step: "ARDS → low tidal volume 6 mL/kg ideal body weight, plateau <30, PEEP, conservative fluids, prone if P/F <150", if: "" },
      { step: "Cardiogenic edema → diuretics, nitrates, treat the cause (MI, TACO)", if: "" }
    ],
    traps: [
      "Fat embolism: the fat is released during the trauma/surgery, but you see it 24–72 h later (not at 30 minutes).",
      "Giving antibiotics immediately after a witnessed aspiration is the classic wrong answer.",
      "TRALI (ARDS within 6 h of transfusion, hypotension, normal JVP) vs TACO (cardiogenic, hypertension, JVD, responds to furosemide)."
    ],
    pearls: ["PCWP: ARDS ≤18 (normal), cardiogenic >18.", "Pulmonary contusion: hypoxia worsening over 24–72 h after blunt chest trauma; avoid fluid overload."],
    checks: [
      { q: "Witnessed aspiration in recovery, now hypoxic with RLL infiltrate, afebrile. Antibiotics?", a: "Not yet: supportive; antibiotics only if not improving after ~48 h or signs of infection." },
      { q: "Severe pancreatitis day 2, bilateral infiltrates, P/F 140, PCWP 10. Diagnosis + ventilation?", a: "ARDS → low tidal volume (6 mL/kg IBW), PEEP, plateau <30, prone." }
    ]
  },
  {
    id: "frWound", system: "periop", final: true, title: "Final review: surgical wounds — infection depth, dehiscence, wound classes", ch: "Final review (attending) · CDC SSI definitions",
    one: "Superficial SSI = skin/fat → open and pack. Deep incisional = fascia/muscle (that's 'under the fascia' in your notes) → open, debride, check the fascia. Organ/space = abscess/leak → drain. Class IV dirty wound → therapeutic antibiotics + leave the skin open.",
    mech: [
      "Superficial incisional SSI: skin + subcutaneous tissue, day 5–7, erythema, warmth, purulent drainage → open the incision, drain, pack; antibiotics only if cellulitis spreading or systemic signs.",
      "Deep incisional SSI: involves FASCIA and MUSCLE → open, debride, examine fascial integrity; usually antibiotics.",
      "Organ/space SSI: deep to the fascia, in the operated organ or cavity (intra-abdominal abscess, anastomotic leak) → CT → percutaneous drainage + antibiotics, or re-operation.",
      "Fascial dehiscence: day 5–8, sudden gush of salmon-colored (serosanguinous) fluid, a 'pop' with coughing; risk: infection, obesity, steroids, malnutrition, ↑ intra-abdominal pressure. Cover with sterile moist dressing → OR. Evisceration = emergency.",
      "Wound class predicts infection: Class I CLEAN (no hollow viscus entered: hernia, thyroid, breast, vascular) ~1–2%. Class II CLEAN-CONTAMINATED (GI/GU/respiratory tract entered in a controlled way: elective chole, prepped colectomy, hysterectomy) ~3–10%. Class III CONTAMINATED (gross spillage from the GI tract, major break in sterile technique, fresh open traumatic wound, acute non-purulent inflammation) ~10–20%. Class IV DIRTY (pus, perforated viscus, old traumatic wound with devitalized tissue) ~30–40%.",
      "Prophylaxis: cefazolin (2 g; 3 g if ≥120 kg) within 60 min before incision (vancomycin within 120 min if MRSA/allergy), redose for long cases/major blood loss, stop within 24 h. Colon: add metronidazole (or cefoxitin) + oral antibiotic bowel prep. Clean case with mesh/implant → give prophylaxis.",
      "Dirty wounds: antibiotics are THERAPEUTIC (not prophylaxis), and the skin is left open → delayed primary closure (day 3–5) or healing by secondary intention."
    ],
    ladder: [
      { step: "Red, warm incision ± pus → open the wound, culture, pack", if: "Spreading cellulitis/systemic signs → add antibiotics." },
      { step: "Fever, ileus, tenderness after day 5 with a normal wound → CT abdomen with contrast (abscess/leak) → percutaneous drainage", if: "" },
      { step: "Salmon-colored drainage → probe fascia → dehiscence → moist dressing → OR", if: "" },
      { step: "Necrotizing infection (pain out of proportion, crepitus, gray 'dishwater' fluid, hours post-op) → OR debridement + broad antibiotics (clindamycin)", if: "" }
    ],
    traps: [
      "Antibiotics alone don't treat a wound abscess; opening it does.",
      "Perforated appendix = class IV (dirty); non-perforated inflamed appendix = class III (contaminated); elective colectomy = class II.",
      "Prophylaxis continued for days post-op adds resistance and C. difficile, not protection."
    ],
    pearls: ["Risk factors for SSI: diabetes/hyperglycemia, smoking, obesity, malnutrition, steroids, hypothermia, shaving with razors (clip instead), long operations."],
    checks: [
      { q: "Laparotomy for perforated diverticulitis with purulent peritonitis. Wound class and skin closure?", a: "Class IV dirty → therapeutic antibiotics, leave the skin open (delayed primary closure)." },
      { q: "Day 6: salmon-colored drainage from the midline incision. Next?", a: "Fascial dehiscence → sterile moist dressing → return to the OR." }
    ]
  },
  {
    id: "frPE", system: "vascular", final: true, title: "Final review: PE — Wells → test → treat (heparin, lysis, thrombectomy, IVC filter); pregnancy veins", ch: "Final review (attending) · CHEST/ESC PE guidance",
    one: "Low/moderate probability → D-dimer (negative stops). High → CTPA straight away and start heparin first if no bleeding risk. Unstable → thrombolysis; thrombectomy if lysis is contraindicated or fails. Recurrent PE despite proper anticoagulation (or can't anticoagulate) → IVC filter.",
    mech: [
      "Wells (PE): clinical DVT signs 3, PE most likely diagnosis 3, HR >100 1.5, immobilization ≥3 days or surgery in last 4 weeks 1.5, previous DVT/PE 1.5, hemoptysis 1, active cancer 1.",
      "D-dimer: very sensitive, poorly specific → only useful to RULE OUT in low/moderate probability. Useless after surgery, in pregnancy, cancer, trauma, the elderly (age-adjusted cutoff = age × 10 after 50).",
      "PE = acute RIGHT ventricular failure: a clot raises pulmonary vascular resistance → the thin RV dilates and fails against sudden afterload → septum bows into the LV → LV underfills → hypotension. Signs: JVD, CLEAR lungs, tachycardia, hypoxia, RV dilation on echo, ↑ troponin/BNP, S1Q3T3, right axis, RBBB.",
      "CHF = LEFT ventricular failure: back-pressure into the pulmonary veins → crackles, pulmonary edema, S3, orthopnea.",
      "Massive PE (sustained hypotension) → systemic thrombolysis (tPA). Submassive (RV strain, normal BP) → anticoagulate, monitor; lysis/catheter therapy if they deteriorate. Low risk → anticoagulate (DOAC), consider outpatient.",
      "Thrombectomy (catheter-directed or surgical embolectomy) → unstable AND thrombolysis contraindicated (fresh post-op, recent stroke, bleeding) or failed.",
      "IVC filter: (1) absolute contraindication to anticoagulation (active bleeding, recent intracranial hemorrhage, fresh neurosurgery), (2) major bleeding on anticoagulation, (3) recurrent PE/clot extension DESPITE therapeutic anticoagulation (the attending's line). Not for routine 'extra protection'. Retrieve it when anticoagulation is possible.",
      "Pregnancy: ~85–90% of DVTs are LEFT-sided (the right common iliac artery crosses and compresses the left iliac vein, May-Thurner anatomy, plus the gravid uterus). Postpartum ovarian vein thrombosis is RIGHT-sided in ~80–90% (fever + RLQ pain not responding to antibiotics → CT → anticoagulate). Pregnancy: LMWH (warfarin teratogenic, DOACs avoided); imaging → leg duplex first, then V/Q or CTPA."
    ],
    ladder: [
      { step: "Unstable (shock) + suspected PE → bedside echo (RV dilation) → thrombolysis", if: "Lysis contraindicated/failed → catheter or surgical thrombectomy." },
      { step: "Stable: Wells/clinical gestalt → low (PERC if very low) or moderate → D-dimer → negative: stop; positive → CTPA", if: "" },
      { step: "High probability → CTPA directly; start heparin while waiting if no bleeding contraindication", if: "Contrast allergy / renal failure / pregnancy → V/Q scan, or leg duplex (DVT found = treat)." },
      { step: "Confirmed → anticoagulate (LMWH/UFH → DOAC or warfarin; UFH if may need lysis/surgery or severe renal failure)", if: "Can't anticoagulate, bleeds on it, or recurs despite it → IVC filter." }
    ],
    traps: [
      "Fix: the attending's 'right iliac vein in pregnancy' — pregnancy DVT is LEFT-sided; the right side is ovarian vein thrombosis postpartum.",
      "Don't order a D-dimer in a high-probability patient (a negative won't reassure you) or after surgery (it's always up).",
      "New PE while on therapeutic heparin in a stable patient → IVC filter, not lysis."
    ],
    pearls: ["Heparin-induced thrombocytopenia can cause 'recurrent clots on heparin' too — check platelets before blaming treatment failure."],
    checks: [
      { q: "Post-op day 3, sudden dyspnea, HR 118, Wells high, stable BP. First?", a: "Start heparin (if no bleeding contraindication) and get CTPA." },
      { q: "Massive PE, BP 70/40, 2 days after craniotomy. Treatment?", a: "Thrombolysis contraindicated → catheter or surgical thrombectomy." },
      { q: "Stable patient with new PE despite therapeutic heparin. Next?", a: "IVC filter (check platelets for HIT)." }
    ]
  },
  {
    id: "frCardiac", system: "periop", final: true, title: "Final review: chest pain, STEMI 90-minute rule, NSTEMI timing, CABG, post-MI complications & Dressler", ch: "Final review (attending) · ACC/AHA ACS guidance",
    one: "STEMI: PCI within 90 min if available (≤120 min with transfer); otherwise fibrinolysis within 30 min, then angiography; failed reperfusion → rescue PCI; left main/3-vessel (esp. diabetes) or failed PCI → CABG. Post-MI: arrhythmia day 0–1, rupture day 3–14, Dressler weeks later.",
    mech: [
      "MI less likely when the pain is sharp/stabbing or pleuritic, changes with position or movement, is reproducible on palpation, or the patient is young without risk factors (think pericarditis, musculoskeletal, PE, pneumothorax).",
      "STEMI = complete occlusion → time is muscle. Door-to-balloon ≤90 min (first medical contact to device ≤120 min if transferring). If PCI can't happen in time → fibrinolysis within 30 min of arrival (no contraindications: prior ICH, recent stroke/surgery/bleeding, uncontrolled HTN, dissection) → transfer for angiography in 3–24 h. Lysis fails (pain persists, ST elevation doesn't fall ≥50% at 60–90 min) → rescue PCI.",
      "CABG when: PCI fails or flow can't be restored, left main disease, 3-vessel disease (especially diabetes or reduced EF), or a mechanical complication needing surgery anyway (papillary muscle or septal rupture).",
      "NSTEMI/unstable angina = partial occlusion → anti-ischemic + antithrombotic first; invasive timing by risk: IMMEDIATE (<2 h) for refractory angina, acute heart failure/cardiogenic shock, hemodynamic or electrical instability (VT/VF), new mitral regurgitation; EARLY (<24 h) for rising troponin, dynamic ST changes, high GRACE; otherwise delayed/ischemia-guided. 'Recurrent pain' and 'CHF' in your notes = immediate.",
      "Post-MI complications follow the healing timeline: day 0–1 necrosis → arrhythmias (VF = main early death), cardiogenic shock. Day 1–3 → fibrinous pericarditis (rub). Day 3–14 → macrophages soften the infarct → RUPTURE: papillary muscle (inferior MI, posteromedial; acute MR → flash pulmonary edema, holosystolic murmur), interventricular septum (new harsh murmur, O2 step-up RA→RV), free wall (tamponade → PEA, sudden death). Weeks–months → Dressler (autoimmune pericarditis: fever, pleuritic pain, rub, effusion; NSAIDs/aspirin + colchicine, avoid steroids early), LV aneurysm (persistent ST elevation, HF, mural thrombus → stroke), mural thrombus.",
      "Peri-op MI: highest risk days 1–3, often painless → unexplained hypotension, new AF, dyspnea, confusion → ECG + troponin."
    ],
    ladder: [
      { step: "Chest pain → ECG within 10 min, troponin, aspirin", if: "" },
      { step: "STEMI → PCI ≤90 min available? Yes → PCI. No → fibrinolysis ≤30 min → angiography 3–24 h", if: "Failed lysis → rescue PCI. Failed PCI / left main / 3-vessel + DM → CABG." },
      { step: "NSTEMI → aspirin + P2Y12 + anticoagulant + β-blocker/nitrates/statin → invasive timing by risk", if: "Refractory pain, HF, shock, VT/VF → immediate cath." },
      { step: "New murmur/pulmonary edema/hypotension days 3–14 → echo → surgery for papillary/septal/free wall rupture", if: "" }
    ],
    traps: [
      "Post-MI pericarditis day 1–3 ≠ Dressler (weeks). Both: pleuritic pain + rub.",
      "Persistent ST elevation weeks after an MI = LV aneurysm, not a new infarct.",
      "Avoid fibrinolytics in aortic dissection presenting with inferior STEMI."
    ],
    pearls: ["Pre-op: active cardiac conditions (ACS, decompensated HF, significant arrhythmia, severe valve disease) postpone elective surgery. ≥4 METs → proceed without stress testing."],
    checks: [
      { q: "Anterior STEMI at a hospital without cath lab; transfer would take 150 min. Next?", a: "Fibrinolysis within 30 min, then transfer for angiography." },
      { q: "Day 5 after inferior MI: sudden pulmonary edema, new holosystolic apical murmur. Cause?", a: "Papillary muscle rupture → echo → emergency surgery." },
      { q: "3 weeks after MI: fever, pleuritic pain, rub, effusion. Diagnosis + treatment?", a: "Dressler syndrome → aspirin/NSAIDs + colchicine." }
    ]
  },
  {
    id: "frValveAorta", system: "vascular", final: true, title: "Final review: aortic stenosis decisions + aortic dissection next steps", ch: "Final review (attending) · ACC/AHA valve & aortic guidance",
    one: "Severe AS + any symptom (Syncope, Angina, Dyspnea/heart failure) → valve replacement (TAVR/SAVR). Dissection: β-blocker first (HR <60, SBP 100–120) → CTA (TEE if unstable) → Type A surgery, Type B medical (TEVAR if complicated).",
    mech: [
      "AS: calcified/bicuspid valve → fixed outflow obstruction → LV hypertrophy → symptoms when the valve area falls below ~1 cm². Untreated survival after symptoms: angina ~5 y, syncope ~3 y, heart failure ~2 y → symptomatic severe AS = replace the valve.",
      "Murmur: crescendo-decrescendo systolic at the 2nd right ICS → carotids, soft/absent S2, pulsus parvus et tardus. Severity on echo: area <1 cm², mean gradient ≥40, velocity ≥4 m/s.",
      "AS with heart failure (dyspnea, edema, swollen legs) is STILL a class I indication for valve replacement. Medical therapy (cautious diuretics) is only palliation for those too frail for TAVR/SAVR. Heart transplant is for end-stage cardiomyopathy, not AS.",
      "AS before noncardiac surgery: fixed output can't compensate for anesthesia vasodilation → hypotension → ↓ coronary perfusion → arrest. New murmur before elective surgery → echo; symptomatic severe AS → fix the valve first.",
      "Dissection: intimal tear → blood splits the media → false lumen. Shear stress (dP/dt) drives propagation → lower HR first, then BP. Vasodilator first = reflex tachycardia = more shear.",
      "Stanford A (ascending, ± arch) → rupture into pericardium (tamponade), AR, coronary occlusion → emergency surgery. Stanford B (distal to left subclavian) → medical; TEVAR if complicated: malperfusion (mesenteric, renal, limb), rupture/impending rupture, refractory pain or HTN, rapid expansion."
    ],
    ladder: [
      { step: "Suspect dissection (tearing pain to back, arm BP difference, AR murmur, widened mediastinum)", if: "" },
      { step: "IV β-blocker (esmolol/labetalol) → HR <60 → SBP 100–120 with nitroprusside if needed; opioids for pain", if: "β-blocker contraindicated → diltiazem/verapamil." },
      { step: "Stable → CTA; unstable or renal failure → TEE (bedside); MRI if contrast allergy and stable", if: "" },
      { step: "Type A → OR now; Type B → ICU medical; complicated B → TEVAR", if: "No anticoagulants or thrombolytics." },
      { step: "AS: symptoms or EF <50% with severe AS → TAVR (older/high risk) or SAVR (younger, bicuspid needing other surgery)", if: "Too frail → palliative medical care." }
    ],
    traps: [
      "Fix: the attending's 'swollen legs → medical/transplant' — for AS, heart failure symptoms are an indication for valve REPLACEMENT; medical-only is for patients who can't undergo TAVR/SAVR.",
      "Nitroprusside before the β-blocker in dissection is the wrong order.",
      "Inferior STEMI + tearing back pain + arm BP difference = dissection into the RCA → no lysis."
    ],
    pearls: ["Young dissection: Marfan, Turner, bicuspid valve, coarctation, Loeys-Dietz, vascular Ehlers-Danlos, pregnancy, cocaine."],
    checks: [
      { q: "Severe AS, exertional syncope, 79 years old. Treatment?", a: "Valve replacement (TAVR)." },
      { q: "Type B dissection with rising creatinine and absent left femoral pulse. Treatment?", a: "Complicated (malperfusion) → TEVAR." }
    ]
  },
  {
    id: "frAKI", system: "periop", final: true, title: "Final review: post-op AKI — prerenal vs ATN vs AIN vs postrenal", ch: "Final review (attending)",
    one: "Post-op oliguria: check/flush the Foley first → fluid bolus → labs. Prerenal: BUN:Cr >20, FENa <1%, bland urine. ATN: muddy brown casts, FENa >2%. AIN: drug + fever/rash/eosinophilia, WBC casts. Postrenal: hydronephrosis.",
    mech: [
      "Prerenal: kidney is healthy but underperfused (hypovolemia, hemorrhage, third-spacing, HF, early sepsis, NSAIDs/ACE inhibitors) → tubules avidly reabsorb Na and urea → BUN:Cr >20, FENa <1% (FEUrea <35% if on diuretics), urine Na <20, urine osm >500, bland sediment/hyaline casts. Responds to fluid.",
      "ATN: prolonged ischemia (sustained hypotension) or nephrotoxins (IV contrast, aminoglycosides, myoglobin from rhabdo/crush, hemoglobin, cisplatin, amphotericin) → tubular cells die and slough → muddy brown granular casts, renal tubular epithelial cells, can't concentrate (osm <350) or hold Na (FENa >2%, urine Na >40). Doesn't respond to fluid. Phases: initiation → oliguric → polyuric recovery (watch K, Mg, phosphate).",
      "AIN: hypersensitivity to drugs (penicillins/cephalosporins, NSAIDs, PPIs, diuretics, sulfa, rifampin) or infection → interstitial inflammation → fever, rash, arthralgia, eosinophilia/eosinophiluria, WBC casts, sterile pyuria, 1–2 weeks after starting the drug. Stop the drug ± steroids.",
      "Postrenal: obstruction (blocked/kinked Foley, BPH, stones, pelvic tumor, iatrogenic ureteral injury in pelvic/colorectal surgery) → hydronephrosis on US; anuria = suspect obstruction. Relieve it (flush/replace Foley, nephrostomy/stent). Post-obstructive diuresis afterward.",
      "Rhabdomyolysis (crush, compartment syndrome, prolonged immobilization, reperfusion): dipstick blood + but no RBCs, CK >5000, hyperkalemia → aggressive fluids (UOP 200–300 mL/h).",
      "Abdominal compartment syndrome: tense abdomen after massive resuscitation/surgery, ↑ peak airway pressure, oliguria; bladder pressure >20 mmHg with organ dysfunction → decompressive laparotomy."
    ],
    ladder: [
      { step: "Low urine output post-op → check/flush the Foley (bladder scan)", if: "" },
      { step: "Volume status + fluid bolus (if not overloaded)", if: "" },
      { step: "BMP, BUN:Cr, urine Na/osm, FENa (FEUrea on diuretics), urinalysis + sediment, CK", if: "" },
      { step: "Renal US if obstruction suspected; stop nephrotoxins; renally dose drugs", if: "" },
      { step: "Dialysis if refractory: Acidosis, Electrolytes (K), Intoxication, Overload, Uremia (AEIOU)", if: "" }
    ],
    traps: [
      "Muddy brown casts = ATN; WBC casts + eosinophils = AIN; RBC casts = glomerulonephritis (not a surgical AKI).",
      "FENa is falsely high on diuretics → use FEUrea.",
      "Bilateral ureteral injury or catheter blockage → sudden anuria; unilateral injury may present as flank pain/urinoma days later."
    ],
    pearls: ["Contrast nephropathy: creatinine peaks 3–5 days after contrast; prevent with isotonic IV fluids in high-risk patients."],
    checks: [
      { q: "Day 1 after AAA repair (hypotension intra-op): oliguria not responding to fluids, muddy brown casts, FENa 3%. Diagnosis?", a: "ATN (ischemic)." },
      { q: "Day 10 on nafcillin: rash, fever, rising creatinine, eosinophiluria. Diagnosis + step?", a: "AIN → stop the drug (± steroids)." },
      { q: "Post-op anuria, palpable bladder. First step?", a: "Check/flush or replace the Foley (postrenal obstruction)." }
    ]
  }
);

LOOKALIKES.push(
  {
    id: "frTimelineTable", system: "periop", title: "Final review: post-op complications by time",
    cols: ["Hours / intra-op", "Days 1–2", "Days 3–5", "Days 5–7", "Days 5–10", "Days 5+", "Any time"],
    rows: [
      ["Think", "Bleeding, malignant hyperthermia, transfusion reaction, necrotizing infection, hypercapnia", "Atelectasis, aspiration, silent MI (days 1–3)", "UTI (Foley), pneumonia", "Wound infection, fascial dehiscence (salmon fluid)", "Anastomotic leak, intra-abdominal abscess", "DVT/PE", "Drug fever, line infection, C. difficile"],
      ["Test", "Hb, ECG, EtCO2/temp, wound exam", "CXR, ECG/troponin", "UA, CXR", "Wound exam", "CT with contrast", "Duplex / CTPA", "Cultures, stool C. diff"],
      ["Do", "Resuscitate/OR, dantrolene, stop transfusion, debride", "Spirometry; supportive 48 h for aspiration", "Antibiotics, remove Foley", "Open + pack; dehiscence → OR", "Drain / re-operate + antibiotics", "Anticoagulate", "Stop drug, remove line, vancomycin/fidaxomicin"]
    ],
    sep: "Say the operation, then the day: that names the complication."
  },
  {
    id: "frPressors", system: "periop", title: "Final review: shock types and the right pressor",
    cols: ["Septic", "Hypovolemic / hemorrhagic", "Cardiogenic", "Obstructive (tension PTX, tamponade, PE)", "Neurogenic", "Anaphylactic"],
    rows: [
      ["Skin / HR", "Warm early, tachycardic", "Cold, tachycardic, flat veins", "Cold, JVD, crackles", "JVD, clear lungs (PTX/tamponade/PE)", "WARM + BRADYCARDIC", "Warm, flushed, wheeze, angioedema"],
      ["CO / SVR / PCWP", "↑ / ↓ / ↓", "↓ / ↑ / ↓", "↓ / ↑ / ↑", "↓ / ↑ / ↓ (PE) or equalized (tamponade)", "↓ / ↓ / ↓", "↑ / ↓ / ↓"],
      ["First move", "30 mL/kg crystalloid + antibiotics ≤1 h", "Stop bleeding + blood (1:1:1)", "Revascularize; avoid big fluid loads", "Fix the obstruction (needle, pericardiocentesis, lysis)", "Fluids", "IM epinephrine"],
      ["Pressor", "Norepinephrine → vasopressin → epinephrine", "None (pressors don't replace blood)", "Norepinephrine ± dobutamine; IABP", "Bridge only", "Norepinephrine / phenylephrine ± atropine", "Epinephrine"]
    ],
    sep: "Second pressor in sepsis = vasopressin. Phenylephrine = neurogenic shock or OR vasodilation."
  },
  {
    id: "frLungTable", system: "periop", title: "Final review: post-op hypoxia sorter",
    cols: ["Atelectasis", "Aspiration pneumonitis", "Aspiration pneumonia", "ARDS", "Cardiogenic edema / TACO", "PE", "Fat embolism"],
    rows: [
      ["When", "Day 1–2", "Hours after the event", ">48 h, or not improving", "Within 1 week of a trigger", "Any time post-op", "Days 5+ typical (any time)", "24–72 h after fracture/fixation"],
      ["Clue", "Bilateral basal, shallow breathing", "Witnessed vomit, sudden hypoxia", "Fever, purulent sputum, worsening infiltrate", "Bilateral infiltrates, P/F ≤300, PCWP ≤18", "Crackles, JVD, S3, ↑ BNP, HTN", "Clear lungs, JVD, tachycardia", "Petechiae + confusion + hypoxemia"],
      ["Fluid", "—", "Chemical burn", "Infected", "PROTEIN-rich leak", "WATER (hydrostatic)", "—", "—"],
      ["Treat", "Incentive spirometry, ambulate", "Supportive, NO antibiotics yet", "Antibiotics (± anaerobes)", "Low tidal volume, PEEP, prone", "Diuretics, nitrates", "Heparin; lysis if unstable", "Supportive"]
    ],
    sep: "ARDS = leak with normal heart pressures; CHF = water pushed out by a high LV pressure."
  },
  {
    id: "frWoundClass", system: "periop", title: "Final review: wound classes",
    cols: ["I Clean", "II Clean-contaminated", "III Contaminated", "IV Dirty"],
    rows: [
      ["Definition", "No hollow viscus entered; no inflammation", "GI/GU/respiratory tract entered under control", "Gross GI spillage, sterile break, fresh open trauma, acute non-purulent inflammation", "Pus, perforated viscus, old trauma with dead tissue"],
      ["Examples", "Hernia, thyroid, breast, vascular", "Elective chole, prepped colectomy, hysterectomy", "Spill during bowel surgery, non-perforated appendicitis", "Perforated diverticulitis/appendix, abscess"],
      ["SSI risk", "~1–2%", "~3–10%", "~10–20%", "~30–40%"],
      ["Antibiotics", "Only with implant/mesh", "Cefazolin (+ metronidazole for colon) ≤60 min before incision", "Prophylaxis ± therapeutic", "Therapeutic course"],
      ["Skin", "Close", "Close", "Close or delayed", "Leave OPEN (delayed primary closure)"]
    ],
    sep: "Was a viscus opened? Under control (II), with spill (III), or already perforated/pus (IV)?"
  },
  {
    id: "frPostMI", system: "periop", title: "Final review: post-MI complications by time",
    cols: ["0–24 h", "1–3 days", "3–14 days: papillary muscle", "3–14 days: septum", "3–14 days: free wall", "2 weeks – months"],
    rows: [
      ["Pathology", "Ischemic myocardium", "Fibrinous pericarditis", "Rupture (inferior MI)", "Rupture", "Rupture", "Dressler (autoimmune), LV aneurysm, mural thrombus"],
      ["Clue", "VF/VT, cardiogenic shock", "Pleuritic pain, rub", "Flash pulmonary edema, new holosystolic apical murmur", "New harsh holosystolic murmur, O2 step-up in RV", "Tamponade → PEA, sudden death", "Fever + rub + effusion (Dressler); persistent ST ↑ (aneurysm); embolic stroke"],
      ["Do", "Defibrillate, revascularize", "Aspirin (avoid NSAIDs early)", "Echo → surgery (afterload reduction, IABP bridge)", "Echo → surgery", "Pericardiocentesis → surgery", "NSAIDs/aspirin + colchicine; anticoagulate thrombus"]
    ],
    sep: "Day 1–3 pericarditis vs Dressler at weeks; days 3–14 = rupture window."
  },
  {
    id: "frAKITable", system: "periop", title: "Final review: AKI types",
    cols: ["Prerenal", "ATN", "AIN", "Postrenal"],
    rows: [
      ["Cause", "Hypovolemia, bleeding, HF, NSAIDs/ACEi", "Prolonged hypotension, contrast, aminoglycosides, myoglobin", "Penicillins/cephalosporins, NSAIDs, PPIs, diuretics, sulfa", "Blocked Foley, BPH, stones, ureteral injury"],
      ["BUN:Cr", ">20", "<15", "<15", "Variable"],
      ["FENa", "<1% (FEUrea <35%)", ">2%", ">1%", ">2% later"],
      ["Urine osm / Na", ">500 / <20", "<350 / >40", "—", "—"],
      ["Sediment", "Bland, hyaline casts", "Muddy brown granular casts", "WBC casts, eosinophils, sterile pyuria", "Bland"],
      ["Clue / fix", "Responds to fluid", "Supportive, stop toxins, dialysis if needed", "Fever, rash, eosinophilia → stop drug ± steroids", "Hydronephrosis/anuria → relieve obstruction"]
    ],
    sep: "Post-op oliguria: Foley first, fluid second, labs third."
  }
);

QUESTIONS.push(
  {
    id: "fr1", hard: true, final: true, system: "periop", topic: "frSepsis",
    stem: "Two days after a sigmoid colectomy, a 68-year-old man has fever 39.2°C, HR 124/min, BP 78/42 mm Hg and lactate 5.1 mmol/L. After 30 mL/kg of lactated Ringer solution and piperacillin-tazobactam, BP is 82/46 mm Hg on norepinephrine 0.3 μg/kg/min. CT shows a pelvic collection with gas. Besides percutaneous drainage, which is the most appropriate addition?",
    options: [
      { t: "Phenylephrine infusion", why: "Pure α agent without inotropy; not the guideline second agent in septic shock." },
      { t: "Vasopressin infusion", why: "Correct. Second-line vasopressor in septic shock to raise MAP and spare norepinephrine." },
      { t: "Dopamine infusion", why: "More arrhythmias; not preferred." },
      { t: "Another 4 L of crystalloid regardless of response", why: "Fluids should be guided by reassessment; more volume won't fix refractory vasodilation." },
      { t: "Stop antibiotics until cultures result", why: "Antibiotics must continue; source control + antibiotics." }
    ],
    a: 1, takeaway: "Septic shock: fluids → norepinephrine → vasopressin → epinephrine; antibiotics within 1 h + source control."
  },
  {
    id: "fr2", hard: true, final: true, system: "periop", topic: "frLungs",
    stem: "During emergence from anesthesia after an appendectomy, a 34-year-old woman vomits and aspirates. One hour later she has SpO2 89% on room air, wheezes, and a new right lower lobe infiltrate. Temperature 37.6°C, WBC 11,000/mm³. She improves to 95% on 4 L nasal cannula. Which is the most appropriate management?",
    options: [
      { t: "Start ampicillin-sulbactam now", why: "Early chemical pneumonitis is sterile; prophylactic antibiotics don't help and select resistance." },
      { t: "Supportive care with oxygen and reassessment over the next 48 hours", why: "Correct. Treat the chemical pneumonitis supportively; antibiotics if she fails to improve or develops signs of infection after ~48 h." },
      { t: "High-dose corticosteroids", why: "No benefit for aspiration pneumonitis." },
      { t: "Bronchoscopy with lavage of the whole lung", why: "Bronchoscopy only for large particulate obstruction." },
      { t: "CT pulmonary angiography", why: "Witnessed aspiration explains the picture." }
    ],
    a: 1, takeaway: "Aspiration pneumonitis: supportive first; antibiotics only if not improving after ~48 h or clear infection."
  },
  {
    id: "fr3", hard: true, final: true, system: "periop", topic: "frLungs",
    stem: "On day 3 of severe necrotizing pancreatitis, a 51-year-old man is intubated. FiO2 0.8 with PEEP 10 gives PaO2 88 mm Hg. CXR shows bilateral diffuse infiltrates. Echo shows normal LV function; PCWP is 11 mm Hg. Which ventilator strategy improves survival?",
    options: [
      { t: "Tidal volume 10 mL/kg actual body weight to recruit alveoli", why: "Large tidal volumes cause volutrauma and raise mortality." },
      { t: "Tidal volume 6 mL/kg ideal body weight with plateau pressure <30 cm H2O", why: "Correct. ARDS (P/F 110, PCWP normal): low-tidal-volume lung-protective ventilation; prone positioning for P/F <150." },
      { t: "Aggressive IV furosemide to remove edema fluid", why: "This is a protein-rich capillary leak with normal heart pressures, not cardiogenic edema." },
      { t: "Zero PEEP to reduce barotrauma", why: "PEEP keeps alveoli open in ARDS." },
      { t: "Inhaled nitric oxide as first-line", why: "Improves oxygenation transiently without survival benefit." }
    ],
    a: 1, takeaway: "ARDS = leak with normal PCWP → 6 mL/kg IBW, plateau <30, PEEP, prone if severe."
  },
  {
    id: "fr4", hard: true, final: true, system: "periop", topic: "frWound",
    stem: "A 59-year-old woman undergoes laparotomy for a perforated sigmoid diverticulum with feculent peritonitis. A Hartmann procedure is completed. Which is the most appropriate management of the skin incision and antibiotics?",
    options: [
      { t: "Close the skin primarily; give one dose of cefazolin", why: "Class IV dirty wound: closing the skin invites wound infection; one prophylactic dose isn't enough." },
      { t: "Leave the skin open for delayed primary closure; continue therapeutic antibiotics", why: "Correct. Dirty (class IV) wound: therapeutic antibiotic course and leave the skin open." },
      { t: "Close the skin and continue cefazolin for 7 days", why: "Wrong spectrum (no anaerobic coverage) and the skin should be left open." },
      { t: "Close the skin over a subcutaneous drain; no antibiotics", why: "Peritonitis requires therapeutic antibiotics." },
      { t: "Leave the fascia open and pack the abdomen", why: "Open abdomen is for damage control or compartment syndrome, not routine." }
    ],
    a: 1, takeaway: "Class IV (pus, perforated viscus) → therapeutic antibiotics + leave the skin open."
  },
  {
    id: "fr5", hard: true, final: true, system: "vascular", topic: "frPE",
    stem: "On day 4 after a total knee arthroplasty, a 70-year-old woman has sudden dyspnea and pleuritic chest pain. HR 112/min, BP 128/76 mm Hg, SpO2 91% on room air. Lungs are clear. The left calf is swollen. Creatinine is normal. There is no bleeding from the incision. Which is the most appropriate next step?",
    options: [
      { t: "D-dimer and image only if positive", why: "High pretest probability and recent surgery: D-dimer can't rule out PE here." },
      { t: "Start heparin and obtain CT pulmonary angiography", why: "Correct. High probability, stable, no contraindication → anticoagulate while confirming with CTPA." },
      { t: "Systemic thrombolysis", why: "She is normotensive; lysis is for massive PE." },
      { t: "Place an IVC filter", why: "Only if she can't be anticoagulated, bleeds on it, or recurs despite it." },
      { t: "Surgical embolectomy", why: "For unstable patients in whom lysis is contraindicated or failed." }
    ],
    a: 1, takeaway: "High-probability PE, stable → heparin + CTPA. D-dimer only for low/moderate probability."
  },
  {
    id: "fr6", hard: true, final: true, system: "vascular", topic: "frPE",
    stem: "A 63-year-old man on therapeutic-range intravenous heparin for a femoral DVT and PE (PTT consistently in range, platelets stable at 240,000/mm³) develops new pleuritic pain; CTPA shows new emboli in the left lower lobe. He is hemodynamically stable. Which is the most appropriate next step?",
    options: [
      { t: "Systemic thrombolysis", why: "He is stable; lysis is for hemodynamic compromise." },
      { t: "Place an inferior vena cava filter and continue anticoagulation", why: "Correct. Recurrent PE despite adequate anticoagulation (platelets stable, so not HIT) → IVC filter." },
      { t: "Switch to argatroban", why: "Platelets are stable: no evidence of HIT." },
      { t: "Stop anticoagulation", why: "He still needs anticoagulation." },
      { t: "Surgical embolectomy", why: "Reserved for unstable patients." }
    ],
    a: 1, takeaway: "IVC filter: can't anticoagulate, bleeds on it, or recurrent PE despite it. Check platelets for HIT first."
  },
  {
    id: "fr7", hard: true, final: true, system: "periop", topic: "frCardiac",
    stem: "A 58-year-old man arrives at a rural hospital 2 hours after onset of crushing chest pain. ECG shows 3-mm ST elevation in V1–V4. The nearest PCI-capable center is 150 minutes away by transfer. He has no history of stroke, bleeding, or recent surgery. BP 142/84 mm Hg. Aspirin has been given. Which is the most appropriate next step?",
    options: [
      { t: "Transfer for primary PCI", why: "Transfer delay exceeds 120 min from first contact; fibrinolysis first." },
      { t: "Fibrinolytic therapy now, then transfer for angiography", why: "Correct. STEMI with no timely PCI and no contraindications → lysis within 30 min, then angiography in 3–24 h (rescue PCI if it fails)." },
      { t: "Emergency CABG", why: "CABG for failed PCI, left main/3-vessel disease, or mechanical complications." },
      { t: "Heparin and troponin, decide in 6 hours", why: "STEMI is time-critical." },
      { t: "Stress test", why: "Contraindicated in acute MI." }
    ],
    a: 1, takeaway: "STEMI: PCI ≤90 min (≤120 with transfer); otherwise fibrinolysis ≤30 min → angiography; failed → rescue PCI."
  },
  {
    id: "fr8", hard: true, final: true, system: "periop", topic: "frCardiac",
    stem: "Five days after an inferior STEMI treated late, a 66-year-old woman develops sudden severe dyspnea. HR 120/min, BP 88/50 mm Hg, diffuse crackles, and a new holosystolic murmur at the apex radiating to the axilla. Which is the most likely cause?",
    options: [
      { t: "Dressler syndrome", why: "Occurs weeks later: fever, pleuritic pain, rub." },
      { t: "Papillary muscle rupture", why: "Correct. Days 3–14 after inferior MI (posteromedial papillary muscle, single blood supply) → acute MR → flash pulmonary edema." },
      { t: "Interventricular septal rupture", why: "Harsh holosystolic murmur at the left sternal border with an O2 step-up; less pulmonary edema-dominant." },
      { t: "LV free wall rupture", why: "Causes tamponade/PEA, not a new murmur with pulmonary edema." },
      { t: "LV aneurysm", why: "Weeks–months, persistent ST elevation, HF, thrombus." }
    ],
    a: 1, takeaway: "Days 3–14 post-MI = rupture window: papillary (acute MR), septum (VSD), free wall (tamponade)."
  },
  {
    id: "fr9", hard: true, final: true, system: "vascular", topic: "frValveAorta",
    stem: "A 61-year-old man with hypertension has sudden tearing chest pain radiating to the back. BP 186/104 mm Hg right arm, 154/90 left arm; HR 104/min. CTA shows a dissection limited to the descending thoracic aorta beginning distal to the left subclavian artery; renal and mesenteric arteries fill normally. Which is the most appropriate initial management?",
    options: [
      { t: "IV nitroprusside alone", why: "A vasodilator without prior β-blockade causes reflex tachycardia and more shear." },
      { t: "IV esmolol to HR <60, then add nitroprusside if SBP stays >120", why: "Correct. Uncomplicated Type B → medical: β-blocker first, then vasodilator." },
      { t: "Emergency open ascending aortic replacement", why: "For Type A (ascending)." },
      { t: "Thoracic endovascular repair today", why: "TEVAR for complicated Type B (malperfusion, rupture, refractory pain/HTN, expansion)." },
      { t: "Heparin infusion", why: "Anticoagulation is contraindicated in dissection." }
    ],
    a: 1, takeaway: "Dissection: β-blocker first (HR <60, SBP 100–120) → Type A surgery, Type B medical, complicated B → TEVAR."
  },
  {
    id: "fr10", hard: true, final: true, system: "vascular", topic: "frValveAorta",
    stem: "An 80-year-old woman has progressive dyspnea on exertion, orthopnea and bilateral leg edema. There is a 4/6 late-peaking systolic murmur at the right second intercostal space and a soft S2. Echo: aortic valve area 0.7 cm², mean gradient 48 mm Hg, EF 50%. She lives independently and has no other major illness. Which is the most appropriate management?",
    options: [
      { t: "Diuretics and observation; valve replacement is not indicated once heart failure develops", why: "Heart failure from severe AS is an indication FOR valve replacement." },
      { t: "Transcatheter aortic valve replacement", why: "Correct. Symptomatic severe AS (heart failure) → valve replacement; TAVR at 80." },
      { t: "Heart transplant evaluation", why: "Transplant is for end-stage cardiomyopathy, not valve stenosis." },
      { t: "β-blocker titration", why: "Doesn't relieve fixed obstruction and can worsen output." },
      { t: "Balloon valvuloplasty as definitive therapy", why: "Only a temporary bridge; restenosis is rapid." }
    ],
    a: 1, takeaway: "Symptomatic severe AS (syncope, angina, dyspnea/HF) → replace the valve (TAVR/SAVR)."
  },
  {
    id: "fr11", hard: true, final: true, system: "periop", topic: "frAKI",
    stem: "On day 2 after an emergency repair of a ruptured abdominal aortic aneurysm (intraoperative hypotension for 40 minutes, 3 L crystalloid resuscitation, no IV contrast), a 74-year-old man's urine output is 10 mL/h. The Foley flushes easily; bladder scan shows 20 mL. A 1-L bolus does not change output. Creatinine 2.9 mg/dL (1.0 pre-op), BUN 38 mg/dL. FENa 3.2%. Urine sediment shows muddy brown granular casts. Which is the most likely diagnosis?",
    options: [
      { t: "Prerenal azotemia", why: "BUN:Cr ~13, FENa >2%, no response to fluid." },
      { t: "Acute tubular necrosis", why: "Correct. Prolonged ischemia → dead tubular cells → muddy brown casts, FENa >2%, fluid-unresponsive." },
      { t: "Acute interstitial nephritis", why: "Needs a drug trigger with fever/rash/eosinophilia, WBC casts." },
      { t: "Bilateral ureteral obstruction", why: "Foley flushes and there's no reason given for hydronephrosis; sediment shows tubular injury." },
      { t: "Abdominal compartment syndrome", why: "Possible after rAAA, but the stem gives no tense abdomen, ↑ airway pressures or bladder pressure; casts point to ATN." }
    ],
    a: 1, takeaway: "Muddy brown casts + FENa >2% + no fluid response = ATN. Always check the Foley first."
  },
  {
    id: "fr12", hard: true, final: true, system: "periop", topic: "frTimeline",
    stem: "On day 6 after an ileocolic resection with primary anastomosis for Crohn disease (on prednisone 20 mg daily), a 39-year-old man has fever 38.9°C, HR 118/min and diffuse abdominal tenderness with guarding. The drain, previously serous, now contains cloudy brown fluid. The incision is clean. Which complication best explains these findings?",
    options: [
      { t: "Superficial surgical site infection", why: "The incision is clean." },
      { t: "Anastomotic leak", why: "Correct. Days 5–10 + peritonitis + feculent drain output after an anastomosis (steroids raise risk)." },
      { t: "Atelectasis", why: "Day 1–2, lungs, no peritonitis." },
      { t: "Catheter-associated urinary tract infection", why: "Doesn't explain peritonitis or the drain." },
      { t: "Clostridioides difficile colitis", why: "Diarrhea, leukocytosis; no feculent drain." }
    ],
    a: 1, takeaway: "Anastomosis + day 5–10 + peritonitis/feculent drain = leak → resuscitate, antibiotics, CT/OR."
  }
);

window.FINAL_REVIEW = {
  title: "Final review — perioperative",
  sub: "Your attending's final-review list, line by line. Tap a line for the full version; ⚠ marks where the shorthand differs from current guidance.",
  notes: [
    ["Post-op complication comes from the intervention", "Name the operation → list what it can break (anastomosis → leak, spleen → bleed/pancreatic tail, neck → hematoma, line → PTX/sepsis, Foley → UTI, immobility → DVT/PE).", "frTimeline", false],
    ["Timeline of complications post-op", "Hours: bleeding, MH, transfusion, necrotizing infection · Days 1–2: atelectasis, aspiration, silent MI · 3–5: UTI, pneumonia · 5–7: wound · 5–10: leak/abscess · 5+: DVT/PE · Any: drugs, lines, C. diff.", "frTimeline", false],
    ["Septic: IV fluids, then nora, then phenyl", "30 mL/kg crystalloid → norepinephrine → VASOPRESSIN (2nd) → epinephrine; antibiotics ≤1 h + source control. Phenylephrine fits neurogenic shock / OR vasodilation.", "frSepsis", true],
    ["Atelectasis usually bilateral", "Bilateral, basal, dependent, day 1–2 from shallow breathing → incentive spirometry, ambulation, analgesia.", "frLungs", false],
    ["Aspiration: treat after 48 hrs", "Chemical pneumonitis first → supportive, no antibiotics; if not improving after ~48 h or signs of infection → aspiration pneumonia → antibiotics.", "frLungs", false],
    ["Start empiric antibiotic, post-op infection", "Cultures first (if no delay) → empiric broad-spectrum by likely source → de-escalate by culture → source control.", "frSepsis", false],
    ["Deep wound = under fascia", "Superficial SSI = skin/fat (open + pack); deep incisional = fascia/muscle; organ/space = below fascia (abscess/leak → drain). Salmon fluid day 5–8 = dehiscence → OR.", "frWound", false],
    ["Wells: low → D-dimer, if negative skip; medium → D-dimer, if + CTPA; high → CTPA at once", "Correct. D-dimer is useless in high probability, post-op, pregnancy, cancer. Contrast problem/pregnancy → V/Q or leg duplex.", "frPE", false],
    ["If sure the patient has PE give heparin", "High probability + no bleeding contraindication → start heparin before imaging.", "frPE", false],
    ["Thrombectomy only if unstable", "Unstable (massive PE) → thrombolysis first; thrombectomy if lysis is contraindicated (fresh surgery, ICH) or fails.", "frPE", false],
    ["Multiple PEs on heparin and stable → IVC filter", "Recurrent PE despite therapeutic anticoagulation, can't anticoagulate, or bleeding on it → IVC filter. Check platelets for HIT first.", "frPE", false],
    ["Fat embolism happens during the trauma or surgery", "Fat is RELEASED during the fracture/fixation, but the syndrome appears 24–72 h later: hypoxemia + confusion + petechiae. Supportive; early fixation prevents.", "frLungs", true],
    ["PE = right ventricular failure; CHF = left ventricular failure", "PE: JVD, clear lungs, RV dilation, ↑ troponin/BNP. CHF: crackles, S3, pulmonary edema, ↑ PCWP.", "frPE", false],
    ["ARDS cannot have CHF; ARDS is leakage of proteinaceous fluid, not water", "Berlin criteria exclude cardiac/volume causes (PCWP ≤18). ARDS = capillary leak (exudate); CHF = hydrostatic (transudate). Low tidal volume 6 mL/kg IBW.", "frLungs", false],
    ["MI less likely: sharp pain, changes with movement, age", "Sharp/pleuritic, positional or reproducible on palpation, young without risk factors → think pericarditis, MSK, PE, PTX.", "frCardiac", false],
    ["MI: cath in 90 min? No → thrombolytic; Yes → PCI; flow not established → CABG", "PCI ≤90 min (≤120 with transfer) → else lysis ≤30 min → angiography 3–24 h; failed lysis → rescue PCI; failed PCI / left main / 3-vessel + DM → CABG.", "frCardiac", false],
    ["PCI in NSTEMI: recurrent, CHF, etc.", "Immediate (<2 h): refractory/recurrent angina, HF/shock, hemodynamic or electrical instability, new MR. Early (<24 h): rising troponin, dynamic ST changes, high GRACE.", "frCardiac", false],
    ["Post-MI complications: Dressler", "0–24 h arrhythmia/shock · 1–3 d pericarditis · 3–14 d papillary/septal/free wall rupture · weeks: Dressler (NSAIDs/aspirin + colchicine), LV aneurysm, mural thrombus.", "frCardiac", false],
    ["Aortic stenosis: syncope, angina, dyspnea → surgery", "Symptomatic severe AS → TAVR/SAVR. Survival without it: angina 5 y, syncope 3 y, HF 2 y.", "frValveAorta", false],
    ["Aortic stenosis: swollen legs → medical / transplant", "For AS, heart failure is still an indication for valve REPLACEMENT; medical-only is palliation if too frail for TAVR/SAVR. Transplant = end-stage cardiomyopathy.", "frValveAorta", true],
    ["Next steps of dissections", "β-blocker first (HR <60, SBP 100–120) → nitroprusside → CTA (TEE if unstable) → Type A surgery, Type B medical, complicated B → TEVAR. No anticoagulants/lysis.", "frValveAorta", false],
    ["Clean vs clean-contaminated vs contaminated vs dirty", "I no viscus · II viscus entered under control · III spillage/fresh trauma · IV pus/perforation → therapeutic antibiotics + leave skin open.", "frWound", false],
    ["Right iliac vein more prone to thrombosis in pregnancy", "Pregnancy DVT is LEFT-sided (~85–90%: right iliac artery compresses left iliac vein). RIGHT side = postpartum ovarian vein thrombosis.", "frPE", true],
    ["ATN vs AIN vs kidney injuries", "Prerenal (FENa <1%, BUN:Cr >20) · ATN (muddy brown casts, FENa >2%) · AIN (drug + fever/rash/eosinophilia, WBC casts) · postrenal (hydronephrosis). Foley first.", "frAKI", false]
  ],
  topics: ["frTimeline", "frSepsis", "frLungs", "frWound", "frPE", "frCardiac", "frValveAorta", "frAKI", "gaps7postop", "gaps7heme"],
  looks: ["frTimelineTable", "frPressors", "frLungTable", "frWoundClass", "frPostMI", "frAKITable", "ventCrash", "postopPlt"]
};
