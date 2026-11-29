# Surgery Shelf

Phone-first study site for the surgery shelf. Static HTML/JS: no build step, no backend.

**Tabs**
- **Guide**: mechanisms, one-liners, management ladders, exam traps, and check-in questions. Topics are cross-referenced to de Virgilio chapters.
- **Atlas**: real images (open-licence, from Wikimedia Commons) with the exact features to look for. Has a *Test me* mode, and you can add your own screenshots, which are stored on your device only.
- **Look-alikes**: side-by-side comparison tables, each ending with the single feature that separates the options.
- **Quiz**: NBME-style questions, one at a time. You name the dx first, then commit with a confidence level (sure / down to 2 / guess). Every option is explained afterwards.
- **My weakness**: NBME history with confidence calibration, red flags across NBMEs linked to topics, accuracy by system, a "why you miss" tally, spaced-repetition review queue, a miss log for UWorld/NBME/Amboss, the shelf-date countdown, and export/import.

Progress is saved in `localStorage`. Use **Export backup** to move it between devices.

## Edit content
Everything lives in `data/`:
- `guide.js`: topics (`SYSTEMS`, `LADDER_RULE`, `GUIDE`)
- `questions.js`: `QUESTIONS` (`a` = index of the correct option; options are shuffled when shown)
- `lookalikes.js`: `LOOKALIKES`
- `atlas.js`: `ATLAS` (`file` = Wikimedia Commons filename)
- `nbme.js`: content built from your NBME reviews (topics, look-alikes, questions tagged `nbme`, misconceptions, red flags)

## Run locally
`python3 -m http.server` → open http://localhost:8000

## Hosting
GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.

Not a substitute for UWorld, Amboss, NBME, or de Virgilio. Use it to aim your time at what you actually miss.
