// Hard pack: two-step questions. The tempting wrong answer is usually "right, but not now".
QUESTIONS.push(
  // ---------- ORTHO ----------
  {
    id: "hd1", hard: true, system: "ortho", topic: "fractures",
    stem: "A 22-year-old man is tackled during a rugby match. On the field his knee was grossly deformed and a trainer pushed it back into place. In the ED the knee is swollen and unstable in several directions. Dorsalis pedis and posterior tibial pulses are palpable. The ankle-brachial index is 0.78 on that side and 1.1 on the other. Sensation is intact. Which of the following is the most appropriate next step?",
    options: [
      { t: "MRI of the knee to plan ligament reconstruction", why: "Needed later. The artery comes first." },
      { t: "CT angiography of the leg", why: "Correct. A reduced knee dislocation with an ABI under 0.9 may have a popliteal intimal tear, even with palpable pulses." },
      { t: "Knee immobilizer and orthopedic follow-up in 1 week", why: "Palpable pulses don't exclude an intimal tear that clots hours later." },
      { t: "Immediate surgical exploration of the popliteal artery", why: "For hard signs: absent pulses, expanding hematoma, bruit. He has none." },
      { t: "Compartment pressure measurement", why: "No signs of compartment syndrome." }
    ],
    a: 1, takeaway: "Knee dislocation → ABI. Under 0.9 → CT angiography, whatever the pulses feel like."
  },
  {
    id: "hd2", hard: true, system: "ortho", topic: "fractures",
    stem: "A 34-year-old man with epilepsy is brought in after a generalized seizure. He holds his right arm against his body, turned inward, and cannot rotate it outward. The front of the shoulder looks flat. The AP shoulder X-ray is reported as normal. Which of the following is the most appropriate next step?",
    options: [
      { t: "Sling and outpatient physical therapy", why: "This is how the diagnosis gets missed for weeks." },
      { t: "Axillary or scapular Y view of the shoulder", why: "Correct. Posterior dislocation after a seizure; the AP view can look normal." },
      { t: "MRI of the brachial plexus", why: "The fixed internal rotation is mechanical, not a nerve injury." },
      { t: "Electromyography", why: "No role in the acute setting." },
      { t: "Subacromial corticosteroid injection", why: "Frozen shoulder is gradual, not sudden after a seizure." }
    ],
    a: 1, takeaway: "Seizure or electric shock + arm locked in internal rotation = posterior shoulder dislocation → axillary view."
  },
  {
    id: "hd3", hard: true, system: "ortho", topic: "fractures",
    stem: "An 81-year-old woman who lives independently falls at home. Her right leg is shortened and externally rotated. X-ray shows a completely displaced fracture through the femoral neck just below the head. She has well-controlled hypertension. Which of the following is the most appropriate management?",
    options: [
      { t: "Closed reduction and percutaneous screws", why: "For nondisplaced fractures or young patients. A displaced neck fracture in the elderly has a high rate of AVN and nonunion after fixation." },
      { t: "Hemiarthroplasty within 48 hours", why: "Correct. Replace the head whose blood supply is gone, and get her walking." },
      { t: "Sliding hip screw", why: "That fixes intertrochanteric fractures, which keep their blood supply." },
      { t: "Skeletal traction for 6 weeks", why: "Bed rest kills at this age: pneumonia, clots, pressure sores." },
      { t: "Nonoperative care with early weight bearing", why: "Only for patients who can't walk or can't survive surgery." }
    ],
    a: 1, takeaway: "Displaced femoral neck in the elderly → replace. Intertrochanteric → fix."
  },
  {
    id: "hd4", hard: true, system: "ortho", topic: "pedsbone",
    stem: "A 12-year-old boy has 6 weeks of thigh pain, intermittent fever to 38.4°C and a 3-kg weight loss. ESR is 70 mm/h and WBC 13,500/mm³. X-ray shows a moth-eaten lytic lesion in the mid-shaft of the femur with layered periosteal reaction. MRI shows a large soft-tissue mass. Blood cultures are negative. Which finding is most likely in the lesion?",
    options: [
      { t: "t(11;22) translocation", why: "Correct. Ewing sarcoma: diaphysis, onion-skin periosteum, fever and high ESR that mimic infection." },
      { t: "Loss of RB1", why: "Osteosarcoma: metaphysis around the knee, sunburst pattern." },
      { t: "t(X;18) translocation", why: "Synovial sarcoma: soft tissue near joints in young adults." },
      { t: "MYCN amplification", why: "Neuroblastoma: bone metastases in a child under 5." },
      { t: "Staphylococcus aureus on culture", why: "Osteomyelitis is usually metaphyseal, and a large soft-tissue mass with weight loss points to tumor." }
    ],
    a: 0, takeaway: "Shaft of a long bone + fever + onion skin = Ewing, t(11;22)."
  },
  {
    id: "hd5", hard: true, system: "ortho", topic: "pedsbone",
    stem: "A 7-month-old girl is brought in because she won't move her left leg. Her mother's boyfriend says she rolled off the couch. X-ray shows a spiral fracture of the femur. A skeletal survey shows healing posterior rib fractures and a corner fracture at the distal tibial metaphysis. Calcium, vitamin D and alkaline phosphatase are normal; the sclerae are white. Which of the following is the most appropriate next step?",
    options: [
      { t: "Apply a spica cast and discharge with follow-up", why: "Sending her home leaves her at risk." },
      { t: "Admit, treat the fracture, and report to child protective services", why: "Correct. Fractures of different ages, posterior ribs and metaphyseal corners in a child who can't walk." },
      { t: "Order collagen gene testing before any report", why: "Brittle bone disease has blue sclerae and a family history. A report is required on suspicion, not proof." },
      { t: "Obtain a bone scan", why: "The skeletal survey has already shown the pattern." },
      { t: "Confront the boyfriend and ask him to leave the home", why: "Investigating and accusing isn't the physician's job." }
    ],
    a: 1, takeaway: "Injuries that don't fit the story or the child's development → protect the child and report."
  },
  {
    id: "hd6", hard: true, system: "ortho", topic: "spine",
    stem: "A 58-year-old man has had low back pain for 3 days after lifting furniture. Today he cannot urinate, and a bladder scan shows 900 mL. He has numbness around the anus and inner thighs, reduced anal tone, weak push-off in both feet and absent ankle reflexes. The prostate is mildly enlarged and not tender. After a catheter is placed, which is the most appropriate next step?",
    options: [
      { t: "Start tamsulosin and try removing the catheter in 3 days", why: "An enlarged prostate doesn't cause saddle numbness or lost ankle reflexes." },
      { t: "Emergency MRI of the lumbosacral spine", why: "Correct. Cauda equina syndrome → image now, decompress." },
      { t: "NSAIDs and physical therapy for 6 weeks", why: "That is for back pain without red flags." },
      { t: "CT of the abdomen and pelvis", why: "The retention is neurologic." },
      { t: "Nerve conduction studies", why: "They delay surgery and don't show the cause." }
    ],
    a: 1, takeaway: "Back pain + retention + saddle numbness = cauda equina → MRI now."
  },
  {
    id: "hd7", hard: true, system: "ortho", topic: "spine",
    stem: "A 44-year-old man who injects heroin has 5 days of severe mid-back pain and a temperature of 38.9°C. Today his legs feel heavy. There is point tenderness over T8, strength is 4/5 in both legs, and knee reflexes are brisk. WBC 16,000/mm³, ESR 95 mm/h. Blood cultures are drawn. Which is the most appropriate next step?",
    options: [
      { t: "Plain X-rays of the thoracic spine", why: "Normal for weeks in spinal infection." },
      { t: "Emergency MRI of the spine with gadolinium", why: "Correct. Epidural abscess with cord signs → MRI, IV antibiotics and surgical decompression." },
      { t: "IV vancomycin and reassess in 48 hours", why: "Antibiotics, yes. Waiting, no. With a deficit he needs imaging and decompression today." },
      { t: "Lumbar puncture", why: "Risks seeding the CSF and adds nothing." },
      { t: "CT-guided biopsy of the vertebral body", why: "For vertebral osteomyelitis without a neurologic deficit." }
    ],
    a: 1, takeaway: "Fever + back pain + risk factor + any deficit = epidural abscess → MRI now, then drain."
  },
  {
    id: "hd8", hard: true, system: "ortho", topic: "spine",
    stem: "A 63-year-old woman treated for breast cancer 4 years ago has 3 weeks of mid-back pain that is worse lying down. Since yesterday she has trouble climbing stairs. Hip flexion is 4/5 on both sides, reflexes are brisk, the toes go up, and sensation is reduced below the navel. Which is the most appropriate immediate step?",
    options: [
      { t: "MRI of the entire spine", why: "She needs it, but the steroid goes in first and doesn't wait for the scan." },
      { t: "IV dexamethasone", why: "Correct. Suspected metastatic cord compression → steroid immediately, then MRI, then radiation or surgery." },
      { t: "Referral to radiation oncology this week", why: "Days are too slow; function lost is rarely regained." },
      { t: "Bone scan", why: "Shows bone lesions but not the cord." },
      { t: "Opioids and a bisphosphonate", why: "Treats pain and bone, not the compressed cord." }
    ],
    a: 1, takeaway: "Cancer + back pain + cord signs → dexamethasone first, MRI second."
  },

  // ---------- CRIT CARE / PERIOP ----------
  {
    id: "hd9", hard: true, system: "periop", topic: "shock",
    stem: "A 59-year-old man is 2 days after an emergency sigmoid colectomy for perforated diverticulitis. Temperature 39.1°C, HR 124, BP 82/44. His hands are warm with bounding pulses. A pulmonary artery catheter shows CVP 3 mm Hg, wedge pressure 6 mm Hg, cardiac index 5.1 L/min/m² (high), systemic vascular resistance 480 (low), mixed venous saturation 82%. Cultures are drawn and broad antibiotics started. Which is the most appropriate next step?",
    options: [
      { t: "Dobutamine", why: "The output is already high." },
      { t: "30 mL/kg crystalloid, then norepinephrine if the mean pressure stays under 65", why: "Correct. Septic shock with low filling pressures: fill, then squeeze. Then CT to look for a source to drain." },
      { t: "Furosemide", why: "He is empty, not overloaded." },
      { t: "Phenylephrine without fluids", why: "Filling pressures are low. Pressors on an empty tank starve the organs." },
      { t: "IV hydrocortisone now", why: "Only if shock persists after fluids and pressors." }
    ],
    a: 1, takeaway: "Warm shock, high output, low resistance = septic. Fluids → norepinephrine → source control."
  },
  {
    id: "hd10", hard: true, system: "periop", topic: "shock",
    stem: "A 46-year-old man with ARDS after aspiration is on a ventilator with PEEP 14 cm H2O. Suddenly the peak airway pressure rises from 32 to 58 cm H2O, oxygen saturation falls to 78%, BP is 70/40 and HR 138. Breath sounds are absent on the right, the trachea is shifted to the left, and the neck veins are distended. Which is the most appropriate next step?",
    options: [
      { t: "Portable chest X-ray", why: "This is a clinical diagnosis. He arrests while you wait for the film." },
      { t: "Needle decompression of the right chest, then a chest tube", why: "Correct. Tension pneumothorax from barotrauma." },
      { t: "Suction the endotracheal tube", why: "A mucus plug collapses the lung and pulls the trachea TOWARD that side, without distended neck veins." },
      { t: "Pull the endotracheal tube back 2 cm", why: "A tube in the right main bronchus silences the LEFT lung." },
      { t: "Increase PEEP", why: "Makes it worse." }
    ],
    a: 1, takeaway: "Ventilated + sudden high pressures + hypotension + trachea pushed away = tension pneumothorax → needle."
  },
  {
    id: "hd11", hard: true, system: "periop", topic: "acidbase",
    stem: "A 52-year-old man with a history of duodenal ulcers has vomited undigested food for 5 days. BP is 98/60 lying down, HR 112. Sodium 132, potassium 2.7, chloride 78, bicarbonate 42 mEq/L; BUN 48, creatinine 1.4 mg/dL. Arterial pH is 7.56. Urine chloride is 8 mEq/L and urine pH 5.0. Which is the most appropriate initial fluid?",
    options: [
      { t: "0.9% saline with potassium chloride", why: "Correct. He has lost volume, chloride and potassium. Replace all three and the kidney corrects the alkalosis." },
      { t: "Lactated Ringer's", why: "Lactate becomes bicarbonate, and it carries less chloride and little potassium." },
      { t: "5% dextrose in water with sodium bicarbonate", why: "Hypotonic and alkaline: wrong on both counts." },
      { t: "0.45% saline alone", why: "Hypotonic fluid doesn't resuscitate, and it has no potassium." },
      { t: "IV acetazolamide", why: "Wastes more potassium and does nothing for volume." }
    ],
    a: 0, takeaway: "Gastric outlet obstruction: low chloride, low potassium, alkalosis, acidic urine → saline + KCl."
  },
  {
    id: "hd12", hard: true, system: "vascular", topic: "ali",
    stem: "Four hours after a femoral embolectomy for a leg that had been ischemic for 9 hours, a 67-year-old woman has dark urine. The monitor shows tall peaked T waves and a widening QRS. Potassium is 7.1 mEq/L. The calf is tense and very painful when the foot is passively flexed upward. Which should be done first?",
    options: [
      { t: "IV calcium gluconate", why: "Correct. ECG changes from high potassium: protect the heart in minutes, then shift and remove potassium, then open the compartments." },
      { t: "IV insulin with glucose", why: "Second. It takes 15–30 minutes to move potassium, and her QRS is widening now." },
      { t: "Four-compartment fasciotomy", why: "She needs it, but the arrhythmia will kill her before the muscle does." },
      { t: "Hemodialysis", why: "Takes time to set up. Stabilize first." },
      { t: "Sodium polystyrene sulfonate", why: "Works over hours." }
    ],
    a: 0, takeaway: "Reperfusion: high potassium, myoglobin, compartment syndrome. ECG changes → calcium first."
  },
  {
    id: "hd13", hard: true, system: "periop", topic: "transplant", nbme: "#1 Q1",
    stem: "A 38-year-old man with type 1 diabetes received a deceased-donor kidney 3 years ago. After losing his insurance he has taken tacrolimus irregularly for a month. He has malaise, low-grade fever, less urine, and a tender swollen graft in the left iliac fossa. Creatinine has risen from 1.3 to 2.9 mg/dL. Doppler ultrasound shows normal flow, no hydronephrosis and no collection. The tacrolimus level is undetectable. Biopsy shows dense lymphocytes invading the tubules and vessel walls. Which is the most appropriate treatment?",
    options: [
      { t: "High-dose IV methylprednisolone", why: "Correct. Acute cellular rejection, which can happen at any time when doses are missed, and it responds to steroids." },
      { t: "Reduce the tacrolimus dose", why: "For drug toxicity: a HIGH level and no lymphocytes on biopsy." },
      { t: "Remove the graft", why: "For hyperacute rejection or a dead graft." },
      { t: "Nothing reverses this; plan for dialysis", why: "That describes chronic rejection: painless, slow, with scarring on biopsy." },
      { t: "IV ganciclovir", why: "CMV gives a low white count, colitis or pneumonitis, not a tender graft with tubulitis." }
    ],
    a: 0, takeaway: "Tender graft + fast creatinine rise = acute rejection, even at 3 years → pulse steroids."
  },
  {
    id: "hd14", hard: true, system: "periop", topic: "transplant",
    stem: "A 51-year-old woman is 3 months after a liver transplant; the donor was CMV-positive and she was CMV-negative. She has fever, watery diarrhea with some blood, a WBC of 2,400/mm³ and mildly raised ALT. Colonoscopy shows shallow ulcers; biopsy shows enlarged cells with large nuclear inclusions. Which is the most appropriate treatment?",
    options: [
      { t: "IV ganciclovir", why: "Correct. CMV disease in the 1–6 month window: fever, low white count, colitis, hepatitis." },
      { t: "Pulse corticosteroids", why: "That treats rejection and would worsen a viral infection." },
      { t: "Oral vancomycin", why: "C. difficile shows pseudomembranes, not inclusion cells." },
      { t: "Reduce immunosuppression and give rituximab", why: "For EBV lymphoma: nodes or a mass." },
      { t: "Trimethoprim-sulfamethoxazole", why: "Prevents and treats Pneumocystis." }
    ],
    a: 0, takeaway: "1–6 months after transplant + fever + low white count + organ inflammation = CMV → ganciclovir."
  },
  {
    id: "hd15", hard: true, system: "periop", topic: "preop",
    stem: "A 64-year-old man is booked for an elective laparoscopic inguinal hernia repair. A drug-eluting stent was placed in his left anterior descending artery 10 weeks ago, and he takes aspirin and clopidogrel. The hernia reduces easily and bothers him a little. He climbs two flights of stairs without symptoms. Which is the best plan?",
    options: [
      { t: "Stop clopidogrel for 7 days, continue aspirin, and operate", why: "Stopping early risks stent thrombosis, and nothing about this hernia is urgent." },
      { t: "Postpone the operation until at least 6 months after the stent", why: "Correct. Elective surgery waits for the stent." },
      { t: "Stop both drugs and bridge with heparin", why: "Heparin doesn't protect a stent." },
      { t: "Operate now on both drugs", why: "Takes on bleeding risk for no reason." },
      { t: "Order a stress test", why: "His exercise capacity is fine. The issue is timing." }
    ],
    a: 1, takeaway: "Recent stent + elective surgery = wait (bare metal 30 days, drug-eluting 6 months)."
  },
  {
    id: "hd16", hard: true, system: "periop", topic: "preop",
    stem: "A 72-year-old man on warfarin for atrial fibrillation has perforated diverticulitis with diffuse peritonitis and needs an emergency laparotomy. INR is 3.1. Which is the most appropriate way to manage his anticoagulation?",
    options: [
      { t: "Four-factor prothrombin complex concentrate with IV vitamin K", why: "Correct. Works in minutes, and vitamin K holds the correction." },
      { t: "Oral vitamin K alone", why: "Takes about a day." },
      { t: "Two units of fresh frozen plasma and recheck in 6 hours", why: "Slower, large volume, and often not enough." },
      { t: "Operate without reversal", why: "Avoidable bleeding." },
      { t: "Protamine sulfate", why: "Reverses heparin." }
    ],
    a: 0, takeaway: "Emergency surgery on warfarin → prothrombin complex concentrate + IV vitamin K."
  },
  {
    id: "hd17", hard: true, system: "periop", topic: "transfusion2",
    stem: "A 45-year-old woman receives 2 units of fresh frozen plasma before urgent surgery. Ninety minutes later she is short of breath. Temperature 38.3°C, BP 84/50, HR 124, oxygen saturation 82%. Neck veins are flat. Chest X-ray shows diffuse infiltrates on both sides. BNP is normal. Which mechanism is most likely?",
    options: [
      { t: "Donor antibodies against her white cells", why: "Correct. Transfusion-related acute lung injury: within 6 hours, low BP, fever, no fluid overload. Plasma from women who have been pregnant is the classic source." },
      { t: "Volume overload", why: "That gives HIGH blood pressure, distended neck veins and a high BNP." },
      { t: "Her antibodies against donor IgA", why: "Anaphylaxis: wheeze and hives within minutes, no fever or infiltrates." },
      { t: "ABO mismatch", why: "Flank pain and red urine, not lung infiltrates." },
      { t: "Cytokines from stored donor white cells", why: "Fever and chills only." }
    ],
    a: 0, takeaway: "Low oxygen after transfusion: BP down and neck veins flat = lung injury. BP up and veins full = overload."
  },
  {
    id: "hd18", hard: true, system: "periop", topic: "postopfever",
    stem: "Eighteen hours after an open colectomy, a 61-year-old man with diabetes has a temperature of 39.6°C and HR 130. He has severe pain at the incision. The wound edges are dusky with thin gray discharge, and there is crackling under the surrounding skin. Which is the most appropriate next step?",
    options: [
      { t: "Chest X-ray and incentive spirometry", why: "Atelectasis is the common early fever, but it doesn't make a wound look like this." },
      { t: "Open the wound at the bedside and pack it", why: "For an ordinary wound infection around day 5." },
      { t: "Immediate operative debridement with broad antibiotics", why: "Correct. Necrotizing wound infection (strep or clostridia) within the first day." },
      { t: "CT of the abdomen", why: "Wastes time. This is diagnosed by looking." },
      { t: "Blood cultures and observation", why: "Hours matter." }
    ],
    a: 2, takeaway: "High fever in the first 24 h + a painful, dusky, crackling wound = necrotizing infection → OR."
  },
  {
    id: "hd19", hard: true, system: "lgi", topic: "postopfever",
    stem: "Six days after a low anterior resection, a 66-year-old man has a temperature of 38.8°C, HR 118, new atrial fibrillation and lower abdominal tenderness without generalized rigidity. WBC 19,000/mm³. BP 124/76. CT with rectal contrast shows a 5-cm collection with air in front of the sacrum and a small contrast leak. Which is the most appropriate management?",
    options: [
      { t: "Percutaneous or transanal drainage with IV antibiotics", why: "Correct. A contained leak in a stable patient → drain it. Add a diverting stoma if he doesn't settle." },
      { t: "Emergency laparotomy and take down the anastomosis", why: "For generalized peritonitis or instability." },
      { t: "IV antibiotics alone", why: "A 5-cm collection needs draining." },
      { t: "Colonoscopy to inspect the anastomosis", why: "Insufflation can blow the leak open." },
      { t: "Rate control and cardiology consultation", why: "New atrial fibrillation around day 5–7 after a bowel join is a sign of a leak, not a heart problem." }
    ],
    a: 0, takeaway: "Day 5–7: fever, fast heart or new AF after a bowel anastomosis = leak. Contained and stable → drain."
  },

  // ---------- THORACIC / NECK ----------
  {
    id: "hd20", hard: true, system: "chest", topic: "neck",
    stem: "A 57-year-old man who smokes and drinks daily has had a painless, firm 3-cm mass in the left upper neck for 2 months. The mouth and throat look normal. Flexible laryngoscopy shows no lesion. Which is the most appropriate next step?",
    options: [
      { t: "Excisional biopsy of the mass", why: "Cuts across the planes of a future neck dissection and can seed tumor." },
      { t: "Ten days of antibiotics and re-examine", why: "Reasonable for a short-lived tender node in a young person, not this." },
      { t: "Fine-needle aspiration", why: "Correct. Tissue diagnosis without harming later surgery." },
      { t: "PET-CT", why: "Comes after a tissue diagnosis." },
      { t: "Endoscopy under anesthesia with biopsies", why: "The step after the needle shows squamous cancer with no visible primary." }
    ],
    a: 2, takeaway: "Adult neck mass: examine, scope, needle. Never excise first."
  },
  {
    id: "hd21", hard: true, system: "chest", topic: "neck",
    stem: "A 6-year-old girl has a 2-cm midline neck mass just below the hyoid bone that rises when she sticks out her tongue. Surgery is planned. Which should be done before the operation?",
    options: [
      { t: "Thyroid ultrasound", why: "Correct. The cyst can contain the child's only working thyroid tissue, so confirm a normal gland in the usual place." },
      { t: "Fine-needle aspiration", why: "Not needed for a typical thyroglossal duct cyst." },
      { t: "Serum calcitonin", why: "For medullary thyroid cancer." },
      { t: "CT angiography of the neck", why: "No vascular question here." },
      { t: "Barium swallow", why: "For a branchial pouch sinus that opens into the throat." }
    ],
    a: 0, takeaway: "Thyroglossal duct cyst → check for a normal thyroid → Sistrunk operation with the mid-hyoid."
  },
  {
    id: "hd22", hard: true, system: "chest", topic: "lung",
    stem: "A 66-year-old man with a 45 pack-year history has a 2.2-cm spiculated nodule in the right upper lobe. PET shows uptake in the nodule and in a right paratracheal lymph node, with none elsewhere. Brain MRI is normal. FEV1 is 2.4 L. Which is the most appropriate next step?",
    options: [
      { t: "Right upper lobectomy", why: "Not until the mediastinal node is sampled. PET can be falsely positive, and a positive node changes the plan to chemotherapy and radiation first." },
      { t: "Sampling of the mediastinal node by endobronchial ultrasound or mediastinoscopy", why: "Correct. Stage the mediastinum with tissue before resecting." },
      { t: "Repeat CT in 3 months", why: "This nodule is high risk." },
      { t: "Stereotactic radiation to the nodule", why: "For early disease in patients who can't have surgery, and still after staging." },
      { t: "Palliative chemotherapy", why: "No tissue and no proven advanced stage." }
    ],
    a: 1, takeaway: "PET-positive mediastinal node → biopsy it before any lung resection."
  },
  {
    id: "hd23", hard: true, system: "chest", topic: "lung",
    stem: "A 21-year-old tall, thin man who smokes has his second right-sided spontaneous pneumothorax in 8 months. It is large, and a chest tube re-expands the lung. Which is the most appropriate next step?",
    options: [
      { t: "Remove the tube when the leak stops and observe", why: "After a second episode the chance of a third is high." },
      { t: "Thoracoscopic resection of blebs with pleurodesis", why: "Correct. Recurrence is the indication for surgery." },
      { t: "Talc through the chest tube", why: "For patients who can't have surgery." },
      { t: "Long-term oxygen at home", why: "Doesn't prevent recurrence." },
      { t: "Alpha-1 antitrypsin level before deciding", why: "Doesn't change what he needs now." }
    ],
    a: 1, takeaway: "Recurrent spontaneous pneumothorax → thoracoscopic bleb resection + pleurodesis."
  },

  // ---------- HPB / GI ----------
  {
    id: "hd24", hard: true, system: "hpb", topic: "liver",
    stem: "A 31-year-old woman who has taken oral contraceptives for 12 years has an incidental 6.5-cm mass in the right lobe of the liver. MRI shows a well-defined lesion that enhances in the arterial phase and contains fat and old blood; there is no central scar. AFP is normal and the liver is otherwise normal. The contraceptive is stopped. Which is the most appropriate management?",
    options: [
      { t: "Percutaneous biopsy", why: "Risks bleeding and isn't needed when imaging is typical." },
      { t: "Surgical resection", why: "Correct. An adenoma over 5 cm can rupture or turn malignant." },
      { t: "Repeat MRI in 6 months", why: "For adenomas under 5 cm after stopping the pill." },
      { t: "Liver transplantation", why: "For cancer in a cirrhotic liver or many adenomas." },
      { t: "Chemoembolization", why: "A treatment for hepatocellular carcinoma." }
    ],
    a: 1, takeaway: "Adenoma: stop the pill. Over 5 cm, symptomatic, or in a man → resect."
  },
  {
    id: "hd25", hard: true, system: "hpb", topic: "liver",
    stem: "A 29-year-old man returned 3 weeks ago from 2 months in India. He has fever, right upper quadrant pain and right shoulder pain. Ultrasound shows a single 7-cm hypoechoic lesion in the right lobe of the liver; the bile ducts are normal. Entamoeba serology is positive. He is stable. Which is the most appropriate treatment?",
    options: [
      { t: "Metronidazole followed by paromomycin", why: "Correct. Amebic abscess responds to drugs. The second agent clears cysts in the gut." },
      { t: "Percutaneous catheter drainage with ceftriaxone", why: "For a bacterial abscess." },
      { t: "Albendazole followed by aspiration", why: "For a hydatid cyst: calcified wall, daughter cysts." },
      { t: "Surgical unroofing", why: "Not needed." },
      { t: "Observation", why: "It can rupture into the chest or abdomen." }
    ],
    a: 0, takeaway: "Amebic abscess → metronidazole, no drain. Bacterial abscess → drain."
  },
  {
    id: "hd26", hard: true, system: "lgi", topic: "colonca",
    stem: "A 58-year-old man has an adenocarcinoma 5 cm from the anal verge. MRI shows tumor extending through the muscle wall into the surrounding fat, with two enlarged nodes beside the rectum. The anal sphincter is not involved. CT shows no distant spread. Which is the most appropriate next step?",
    options: [
      { t: "Low anterior resection now, then chemotherapy", why: "Locally advanced rectal cancer gets chemoradiation first. That lowers local recurrence and helps save the sphincter." },
      { t: "Chemoradiation, then low anterior resection with removal of the mesorectum", why: "Correct." },
      { t: "Abdominoperineal resection", why: "Only when the sphincter is involved." },
      { t: "Transanal local excision", why: "For small tumors confined to the inner wall." },
      { t: "Chemoradiation alone", why: "That cures anal squamous cancer, not rectal adenocarcinoma." }
    ],
    a: 1, takeaway: "Rectal cancer through the wall or with nodes → chemoradiation BEFORE surgery."
  },
  {
    id: "hd27", hard: true, system: "lgi", topic: "colonca",
    stem: "A 34-year-old woman has no symptoms. Her mother had endometrial cancer at 44, a maternal uncle had colon cancer at 41, and her maternal grandfather had colon cancer at 50. Which is the most appropriate recommendation?",
    options: [
      { t: "Colonoscopy now and every 1–2 years, with genetic testing", why: "Correct. Three relatives over two generations with one under 50 fits Lynch syndrome. Discuss endometrial screening too." },
      { t: "Colonoscopy at 40, then every 5 years", why: "For one first-degree relative with colon cancer under 60." },
      { t: "Colonoscopy at 45, then every 10 years", why: "Average-risk screening." },
      { t: "Yearly stool blood testing", why: "Not enough at this risk." },
      { t: "Preventive total proctocolectomy", why: "For familial polyposis with hundreds of polyps." }
    ],
    a: 0, takeaway: "Colon + endometrial cancers at young ages across generations = Lynch → colonoscopy from 20–25, every 1–2 years."
  },

  // ---------- UROLOGY ----------
  {
    id: "hd28", hard: true, system: "uro", topic: "urology",
    stem: "A 47-year-old woman with diabetes has right flank pain, temperature 39.4°C, HR 126 and BP 92/54. Urinalysis shows more than 100 white cells per field and positive nitrite. CT shows an 8-mm stone where the right kidney meets the ureter, moderate swelling of the kidney and stranding around it. After fluids and IV antibiotics, which is the most appropriate next step?",
    options: [
      { t: "Tamsulosin and observe for 48 hours", why: "For an uninfected stone under 10 mm." },
      { t: "Urgent ureteral stent or percutaneous nephrostomy", why: "Correct. An infected, blocked kidney must be drained." },
      { t: "Shock-wave lithotripsy now", why: "Contraindicated during infection: it showers bacteria into the blood." },
      { t: "Ureteroscopy with laser fragmentation now", why: "Working on the stone waits until the infection has cleared." },
      { t: "Continue antibiotics and repeat CT in 72 hours", why: "Antibiotics don't get into a blocked kidney." }
    ],
    a: 1, takeaway: "Stone + fever = drain first (stent or nephrostomy). Treat the stone later."
  },
  {
    id: "hd29", hard: true, system: "uro", topic: "urology",
    stem: "A 61-year-old man notices a new mass of veins in the left scrotum that doesn't empty when he lies down. Hematocrit is 56% and the urine has microscopic blood. CT shows a 7-cm solid enhancing mass in the upper left kidney with tumor in the left renal vein. There is no distant spread. Which is the most appropriate next step?",
    options: [
      { t: "Percutaneous biopsy of the mass", why: "Not needed for a solid enhancing kidney mass, and the result wouldn't change the plan." },
      { t: "Radical nephrectomy with removal of the vein tumor", why: "Correct. Renal cell carcinoma: the blocked left renal vein causes the varicocele, and EPO raises the hematocrit." },
      { t: "Repair of the varicocele", why: "The varicocele is a sign, not the disease." },
      { t: "Phlebotomy and hydroxyurea", why: "Treats polycythemia vera, which has no kidney mass." },
      { t: "Repeat CT in 6 months", why: "It has already invaded the vein." }
    ],
    a: 1, takeaway: "New left varicocele that doesn't empty + high hematocrit → look at the left kidney. Solid mass → resect without biopsy."
  },
  {
    id: "hd30", hard: true, system: "trauma", topic: "gutrauma",
    stem: "A 25-year-old man is in a car crash after an evening of drinking. He has lower abdominal pain. The pelvic X-ray shows no fracture. There is no blood at the urethral opening and the prostate is normal. A catheter drains bloody urine. A CT cystogram shows contrast outlining loops of bowel. Which is the most appropriate management?",
    options: [
      { t: "Catheter drainage for 2 weeks", why: "For a rupture outside the peritoneum, where contrast stays around the bladder base." },
      { t: "Operative repair of the bladder", why: "Correct. A full bladder bursts at the dome into the abdomen; that doesn't heal with a catheter." },
      { t: "Suprapubic catheter alone", why: "Doesn't close the hole in the dome." },
      { t: "Retrograde urethrogram", why: "No urethral signs, and the catheter passed easily." },
      { t: "Observation", why: "Urine in the abdomen causes peritonitis and a rising creatinine." }
    ],
    a: 1, takeaway: "Contrast around bowel loops = rupture into the abdomen → operate. Contrast at the bladder base only → catheter."
  },

  // ---------- RED FLAGS: CALCIUM, PEDS, NERVES, VASCULAR ----------
  {
    id: "hd31", hard: true, system: "endo", topic: "calcium",
    stem: "A 52-year-old woman had a parathyroid adenoma removed yesterday for primary hyperparathyroidism with severe bone disease (alkaline phosphatase 480 U/L). Today she has numbness around the mouth, and her hand cramps when the blood pressure cuff inflates. Calcium is 6.9 mg/dL, phosphate 1.6 mg/dL (low), magnesium 1.4 mg/dL (low) and PTH 38 pg/mL (normal). Which is the most likely diagnosis?",
    options: [
      { t: "Hungry bone syndrome", why: "Correct. With the PTH drive gone, starved bone takes up calcium, phosphate and magnesium together." },
      { t: "Permanent hypoparathyroidism", why: "PTH would be low and phosphate HIGH." },
      { t: "Recurrent laryngeal nerve injury", why: "Causes hoarseness, not low calcium." },
      { t: "Resistance to PTH", why: "PTH would be high and phosphate high." },
      { t: "Vitamin D toxicity", why: "Causes high calcium." }
    ],
    a: 0, takeaway: "Low calcium after parathyroid surgery: phosphate low = hungry bone; phosphate high = hypoparathyroidism."
  },
  {
    id: "hd32", hard: true, system: "endo", topic: "calcium",
    stem: "A 38-year-old woman has a calcium of 10.9 mg/dL found on routine testing. PTH is 62 pg/mL (upper normal) and phosphate is normal. A 24-hour urine calcium is 40 mg (low), and the calcium-to-creatinine clearance ratio is 0.006. Her brother has been told he has high calcium. Which is the most appropriate management?",
    options: [
      { t: "Reassurance; no surgery", why: "Correct. Familial hypocalciuric hypercalcemia: the calcium sensor is set high. It's harmless, and parathyroid surgery doesn't fix it." },
      { t: "Sestamibi scan and parathyroidectomy", why: "Primary hyperparathyroidism has a normal or HIGH urine calcium." },
      { t: "Bone density scan and operate if osteoporotic", why: "Applies to primary hyperparathyroidism." },
      { t: "Cinacalcet", why: "Not needed for a harmless condition." },
      { t: "Four-gland neck exploration", why: "An unnecessary operation." }
    ],
    a: 0, takeaway: "Before parathyroid surgery, check urine calcium. Low = familial hypocalciuric hypercalcemia → leave alone."
  },
  {
    id: "hd33", hard: true, system: "peds", topic: "pedsgi",
    stem: "A 3-day-old term boy has green vomiting. The abdomen is flat and not tender. The abdominal X-ray shows a 'double bubble' with a small amount of gas further down the bowel. Which is the most appropriate next step?",
    options: [
      { t: "Urgent upper GI contrast study", why: "Correct. Gas beyond the duodenum means the blockage is partial, so malrotation with volvulus has to be excluded today." },
      { t: "Schedule repair of duodenal atresia next week", why: "Atresia is a complete block: double bubble with NO gas beyond." },
      { t: "Rectal suction biopsy", why: "For Hirschsprung disease: delayed meconium and a swollen belly." },
      { t: "Contrast enema", why: "For blockage low in the bowel." },
      { t: "Pyloric ultrasound", why: "Pyloric stenosis vomit is not green, and it starts at 3–6 weeks." }
    ],
    a: 0, takeaway: "Double bubble with gas further down = malrotation until proven otherwise → contrast study now."
  },
  {
    id: "hd34", hard: true, system: "peds", topic: "nec",
    stem: "A term newborn has not passed meconium by 48 hours and has a swollen abdomen. A rectal exam is followed by an explosive gush of stool and gas. A contrast enema shows a narrow rectum and sigmoid with a dilated colon above. Which test confirms the diagnosis?",
    options: [
      { t: "Rectal suction biopsy", why: "Correct. Hirschsprung disease: no ganglion cells in the wall." },
      { t: "Sweat chloride", why: "For meconium ileus in cystic fibrosis: a tiny unused colon and bubbly stool in the right lower abdomen." },
      { t: "Anorectal pressure testing", why: "A screening test in older children, not the confirmation." },
      { t: "Upper GI contrast study", why: "For green vomiting and malrotation." },
      { t: "Chromosome analysis", why: "Down syndrome is associated, but that doesn't make the diagnosis." }
    ],
    a: 0, takeaway: "No meconium in 48 h + narrow segment with dilated colon above → rectal suction biopsy."
  },
  {
    id: "hd35", hard: true, system: "ortho", topic: "nerves",
    stem: "A 29-year-old woman has a foot drop after 3 weeks in a tight below-knee cast for an ankle sprain. Lifting the foot and turning it outward are weak. Turning the foot inward and pushing down are normal. The top of the foot is numb. The ankle reflex is normal and she has no back pain. Where is the lesion?",
    options: [
      { t: "Common peroneal nerve at the neck of the fibula", why: "Correct. Lifting and turning out are lost; turning in is spared because that muscle is supplied by the tibial nerve." },
      { t: "L5 nerve root", why: "An L5 lesion also weakens turning the foot IN and moving the hip outward, usually with back pain." },
      { t: "Tibial nerve", why: "Would weaken pushing down and turning in, with a numb sole." },
      { t: "Sciatic nerve", why: "Would add hamstring weakness and loss of everything below the knee." },
      { t: "Deep peroneal nerve only", why: "Turning the foot out would be spared, and numbness would be limited to the first web space." }
    ],
    a: 0, takeaway: "Foot drop: turning the foot IN is normal with a peroneal nerve lesion and weak with an L5 root lesion."
  },
  {
    id: "hd36", hard: true, system: "vascular", topic: "vascmisc", nbme: "#1 Q18",
    stem: "Two days after cardiac catheterization through the right femoral artery, a 70-year-old man has painful blue toes on both feet and a net-like purple rash on his legs. Pedal pulses are strong on both sides. Creatinine has risen from 1.1 to 2.4 mg/dL. Eosinophils are 9% and complement C3 is low. Which is the most likely mechanism?",
    options: [
      { t: "Cholesterol crystals dislodged from the aorta", why: "Correct. They block small vessels: blue toes with good pulses, kidney injury, eosinophils, low complement." },
      { t: "Kidney injury from contrast dye", why: "Explains the creatinine but not the toes, rash or eosinophils." },
      { t: "A clotted false aneurysm at the puncture site", why: "Would be on one side, with a pulsing groin mass." },
      { t: "Heparin-induced thrombocytopenia", why: "Needs 5–10 days of heparin and a falling platelet count." },
      { t: "A clot from the heart", why: "Blocks a large artery: a cold, pulseless limb." }
    ],
    a: 0, takeaway: "After a catheter: blue toes + pulses still there + kidney injury + eosinophils = cholesterol emboli."
  },
  {
    id: "hd37", hard: true, system: "trauma", topic: "atls",
    stem: "A 30-year-old unrestrained driver hits a tree. After 2 units of blood, BP is 82/48 and HR 134. Chest X-ray shows a widened mediastinum and a cap of fluid over the left lung apex. Bedside ultrasound shows free fluid between the liver and kidney. Which is the most appropriate next step?",
    options: [
      { t: "CT angiography of the chest", why: "Unstable patients don't go to the scanner." },
      { t: "Exploratory laparotomy", why: "Correct. The bleeding belly is killing him now. A contained aortic tear can wait, with the blood pressure kept down, and be repaired after." },
      { t: "Emergency thoracotomy to repair the aorta", why: "If the aorta were bleeding freely he would already be dead. The abdomen comes first." },
      { t: "Endovascular aortic repair now", why: "After the abdominal bleeding is controlled." },
      { t: "Diagnostic peritoneal lavage", why: "The ultrasound has already answered the question." }
    ],
    a: 1, takeaway: "Unstable with a positive bedside ultrasound → laparotomy first, even with a widened mediastinum."
  }
);
