// Form 8 misses not covered elsewhere (13 Dec): Q7, 8, 13, 22, 23, 24.
GUIDE.push(
  {
    id: "gaps4", system: "lgi", title: "Form 8 misses: embolus vs thrombosis, Crohn vs IBS, polyposis, UC surveillance, frostbite, BCC margins", ch: "Surgery Form 8: Q7, 8, 13, 22, 23, 24 (Q8 and Q23 marked SURE)",
    one: "Absent FEMORAL pulse + new AF = embolus, not SFA thrombosis. Fistula + weight loss + occult blood is never IBS. UC 8+ years = scope now. Frostbite: rewarm, then wait.",
    mech: [
      "Embolus vs thrombosis: an embolus (AF, recent MI) lodges at a BIFURCATION (common femoral is the commonest site), arrives suddenly into a limb with no collaterals → severe pain, pale cold limb, normal pulses on the other side. Thrombosis forms on an existing plaque in a patient with claudication; collaterals have grown, so it's less dramatic, and the other leg usually has poor pulses too. The level of the pulse loss localizes it: absent femoral pulse = occlusion at or above the common femoral, so an SFA thrombosis can't explain it.",
      "Crohn vs IBS: IBS is a diagnosis of exclusion with NO alarm features. Weight loss (BMI 16), occult blood, RLQ tenderness and a perianal FISTULA are organic disease → Crohn (transmural → fistulas; terminal ileum → RLQ).",
      "Polyposis by histology: ADENOMAS (hundreds–thousands, APC) = FAP. HAMARTOMAS with dilated cystic mucus-filled glands and expanded inflamed lamina propria = JUVENILE polyps (≥5 colorectal juvenile polyps = juvenile polyposis syndrome, SMAD4/BMPR1A, ↑ cancer risk). Hamartomas with arborizing smooth muscle + perioral pigmentation = Peutz-Jeghers. Cowden = PTEN, hamartomas + breast/thyroid cancer. Cronkhite-Canada = older adults, alopecia, nail dystrophy.",
      "UC/Crohn colitis cancer risk starts ~8 years after onset of pancolitis (or left-sided) → surveillance colonoscopy with biopsies every 1–3 years from then. A 13-year history means it's overdue: scope now. Family history (father at 55) would also move screening earlier, but the UC already does.",
      "Frostbite: ice crystals + microvascular thrombosis. After rapid rewarming (37–39°C water), tissue declares itself over 1–3 weeks (dry gangrene line). Pain on rewarming is a good sign (viable nerves). Early amputation removes salvageable tissue: 'frostbite in January, amputate in July'.",
      "Skin cancer margins: BCC (pearly, rolled border, telangiectasia, slow growth, sun-exposed) → standard excision with ~4 mm (≈0.5–1 cm) margins, or Mohs on the face. Melanoma margins are set by Breslow depth: in situ 0.5–1 cm, ≤1 mm → 1 cm, 1–2 mm → 1–2 cm, >2 mm → 2 cm; SLNB if ≥0.8 mm or ulcerated."
    ],
    ladder: [
      { step: "Acute limb ischemia → IV heparin bolus now", if: "Embolus → embolectomy (Fogarty). Thrombosis on PAD → angiography + thrombolysis/bypass. Late/irreversible → amputation." },
      { step: "Suspected Crohn (alarm features) → colonoscopy with ileal intubation + biopsies", if: "Fistula → MRI pelvis; seton + antibiotics; anti-TNF." },
      { step: "Juvenile polyposis → polypectomy + colonoscopy every 1–3 years; genetic testing; screen relatives", if: "Too many polyps or dysplasia → colectomy." },
      { step: "UC >8 years → colonoscopy now, then every 1–3 years", if: "Dysplasia (flat/unresectable) → proctocolectomy. PSC → yearly from diagnosis." },
      { step: "Frostbite → rapid rewarming, analgesia, tetanus, admit for observation, debride blisters (clear ones), elevate", if: "Severe with no improvement on early angiography/scan → tPA within 24 h in specialist centers. Amputate only after demarcation (weeks) unless infection/wet gangrene." },
      { step: "BCC → excision with narrow margins (or Mohs on the face/recurrent)", if: "Melanoma → excisional biopsy first, then wide excision by depth ± SLNB." }
    ],
    traps: [
      "Claudication history doesn't make it thrombosis if the story is sudden + new AF + absent femoral pulse. Read the pulse level.",
      "Heparin for frostbite is wrong. Observation after rewarming is the answer.",
      "Picking 2-cm margins for a pearly telangiectatic lesion = treating BCC like a thick melanoma.",
      "'Polyps' + 16-year-old ≠ FAP automatically. Read the histology: cystic mucus-filled glands = juvenile.",
      "UC surveillance starts 8 years after DISEASE onset, not at the average-risk age of 45."
    ],
    pearls: [
      "Solitary juvenile polyp in a child (painless bright red bleeding, may prolapse) is benign; syndrome = ≥5 colorectal, any in the GI tract with family history, or throughout the GI tract.",
      "The 6 Ps in ALI: pain, pallor, pulselessness, paresthesia, paralysis, poikilothermia. Paralysis = threatened limb."
    ],
    checks: [
      { q: "76M, new irregularly irregular pulse, 4 h of severe left leg pain, cold pale leg, absent left femoral pulse, right femoral pulse normal. Diagnosis and first step?", a: "Left common femoral embolus → IV heparin → embolectomy." },
      { q: "15-year-old, painless rectal bleeding, 12 colorectal polyps with cystic dilated mucus-filled glands and inflamed lamina propria. Diagnosis?", a: "Juvenile polyposis syndrome." },
      { q: "34M with pancolitis for 10 years, last colonoscopy at diagnosis. Screening plan?", a: "Surveillance colonoscopy with biopsies now, then every 1–3 years." },
      { q: "Toes rewarmed in 40°C water, now painful with clear blisters, faint pedal pulses. Next?", a: "Admit for observation (wound care, analgesia, tetanus); wait for demarcation before any amputation." }
    ]
  }
);

LOOKALIKES.push(
  {
    id: "embolusThrombus", system: "vascular", title: "Acute limb ischemia: embolus vs thrombosis",
    cols: ["Embolus", "Thrombosis in situ"],
    rows: [
      ["Source", "AF, recent MI, LV aneurysm", "Existing atherosclerotic plaque"],
      ["History", "No claudication, sudden", "Claudication for years, then worse"],
      ["Collaterals", "None → severe ischemia", "Present → less dramatic"],
      ["Other leg", "Normal pulses", "Weak/absent pulses"],
      ["Site", "Bifurcations (common femoral #1)", "Stenotic segment (often SFA at adductor canal)"],
      ["Treatment", "Heparin → embolectomy", "Heparin → angiography → thrombolysis/bypass"]
    ],
    sep: "New AF + absent femoral pulse + normal contralateral pulses = embolus."
  },
  {
    id: "polyposis", system: "lgi", title: "Polyposis syndromes",
    cols: ["FAP", "Juvenile polyposis", "Peutz-Jeghers", "Lynch (HNPCC)"],
    rows: [
      ["Polyp type", "Adenomas, 100s–1000s", "Hamartomas: cystic mucus-filled glands, inflamed lamina propria", "Hamartomas: arborizing smooth muscle", "Few adenomas (flat, right-sided)"],
      ["Gene", "APC", "SMAD4 / BMPR1A", "STK11", "Mismatch repair (MLH1, MSH2…)"],
      ["Clues", "Teens; Gardner/Turcot variants", "Child/teen rectal bleeding, ≥5 polyps", "Perioral/buccal pigmentation, intussusception", "Amsterdam 3-2-1; endometrial cancer"],
      ["Management", "Prophylactic colectomy", "Polypectomy + surveillance", "Surveillance; polypectomy", "Colonoscopy every 1–2 years from 20–25"]
    ],
    sep: "Read the histology: adenoma = FAP/Lynch; cystic mucus glands = juvenile; smooth muscle tree = PJ."
  }
);

QUESTIONS.push(
  {
    id: "g4q1", hard: true, system: "vascular", topic: "gaps4",
    stem: "A 74-year-old woman with 5 years of right calf claudication wakes with severe left leg pain. She was diagnosed with atrial fibrillation last week and declined anticoagulation. The left leg is pale and cold below the mid-thigh with reduced sensation in the foot. The left femoral pulse is absent; the right femoral and popliteal pulses are 2+. Which is the most likely diagnosis?",
    options: [
      { t: "Thrombosis of the left superficial femoral artery", why: "The femoral pulse is absent, so the block is at or above the common femoral; and the right leg (the claudicating one) has good pulses." },
      { t: "Left common femoral artery embolism", why: "Correct. New AF, sudden onset, absent femoral pulse at a bifurcation, normal contralateral pulses." },
      { t: "Deep venous thrombosis", why: "DVT gives a swollen, warm, often cyanotic leg with pulses." },
      { t: "Compartment syndrome", why: "No trauma or reperfusion; pulses usually present." },
      { t: "Aortic dissection", why: "Possible cause of limb ischemia, but no chest/back pain or pulse differential in the arms." }
    ],
    a: 1, takeaway: "Localize by the pulse: absent femoral = common femoral or above. New AF = embolus."
  },
  {
    id: "g4q2", hard: true, system: "lgi", topic: "gaps4",
    stem: "A 28-year-old woman has 5 months of crampy abdominal pain and loose stools with mucus. She has lost 6 kg; BMI is 17. There is mild right lower quadrant tenderness and a non-inflamed perianal fistula. Stool is positive for occult blood. Which is the most likely diagnosis?",
    options: [
      { t: "Irritable bowel syndrome", why: "Excluded by alarm features: weight loss, occult blood, fistula." },
      { t: "Ulcerative colitis", why: "Mucosal disease; doesn't cause fistulas or isolated RLQ disease." },
      { t: "Crohn disease", why: "Correct. Transmural inflammation → fistula; terminal ileum → RLQ; malabsorption → weight loss." },
      { t: "Celiac disease", why: "Causes weight loss but not fistulas or occult blood with RLQ tenderness." },
      { t: "Ischemic colitis", why: "Older patients with vascular disease; acute." }
    ],
    a: 2, takeaway: "Any alarm feature kills IBS. Fistula = transmural = Crohn."
  }
);

QUESTIONS.push({
  id: "g4q3", hard: true, system: "lgi", topic: "colonca",
  stem: "A 14-year-old girl has 8 months of painless intermittent bright red blood per rectum. She has no skin or mucosal pigmentation and no family history of colon cancer. Colonoscopy shows 15 pedunculated polyps, 0.5–2 cm, scattered through the colon and rectum. Histology shows hamartomatous polyps with cystically dilated, mucus-filled glands set in expanded, inflamed lamina propria, with no smooth muscle branching and no dysplasia. Mutation analysis is most likely to show a defect in which gene?",
  options: [
    { t: "APC", why: "FAP: hundreds to thousands of ADENOMAS, not hamartomas." },
    { t: "STK11", why: "Peutz-Jeghers: hamartomas with arborizing smooth muscle + perioral pigmentation." },
    { t: "SMAD4 (or BMPR1A)", why: "Correct. Juvenile polyposis syndrome: ≥5 juvenile (cystic, mucus-filled, inflamed lamina propria) polyps." },
    { t: "MLH1", why: "Lynch: few adenomas, right-sided cancers, endometrial cancer." },
    { t: "PTEN", why: "Cowden: hamartomas + trichilemmomas, breast and thyroid cancer, macrocephaly." }
  ],
  a: 2, takeaway: "Name the polyp type first: cystic mucus-filled glands + inflamed lamina propria = juvenile (SMAD4/BMPR1A). Adenomas = FAP."
});
