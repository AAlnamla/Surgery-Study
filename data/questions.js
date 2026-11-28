// NBME-style questions. Every option explained.
// a = index of correct option. topic links to a Guide topic id.
window.QUESTIONS = [
  // ---------- VASCULAR ----------
  {
    id: "v1", system: "vascular", topic: "mesenteric",
    stem: "A 74-year-old man with atrial fibrillation who stopped warfarin 2 weeks ago has sudden severe periumbilical pain for 4 hours. He is writhing on the stretcher. The abdomen is soft with mild diffuse tenderness and no guarding. BP 138/84, HR 104 irregular. Lactate 3.1 mmol/L, WBC 16,000/mm³. Which of the following is the most appropriate next step?",
    options: [
      { t: "Exploratory laparotomy", why: "Right if he had peritonitis or instability. He has neither, so you have time to confirm the dx and plan revascularization." },
      { t: "CT angiography of the abdomen", why: "Correct. Stable, no peritonitis → fastest definitive test. Start heparin alongside." },
      { t: "Mesenteric duplex ultrasonography", why: "Used for chronic mesenteric ischemia; limited by bowel gas and too slow/operator-dependent for an acute abdomen." },
      { t: "Colonoscopy", why: "Evaluates colonic mucosa (ischemic colitis). SMA embolus kills small bowel." },
      { t: "IV heparin and serial abdominal examinations", why: "Heparin yes — but waiting for the exam to change means waiting for transmural necrosis." }
    ],
    a: 1, takeaway: "Pain out of proportion + AF = SMA embolus. Stable → CTA. Peritonitis → OR."
  },
  {
    id: "v2", system: "vascular", topic: "dissection",
    stem: "A 61-year-old man has sudden tearing interscapular pain. CTA shows a dissection beginning distal to the left subclavian artery and ending above the renal arteries. No malperfusion or rupture. BP 182/104 mm Hg in both arms; HR 112/min. Which of the following is the most appropriate initial pharmacotherapy?",
    options: [
      { t: "IV nitroprusside", why: "Lowers BP but causes reflex tachycardia → ↑dP/dt → propagates the flap. Add only AFTER rate control." },
      { t: "IV esmolol", why: "Correct. β-blockade first: target HR <60, SBP 100–120." },
      { t: "IV hydralazine", why: "Direct vasodilator → reflex tachycardia. Same problem as nitroprusside, less titratable." },
      { t: "Sublingual nitroglycerin", why: "Venodilator for ischemic chest pain; not a dissection drug, reflex tachycardia." },
      { t: "IV furosemide", why: "No role — doesn't reduce shear forces and causes hypovolemia." }
    ],
    a: 1, takeaway: "Dissection: rate before pressure. Uncomplicated Type B = medical."
  },
  {
    id: "v3", system: "vascular", topic: "ali",
    stem: "A 68-year-old woman with atrial fibrillation has had a cold, painful left leg for 3 hours. Femoral pulse is palpable; popliteal and pedal pulses are absent. She has decreased sensation over the toes; motor function is intact. The right leg has normal pulses. Which of the following is the most appropriate next step?",
    options: [
      { t: "Arterial duplex ultrasonography", why: "Delays treatment; the dx is clinical and the first step is anticoagulation." },
      { t: "Intravenous unfractionated heparin", why: "Correct. Heparin immediately to stop propagation, then revascularize (embolectomy for an embolus)." },
      { t: "Aspirin and cilostazol", why: "Chronic claudication therapy. Irrelevant to an acute occlusion." },
      { t: "Above-knee amputation", why: "Only for irreversible ischemia (paralysis, rigor, no Doppler). Her limb is marginally threatened." },
      { t: "Catheter-directed thrombolysis without anticoagulation", why: "Never skip heparin; thrombolysis is also slower than embolectomy for a cardiac embolus." }
    ],
    a: 1, takeaway: "ALI: heparin first, always. Normal contralateral pulses + AF = embolus → Fogarty."
  },
  {
    id: "v4", system: "vascular", topic: "pad",
    stem: "A 63-year-old man who smokes has 1 year of bilateral buttock and thigh pain when walking 2 blocks, relieved by rest, and erectile dysfunction. Femoral pulses are absent bilaterally. Where is the lesion most likely located?",
    options: [
      { t: "Bilateral superficial femoral arteries", why: "SFA disease gives CALF claudication and leaves femoral pulses intact." },
      { t: "Infrarenal aorta and iliac arteries", why: "Correct. Leriche: buttock/thigh claudication + absent femoral pulses + impotence." },
      { t: "Popliteal arteries", why: "Would cause calf/foot symptoms with palpable femoral pulses." },
      { t: "Lumbar spinal canal", why: "Neurogenic claudication: relieved by sitting/flexion (not just standing still), pulses normal." },
      { t: "Bilateral tibial arteries", why: "Distal disease (diabetics) → foot claudication/rest pain, femoral pulses normal." }
    ],
    a: 1, takeaway: "Claudication is one level below the lesion. Femoral pulses localize aortoiliac disease."
  },
  {
    id: "v5", system: "vascular", topic: "carotid",
    stem: "A 70-year-old man had three episodes of transient monocular vision loss in the right eye described as 'a shade coming down' over the past week. Duplex shows 100% occlusion of the right internal carotid artery and 40% stenosis of the left. Which of the following is the most appropriate management?",
    options: [
      { t: "Right carotid endarterectomy", why: "A totally occluded ICA is not operated on — no flow to protect, high risk." },
      { t: "Left carotid endarterectomy", why: "Left is asymptomatic and only 40%." },
      { t: "Aspirin, statin, and risk factor modification", why: "Correct. 100% occlusion → medical therapy." },
      { t: "Right carotid stenting", why: "Same problem as CEA: you can't open a chronic total occlusion for benefit." },
      { t: "Warfarin", why: "Anticoagulation is for cardioembolic sources (AF), not carotid atherosclerosis." }
    ],
    a: 2, takeaway: "Symptomatic 70–99% → CEA. 100% → medical."
  },
  {
    id: "v6", system: "vascular", topic: "aaa",
    stem: "A 69-year-old man has 6 hours of left flank pain radiating to the groin. He has smoked for 40 years. BP 136/84, HR 92. There is mild tenderness over a pulsatile periumbilical mass. Urinalysis shows 3 RBC/hpf. Which of the following is the most appropriate next step?",
    options: [
      { t: "Noncontrast CT for kidney stones", why: "Anchoring on 'renal colic' — the classic NBME trap. You'd miss the aneurysm sac detail you need." },
      { t: "CT angiography of the abdomen and pelvis", why: "Correct. Symptomatic AAA in a STABLE patient → CTA to confirm and plan urgent repair." },
      { t: "Emergency laparotomy without imaging", why: "For the UNSTABLE patient. He's stable — imaging guides EVAR vs open." },
      { t: "Outpatient ultrasound surveillance in 6 months", why: "Symptomatic aneurysms need urgent repair regardless of size." },
      { t: "Diagnostic peritoneal lavage", why: "Useless — AAA rupture is retroperitoneal." }
    ],
    a: 1, takeaway: "Older smoker + 'renal colic' + pulsatile mass = AAA. Stable → CTA; unstable → OR."
  },
  {
    id: "v7", system: "vascular", topic: "pad",
    stem: "A 72-year-old woman has a nonhealing ulcer on the left great toe and foot pain at night relieved by dangling the leg off the bed. ABI is 0.32. Angiography shows occlusion of all three tibial arteries over a 20-cm segment with reconstitution of the posterior tibial artery at the ankle. Which is the most appropriate management?",
    options: [
      { t: "Cilostazol and supervised exercise", why: "For claudication. She has critical limb ischemia (rest pain + tissue loss) — needs revascularization." },
      { t: "Balloon angioplasty of the tibial arteries", why: "Endovascular works best for short, focal lesions; long multi-vessel occlusion fails." },
      { t: "Femoral to distal posterior tibial artery bypass with vein", why: "Correct. Long-segment disease with a distal target (reconstitution) → vein bypass." },
      { t: "Primary transmetatarsal amputation", why: "Wound won't heal without inflow; revascularize first, amputate dead tissue after." },
      { t: "Catheter-directed thrombolysis", why: "For acute thrombosis, not chronic atherosclerotic occlusion." }
    ],
    a: 2, takeaway: "CLI: revascularize. Short focal → endo. Long/multilevel → bypass to the reconstituted vessel."
  },

  // ---------- UPPER GI ----------
  {
    id: "u1", system: "ugi", topic: "ugib",
    stem: "A 58-year-old man taking ibuprofen for back pain has 2 episodes of melena and one of hematemesis. BP 94/60, HR 118. After 2 L crystalloid and 2 units PRBC, BP is 112/70, HR 96. IV pantoprazole is started. Which is the most appropriate next step?",
    options: [
      { t: "Upper endoscopy", why: "Correct. Resuscitated UGIB → EGD within 24 h (sooner if unstable): diagnostic and therapeutic." },
      { t: "CT angiography", why: "For LGIB or failed endoscopy localization. EGD first for upper source." },
      { t: "Exploratory laparotomy", why: "Only after endoscopic failure (usually twice) or if IR unavailable." },
      { t: "Tagged RBC scan", why: "Slow, poor localization; used in occult LGIB." },
      { t: "Octreotide infusion", why: "For variceal bleeding (portal HTN). This is an NSAID ulcer." }
    ],
    a: 0, takeaway: "UGIB: resuscitate → PPI → EGD. Rebleed → repeat EGD → embolization/surgery."
  },
  {
    id: "u2", system: "ugi", topic: "ugib",
    stem: "A 64-year-old man with a bleeding posterior duodenal bulb ulcer has endoscopic clipping and epinephrine injection. He rebleeds 18 hours later; repeat endoscopy fails to control the bleeding. He has severe COPD and an ejection fraction of 20%. BP 98/60 after transfusion. Which is the most appropriate next step?",
    options: [
      { t: "Third attempt at endoscopic therapy", why: "Two failed attempts → escalate. Endless scoping delays definitive control." },
      { t: "Transcatheter arterial embolization of the gastroduodenal artery", why: "Correct. High surgical risk + failed endoscopy → IR embolization of the GDA." },
      { t: "Duodenotomy and oversewing of the gastroduodenal artery", why: "Right for a fit patient or when IR fails — but EF 20% + severe COPD makes laparotomy very high risk." },
      { t: "High-dose PPI and observation", why: "He's actively bleeding after failed endoscopy — observation isn't an option." },
      { t: "Transjugular intrahepatic portosystemic shunt", why: "For variceal bleeding." }
    ],
    a: 1, takeaway: "Failed endoscopy x2: embolize if high surgical risk; operate if fit / IR fails."
  },
  {
    id: "u3", system: "ugi", topic: "boerhaave",
    stem: "A 45-year-old man has severe substernal chest pain after an episode of forceful vomiting following a night of heavy drinking. Temp 38.4°C, HR 122. There is crepitus in the suprasternal notch. CXR shows pneumomediastinum and a small left pleural effusion. Which is the most appropriate next diagnostic step?",
    options: [
      { t: "Upper endoscopy", why: "Insufflation can enlarge the tear and push air/contents into the mediastinum." },
      { t: "Barium esophagram", why: "Barium in the mediastinum causes severe inflammation — start with water-soluble." },
      { t: "Water-soluble contrast esophagram", why: "Correct. Confirms and localizes the leak. Follow with thin barium if negative." },
      { t: "Troponin and serial ECGs", why: "ACS doesn't cause pneumomediastinum and crepitus." },
      { t: "Thoracentesis", why: "Would show low pH, high amylase, food particles — but it's not the next step." }
    ],
    a: 2, takeaway: "Boerhaave: Gastrografin swallow (or CT). Early surgical repair if not contained."
  },
  {
    id: "u4", system: "ugi", topic: "achalasia",
    stem: "A 71-year-old man has 3 months of progressive dysphagia to solids and liquids and an 11-kg weight loss. Barium swallow shows a dilated esophagus with smooth distal tapering. Which of the following is the most appropriate next step?",
    options: [
      { t: "Laparoscopic Heller myotomy", why: "Jumps over the key exclusion: in an older pt with rapid weight loss, this is GEJ cancer until proven otherwise." },
      { t: "Upper endoscopy with biopsy", why: "Correct. Pseudoachalasia (tumor) must be excluded before any achalasia therapy." },
      { t: "Pneumatic dilation", why: "Dilating a cancer risks perforation and delays dx." },
      { t: "Botulinum toxin injection", why: "Temporizing achalasia tx for poor surgical candidates — not before ruling out cancer." },
      { t: "Trial of high-dose PPI", why: "GERD treatment; doesn't fit and wastes time." }
    ],
    a: 1, takeaway: "Short history + older + weight loss + bird's beak = pseudoachalasia → EGD."
  },
  {
    id: "u5", system: "ugi", topic: "gastricca",
    stem: "A 41-year-old woman had a laparoscopic Roux-en-Y gastric bypass 2 days ago. She reports mild abdominal discomfort and anxiety. Temp 37.8°C, HR 132, BP 118/74, RR 24. WBC 11,000. Abdomen is soft with mild periumbilical tenderness. Which is the most likely diagnosis?",
    options: [
      { t: "Pulmonary embolism", why: "Possible (tachycardia, tachypnea) — but in post-bariatric pts the exam answer for unexplained tachycardia is leak first." },
      { t: "Anastomotic leak", why: "Correct. Persistent tachycardia >120 is often the ONLY sign — obesity hides peritonitis. → CT/reoperation." },
      { t: "Dumping syndrome", why: "Occurs after eating, not on POD 2 with SIRS." },
      { t: "Anxiety and inadequate analgesia", why: "Attributing tachycardia to pain/anxiety is how leaks are missed." },
      { t: "Internal hernia", why: "Usually weeks to years later after weight loss." }
    ],
    a: 1, takeaway: "Post-bariatric tachycardia = leak until proven otherwise."
  },
  {
    id: "u6", system: "ugi", topic: "perfpud",
    stem: "A 52-year-old man on daily naproxen has sudden severe epigastric pain that became generalized over 3 hours. The abdomen is rigid with rebound. Upright CXR shows free air under the right hemidiaphragm. After IV fluids, antibiotics, and PPI, which is the most appropriate management?",
    options: [
      { t: "Nonoperative management with NG suction", why: "Only for a sealed perforation on contrast study in a stable pt WITHOUT peritonitis. He has diffuse peritonitis." },
      { t: "Laparotomy/laparoscopy with omental (Graham) patch", why: "Correct. Free perforation + peritonitis → patch + washout. Then treat H. pylori." },
      { t: "Upper endoscopy", why: "Insufflation through a perforation worsens contamination." },
      { t: "Total gastrectomy", why: "Massive overtreatment for a perforated duodenal ulcer." },
      { t: "CT abdomen before deciding", why: "Free air + peritonitis already answers the question." }
    ],
    a: 1, takeaway: "Free air + peritonitis → OR (Graham patch)."
  },

  // ---------- LOWER GI ----------
  {
    id: "l1", system: "lgi", topic: "sbo",
    stem: "A 46-year-old man with prior appendectomy has 18 hours of crampy pain and bilious vomiting. Temp 38.7°C, HR 118. The abdomen is distended with focal tenderness and guarding in the right lower quadrant. WBC 17,500 with bandemia. Lactate 3.4. CT shows dilated small bowel with a transition point. Which is the most appropriate next step?",
    options: [
      { t: "NG decompression and serial exams for 48 hours", why: "Appropriate only WITHOUT strangulation signs. Fever, tachycardia, leukocytosis, focal peritonitis, ↑lactate = strangulation." },
      { t: "Water-soluble contrast challenge", why: "Predicts resolution in adhesive partial SBO; contraindicated when strangulation is suspected." },
      { t: "Exploratory laparotomy", why: "Correct. Strangulation signs → OR now." },
      { t: "Colonoscopy", why: "No role in SBO." },
      { t: "Neostigmine", why: "For Ogilvie (pseudo-obstruction), never for mechanical obstruction." }
    ],
    a: 2, takeaway: "SBO: conservative only if no strangulation. Fever/tachy/↑WBC/↑lactate/peritonitis → OR."
  },
  {
    id: "l2", system: "lgi", topic: "sbo",
    stem: "An 81-year-old woman with no previous abdominal surgery has 2 days of nausea, vomiting and abdominal distention. AXR shows dilated small bowel loops with air-fluid levels. She has a small, tender, firm bulge below and lateral to the pubic tubercle on the right. What is the most likely cause?",
    options: [
      { t: "Adhesions", why: "Most common cause overall — but needs prior surgery." },
      { t: "Femoral hernia", why: "Correct. Below the inguinal ligament, elderly woman, virgin abdomen. High strangulation risk → OR." },
      { t: "Indirect inguinal hernia", why: "Above the inguinal ligament, lateral to the inferior epigastrics." },
      { t: "Gallstone ileus", why: "Would show pneumobilia + ectopic stone; groin bulge points elsewhere." },
      { t: "Obturator hernia", why: "Also elderly thin women; Howship-Romberg sign (medial thigh pain), no visible groin bulge." }
    ],
    a: 1, takeaway: "No prior surgery + SBO → examine the groin."
  },
  {
    id: "l3", system: "lgi", topic: "lbo",
    stem: "An 80-year-old nursing home resident has abdominal distention and obstipation for 3 days. Vitals normal; no peritonitis. AXR shows a massively dilated inverted-U loop arising from the pelvis. Flexible sigmoidoscopy detorses the bowel with a gush of gas and stool; mucosa appears viable. A rectal tube is placed. What is the most appropriate next step?",
    options: [
      { t: "Discharge with outpatient colonoscopy", why: "Recurrence after detorsion alone is very high." },
      { t: "Elective sigmoid colectomy during this admission", why: "Correct. Least invasive to fix the emergency, definitive surgery to prevent recurrence." },
      { t: "Emergency Hartmann procedure", why: "For gangrene/perforation/failed detorsion." },
      { t: "Barium enema to confirm reduction", why: "Nothing to add; the scope already confirmed." },
      { t: "Neostigmine", why: "Ogilvie therapy, not mechanical volvulus." }
    ],
    a: 1, takeaway: "Sigmoid volvulus: detorse → resect same admission. Cecal volvulus → OR first."
  },
  {
    id: "l4", system: "lgi", topic: "diverticulitis",
    stem: "A 58-year-old woman has 4 days of left lower quadrant pain and fever 38.7°C. Tender LLQ, no rebound. BP 124/78, HR 98. CT shows sigmoid diverticulitis with a 6-cm pelvic abscess; no free air. IV antibiotics are started. What is the most appropriate next step?",
    options: [
      { t: "Continue IV antibiotics alone", why: "Abscesses ≥3–4 cm rarely resolve on antibiotics alone." },
      { t: "CT-guided percutaneous drainage", why: "Correct. Hinchey II (pelvic abscess) → drain + abx; may allow a later one-stage resection." },
      { t: "Hartmann procedure", why: "For purulent/feculent peritonitis (Hinchey III/IV) or failed drainage." },
      { t: "Laparoscopic lavage", why: "Considered for Hinchey III purulent peritonitis, not a drainable abscess." },
      { t: "Colonoscopy", why: "Contraindicated acutely (perforation). Do it 6–8 weeks later to rule out cancer." }
    ],
    a: 1, takeaway: "Hinchey I pericolic / II pelvic abscess → drain if large. III/IV peritonitis → OR."
  },
  {
    id: "l5", system: "lgi", topic: "lgib",
    stem: "A 77-year-old man has sudden painless passage of large amounts of maroon blood. BP 86/50, HR 124. NG aspirate shows bile without blood. After 2 L crystalloid and 2 units PRBC, BP is 92/58 and he continues to pass blood. Which is the most appropriate next step?",
    options: [
      { t: "Colonoscopy after 4 L polyethylene glycol prep", why: "For stable pts. Takes hours; he's still unstable." },
      { t: "CT angiography", why: "Correct. Brisk ongoing bleeding → CTA localizes → angioembolization." },
      { t: "Exploratory laparotomy with subtotal colectomy", why: "Last resort when localization fails or bleeding is massive and continuing — not before trying to localize." },
      { t: "Tagged RBC scan", why: "Detects slower bleeds but localizes poorly and takes time." },
      { t: "Capsule endoscopy", why: "For obscure small-bowel bleeding in stable pts." }
    ],
    a: 1, takeaway: "LGIB: stable → colonoscopy. Brisk/unstable → CTA → embolization. Surgery last."
  },
  {
    id: "l6", system: "lgi", topic: "appendicitis",
    stem: "A 34-year-old woman at 24 weeks' gestation has 18 hours of anorexia and pain that started periumbilically and is now in the right flank/upper quadrant. Temp 38.1°C, WBC 15,500. Ultrasound is non-diagnostic. Which is the most appropriate next step?",
    options: [
      { t: "CT with IV contrast", why: "Avoided in pregnancy when MRI is available (radiation)." },
      { t: "MRI of the abdomen without gadolinium", why: "Correct. Non-diagnostic US in pregnancy → MRI." },
      { t: "Observation and repeat exam in 24 hours", why: "Perforation is what kills the fetus. Don't wait." },
      { t: "IV antibiotics alone", why: "Not the standard in pregnancy." },
      { t: "HIDA scan", why: "The appendix moves up — the RUQ location is the trap, not gallbladder." }
    ],
    a: 1, takeaway: "Pregnant + appendicitis concern: US → MRI → appendectomy. Fetal loss risk is from perforation."
  },
  {
    id: "l7", system: "lgi", topic: "ibd",
    stem: "A 28-year-old woman with ulcerative colitis has 10 bloody stools/day, temp 38.9°C, HR 124, and abdominal distention. AXR shows transverse colon dilation to 8 cm. After 48 hours of IV steroids, bowel rest and antibiotics, she is worse. Which is the most appropriate operation?",
    options: [
      { t: "Total proctocolectomy with ileal pouch–anal anastomosis", why: "Definitive elective operation; too long and risky in a septic, toxic patient." },
      { t: "Subtotal colectomy with end ileostomy", why: "Correct. Removes the toxic colon quickly; rectum dealt with later (pouch once stable)." },
      { t: "Segmental transverse colectomy", why: "UC is continuous from the rectum — segmental resection leaves disease." },
      { t: "Diverting loop ileostomy only", why: "Leaves the toxic colon in place." },
      { t: "Colonoscopic decompression", why: "Risk of perforation in toxic megacolon." }
    ],
    a: 1, takeaway: "Toxic megacolon failing medical tx → subtotal colectomy + end ileostomy."
  },
  {
    id: "l8", system: "lgi", topic: "lbo",
    stem: "A 70-year-old man is 4 days post hip replacement. He has abdominal distention without pain. Abdomen is tympanitic and nontender. K 3.1. CT shows a cecum of 11 cm and diffuse colonic dilation without a transition point. He is on oxycodone. Electrolytes are corrected and opioids stopped. 48 hours later the cecum is 13 cm. Which is the most appropriate next step?",
    options: [
      { t: "IV neostigmine with cardiac monitoring", why: "Correct. Failed conservative tx of Ogilvie → neostigmine (atropine at bedside for bradycardia)." },
      { t: "Right hemicolectomy", why: "Surgery is for perforation/ischemia or failed neostigmine + decompression." },
      { t: "Sigmoidoscopic detorsion", why: "Volvulus treatment; there's no twist here." },
      { t: "Continue observation", why: "Cecum >12 cm and growing → perforation risk; escalate." },
      { t: "Methylnaltrexone and discharge", why: "Not adequate for an enlarging 13-cm cecum." }
    ],
    a: 0, takeaway: "Ogilvie: fix lytes/stop opioids → neostigmine → colonoscopic decompression → surgery."
  },

  // ---------- HPB ----------
  {
    id: "h1", system: "hpb", topic: "biliary",
    stem: "A 64-year-old woman has fever 39.2°C, RUQ pain and jaundice. BP 84/50, HR 126. She is confused. Bilirubin 6.1, ALP 410. US shows a dilated CBD (11 mm) and gallstones. After fluids and IV antibiotics, BP is 92/58. Which is the most appropriate next step?",
    options: [
      { t: "Laparoscopic cholecystectomy", why: "Doesn't decompress the infected CBD; she's too sick for surgery." },
      { t: "Urgent ERCP with sphincterotomy and stone extraction", why: "Correct. Reynolds pentad → decompress the biliary tree urgently." },
      { t: "MRCP", why: "Diagnosis is already clear; she needs drainage, not more imaging." },
      { t: "HIDA scan", why: "Evaluates cystic duct patency (cholecystitis)." },
      { t: "Open CBD exploration", why: "Higher-risk alternative only if ERCP/PTC fail." }
    ],
    a: 1, takeaway: "Cholangitis: abx + ERCP. Chole later."
  },
  {
    id: "h2", system: "hpb", topic: "biliary",
    stem: "A 78-year-old man in the ICU on day 12 after severe burns develops fever and RUQ tenderness. US shows a distended gallbladder with wall thickening and pericholecystic fluid, no stones. He requires norepinephrine. Which is the most appropriate next step?",
    options: [
      { t: "Laparoscopic cholecystectomy", why: "Ideal in a fit patient; too risky in an unstable ICU pt on pressors." },
      { t: "Percutaneous cholecystostomy tube", why: "Correct. Acalculous cholecystitis in a critically ill pt → drain at the bedside + abx." },
      { t: "ERCP", why: "Doesn't drain the gallbladder (cystic duct issue, not CBD)." },
      { t: "Ursodeoxycholic acid", why: "Dissolves cholesterol stones over months; no role." },
      { t: "Antibiotics alone", why: "High risk of gangrene/perforation without drainage." }
    ],
    a: 1, takeaway: "Too sick for OR → perc cholecystostomy."
  },
  {
    id: "h3", system: "hpb", topic: "pancreatitis",
    stem: "A 54-year-old man is on day 9 of severe gallstone pancreatitis. He was improving, but now has fever 39.4°C and rising WBC. CT shows 40% pancreatic necrosis with gas bubbles within the necrotic collection. He is hemodynamically stable. Which is the most appropriate next step?",
    options: [
      { t: "Immediate open necrosectomy", why: "Early open necrosectomy has very high mortality; delay to ≥4 weeks when possible." },
      { t: "IV carbapenem and delayed intervention (step-up)", why: "Correct. Infected necrosis → antibiotics; then perc/endoscopic drainage → minimally invasive necrosectomy if needed, ideally after walling off." },
      { t: "ERCP", why: "Only if cholangitis or ongoing biliary obstruction." },
      { t: "Cholecystectomy now", why: "Wait until pancreatitis/collections settle." },
      { t: "Observation without antibiotics", why: "Gas in necrosis = infected." }
    ],
    a: 1, takeaway: "Infected necrosis: abx → step-up approach → delay surgery."
  },
  {
    id: "h4", system: "hpb", topic: "biliary",
    stem: "A 76-year-old woman has 3 days of vomiting and distention. AXR shows dilated small bowel, air in the biliary tree, and a 3-cm calcified density in the right lower quadrant. Which is the most appropriate operation?",
    options: [
      { t: "Enterotomy proximal to the stone with stone extraction", why: "Correct. Gallstone ileus → relieve the obstruction (enterolithotomy). Fistula/gallbladder addressed later if at all." },
      { t: "Cholecystectomy and fistula repair with stone extraction in one stage", why: "Prolonged operation in an elderly, obstructed pt; higher mortality. Not routine." },
      { t: "Right hemicolectomy", why: "The stone is in the terminal ileum; resection isn't needed unless ischemic." },
      { t: "ERCP", why: "The problem is the stone in the bowel, not the CBD." },
      { t: "Nasogastric decompression only", why: "Mechanical obstruction by a large stone won't resolve." }
    ],
    a: 0, takeaway: "Gallstone ileus: Rigler triad → enterolithotomy."
  },

  // ---------- TRAUMA ----------
  {
    id: "t1", system: "trauma", topic: "atls",
    stem: "A 34-year-old man is brought in after a motorcycle crash. BP 76/40, HR 140. Airway patent, breath sounds equal, CXR clear. FAST is negative. Pelvic X-ray shows pubic symphysis diastasis and sacroiliac widening. A pelvic binder is placed and 2 units of blood are given; BP remains 80/44. Which is the most appropriate next step?",
    options: [
      { t: "Exploratory laparotomy", why: "FAST negative; pelvic bleeding is retroperitoneal — laparotomy opens the tamponade and doesn't control it." },
      { t: "Angiography with embolization (or preperitoneal packing)", why: "Correct. Arterial pelvic bleeding → angioembolization." },
      { t: "CT abdomen and pelvis", why: "Unstable patients don't go to CT." },
      { t: "Diagnostic peritoneal lavage", why: "FAST already done; doesn't address the pelvic source." },
      { t: "External fixation alone", why: "Helps venous bleeding but arterial ongoing hemorrhage needs embolization." }
    ],
    a: 1, takeaway: "Unstable + FAST− + pelvic fx → binder → angioembolization."
  },
  {
    id: "t2", system: "trauma", topic: "pen",
    stem: "A 26-year-old man has a stab wound to the left chest at the 4th intercostal space, midclavicular line. BP 74/50, HR 132. Neck veins are distended. Breath sounds are equal bilaterally. Heart sounds are muffled. Which is the most appropriate next step?",
    options: [
      { t: "Needle decompression of the left chest", why: "Tension PTX would have absent breath sounds on the affected side." },
      { t: "Pericardial window / sternotomy (after FAST confirms pericardial fluid)", why: "Correct. Beck triad after penetrating precordial wound = tamponade → surgical decompression." },
      { t: "Left chest tube", why: "Hemothorax: absent breath sounds and flat neck veins." },
      { t: "CT chest with contrast", why: "Unstable." },
      { t: "Echocardiography in the radiology suite", why: "Bedside FAST does it; never move an unstable pt." }
    ],
    a: 1, takeaway: "JVD + equal breath sounds + hypotension = tamponade."
  },
  {
    id: "t3", system: "trauma", topic: "headtrauma",
    stem: "A 19-year-old man was hit in the temple with a baseball bat. He lost consciousness briefly, then was alert and talking in the ED. 2 hours later he becomes drowsy, and his right pupil is dilated and sluggish. Which is the most likely vessel injured?",
    options: [
      { t: "Bridging veins", why: "Subdural: slower, elderly, crescent, no classic lucid interval." },
      { t: "Middle meningeal artery", why: "Correct. Temporal bone fx → arterial epidural bleed → lucid interval → uncal herniation (ipsilateral CN III)." },
      { t: "Middle cerebral artery", why: "Stroke / intraparenchymal, not this trauma pattern." },
      { t: "Anterior communicating artery aneurysm", why: "SAH: thunderclap headache, not trauma lucid interval." },
      { t: "Basilar artery", why: "Posterior circulation, would give pinpoint pupils/coma, not unilateral dilated pupil." }
    ],
    a: 1, takeaway: "Lucid interval + blown ipsilateral pupil = epidural (MMA)."
  },
  {
    id: "t4", system: "trauma", topic: "burns",
    stem: "A 70-kg man has partial- and full-thickness burns over 40% TBSA from a house fire 2 hours ago. Using the Parkland formula, how much lactated Ringer's should he receive in the next 6 hours?",
    options: [
      { t: "2800 mL", why: "That's the hourly-rate trap / wrong multiplication." },
      { t: "5600 mL", why: "Correct. 4 × 70 × 40 = 11,200 mL/24 h. Half (5600) in the first 8 h FROM BURN — 2 h already passed, so give 5600 over the next 6 h." },
      { t: "11,200 mL", why: "That's the 24-hour total." },
      { t: "8400 mL", why: "Arithmetic doesn't match Parkland." },
      { t: "4200 mL", why: "Assumes the first 8 h started at arrival, ignoring the clock starts at the burn — and uses 3/4 of it." }
    ],
    a: 1, takeaway: "Parkland clock starts at the time of burn. Titrate to UOP 0.5 mL/kg/h."
  },
  {
    id: "t5", system: "trauma", topic: "pen",
    stem: "A 30-year-old man has a gunshot wound to the left neck (zone II). He is alert. BP 128/80. There is an expanding pulsatile hematoma and a bruit over the wound. Which is the most appropriate next step?",
    options: [
      { t: "CT angiography of the neck", why: "For STABLE pts WITHOUT hard signs." },
      { t: "Operative exploration", why: "Correct. Hard signs (expanding/pulsatile hematoma, bruit/thrill, active bleeding, airway compromise) → OR." },
      { t: "Esophagogram", why: "Part of the workup for aerodigestive injury in stable pts without hard signs." },
      { t: "Observation with serial exams", why: "Hard vascular signs are not watched." },
      { t: "Probe the wound in the ED", why: "Never probe neck wounds — can dislodge clot." }
    ],
    a: 1, takeaway: "Penetrating neck: hard signs → OR. Otherwise → CTA."
  },
  {
    id: "t6", system: "trauma", topic: "atls",
    stem: "A 22-year-old restrained driver has a seat-belt abrasion across the lower abdomen. BP 124/76, HR 96. CT shows a small amount of free fluid without solid organ injury and a flexion-distraction fracture of L2. What is the most likely associated injury?",
    options: [
      { t: "Splenic laceration", why: "Would be seen on CT as a solid organ injury." },
      { t: "Hollow viscus / mesenteric injury", why: "Correct. Seat-belt sign + Chance fracture + free fluid without solid organ injury → bowel injury until proven otherwise → laparoscopy/laparotomy or close observation." },
      { t: "Aortic transection", why: "Deceleration injury of the thoracic aorta — widened mediastinum." },
      { t: "Bladder rupture", why: "Pelvic fx + hematuria." },
      { t: "Diaphragmatic rupture", why: "Usually left-sided after lateral impact; bowel in chest on CXR." }
    ],
    a: 1, takeaway: "Free fluid with NO solid organ injury = hollow viscus injury."
  },

  // ---------- PERIOP ----------
  {
    id: "p1", system: "periop", topic: "heme",
    stem: "A 57-year-old woman is POD 7 after sigmoid colectomy on SC heparin prophylaxis. Her right arm is swollen and painful; duplex shows axillary vein thrombosis. Platelets: 260,000 pre-op → 95,000 now. Which is the most appropriate management?",
    options: [
      { t: "Stop heparin and observe", why: "HIT is prothrombotic for weeks — stopping heparin alone leaves high thrombosis risk." },
      { t: "Stop heparin and start argatroban", why: "Correct. Stop ALL heparin + non-heparin anticoagulant." },
      { t: "Switch to enoxaparin", why: "LMWH cross-reacts with HIT antibodies." },
      { t: "Platelet transfusion", why: "Fuel on the fire — more thrombosis." },
      { t: "Start warfarin", why: "Warfarin alone early in HIT → protein C drops → venous limb gangrene. Start only after platelets recover, overlapped." }
    ],
    a: 1, takeaway: "HIT: stop all heparin + argatroban/bivalirudin/fondaparinux."
  },
  {
    id: "p2", system: "periop", topic: "metabolic",
    stem: "A 66-year-old man with rheumatoid arthritis on prednisone 15 mg/day for years undergoes emergency laparotomy. In the ICU he is hypotensive despite 4 L of crystalloid and escalating norepinephrine. Na 129, K 5.4, glucose 62. Which is the most appropriate next step?",
    options: [
      { t: "Add vasopressin", why: "More pressors won't work — the problem is missing cortisol (permissive for catecholamines)." },
      { t: "Hydrocortisone 100 mg IV", why: "Correct. Adrenal crisis from HPA suppression. Treat first, test later." },
      { t: "ACTH stimulation test before treatment", why: "Don't delay treatment for testing in a crashing pt." },
      { t: "Return to OR for re-exploration", why: "Possible if bleeding/leak — but the labs scream adrenal insufficiency." },
      { t: "Fludrocortisone", why: "Mineralocorticoid; hydrocortisone at stress dose already covers it." }
    ],
    a: 1, takeaway: "Pressor-refractory shock + chronic steroids → hydrocortisone."
  },
  {
    id: "p3", system: "periop", topic: "oliguria",
    stem: "A 70-year-old man is 6 hours after open AAA repair. Urine output was 60 mL/h, then abruptly 0 mL for the past 2 hours. BP 128/74, HR 88. Which is the most appropriate next step?",
    options: [
      { t: "IV furosemide", why: "Never 'treat the number' before checking the catheter/volume." },
      { t: "Irrigate or replace the Foley catheter", why: "Correct. Abrupt anuria = mechanical obstruction of the catheter until proven otherwise." },
      { t: "Renal ultrasound", why: "After you've checked the Foley." },
      { t: "1 L crystalloid bolus", why: "Volume is next if the catheter is patent; abrupt zero suggests mechanical." },
      { t: "Renal artery duplex", why: "Renal artery issue (clamp/embolism) is possible after AAA repair but comes after excluding the easy cause." }
    ],
    a: 1, takeaway: "Sudden anuria: check the Foley first."
  },
  {
    id: "p4", system: "periop", topic: "heme",
    stem: "Ten minutes into a PRBC transfusion, a post-op patient develops fever 39.1°C, chills, flank pain and red urine. BP 88/50. What is the first step?",
    options: [
      { t: "Acetaminophen and continue at slower rate", why: "That's for FNHTR (fever only). This is acute hemolysis." },
      { t: "Stop the transfusion", why: "Correct. Stop first, then fluids to maintain UOP, DAT, recheck crossmatch." },
      { t: "IV diphenhydramine", why: "Urticarial/allergic reactions." },
      { t: "IM epinephrine", why: "Anaphylaxis (IgA deficiency): hypotension + wheeze WITHOUT fever." },
      { t: "IV furosemide", why: "TACO (volume overload)." }
    ],
    a: 1, takeaway: "Any suspected transfusion reaction: stop the transfusion first."
  },
  {
    id: "p5", system: "periop", topic: "postopfever",
    stem: "During a laparoscopic cholecystectomy under sevoflurane, a 24-year-old man develops masseter rigidity, HR 140, and end-tidal CO2 rising from 38 to 72 mm Hg. Temperature is 38.0°C. Which is the most appropriate drug?",
    options: [
      { t: "Dantrolene", why: "Correct. Malignant hyperthermia: RYR1 → blocks SR calcium release. Stop volatile agent, hyperventilate with 100% O2, cool." },
      { t: "Acetaminophen", why: "Fever is a LATE sign; doesn't address the mechanism." },
      { t: "Bromocriptine", why: "Used in neuroleptic malignant syndrome." },
      { t: "Cyproheptadine", why: "Serotonin syndrome." },
      { t: "Succinylcholine", why: "Trigger of MH — worsens it." }
    ],
    a: 0, takeaway: "Rising ETCO2 + rigidity under volatile anesthetic = MH → dantrolene."
  },
  {
    id: "p6", system: "periop", topic: "metabolic",
    stem: "A 48-year-old man with chronic alcohol use and 15-kg weight loss is started on full-strength TPN after surgery for a perforated ulcer. On day 3 he develops weakness, respiratory failure requiring intubation, and arrhythmias. Which lab abnormality is most likely responsible?",
    options: [
      { t: "Hypercalcemia", why: "Not part of refeeding." },
      { t: "Hypophosphatemia", why: "Correct. Insulin drives PO4 into cells for ATP → ↓ATP in respiratory muscles and myocardium." },
      { t: "Hypernatremia", why: "Not the key refeeding defect." },
      { t: "Hyperkalemia", why: "Refeeding causes HYPOkalemia (shift into cells)." },
      { t: "Hypermagnesemia", why: "HYPOmagnesemia in refeeding." }
    ],
    a: 1, takeaway: "Refeeding: ↓PO4 (+↓K, ↓Mg). Start slow, thiamine first."
  },

  // ---------- ORTHO ----------
  {
    id: "o1", system: "ortho", topic: "compartment",
    stem: "A 24-year-old man has a closed tibial shaft fracture. 6 hours after a long-leg cast, he has severe pain unresponsive to IV morphine and pain on passive toe dorsiflexion. The cast is bivalved and removed; the pain persists. Dorsalis pedis is palpable. BP 128/72. Anterior compartment pressure 50 mm Hg. What is the most appropriate next step?",
    options: [
      { t: "Elevate the leg above heart level and reassess in 1 hour", why: "Elevation above the heart LOWERS perfusion pressure. Keep at heart level." },
      { t: "Repeat compartment pressure in 2 hours", why: "Diagnosis is made — waiting kills muscle." },
      { t: "Emergent four-compartment fasciotomy", why: "Correct. ΔP = 72 − 50 = 22 (<30) and clinical signs. Conservative step (cast removal) already failed." },
      { t: "Arteriography", why: "A palpable pulse never rules out compartment syndrome; angiography wastes time." },
      { t: "PCA morphine", why: "Escalating opioid needs is a sign, not a treatment." }
    ],
    a: 2, takeaway: "Compartment syndrome is clinical; ΔP <30 → fasciotomy of all 4."
  },
  {
    id: "o2", system: "ortho", topic: "pedsortho",
    stem: "A 13-year-old boy (BMI 33) has 3 weeks of left knee pain and a limp. Knee exam is normal. Hip internal rotation is limited, and passive flexion of the hip causes obligatory external rotation. Which is the most appropriate next step?",
    options: [
      { t: "MRI of the left knee", why: "Knee is normal; hip pathology refers to the knee (obturator nerve)." },
      { t: "AP and frog-leg lateral X-rays of both hips", why: "Correct. SCFE — image both hips (bilateral in up to a third)." },
      { t: "Physical therapy and NSAIDs", why: "Delays dx; slip progresses → AVN." },
      { t: "Hip aspiration", why: "For septic arthritis (fever, ↑ESR/WBC)." },
      { t: "Closed reduction under anesthesia", why: "Reduction increases AVN risk; treatment is pinning in situ." }
    ],
    a: 1, takeaway: "Obese adolescent + knee pain + ↓IR = SCFE → hip XR, non-weight bearing, pin in situ."
  },
  {
    id: "o3", system: "ortho", topic: "compartment",
    stem: "A 30-year-old man has an open tibia fracture with a 3-cm wound after a fall from a ladder. Tetanus status is up to date. Which is the most appropriate management in addition to splinting?",
    options: [
      { t: "Wound irrigation in the ED and outpatient follow-up", why: "Open fractures need formal operative debridement." },
      { t: "IV cefazolin and operative irrigation and debridement", why: "Correct. Early IV abx (± gentamicin for large/contaminated wounds) + OR debridement and stabilization." },
      { t: "Oral cephalexin and cast", why: "Inadequate for an open fracture." },
      { t: "Primary closure in the ED", why: "Traps contamination." },
      { t: "Hyperbaric oxygen", why: "No routine role." }
    ],
    a: 1, takeaway: "Open fracture: IV abx + tetanus + OR I&D."
  },

  // ---------- ENDO / BREAST ----------
  {
    id: "e1", system: "endo", topic: "endocrine",
    stem: "A 44-year-old woman has episodic headaches, palpitations, and diaphoresis. BP 186/110. Plasma free metanephrines are markedly elevated; CT shows a 4-cm left adrenal mass. Which is the most appropriate initial medication before surgery?",
    options: [
      { t: "Propranolol", why: "β-block first → unopposed α → hypertensive crisis." },
      { t: "Phenoxybenzamine", why: "Correct. α-blockade 10–14 days + volume expansion, THEN β-blocker for tachycardia, then adrenalectomy." },
      { t: "Spironolactone", why: "Hyperaldosteronism." },
      { t: "Octreotide", why: "Carcinoid crisis prevention." },
      { t: "Hydrochlorothiazide", why: "Volume depletion worsens post-resection hypotension." }
    ],
    a: 1, takeaway: "Pheo: α before β."
  },
  {
    id: "e2", system: "endo", topic: "endocrine",
    stem: "Two hours after total thyroidectomy, a 50-year-old woman develops neck swelling, anxiety, and inspiratory stridor. SpO2 89%. Which is the most appropriate next step?",
    options: [
      { t: "Neck CT", why: "Never send a deteriorating airway to CT." },
      { t: "Open the incision at the bedside and evacuate the hematoma", why: "Correct. Relieves tracheal compression immediately; then return to OR." },
      { t: "IV calcium gluconate", why: "Hypocalcemia causes tingling/tetany/laryngospasm, usually 24–72 h post-op, without neck swelling." },
      { t: "Racemic epinephrine nebulizer", why: "Doesn't treat compression by a hematoma." },
      { t: "Laryngoscopy to evaluate vocal cords", why: "For hoarseness (RLN injury); she has an expanding hematoma." }
    ],
    a: 1, takeaway: "Post-thyroidectomy expanding hematoma + stridor → open the wound at bedside."
  },
  {
    id: "e3", system: "endo", topic: "breast",
    stem: "A 26-year-old woman has a 2-cm firm, mobile, nontender mass in the right breast found 2 months ago that hasn't changed through her cycles. Which is the most appropriate next step?",
    options: [
      { t: "Mammography", why: "Dense young breast → poor sensitivity. First imaging <30 is US." },
      { t: "Breast ultrasound", why: "Correct. <30 → US first; then core needle biopsy if solid and persistent." },
      { t: "Reassurance and re-examine in 1 year", why: "A persistent palpable mass needs imaging." },
      { t: "Excisional biopsy", why: "Tissue dx is by core needle first." },
      { t: "MRI breast", why: "For high-risk screening/extent of disease, not initial evaluation." }
    ],
    a: 1, takeaway: "Breast mass <30 → US. ≥30 → mammo + US. Then core biopsy."
  },
  {
    id: "e4", system: "endo", topic: "endocrine",
    stem: "A 46-year-old woman has a 2.5-cm thyroid nodule. TSH is 0.05 mU/L (low). Which is the most appropriate next step?",
    options: [
      { t: "Fine-needle aspiration", why: "Next step only if TSH normal/high. Low TSH → see if the nodule is hot (rarely malignant)." },
      { t: "Radioactive iodine uptake scan", why: "Correct. Low TSH → scintigraphy. Hot → treat hyperthyroidism. Cold → US-guided FNA." },
      { t: "Total thyroidectomy", why: "No tissue dx or functional status yet." },
      { t: "Repeat TSH in 6 months", why: "Doesn't address the nodule." },
      { t: "Serum calcitonin", why: "Only for suspected MTC (MEN2, family history)." }
    ],
    a: 1, takeaway: "Thyroid nodule: TSH first. Low → scan. Normal/high → US ± FNA."
  },
  {
    id: "e5", system: "endo", topic: "melanoma",
    stem: "A 52-year-old man has a 2-day history of a rapidly spreading area of erythema on the thigh after a minor abrasion. He has severe pain, HR 122, BP 96/60, and an area of skin anesthesia with dusky bullae. CK is elevated. Which is the most appropriate next step?",
    options: [
      { t: "MRI of the thigh", why: "Delays surgery; NSTI is a clinical dx." },
      { t: "IV vancomycin and piperacillin-tazobactam and reassess in 24 hours", why: "Abx are necessary but not sufficient — source control is surgical." },
      { t: "Emergent surgical debridement with broad-spectrum IV antibiotics", why: "Correct. Pain out of proportion, anesthesia, bullae, systemic toxicity = NSTI." },
      { t: "Needle aspiration of the bullae", why: "No therapeutic value." },
      { t: "Hyperbaric oxygen", why: "Adjunct at best; never instead of debridement." }
    ],
    a: 2, takeaway: "NSTI: OR now. Imaging and scores never delay debridement."
  },

  // ---------- PEDS ----------
  {
    id: "k1", system: "peds", topic: "pedsgi",
    stem: "A 5-week-old boy has projectile nonbilious vomiting after every feed for 4 days. He is lethargic with dry mucous membranes. Na 131, Cl 86, K 2.8, HCO3 36. Ultrasound confirms pyloric stenosis. Which is the most appropriate next step?",
    options: [
      { t: "Pyloromyotomy today", why: "Alkalotic infants are at risk of post-op apnea; correct lytes first." },
      { t: "IV 0.9% saline bolus then D5 ½NS with KCl once voiding", why: "Correct. Resuscitate and correct hypochloremic hypokalemic alkalosis, then pyloromyotomy." },
      { t: "Upper GI contrast study", why: "Dx already confirmed by US." },
      { t: "Oral rehydration and discharge", why: "Obstruction persists; can't keep fluids down." },
      { t: "IV acetazolamide", why: "Doesn't correct the chloride/volume deficit driving the alkalosis." }
    ],
    a: 1, takeaway: "Pyloric stenosis is not an emergency operation — fix the alkalosis first."
  },
  {
    id: "k2", system: "peds", topic: "pedsgi",
    stem: "A 2-week-old girl has sudden bilious vomiting. She appears well; abdomen is soft and nondistended. AXR shows a nonspecific gas pattern. Which is the most appropriate next step?",
    options: [
      { t: "Abdominal ultrasound for pyloric stenosis", why: "Pyloric stenosis vomit is NONbilious." },
      { t: "Upper GI contrast series", why: "Correct. Bilious emesis in a neonate = malrotation/volvulus until proven otherwise. Well-appearing → UGI (unstable → OR)." },
      { t: "Observation and feeding trial", why: "Volvulus can infarct the entire midgut in hours." },
      { t: "Contrast enema", why: "Used for distal obstruction (Hirschsprung, meconium ileus)." },
      { t: "Rectal suction biopsy", why: "Hirschsprung workup." }
    ],
    a: 1, takeaway: "Neonate + bilious emesis → UGI series (OR if unstable). Looking well doesn't exclude volvulus."
  },
  {
    id: "k3", system: "peds", topic: "pedsgi",
    stem: "A 14-month-old boy has episodes of inconsolable crying with drawing up his legs, then lethargy between episodes, and one stool with blood and mucus. A sausage-shaped mass is felt in the RUQ. He is afebrile, with no peritoneal signs. Ultrasound shows a target sign. Which is the most appropriate next step?",
    options: [
      { t: "Exploratory laparotomy", why: "For perforation, peritonitis, or failed enema." },
      { t: "Air (or contrast) enema reduction", why: "Correct. Diagnostic and therapeutic." },
      { t: "CT abdomen", why: "Unnecessary radiation; US already diagnostic." },
      { t: "IV antibiotics and observation", why: "Untreated intussusception → ischemia." },
      { t: "Meckel scan", why: "Can be a lead point but isn't the next step." }
    ],
    a: 1, takeaway: "Intussusception: enema first; OR if peritonitis/perf/failure."
  },

  // ---------- URO / HERNIA ----------
  {
    id: "g1", system: "uro", topic: "scrotal",
    stem: "A 15-year-old boy woke with sudden severe left scrotal pain 2 hours ago and vomited. The left testis is high-riding with a horizontal lie. The cremasteric reflex is absent on the left. Which is the most appropriate next step?",
    options: [
      { t: "Doppler ultrasound", why: "Classic presentation shouldn't wait for imaging — every hour costs testicular salvage. US is for equivocal cases." },
      { t: "Surgical exploration with detorsion and bilateral orchiopexy", why: "Correct. Classic torsion → OR. Fix the other side too (bell-clapper is bilateral)." },
      { t: "Antibiotics for epididymitis", why: "Epididymitis: gradual onset, cremasteric preserved, Prehn +." },
      { t: "Analgesia and reassessment in 6 hours", why: "Salvage drops sharply after 6 h." },
      { t: "Urinalysis and urine culture", why: "Doesn't change management in classic torsion." }
    ],
    a: 1, takeaway: "Classic torsion → OR without imaging."
  },
  {
    id: "g2", system: "uro", topic: "scrotal",
    stem: "A 29-year-old man has a painless firm mass in the right testis. US shows a solid intratesticular hypoechoic lesion. AFP and β-hCG are drawn. Which is the most appropriate next step?",
    options: [
      { t: "Trans-scrotal needle biopsy", why: "Violates scrotal lymphatics → seeds inguinal nodes and changes drainage." },
      { t: "Radical inguinal orchiectomy", why: "Correct. Diagnostic and therapeutic; high ligation of the cord through the groin." },
      { t: "Trans-scrotal orchiectomy", why: "Same scrotal violation problem." },
      { t: "Repeat US in 6 weeks", why: "Solid intratesticular mass = cancer until proven otherwise." },
      { t: "Chemotherapy", why: "After histology and staging." }
    ],
    a: 1, takeaway: "Testis mass → inguinal orchiectomy; never through the scrotum."
  },
  {
    id: "g3", system: "uro", topic: "hernia",
    stem: "A 62-year-old man has a painful right groin bulge for 8 hours that he cannot push back. Temp 38.3°C, HR 112. The overlying skin is red and very tender. WBC 15,000. AXR shows dilated small bowel. Which is the most appropriate next step?",
    options: [
      { t: "Manual reduction under sedation in Trendelenburg", why: "Only for incarcerated hernias WITHOUT strangulation signs. Reducing dead bowel → peritonitis." },
      { t: "Emergency operative repair with bowel inspection", why: "Correct. Strangulated hernia → OR (resect nonviable bowel)." },
      { t: "Elective repair in 2 weeks", why: "Strangulation is an emergency." },
      { t: "CT abdomen before deciding", why: "Clinical dx is clear." },
      { t: "Ice packs and analgesia", why: "Delays an emergency." }
    ],
    a: 1, takeaway: "Strangulated hernia (fever, erythema, ↑WBC) → OR, don't reduce."
  },

  // ---------- ETHICS / MIXED (NBME loves these) ----------
  {
    id: "x1", system: "periop", topic: "postopfever",
    stem: "A 67-year-old man scheduled for elective inguinal hernia repair becomes acutely confused in the holding area after premedication and says he no longer wants the operation. Before premedication he consented appropriately. Which is the most appropriate next step?",
    options: [
      { t: "Proceed — he consented before premedication", why: "Consent is ongoing; you can't override a current refusal for an ELECTIVE case." },
      { t: "Ask his wife to consent on his behalf", why: "Surrogates are for incapacitated pts needing decisions that can't wait. This can wait." },
      { t: "Postpone the operation", why: "Correct. Elective surgery + refusal (even if capacity is questionable) → don't proceed. Reschedule when he can decide." },
      { t: "Sedate him further and proceed", why: "Battery." },
      { t: "Obtain an ethics consult and proceed if they approve", why: "Not needed; elective case simply waits." }
    ],
    a: 2, takeaway: "Elective + refusal = stop. Every time."
  },
  {
    id: "x2", system: "lgi", topic: "anorectal",
    stem: "A 30-year-old man has severe pain with defecation and bright red blood on toilet paper for 3 months. Exam shows a posterior midline fissure with a sentinel tag and hypertrophied papilla. He has used fiber and sitz baths for 8 weeks with no improvement. Which is the most appropriate next step?",
    options: [
      { t: "Lateral internal sphincterotomy", why: "Definitive but comes after failed pharmacologic therapy (small incontinence risk)." },
      { t: "Topical nifedipine or diltiazem (or nitroglycerin)", why: "Correct. Chemical sphincterotomy before surgery." },
      { t: "Fistulotomy", why: "For fistula-in-ano." },
      { t: "Colonoscopy", why: "Typical posterior fissure doesn't need it; atypical (lateral) would prompt workup." },
      { t: "Hemorrhoidectomy", why: "Wrong dx." }
    ],
    a: 1, takeaway: "Fissure ladder: fiber/sitz → topical CCB/NTG → botox → LIS."
  }
];
