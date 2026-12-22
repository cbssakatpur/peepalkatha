# Video and voice specification

*Decision by Chandrabhan, 22 December 2026: all PeepalKatha lessons are video-based, with a neutral voice in Indian regional languages — the same language approach as KushuKissu.com.*

## 1. Video as the basis of every lesson

Every lesson is an animated video first, not text or audio with pictures added later.

- One visual master per lesson: characters, setting and story beats are produced once.
- The video pauses at decision points: "What would you do?" The child taps or speaks a choice, then the story continues down that branch.
- Subtitles in the lesson language, large and simple, for early readers and muted viewing.
- Visual style: warm, Indian, grandparent-storytelling feel — courtyards, peepal trees, homes, schools, streets children recognise. No scary imagery, no graphic content.
- Characters are fictional and clearly animated. No real children on screen, no photorealistic people.
- Length by band: 4–7: 5–8 minutes; 8–11: 8–12 minutes; 12–16: 10–15 minutes. Chapter markers for story, choice, rule, practise, task.
- Downloadable/offline packs for low-connectivity homes; low-bandwidth versions by default.

## 2. Neutral voice, regional languages

- One neutral narrator voice per language: calm, warm, gender-neutral in feel, neither a "mother voice" nor a "father voice", never a child's voice, never a celebrity or family imitation.
- Same language set approach as KushuKissu: Hinglish, Hindi, Bhojpuri, Punjabi, Garhwali, Kumaoni, Marathi, Bengali, Tamil, Telugu, Kannada, Malayalam, Arabic and English at launch planning, expanding by demand. (Arabic serves Gulf-based Indian families as on KushuKissu.)
- Scripts are written in each language, not translated word-for-word: idioms, names, foods, festivals and family terms must feel local.
- Voice production: recorded human voice artists preferred for trust; high-quality synthetic voice only with disclosure to parents and expert review, using the same neutral character.
- Consistent narrator identity per language across all lessons, so children recognise "the storyteller" — clearly a fictional narrator, never presented as a relative or friend.
- Audio description track and transcript for accessibility.

## 3. Lesson media object

Each lesson in `data/lessons.json` carries:

```json
"media": {
  "basis": "video",
  "voice": "neutral",
  "languages": ["hi", "bho", "pa", "ta", "ml", "bn", "te", "ar", "en"],
  "videoStatus": "planned",
  "subtitles": true,
  "interactivePausePoints": true
}
```

`videoStatus` moves planned → scripted → in-production → expert-review → published, per language.

## 4. Production pipeline

1. Script (in-language) → 2. Expert review → 3. Storyboard → 4. Animation master →
5. Neutral voice recording per language → 6. Subtitles and audio description →
7. Interactive pause points and branches → 8. Parent summary and task card →
9. Pilot with families → 10. Publish with version log.

## 5. Safeguarding in video

- Body-safety lessons use animation and simple language; no depiction of abuse.
- Unsafe behaviour is shown as warning signs and choices, never as entertainment.
- Every safety video ends with who to tell, what to say, and reassurance.
- No comments, no child uploads, no social features around videos.
- Parents preview any lesson before the child watches.
