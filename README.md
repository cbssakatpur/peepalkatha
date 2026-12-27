# PeepalKatha

**Life lessons for children aged 4–16, with parents in the loop.**

School teaches subjects. PeepalKatha teaches life: body safety, safe people
and strangers, talking to parents, feelings and confidence, money, time and
screens, friendship and online life, and practical everyday skills — through
animated video stories with a neutral voice in the child's regional language
(Hinglish, Hindi, Bhojpuri, Punjabi, Garhwali, Kumaoni, Marathi, Bengali, Tamil, Telugu, Kannada, Malayalam, Arabic, English).

What grandparents once taught, taught safely for today's children.

## Status

Early concept prototype. This repository contains:

- `index.html`, `css/`, `js/`, `data/` — a static landing page with the
  age-wise curriculum overview and a demo waitlist form (no data is sent).
- `docs/concept-positioning.md` — concept, positioning, safeguarding
  principles and launch path.
- `docs/curriculum-4-16.md` — the full lesson-by-lesson curriculum:
  40 lessons for ages 4–7, 48 for ages 8–11, 48 for ages 12–16.
- `lessons/` — full sample animated-video lesson scripts with pause-point
  branches, parent summaries and safeguarding notes, one per age band:
  ages 4–7 “My Body Belongs to Me”, ages 8–11 “The Secret That Must Be Told”,
  ages 12–16 “Just One Photo”, plus Anaya's first teen scene
  “Sab Has Rahe The” (`lessons/anaya-first-scene-sab-has-rahe-the.md`)
  and Aarav's first teen scene “Bachat-Peti Aur Ek Aur Khel”
  (`lessons/aarav-first-scene-bachat-peti.md`), and Tara and Veer's
  first scene “Ajnabi Ne Kaha, Chalo”
  (`lessons/tara-veer-first-scene-ajnabi-ne-kaha-chalo.md`), and
  Chinnu's first scene “Achanak Khushi ya Chhupi Baat?”
  (`lessons/chinnu-first-scene-achanak-khushi-ya-chhupi-baat.md`), plus
  the first re-rooted language version, Chinnu in Tamil
  (`lessons/ta/chinnu-tamil-first-scene-inba-aachariyam.md`, first draft
  pending native Tamil writer and safeguarding review), and Tara and
  Veer in Tamil (`lessons/ta/tara-veer-tamil-first-scene-theriyaadhavar-sonnaar-vaa.md`,
  also first draft pending native review), and Anaya in Tamil as Iniya
  (`lessons/ta/anaya-tamil-first-scene-ellarum-sirichanga.md`, also first
  draft pending native review) — Tamil now covers all three age bands.
  First Marathi collection, eight scenes based on Sant Tukaram and the
  Ramcharitmanas (`lessons/mr/marathi-tukaram-ramcharitmanas-stories.md`,
  first draft pending native Marathi writer, cultural and safeguarding review).
- `docs/daily-planning-discipline.md` — dincharya, anushasan and daily
  planning from age 12, with a playable din yojana game.
- `docs/money-counting-saving.md` — counting, saving and managing money
  by age, with a playable bachat-peti game.
- `docs/games-and-songs-spec.md` — games, songs and rhymes carrying every
  lesson's rule; playable prototype at `app/games.html`.
- `docs/cultural-localisation.md` — cultural context, language nuance,
  local folklore and stories for every language version.
- `docs/katha-character-bible.md` — Katha's character, look, voice and
  behaviour rules.
- `docs/ai-companion-spec.md` — the AI storyteller companion who delivers
  and narrates every lesson: character, boundaries, safeguarding flow.
- `docs/video-voice-spec.md` — all lessons video-based, neutral voice in
  Indian regional languages, same language approach as KushuKissu.com.
- `docs/structure-architecture.md` — what the concept entails: product
  surfaces, content system, safeguarding, data, technology phases and
  repository layout.
- `app/` — prototypes: parent dashboard, interactive sample lesson player,
  and full curriculum browser.
- `data/lessons.json` — canonical catalogue of all 136 lessons.
- `tests/validate-data.js` — data and structure checks, run in CI.
- `.github/workflows/pages.yml` — GitHub Pages deployment on push to `main`.

## Principles

- The customer is the parent; the learner is the child.
- Parent account, consent and visibility. No secrets between product and child.
- No human hosts, stranger contact, private messaging or meetings.
- A structured curriculum, not open-ended chat or companionship.
- Expert review of body-safety, adolescence and wellbeing content before release.
- Separate brand and safeguarding model from any adults-only product.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Next steps

1. Confirm name, domain and trademark.
2. Expert review board: child psychologist, paediatrician, educator,
   child-safety specialist, parents from each launch language.
3. Pilot ages 8–11 in two languages with 24 core lessons.
4. Connect the waitlist form to a real provider with parent consent.
5. Compliance review for India's DPDP Act (children's data) and applicable
   child-protection law before launch.
