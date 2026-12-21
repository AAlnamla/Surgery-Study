// From the Form 9 review (86%). Misses: post-splenectomy bleed (picked MI), catheter sepsis (picked wound infection),
// sigmoid volvulus (picked laparotomy), Zenker silent aspiration (picked CAP), post-CEA hematoma (picked CT neck),
// nipple sensory level (picked T9-10). Plus every flagged-but-right gap you couldn't eliminate.
GUIDE.push(
  {
    id: "gaps7postop", system: "periop", title: "Post-op crashes: which complication, which next step (Form 9 ×4 misses)", ch: "NBME Form 9 review: splenectomy bleed, catheter sepsis, post-CEA hematoma, tension PTX on the ventilator, post-op obtundation",
    one: "Post-op deterioration: name the complication from TIMING + the organ operated on + what the stem has already ruled out. Then pick the step that treats an unstable patient fastest. Never send a failing airway or a bleeding patient to the scanner.",
    mech: [
      "Hours after surgery + hypotension + tachycardia = BLEEDING until proven otherwise, especially after a vascular organ (spleen, liver, thyroid, anastomosis). Left shoulder pain after splenectomy = KEHR SIGN: blood under the left hemidiaphragm irritates the phrenic nerve (C3–5), and the shoulder skin shares C3–5.",
      "Post-op MI vs bleeding: let the ECG decide. If the stem GIVES you the ECG and it is sinus tachycardia only, the hypotension is volume (blood). If the ECG is NOT given and the patient vaguely deteriorates (classically days 1–3, often silent: hypotension, new AF, dyspnea, confusion), the answer is GET an ECG + troponin.",
      "Central line sepsis: TPN through a central line is one of the highest bloodstream-infection risks. Skin flora (S. epidermidis, S. aureus = gram-positive cocci) travel down the catheter; most infections are intraluminal, so the exit site often looks clean. Diagnose by exclusion in the stem: clear lungs (not pneumonia), clean wound, pink stoma + soft abdomen (not leak), bland UA (not UTI), stable Hct (not bleeding). Yeast in TPN patients = Candida.",
      "Neck hematoma after CEA/thyroid/parathyroid/ACDF: blood expands in a closed space → compresses the trachea and esophagus → dyspnea, orthopnea (must sit up), stridor/raspy voice, dysphagia, ecchymosis crossing the midline, trachea not palpable. Most appear in the first 6–24 h, but antiplatelets (clopidogrel started post-op), hypertension, coughing (COPD) or a patch leak/pseudoaneurysm make them appear DAYS later.",
      "Tension PTX on the ventilator: rib fractures → small unnoticed PTX → positive pressure pushes air through the tear every breath (one-way valve) → mediastinal shift kinks the SVC/IVC → no venous return. Signs: hypotension, hypoxia, ↑ PEAK AIRWAY PRESSURE, ↓ END-TIDAL CO2 (less blood flow brings less CO2 to the lungs), JVD, tachycardia (baroreflex: CO = HR × SV, SV has crashed). Effective (exhaled) tidal volume DROPS; leaked air never comes back. Bradycardia only right before arrest.",
      "Breathing on his own: the same valve is driven by negative pressure on inspiration → slower; respiratory distress comes first (tachypnea, hypoxia), hypotension is LATE. Tension = PTX + shock. Bleeding patient may have NO JVD.",
      "Obtunded 30 min after surgery in an old COPD smoker, shallow breathing, no focal signs, normal glucose = hypercapnia from residual anesthesia/opioids → ABG. Fat embolism = 24–72 h + petechiae + hypoxemia + confusion."
    ],
    ladder: [
      { step: "Hypotension hours post-op: 2 large-bore IVs, crystalloid/blood, check Hb, back to the OR or angioembolization", if: "ECG not given + vague deterioration → ECG + troponin first." },
      { step: "Neck surgery + swelling + ANY airway sign → open it: at the bedside if crashing (cut sutures, evacuate), otherwise OR; awake fiberoptic intubation with surgical airway ready", if: "No CT, no duplex, no needle aspiration (clot won't aspirate)." },
      { step: "Ventilated trauma pt: sudden hypotension + hypoxia + ↑ peak pressure + ↓ EtCO2 → needle decompression (4th/5th ICS anterior axillary line or 2nd ICS MCL) → chest tube", if: "↑ peak pressure fixed by suctioning = mucus plug / kinked tube." },
      { step: "Fever + GPC bacteremia + central line + no other source → culture line + peripheral, REMOVE the line, vancomycin; echo if S. aureus", if: "Candida in blood → remove line + antifungal + eye exam." },
      { step: "Post-op obtundation → airway/ABG → glucose → hemodynamics/ECG → drugs (pinpoint pupils → naloxone) → Na/Ca (TURP!) → focal signs → CT head → delirium last", if: "" }
    ],
    traps: [
      "You picked MI after splenectomy: the stem had already given you the ECG (sinus tachycardia). Left shoulder pain was Kehr sign, which points TOWARD bleeding.",
      "You picked wound infection: 'catheter' meant the CENTRAL LINE used for TPN, not a urinary catheter. Wound was described as clean.",
      "You picked CT neck: never put a failing airway flat in a scanner. Surgical exploration diagnoses and treats.",
      "Peak airway pressure goes UP in tension PTX (compressed lung is stiff). Your reasoning was right; trust it enough to cross out 'decreased peak pressure'.",
      "Tamponade vs tension PTX: both hypotension + JVD; tamponade has EQUAL breath sounds, tension has absent breath sounds on one side."
    ],
    pearls: [
      "Post-op fever by day: hours = malignant hyperthermia, necrotizing fasciitis; days 1–2 wind; 3–5 water (Foley UTI); 5–7 wound + anastomotic leak/abscess (5–10); 5+ walking (DVT/PE); any time wonder drugs + LINES.",
      "Post-CEA: hypoglossal injury = tongue deviates TOWARD the injured side; vagus/RLN = hoarseness; marginal mandibular = lip droop; hyperperfusion syndrome = days later headache/seizure/ICH with HTN; new deficit right after surgery = carotid thrombosis → back to OR.",
      "Prevention: rib fractures + planned intubation → think about a chest tube first."
    ],
    checks: [
      { q: "Post-op day 0, hypotension, ECG sinus tachycardia only, after splenectomy. Complication?", a: "Intra-abdominal bleeding (Kehr sign if left shoulder pain). Resuscitate → re-explore or embolize." },
      { q: "Ventilated patient: peak pressure ↑, EtCO2 ↓, BP ↓, JVD. Diagnosis and move?", a: "Tension pneumothorax → needle decompression → chest tube." },
      { q: "Day 7 post-op, TPN via subclavian, fever 39.7, GPC in blood, clean wound, bland UA. Diagnosis?", a: "Central line (catheter) sepsis → remove line + vancomycin." },
      { q: "Day 4 after CEA on clopidogrel: neck swelling, orthopnea, raspy voice. Next step?", a: "Surgical exploration of the neck (no imaging)." }
    ]
  },
  {
    id: "gaps7gi", system: "lgi", title: "Form 9 GI: volvulus, diverticular bleed, stage IV colon, gastrinoma, Zenker, achalasia look-alikes", ch: "NBME Form 9 review: sigmoid volvulus (picked laparotomy), Zenker aspiration (picked CAP); flagged: LGIB, gastrinoma, achalasia/scleroderma",
    one: "Sigmoid volvulus without peritonitis → scope it (flexible sigmoidoscopy) + rectal tube → sigmoid colectomy in the same admission. Painless massive hematochezia with clots + orthostasis in an elderly patient = diverticular bleed, not hemorrhoids.",
    mech: [
      "Sigmoid volvulus: redundant sigmoid on a narrow mesentery twists (elderly, institutionalized, dementia, chronic constipation, psych/neuro meds). X-ray: 'coffee bean' / bent inner tube rising toward the RUQ. CT: whirl sign, bird's beak; checks viability (pneumatosis, portal venous gas, free air).",
      "Why the scope, not laparotomy: under direct vision with minimal air, the scope passes the twist → gas/stool rush out → it untwists. It also SHOWS the mucosa: pink = leave a rectal tube; dusky/black = stop, go to the OR. Decompression turns an emergency Hartmann (colostomy) in a frail patient into an elective prepped colectomy with primary anastomosis. Recurrence ~50% without colectomy.",
      "Laparotomy first only with peritonitis, free air, gangrene seen on scope, failed decompression, or septic shock. Cecal volvulus (younger, kidney-bean dilated cecum pointing LUQ) → surgery (right hemicolectomy); scopes rarely work.",
      "Diverticular bleed: the diverticulum herniates exactly where a vasa recta enters → the artery is stretched thin over the dome → erodes → ARTERIAL bleed: painless, sudden, large, clots (blood pooled in the colon), stops on its own in ~75–80%, recurs. Aspirin/NSAIDs raise risk. Right-sided diverticula bleed disproportionately. Diverticulosis bleeds; diverticulitis (inflamed, scarred vessel) rarely does.",
      "Hemorrhoids bleed small: streaks on paper, drips in the bowl; essentially never orthostatic or needing transfusion. Never blame a big bleed on hemorrhoids in an old patient without looking higher.",
      "Zenker: cricopharyngeus fails to relax → pulsion false diverticulum through Killian's triangle → food sits in the pouch → spills into the airway when lying flat → nocturnal cough + silent aspiration. Supine aspiration lands in the POSTERIOR segment of the RUL and SUPERIOR segment of the RLL; upright → basal RLL. Right main bronchus is wider, shorter, more vertical.",
      "Gastrinoma (ZES): gastrin → parietal cell hyperplasia (prominent folds) → huge acid load → MULTIPLE ulcers, distal duodenum/jejunum, PPI-refractory; acid inactivates pancreatic lipase + precipitates bile salts → diarrhea/steatorrhea + weight loss. H. pylori = single bulbar ulcer, no diarrhea, responds to PPI + eradication. Antral G-cell hyperplasia = rare diagnosis of exclusion after a negative secretin test.",
      "Achalasia = door stuck SHUT (loss of inhibitory NO/VIP neurons → LES can't relax): solids AND liquids, regurgitation of undigested food, bird's beak. Scleroderma = door stuck OPEN (smooth muscle → collagen → no peristalsis + incompetent LES): severe GERD, strictures, Barrett, Raynaud. Pseudoachalasia = GE-junction cancer mimicking achalasia: >60, <1 year, rapid weight loss → EGD with retroflexion + biopsy/CT before any dilation or myotomy.",
      "Stage IV colon cancer with UNRESECTABLE liver mets and an asymptomatic primary → chemotherapy. Operate on the primary only for obstruction (stent/diversion), heavy bleeding, perforation. Limited resectable liver mets → resect primary + mets (can cure)."
    ],
    ladder: [
      { step: "Volvulus: X-ray (± CT) → no peritonitis/ischemia/free air → flexible sigmoidoscopy + rectal tube → elective sigmoid colectomy same admission", if: "Peritonitis, free air, gangrene, failed scope → laparotomy + sigmoid resection." },
      { step: "LGIB: resuscitate → NG lavage (bile without blood = not upper) → stable/responds → colonoscopy; unstable → CTA → angioembolization; failed → segmental colectomy", if: "" },
      { step: "Suspected gastrinoma: fasting gastrin OFF PPI (>1000 + gastric pH <2 diagnostic) → secretin test if borderline (gastrin rises paradoxically) → Ga-68 DOTATATE/CT/EUS → check Ca/PTH for MEN1", if: "MEN1: fix hyperparathyroidism first." },
      { step: "Achalasia pattern: EGD (exclude pseudoachalasia) → manometry → pneumatic dilation / Heller myotomy + partial fundoplication / POEM; Botox for poor surgical candidates", if: "" }
    ],
    traps: [
      "You picked laparotomy: no rebound, stable, classic X-ray → scope first. Barium enema is the one that risks perforation (blind pressure + barium peritonitis).",
      "Flexible sigmoidoscopy = short scope (~60 cm) reaching rectum + sigmoid; the twist is 20–30 cm in, so it reaches.",
      "You picked CAP: 'upper lobe' doesn't argue against aspiration; nocturnal = supine = posterior RUL. No fever, 6-month history = chronic silent aspiration.",
      "Fresh clots = large brisk bleed from above the anus. Hemorrhoids bleed at the opening, immediately.",
      "VIPoma = watery diarrhea + hypokalemia + achlorhydria, NO ulcers."
    ],
    pearls: [
      "Zenker: diagnose with barium swallow (avoid blind EGD/NG → perforation); treat with cricopharyngeal myotomy ± diverticulectomy or endoscopic stapling.",
      "Gastrinoma triangle: cystic duct/CBD junction, 2nd/3rd part of duodenum, neck/body of pancreas; most are in the duodenal wall.",
      "Angiodysplasia: painless intermittent bleed, right colon, CKD, aortic stenosis (Heyde)."
    ],
    checks: [
      { q: "76-year-old with dementia, coffee-bean X-ray, distended, no rebound. Next step?", a: "Flexible sigmoidoscopy (endoscopic detorsion) + rectal tube; then sigmoid colectomy same admission." },
      { q: "Zenker + nocturnal cough + RUL infiltrate, afebrile. Cause?", a: "Silent aspiration (supine → posterior RUL)." },
      { q: "Multiple distal duodenal ulcers, diarrhea, PPI-refractory. First test?", a: "Fasting serum gastrin off PPI; secretin stimulation if borderline." },
      { q: "68-year-old, 4 months of dysphagia, 10 kg weight loss, bird's beak. Next?", a: "EGD with retroflexion + biopsy (pseudoachalasia) ± CT/EUS." }
    ]
  },
  {
    id: "gaps7hpb", system: "hpb", title: "Biliary frame (where is the stone?), infected necrosis, chole timing, post-chole stricture", ch: "NBME Form 9 review: cholecystitis vs cholangitis (repeat confusion), infected necrosis vs CBD stone, post-chole hilar stricture → ERCP, gallstone pancreatitis chole timing (ACG 2024)",
    one: "Ask two questions in order: (1) are bilirubin/ALP up or is the CBD dilated? → duct problem; normal → gallbladder. (2) Fever/WBC/inflammation? That gives the 2×2: colic, cholecystitis, choledocholithiasis, cholangitis.",
    mech: [
      "The cystic duct is a SIDE BRANCH. A stone there cuts off only the gallbladder; bile still flows liver → CBD → duodenum, so bilirubin/ALP stay NORMAL. Transient = biliary colic (<4–6 h, no inflammation). Persistent + inflamed = cholecystitis (fever, WBC, >6 h, Murphy, wall thickening, pericholecystic fluid).",
      "The CBD is the MAIN PIPE. A stone there backs bile into the liver → ↑ bilirubin, ↑ ALP/GGT, jaundice, dilated duct (choledocholithiasis). Stagnant bile + gut bacteria climbing up = cholangitis (Charcot: fever + jaundice + RUQ pain; Reynolds: + hypotension + confusion). CBD stones can be INTERMITTENT (ball valve) → fluctuating jaundice; episodic pain doesn't separate them, labs do.",
      "Fever alone ≠ cholangitis. Fever + jaundice/↑ bilirubin = cholangitis. Normal bilirubin = gallbladder.",
      "Mild bilirubin rise in pancreatitis: the distal CBD runs through the pancreatic head; a swollen/necrotic head squeezes it, and sepsis causes cholestasis. Don't call a CBD stone unless the duct is dilated or the stem shows one.",
      "Infected necrosis: necrotizing pancreatitis (non-enhancing pancreas on CT) + DETERIORATION after about a week of correct care (new/higher fever, rising WBC, organ failure). Gut bacteria translocate into dead tissue. Gas bubbles in the necrosis on CT = diagnostic; otherwise CT-guided FNA. Sterile necrosis: no prophylactic antibiotics, no early debridement.",
      "Post-cholecystectomy stricture/injury: hard dissection (inflamed gallbladder, bleeding) → clip/cautery injury to the common hepatic duct/hilum. Intrahepatic ducts dilated + normal CBD = blockage ABOVE the CBD. A stone would dilate the CBD. Retained CBD stone <2 years after chole; primary (brown pigment, stasis/infection) >2 years.",
      "Imaging logic: US first always. CT = collections (biloma, abscess, necrosis), poor at defining strictures. MRCP = non-invasive map (stable, intermediate suspicion, roadmap, or ERCP can't reach). ERCP = diagnoses AND treats (stone extraction, brushing, dilation, stent) → choose it when the duct must be drained (cholangitis) or the stone/stricture is near-certain. PTC when ERCP fails or the duct is transected."
    ],
    ladder: [
      { step: "Colic: analgesia → elective lap chole", if: "Typical pain, US no stones → HIDA with CCK; EF <35–40% = biliary dyskinesia → chole." },
      { step: "Cholecystitis: NPO, IV fluids, antibiotics → lap chole (ideally within 72 h); too sick → percutaneous cholecystostomy", if: "" },
      { step: "Choledocholithiasis: high probability (stone on US, or bilirubin >4 + dilated CBD) → ERCP; intermediate → MRCP/EUS → chole", if: "" },
      { step: "Cholangitis: fluids + broad-spectrum antibiotics (pip-tazo) → ERCP (urgent if septic, otherwise 24–48 h) → chole same admission", if: "ERCP fails → PTC." },
      { step: "Mild gallstone pancreatitis → cholecystectomy SAME ADMISSION once improving (ACG 2024, PONCHO trial); severe/necrotizing or collections → delay ~6 weeks", if: "Even after ERCP + sphincterotomy, still do the chole (unless unfit)." },
      { step: "Necrotizing pancreatitis: fluids, analgesia, EARLY ENTERAL feeding (keeps gut barrier, less translocation) → infected (fever/WBC rising ~1–4 wk, gas on CT) → carbapenem → step-up: percutaneous/endoscopic drainage → necrosectomy only if needed, delay to ~4 weeks (walled-off)", if: "Unstable infected necrosis → earlier intervention." }
    ],
    traps: [
      "Mixing them up: check bilirubin FIRST, then fever. Don't let fever push you to cholangitis.",
      "Binge drinking + prior cholecystectomy 15 years ago → alcohol pancreatitis; mild bilirubin = pancreatic head compression.",
      "Post-chole cholangitis from a stricture → ERCP (drains), not MRI (maps only) or CT (collections only).",
      "Pseudocyst needs >4 weeks; at 1 week with fever = infected necrosis."
    ],
    pearls: [
      "Mirizzi: stone in the gallbladder neck compresses the common hepatic duct → jaundice.",
      "Gallstone ileus: elderly woman, SBO + pneumobilia → enterolithotomy.",
      "Emphysematous cholecystitis: diabetic, gas in the wall → urgent chole.",
      "Pancreatitis complications by time: days 1–7 SIRS/ARDS/AKI/hypocalcemia; 1–4 wk infected necrosis; >4 wk pseudocyst / walled-off necrosis; any time splenic vein thrombosis (gastric varices), pseudoaneurysm bleed."
    ],
    checks: [
      { q: "RUQ pain, fever 38.9, WBC 15k, bilirubin 4, ALP 410, CBD 11 mm. Diagnosis and fix?", a: "Cholangitis → antibiotics + fluids + ERCP (sphincterotomy, stone extraction) → chole same admission." },
      { q: "Fever, WBC 16k, Murphy +, normal LFTs. Diagnosis?", a: "Acute cholecystitis (cystic duct; bilirubin normal)." },
      { q: "Mild gallstone pancreatitis improving on day 3. When is the chole?", a: "This admission, before discharge." },
      { q: "2 months after a difficult lap chole: fever, jaundice, intrahepatic ducts dilated, CBD normal. Next step?", a: "ERCP (diagnose + stent the stricture)." }
    ]
  },
  {
    id: "gaps7peds", system: "peds", title: "Neonatal obstruction sorter + TEF/VACTERL + intussusception", ch: "NBME Form 9 review (all right, flagged): midgut volvulus vs NEC, malrotation vs Hirschsprung vs CDH, EA/TEF vs ToF, intussusception",
    one: "Neonate with bilious vomiting = malrotation ± midgut volvulus until proven otherwise. Term + shock + bloody stool = dead bowel → OR. NEC needs prematurity. Passed meconium day 1 = not Hirschsprung.",
    mech: [
      "Malrotation: midgut rotates 270° around the SMA and should fix on a BROAD mesentery (DJ junction LUQ → cecum RLQ). Incomplete rotation → cecum high/mid-upper abdomen, DJ junction right of the spine, midgut on a NARROW stalk → twists (volvulus) → strangles the SMA → whole midgut ischemic in hours. Ladd bands (high cecum → right wall) cross the duodenum and obstruct it even without volvulus.",
      "Volvulus that has gone ischemic: bilious vomiting, lethargy, pale, hypotension, distended, ABSENT bowel sounds (any dying bowel goes silent), occult blood (mucosal ischemia). The NBME rules NEC out with 'term, 3800 g' and 'no abdominal wall discoloration'.",
      "NEC: preterm/VLBW, after feeds advance (1–2 weeks), bloody stool, distension, pneumatosis intestinalis, portal venous gas, abdominal wall erythema. Term NEC needs a trigger (congenital heart disease, asphyxia, polycythemia).",
      "Hirschsprung: neural crest cells fail to reach the distal colon → aganglionic segment (always starts at the rectum) can't relax. >90% fail to pass meconium within 48 h; squirt sign; empty rectum on DRE. Short-segment disease presents later as chronic constipation + empty rectum. Transition zone may not show in a neonate (takes time to dilate). Dx: suction rectal biopsy (no ganglion cells, ↑ AChE). Danger: enterocolitis. Tx: resect + pull-through.",
      "CDH: respiratory distress from birth (pulmonary hypoplasia), SCAPHOID abdomen, bowel in the chest, shifted heart sounds; usually left posterolateral (Bochdalek). Intubate, NO bag-mask (inflates gut in chest), NG decompression, stabilize, repair later.",
      "EA/TEF: polyhydramnios (fetus can't swallow amniotic fluid), choking/cyanosis with FIRST feed, NG coils at ~10 cm (blind pouch). Most common type C (EA + distal TEF): air reaches the stomach → gastric bubble PRESENT. No gastric bubble = pure EA (type A) or proximal-only fistula. Cyanosis that resolves with O2 and PO2 88 on room air ≠ cyanotic heart disease.",
      "Tet spell (ToF): cyanosis with crying/feeding/straining (↑ R→L shunt), harsh systolic murmur, boot-shaped heart; relieved by knee-chest (↑ SVR), O2, morphine, phenylephrine. Choanal atresia: cyanosis with feeding (obligate nose breathers), relieved by CRYING; can't pass catheter through nose; CHARGE.",
      "Intussusception: 6 mo–3 yr (Peyer patch lead point after viral illness), sudden episodes of screaming with knees drawn up every 15–20 min, quiet/pale/LETHARGIC between (can look neurologic → EEG/MRI distractors), vomiting, currant jelly stool LATE, sausage RUQ mass + empty RLQ (Dance sign). Ileocolic most common."
    ],
    ladder: [
      { step: "Bilious vomiting, stable baby → UGI series (DJ junction right of spine, corkscrew)", if: "Shock/peritonitis → straight to OR." },
      { step: "Ladd procedure: detorse counterclockwise → divide Ladd bands → widen mesentery → appendectomy → small bowel right, colon left", if: "" },
      { step: "EA/TEF: upright, no feeds, Replogle suction of upper pouch → VACTERL screen (echo incl. aortic arch side, renal US, spine films, anus + limbs) → repair (usually right thoracotomy)", if: "Right-sided arch (~5%) → may operate from the left." },
      { step: "Intussusception: US (target/donut sign) → air/contrast enema (diagnostic + therapeutic, ~80–90%) → observe (recurs ~10% in 24–72 h)", if: "Peritonitis, free air, shock → OR. Older child/recurrent/adult → look for pathologic lead point (Meckel, polyp, lymphoma, HSP)." }
    ],
    traps: [
      "Absent bowel sounds is not specific to NEC; it means ischemic/late bowel.",
      "The cropped malrotation enema film is ABDOMEN, not chest: look for the cecum NOT in the RLQ.",
      "'Passed meconium on day 1' eliminates neonatal Hirschsprung.",
      "Respiratory distress + scaphoid abdomen = CDH; distended abdomen + normal vitals ≠ CDH."
    ],
    pearls: [
      "VACTERL (≥3): Vertebral (hemivertebrae, sacral agenesis, tethered cord), Anal atresia (exam; high → colostomy, low/perineal fistula → anoplasty), Cardiac (VSD most common, ToF, right arch), TE fistula/EA, Renal (agenesis, horseshoe, VUR), Limb (radial ray). One defect → screen for the rest. Cardiac anomaly + low birth weight = worst EA prognosis.",
      "Radial ray + ASD = Holt-Oram; radial ray + pancytopenia later = Fanconi; radial ray + thrombocytopenia = TAR.",
      "Pyloric stenosis: 2–8 weeks, NONbilious projectile vomiting, olive, hypochloremic hypokalemic metabolic alkalosis."
    ],
    checks: [
      { q: "Term 2-day-old: bilious vomiting, lethargy, BP 52/30, absent bowel sounds, occult blood. Diagnosis?", a: "Midgut volvulus (malrotation) → resuscitate → OR (Ladd)." },
      { q: "Newborn: polyhydramnios, chokes at first feed, NG coils at 10 cm. Diagnosis + what to screen?", a: "Esophageal atresia ± TEF → VACTERL screen (echo, renal US, spine, anus, limbs)." },
      { q: "10-month-old: episodic screaming with knees up, lethargic between. Confirm + treat?", a: "Intussusception → US (target sign) → air/contrast enema." }
    ]
  },
  {
    id: "gaps7endo", system: "endo", title: "Thyroid nodule algorithm, breast surgery choices, breast abscess", ch: "NBME Form 9 review (flagged): thyroid FNA vs CT, hot vs cold nodules, MRM vs lumpectomy + SLNB, non-lactating breast abscess",
    one: "Thyroid nodule: TSH first. Low TSH → scan (hot = benign, treat hyperthyroidism, no FNA). Normal/high TSH → ultrasound → FNA by size + features. CT is not a nodule test. Breast: big tumor (vs breast) after chemo or multicentric → mastectomy; palpable nodes → ALND, not SLNB.",
    mech: [
      "Hot vs cold: normal follicular cells trap iodine through the sodium-iodide symporter (NIS). Hot = autonomous, TOO-differentiated tissue (toxic adenoma, often TSH-receptor mutation) that suppresses TSH → cancer risk <1%. Cold = doesn't trap iodine; cancer DEDIFFERENTIATES and loses NIS → ~5–15% malignant (most cold nodules still benign: cysts, colloid, adenomas).",
      "Why scan only when TSH is low: a truly hot nodule makes excess hormone and suppresses TSH. A NORMAL TSH already tells you the nodule isn't autonomous, so the scan can't change management → go straight to US ± FNA.",
      "Why CT loses for a nodule: it can't characterize (microcalcifications, margins, echogenicity are US features), gives no tissue, and iodinated contrast floods the gland → blocks RAI uptake for weeks–months (delays ablation) and can trigger Jod-Basedow hyperthyroidism. CT is for substernal goiter, compressive symptoms/airway, or staging known invasive cancer (non-contrast if possible).",
      "Bethesda IV (follicular neoplasm) → lobectomy: follicular CARCINOMA is defined by capsular/vascular invasion, an architectural feature a needle can't see.",
      "Breast conservation needs a tumor small relative to the breast. Neoadjuvant chemo is partly given to shrink for lumpectomy; still ≥5 cm after 8 cycles = failed downstaging → mastectomy. Contraindications to lumpectomy: large tumor vs breast, multicentric, diffuse malignant calcifications, persistently positive margins, prior chest radiation, 1st-trimester pregnancy, inflammatory cancer.",
      "SLNB finds hidden nodal disease in a clinically NEGATIVE axilla. Palpable/biopsy-proven nodes still positive after chemo → ALND. MRM = total mastectomy + level I/II ALND.",
      "Breast abscess = fluctuant (pus) → drain (US-guided aspiration, or I&D if large/thin skin) + antibiotics. Mastitis = cellulitis, no collection → antibiotics, keep breastfeeding. Non-lactating, older woman → biopsy the abscess wall + follow to resolution (exclude inflammatory carcinoma: peau d'orange, ≥1/3 breast erythema, not fluctuant → punch skin biopsy)."
    ],
    ladder: [
      { step: "Thyroid nodule → TSH. Low → radionuclide scan → hot: RAI/lobectomy/antithyroid drugs, no FNA; cold: US + FNA", if: "" },
      { step: "Normal/high TSH → US → FNA: high-suspicion ≥1 cm, low-suspicion ≥1.5 cm, spongiform ≥2 cm or observe, purely cystic no FNA; suspicious node → FNA the node", if: "Red flags: childhood neck radiation, male, <20 or >70, rapid growth, hoarseness, fixed, nodes, MEN2 family." },
      { step: "Bethesda: I repeat (US-guided) · II follow US · III repeat or molecular · IV lobectomy · V lobectomy/total · VI thyroidectomy (total if >4 cm, nodes, mets, radiation)", if: "Medullary: check calcitonin, rule out pheo FIRST, total thyroidectomy, no RAI (C cells lack NIS)." },
      { step: "Triple-negative T3 N+ after neoadjuvant chemo, residual 5 cm + palpable nodes → MRM → post-mastectomy radiation (>5 cm or N+)", if: "No tamoxifen (ER−), no trastuzumab (HER2−)." }
    ],
    traps: [
      "With a normal TSH you skip the scan (you said you'd scan).",
      "Diffuse uptake on a scan says nothing about the specific nodule.",
      "TSH suppression with levothyroxine to shrink nodules is outdated; failure to shrink = biopsy it.",
      "Calcitonin only when medullary is suspected (MEN2 family, amyloid on FNA)."
    ],
    pearls: [
      "Papillary: radiation, psammoma bodies, Orphan Annie nuclei, lymphatic spread, best prognosis. Follicular: hematogenous (bone, lung). Anaplastic: elderly, rapid, airway → palliate.",
      "After total thyroidectomy for differentiated cancer: TSH-stimulated RAI ablation, thyroglobulin as the tumor marker, TSH suppression.",
      "Multinodular goiter with compression (dysphagia, Pemberton sign) → TSH, US ± FNA, non-contrast CT if substernal → total thyroidectomy."
    ],
    checks: [
      { q: "2-cm nodule, TSH 0.05, scan hot. FNA?", a: "No. Treat the hyperthyroidism (RAI or lobectomy)." },
      { q: "Normal TSH, 1.5-cm solid hypoechoic nodule with microcalcifications. Next?", a: "US-guided FNA (no scan)." },
      { q: "FNA: Bethesda IV. Why not repeat FNA?", a: "Follicular carcinoma = capsular/vascular invasion, needs histology → lobectomy." }
    ]
  },
  {
    id: "gaps7heme", system: "periop", title: "Bleeding & clotting on the wards: HIT vs DIC vs dilution, vWD and the PTT, DVT test choice", ch: "NBME Form 9 review (flagged): massive transfusion platelets, HIT, vWD before tonsillectomy, DVT duplex",
    one: "Platelets fall >50% on days 5–10 of heparin + new clot = HIT (clots, not bleeding). Diffuse oozing after massive crystalloid/PRBC without platelets = dilutional thrombocytopenia. Mucosal bleeding family + isolated mildly ↑ PTT = vWD.",
    mech: [
      "The spleen STORES ~1/3 of platelets; losing it (rupture/splenectomy) releases them → reactive THROMBOCYTOSIS, not low platelets.",
      "Massive transfusion: crystalloid and stored PRBCs contain no functional platelets or factors → dilution after ~1–1.5 blood volumes → diffuse oozing. Also citrate → hypocalcemia (hypotension refractory to volume, ↑ QT, tetany), hypothermia, acidosis (lethal triad), hyperkalemia. Prevent with 1:1:1.",
      "HIT: IgG against PF4–heparin complexes activates platelets → consumed in CLOTS. 4Ts: >50% fall (nadir 20–100k), days 5–10 (within 24 h if heparin in the last 100 days), new/progressing thrombosis, no other cause. Exposure 2 years ago is irrelevant (antibodies fade ~100 days).",
      "DIC needs a trigger (sepsis, trauma, malignancy, obstetric, pancreatitis): ↑ PT + ↑ PTT from consumption, ↓ fibrinogen, ↑↑ D-dimer, schistocytes, bleeding from everywhere. A ↑ PTT on IV heparin and ↑ INR on warfarin are DRUG EFFECTS, not DIC.",
      "vWF glues platelets to collagen (→ mucosal bleeding: epistaxis, gums, menorrhagia = heavy OR long >7 days) and carries/protects factor VIII (→ mildly ↑ PTT). Autosomal dominant (mother affected fits), most common inherited bleeding disorder. Hemophilia A/B: X-linked → boys, DEEP bleeding (hemarthrosis, muscle).",
      "Vitamin K deficiency (antibiotics kill gut flora, malabsorption, warfarin) prolongs the PT FIRST (factor VII shortest half-life).",
      "DVT test choice by pretest probability (Wells): low → D-dimer (very sensitive, not specific; negative rules out; useless post-op, pregnancy, cancer, trauma, elderly); likely → venous duplex (non-compressible vein). Venography/CT-MR venography: US equivocal, high suspicion despite negative US, iliac/pelvic veins (May-Thurner), before catheter-directed lysis."
    ],
    ladder: [
      { step: "HIT: stop ALL heparin (UFH, LMWH, flushes, coated lines) → argatroban (hepatic) / bivalirudin (renal) / fondaparinux → stop warfarin + vitamin K; restart warfarin only when platelets >150k with overlap", if: "No platelet transfusion unless bleeding. Confirm: PF4 ELISA → serotonin release assay." },
      { step: "Mildly ↑ PTT before elective surgery: single value, no history → repeat; persistent or bleeding/family history → vWF antigen, vWF activity (ristocetin cofactor), factor VIII; delay surgery", if: "Mixing study: corrects = deficiency; doesn't = inhibitor (lupus anticoagulant → clots, not bleeding; factor XII deficiency doesn't bleed either)." },
      { step: "vWD pre-op: desmopressin (releases vWF from Weibel-Palade bodies; type 1) → vWF concentrate if needed + TXA; avoid NSAIDs/aspirin", if: "" },
      { step: "Thrombophilia testing (protein C/S, etc.) only for unprovoked DVT in the young, recurrent clots, strong family history, unusual sites (cerebral, portal, mesenteric), warfarin skin necrosis — never acutely or on anticoagulants", if: "" }
    ],
    traps: [
      "Massive transfusion question: you got it right for the wrong reason (spleen raises platelets).",
      "Pale, pulseless, cold leg = arterial → arteriography/CTA; swollen, red, warm = venous → duplex.",
      "Phlegmasia cerulea dolens: massive iliofemoral DVT, blue swollen leg losing arterial flow → thrombolysis/thrombectomy."
    ],
    pearls: [
      "Bleeding pattern: mucosal/skin/petechiae = platelets/vWF; deep/joints/delayed = clotting factors.",
      "↑ PT only: VII (vitamin K, warfarin, early liver). ↑ PTT only: VIII/IX/XI/vWD (heparin, lupus anticoagulant). Both: common pathway, DIC, liver failure, severe vitamin K deficiency.",
      "Trauma: TXA within 3 hours."
    ],
    checks: [
      { q: "Day 9 of IV heparin: platelets 150k → 45k, leg worse, PTT 65, INR 1.4. Cause and plan?", a: "HIT. Stop all heparin, start argatroban/bivalirudin/fondaparinux, stop and reverse warfarin, no platelets." },
      { q: "5-year-old girl before tonsillectomy: PTT 40 → 42, mother with menorrhagia. Next?", a: "Delay surgery; measure vWF (vWD)." },
      { q: "Diffuse oozing after 6 L crystalloid + 12 PRBC + 2 FFP. Deficiency?", a: "Platelets (dilutional)." }
    ]
  },
  {
    id: "gaps7neuro", system: "trauma", title: "Spinal level from the exam (nipple ≠ T6), neurogenic shock, humerus fracture nerves, pre-op cardiac workup, nutrition", ch: "NBME Form 9 review: nipple sensory level → T2–3 (picked T9–10); flagged: radial nerve, new murmur before hernia repair, pressure ulcer nutrition",
    one: "Nipple = T4, xiphoid = T6, umbilicus = T10, inguinal ligament = L1. Cord segments sit HIGHER than the same-numbered vertebra: upper thoracic vertebra ≈ cord segment minus 2. Hypotension without tachycardia after spinal injury = neurogenic shock (T6 or higher).",
    mech: [
      "The cord ends at ~L1–L2 while the spine keeps growing, so each cord segment lies above its vertebra: cervical −1, upper thoracic (T1–T6) −2, lower thoracic −3; T10–T12 vertebrae hold the lumbar segments; L1 vertebra = conus (sacral segments).",
      "Nipple sensory level → T4 cord → ~T2 vertebra → T2–3. T9–10 vertebrae hold ~T11–L1 segments → level near the groin.",
      "Neurogenic shock: injury at/above T6 cuts sympathetic outflow (T1–L2) → vasodilation + unopposed vagal tone → hypotension with normal/slow HR, warm extremities. Spinal shock = temporary loss of reflexes/tone below the injury (flaccid, absent rectal tone).",
      "Radial nerve wraps the spiral groove at mid-shaft, then pierces the lateral intermuscular septum at the junction of the middle and distal thirds, where it's tethered → Holstein-Lewis fracture. All extensors (triceps, wrist, fingers, thumb) are radial. Function beats location: extension deficit = radial. (Triceps branches often leave above the groove, but the NBME still says radial.)",
      "Fracture → nerve: surgical neck/shoulder dislocation → axillary (deltoid, regimental badge); mid-shaft humerus → radial (wrist drop); supracondylar → median/AIN + brachial artery; medial epicondyle → ulnar (claw, 4th/5th fingers); musculocutaneous → elbow flexion + lateral forearm.",
      "New loud systolic murmur at the 2nd right ICS (± ejection click) before elective surgery = possible aortic stenosis → ECHO. Severe AS = fixed output; anesthesia vasodilation → hypotension → ↓ coronary perfusion → arrest. ≥4 METs (works a ranch, climbs onto a tractor) = no stress test; exercise testing is contraindicated in symptomatic severe AS.",
      "Non-healing stage 4 pressure ulcer + 17% weight loss = malnutrition is why it won't heal. Feed first: gut works + can eat → oral supplements; can't eat enough short term → NG/NJ; long term (>4 wk) → PEG; gut doesn't work (obstruction, ileus, high-output fistula, short gut) → TPN. Debride only dead/infected tissue; flap only once nutrition, offloading and infection are fixed."
    ],
    ladder: [
      { step: "Spinal injury: find the sensory level by landmark → convert to vertebra (upper thoracic: −2) → check for neurogenic shock (≥T6)", if: "" },
      { step: "Neurogenic shock: fluids → vasopressors (norepinephrine/phenylephrine) ± atropine for bradycardia; MAP 85–90 for cord perfusion", if: "Hypotension + TACHYCARDIA in trauma = look for bleeding first." },
      { step: "Pre-op: new murmur/suspected valve disease or unexplained dyspnea/HF → echo; <4 METs + risk factors + high-risk surgery → stress test only if it would change management; known CAD → baseline ECG", if: "" },
      { step: "Pressure ulcer: offload (turn q2h, special mattress), moisture control, nutrition (protein; vitamin C/zinc if deficient), debride necrosis, treat infection; stage 4 over bone → probe to bone → MRI/bone biopsy for osteomyelitis; flap later", if: "" }
    ],
    traps: [
      "You said nipple = T6: T6 is the xiphoid.",
      "You crossed out T2–3 because the vertebra number didn't match the dermatome: remember the −2 offset.",
      "You picked ECG for the murmur: an ECG may show LVH but can't grade a valve.",
      "Humerus fracture area pulled you to median/musculocutaneous: the mid/distal-third junction is exactly where the radial nerve is tethered."
    ],
    pearls: [
      "Dermatomes: clavicle C4–5, thumb C6, middle finger C7, little finger C8, nipple T4, xiphoid T6, umbilicus T10, inguinal ligament L1, knee L4, big toe L5, little toe/sole S1, perianal S2–4.",
      "Ulcer staging: 1 non-blanchable redness, 2 partial thickness, 3 to fat, 4 muscle/bone/tendon, unstageable = eschar."
    ],
    checks: [
      { q: "Fall, paraplegia, sensation lost below the nipples, BP 88/45, HR 88. Vertebral level and shock type?", a: "T2–3 (T4 dermatome); neurogenic shock." },
      { q: "Mid/distal humerus fracture, can't extend wrist and MCPs. Nerve?", a: "Radial (Holstein-Lewis)." },
      { q: "81-year-old ranch worker, new 4/6 systolic murmur at 2nd RICS, elective hernia repair. Next?", a: "Echocardiography." }
    ]
  }
);

LOOKALIKES.push(
  {
    id: "biliaryFrame", system: "hpb", title: "Where is the stone? Colic vs cholecystitis vs choledocholithiasis vs cholangitis vs pancreatitis",
    cols: ["Biliary colic", "Acute cholecystitis", "Choledocholithiasis", "Cholangitis", "Gallstone pancreatitis"],
    rows: [
      ["Stone", "Cystic duct, transient", "Cystic duct, persistent", "CBD", "CBD, infected", "At the ampulla"],
      ["Pain", "<4–6 h, after fatty meal, resolves", ">6 h, Murphy +", "RUQ ± intermittent", "RUQ + fever + jaundice", "Epigastric → back"],
      ["Fever / WBC", "No", "Yes", "No", "Yes (± shock, confusion)", "± (SIRS)"],
      ["Bilirubin / ALP", "Normal", "Normal (mild ↑ possible)", "↑", "↑↑", "± ↑; LIPASE ↑"],
      ["US", "Stones only", "Wall thickening, pericholecystic fluid, sonographic Murphy", "Dilated CBD", "Dilated CBD", "Stones; pancreas edema"],
      ["Treat", "Elective lap chole", "Antibiotics + lap chole (cholecystostomy if too sick)", "ERCP (high prob) / MRCP-EUS (intermediate) → chole", "Antibiotics + ERCP → chole same admission", "Supportive → chole same admission (mild) / delay ~6 wk (severe)"]
    ],
    sep: "Bilirubin normal = gallbladder; bilirubin up = duct. Then fever decides inflammation/infection."
  },
  {
    id: "neonatalObstruction", system: "peds", title: "Neonatal / infant vomiting & obstruction sorter",
    cols: ["Malrotation ± volvulus", "Duodenal atresia", "Hirschsprung", "Meconium ileus", "NEC", "CDH", "EA / TEF", "Pyloric stenosis", "Intussusception"],
    rows: [
      ["Who / when", "Term, well → sick fast (any age, often 1st month)", "Day 1, Down syndrome, polyhydramnios", "Term; no meconium by 48 h", "Cystic fibrosis", "Preterm/VLBW, after feeds advance", "From birth", "From first feed; polyhydramnios", "2–8 weeks, firstborn boys", "6 mo–3 yr"],
      ["Vomit", "BILIOUS", "Bilious (if below ampulla) from first feed", "Bilious, distension", "Bilious", "Feeding intolerance", "—", "Choking/cyanosis with feed", "NONbilious projectile", "Bilious later"],
      ["Clue", "Shock, bloody stool, absent bowel sounds = ischemic", "Double bubble, no distal gas", "Squirt sign, empty rectum", "Soap-bubble RLQ, microcolon", "Bloody stool, pneumatosis, wall erythema", "Scaphoid abdomen, bowel in chest, distress", "NG coils at 10 cm", "Olive, hypochloremic alkalosis", "Knees to chest, lethargy, currant jelly, sausage mass"],
      ["Test", "UGI series (DJ right of spine, corkscrew)", "X-ray", "Suction rectal biopsy", "Contrast enema", "X-ray", "CXR", "NG + X-ray; contrast", "US", "US (target)"],
      ["Treat", "OR now if unstable → Ladd", "Duodenoduodenostomy", "Pull-through", "Gastrografin enema ± surgery", "NPO, NG, antibiotics; surgery if perforated", "Intubate (no bag-mask), stabilize, repair", "Suction pouch, VACTERL screen, repair", "Fix alkalosis → pyloromyotomy", "Air/contrast enema"]
    ],
    sep: "Bilious + term + sick = volvulus. Passed meconium = not neonatal Hirschsprung. Respiratory distress + scaphoid abdomen = CDH."
  },
  {
    id: "postopPlt", system: "periop", title: "Platelets dropping in the hospital: HIT vs DIC vs dilution vs others",
    cols: ["HIT", "DIC", "Dilution (massive transfusion)", "Sepsis / drugs", "Post-splenectomy"],
    rows: [
      ["Trigger", "Heparin days 5–10", "Sepsis, trauma, cancer, obstetric, pancreatitis", ">1–1.5 blood volumes of crystalloid/PRBC without platelets", "Infection; vancomycin, linezolid, β-lactams", "Spleen removed"],
      ["Platelets", ">50% fall, nadir 20–100k", "↓", "↓ proportional to volume", "↓", "↑ (reactive thrombocytosis)"],
      ["PT / PTT / fibrinogen", "Normal (unless on drugs)", "↑ / ↑ / ↓", "Mildly ↑ / ↑ / mildly ↓", "Variable", "Normal"],
      ["Clinically", "New CLOTS (venous/arterial), skin necrosis", "Bleeding everywhere + microthrombi, schistocytes", "Diffuse oozing", "—", "—"],
      ["Do", "Stop all heparin → argatroban/bivalirudin/fondaparinux; no warfarin/platelets", "Treat cause; products if bleeding", "Platelets; 1:1:1 going forward", "Treat/stop", "Vaccines; aspirin if very high"]
    ],
    sep: "On heparin with a new clot = HIT. A raised PTT on heparin or INR on warfarin is the drug, not DIC."
  },
  {
    id: "ventCrash", system: "trauma", title: "Ventilated / post-op patient suddenly crashes",
    cols: ["Tension PTX", "Mucus plug / kinked tube", "Massive PE / air embolism", "Hemorrhage", "Tamponade", "Hypercapnia (residual anesthesia)"],
    rows: [
      ["Peak airway pressure", "↑", "↑", "Normal", "Normal", "Normal", "— (often not ventilated)"],
      ["EtCO2", "↓", "↓ / no waveform", "↓↓", "↓", "↓", "↑ (PaCO2 ↑)"],
      ["Neck veins", "JVD", "—", "JVD (RV strain)", "Flat", "JVD", "—"],
      ["Breath sounds", "Absent one side", "↓ or wheeze", "Clear", "Clear", "Clear, equal", "Shallow, distant bilaterally"],
      ["Do", "Needle → chest tube", "Suction / fix tube", "Anticoagulate / lyse; air: left lateral decubitus + aspirate", "Blood, OR", "Pericardiocentesis / window", "ABG → BiPAP or reintubate"]
    ],
    sep: "↑ peak pressure + JVD + absent breath sounds = tension. Same hemodynamics with clear equal lungs = tamponade."
  },
  {
    id: "dysphagiaSorter", system: "ugi", title: "Dysphagia sorter",
    cols: ["Achalasia", "Pseudoachalasia", "Esophageal cancer", "Scleroderma", "Zenker", "Plummer-Vinson", "Diffuse spasm", "Eosinophilic esophagitis"],
    rows: [
      ["Clue", "Solids AND liquids from the start, years, regurgitation of undigested food", ">60, <1 year, rapid weight loss", "Solids → liquids, weight loss, smoker/alcohol or Barrett", "GERD + Raynaud, skin tightening", "Elderly, halitosis, gurgling, nocturnal cough", "Iron deficiency, throat-level", "Chest pain", "Young atopic man, food impaction"],
      ["Barium", "Bird's beak (smooth taper)", "Bird's beak", "Irregular apple-core", "Dilated, aperistaltic, patulous LES", "Pouch above cricopharyngeus", "Thin upper web", "Corkscrew", "Rings/furrows (EGD)"],
      ["LES", "↑, fails to relax", "Mechanically shut", "—", "↓ (incompetent)", "—", "—", "Normal relaxation", "—"],
      ["Next / Tx", "EGD first → dilation / Heller / POEM", "EGD retroflexion + biopsy, CT/EUS", "EGD + biopsy → stage", "PPI; careful with fundoplication", "Myotomy ± diverticulectomy", "Iron + dilation (SCC risk)", "Nitrates/CCB", "PPI, topical steroids, diet"]
    ],
    sep: "Door stuck shut = achalasia; door stuck open = scleroderma; old + short + weight loss = pseudoachalasia."
  }
);

QUESTIONS.push(
  {
    id: "g7q1", hard: true, system: "periop", topic: "gaps7postop",
    stem: "Five hours after an elective laparoscopic splenectomy for refractory ITP, a 49-year-old man reports new pain at the tip of his left shoulder and lightheadedness. Pulse is 122/min, BP 86/54 mm Hg, SpO2 97% on 2 L. He is pale and diaphoretic. The abdomen is mildly distended. ECG shows sinus tachycardia without ST changes. Hemoglobin is 9.1 g/dL (11.8 g/dL post-op). Which is the most appropriate next step?",
    options: [
      { t: "Serial troponins and cardiology consultation", why: "The ECG is already given and shows sinus tachycardia only; the picture is volume loss." },
      { t: "CT pulmonary angiography", why: "Hours post-op with normal oxygenation and falling Hb is not PE." },
      { t: "Large-bore IV access, blood transfusion, and return to the operating room", why: "Correct. Hypotension hours after splenectomy + Kehr sign (left shoulder pain from blood under the left diaphragm) + falling Hb = bleeding from the splenic bed." },
      { t: "Platelet transfusion and observation", why: "Bleeding needs source control; after splenectomy platelets usually RISE." },
      { t: "Increase opioid analgesia for referred pain", why: "Treating Kehr sign as a pain problem misses hemorrhagic shock." }
    ],
    a: 2, takeaway: "Hours post-op + hypotension + sinus tachycardia only = bleeding. Left shoulder pain after splenectomy = Kehr sign."
  },
  {
    id: "g7q2", hard: true, system: "periop", topic: "gaps7postop",
    stem: "Eight days after a Whipple procedure, a 66-year-old woman receiving TPN through a tunneled right internal jugular catheter develops rigors, temperature 39.4°C, pulse 118/min, BP 94/60 mm Hg. Lungs are clear. The incision is clean, the drain output is clear and amylase-poor, and the abdomen is soft. The catheter exit site looks normal. Urinalysis shows 1–2 WBC/hpf. Two blood culture sets grow yeast. Which is the most appropriate management?",
    options: [
      { t: "Leave the catheter, start fluconazole, repeat cultures in 48 hours", why: "Candidemia with a central line requires line removal; leaving it causes persistent fungemia." },
      { t: "Remove the catheter, start an echinocandin, and arrange a dilated eye exam", why: "Correct. TPN line + yeast = catheter-related candidemia: remove the line, echinocandin, and screen for endophthalmitis." },
      { t: "CT abdomen and percutaneous drainage", why: "No sign of leak or collection (clear amylase-poor drain, soft abdomen); the source is the line." },
      { t: "Open the wound and pack it", why: "The wound is clean." },
      { t: "Change the Foley catheter and start ciprofloxacin", why: "Bland urinalysis; 'catheter' here means the central line." }
    ],
    a: 1, takeaway: "Central line (especially TPN) + bacteremia/fungemia with no other source → remove the line. Yeast → echinocandin + eye exam."
  },
  {
    id: "g7q3", hard: true, system: "lgi", topic: "gaps7gi",
    stem: "An 81-year-old nursing home resident with Parkinson disease and chronic constipation has 2 days of abdominal distension and obstipation. Temperature 37.4°C, pulse 102/min, BP 132/80 mm Hg. The abdomen is tympanitic and mildly tender without rebound or guarding. Abdominal x-ray shows a massively dilated inverted-U loop rising from the pelvis toward the right upper quadrant. CT shows a whirl sign without pneumatosis or free air. Which is the most appropriate next step?",
    options: [
      { t: "Emergency laparotomy with Hartmann procedure", why: "No peritonitis, no ischemia on CT: decompress first; an emergency stoma in a frail patient is avoidable." },
      { t: "Endoscopic detorsion with flexible sigmoidoscopy and rectal tube placement", why: "Correct. Sigmoid volvulus without peritonitis → scope under direct vision (also checks viability) → rectal tube → elective sigmoid colectomy same admission." },
      { t: "Barium enema", why: "Blind pressure on a distended, possibly ischemic colon risks perforation and barium peritonitis." },
      { t: "Neostigmine infusion", why: "That's for Ogilvie (pseudo-obstruction), not a mechanical twist." },
      { t: "Discharge with stool softeners", why: "A twisted colon will strangulate." }
    ],
    a: 1, takeaway: "Sigmoid volvulus: no peritonitis → scope + rectal tube → colectomy same admission. Peritonitis/free air/gangrene → laparotomy."
  },
  {
    id: "g7q4", hard: true, system: "ugi", topic: "gaps7gi",
    stem: "An 80-year-old man has 8 months of regurgitating food he ate hours earlier, halitosis, and waking at night coughing. He is afebrile with normal WBC. A barium swallow shows a 4-cm posterior pouch just above the cricopharyngeus. A chest x-ray shows a patchy opacity in the posterior segment of the right upper lobe. Which best explains the chest x-ray?",
    options: [
      { t: "Community-acquired pneumonia", why: "No fever, no leukocytosis, months of nocturnal cough: chronic, not an acute infection." },
      { t: "Recurrent silent aspiration while supine", why: "Correct. Food retained in the Zenker pouch spills into the airway when he lies flat; supine aspiration lands in the posterior RUL / superior RLL." },
      { t: "Tracheoesophageal fistula", why: "Would cause coughing with every swallow, not at night." },
      { t: "Occult bronchogenic carcinoma", why: "No mass, weight loss, or hemoptysis; the Zenker story explains everything." },
      { t: "Viral pneumonitis", why: "Acute, febrile, diffuse/interstitial." }
    ],
    a: 1, takeaway: "Zenker + nocturnal cough + RUL/superior RLL infiltrate = silent aspiration. Supine → posterior RUL; upright → basal RLL."
  },
  {
    id: "g7q5", hard: true, system: "endo", topic: "gaps7postop",
    stem: "Eighteen hours after a total thyroidectomy, a 45-year-old woman becomes anxious and says her neck feels tight. RR 26/min, SpO2 91%, BP 168/94 mm Hg. Inspiratory stridor is audible. The neck is tense and swollen beneath the incision. Which is the most appropriate next step?",
    options: [
      { t: "CT scan of the neck with contrast", why: "Never send a failing airway to a scanner (supine, away from help)." },
      { t: "Laryngoscopy to assess vocal cords", why: "Bilateral RLN injury can cause stridor, but a tense swollen neck = hematoma; decompress first." },
      { t: "Open the incision at the bedside, evacuate the hematoma, then secure the airway and return to the OR", why: "Correct. Expanding neck hematoma with stridor: open the wound now; it is both diagnosis and treatment." },
      { t: "IV calcium gluconate", why: "Hypocalcemic laryngospasm comes with tingling/Chvostek/Trousseau, usually 24–72 h, without a tense neck." },
      { t: "Needle aspiration of the neck", why: "Clot won't aspirate and the bleeding source isn't controlled." }
    ],
    a: 2, takeaway: "Neck surgery + swelling + airway compromise → open the incision (bedside if crashing) → OR. No imaging."
  },
  {
    id: "g7q6", hard: true, system: "trauma", topic: "gaps7neuro",
    stem: "A 34-year-old man falls from a ladder. He cannot move his legs; arm strength is 5/5. Pinprick sensation is absent below the level of the xiphoid process. Rectal tone is absent. Pulse 56/min, BP 82/48 mm Hg; extremities are warm. FAST is negative. Which combination is most likely?",
    options: [
      { t: "T6 vertebral injury with hemorrhagic shock", why: "Bradycardia + warm extremities + negative FAST is not hemorrhage; and the vertebra sits higher than the dermatome." },
      { t: "T4 vertebral injury with neurogenic shock", why: "Correct. Xiphoid = T6 dermatome → cord segment T6 ≈ T4 vertebra (upper thoracic: −2). Injury at/above T6 cuts sympathetic outflow → hypotension + bradycardia + warm skin." },
      { t: "T10 vertebral injury with spinal shock only", why: "T10 vertebrae hold lumbar segments; level would be near the groin." },
      { t: "C7 vertebral injury with neurogenic shock", why: "Arms are 5/5 and sensation intact above the xiphoid." },
      { t: "T8 vertebral injury with cardiogenic shock", why: "No cardiac story; offset goes the other way (vertebra above, not below)." }
    ],
    a: 1, takeaway: "Nipple T4, xiphoid T6, umbilicus T10. Upper thoracic vertebra ≈ cord level − 2. Hypotension + bradycardia + warm = neurogenic shock (≥T6)."
  },
  {
    id: "g7q7", hard: true, system: "periop", topic: "gaps7heme",
    stem: "A 58-year-old woman is on day 7 of IV unfractionated heparin for a left femoral DVT; warfarin was started yesterday. Platelets were 260,000 on admission and are now 98,000. Her left leg is newly cyanotic and more swollen. PTT is 72 seconds (therapeutic target), INR 1.3, fibrinogen normal, no schistocytes. Which is the most appropriate management?",
    options: [
      { t: "Switch to enoxaparin and continue warfarin", why: "LMWH cross-reacts with HIT antibodies; warfarin in acute HIT causes venous limb gangrene (protein C falls first)." },
      { t: "Stop heparin, start argatroban, stop warfarin and give vitamin K", why: "Correct. 4Ts high: >50% fall on day 5–10 with new thrombosis. Stop ALL heparin, non-heparin anticoagulant, reverse warfarin; restart warfarin only when platelets >150k." },
      { t: "Transfuse platelets and continue heparin", why: "Platelets fuel thrombosis in HIT; heparin must stop." },
      { t: "Stop all anticoagulation and place an IVC filter", why: "HIT is prothrombotic; stopping anticoagulation is dangerous." },
      { t: "Treat as DIC with cryoprecipitate and FFP", why: "Normal fibrinogen, no schistocytes; PTT/INR reflect heparin and warfarin." }
    ],
    a: 1, takeaway: "HIT: stop all heparin → argatroban/bivalirudin/fondaparinux; stop and reverse warfarin; no platelets."
  },
  {
    id: "g7q8", hard: true, system: "endo", topic: "gaps7endo",
    stem: "A 41-year-old woman has a 2.2-cm right thyroid nodule found incidentally. TSH is 1.8 μU/mL. Ultrasonography shows a solid, isoechoic nodule with smooth margins and no calcifications. Which is the most appropriate next step?",
    options: [
      { t: "Radioactive iodine uptake scan", why: "A scan only helps when TSH is LOW (looking for a hot nodule). Normal TSH = not autonomous." },
      { t: "CT of the neck with contrast", why: "Can't characterize a nodule, gives no tissue, and iodinated contrast blocks future RAI." },
      { t: "Ultrasound-guided fine-needle aspiration", why: "Correct. Low-suspicion solid nodule ≥1.5 cm → FNA." },
      { t: "Serum calcitonin", why: "Only if medullary cancer is suspected (MEN2 family, amyloid on FNA)." },
      { t: "Levothyroxine suppression and recheck in 6 months", why: "Outdated; doesn't diagnose." }
    ],
    a: 2, takeaway: "TSH first. Normal TSH → US → FNA by size and features (high suspicion ≥1 cm, low ≥1.5 cm). Scan only if TSH is low."
  }
);

NBME_HISTORY.push({
  form: "Surgery Form 9", date: "2026-12-21", score: "86%",
  note: "6 misses, 4 of them post-op complications: splenectomy hypotension (picked MI; ECG was sinus tachycardia, Kehr sign), TPN catheter sepsis (picked wound infection; read 'catheter' as Foley), sigmoid volvulus (picked laparotomy, again), Zenker silent aspiration (picked CAP, crossed out the answer), post-CEA hematoma (picked CT neck), nipple sensory level (picked T9–10; nipple = T4 → T2–3). Pattern: jumping to a bigger intervention or the wrong imaging in an unstable patient, and trusting bait (MI in an old man, 'upper lobe ≠ aspiration'). Many right answers came from elimination without being able to cross out distractors → see the Form 9 guide topics.",
  calib: null
});

RED_FLAGS.push(
  { name: "Post-op complications: bleeding vs MI, lines, neck hematoma", level: "Form 9 ×4 (+ Form 8 post-op MI)", topics: ["gaps7postop", "gaps3shock"] },
  { name: "Volvulus + aspiration: scope first, supine → RUL", level: "Form 9 ×2 (also missed live)", topics: ["gaps7gi"] },
  { name: "Dermatome → vertebra offset", level: "Form 9", topics: ["gaps7neuro", "gaps5cord"] },
  { name: "Gallbladder vs duct (bilirubin first)", level: "Form 9 live + UWorld gallstone ×4", topics: ["gaps7hpb", "biliary"] }
);
