// Gaps from question-by-question review in chat (6–16 Dec): NBME #2 misses, UWorld singles, presentation prep.
GUIDE.push(
  {
    id: "gaps3shock", system: "periop", title: "Shock by numbers, post-op MI, TRALI vs TACO, burn sepsis", ch: "Chat misses: post-pancreatectomy shock (picked TRALI), post-gastrectomy MI (picked CT abdomen), day-6 burn shock, post-CABG tamponade",
    one: "Read the PCWP first. High PCWP + low cardiac index = the pump failed. Everything else that causes shock has a LOW wedge.",
    mech: [
      "PCWP is a stand-in for left atrial pressure. If the heart can't pump forward, blood backs up and PCWP rises → pulmonary edema (crackles). If the tank is empty (bleeding) or the vessels are wide open (sepsis), PCWP falls.",
      "Post-op MI: surgery = catecholamine surge + bleeding/anemia + hypotension → demand ischemia (type 2 MI) in a patient with coronary disease. Peaks in the first 72 h. Opioids (PCA morphine), sedation and diabetic neuropathy hide the chest pain, so it shows up as anxiety, diaphoresis, tachycardia, hypoxia or shock.",
      "TRALI: donor anti-HLA/anti-neutrophil antibodies activate recipient neutrophils in the lung → capillary leak → NONcardiogenic edema within 6 h. PCWP normal (≤18), often fever and HYPOtension. TACO: too much volume too fast for a weak heart → cardiogenic edema, PCWP HIGH, HYPERtension, responds to diuretics.",
      "Burns: days 0–2 shock = hypovolemic (capillary leak, Parkland). Day 3+ with fever or hypothermia, hypotension, tachycardia, ileus, rising glucose, falling platelets = burn wound sepsis. Burned skin loses its barrier and the patient is immunosuppressed.",
      "Tamponade after cardiac surgery: blood collects around the heart → all diastolic pressures EQUALIZE (RA ≈ RV diastolic ≈ PA diastolic ≈ PCWP), falling output, pulsus paradoxus, falling chest tube output (the tube clotted). Treatment = back to the OR (or pericardiocentesis if not post-op)."
    ],
    ladder: [
      { step: "Post-op patient: tachycardia + diaphoresis + anxiety with a benign abdomen → 12-lead ECG + troponin first", if: "Abdomen doesn't explain the vitals → think heart before chasing a leak with CT." },
      { step: "PA catheter: PCWP high + CI low → cardiogenic → ECG, troponin, echo; inotropes (dobutamine) ± norepinephrine; cath if STEMI", if: "Avoid extra fluid. Mechanical support (balloon pump) if refractory." },
      { step: "PCWP low + CI low + SVR high → hypovolemic → blood/fluids, find the bleeding", if: "Hb drop, drain output, falling CVP." },
      { step: "PCWP low + CI high + SVR low → distributive (sepsis, adrenal crisis, SIRS) → fluids, cultures, antibiotics, norepinephrine; hydrocortisone if adrenal", if: "" },
      { step: "Suspected transfusion reaction → STOP the transfusion first, then support", if: "TRALI → oxygen/ventilation, NO diuretics. TACO → diuretics + upright + oxygen." }
    ],
    traps: [
      "A transfusion in the stem doesn't make it TRALI. TRALI needs a NORMAL wedge and onset within 6 h.",
      "Bleeding history doesn't make it hemorrhage. Hemorrhage gives a LOW wedge and clear lungs.",
      "Abdominal pain after abdominal surgery can be an inferior MI. If vitals and sweating are out of proportion to a soft abdomen → ECG.",
      "Day-5+ burn with hypotension is sepsis, not under-resuscitation.",
      "PE is OBSTRUCTIVE: high CVP/JVD, clear lungs, LOW-normal wedge (left heart underfilled)."
    ],
    pearls: [
      "D-dimer is useless post-op: always elevated.",
      "Equalized diastolic pressures = tamponade. Square-root sign = constrictive pericarditis.",
      "Mixed venous O₂ (SvO₂): low in cardiogenic/hypovolemic (tissues extract more), high in septic (cells can't use it)."
    ],
    checks: [
      { q: "POD 1 after Whipple, BP 80/45, HR 118, bilateral crackles. CI 1.9, PCWP 22, SVR high. Diagnosis?", a: "Cardiogenic shock (perioperative MI until proven otherwise) → ECG, troponin, echo, inotropes." },
      { q: "2 h into a transfusion: fever, hypotension, hypoxia, bilateral infiltrates, PCWP 10. Diagnosis and treatment?", a: "TRALI → stop transfusion, oxygen/ventilatory support, no diuretics. Report to the blood bank." },
      { q: "Day 6 after a 40% TBSA burn: T 35.4°C, BP 84/50, glucose 280, platelets falling. Shock type?", a: "Septic (burn wound sepsis) → cultures, wound biopsy, broad-spectrum antibiotics, source control." }
    ]
  },
  {
    id: "gaps3peds", system: "peds", title: "Peds: supracondylar compartment syndrome, vascular rings, VACTERL & TEF", ch: "Chat misses: supracondylar fracture (picked brachial artery), 2-year-old food impaction (picked Zenker)",
    one: "Pulse present + pain climbing despite opioids = compartment syndrome. Indentation at T4 in a toddler = vascular ring. Esophageal atresia → look for the rest of VACTERL.",
    mech: [
      "Supracondylar humerus fracture (extension type, FOOSH, age 5–7): the distal fragment displaces back, the proximal spike can hit the brachial artery and median/AIN nerve. Bleeding and swelling into the tight volar forearm compartment raise pressure above capillary perfusion → muscle and nerve die while the big artery still pulses → Volkmann ischemic contracture (claw hand).",
      "Vascular ring: an abnormal aortic arch (double arch, or right arch + aberrant left subclavian + ligamentum) encircles trachea and esophagus. Esophagus → dysphagia to SOLIDS (often when solids start ~6–9 months), recurrent food impaction, poor growth. Trachea → stridor, wheeze, recurrent pneumonia; better with neck extension. Barium: POSTERIOR indentation at ~T3–T4.",
      "Pulmonary artery sling: left pulmonary artery arises from the right PA and loops between trachea and esophagus → ANTERIOR esophageal indentation + posterior tracheal indentation; often with complete tracheal rings.",
      "VACTERL: Vertebral defects, Anal atresia, Cardiac defects (VSD most common), TracheoEsophageal fistula/esophageal atresia, Renal anomalies, Limb (radial ray, thumb) defects. Diagnosis = ≥3 components. A defect of mesoderm development in the first trimester; mostly sporadic.",
      "Esophageal atresia ± TEF: the foregut fails to divide into trachea and esophagus. Fetus can't swallow amniotic fluid → polyhydramnios. Type C (proximal pouch + distal TEF) ≈ 85%: drooling, choking/coughing/cyanosis with the first feed, NG tube COILS in the chest, GAS in the stomach (air enters via the distal fistula). Pure atresia (type A): coiled tube + GASLESS abdomen. H-type (fistula without atresia): presents later with choking on feeds and recurrent pneumonia."
    ],
    ladder: [
      { step: "Supracondylar fracture with escalating pain → remove splint/cast, arm at heart level (not elevated)", if: "Clinical compartment syndrome → emergency fasciotomy + reduction and pinning. Don't wait for pressures." },
      { step: "Pulseless pink hand after reduction → close observation; pulseless WHITE (cold) hand → explore the brachial artery", if: "" },
      { step: "Suspected vascular ring → barium esophagram, then CT angiography/MRA (± bronchoscopy)", if: "Symptomatic → surgical division (double arch: divide the smaller, usually left, arch via left thoracotomy)." },
      { step: "Suspected EA/TEF → pass NG/Replogle tube; chest + abdominal X-ray", if: "Coiled tube confirms. Keep NPO, head up, continuous suction of the upper pouch, IV fluids." },
      { step: "Before EA/TEF repair → screen VACTERL: echo (also shows arch side), renal US, spine X-ray, check the anus and limbs", if: "Right arch → repair through LEFT thoracotomy instead of the usual right." },
      { step: "Repair: right extrapleural thoracotomy, ligate the fistula, primary end-to-end anastomosis", if: "Long gap (pure atresia) → gastrostomy, wait for growth, delayed anastomosis or replacement." },
      { step: "Anal atresia: wait 24 h, look for meconium on the perineum or in the urine", if: "Low (perineal fistula) → anoplasty. High (meconium in urine = rectourinary fistula) → colostomy now, PSARP later." }
    ],
    traps: [
      "A palpable radial pulse never rules out compartment syndrome. Pulselessness is late.",
      "Posterior INDENTATION (extrinsic) ≠ posterior POUCH (Zenker). Zenker = elderly, C5–C6, halitosis, regurgitated old food.",
      "Food impaction + normal mucosa = extrinsic narrowing. EoE shows mucosal rings/furrows in an atopic older child.",
      "Newborn drooling + choking on first feed + polyhydramnios = EA/TEF until the X-ray says otherwise. Don't feed again.",
      "Gas in the stomach with a coiled tube = distal fistula is present (type C). No gas = pure atresia.",
      "Find one VACTERL component → look for the others, especially the heart (determines survival and surgical approach)."
    ],
    pearls: [
      "Post-TEF repair complications: anastomotic leak, stricture (dilate), GERD (very common), tracheomalacia (barking 'TEF cough', dying spells), recurrent fistula.",
      "AIN injury = can't make the OK sign (FPL + FDP index). Radial nerve injury = wrist drop. Most nerve injuries with supracondylar fractures recover.",
      "Aberrant right subclavian (dysphagia lusoria) isn't a true ring; it can cause dysphagia in adults as the vessel stiffens with age."
    ],
    checks: [
      { q: "6-year-old, supracondylar fracture pinned, 3 h later screaming despite IV morphine, pain on passive finger extension, radial pulse 2+. Next step?", a: "Split the cast/dressing, arm at heart level → emergency forearm fasciotomy." },
      { q: "Newborn, polyhydramnios, frothy drooling, cyanosis with first feed. X-ray: NG tube coiled in the upper chest, gas in the bowel. Type, and what must you check before surgery?", a: "EA with distal TEF (type C). Echo (cardiac defect + arch side), renal US, spine, anus, limbs = VACTERL screen." },
      { q: "18-month-old with stridor improved by neck extension, recurrent pneumonia, and choking on solids. Barium: posterior esophageal indentation at T4. Definitive test and treatment?", a: "CT angiography/MRA → surgical division of the vascular ring." }
    ]
  },
  {
    id: "gaps3gi", system: "lgi", title: "Bowel after surgery & radiation: SIBO, bile acids, radiation proctitis, splenic rupture", ch: "Chat misses: post-ileocecal resection diarrhea (picked duodenal biopsy), radiation proctitis, CLL + apixaban shock, IBD workup (picked calprotectin)",
    one: "Lost the ileocecal valve + bloating = SIBO → breath test. Radiation >3 months ago + telangiectasias = endarteritis → fibrosis. Big spleen + anticoagulant + left pain + shock = splenic rupture → OR.",
    mech: [
      "SIBO: the ileocecal valve keeps colonic bacteria out of the small bowel. Resect it (or have stasis: blind loop, strictures, diabetes, scleroderma, PPIs) → bacteria ferment carbohydrates (gas, bloating), deconjugate bile acids (fat malabsorption, diarrhea) and eat B12 (deficiency; folate often HIGH because bacteria make it).",
      "Terminal ileum resection <100 cm: bile acids escape into the colon → colonic water secretion → watery bile acid diarrhea → cholestyramine. >100 cm: the liver can't keep up, the bile acid pool drains, micelles fail → steatorrhea → low-fat diet/MCT; cholestyramine makes it worse.",
      "TI loss also → B12 deficiency, cholesterol gallstones (less bile acid), calcium oxalate kidney stones (fat binds calcium → free oxalate absorbed in colon).",
      "Chronic radiation proctitis (>3 months, often 6–18 months, after prostate/cervical radiation): obliterative endarteritis → chronic ischemia → pale mucosa, submucosal FIBROSIS, fragile neovessels (telangiectasias). Stiff noncompliant rectum → straining, urgency, leakage, stricture; telangiectasias bleed → anemia. Progressive.",
      "Atraumatic splenic rupture: an infiltrated/enlarged spleen (CLL, lymphoma, mono, malaria, myelofibrosis) has a stretched, fragile capsule; exertion or minor strain tears it; anticoagulants turn a tear into hemorrhage. Left upper quadrant pain, Kehr sign (left shoulder), syncope, shock.",
      "Suspected IBD (chronic diarrhea ± blood, extraintestinal signs like erythema nodosum, uveitis, arthritis) is diagnosed by colonoscopy with ileal intubation and biopsy. Calprotectin only says 'inflammation vs functional'; it doesn't diagnose."
    ],
    ladder: [
      { step: "Chronic diarrhea + bloating after ileocecal resection, infections/celiac/thyroid excluded → glucose or lactulose hydrogen breath test", if: "Positive → rifaximin; treat the cause; check B12." },
      { step: "Watery diarrhea after short TI resection → trial of cholestyramine", if: "Steatorrhea after long resection → low-fat diet + MCT, not cholestyramine." },
      { step: "Chronic radiation proctitis with bleeding → argon plasma coagulation (endoscopic)", if: "Alternatives: topical formalin, sucralfate enemas, hyperbaric oxygen. Stricture/fistula/refractory → diversion." },
      { step: "Splenomegaly + anticoagulant + shock → massive transfusion, reverse the anticoagulant (andexanet alfa or 4-factor PCC for factor Xa inhibitors), FAST", if: "Unstable → OR splenectomy. Stable → CT; angioembolization only if stable." },
      { step: "Suspected IBD → colonoscopy with biopsies (and ileal intubation)", if: "Then small-bowel imaging (CT/MR enterography) for Crohn extent." }
    ],
    traps: [
      "Negative anti-tTG → don't scope for celiac. Biopsy is to confirm a positive serology.",
      "PPI 'trial' for bloating/diarrhea is wrong. PPIs cause SIBO.",
      "Chronic radiation injury is vascular/fibrotic, not 'chronic inflammation' (that answer belongs to IBD or acute radiation injury).",
      "Avoid biopsying the anterior rectal wall after prostate radiation: fistula risk.",
      "INR/PTT don't reflect apixaban/rivaroxaban. A normal INR doesn't mean no anticoagulant effect.",
      "The first Hb in acute bleeding underestimates the loss (no hemodilution yet)."
    ],
    pearls: [
      "SIBO labs: low B12 + normal/high folate.",
      "Splenectomy → vaccinate against encapsulated organisms (≥14 days after an emergency splenectomy).",
      "Crohn + erythema nodosum: EN tracks bowel activity; pyoderma gangrenosum can be independent."
    ],
    checks: [
      { q: "5 years after right hemicolectomy: bloating, watery diarrhea, low B12, high folate, negative stool studies and anti-tTG. Next step?", a: "Carbohydrate (glucose/lactulose) breath test for SIBO → rifaximin." },
      { q: "70M, prostate radiation 2 years ago, rectal bleeding and anemia; colonoscopy shows pale rectal mucosa with telangiectasias. Mechanism and first treatment?", a: "Obliterative endarteritis → ischemia and fibrosis (chronic radiation proctitis). Argon plasma coagulation." },
      { q: "CLL on apixaban, sudden LUQ pain after exercise, syncope, BP 78/50, Hb 10.8 → 8.4. Next steps?", a: "Resuscitate (MTP), reverse with andexanet alfa or 4F-PCC, FAST → emergency splenectomy." }
    ]
  },
  {
    id: "gaps3eye", system: "eye", title: "Eye & optic disc: glaucoma, papilledema/IIH, cataract vs AMD", ch: "Chat misses: IIH (picked IV methylprednisolone, wondered about glaucoma), cataract (picked AMD), POAG with asthma",
    one: "A CUPPED disc = intraocular pressure (glaucoma). A SWOLLEN disc = intracranial pressure (papilledema). Steroids for the optic nerve = optic neuritis or GCA only.",
    mech: [
      "POAG: aqueous outflow through the trabecular meshwork slowly fails → IOP rises → retinal ganglion cell axons die at the disc → rim thins, cup enlarges (cup:disc >0.5 or asymmetry), PERIPHERAL field loss first. Silent and irreversible.",
      "Acute angle closure: a shallow anterior chamber (hyperopia, older, Asian) + pupil dilation (dim light, mydriatic drops, anticholinergics) → iris bunches into the angle → outflow blocked → IOP spikes: painful red eye, halos, headache, N/V, fixed mid-dilated pupil, hazy cornea, rock-hard globe.",
      "Papilledema: raised ICP is transmitted along the optic nerve sheath → axoplasmic flow stasis → BILATERAL disc swelling. Causes: mass, hydrocephalus, venous sinus thrombosis, IIH.",
      "IIH (pseudotumor cerebri): young obese woman (also vitamin A, tetracyclines, OCPs) + headache + transient visual obscurations + pulsatile tinnitus ± CN VI palsy + papilledema, normal imaging. LP: opening pressure >25 cm H₂O, normal CSF. Main risk = permanent vision loss.",
      "Cataract: lens opacity → gradual painless blur, glare/halos at night, faded colors, 'second sight' (myopic shift); loss of red reflex. AMD: macular degeneration → CENTRAL vision loss and DISTORTION (metamorphopsia, Amsler grid), drusen; wet AMD = sudden worsening from neovascularization."
    ],
    ladder: [
      { step: "POAG → prostaglandin analog (latanoprost: ↑ uveoscleral outflow), once nightly", if: "Add β-blocker (timolol, avoid in asthma/COPD/bradycardia), α2-agonist (brimonidine), topical CAI → laser trabeculoplasty → trabeculectomy/tube." },
      { step: "Acute angle closure → topical timolol + pilocarpine + apraclonidine, IV/oral acetazolamide (± mannitol)", if: "Then laser peripheral iridotomy (both eyes)." },
      { step: "Bilateral papilledema → CT/MRI (and MRV) to exclude mass and venous thrombosis → LP with opening pressure", if: "IIH → weight loss + acetazolamide; vision threatened → optic nerve sheath fenestration or CSF shunt." },
      { step: "Cataract affecting function → phacoemulsification + intraocular lens", if: "" },
      { step: "Wet AMD → intravitreal anti-VEGF; dry AMD → AREDS vitamins, stop smoking", if: "" }
    ],
    traps: [
      "IIH: IV steroids are wrong (and weight gain/fluid retention worsen it). Steroids = optic neuritis (unilateral, painful eye movement, young woman, MS) or GCA (>50, jaw claudication, high ESR).",
      "Glaucoma never causes a swollen disc or weeks of headache. Bilateral disc swelling = ICP.",
      "OCT measures the nerve fiber layer: useful for glaucoma follow-up, not for diagnosing raised ICP.",
      "Atropine/mydriatics can precipitate angle closure. They have no role in glaucoma.",
      "Oral acetazolamide is acute/short-term for glaucoma (side effects: paresthesias, metabolic acidosis, kidney stones, hypokalemia).",
      "Gradual painless blur + glare + lost red reflex = cataract, even in an old patient where AMD is the reflex answer. Distortion/central scotoma = AMD."
    ],
    pearls: [
      "Latanoprost side effects: permanent iris darkening, longer lashes, periorbital fat atrophy.",
      "Pilocarpine works in angle closure by constricting the pupil and pulling the iris out of the angle.",
      "Ocular hypertension (high IOP, normal disc and fields) → can observe or treat; disc damage = treat."
    ],
    checks: [
      { q: "65M with asthma, IOP 28, cup:disc asymmetry, no symptoms. First drug?", a: "Latanoprost (prostaglandin analog). Avoid timolol (bronchospasm)." },
      { q: "22F, BMI 36, headache 4 weeks, transient vision loss on standing, bilateral papilledema, normal CT. Next step?", a: "LP with opening pressure (after MRI/MRV if available) → acetazolamide + weight loss." },
      { q: "Farsighted 62F gets a painful red eye with halos and vomiting after dilated fundoscopy. Definitive treatment?", a: "Laser peripheral iridotomy after medical IOP lowering." }
    ]
  },
  {
    id: "gaps3misc", system: "trauma", title: "Spine, trauma coagulopathy & the rest: mets, whole-spine CT, CMV, desmopressin, parotids, shunts", ch: "Chat questions 5–16 Dec + presentation prep (trauma labs)",
    one: "Cancer history + back pain worse at night = metastasis. One spine fracture → CT the whole spine. Isolated PT rise after trauma = early coagulopathy; the missing number is fibrinogen.",
    mech: [
      "Vertebral mets: lung, breast, prostate, kidney, thyroid → vertebral body via the valveless Batson venous plexus. Periosteal stretch → pain at night and at rest, focal midline tenderness. A negative PET a year ago doesn't exclude them.",
      "Noncontiguous spinal fractures occur in ~10–15%: the painful fracture distracts from the second. C-spine fractures with subluxation, transverse foramen involvement or C1–C3 risk VERTEBRAL artery injury (blunt cerebrovascular injury) → posterior stroke. Cervical roots exit ABOVE the same-numbered vertebra: C5–C6 facet → C6 root (wrist extension, thumb).",
      "Trauma coagulopathy: tissue injury + shock → thrombomodulin → activated protein C → inactivates Va/VIIIa and consumes PAI-1 (hyperfibrinolysis). Then iatrogenic: red cells have no factors (dilution), citrate chelates calcium, acidosis and hypothermia slow every enzyme = lethal triad (+ hypocalcemia = lethal diamond). PT rises first (factor VII, shortest half-life). Fibrinogen is the first factor to fall to a critical level. Labs run at 37°C, so they underestimate the patient's real coagulopathy → ROTEM/TEG.",
      "CMV after solid organ transplant: months 1–6, highest risk in lung transplant and D+/R−. Fever, leukopenia, interstitial pneumonitis, colitis, hepatitis. TMP-SMX prophylaxis covers PCP, NOT CMV.",
      "Desmopressin = V2 agonist → aquaporin-2 → free water retention → euvolemic hyponatremia (headache, nausea, restlessness → seizures). In vWD type 1 it releases vWF/VIII from Weibel-Palade bodies.",
      "Sialadenosis: bilateral, painless, non-inflammatory parotid enlargement from autonomic dysfunction of the gland → zymogen granule buildup and acinar hypertrophy. Alcohol, bulimia, diabetes, cirrhosis, malnutrition.",
      "Shunts: R→L = venous blood skips the lungs → hypoxemia that barely improves with 100% O₂, ↑ A-a gradient (intrapulmonary: atelectasis, pneumonia, ARDS, AVM/HHT, hepatopulmonary; cardiac: 5 Ts, Eisenmenger). L→R (VSD > ASD > PDA) = lungs overloaded, no cyanosis until Eisenmenger reversal. Dead space (PE) = ventilated, not perfused."
    ],
    ladder: [
      { step: "Cancer history + red-flag back pain, neuro intact → MRI whole spine with and without contrast (urgent)", if: "Neuro deficit/retention → IV dexamethasone FIRST, then emergent MRI → decompression and/or radiation." },
      { step: "Any spinal fracture → CT of the entire spine", if: "Root/cord signs → MRI. High-risk C-spine pattern → CT angiography of the neck (not carotid duplex)." },
      { step: "Major hemorrhage → MTP 1:1:1, TXA within 3 h, calcium, fibrinogen if <1.5 g/L (cryo/concentrate), warm, stop the bleeding", if: "Don't wait for PT/INR to give plasma." },
      { step: "Transplant month 1–6 + fever + interstitial infiltrates on TMP-SMX → CMV PCR blood, BAL → IV ganciclovir", if: "Resistant → foscarnet. Watch marrow (ganciclovir + mycophenolate)." },
      { step: "On desmopressin with new headache/nausea/confusion → serum Na", if: "Mild → stop drug, restrict water. Severe (seizure) → 3% saline bolus. Correct ≤8–10 mEq/L per 24 h (high ODS risk when the drug wears off)." },
      { step: "Post-op hypoxia that doesn't correct with O₂ (shunt) → recruitment: incentive spirometry, CPAP/PEEP", if: "ARDS → low tidal volume 6 mL/kg IBW, PEEP, prone." }
    ],
    traps: [
      "Night pain/rest pain + cancer history isn't a strain or disc. Compression fracture is the best distractor (point tenderness) but is sudden and in an osteoporotic patient.",
      "Nerve conduction studies are useless acutely (changes take ~3 weeks).",
      "Carotid ultrasound for a C-spine fracture = wrong vessel and wrong test (vertebral artery → CTA).",
      "Post-transplant pneumonia on TMP-SMX → CMV, not PCP. CF can't recur in donor lungs. Chronic rejection (bronchiolitis obliterans) = >1 year, obstructive, afebrile.",
      "Plasma desmopressin level is never the answer; the sodium is.",
      "Bilateral + painless parotids = sialadenosis (alcohol/bulimia). Painful = mumps or bacterial parotitis. Unilateral mass = pleomorphic adenoma. Sjögren = DRY mouth.",
      "Shunt doesn't fix with oxygen; it needs PEEP. Sudden ↓ ETCO₂ intra-op = dead space (PE/air embolus)."
    ],
    pearls: [
      "Post-transplant infection timeline: <1 month nosocomial; 1–6 months opportunistic (CMV, PCP, fungi); >6 months community + late CMV + PTLD (EBV).",
      "Confused, hypothermic alcohol user: thiamine before glucose.",
      "Anion gap check on trauma labs: Na − (Cl + HCO₃). Raised gap = lactate; high chloride = saline."
    ],
    checks: [
      { q: "Lung cancer resected a year ago; now back pain at night, 4/5 leg weakness, retention. First action?", a: "IV dexamethasone, then emergent MRI whole spine → surgery/radiation." },
      { q: "C5 lamina fracture with C5–C6 facet subluxation, C6 radiculopathy. Which other studies?", a: "CT thoracic and lumbar spine (noncontiguous fractures); CTA neck for vertebral artery injury." },
      { q: "Trauma patient after 5 units of red cells: PT 14.8, APTT normal, Ca 2.18, HCO₃ 11. What's missing and what do you give?", a: "Fibrinogen level (replace if <1.5 g/L). Plasma and platelets with red cells (1:1:1), TXA, calcium, warming." }
    ]
  }
);

LOOKALIKES.push(
  {
    id: "shockpa", system: "periop", title: "Shock on the PA catheter",
    cols: ["Cardiogenic", "Hypovolemic", "Obstructive (PE/tamponade)", "Distributive (sepsis/adrenal/SIRS)"],
    rows: [
      ["PCWP", "HIGH", "Low", "Low-normal (PE); equalized (tamponade)", "Low"],
      ["Cardiac index", "Low", "Low", "Low", "High (early)"],
      ["SVR", "High", "High", "High", "LOW"],
      ["CVP", "High", "Low", "HIGH", "Low"],
      ["Lungs", "Crackles", "Clear", "Clear (PE)", "Clear unless ARDS"]
    ],
    sep: "Read the wedge first. High wedge = the pump. Low SVR = distributive."
  },
  {
    id: "traliTaco", system: "periop", title: "TRALI vs TACO vs cardiogenic edema",
    cols: ["TRALI", "TACO", "Cardiogenic (MI)"],
    rows: [
      ["Mechanism", "Donor antibodies → neutrophil capillary leak", "Too much volume, weak heart", "Pump failure"],
      ["Timing", "Within 6 h of transfusion", "During/within hours", "Any time (post-op day 1–3)"],
      ["BP", "LOW", "HIGH", "Low"],
      ["PCWP", "Normal (≤18)", "High", "High"],
      ["Fever", "Often", "No", "No"],
      ["Treatment", "Stop, O₂/ventilate, NO diuretics", "Stop, diuretics, sit up", "ECG/troponin, inotropes"]
    ],
    sep: "Hypotension + normal wedge = TRALI. Hypertension + high wedge = TACO."
  },
  {
    id: "disc", system: "eye", title: "Cupped disc vs swollen disc",
    cols: ["Glaucoma (cupping)", "Papilledema (swelling)", "Optic neuritis"],
    rows: [
      ["Disc", "Rim thins, cup enlarges", "Bilateral swelling, blurred margins", "Normal or mildly swollen, one eye"],
      ["Pressure", "Intraocular", "Intracranial", "Neither (demyelination)"],
      ["Symptoms", "Silent peripheral loss / painful red eye", "Headache, transient obscurations, pulsatile tinnitus", "Painful eye movement, central loss, color desaturation"],
      ["Treatment", "Latanoprost / iridotomy", "Image → LP → acetazolamide (IIH)", "IV methylprednisolone; MRI for MS"]
    ],
    sep: "Cupped = eye pressure. Swollen both sides = brain pressure. Steroids only for neuritis/GCA."
  },
  {
    id: "tiResection", system: "lgi", title: "Diarrhea after ileal/ileocecal resection",
    cols: ["SIBO", "Bile acid diarrhea", "Fat malabsorption"],
    rows: [
      ["Setup", "Ileocecal valve lost, stasis", "TI resection <100 cm", "TI resection >100 cm"],
      ["Clue", "Bloating, low B12, high folate", "Watery, no bloating", "Steatorrhea, weight loss"],
      ["Test", "Glucose/lactulose breath test", "Trial of cholestyramine (or SeHCAT)", "Fecal fat"],
      ["Treatment", "Rifaximin", "Cholestyramine", "Low-fat diet + MCT (cholestyramine worsens)"]
    ],
    sep: "Bloating + lost valve = SIBO. Short TI loss = bile acids. Long TI loss = fat."
  },
  {
    id: "radproctitis", system: "lgi", title: "Acute vs chronic radiation proctitis",
    cols: ["Acute", "Chronic"],
    rows: [
      ["Timing", "During or <3 months after", ">3 months (often 6–18), can be years"],
      ["Mechanism", "Direct mucosal injury, inflammation", "Obliterative endarteritis → ischemia → fibrosis"],
      ["Scope", "Erythema, edema, friability", "Pallor + telangiectasias + bleeding"],
      ["Symptoms", "Diarrhea, tenesmus, mucus", "Bleeding/anemia, stricture, constipation, leakage, fistula"],
      ["Course/treatment", "Self-limited; supportive", "Progressive; argon plasma coagulation, formalin, HBO"]
    ],
    sep: "Telangiectasias + >3 months = chronic = vascular/fibrotic, not inflammatory."
  },
  {
    id: "parotid", system: "chest", title: "Parotid swelling",
    cols: ["Sialadenosis", "Mumps", "Bacterial parotitis", "Pleomorphic adenoma", "Sjögren"],
    rows: [
      ["Side", "Bilateral", "Bilateral (often)", "Unilateral", "Unilateral", "Bilateral"],
      ["Pain", "Painless", "Painful", "Painful, pus from Stensen duct", "Painless", "Mild"],
      ["Setting", "Alcohol, bulimia, diabetes", "Unvaccinated, fever, orchitis", "Dehydrated elderly/post-op, S. aureus", "Slow-growing mobile mass", "Woman, dry eyes + DRY mouth"]
    ],
    sep: "Bilateral + painless + moist mouth = sialadenosis."
  }
);

QUESTIONS.push(
  {
    id: "g3q1", hard: true, system: "periop", topic: "gaps3shock",
    stem: "A 66-year-old man with diabetes and a coronary stent is on postoperative day 2 after a sigmoid colectomy. He's on PCA morphine and subcutaneous heparin. He becomes restless and sweaty. Temperature 37.3°C, pulse 116/min, BP 150/92 mm Hg, SpO₂ 94% on room air. The abdomen is soft with an intact incision. Hemoglobin is 10.9 g/dL (11.2 yesterday); leukocytes 8,900/mm³. Which of the following is the most appropriate next step?",
    options: [
      { t: "CT of the abdomen and pelvis with contrast", why: "A leak shows up later (days 5–7) with fever, leukocytosis and peritonitis. His abdomen is benign." },
      { t: "12-lead ECG and troponin", why: "Correct. Sympathetic signs out of proportion to a benign abdomen in a high-risk patient = post-op MI until proven otherwise; opioids hide the chest pain." },
      { t: "D-dimer", why: "Always elevated after surgery; useless here." },
      { t: "Increase the PCA dose", why: "Treats a symptom and further masks ischemia." },
      { t: "Transfuse 1 unit of packed red cells", why: "Hb is stable and above threshold." }
    ],
    a: 1, takeaway: "Post-op tachycardia + diaphoresis + anxiety with a soft abdomen → ECG and troponin before imaging the belly."
  },
  {
    id: "g3q2", hard: true, system: "periop", topic: "gaps3shock",
    stem: "Ten hours after a hepatectomy complicated by bleeding (6 units of red cells, 2 L saline), a 59-year-old woman becomes hypoxic. BP 84/46 mm Hg, pulse 118/min. There are bilateral crackles. Pulmonary artery catheter: cardiac index 1.8 L/min/m², PCWP 23 mm Hg, SVR elevated. Hemoglobin is unchanged from the immediate postoperative value. Which is the most likely cause?",
    options: [
      { t: "Transfusion-related acute lung injury", why: "TRALI is noncardiogenic: PCWP normal. This wedge is 23." },
      { t: "Ongoing intra-abdominal hemorrhage", why: "Hypovolemia gives a LOW wedge and clear lungs; Hb is stable." },
      { t: "Myocardial infarction", why: "Correct. Low CI + high PCWP + high SVR = cardiogenic shock; post-op MI after hemorrhage and hypotension." },
      { t: "Septic shock", why: "Distributive: low SVR, low wedge, high CI early." },
      { t: "Pulmonary embolism", why: "Obstructive: high CVP, low-normal wedge, usually clear lungs." }
    ],
    a: 2, takeaway: "Read the wedge first: high wedge + low CI = cardiogenic, even if a transfusion is in the stem."
  },
  {
    id: "g3q3", hard: true, system: "peds", topic: "gaps3peds",
    stem: "A newborn delivered at 37 weeks after a pregnancy complicated by polyhydramnios has excessive frothy oral secretions and becomes cyanotic and coughs during his first feed. An orogastric tube can't be advanced beyond 10 cm. Radiograph shows the tube coiled in the upper thorax and gas throughout the stomach and bowel. Before surgical repair, which of the following studies is most important?",
    options: [
      { t: "Contrast study of the upper pouch with barium", why: "Risks aspiration; the coiled tube already confirms atresia." },
      { t: "Echocardiography", why: "Correct. Cardiac defects are the commonest VACTERL association, drive survival, and a right-sided arch changes the side of the thoracotomy." },
      { t: "Sweat chloride test", why: "Meconium ileus/CF isn't suggested." },
      { t: "Upper GI series with small-bowel follow-through", why: "For malrotation (bilious vomiting); not indicated." },
      { t: "Bronchoscopy to locate an H-type fistula", why: "This is type C (gas in the stomach = distal fistula), not H-type." }
    ],
    a: 1, takeaway: "Esophageal atresia → screen VACTERL before surgery, echo first (heart + arch side)."
  },
  {
    id: "g3q4", hard: true, system: "lgi", topic: "gaps3gi",
    stem: "A 51-year-old man had an ileocecal resection for a carcinoid tumor 3 years ago. He has 4 months of bloating, flatulence and loose stools. Stool studies, TSH and anti-tissue transglutaminase IgA (with normal total IgA) are normal. Hemoglobin 11.9 g/dL with MCV 104 fL; vitamin B12 is low and folate is elevated. Which of the following is the most appropriate next step?",
    options: [
      { t: "Upper endoscopy with duodenal biopsies", why: "Celiac serology is negative with normal IgA; biopsy isn't indicated." },
      { t: "Trial of cholestyramine", why: "Bile acid diarrhea is watery without prominent bloating; low B12 + high folate points to bacteria." },
      { t: "Glucose hydrogen breath test", why: "Correct. Loss of the ileocecal valve + bloating + low B12/high folate = SIBO." },
      { t: "Fecal elastase", why: "Pancreatic insufficiency: steatorrhea, weight loss, chronic pancreatitis." },
      { t: "Serum chromogranin A and 24-h urine 5-HIAA", why: "Carcinoid recurrence would cause flushing/secretory diarrhea, not this nutrient pattern." }
    ],
    a: 2, takeaway: "Lost ileocecal valve + bloating + low B12 with high folate → breath test for SIBO."
  },
  {
    id: "g3q5", hard: true, system: "lgi", topic: "gaps3gi",
    stem: "A 64-year-old woman with CLL takes rivaroxaban for atrial fibrillation. While lifting her grandchild she develops sudden left upper quadrant pain radiating to the left shoulder and faints. BP 82/50 mm Hg, pulse 124/min. The abdomen is diffusely tender. Hemoglobin 9.1 g/dL (11.6 last month); INR 1.2. FAST shows free fluid in the left upper quadrant and pelvis. After starting massive transfusion and giving andexanet alfa, which is the most appropriate next step?",
    options: [
      { t: "CT of the abdomen with contrast", why: "Only for a stable patient." },
      { t: "Splenic artery angioembolization", why: "An option for stable patients; she's in shock." },
      { t: "Emergency laparotomy and splenectomy", why: "Correct. Atraumatic splenic rupture with hemorrhagic shock → OR." },
      { t: "Repeat hemoglobin in 6 hours", why: "She's unstable; waiting kills." },
      { t: "Diagnostic peritoneal lavage", why: "FAST is already positive in an unstable patient." }
    ],
    a: 2, takeaway: "Big spleen + anticoagulant + left pain + shock = splenic rupture. Unstable → OR, not CT."
  },
  {
    id: "g3q6", hard: true, system: "eye", topic: "gaps3eye",
    stem: "A 24-year-old woman (BMI 37) has 5 weeks of daily headache, worse lying down, and brief episodes of vision going grey when she stands. She hears a whooshing sound in her ears. She takes doxycycline for acne. Fundoscopy shows bilateral optic disc swelling; there is a left abducens palsy. MRI and MR venography are normal. Which is the most appropriate next step?",
    options: [
      { t: "IV methylprednisolone", why: "For optic neuritis (unilateral, painful eye movement). Steroids can worsen IIH." },
      { t: "Lumbar puncture with opening pressure", why: "Correct. Confirms IIH (opening pressure >25 cm H₂O, normal CSF) after imaging excludes mass and sinus thrombosis." },
      { t: "Start latanoprost eye drops", why: "Glaucoma treatment. Glaucoma cups the disc; it doesn't swell it." },
      { t: "Visual evoked potentials", why: "A demyelination test." },
      { t: "Optical coherence tomography", why: "Documents nerve fiber swelling but doesn't diagnose raised ICP." }
    ],
    a: 1, takeaway: "Bilateral papilledema + normal imaging in a young obese woman (tetracycline!) → LP → stop the drug, acetazolamide, weight loss."
  },
  {
    id: "g3q7", hard: true, system: "trauma", topic: "gaps3misc",
    stem: "A 33-year-old man is ejected from a car. He's alert. CT of the cervical spine shows a fracture through the right C4 transverse foramen with C4–C5 subluxation. Neurologic examination is normal. Thoracic and lumbar CT are negative. Which of the following should be obtained next?",
    options: [
      { t: "Carotid duplex ultrasound", why: "Wrong vessel and wrong test: the vertebral artery runs through the transverse foramen." },
      { t: "CT angiography of the neck", why: "Correct. Transverse foramen fracture/subluxation = high risk of blunt vertebral artery injury → posterior circulation stroke." },
      { t: "Nerve conduction studies", why: "Neuro exam is normal, and NCS changes take weeks." },
      { t: "Flexion-extension radiographs", why: "Contraindicated with a known unstable fracture." },
      { t: "Barium esophagram", why: "No signs of esophageal injury; and water-soluble contrast would come first." }
    ],
    a: 1, takeaway: "C-spine fracture into the transverse foramen, subluxation, or C1–C3 → CTA neck."
  },
  {
    id: "g3q8", hard: true, system: "periop", topic: "gaps3misc",
    stem: "Ten weeks after a kidney transplant from a CMV-seropositive donor into a seronegative recipient, a 41-year-old man has fever, malaise and diarrhea. He takes tacrolimus, mycophenolate, prednisone and trimethoprim-sulfamethoxazole; valganciclovir was stopped early because of leukopenia. Leukocytes 2,800/mm³; ALT mildly elevated. Colonoscopy shows shallow ulcers; biopsy shows enlarged cells with intranuclear inclusions. Which is the most appropriate treatment?",
    options: [
      { t: "IV ganciclovir and reduce immunosuppression", why: "Correct. CMV colitis (owl's-eye inclusions), D+/R−, month 1–6, prophylaxis stopped." },
      { t: "Oral vancomycin", why: "For C. difficile; biopsy shows viral inclusions." },
      { t: "Increase prednisone for rejection", why: "Rejection of a kidney doesn't cause colitis with inclusions; more immunosuppression worsens CMV." },
      { t: "High-dose TMP-SMX", why: "PCP treatment; he's already on prophylaxis and this isn't PCP." },
      { t: "Acyclovir", why: "CMV lacks the thymidine kinase acyclovir needs; use ganciclovir." }
    ],
    a: 0, takeaway: "Transplant month 1–6, D+/R−, leukopenia + organ involvement → CMV → IV ganciclovir (foscarnet if resistant)."
  },
  {
    id: "g3q9", hard: true, system: "periop", topic: "gaps3misc",
    stem: "A 38-year-old woman with type 1 von Willebrand disease uses intranasal desmopressin during menses and was told to drink plenty of fluids. On day 3 she has a generalized seizure. BP 124/78, mucous membranes moist, no edema. Serum sodium 116 mEq/L. Which is the most appropriate initial treatment?",
    options: [
      { t: "Fluid restriction alone", why: "For mild/asymptomatic hyponatremia. A seizure is severe." },
      { t: "3% hypertonic saline bolus", why: "Correct. Severe symptoms → 100 mL 3% saline, repeat as needed to raise Na 4–6 mEq/L; stop desmopressin; cap correction ≤8–10 in 24 h." },
      { t: "Normal saline infusion", why: "In free-water excess, isotonic saline barely raises Na and can worsen it." },
      { t: "Tolvaptan", why: "Not for acute severe symptomatic hyponatremia; also she's on a V2 agonist." },
      { t: "Plasma desmopressin level", why: "Not a clinical test; treat the sodium." }
    ],
    a: 1, takeaway: "Desmopressin → euvolemic hyponatremia. Seizure → 3% saline bolus; watch overcorrection when the drug wears off (ODS)."
  },
  {
    id: "g3q10", hard: true, system: "lgi", topic: "gaps3gi",
    stem: "A 71-year-old man had external beam radiation for prostate cancer 2 years ago. He now has rectal urgency, straining, small-volume leakage and intermittent bright red bleeding. Hemoglobin 10.2 g/dL. Colonoscopy shows pale rectal mucosa with multiple telangiectasias that bleed on contact; the rest of the colon is normal. Which is the most appropriate treatment for the bleeding?",
    options: [
      { t: "Mesalamine suppositories", why: "For ulcerative proctitis (inflammatory). This is ischemic/fibrotic injury." },
      { t: "Argon plasma coagulation", why: "Correct. First-line endoscopic treatment of bleeding telangiectasias in chronic radiation proctitis." },
      { t: "Abdominoperineal resection", why: "Far too invasive for bleeding; diversion only for refractory disease, stricture or fistula." },
      { t: "Hydrocortisone enemas", why: "Steroids target inflammation; chronic radiation injury isn't inflammatory." },
      { t: "Deep biopsies of the anterior rectal wall to exclude recurrence", why: "Risks a rectourethral/rectoprostatic fistula after prostate radiation." }
    ],
    a: 1, takeaway: "Chronic radiation proctitis = endarteritis → fibrosis + telangiectasias. Bleeding → argon plasma coagulation."
  }
);
