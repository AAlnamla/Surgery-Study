// AMBOSS articles read 18–19 Dec, rewritten for the surgery shelf: incomplete cord syndromes, TOS, CVT,
// Morton neuroma, phyllodes, PSC/PBC (+ ERCP/MRCP, brushing, BUN in pancreatitis), traumatic eye injuries.
GUIDE.push(
  {
    id: "gaps5cord", system: "trauma", title: "Incomplete spinal cord syndromes, cauda equina vs conus", ch: "AMBOSS 'Incomplete spinal cord syndromes' + 'Compressive spinal emergencies', surgery-shelf framing",
    one: "Map the deficit to the tract: corticospinal (motor, same side), spinothalamic (pain/temp, crosses at once → opposite side), dorsal columns (vibration/proprioception, same side). Then the mechanism tells you which part of the cord was hit.",
    mech: [
      "Three tracts decide everything: lateral corticospinal (motor; crossed in the medulla → deficit SAME side as the lesion), lateral spinothalamic (pain/temp; crosses within 1–2 segments of entry → deficit OPPOSITE side), dorsal columns (fine touch, vibration, proprioception; cross in the medulla → SAME side).",
      "Central cord (most common): older patient with cervical spondylosis + HYPEREXTENSION (fall forward onto the face). Buckled ligamentum flavum + osteophytes pinch the cord → central gray matter and the most medial fibers of the corticospinal tract (arms/hands are laminated medially, legs laterally) → ARMS weaker than legs, hands worst; variable sensory loss below; bladder sometimes. Best prognosis for walking.",
      "Anterior cord: FLEXION injury, burst fracture, disc retropulsion, or anterior spinal artery occlusion (AAA repair/aortic cross-clamp, dissection). Anterior 2/3 of the cord dies → bilateral paralysis + loss of pain/temp below the level, with dorsal columns SPARED (vibration and position intact). Worst prognosis.",
      "Posterior cord (rare): dorsal columns only → loss of vibration/proprioception, sensory ataxia, positive Romberg; strength and pain/temp intact. Causes: posterior spinal artery infarct, B12 deficiency/subacute combined degeneration, tabes dorsalis, nitrous oxide, copper deficiency (after bariatric surgery!), extension injury.",
      "Brown-Séquard (hemisection): penetrating trauma (stab), lateral mass, unilateral facet fracture → SAME side: motor loss + vibration/proprioception loss; OPPOSITE side: pain/temp loss starting 1–2 levels below. Good prognosis.",
      "Cauda equina (L2 down, nerve ROOTS, so lower motor neuron): large central disc (L4–L5/L5–S1), tumor, epidural abscess/hematoma → severe radicular pain, often ASYMMETRIC, saddle anesthesia, urinary retention (overflow), ↓ anal tone, ↓ reflexes, flaccid weakness. Conus medullaris (cord tip, T12–L1, mixed UMN+LMN) → sudden, SYMMETRIC, early bladder/bowel failure and saddle anesthesia, less pain, possible Babinski."
    ],
    ladder: [
      { step: "Trauma → ATLS, immobilize, CT (whole spine), then MRI for cord/ligament/disc", if: "Neurogenic shock (hypotension + BRADYCARDIA, warm limbs) → fluids then vasopressors (norepinephrine; atropine for bradycardia). Keep MAP 85–90 for ~7 days." },
      { step: "Steroids for acute spinal cord injury → generally NOT recommended", if: "Old NASCIS methylprednisolone protocol → infection, GI bleeding; no clear benefit." },
      { step: "Central cord without instability → usually nonoperative (collar, rehab) at first", if: "Ongoing compression or instability → decompression." },
      { step: "Suspected cauda equina/conus (saddle anesthesia, retention, ↓ tone) → EMERGENT MRI lumbosacral spine (post-void residual >200 mL supports)", if: "Compressive lesion → surgical decompression within 48 h (ideally <24 h). Metastatic → dexamethasone first. Epidural abscess → surgery + antibiotics." }
    ],
    traps: [
      "Hypotension + bradycardia in spinal trauma = neurogenic shock; hypotension + tachycardia = bleeding until proven otherwise (look for it before blaming the cord).",
      "Spinal SHOCK ≠ neurogenic shock: spinal shock is temporary areflexia/flaccidity below the injury (ends when the bulbocavernosus reflex returns, usually 24–72 h).",
      "Arms > legs in an elderly faller = central cord, not a stroke or brachial plexus injury.",
      "Paraplegia after AAA repair = anterior spinal artery syndrome (artery of Adamkiewicz); vibration is spared.",
      "Sensory ataxia after bariatric surgery with normal B12 → check copper."
    ],
    pearls: [
      "Complete injury = no motor or sensory function in S4–S5 (no sacral sparing). Any sacral sparing = incomplete = better prognosis.",
      "C3–C5 keeps the diaphragm alive: injuries at or above C5 often need intubation."
    ],
    checks: [
      { q: "78M trips and hits his chin. Weak hands > legs, burning pain in the arms, no fracture on CT. Syndrome and mechanism?", a: "Central cord syndrome: hyperextension + spondylosis, medial corticospinal fibers (arms) hit most." },
      { q: "Stab wound to the back: right leg weak, right loss of vibration, left loss of pain/temp. Syndrome?", a: "Right Brown-Séquard (hemisection)." },
      { q: "After open AAA repair, bilateral leg paralysis and loss of pain/temp, but vibration intact. Diagnosis?", a: "Anterior cord syndrome from anterior spinal artery ischemia (artery of Adamkiewicz)." }
    ]
  },
  {
    id: "gaps5tos", system: "vascular", title: "Thoracic outlet syndrome (neurogenic, venous, arterial)", ch: "AMBOSS 'Thoracic outlet syndrome', surgery-shelf framing",
    one: "Something narrows the space between the clavicle, first rib and scalenes. Nerves = numb ulnar fingers; vein = swollen blue arm after overhead effort; artery = pale cold hand ± emboli and a cervical rib.",
    mech: [
      "The neurovascular bundle runs through the scalene triangle (anterior + middle scalene + first rib) then the costoclavicular space (clavicle over the first rib) then under pectoralis minor. Anything that narrows it (cervical rib, fibrous band, scalene hypertrophy, callus from clavicle fracture, repetitive overhead work, droopy shoulders) compresses its contents.",
      "Neurogenic (~95%): brachial plexus, usually the LOWER trunk (C8–T1) → pain and paresthesia of the medial forearm and ulnar fingers, worse with arms overhead; late: wasting of thenar/intrinsic hand muscles (Gilliatt-Sumner hand).",
      "Venous (Paget-Schroetter, 'effort thrombosis'): repetitive overhead activity (swimmers, pitchers, weightlifters) injures the subclavian vein in the costoclavicular space → thrombosis → sudden arm swelling, cyanosis, heaviness, dilated chest wall veins.",
      "Arterial (rarest, most dangerous): usually a CERVICAL RIB → subclavian artery stenosis → post-stenotic aneurysm → mural thrombus → distal EMBOLI to the hand (digital ischemia, pallor, coldness, pulselessness with arms raised), supraclavicular bruit."
    ],
    ladder: [
      { step: "Neurogenic → physical therapy (posture, scalene stretching), analgesia, activity change", if: "Refractory or progressive deficit → surgical decompression: first rib resection ± scalenectomy (± cervical rib)." },
      { step: "Venous → duplex US (venography if equivocal) → catheter-directed thrombolysis + anticoagulation", if: "Then first rib resection to prevent recurrence." },
      { step: "Arterial → chest X-ray (cervical rib), duplex/CT angiography", if: "Embolectomy/thrombolysis for acute ischemia + first/cervical rib resection + arterial repair (aneurysm resection, bypass)." }
    ],
    traps: [
      "Arm swelling in a young athlete with no other DVT risk factors = effort thrombosis. Anticoagulation alone leaves the compression → recurrence.",
      "Ulnar-side numbness can be TOS (C8–T1) or ulnar nerve entrapment at the elbow: TOS gives medial FOREARM symptoms too and worsens with overhead positions.",
      "Arm claudication + finger emboli in a young patient → look for a cervical rib on chest X-ray.",
      "Subclavian steal is a different thing: proximal subclavian stenosis → reversed vertebral flow → vertebrobasilar symptoms when the arm works; BP difference >15–20 mmHg between arms."
    ],
    pearls: [
      "Provocative tests (Adson, Roos/elevated arm stress test) are nonspecific: many normal people test positive.",
      "Nerve conduction studies are often normal in neurogenic TOS."
    ],
    checks: [
      { q: "19-year-old competitive swimmer: 2 days of swollen, dusky right arm, visible shoulder veins. Diagnosis and definitive plan?", a: "Paget-Schroetter (venous TOS) → duplex → catheter-directed thrombolysis + anticoagulation → first rib resection." },
      { q: "30F with a cold pale index finger, splinter-like digital infarcts, supraclavicular bruit. First imaging?", a: "Chest X-ray for a cervical rib, then CT angiography (arterial TOS with embolization)." }
    ]
  },
  {
    id: "gaps5cvt", system: "periop", title: "Cerebral venous thrombosis (postpartum, post-op, dehydrated, infected)", ch: "AMBOSS 'Cerebral venous thrombosis', surgery-shelf framing",
    one: "Headache + papilledema/seizure/focal deficit in a hypercoagulable woman (postpartum, OCPs) = CVT → MR/CT venography → anticoagulate, EVEN if there's hemorrhage.",
    mech: [
      "A clot in a dural sinus (superior sagittal, transverse) or cortical vein blocks venous outflow → venous pressure rises → (1) less CSF absorption through arachnoid granulations → raised ICP (headache, papilledema, CN VI palsy, mimics IIH) and (2) back-pressure on capillaries → venous infarction that often turns hemorrhagic, in places that don't fit an arterial territory (often bilateral or parasagittal).",
      "Risk factors (Virchow): pregnancy/postpartum, OCPs, thrombophilia, dehydration, cancer, nephrotic syndrome, IBD; local triggers: head injury, neurosurgery/lumbar puncture, mastoiditis/sinusitis (septic CVT).",
      "Cavernous sinus thrombosis: infection of the face 'danger triangle', sinuses (sphenoid/ethmoid) or teeth spreads by valveless veins → fever, proptosis, chemosis, painful ophthalmoplegia (CN III, IV, VI, V1/V2), can become bilateral."
    ],
    ladder: [
      { step: "Suspected CVT → noncontrast CT (may show hyperdense sinus/'empty delta' on contrast CT) → MR venography or CT venography to confirm", if: "Normal CT doesn't exclude CVT." },
      { step: "Confirmed → anticoagulation (LMWH or IV heparin), even with hemorrhagic infarct", if: "Then warfarin/DOAC for 3–12 months; treat the cause. Seizures → antiseizure drugs." },
      { step: "Septic CVT/cavernous sinus thrombosis → IV broad-spectrum antibiotics (cover S. aureus) + drain the source", if: "Anticoagulation often added." },
      { step: "Deterioration despite anticoagulation → endovascular thrombectomy/thrombolysis; herniation → decompressive craniectomy", if: "Raised ICP threatening vision → acetazolamide, LP/shunt." }
    ],
    traps: [
      "Postpartum woman with severe headache and papilledema: think CVT before IIH; MRV is the test.",
      "Hemorrhage on CT in CVT doesn't contraindicate heparin. The bleed comes from venous back-pressure; removing the clot is the treatment.",
      "IIH is a diagnosis of exclusion: imaging (MRI + MRV) must exclude CVT first.",
      "Proptosis + painful ophthalmoplegia + fever after a facial infection = cavernous sinus thrombosis, not orbital cellulitis alone (cellulitis is unilateral, no cranial nerve palsies beyond the orbit's own muscles, no contralateral spread)."
    ],
    pearls: [
      "D-dimer can be normal in CVT with isolated headache.",
      "Most patients recover well with anticoagulation."
    ],
    checks: [
      { q: "10 days postpartum: worsening headache, a seizure, bilateral papilledema. CT shows a parasagittal hemorrhage. Next test and treatment?", a: "MR (or CT) venography → CVT → therapeutic anticoagulation despite the hemorrhage." }
    ]
  },
  {
    id: "gaps5foot", system: "ortho", title: "Forefoot pain: Morton neuroma and its look-alikes", ch: "AMBOSS 'Morton neuroma', surgery-shelf framing",
    one: "Burning pain + numbness between the 3rd and 4th metatarsal heads, radiating to those toes, worse in tight/high-heeled shoes, with a click on squeezing (Mulder) = Morton neuroma.",
    mech: [
      "Not a true tumor: the common plantar digital nerve (usually the 3rd web space, where branches of the medial and lateral plantar nerves join, so the nerve is thicker) is repeatedly compressed under the deep transverse metatarsal ligament → perineural fibrosis → thickened, irritated nerve.",
      "Tight toe boxes and high heels push the metatarsal heads together and load the forefoot → women 40–60.",
      "Mulder sign: squeeze the metatarsal heads together while pressing the web space → painful click as the neuroma pops between them. Tinel over the space may be positive."
    ],
    ladder: [
      { step: "Clinical diagnosis → wide, low-heeled shoes, metatarsal pad/orthotic, NSAIDs", if: "Imaging (US/MRI) only if unclear; X-ray to exclude stress fracture." },
      { step: "Persistent → corticosteroid injection", if: "Refractory → surgical excision of the neuroma (permanent web-space numbness)." }
    ],
    traps: [
      "Point bony tenderness over the 2nd/3rd metatarsal SHAFT in a runner/recruit = stress fracture (X-ray may be normal early → MRI).",
      "Heel pain worst with the first morning steps = plantar fasciitis.",
      "Burning sole/medial heel with Tinel behind the medial malleolus = tarsal tunnel syndrome (tibial nerve).",
      "Pain under the 2nd MTP joint with a positive drawer test = plantar plate injury/MTP synovitis."
    ],
    pearls: ["Diabetic with burning feet in a stocking distribution = peripheral neuropathy, not a neuroma."],
    checks: [
      { q: "52F, burning pain between the 3rd and 4th toes in dress shoes, relieved by taking them off; squeezing the forefoot reproduces pain with a click. First treatment?", a: "Morton neuroma → wide low-heeled shoes + metatarsal pad (then steroid injection, then excision)." }
    ]
  },
  {
    id: "gaps5breast", system: "endo", title: "Phyllodes tumor vs fibroadenoma (and other benign-looking breast masses)", ch: "AMBOSS 'Phyllodes tumor', surgery-shelf framing",
    one: "A 'fibroadenoma' in a 40–50-year-old that is large or growing fast = phyllodes until biopsy says otherwise → core biopsy → wide local excision with ≥1 cm margins, NO axillary dissection.",
    mech: [
      "Both are fibroepithelial (stroma + ducts). In fibroadenoma the stroma is bland; in phyllodes the STROMA is overgrown and hypercellular, pushing epithelium into leaf-like ('phyllodes') clefts. Behavior ranges from benign to borderline to malignant (stromal atypia, mitoses, infiltrative borders, stromal overgrowth).",
      "Malignant phyllodes behaves like a SARCOMA: spreads hematogenously (lung, bone), rarely to lymph nodes. That's why axillary dissection isn't done.",
      "High local recurrence if margins are positive, because the leaf-like projections extend past what looks like the capsule."
    ],
    ladder: [
      { step: "Breast mass → age-appropriate imaging (US if <30; mammogram + US if ≥30) → core needle biopsy if solid", if: "Fibroadenoma on core, small, stable → observe or excise." },
      { step: "Phyllodes (or fibroepithelial lesion that's large/rapidly growing) → wide local excision with ≥1 cm margins", if: "Very large relative to breast → mastectomy. No sentinel node/axillary dissection." },
      { step: "Malignant/borderline with close margins → re-excision; consider radiation", if: "Metastatic → sarcoma-type chemotherapy, palliative." }
    ],
    traps: [
      "Fine-needle aspiration can't tell fibroadenoma from phyllodes: you need a CORE (architecture).",
      "Simple enucleation (as for a fibroadenoma) → recurrence.",
      "Treating it like carcinoma (sentinel node, tamoxifen) is wrong: it's stromal.",
      "Giant juvenile fibroadenoma (teen, rapid growth) is the young look-alike: still benign."
    ],
    pearls: ["Skin may be stretched shiny with dilated veins over a large phyllodes, but ulceration/fixation is uncommon."],
    checks: [
      { q: "45F, painless 6-cm breast mass that doubled in 3 months; core biopsy: leaf-like stromal proliferation with high cellularity. Management?", a: "Wide local excision with ≥1 cm margins; no axillary surgery." }
    ]
  },
  {
    id: "gaps5biliary", system: "hpb", title: "PBC vs PSC, ERCP vs MRCP, brushings, BUN in pancreatitis", ch: "Chat 18 Dec + AMBOSS 'Primary sclerosing cholangitis', surgery-shelf framing",
    one: "Cholestatic labs in a woman with itch → AMA → UDCA. Cholestatic labs in a man with UC → MRCP → beading → PSC → watch for three cancers. MRCP looks; ERCP looks AND fixes.",
    mech: [
      "PBC: autoimmune destruction of SMALL intrahepatic ducts (AMA against PDC-E2, granulomatous 'florid duct lesion') → cholestasis → fibrosis → cirrhosis. Women 40–60, other autoimmune disease (Sjögren, Hashimoto, CREST, celiac), pruritus, fatigue, xanthelasma, ↑ IgM, ↑ cholesterol (lipoprotein X, little CV risk).",
      "PSC: inflammation and concentric 'onion-skin' fibrosis of intra- AND extrahepatic ducts → strictures alternating with dilations (BEADING). Men 30–40, UC in ~70–80%, p-ANCA (not diagnostic). Risk: cholangiocarcinoma, gallbladder cancer, colorectal cancer, HCC.",
      "MRCP: heavily T2-weighted MRI makes still fluid bright → ducts visible without contrast or a scope. Diagnostic only, no complications, misses small/ampullary stones. ERCP: duodenoscope → cannulate the ampulla → inject contrast retrograde → sphincterotomy, stone extraction, stent, dilation, brushings. Risks: post-ERCP pancreatitis (~3–5%; rectal indomethacin prevents), bleeding, retroperitoneal duodenal perforation, cholangitis.",
      "Brush cytology: during ERCP a wire brush scrapes the stricture for cells. Specificity ~100% but sensitivity only 30–50% because cholangiocarcinoma is desmoplastic and grows under the mucosa → add FISH, cholangioscopy-guided biopsy, EUS-FNA (avoid transperitoneal FNA of a hilar mass in a transplant candidate).",
      "BUN in pancreatitis: cytokine capillary leak → third-spacing + vomiting → ↓ effective volume → prerenal azotemia (↓ GFR + ADH-driven urea reabsorption, BUN:Cr >20) + hemoconcentration (↑ Hct). BUN >20–25 or rising at 24 h = under-resuscitated and higher mortality (BISAP, Ranson)."
    ],
    ladder: [
      { step: "PBC: ↑ ALP + AMA = diagnosis (no biopsy) → UDCA", if: "Inadequate response at 12 months → obeticholic acid or fibrate. Itch → cholestyramine (4 h apart from UDCA). End stage → transplant." },
      { step: "PSC: MRCP (check IgG4) → no drug improves survival", if: "Dominant stricture → ERCP balloon dilation + brushings (± FISH) + CA 19-9. Yearly colonoscopy from diagnosis; yearly gallbladder US; any gallbladder polyp → cholecystectomy. End stage → transplant." },
      { step: "CBD stone risk HIGH (stone on US, cholangitis, bili >4 + dilated CBD) → ERCP", if: "INTERMEDIATE (abnormal LFTs, dilated duct, gallstone pancreatitis) → MRCP or EUS first (or intraop cholangiogram). LOW → lap chole only." },
      { step: "Cholangitis → fluids + antibiotics + ERCP within 24 h (emergent if septic)", if: "ERCP impossible (Roux-en-Y, hilar block) → PTC drainage." },
      { step: "Gallstone pancreatitis without cholangitis → NO ERCP; cholecystectomy same admission", if: "Persistent obstruction/cholangitis → ERCP." },
      { step: "Pancreatitis → moderate goal-directed Lactated Ringer's", if: "Targets: urine >0.5 mL/kg/h, falling BUN and Hct." }
    ],
    traps: [
      "PBC isn't diagnosed by ERCP or biopsy; AMA + ALP is enough.",
      "Obeticholic acid is second line and worsens itch.",
      "Budesonide/steroids are for autoimmune hepatitis overlap (very high ALT, ↑ IgG), not plain PBC.",
      "Negative brushing doesn't exclude cholangiocarcinoma in PSC.",
      "CA 19-9 rises with cholangitis/obstruction; useless alone.",
      "PSC continues after colectomy for UC.",
      "IgG4 cholangitis mimics PSC and responds to steroids: always check IgG4.",
      "Suspected acute cholecystitis with equivocal US → HIDA, not MRCP/ERCP."
    ],
    pearls: [
      "Both PBC and PSC → fat-soluble vitamin deficiency, osteoporosis (DEXA), steatorrhea.",
      "Post-cholecystectomy cystic duct leak → ERCP sphincterotomy/stent (lowers pressure so bile goes to the duodenum)."
    ],
    checks: [
      { q: "48F, itching, ALP 420, ALT 50, AMA positive, US normal. Next step?", a: "UDCA. No biopsy, no ERCP." },
      { q: "34M with UC and PSC: new jaundice, weight loss, new dominant hilar stricture. Next?", a: "ERCP with brushings (± FISH/cholangioscopic biopsy) + CA 19-9; stent/dilate if needed." },
      { q: "Pancreatitis: BUN 18 → 31 and Hct 44 → 47 at 24 h. Meaning?", a: "Under-resuscitated, higher-risk disease → more fluid (reassess), monitor for organ failure." }
    ]
  },
  {
    id: "gaps5eye", system: "eye", title: "Traumatic eye injuries: open globe, retrobulbar hematoma, hyphema, orbital fracture, chemical burns, lid lacerations", ch: "AMBOSS 'Traumatic eye injuries', surgery-shelf framing",
    one: "Chemical → irrigate before anything. Suspected open globe → shield, don't touch, antiemetic, antibiotics, OR. Proptosis + rock-hard eye + vision loss after trauma → lateral canthotomy NOW.",
    mech: [
      "Chemical burns: ALKALI (lye, cement, oven cleaner, airbag powder) saponifies cell membranes → penetrates deep → worse than acid. Acid coagulates surface proteins → a barrier that limits depth.",
      "Open globe (rupture or penetrating): the eye wall is breached → the risk is extrusion of contents and endophthalmitis. Signs: teardrop/peaked pupil pointing to the wound, shallow anterior chamber, 360° subconjunctival hemorrhage, positive Seidel test (fluorescein streams away from the leak), visible foreign body, low IOP.",
      "Retrobulbar hematoma = orbital compartment syndrome: bleeding behind the globe in a closed bony box → pressure squeezes the optic nerve and central retinal artery → irreversible vision loss in ~90–120 minutes. Proptosis, tense lids, ↓ vision, relative afferent pupillary defect, restricted movement, very high IOP.",
      "Hyphema: blood in the anterior chamber (layered on exam) from torn iris/ciliary body vessels → risk of rebleeding (days 2–5), raised IOP, corneal blood staining. Sickle cell trait/disease → RBCs sickle in the trabecular meshwork → severe IOP rise and optic nerve damage at lower pressures.",
      "Orbital floor (blowout) fracture: a blow from a fist or ball raises orbital pressure → the thinnest wall (floor, over the maxillary sinus) breaks → inferior rectus can be trapped (restricted UPWARD gaze, diplopia), infraorbital nerve injury (cheek/upper lip numbness), enophthalmos, orbital emphysema after nose-blowing. Entrapment can trigger the oculocardiac reflex (bradycardia, nausea, syncope), especially in children (white-eyed blowout).",
      "Eyelid lacerations: worry about those through the lid MARGIN, the medial canthus (lacrimal canaliculus), deep ones with fat showing (orbital septum breached → possible globe injury) or levator damage (ptosis)."
    ],
    ladder: [
      { step: "Chemical burn → immediate copious irrigation (saline/LR, ≥30 min, Morgan lens, topical anesthetic) BEFORE history/exam/acuity", if: "Continue until conjunctival pH 7.0–7.5 (check 5–10 min after stopping). Then sweep the fornices, exam, ophthalmology." },
      { step: "Suspected open globe → rigid eye SHIELD (no patch, no pressure), elevate head, antiemetic, analgesia, tetanus, IV antibiotics (fluoroquinolone/vancomycin + ceftazidime), NPO", if: "CT orbits (no MRI if metallic foreign body); don't remove an impaled object; don't measure IOP; emergent surgical repair." },
      { step: "Retrobulbar hematoma with ↓ vision/RAPD/high IOP → emergent bedside lateral canthotomy + inferior cantholysis", if: "Don't wait for CT. Then CT and ophthalmology." },
      { step: "Hyphema → head up 30°, shield, rest, cycloplegic, topical steroid; avoid NSAIDs/antiplatelets; check sickle status", if: "Uncontrolled IOP (especially sickle) or large/non-clearing → surgical washout." },
      { step: "Orbital floor fracture → CT orbits; no nose-blowing, ice, antibiotics if sinus involved", if: "Entrapment with oculocardiac reflex or in a child → urgent repair; persistent diplopia/enophthalmos/large defect → repair in ~2 weeks." },
      { step: "Simple lid laceration → primary repair", if: "Margin, canalicular, levator, or septum involvement → ophthalmology/oculoplastics repair (canalicular within ~48 h)." }
    ],
    traps: [
      "Chemical eye injury: the first step is ALWAYS irrigation, not visual acuity, not fluorescein, not pH testing first.",
      "Open globe: never apply pressure, a pressure patch, or tonometry.",
      "Retrobulbar hematoma: CT before canthotomy is the wrong order when vision is threatened.",
      "Upward gaze limited + cheek numbness after a punch = orbital floor fracture with inferior rectus entrapment.",
      "Sickle cell + hyphema: IOP limits are lower and carbonic anhydrase inhibitors can worsen sickling (acidosis)."
    ],
    pearls: [
      "Corneal abrasion: fluorescein uptake; topical antibiotic; no patching for contact-lens wearers (Pseudomonas → cover with a fluoroquinolone).",
      "Commotio retinae (Berlin edema): whitening of the retina after blunt trauma, usually resolves."
    ],
    checks: [
      { q: "Mechanic splashed with drain cleaner in the eye, arrives in pain. First step?", a: "Immediate copious irrigation until pH normal (alkali burn), before acuity/exam." },
      { q: "Assault victim: proptotic tense right eye, vision 20/400, RAPD, IOP 52. Next step?", a: "Emergent lateral canthotomy and cantholysis (retrobulbar hematoma), then CT." },
      { q: "Eye hit with a metal fragment while hammering: teardrop pupil, 360° subconjunctival hemorrhage. What do you do and avoid?", a: "Rigid shield, antiemetic, IV antibiotics, tetanus, CT (no MRI), OR. Avoid pressure, patching, tonometry, removing objects." }
    ]
  }
);

LOOKALIKES.push(
  {
    id: "cordFull", system: "trauma", title: "Spinal cord syndromes (all of them)",
    cols: ["Central cord", "Anterior cord", "Posterior cord", "Brown-Séquard", "Cauda equina", "Conus medullaris"],
    rows: [
      ["Classic cause", "Hyperextension, elderly spondylosis", "Flexion/burst, anterior spinal artery (AAA repair)", "B12/copper deficiency, tabes, posterior spinal artery", "Penetrating (stab)", "Central disc L4–S1, tumor, abscess", "T12–L1 fracture, tumor"],
      ["Motor", "Arms > legs", "Bilateral loss below", "Spared", "Ipsilateral loss", "Asymmetric flaccid (LMN)", "Symmetric, mixed UMN/LMN"],
      ["Pain/temp", "Variable", "Lost bilaterally", "Spared", "Contralateral loss", "Saddle/dermatomal", "Saddle"],
      ["Vibration/position", "Usually spared", "SPARED", "LOST", "Ipsilateral loss", "Dermatomal", "Saddle"],
      ["Bladder/bowel", "Sometimes", "Yes", "No", "Usually spared", "Late, retention", "EARLY"],
      ["Pain", "Burning arms", "—", "—", "—", "Severe radicular", "Mild"],
      ["Prognosis", "Best for walking", "Worst", "Variable", "Good", "Depends on time to decompression", "Poor bladder recovery"]
    ],
    sep: "Find the tract: what is lost on which side, then match the mechanism."
  },
  {
    id: "pbcPsc", system: "hpb", title: "PBC vs PSC",
    cols: ["PBC", "PSC"],
    rows: [
      ["Who", "Woman 40–60", "Man 30–40"],
      ["Association", "Sjögren, Hashimoto, CREST, celiac", "Ulcerative colitis (~75%)"],
      ["Ducts", "Small intrahepatic", "Intra + extrahepatic, beading"],
      ["Antibody", "AMA, ↑ IgM", "p-ANCA (not diagnostic)"],
      ["Diagnosis", "↑ ALP + AMA", "MRCP"],
      ["First-line", "UDCA", "None proven; ERCP for dominant stricture"],
      ["Cancer", "HCC (if cirrhotic)", "Cholangiocarcinoma, gallbladder, colon, HCC"]
    ],
    sep: "Woman + AMA = PBC → UDCA. Man + UC + beading = PSC → surveillance."
  },
  {
    id: "biliaryImaging", system: "hpb", title: "Biliary imaging: which test when",
    cols: ["US", "HIDA", "MRCP", "EUS", "ERCP", "PTC"],
    rows: [
      ["Use", "First test for everything", "Gallbladder function", "See ducts noninvasively", "Small CBD stones, pancreatic mass + FNA", "See AND fix ducts", "When ERCP can't reach"],
      ["Classic answer", "RUQ pain", "Equivocal cholecystitis; dyskinesia", "Intermediate CBD-stone risk; PSC", "Intermediate risk; tissue diagnosis", "Cholangitis; high-risk CBD stone; stricture brushings", "Roux-en-Y; hilar block"],
      ["Risk", "None", "None", "None (MRI limits)", "Low (sedation)", "Pancreatitis, bleeding, perforation", "Bleeding, bile leak"]
    ],
    sep: "Need to see → MRCP. Need to fix → ERCP. Cholangitis = ERCP."
  },
  {
    id: "breastMasses", system: "endo", title: "Benign-looking breast masses",
    cols: ["Fibroadenoma", "Phyllodes", "Simple cyst", "Fibrocystic change", "Intraductal papilloma"],
    rows: [
      ["Age", "15–35", "40–50", "35–50", "30–50", "30–50"],
      ["Feel", "Firm, rubbery, mobile, <3 cm", "Large, multinodular, grows fast", "Smooth, tender, may fluctuate", "Lumpy, cyclic tenderness", "Usually no mass"],
      ["Clue", "Stable, painless", "'Fibroadenoma' that keeps growing", "Anechoic with posterior enhancement on US", "Bilateral, premenstrual", "Bloody nipple discharge"],
      ["Management", "Observe or excise", "Wide excision ≥1 cm, no axilla", "Aspirate if symptomatic; bloody/residual → biopsy", "Reassure, NSAIDs, supportive bra", "Ductogram/US → excision of the duct"]
    ],
    sep: "Large or fast-growing fibroepithelial lesion in a 40s woman = phyllodes → wide excision."
  },
  {
    id: "tosTypes", system: "vascular", title: "Thoracic outlet syndrome: three types",
    cols: ["Neurogenic", "Venous (Paget-Schroetter)", "Arterial"],
    rows: [
      ["Share", "~95%", "~3–5%", "~1%"],
      ["Structure", "Brachial plexus lower trunk (C8–T1)", "Subclavian vein", "Subclavian artery"],
      ["Patient", "Overhead work, posture, neck trauma", "Young athlete, overhead effort", "Cervical rib"],
      ["Findings", "Ulnar-side paresthesia, hand wasting", "Swollen, blue, heavy arm", "Pale cold hand, emboli, bruit, aneurysm"],
      ["Treatment", "PT → first rib resection", "Thrombolysis + anticoagulation → rib resection", "Rib resection + arterial repair ± embolectomy"]
    ],
    sep: "Numb = nerve. Swollen/blue = vein. Pale/cold/emboli = artery (cervical rib)."
  },
  {
    id: "eyeTrauma", system: "eye", title: "Eye trauma: first move",
    cols: ["Chemical burn", "Open globe", "Retrobulbar hematoma", "Hyphema", "Orbital floor fracture"],
    rows: [
      ["Clue", "Splash; alkali worst", "Teardrop pupil, Seidel +, 360° subconjunctival hemorrhage", "Proptosis, tense eye, RAPD, ↑ IOP", "Blood layered in anterior chamber", "Can't look up, cheek numb, enophthalmos"],
      ["First move", "IRRIGATE now", "Shield, antiemetic, IV antibiotics, OR", "Lateral canthotomy now", "Head up, shield, cycloplegic, check sickle", "CT; repair if entrapment/oculocardiac reflex"],
      ["Never", "Delay for exam/acuity", "Pressure, patch, tonometry", "Wait for CT", "NSAIDs; acetazolamide in sickle", "Nose-blowing"]
    ],
    sep: "Irrigate chemical, shield the open globe, cut the hematoma."
  }
);

QUESTIONS.push(
  {
    id: "g5q1", hard: true, system: "trauma", topic: "gaps5cord",
    stem: "A 76-year-old man falls forward down stairs and strikes his forehead. He has burning pain in both arms and can barely grip, while hip flexion and knee extension are 4/5 bilaterally. Pinprick sensation is patchy below C5; vibration and position sense are intact. CT of the cervical spine shows multilevel spondylosis without fracture. Which is the most likely diagnosis?",
    options: [
      { t: "Anterior cord syndrome", why: "Flexion injury with bilateral dense paralysis of arms AND legs; not arm-predominant." },
      { t: "Central cord syndrome", why: "Correct. Hyperextension + spondylosis → central cord; medially placed arm fibers hit most." },
      { t: "Brown-Séquard syndrome", why: "Hemisection: unilateral motor/vibration loss with contralateral pain/temp loss." },
      { t: "Bilateral brachial plexus injury", why: "Wouldn't explain the leg weakness." },
      { t: "Posterior cord syndrome", why: "Would lose vibration/position with preserved strength: the opposite." }
    ],
    a: 1, takeaway: "Elderly + hyperextension + arms worse than legs = central cord."
  },
  {
    id: "g5q2", hard: true, system: "vascular", topic: "gaps5tos",
    stem: "A 20-year-old college pitcher has 2 days of right arm heaviness. The right arm is swollen and dusky with prominent veins over the shoulder and chest; radial pulses are normal. Duplex ultrasound shows occlusive thrombus in the right subclavian and axillary veins. After catheter-directed thrombolysis restores flow, venography shows extrinsic narrowing of the subclavian vein between the clavicle and first rib. Which is the most appropriate next step?",
    options: [
      { t: "Anticoagulation alone for 3 months", why: "Leaves the compression; high recurrence in active athletes." },
      { t: "First rib resection (thoracic outlet decompression) plus anticoagulation", why: "Correct. Paget-Schroetter: remove the cause after clearing the clot." },
      { t: "Subclavian vein stent", why: "The stent gets crushed between clavicle and rib; fails unless decompressed first." },
      { t: "Inferior vena cava filter", why: "Wrong territory and no indication." },
      { t: "Thrombophilia workup and lifelong warfarin", why: "This is anatomic effort thrombosis, not a primary hypercoagulable state." }
    ],
    a: 1, takeaway: "Venous TOS: thrombolysis + anticoagulation + first rib resection."
  },
  {
    id: "g5q3", hard: true, system: "periop", topic: "gaps5cvt",
    stem: "A 29-year-old woman, 9 days after cesarean delivery, has 4 days of worsening headache and then a generalized seizure. She is drowsy with bilateral papilledema and mild right arm weakness. Noncontrast CT shows a small left parasagittal intraparenchymal hemorrhage. MR venography shows absent flow in the superior sagittal sinus. Which is the most appropriate treatment in addition to an antiseizure drug?",
    options: [
      { t: "Withhold anticoagulation because of the hemorrhage", why: "The hemorrhage is venous back-pressure; anticoagulation is still indicated." },
      { t: "Therapeutic low-molecular-weight heparin", why: "Correct. Anticoagulation is first-line for CVT even with hemorrhagic infarction." },
      { t: "IV alteplase", why: "Systemic thrombolysis isn't first-line; endovascular therapy is for deterioration despite heparin." },
      { t: "Lumbar puncture and acetazolamide", why: "Treats IIH physiology; this is a clot." },
      { t: "Emergency craniotomy to evacuate the hematoma", why: "Not first-line; craniectomy only for herniation." }
    ],
    a: 1, takeaway: "CVT → anticoagulate, even when the CT shows blood."
  },
  {
    id: "g5q4", hard: true, system: "endo", topic: "gaps5breast",
    stem: "A 44-year-old woman has a painless left breast mass that has grown from 2 to 7 cm over 4 months. It's firm, lobulated and mobile, with no skin changes or axillary adenopathy. Ultrasound shows a lobulated solid mass with internal cystic spaces. Core biopsy shows a fibroepithelial lesion with hypercellular stroma forming leaf-like projections and occasional mitoses. Which is the most appropriate management?",
    options: [
      { t: "Observation with ultrasound in 6 months", why: "Rapidly growing phyllodes needs excision." },
      { t: "Enucleation of the mass", why: "Phyllodes recurs after enucleation; margins needed." },
      { t: "Wide local excision with ≥1-cm margins", why: "Correct. No axillary staging: spread is hematogenous." },
      { t: "Lumpectomy with sentinel lymph node biopsy", why: "Nodal spread is rare; sentinel node isn't indicated." },
      { t: "Neoadjuvant tamoxifen", why: "Stromal tumor; hormone therapy has no role." }
    ],
    a: 2, takeaway: "Phyllodes = wide excision with clear margins, no axilla."
  },
  {
    id: "g5q5", hard: true, system: "eye", topic: "gaps5eye",
    stem: "A 34-year-old man is punched in the left eye. One hour later the eye is proptotic and the lids are tense. Visual acuity is counting fingers, there is a left relative afferent pupillary defect, and intraocular pressure is 55 mm Hg. Extraocular movements are restricted in all directions. Which is the most appropriate next step?",
    options: [
      { t: "CT of the orbits", why: "Delaying for imaging costs vision; this is a clinical diagnosis." },
      { t: "Lateral canthotomy and inferior cantholysis", why: "Correct. Retrobulbar hematoma (orbital compartment syndrome) → decompress now." },
      { t: "IV acetazolamide and topical timolol only", why: "Adjuncts at most; they don't decompress the orbit." },
      { t: "Rigid eye shield and observation", why: "For open globe; here vision is being lost to pressure." },
      { t: "Repair of the orbital floor", why: "Fracture repair isn't the emergency." }
    ],
    a: 1, takeaway: "Proptosis + RAPD + high IOP after trauma = cut (canthotomy) before CT."
  },
  {
    id: "g5q6", hard: true, system: "eye", topic: "gaps5eye",
    stem: "A 25-year-old construction worker gets wet cement splashed into his right eye. He arrives 20 minutes later with severe pain and tearing. Which is the most appropriate initial step?",
    options: [
      { t: "Measure visual acuity", why: "Normally first in eye complaints, except chemical burns." },
      { t: "Fluorescein staining", why: "After irrigation." },
      { t: "Copious irrigation with normal saline", why: "Correct. Alkali (cement) → irrigate immediately until pH normalizes." },
      { t: "Neutralize with dilute acid drops", why: "Neutralization causes heat and further injury." },
      { t: "Patch the eye and refer to ophthalmology", why: "Delays irrigation while alkali penetrates." }
    ],
    a: 2, takeaway: "Chemical eye injury: irrigate first, ask questions later."
  },
  {
    id: "g5q7", hard: true, system: "hpb", topic: "gaps5biliary",
    stem: "A 46-year-old woman has 2 days of RUQ pain. She is afebrile with normal vital signs. Total bilirubin 2.3 mg/dL, ALP 240 U/L, ALT 160 U/L; lipase normal. Ultrasound shows gallstones and a common bile duct of 9 mm without a visible stone. Which is the most appropriate next step?",
    options: [
      { t: "ERCP with sphincterotomy", why: "For high-probability CBD stones or cholangitis; she's intermediate risk." },
      { t: "MRCP", why: "Correct. Intermediate risk (abnormal LFTs, dilated duct, no stone seen) → noninvasive duct imaging first (EUS or intraop cholangiogram also acceptable)." },
      { t: "HIDA scan", why: "Tests cystic duct patency (cholecystitis), not CBD stones." },
      { t: "Laparoscopic cholecystectomy without duct imaging", why: "Only for low-risk patients with normal LFTs and duct." },
      { t: "PTC", why: "Reserved for when ERCP fails or anatomy prevents it." }
    ],
    a: 1, takeaway: "Intermediate CBD-stone risk → MRCP/EUS; high risk or cholangitis → ERCP."
  },
  {
    id: "g5q8", hard: true, system: "ortho", topic: "gaps5foot",
    stem: "A 49-year-old woman has 6 months of burning pain in the ball of her left foot, radiating into the third and fourth toes, worse in heels and better when she removes her shoes. Squeezing the metatarsal heads together while pressing the third web space reproduces the pain with a palpable click. X-rays are normal. Which is the most appropriate initial management?",
    options: [
      { t: "Surgical excision of the nerve", why: "For refractory cases after conservative care and injection." },
      { t: "Wide toe-box, low-heeled shoes with a metatarsal pad", why: "Correct. Morton neuroma → offload the web space first." },
      { t: "MRI of the foot", why: "Clinical diagnosis; image only if uncertain." },
      { t: "Short leg cast for 6 weeks", why: "For a stress fracture." },
      { t: "Tarsal tunnel release", why: "Tibial nerve entrapment at the medial ankle; different site." }
    ],
    a: 1, takeaway: "Mulder click in the 3rd web space = Morton neuroma → shoes and pad first."
  }
);
