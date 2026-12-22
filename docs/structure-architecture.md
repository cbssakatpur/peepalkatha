# PeepalKatha — Structure: what the concept entails

*Derived from `docs/concept-positioning.md`. This document turns the positioning into a buildable structure: product surfaces, content system, safeguarding, data, technology phases and repository layout.*

## 1. Positioning in one paragraph

PeepalKatha is parent-guided life-skills mentoring for children aged 4–16, delivered through video-based stories and scenarios with a neutral voice in Indian regional languages in the child's language. The customer is the parent; the learner is the child. It is a structured curriculum, not open-ended chat, not a companion, not a marketplace. No stranger contact, no private messaging, no meetings, no secrets from parents.

Every structural decision below follows from that paragraph. If a feature weakens parent control, safeguarding or curriculum clarity, it does not ship.

## 2. Product surfaces

### 2.1 Public website (this repository, phase 0)
Purpose: explain, build trust, collect waitlist interest.
- Hero: "School teaches subjects. Who teaches life?"
- Age groups 4–7 / 8–11 / 12–16 with curriculum preview
- Eight pillars
- How it works (parent chooses → story → choice → rule → task → parent summary)
- Safety by design
- Waitlist form (parent email, age group, language)

### 2.2 Parent app (phase 1)
Purpose: the control room. Parents are the account holders.
- Parent account, consent and identity confirmation
- Child profiles: age band, language, topic preferences, sensitive-topic settings
- Curriculum browser: pillars, lessons, what each lesson teaches
- Progress: lessons completed, pillars covered, tasks done, areas to revisit
- Lesson summaries and dinner-table questions
- Controls: pause, skip, repeat, session limits, delete child data
- Billing: subscription, free first lessons, family plan

### 2.3 AI companion and child lesson player (phase 1)
Purpose: a safe, bounded, video-based lesson experience delivered and narrated by Katha, the AI storyteller companion, in a neutral voice in the child's regional language (see `docs/ai-companion-spec.md` and `docs/video-voice-spec.md`). The companion is a fictional narrator, never a friend or confidant: no secrets, no open-ended chat, every session ends by sending the child back to their parents.
- No free chat. Scripted, expert-reviewed lesson flows with branching choices.
- Story → "What would you do?" → one clear rule → practise → weekly task
- Large touch targets, audio-first, minimal text for younger bands
- Session ends. No infinite feed, no streak pressure, no social features.
- "Tell a parent" is built into every lesson ending.

### 2.4 Content studio (internal, phase 1–2)
Purpose: produce lessons safely at quality, in many languages.
- Lesson templates per age band (story, scenario, dilemma)
- Script → expert review → localisation (written in-language, not translated)
- Voice recording/TTS with consistent storyteller characters
- Versioning: every lesson change reviewed and logged
- Pilot feedback loop with real families

### 2.5 Safeguarding system (phase 1, before any child use)
Purpose: handle disclosures and risk correctly, every time.
- Disclosure detection in child responses (voice/text) with human review queue
- Stop-lesson flow: reassure, encourage telling a trusted adult, no detail-seeking
- Parent notification with calm guidance and helpline signposting (Child Helpline 1098)
- Escalation policy, trained reviewers, audit log
- Content rules: no graphic detail, no fear-based teaching, no shaming

### 2.6 Admin and analytics (phase 2)
- Waitlist and cohort management
- Lesson completion and parent-reported behaviour change (not engagement maximisation)
- Language and age-band demand signals for expansion decisions

## 3. Content structure

Three age bands × eight pillars (see `docs/curriculum-4-16.md`):

| Band | Name | Lessons | Format |
|---|---|---|---|
| 4–7 | My body, my feelings, my safe people | 40 | 5–8 min stories, songs, voice games, parent nearby |
| 8–11 | Smart choices in the real world | 48 | 8–12 min scenarios and role-play |
| 12–16 | Growing up without getting misled | 48 | 10–15 min dilemmas and reflection |

Pillars: body safety; safe people/strangers; talking to parents; feelings/confidence/character; money; time/screens/habits; friendship/peer pressure/online; practical life.

Lesson object (canonical shape, see `data/lessons.json`):
`id, ageBand, pillar, title, durationMinutes, format, learningGoal, scriptPath, parentPrompt, weeklyTask, reviewStatus, languages[]`

## 4. Data and privacy structure

- Parent account data: email/phone, consent record, billing.
- Child profile data: first name or nickname, age band, language. Minimal by design.
- Learning data: lessons completed, choices in broad categories, tasks done.
- No advertising, no sale of data, no behavioural profiling of children.
- Parent visibility, export and deletion. DPDP Act (children's data) compliance review before launch.
- Disclosure records: restricted access, retention policy, audit trail.

## 5. Technology phases

**Phase 0 — now (static prototype):** HTML/CSS/JS, curriculum data as JS/JSON, GitHub Pages deployment, waitlist demo form.

**Phase 1 — pilot (ages 8–11, two languages, 24 lessons):**
- Parent web app + child lesson player (PWA first; native later if needed)
- Backend API: accounts, consent, child profiles, lesson delivery, progress, summaries
- Database with strict access control; object storage for audio
- Video: animated lesson masters with interactive pause points, subtitles, neutral-voice narration per regional language, speech recognition for child choices with tap fallback, offline packs
- Safeguarding review queue and parent notification
- Payments: UPI/cards via Indian payment provider; free first lessons

**Phase 2 — expand:** remaining age bands, more languages, school partnerships, offline lesson packs for low-connectivity homes.

**Phase 3 — scale:** content studio tooling, regional storyteller characters, parent community (moderated, adults only), impact measurement.

## 6. Repository structure

```
peepalkatha/
├── index.html                  # Public landing page
├── app/
│   ├── parent.html             # Parent dashboard prototype
│   ├── lesson.html             # Child lesson player prototype
│   └── curriculum.html         # Full curriculum browser
├── css/styles.css
├── js/
│   ├── app.js                  # Landing page behaviour
│   ├── parent.js               # Parent dashboard (demo data)
│   ├── lesson-player.js        # Branching lesson engine (sample lesson)
│   └── curriculum.js           # Curriculum browser
├── data/
│   ├── curriculum.js           # Landing-page summary data
│   └── lessons.json            # Canonical lesson catalogue (136 lessons)
├── lessons/                    # Full lesson scripts (Markdown)
├── docs/
│   ├── concept-positioning.md
│   ├── curriculum-4-16.md
│   └── structure-architecture.md   # this file
├── tests/validate-data.js      # Data and structure checks (CI)
└── .github/workflows/
    ├── ci.yml                  # Run validation on every push
    └── pages.yml               # Deploy static site to GitHub Pages
```

## 7. Build order

1. ✅ Landing page, concept, curriculum, sample lesson
2. ✅ Structure document, lesson catalogue data, app prototypes, CI, Pages
3. Sample lessons for ages 4–7 and 12–16
4. Expert review of curriculum and sample scripts
5. Parent interviews and waitlist validation (two launch languages)
6. Phase 1 pilot build: accounts, consent, lesson delivery, safeguarding queue
7. Pilot with families; measure parent-reported behaviour change
8. Expand age bands and languages

## 8. Success measures

- Parent trust: waitlist conversion, pilot retention, willingness to pay
- Learning: lesson completion, rule recall in parent prompts, task completion
- Behaviour: parent-reported conversations and safety behaviours at home
- Safety: zero stranger-contact surface; disclosure handling within policy time
- Not measured as success: time-on-app, child engagement loops, viral sharing by children
