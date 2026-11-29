// Guide content. Built for the surgery shelf, cross-referenced to de Virgilio
// "Surgery: A Case Based Clinical Review" chapter numbers (the PDF in the Surgery shelf project).
// Each topic: one-liner, mechanism, management ladder (least invasive that WORKS -> escalate),
// exam traps, pearls, check-in questions.

window.SYSTEMS = [
  { id: "vascular", name: "Vascular" },
  { id: "ugi", name: "Upper GI" },
  { id: "lgi", name: "Lower GI" },
  { id: "hpb", name: "Hepatobiliary / Pancreas" },
  { id: "trauma", name: "Trauma & Burns" },
  { id: "periop", name: "Periop & ICU" },
  { id: "ortho", name: "Ortho" },
  { id: "endo", name: "Endocrine & Breast" },
  { id: "peds", name: "Peds surgery" },
  { id: "uro", name: "Uro, Hernia & Ethics" }
];

window.LADDER_RULE = [
  { step: "ABCs / resuscitate", if: "Always first. Airway → breathing → circulation." },
  { step: "Unstable + dx obvious → treat now", if: "No imaging. Tension PTX → needle. Ruptured AAA → OR. Peritonitis → OR." },
  { step: "Unstable + dx unclear → bedside test only", if: "FAST, bedside US, CXR. Never send unstable pts to CT." },
  { step: "Stable → least invasive test that answers the question", if: "US before CT before scope before surgery." },
  { step: "Medical before procedural", if: "Escalate when conservative tx FAILS or a complication appears (perf, ischemia, abscess, obstruction that won't resolve)." },
  { step: "Percutaneous / endoscopic before open", if: "Escalate when anatomy won't allow it, it already failed, or diffuse peritonitis." },
  { step: "Keep the needed drug, treat its side effect", if: "Stop the drug only if the side effect is the emergency (HIT, anaphylaxis)." },
  { step: "Competent pt refuses elective surgery → stop", if: "Every time. Delirium = not competent right now → wait, don't proceed." }
];

window.GUIDE = [
  // ---------------- VASCULAR ----------------
  {
    id: "aaa", system: "vascular", title: "Abdominal aortic aneurysm", ch: "de Virgilio ch 58",
    one: "Smoker, >65, pulsatile mass. Size decides elective repair; stability decides imaging vs OR.",
    mech: [
      "Degradation of elastin/collagen in media (MMPs) → progressive dilation. Laplace: wall tension ∝ radius, so big ones grow faster and rupture more.",
      "Most are infrarenal. Rupture usually into the retroperitoneum → can be temporarily contained (that's why some arrive alive)."
    ],
    ladder: [
      { step: "Screening: one-time abdominal US", if: "Men 65–75 who have ever smoked." },
      { step: "<5.5 cm (♂) / <5.0 cm (♀), asymptomatic → US surveillance", if: "Stop smoking, statin, BP control." },
      { step: "Elective repair (EVAR if anatomy suits, else open)", if: "≥5.5 cm ♂ / ≥5.0 cm ♀, growth >0.5 cm in 6 mo (≈1 cm/yr), or ANY symptoms." },
      { step: "Symptomatic + stable → CTA, then urgent repair", if: "Tender AAA / back pain but normal vitals." },
      { step: "Rupture + unstable → straight to OR", if: "No CT. Permissive hypotension (SBP ~70–90) until the aorta is clamped." }
    ],
    traps: [
      "'Renal colic' in a 65M smoker = AAA until proven otherwise.",
      "DPL/FAST misses it — the blood is retroperitoneal.",
      "Post-EVAR/open repair bloody diarrhea day 1–2 = ischemic colitis (IMA sacrificed) → sigmoidoscopy.",
      "Over-resuscitating a contained rupture blows the clot off. Keep SBP low-normal."
    ],
    pearls: [
      "Endoleak type II (lumbar/IMA back-bleeding) is most common and usually observed.",
      "Aortoenteric fistula: herald bleed after prior aortic graft → EGD to 4th part of duodenum / CTA."
    ],
    checks: [
      { q: "71M, BP 78/40, back pain, pulsatile mass. Resident wants CT 'to plan the repair'. What do you say?", a: "No. Unstable + clinically obvious ruptured AAA → OR now. CT is for stable symptomatic pts." },
      { q: "Woman, 5.2 cm AAA, asymptomatic. Repair or watch?", a: "Repair. Women rupture at smaller diameters → threshold 5.0 cm." }
    ]
  },
  {
    id: "dissection", system: "vascular", title: "Aortic dissection", ch: "de Virgilio ch 9",
    one: "Tearing chest pain → back. Type A (ascending) = surgery. Type B = β-blocker first.",
    mech: [
      "Intimal tear → blood splits the media → false lumen propagates with each stroke. The force driving it is dP/dt (rate of pressure rise), not just BP.",
      "That's why HR control comes before vasodilation: vasodilator alone → reflex tachycardia → ↑dP/dt → extends the tear."
    ],
    ladder: [
      { step: "Stable: CTA chest/abdomen/pelvis", if: "Renal failure or unstable → TEE (bedside)." },
      { step: "IV β-blocker FIRST (esmolol/labetalol)", if: "Target HR <60, SBP 100–120. Add nitroprusside only after HR controlled." },
      { step: "Type A (involves ascending) → emergent open repair", if: "Risk: tamponade, AR, coronary occlusion (RCA → inferior MI), stroke." },
      { step: "Type B uncomplicated → medical", if: "ICU, BP/HR control, serial imaging." },
      { step: "Type B complicated → TEVAR", if: "Malperfusion (gut, kidney, limb), rupture, refractory pain/HTN, rapid expansion." }
    ],
    traps: [
      "Inferior STEMI + widened mediastinum → don't give thrombolytics/heparin. Think dissection into the RCA.",
      "BP difference between arms >20 mmHg = clue.",
      "Marfan → Type A more often. Most common overall = Type B."
    ],
    pearls: ["'Type A = Anything Ascending.'", "Pulse deficit + neuro deficit + AR murmur = proximal dissection."],
    checks: [
      { q: "Type B dissection, HR 115, BP 190/105. Nitroprusside or esmolol first? Why?", a: "Esmolol. Nitroprusside first → reflex tachycardia → ↑ shear force → propagation." }
    ]
  },
  {
    id: "ali", system: "vascular", title: "Acute limb ischemia", ch: "de Virgilio ch 59",
    one: "6 Ps. Heparin immediately. Embolus (AF, normal other leg) vs thrombosis (PAD history).",
    mech: [
      "Embolus: usually cardiac (AF, recent MI mural thrombus) → lodges at bifurcations (common femoral most common). No collaterals → sudden, severe.",
      "Thrombosis: on pre-existing plaque → collaterals already exist → less dramatic, contralateral PAD signs.",
      "Muscle tolerates ~4–6 h of ischemia; nerves go first (sensory loss is the early danger sign)."
    ],
    ladder: [
      { step: "IV unfractionated heparin bolus + drip NOW", if: "Stops clot propagation. Before any imaging." },
      { step: "Classify (Rutherford)", if: "I viable · IIa marginally threatened (toe numbness) · IIb immediately threatened (rest pain, sensory loss beyond toes, mild weakness) · III irreversible (paralysis, rigor, no Doppler)." },
      { step: "Viable/IIa → imaging (CTA/angio) ± catheter-directed thrombolysis", if: "Time allows it." },
      { step: "IIb → emergent revascularization", if: "Embolus → Fogarty embolectomy. Thrombosis on PAD → bypass / endovascular." },
      { step: "Fasciotomy after revascularization", if: "If ischemia was prolonged (≈>4–6 h) → reperfusion compartment syndrome." },
      { step: "III irreversible → primary amputation", if: "Revascularizing dead muscle → hyperK, myoglobinuric AKI, death." }
    ],
    traps: [
      "Thrombolysis is CONTRAINDICATED with recent surgery, stroke, active bleeding — and too slow for IIb.",
      "Post-revasc: hyperkalemia, acidosis, myoglobinuria → watch K and urine; compartment syndrome next.",
      "Don't forget the source: echo for embolus, then long-term anticoagulation."
    ],
    pearls: ["Pulse deficit with intact contralateral pulses + AF = embolus."],
    checks: [
      { q: "AF pt, cold leg 5 h, paralysis of the foot, rigid calf, no Doppler signals. Next?", a: "Rutherford III → amputation. Revascularizing dead muscle releases K+/myoglobin." }
    ]
  },
  {
    id: "pad", system: "vascular", title: "Chronic PAD / claudication", ch: "de Virgilio ch 57",
    one: "Claudication is a cardiovascular-risk problem first, a leg problem second.",
    mech: [
      "Claudication: fixed stenosis can't meet exercise demand → pain one level BELOW the lesion (buttock = aortoiliac, calf = femoropopliteal).",
      "Rest pain / tissue loss (Rutherford 4–6) = critical limb ischemia → limb threat. 5-yr mortality of claudicants ~30%, mostly MI."
    ],
    ladder: [
      { step: "ABI", if: "<0.9 PAD · <0.4 rest pain range · >1.3 non-compressible (diabetic calcinosis) → toe-brachial index." },
      { step: "Claudication: smoking cessation + supervised exercise + statin + antiplatelet ± cilostazol", if: "Most improve or stabilize. Cilostazol CI in heart failure." },
      { step: "Imaging (CTA/angio) only if planning intervention", if: "Lifestyle-limiting despite tx, or CLI." },
      { step: "CLI (rest pain, ulcer, gangrene) → revascularize", if: "Short focal lesion → angioplasty/stent. Long-segment / multilevel → surgical bypass (vein graft)." }
    ],
    traps: [
      "Rest pain relieved by hanging leg off bed (gravity) — not by walking.",
      "Leriche: buttock/thigh claudication + absent FEMORAL pulses + impotence = aortoiliac.",
      "Bilateral SFA disease leaves femoral pulses intact — use pulses to localize.",
      "Buerger: young male smoker, distal digits ± migratory thrombophlebitis → only tx is quitting smoking."
    ],
    pearls: ["Subclavian steal: arm claudication + vertebrobasilar sx when using the arm, BP difference between arms."],
    checks: [
      { q: "Diabetic with calf claudication, ABI 1.4. PAD excluded?", a: "No. Non-compressible calcified vessels falsely ↑ ABI → get toe-brachial index." }
    ]
  },
  {
    id: "carotid", system: "vascular", title: "Carotid stenosis / TIA", ch: "de Virgilio ch 56",
    one: "Amaurosis fugax/hemispheric TIA + ipsilateral ICA stenosis 70–99% → CEA within 2 weeks.",
    mech: [
      "Plaque at the carotid bifurcation embolizes → ophthalmic artery (amaurosis fugax: 'curtain coming down') or MCA territory.",
      "Posterior circulation sx (vertigo, diplopia, drop attacks) are NOT carotid — CEA won't help."
    ],
    ladder: [
      { step: "Carotid duplex US", if: "First test. CTA/MRA if planning intervention." },
      { step: "Everyone: aspirin ± clopidogrel + statin + risk factors", if: "" },
      { step: "Symptomatic 70–99% → CEA (ideally ≤2 wks)", if: "50–69% → consider (men > women). <50% → medical." },
      { step: "Asymptomatic: CEA considered 60–99% (many require 80%+)", if: "Good life expectancy, low surgical risk. Women → medical per de Virgilio." },
      { step: "Stenting (CAS) instead", if: "Hostile neck: prior radiation, prior CEA (restenosis), high lesion." }
    ],
    traps: [
      "100% occlusion → NO CEA (nothing to protect distally, risk > benefit).",
      "Large completed stroke → wait; don't operate on a dense infarct immediately.",
      "Post-CEA: hoarseness (vagus/recurrent laryngeal), tongue deviates to the side of injury (hypoglossal), new neuro deficit in recovery → back to OR (no imaging)."
    ],
    pearls: [],
    checks: [{ q: "Dizziness and diplopia, 80% L ICA stenosis. CEA?", a: "No — posterior circulation symptoms aren't from the carotid." }]
  },
  {
    id: "mesenteric", system: "vascular", title: "Mesenteric ischemia", ch: "de Virgilio ch 3 & 58",
    one: "Pain out of proportion to exam. Acute (AF embolus to SMA) vs chronic (food fear + weight loss).",
    mech: [
      "Mucosa dies first → visceral pain without peritoneal irritation → 'soft belly, writhing pt'. Peritonitis = transmural necrosis (late).",
      "SMA embolus lodges just past middle colic → spares proximal jejunum. Thrombosis occurs at the origin (on plaque).",
      "NOMI: low-flow state (shock, pressors, digoxin, dialysis) → vasospasm."
    ],
    ladder: [
      { step: "Resuscitate + heparin + broad-spectrum abx", if: "Lactate ↑, leukocytosis are late/nonspecific." },
      { step: "Stable, no peritonitis → CTA", if: "Fast, definitive." },
      { step: "Peritonitis → laparotomy", if: "Embolectomy/bypass, resect dead bowel, second-look in 24–48 h." },
      { step: "NOMI → treat cause, stop vasoconstrictors, intra-arterial papaverine", if: "Surgery only for necrosis." },
      { step: "Chronic → CTA → revascularize (stent or bypass)", if: "Postprandial pain, sitophobia, weight loss, usually ≥2 vessels diseased." }
    ],
    traps: ["Duplex is for chronic disease; not for the acutely sick abdomen.", "Normal lactate doesn't exclude it."],
    pearls: ["Ischemic colitis (IMA territory) is different: watershed (splenic flexure, rectosigmoid), bloody diarrhea, usually supportive → colonoscopy."],
    checks: [{ q: "Elderly on norepinephrine in ICU develops abdominal pain + bloody stool, CTA shows patent SMA. Dx?", a: "NOMI. Patent vessels, low flow. Stop/minimize pressors, papaverine." }]
  },

  // ---------------- UPPER GI ----------------
  {
    id: "ugib", system: "ugi", title: "Upper GI bleed / PUD bleed", ch: "de Virgilio ch 49",
    one: "Resuscitate → IV PPI → EGD within 24 h. Endoscopy is diagnostic AND therapeutic.",
    mech: [
      "Posterior duodenal ulcer erodes the gastroduodenal artery (classic massive bleed). Lesser curve gastric ulcer → left gastric.",
      "Hct lags 24 h (whole blood lost). BUN:Cr >30 = digested blood protein + prerenal.",
      "Melena needs ~50–100 mL of blood in the upper tract."
    ],
    ladder: [
      { step: "2 large-bore IVs, crystalloid → blood, type & cross", if: "Transfuse to Hgb ~7 (8 if cardiac)." },
      { step: "IV PPI; if variceal suspect: octreotide + ceftriaxone", if: "" },
      { step: "EGD (≤24 h; sooner if unstable after resuscitation)", if: "Clip, epinephrine + thermal, banding for varices." },
      { step: "Rebleed → repeat EGD", if: "" },
      { step: "Fails 2nd EGD → IR angioembolization (high-risk pt) or surgery", if: "Surgery: duodenotomy + oversew GDA (3-point ligation) + treat H. pylori." },
      { step: "Varices refractory → TIPS (balloon tamponade as bridge)", if: "" }
    ],
    traps: [
      "Hematochezia + hypotension can be UPPER — NG lavage / EGD first if BUN high.",
      "Mallory-Weiss (mucosal tear, stops on its own) vs Boerhaave (transmural, chest pain, sepsis).",
      "Always test/treat H. pylori."
    ],
    pearls: ["Forrest Ia/Ib (active bleeding) and IIa (visible vessel) need endoscopic therapy."],
    checks: [{ q: "Which artery bleeds in a posterior duodenal bulb ulcer?", a: "Gastroduodenal artery (from common hepatic)." }]
  },
  {
    id: "perfpud", system: "ugi", title: "Perforated peptic ulcer", ch: "de Virgilio ch 50",
    one: "Sudden severe epigastric pain → board-like abdomen → free air → OR.",
    mech: ["Anterior duodenal ulcers perforate (free peritoneal cavity). Posterior ones bleed (GDA) or penetrate the pancreas.", "Chemical peritonitis first (acid) → bacterial peritonitis after ~6–12 h."],
    ladder: [
      { step: "Upright CXR (free air under diaphragm)", if: "If CXR negative but suspicion high → CT." },
      { step: "NPO, NG, IV fluids, IV PPI, broad-spectrum abx", if: "" },
      { step: "Laparoscopic/open Graham omental patch + washout", if: "Treat H. pylori after." },
      { step: "Nonoperative ONLY if sealed perforation on contrast study + stable + no peritonitis", if: "Rare exam answer." }
    ],
    traps: ["NSAIDs, steroids + smoking. Steroids blunt peritoneal signs.", "Free air after laparoscopy can be normal for days — context matters."],
    pearls: [],
    checks: [{ q: "Anterior or posterior duodenal ulcer perforates into the free peritoneum?", a: "Anterior. Posterior bleeds (GDA) or penetrates pancreas." }]
  },
  {
    id: "boerhaave", system: "ugi", title: "Boerhaave / esophageal perforation", ch: "de Virgilio ch 52",
    one: "Vomiting → chest pain → crepitus/pneumomediastinum. Water-soluble swallow. Time = mortality.",
    mech: ["Forceful vomiting against a closed cricopharyngeus → full-thickness tear, usually LEFT posterolateral distal esophagus.", "Esophagus has no serosa → leaks easily, sutures hold poorly. Mediastinitis → sepsis fast."],
    ladder: [
      { step: "CXR (pneumomediastinum, L effusion) → water-soluble contrast esophagram", if: "If negative → thin barium. CT if unclear." },
      { step: "NPO, broad-spectrum abx + antifungal, PPI, resuscitation", if: "" },
      { step: "Early (<24 h), healthy tissue → primary repair + buttress + drainage", if: "" },
      { step: "Contained, stable → nonop / endoscopic stent", if: "" },
      { step: "Late or destroyed esophagus → diversion/esophagectomy", if: "" }
    ],
    traps: ["Don't do EGD first in suspected perforation (insufflation worsens it).", "Most common cause of esophageal perforation overall = iatrogenic (EGD), not Boerhaave."],
    pearls: ["Mackler triad: vomiting, chest pain, subcutaneous emphysema."],
    checks: [{ q: "First contrast study for suspected esophageal perforation?", a: "Water-soluble (Gastrografin). Barium in the mediastinum causes inflammation." }]
  },
  {
    id: "achalasia", system: "ugi", title: "Achalasia & dysphagia", ch: "de Virgilio ch 51 / UGI set",
    one: "Dysphagia to solids AND liquids from the start + bird's beak. Manometry confirms; EGD rules out cancer.",
    mech: ["Loss of inhibitory neurons in the myenteric (Auerbach) plexus → LES can't relax + aperistalsis.", "Pseudoachalasia = tumor at GEJ mimicking it — that's why EGD is mandatory."],
    ladder: [
      { step: "Barium swallow (bird's beak)", if: "" },
      { step: "EGD — exclude malignancy", if: "Older pt, rapid weight loss, short history = pseudoachalasia." },
      { step: "Manometry = gold standard", if: "Incomplete LES relaxation + absent peristalsis." },
      { step: "Laparoscopic Heller myotomy + partial fundoplication, or POEM", if: "Pneumatic dilation is an alternative." },
      { step: "Botox", if: "Only for poor surgical candidates (wears off)." }
    ],
    traps: ["Solids → then liquids progressive = mechanical (cancer/stricture). Both from onset = motility.", "Chagas (T. cruzi) causes identical picture."],
    pearls: ["Zenker: elderly, halitosis, regurgitating old food, neck gurgle → cricopharyngeal myotomy ± diverticulectomy."],
    checks: [{ q: "Why add a fundoplication to Heller myotomy?", a: "Myotomy destroys the LES barrier → reflux. Partial wrap (Dor/Toupet) prevents it without causing dysphagia." }]
  },
  {
    id: "gastricca", system: "ugi", title: "Gastric cancer & bariatric", ch: "de Virgilio ch 51",
    one: "Weight loss + early satiety + anemia in an older pt → EGD with biopsy.",
    mech: ["Intestinal type: H. pylori → atrophic gastritis → metaplasia → dysplasia. Diffuse type: signet ring, linitis plastica, CDH1.", "Spread: Virchow node (L supraclavicular), Sister Mary Joseph (umbilicus), Krukenberg (ovary), Blumer shelf."],
    ladder: [
      { step: "EGD + biopsy", if: "" },
      { step: "Staging: CT C/A/P ± EUS (T/N), diagnostic laparoscopy (peritoneal mets)", if: "" },
      { step: "Resectable → (neoadjuvant chemo) + gastrectomy + D2 lymphadenectomy", if: "" },
      { step: "MALT lymphoma → treat H. pylori first", if: "" }
    ],
    traps: ["Bariatric pt with tachycardia >120 post-op = anastomotic leak until proven otherwise → CT/OR.", "Post-RYGB colicky pain/obstruction = internal hernia (Petersen) → laparoscopy, CT may be falsely reassuring."],
    pearls: ["Dumping: early (osmotic fluid shift, 15–30 min) vs late (reactive hypoglycemia, 1–3 h) → small frequent low-sugar meals."],
    checks: [{ q: "RYGB 2 days ago, HR 128, mild abdominal pain, normal WBC. Next?", a: "Treat as leak: CT with oral contrast if stable, low threshold for reoperation." }]
  },

  // ---------------- LOWER GI ----------------
  {
    id: "sbo", system: "lgi", title: "Small bowel obstruction", ch: "de Virgilio ch 2–3",
    one: "Prior surgery → adhesions → trial of NPO/NG. No prior surgery → hernia → OR.",
    mech: [
      "Obstruction → proximal distention → bowel wall edema → venous congestion → arterial compromise (strangulation) → necrosis → perforation.",
      "Vomiting → hypochloremic hypokalemic metabolic alkalosis. Third spacing → hypovolemia."
    ],
    ladder: [
      { step: "AXR: dilated SB >3 cm, air-fluid levels, little colon gas → CT confirms transition point", if: "" },
      { step: "Prior surgery, partial, no strangulation → NPO, NG decompression, IV fluids, Foley", if: "" },
      { step: "Gastrografin challenge", if: "Contrast in colon by ~24 h predicts resolution (diagnostic + therapeutic)." },
      { step: "OR", if: "Strangulation signs (fever, tachy, ↑WBC, ↑lactate, focal tenderness/peritonitis), closed loop on CT, complete obstruction not resolving ~48–72 h, or NO prior surgery (virgin abdomen)." }
    ],
    traps: [
      "Virgin abdomen + SBO → look at the groin: femoral hernia in elderly women (often painless, under inguinal ligament).",
      "Gallstone ileus: elderly woman, pneumobilia + SBO + ectopic stone (Rigler triad) → enterolithotomy (cholecystectomy later/not at same time).",
      "Ileus vs SBO: ileus has gas throughout including colon/rectum, post-op/electrolytes/opioids."
    ],
    pearls: ["Most common cause: adhesions (#1), hernia (#2), cancer.", "In kids: intussusception, malrotation, Meckel."],
    checks: [{ q: "SBO, fever 38.6, HR 118, WBC 17k, focal tenderness. Gastrografin challenge?", a: "No — strangulation signs → OR." }]
  },
  {
    id: "lbo", system: "lgi", title: "Large bowel obstruction & volvulus", ch: "de Virgilio ch 24–25",
    one: "Cancer #1. Sigmoid volvulus = endoscopic detorsion then colectomy same admission. Cecal = OR.",
    mech: [
      "Competent ileocecal valve → closed loop → cecum dilates most (Laplace) → perforates at >10–12 cm.",
      "Sigmoid volvulus: elderly, institutionalized, chronic constipation, redundant sigmoid on a narrow mesentery."
    ],
    ladder: [
      { step: "AXR/CT. Coffee bean (sigmoid) · apple core (cancer) · bird's beak on contrast enema", if: "" },
      { step: "Sigmoid volvulus, no peritonitis → endoscopic detorsion + rectal tube", if: "" },
      { step: "Then elective sigmoidectomy same admission", if: "Recurrence after detorsion alone is very high." },
      { step: "Gangrene/perforation/failed detorsion → Hartmann", if: "" },
      { step: "Cecal volvulus → right hemicolectomy", if: "Endoscopy rarely works." },
      { step: "Obstructing L colon cancer → stent as bridge or resection ± diversion", if: "" }
    ],
    traps: ["Ogilvie (pseudo-obstruction): post-op/ICU pt, massive colon dilation, NO mechanical lesion → NPO, correct lytes, stop opioids → neostigmine (monitor for bradycardia, atropine ready) → colonoscopic decompression → surgery if cecum >12 cm/perforation.", "Rule out mechanical obstruction before neostigmine."],
    pearls: ["'Pencil-thin stools' + iron-deficiency anemia → left-sided cancer. Right-sided → anemia, occult bleeding."],
    checks: [{ q: "What makes Ogilvie different from mechanical LBO on imaging?", a: "No transition point / no obstructing lesion (contrast enema or CT passes freely)." }]
  },
  {
    id: "diverticulitis", system: "lgi", title: "Diverticulitis", ch: "de Virgilio ch 26",
    one: "LLQ pain + fever. CT. Abscess → drain. Peritonitis → Hartmann. Scope in 6–8 weeks.",
    mech: ["Low-fiber → high intraluminal pressure → mucosa herniates at vasa recta entry points (false diverticula). Microperforation → inflammation.", "Diverticulosis BLEEDS (painless, massive). Diverticulitis rarely bleeds."],
    ladder: [
      { step: "CT abdomen/pelvis with contrast", if: "" },
      { step: "Uncomplicated → oral abx outpatient (or none in selected mild cases)", if: "Admit if can't tolerate PO, immunosuppressed, septic." },
      { step: "Hinchey I (pericolic abscess) / II (pelvic/retroperitoneal abscess)", if: "Small (<3–4 cm) → IV abx. Larger → CT-guided percutaneous drain." },
      { step: "Hinchey III (purulent) / IV (feculent peritonitis), free perforation → OR", if: "Hartmann (or resection + anastomosis ± diverting loop) ." },
      { step: "Colonoscopy 6–8 weeks after resolution", if: "Rule out cancer. Never scope during acute episode." },
      { step: "Elective resection", if: "Complicated disease (abscess drained, fistula, stricture), immunosuppressed, or recurrent symptoms affecting QoL." }
    ],
    traps: ["Pneumaturia/fecaluria/recurrent UTI = colovesical fistula → elective sigmoid resection, bladder repaired/Foley.", "Young pt isn't protected — diverticulitis <50 is increasingly common."],
    pearls: [],
    checks: [{ q: "Hinchey stage for a 6 cm pericolic abscess?", a: "Hinchey I (pericolic). II = pelvic/retroperitoneal/distant abscess. Either way: drain it if ≥3–4 cm." }]
  },
  {
    id: "appendicitis", system: "lgi", title: "Appendicitis", ch: "de Virgilio ch 23",
    one: "Periumbilical → RLQ migration, anorexia. Stable perforated with abscess = drain first.",
    mech: ["Lumen obstruction (fecalith, lymphoid hyperplasia in kids) → distention → visceral periumbilical pain (T10) → transmural inflammation irritates parietal peritoneum → localized RLQ (McBurney)."],
    ladder: [
      { step: "Classic presentation in young man → can go to OR on clinical dx", if: "CT for equivocal adults; US first in kids and pregnant pts; MRI in pregnancy if US non-diagnostic." },
      { step: "Uncomplicated → laparoscopic appendectomy + abx", if: "Nonoperative abx is an option in selected pts (not the usual shelf answer)." },
      { step: "Perforated with walled-off abscess, stable → IV abx + perc drain → ± interval appendectomy", if: "Colonoscopy in pts >40–50 after nonoperative tx (cancer mimics)." },
      { step: "Diffuse peritonitis → OR", if: "" }
    ],
    traps: ["Pregnancy: appendix displaced up → RUQ pain. Operate — the fetal risk is from perforation, not the surgery.", "Elderly: blunted signs, more perforation. Rule out cecal cancer."],
    pearls: ["Carcinoid at tip <2 cm → appendectomy enough. >2 cm or base → right hemicolectomy."],
    checks: [{ q: "Day 5 of RLQ pain, stable, CT shows 5 cm periappendiceal abscess. OR now?", a: "No. Perc drain + IV abx. Operating into the phlegmon → ileocecectomy more likely." }]
  },
  {
    id: "lgib", system: "lgi", title: "Lower GI bleed", ch: "de Virgilio ch 22",
    one: "Resuscitate → rule out upper source → colonoscopy if stable; CTA → embolization if brisk.",
    mech: ["Diverticulosis = #1 cause of massive painless LGIB in elderly (right-sided diverticula bleed more). Angiodysplasia: older, aortic stenosis (Heyde).", "Bleeding colon lesions are often intermittent — CTA/RBC scan need active bleeding."],
    ladder: [
      { step: "Resuscitate; NG aspirate/EGD if brisk or BUN ↑", if: "~10% of 'LGIB' is upper." },
      { step: "Stable → bowel prep + colonoscopy (dx + tx)", if: "" },
      { step: "Brisk/unstable after resuscitation → CTA (≥0.3–0.5 mL/min) → IR angioembolization", if: "Tagged RBC scan detects slower bleeds (0.1 mL/min) but poor localization." },
      { step: "Surgery (segmental resection if localized; subtotal colectomy if not)", if: "Last resort: persistent instability, massive transfusion (≈>6 U)." }
    ],
    traps: ["Never do blind segmental resection — rebleed rate is high. Localize first or do subtotal colectomy."],
    pearls: ["Hemorrhoids: internal (above dentate) painless bleeding; external painful when thrombosed → excise if <72 h."],
    checks: [{ q: "Why scan before resecting?", a: "Blind segmental resection misses the source often → rebleeding & mortality." }]
  },
  {
    id: "ibd", system: "lgi", title: "IBD surgery (UC vs Crohn)", ch: "de Virgilio ch 27",
    one: "UC: proctocolectomy cures. Crohn: resect only what causes trouble — bowel-sparing.",
    mech: ["UC: mucosal, continuous from rectum, crypt abscesses → toxic megacolon, cancer risk ↑ with duration/extent, PSC.", "Crohn: transmural skip lesions, terminal ileum, granulomas → fistulas, strictures, abscesses, perianal disease."],
    ladder: [
      { step: "Medical first (5-ASA, steroids, biologics)", if: "" },
      { step: "UC surgery: total proctocolectomy + IPAA (or end ileostomy)", if: "Indications: refractory, dysplasia/cancer, steroid dependence, massive bleed, perforation." },
      { step: "Toxic megacolon/fulminant UC failing 24–72 h medical tx → subtotal colectomy + end ileostomy", if: "Rectum removed later once stable." },
      { step: "Crohn surgery: segmental resection / strictureplasty", if: "Obstruction, fistula, abscess (drain first), perforation." }
    ],
    traps: ["Crohn: never do IPAA (pouch fails).", "Perianal Crohn fistula: seton + medical; avoid aggressive fistulotomy (incontinence)."],
    pearls: ["Kidney stones in Crohn: oxalate (fat malabsorption binds Ca → free oxalate absorbed)."],
    checks: [{ q: "25F, 2 yrs bloody diarrhea, crypt abscesses, continuous from rectum. Long-term risk that dictates surveillance?", a: "Colorectal cancer → surveillance colonoscopy ~8 yrs after dx." }]
  },
  {
    id: "anorectal", system: "lgi", title: "Anorectal: fissure, abscess, fistula, hemorrhoids", ch: "de Virgilio ch 22",
    one: "Posterior midline fissure = conservative → nitro/CCB → LIS. Abscess = drain.",
    mech: ["Fissure: hypertonic internal sphincter → ↓ blood flow to posterior midline (poorest perfusion) → non-healing tear.", "Abscess from infected anal crypt glands → fistula-in-ano in ~1/3."],
    ladder: [
      { step: "Fissure: fiber, sitz baths, topical anesthetic", if: "" },
      { step: "→ topical nitroglycerin or diltiazem → botox", if: "" },
      { step: "→ lateral internal sphincterotomy", if: "Chronic, failed medical. Small incontinence risk." },
      { step: "Perianal abscess → incision & drainage", if: "Abx only if cellulitis, immunosuppressed, diabetic, valve disease." }
    ],
    traps: ["Fissure OFF midline (lateral) or multiple → think Crohn, HIV, TB, syphilis, cancer.", "Abscess: never 'wait for fluctuance' in a diabetic — drain."],
    pearls: ["Anal SCC (HPV) → chemoradiation (Nigro), not surgery first."],
    checks: [{ q: "First-line treatment of anal SCC?", a: "Chemoradiation (Nigro protocol). APR only for persistent/recurrent disease." }]
  },

  // ---------------- HPB ----------------
  {
    id: "biliary", system: "hpb", title: "Gallstone spectrum", ch: "de Virgilio ch 18–19",
    one: "Colic → cholecystitis → choledocholithiasis → cholangitis → pancreatitis. Match the dx to the tx.",
    mech: [
      "Colic: stone transiently blocks cystic duct → pain <6 h, normal labs.",
      "Cholecystitis: persistent cystic duct obstruction → inflammation → fever, ↑WBC, Murphy. LFTs mostly normal.",
      "Choledocholithiasis: CBD stone → ↑bilirubin, ↑ALP. Cholangitis = obstruction + infection (Charcot: fever, RUQ, jaundice; Reynolds +hypotension, AMS)."
    ],
    ladder: [
      { step: "RUQ US first", if: "Wall >3 mm, pericholecystic fluid, sonographic Murphy, CBD >6 mm." },
      { step: "HIDA if US equivocal", if: "Non-filling of GB = cholecystitis." },
      { step: "Cholecystitis → abx + lap chole early (same admission, ideally <72 h)", if: "Too sick (ICU, acalculous) → percutaneous cholecystostomy." },
      { step: "CBD stone → ERCP (then lap chole) or chole with intraop cholangiogram/CBD exploration", if: "MRCP if probability intermediate." },
      { step: "Cholangitis → fluids + abx → ERCP (urgent if Reynolds/failing)", if: "PTC if ERCP fails/not possible." }
    ],
    traps: ["Acalculous cholecystitis: ICU, TPN, burns, trauma — no stones, high mortality.", "Emphysematous cholecystitis (diabetic, gas in wall, Clostridium) → emergent chole.", "Porcelain GB → cholecystectomy (cancer risk)."],
    pearls: ["Gallstone pancreatitis → cholecystectomy SAME admission once mild pancreatitis resolves."],
    checks: [{ q: "Fever, jaundice, RUQ pain, BP 82/50, confused. Lap chole now?", a: "No. Reynolds pentad → resuscitate + abx + urgent ERCP decompression. Chole later." }]
  },
  {
    id: "pancreatitis", system: "hpb", title: "Pancreatitis & complications", ch: "de Virgilio ch 20",
    one: "Fluids (LR), early enteral feeding, no prophylactic abx. Infected necrosis → step-up, delay.",
    mech: ["Premature trypsin activation → autodigestion → SIRS, capillary leak, third spacing → AKI, ARDS.", "Hypocalcemia: saponification (fat necrosis binds Ca)."],
    ladder: [
      { step: "Dx: 2 of 3 (pain, lipase >3× ULN, imaging)", if: "Don't need CT initially if dx clear. CT at 72 h+ for non-improvement." },
      { step: "Aggressive LR, analgesia, early enteral nutrition", if: "NG/NJ if can't eat. TPN only if enteral fails." },
      { step: "Necrosis: sterile → supportive", if: "No prophylactic abx." },
      { step: "Infected necrosis (gas on CT, sepsis) → abx → perc/endoscopic drain → minimally invasive necrosectomy", if: "Delay intervention ≥4 weeks (walled-off necrosis)." },
      { step: "Pseudocyst (>4–6 wk) symptomatic → endoscopic cystgastrostomy", if: "Asymptomatic → observe regardless of size." }
    ],
    traps: ["Open necrosectomy early = high mortality.", "Hemorrhage into pseudocyst = splenic artery pseudoaneurysm → angioembolization."],
    pearls: ["Painless jaundice + palpable non-tender gallbladder (Courvoisier) = pancreatic head cancer → CT pancreas protocol → Whipple if resectable."],
    checks: [{ q: "Day 10 necrotizing pancreatitis, sterile on FNA? Stable. Antibiotics?", a: "No — sterile necrosis is supportive. Abx only for infection." }]
  },

  // ---------------- TRAUMA ----------------
  {
    id: "atls", system: "trauma", title: "ATLS & blunt abdominal trauma", ch: "de Virgilio ch 42 & 44",
    one: "ABCDE. Unstable + FAST+ → laparotomy. Unstable + FAST− → find blood elsewhere. Stable → CT.",
    mech: ["5 places to bleed: chest, abdomen, retroperitoneum/pelvis, long bones (femur), outside (floor).", "Hemorrhagic shock: HR rises first; BP falls only at class III (30–40% loss)."],
    ladder: [
      { step: "A: airway with C-spine control (GCS ≤8 → intubate)", if: "Can't intubate → cricothyroidotomy (needle cric in <12 yo)." },
      { step: "B: tension PTX → needle; open PTX → 3-sided dressing → chest tube", if: "" },
      { step: "C: 2 large-bore IVs, blood early (1:1:1), TXA within 3 h", if: "Pelvic binder for open-book pelvic fx." },
      { step: "Unstable + FAST positive → exploratory laparotomy", if: "" },
      { step: "Unstable + FAST negative → CXR, pelvic XR, consider pelvic angioembolization / REBOA", if: "" },
      { step: "Stable → CT with contrast → solid organ injury mostly nonoperative", if: "Splenic/liver blush → angioembolization if stable." }
    ],
    traps: ["Seat belt sign → bowel/mesenteric injury & Chance fracture — CT can miss hollow viscus early.", "Blood at meatus / high-riding prostate → retrograde urethrogram BEFORE Foley.", "Kehr sign: L shoulder pain = splenic injury (diaphragm irritation)."],
    pearls: ["Post-splenectomy: vaccinate (pneumococcus, meningococcus, Hib) ~14 days post-op."],
    checks: [{ q: "Unstable, FAST negative, open-book pelvis. Next?", a: "Pelvic binder + resuscitation → angioembolization (or preperitoneal packing). Laparotomy won't fix retroperitoneal pelvic bleeding." }]
  },
  {
    id: "pen", system: "trauma", title: "Penetrating trauma (abdomen, neck, chest)", ch: "de Virgilio ch 43, 45, 46",
    one: "GSW abdomen → laparotomy. Stab: OR if unstable/peritonitis/evisceration, else serial exams/CT.",
    mech: ["GSW path is unpredictable + high energy → most need exploration. Stab wounds often don't penetrate peritoneum."],
    ladder: [
      { step: "Abdomen GSW → ex-lap (selective nonop only in stable pts with CT-proven tangential path)", if: "" },
      { step: "Abdomen stab, stable, no peritonitis → local wound exploration / serial exams / CT", if: "" },
      { step: "Neck: hard signs (expanding/pulsatile hematoma, active bleeding, bruit/thrill, air bubbling from wound, airway compromise) → OR", if: "Stable without hard signs → CTA neck." },
      { step: "Chest: chest tube output >1500 mL initially or >200 mL/h × 2–4 h → thoracotomy", if: "" },
      { step: "Beck triad (hypotension, JVD, muffled heart sounds) → FAST → pericardial window/sternotomy", if: "Pericardiocentesis only as bridge." }
    ],
    traps: ["Penetrating wound below nipple line (4th ICS) = thoracoabdominal → diaphragm injury → laparoscopy.", "Tension PTX vs tamponade: both JVD + hypotension. Tension → absent breath sounds, tracheal deviation."],
    pearls: ["Resuscitative thoracotomy: penetrating trauma with recent loss of vitals (best outcomes) — rarely for blunt."],
    checks: [{ q: "Stab to left lower chest (6th ICS), stable, normal CXR. Concern?", a: "Occult diaphragm injury → diagnostic laparoscopy." }]
  },
  {
    id: "headtrauma", system: "trauma", title: "Head & spine trauma", ch: "de Virgilio ch 28–29",
    one: "Epidural: lucid interval, biconvex. Subdural: elderly/anticoagulated, crescent. ↑ICP: head up, sedate, hyperosmolar.",
    mech: [
      "Epidural: temporal bone fx → middle meningeal artery → arterial, fast, stopped by suture lines (lens shape).",
      "Subdural: bridging veins tear (brain atrophy stretches them) → venous, slower, crosses sutures (crescent).",
      "Cushing reflex: ↑ICP → ↓CPP → HTN + bradycardia + irregular breathing. CPP = MAP − ICP (aim ≥60)."
    ],
    ladder: [
      { step: "Non-contrast head CT", if: "" },
      { step: "Epidural with mass effect / any significant size → craniotomy", if: "" },
      { step: "Subdural >10 mm or midline shift >5 mm → craniotomy", if: "Reverse anticoagulation (PCC + vit K for warfarin)." },
      { step: "↑ICP: HOB 30°, sedation, mannitol/hypertonic saline, brief hyperventilation only as bridge", if: "Ventriculostomy, decompressive craniectomy." }
    ],
    traps: [
      "Uncal herniation → ipsilateral BLOWN pupil (CN III). Pontine hemorrhage → PINPOINT pupils.",
      "Never do LP with papilledema/posterior fossa mass → herniation.",
      "Central cord: hyperextension in elderly (spondylosis) → arms weaker than legs. Anterior cord: flexion → motor + pain/temp lost, proprioception spared. Brown-Séquard: hemisection."
    ],
    pearls: ["Neurogenic shock: hypotension + BRADYCARDIA + warm extremities (lost sympathetic tone) → fluids + pressors."],
    checks: [{ q: "Hypotension with bradycardia after C-spine injury vs hemorrhage?", a: "Neurogenic: bradycardia, warm skin. Hemorrhagic: tachycardia, cold. (But rule out bleeding first.)" }]
  },
  {
    id: "burns", system: "trauma", title: "Burns", ch: "de Virgilio ch 47",
    one: "Airway first (inhalation), Parkland for 2nd/3rd degree, titrate to urine output.",
    mech: ["Burn → capillary leak → massive third spacing in first 24 h. Circumferential eschar is inelastic → compartment-like constriction.", "CO binds Hb ~240× O2 → pulse ox falsely normal."],
    ladder: [
      { step: "Inhalation signs (singed nasal hair, carbonaceous sputum, stridor, hoarseness, facial burns) → early intubation", if: "Before edema closes the airway." },
      { step: "CO poisoning → 100% O2 (hyperbaric if severe); cyanide → hydroxocobalamin", if: "" },
      { step: "Parkland: 4 mL × kg × %TBSA (2nd + 3rd only), LR; ½ in first 8 h from TIME OF BURN", if: "Titrate: UOP 0.5 mL/kg/h adult, 1 mL/kg/h child." },
      { step: "Circumferential full-thickness chest/limb burn → escharotomy", if: "" },
      { step: "Early excision + grafting of deep burns", if: "" }
    ],
    traps: ["1st-degree burns don't count in TBSA.", "Electrical burns: rhabdo, cardiac arrhythmias, compartment syndrome — the skin underestimates the damage.", "No prophylactic systemic antibiotics."],
    pearls: ["Rule of 9s: head 9, each arm 9, front trunk 18, back 18, each leg 18, perineum 1. Pt's palm ≈ 1%."],
    checks: [{ q: "80 kg, 30% 2nd/3rd degree. Fluid in first 8 h?", a: "4 × 80 × 30 = 9600 mL/24 h → 4800 mL in first 8 h from burn time." }]
  },

  // ---------------- PERIOP ----------------
  {
    id: "postopfever", system: "periop", title: "Post-op fever & complications timeline", ch: "de Virgilio ch 1, 40, 41",
    one: "Intraop → malignant hyperthermia. Day 1–2 → atelectasis/NSTI. 3–5 → UTI/PNA. 5–7 → wound, leak. 7+ → DVT/PE, abscess.",
    mech: ["Malignant hyperthermia: RYR1 mutation → uncontrolled SR Ca release with volatile anesthetics/succinylcholine → rigidity, ↑ETCO2 (first sign), hyperthermia, hyperK.", "Anastomotic leak: tissue ischemia/tension → POD 5–7."],
    ladder: [
      { step: "MH → stop agent, dantrolene, cool, treat hyperK", if: "" },
      { step: "Early fever (<48 h) with wound pain out of proportion / bronze skin / crepitus → NSTI → OR debridement", if: "Group A strep / Clostridium." },
      { step: "POD 5–7 fever + tachycardia + abdominal pain post-bowel surgery → CT for leak/abscess", if: "Perc drain abscess; peritonitis → OR." },
      { step: "POD 5+ SOB, tachycardia → CTA for PE → heparin", if: "Unstable massive PE → thrombolysis/embolectomy; IVC filter only if anticoagulation contraindicated." }
    ],
    traps: ["Atelectasis causes fever? Weak evidence — exam still pairs early fever with it; manage with incentive spirometry.", "Wound infection → open the wound, drain; abx only if cellulitis/systemic signs."],
    pearls: ["Fascial dehiscence: salmon-colored (serosanguinous) drainage POD 5–8 → OR. Evisceration → moist sterile dressing → OR."],
    checks: [{ q: "First sign of malignant hyperthermia?", a: "Rising end-tidal CO2 (hypermetabolism) — before fever." }]
  },
  {
    id: "oliguria", system: "periop", title: "Post-op oliguria & fluids", ch: "de Virgilio ch 40",
    one: "Check the Foley first. Then volume status. FENa <1% = prerenal.",
    mech: ["Post-op ADH/aldosterone surge → normal post-op Na/water retention.", "Intraop hypotension → ↓RBF → prerenal → if prolonged → ATN (muddy brown casts, FENa >2%)."],
    ladder: [
      { step: "Flush/replace the Foley", if: "Most common cause of sudden anuria = blocked catheter." },
      { step: "Assess volume → fluid bolus if dry", if: "" },
      { step: "FENa, urine Na, casts, bladder scan, renal US", if: "Post-renal: bilateral obstruction / urethral." },
      { step: "Bilateral ureter injury post-pelvic surgery → anuria", if: "Unilateral ureter injury doesn't cause oliguria." },
      { step: "Abdominal compartment syndrome (bladder pressure >20–25 + organ dysfunction) → decompressive laparotomy", if: "Tight abdomen, ↑peak airway pressure, oliguria." }
    ],
    traps: ["Don't give furosemide to 'make urine' in a dry pt."],
    pearls: ["Maintenance: 4-2-1 rule. Replace NG losses with ½NS + 20 KCl; diarrhea/pancreatic fistula losses with LR + bicarbonate."],
    checks: [{ q: "POD 1, urine output 0 for 2 h after 40 mL/h before. First step?", a: "Check/flush the Foley." }]
  },
  {
    id: "heme", system: "periop", title: "HIT, transfusion reactions, bleeding", ch: "de Virgilio ch 39",
    one: "HIT → stop ALL heparin + start argatroban. AHTR → stop transfusion + DAT.",
    mech: [
      "HIT: IgG vs PF4–heparin complex → platelet ACTIVATION → thrombosis (not bleeding). Platelets ↓ >50% at day 5–10 (or <1 day if heparin exposure in past ~100 days).",
      "AHTR: preformed ABO IgM → complement → intravascular hemolysis within minutes (fever, flank pain, hemoglobinuria, DIC).",
      "TRALI: donor antibodies vs recipient neutrophils → noncardiogenic pulmonary edema ≤6 h. TACO: volume overload, HTN, responds to diuretic."
    ],
    ladder: [
      { step: "HIT: stop all heparin (incl. flushes, LMWH) → non-heparin anticoagulant (argatroban, bivalirudin, fondaparinux)", if: "No platelet transfusion. Warfarin only after platelets recover (else venous limb gangrene)." },
      { step: "Transfusion reaction: STOP transfusion first", if: "Then DAT, recheck crossmatch, fluids to maintain UOP." },
      { step: "Post-op bleeding: check coags/platelets, correct → if hemodynamic instability or ongoing → return to OR", if: "Most post-op bleeding in first 24 h = surgical (unligated vessel)." }
    ],
    traps: ["Anaphylactic transfusion reaction in IgA-deficient pt → no fever, hypotension, wheeze → washed products.", "Uremic bleeding → DDAVP. vWD → DDAVP. Hemophilia → factor."],
    pearls: ["Massive transfusion: hypocalcemia (citrate), hypothermia, dilutional coagulopathy, hyperK."],
    checks: [{ q: "Day 6 on heparin, platelets 220k → 90k, new arm DVT. Stop heparin is right — is it enough?", a: "No. Must add a non-heparin anticoagulant — HIT is prothrombotic even after heparin stops." }]
  },
  {
    id: "metabolic", system: "periop", title: "Adrenal crisis, refeeding, nutrition", ch: "de Virgilio ch 1, 11",
    one: "Pressor-refractory shock + steroid user → hydrocortisone. Refeeding → ↓PO4.",
    mech: [
      "Exogenous steroids suppress HPA axis → atrophic adrenals can't mount a stress response. Cortisol is permissive for catecholamines (α1 upregulation) → without it, shock ignores pressors.",
      "Refeeding: carbs → insulin → cells take up PO4 (ATP), K, Mg → respiratory muscle failure, arrhythmias, heart failure."
    ],
    ladder: [
      { step: "Suspected adrenal crisis → hydrocortisone 100 mg IV (don't wait for cortisol result)", if: "Draw cortisol/ACTH first if it doesn't delay." },
      { step: "Stress-dose steroids peri-op for pts on chronic steroids", if: "" },
      { step: "Refeeding risk → start slow, replete PO4/K/Mg, thiamine before glucose", if: "" },
      { step: "Nutrition: enteral > parenteral whenever gut works", if: "TPN: line sepsis, cholestasis, hyperglycemia." }
    ],
    traps: ["Hypoglycemia + hyponatremia + hyperK + eosinophilia in a hypotensive post-op pt = adrenal insufficiency."],
    pearls: ["Prealbumin (half-life ~2 days) tracks acute nutrition; albumin (~20 days) doesn't."],
    checks: [{ q: "Mechanism of pressor resistance in adrenal crisis?", a: "Cortisol is permissive: maintains α1 receptor expression and vascular responsiveness to catecholamines." }]
  },

  // ---------------- ORTHO ----------------
  {
    id: "compartment", system: "ortho", title: "Compartment syndrome & ortho emergencies", ch: "de Virgilio ch 30, 48",
    one: "Pain on passive stretch = earliest. Clinical dx is enough. Fasciotomy all 4 compartments.",
    mech: ["↑Pressure in a closed fascial space → capillary perfusion collapses (well below arterial pressure) → muscle/nerve ischemia. Pulses persist until very late.", "Causes: tibial fx, crush, reperfusion after ALI, tight casts, burns."],
    ladder: [
      { step: "Remove cast/dressings (bivalve), limb at HEART level", if: "Elevating above heart ↓ perfusion pressure." },
      { step: "Measure pressures if clinical exam unreliable (obtunded)", if: "Fasciotomy if compartment ≥30 or ΔP (diastolic − compartment) <30." },
      { step: "Emergent fasciotomy (4 compartments in leg)", if: "" }
    ],
    traps: ["Palpable pulse doesn't exclude it.", "Open fracture → IV abx (cefazolin ± gentamicin) + tetanus → OR debridement/irrigation.", "Femur shaft fx → look for femoral neck fx (AVN risk)."],
    pearls: [
      "Posterior hip dislocation (dashboard): shortened, internally rotated, adducted → sciatic nerve → reduce urgently (AVN).",
      "Supracondylar humerus (kid) → brachial artery, median/AIN.",
      "Scaphoid: snuffbox tenderness + normal XR → thumb spica + repeat XR/MRI (proximal pole AVN)."
    ],
    checks: [{ q: "Diastolic 70, anterior compartment 45. Fasciotomy?", a: "Yes. ΔP = 25 (<30) and absolute ≥30." }]
  },
  {
    id: "pedsortho", system: "ortho", title: "Hip & knee (SCFE, Perthes, ACL)", ch: "de Virgilio ch 31–32",
    one: "Obese adolescent + knee/groin pain + limp = SCFE → no weight bearing → pin in situ.",
    mech: ["SCFE: shear stress through a weak physis (obesity, growth spurt, hypothyroid) → epiphysis slips posteriorly/inferiorly ('ice cream falling off the cone').", "Perthes: idiopathic AVN of femoral head, 4–8 yo, painless/mild limp."],
    ladder: [
      { step: "SCFE: AP + frog-leg lateral XR (both hips)", if: "" },
      { step: "Strict non-weight bearing → surgical pinning in situ", if: "Don't attempt reduction (AVN)." },
      { step: "Acute knee hemarthrosis after pivot + 'pop' → ACL (Lachman most sensitive)", if: "MRI → reconstruction in active pts." }
    ],
    traps: ["Hip pathology refers to the KNEE (obturator nerve) — always examine the hip in a kid with knee pain.", "Septic hip: fever, refusal to bear weight, ↑ESR/WBC (Kocher) → aspiration → washout."],
    pearls: ["Unhappy triad: ACL, MCL, medial meniscus (lateral blow)."],
    checks: [{ q: "13 yo obese boy, knee pain, limps, ↓ internal rotation of hip. Next?", a: "Bilateral hip XR (AP + frog-leg) for SCFE; make him non-weight bearing." }]
  },

  // ---------------- ENDO / BREAST ----------------
  {
    id: "breast", system: "endo", title: "Breast mass & cancer", ch: "de Virgilio ch 5–6",
    one: "<30 → US first. ≥30 → mammo + US. Tissue dx = core needle biopsy.",
    mech: ["Young breast is dense → mammo poor → US. Fibroadenoma: mobile, rubbery, young. Cyst: aspirate; bloody fluid or residual mass → biopsy."],
    ladder: [
      { step: "Imaging by age", if: "" },
      { step: "Core needle biopsy (image-guided)", if: "Excisional biopsy if discordant." },
      { step: "Cancer: breast conservation (lumpectomy + radiation) or mastectomy", if: "+ SLNB for clinically negative axilla." },
      { step: "Inflammatory breast cancer (peau d'orange, erythema) → neoadjuvant chemo → modified radical mastectomy → radiation", if: "Not abx for 'mastitis' that doesn't resolve." }
    ],
    traps: ["Bloody unilateral nipple discharge, single duct → intraductal papilloma (still image + excise).", "Eczematous nipple → Paget → biopsy.", "Pregnancy: no radiation; chemo OK in 2nd/3rd trimester."],
    pearls: ["Contraindications to BCT: prior chest radiation, multicentric disease, persistent + margins, pregnancy (radiation)."],
    checks: [{ q: "Cyst aspirated: bloody fluid. Next?", a: "Cytology + image-guided biopsy/excision. Non-bloody + resolves → follow-up." }]
  },
  {
    id: "endocrine", system: "endo", title: "Thyroid, parathyroid, adrenal", ch: "de Virgilio ch 11–14",
    one: "Nodule → TSH first. HPT → biochemical dx, then sestamibi. Pheo → α before β.",
    mech: ["Pheo: unopposed α after β-blockade → hypertensive crisis. So α-blockade (phenoxybenzamine) 10–14 days first, volume expand, THEN β if tachycardic."],
    ladder: [
      { step: "Thyroid nodule: TSH → low = scintigraphy (hot → treat hyperthyroid; rarely malignant)", if: "Normal/high TSH → US → FNA by size/features (Bethesda)." },
      { step: "Primary HPT: ↑Ca + ↑/inappropriately normal PTH → parathyroidectomy if indicated", if: "Symptomatic, Ca >1 mg/dL above ULN, age <50, osteoporosis, stones, CrCl <60. Sestamibi only to LOCALIZE after dx." },
      { step: "Adrenal incidentaloma: functional workup (dex suppression, plasma metanephrines, aldo/renin if HTN)", if: "Resect if functional, >4 cm, or suspicious imaging." },
      { step: "Pheo: α-blocker → β-blocker → adrenalectomy", if: "" }
    ],
    traps: ["Post-thyroidectomy: perioral tingling/Chvostek = hypocalcemia; hoarseness = RLN; expanding neck hematoma + stridor → open the wound at bedside.", "Sestamibi doesn't diagnose HPT."],
    pearls: ["MEN1: parathyroid, pituitary, pancreas. MEN2A: MTC, pheo, parathyroid. MEN2B: MTC, pheo, mucosal neuromas, marfanoid. RET → prophylactic thyroidectomy."],
    checks: [{ q: "Post-thyroidectomy, neck swelling + stridor in recovery. Next?", a: "Open the incision at the bedside to evacuate hematoma, then airway/OR." }]
  },
  {
    id: "melanoma", system: "endo", title: "Skin: melanoma, NSTI", ch: "de Virgilio ch 4, 7",
    one: "Suspicious lesion → excisional biopsy (full thickness). Depth decides margins + SLNB.",
    mech: ["Breslow depth = prognosis. Margins: in situ 0.5–1 cm · ≤1 mm 1 cm · 1–2 mm 1–2 cm · >2 mm 2 cm.", "NSTI spreads along fascia faster than the skin shows."],
    ladder: [
      { step: "Excisional biopsy with narrow margins (punch/incisional only if large/cosmetic area)", if: "Never shave a suspected melanoma (loses depth)." },
      { step: "Wide local excision per depth", if: "" },
      { step: "SLNB if ≥0.8 mm or ulcerated (≥T1b)", if: "" },
      { step: "NSTI: pain out of proportion, crepitus, bullae, ↑CK → OR debridement NOW + broad abx", if: "Don't wait for imaging/LRINEC." }
    ],
    traps: ["Cellulitis vs NSTI: anesthesia over the area, rapid spread despite abx, systemic toxicity → NSTI."],
    pearls: ["Marjolin ulcer: SCC in chronic burn scar/wound."],
    checks: [{ q: "Melanoma 1.5 mm, non-ulcerated. Margin + SLNB?", a: "1–2 cm margin + SLNB (≥0.8 mm)." }]
  },

  // ---------------- PEDS ----------------
  {
    id: "pedsgi", system: "peds", title: "Neonatal & pediatric GI surgery", ch: "de Virgilio ch 34–38",
    one: "Bilious emesis in a neonate = malrotation with volvulus until proven otherwise → UGI series → Ladd.",
    mech: [
      "Pyloric stenosis: hypertrophic pylorus → nonbilious projectile vomiting (3–6 wk) → hypochloremic hypokalemic metabolic alkalosis (paradoxical aciduria).",
      "Malrotation: narrow mesenteric base → midgut volvulus → SMA occlusion → entire midgut dies in hours."
    ],
    ladder: [
      { step: "Pyloric: US (thickness ≥3–4 mm, length ≥15–16 mm) → correct fluids/lytes FIRST → pyloromyotomy", if: "Never take an alkalotic infant to OR (post-op apnea)." },
      { step: "Bilious emesis: UGI contrast series (duodenum doesn't cross midline / corkscrew)", if: "Unstable/peritonitis → straight to OR (Ladd)." },
      { step: "Intussusception (6 mo–3 yr, currant jelly, sausage mass): US → air/contrast enema", if: "Peritonitis/perforation/failed enema → OR." },
      { step: "Hirschsprung (no meconium in 48 h): rectal suction biopsy (no ganglion cells)", if: "Pull-through." },
      { step: "TEF (drooling, can't pass NG, coiled tube on XR, gas in stomach = distal fistula)", if: "VACTERL workup → repair." }
    ],
    traps: ["Gastroschisis (R of cord, no sac, isolated) vs omphalocele (midline, sac, associated anomalies/trisomies, Beckwith-Wiedemann).", "Double bubble: duodenal atresia (Down) — no distal gas. Malrotation can also double-bubble but with distal gas."],
    pearls: ["CDH: L posterolateral (Bochdalek), scaphoid abdomen → intubate (no bag-mask), NG decompression, stabilize before repair."],
    checks: [{ q: "Pyloric stenosis, HCO3 34, K 2.9. OR today?", a: "No. Correct with NS + KCl first; operate when lytes normal." }]
  },

  // ---------------- URO / HERNIA ----------------
  {
    id: "scrotal", system: "uro", title: "Scrotal emergencies & GU", ch: "de Virgilio ch 53–55",
    one: "Classic torsion → OR without waiting for US. Testicular mass → inguinal orchiectomy.",
    mech: ["Bell-clapper deformity → testis twists on spermatic cord → venous then arterial occlusion. Salvage ~90% if <6 h.", "Never trans-scrotal biopsy a testis mass — seeds a different lymphatic drainage."],
    ladder: [
      { step: "Classic torsion (sudden pain, high-riding horizontal testis, absent cremasteric) → OR detorsion + bilateral orchiopexy", if: "Equivocal → Doppler US." },
      { step: "Manual detorsion ('open the book') only as a bridge", if: "" },
      { step: "Testis mass → US + tumor markers (AFP, β-hCG, LDH) → radical inguinal orchiectomy", if: "" },
      { step: "Painless gross hematuria, smoker → CT urography + cystoscopy", if: "Bladder cancer until proven otherwise." }
    ],
    traps: ["Epididymitis: gradual, positive Prehn (relief with elevation), cremasteric preserved.", "Torsion of appendix testis: blue dot sign, supportive."],
    pearls: ["Fournier gangrene → OR debridement."],
    checks: [{ q: "Pure seminoma marker profile?", a: "β-hCG may be ↑; AFP is NORMAL. ↑AFP = nonseminomatous component." }]
  },
  {
    id: "hernia", system: "uro", title: "Hernias", ch: "de Virgilio ch 2",
    one: "Femoral hernias always get repaired. Incarcerated = can't reduce; strangulated = ischemic → OR.",
    mech: ["Indirect: through deep ring, lateral to inferior epigastric vessels, patent processus vaginalis (most common in all, incl. women).", "Direct: Hesselbach triangle, medial to inferior epigastrics, weak transversalis fascia.", "Femoral: below inguinal ligament, medial to femoral vein, narrow neck → highest strangulation risk."],
    ladder: [
      { step: "Asymptomatic inguinal hernia in men → watchful waiting is acceptable", if: "" },
      { step: "Symptomatic → elective repair (mesh, open or lap)", if: "" },
      { step: "Incarcerated, no signs of strangulation → attempt gentle reduction (sedation, Trendelenburg)", if: "Then repair electively soon." },
      { step: "Strangulated (fever, erythema, tenderness, ↑WBC, SBO) → emergency OR, do NOT reduce", if: "Reducing dead bowel into the abdomen = peritonitis." }
    ],
    traps: ["Umbilical hernia in kids → observe until 4–5 yo (most close). Adults → repair.", "Cirrhotic with ascites → control ascites before elective umbilical repair."],
    pearls: ["Pantaloon = direct + indirect. Richter = only part of bowel wall (strangulates without obstruction). Littre = Meckel's in hernia. Amyand = appendix in inguinal hernia."],
    checks: [{ q: "Which hernia should be fixed even when asymptomatic?", a: "Femoral (high strangulation risk)." }]
  }
];
