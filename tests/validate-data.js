// Validates curriculum data and required project structure.
// Run: node tests/validate-data.js
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
let failures = 0;
function check(condition, message) {
  if (!condition) {
    console.error("FAIL:", message);
    failures += 1;
  } else {
    console.log("ok:", message);
  }
}

const data = JSON.parse(fs.readFileSync(path.join(root, "data/lessons.json"), "utf8"));
check(Array.isArray(data.lessons), "lessons.json has a lessons array");
check(data.lessons.length === 136, `136 lessons total (got ${data.lessons.length})`);

const counts = {};
const ids = new Set();
for (const lesson of data.lessons) {
  counts[lesson.ageBand] = (counts[lesson.ageBand] || 0) + 1;
  check(!ids.has(lesson.id), `unique lesson id ${lesson.id}`);
  ids.add(lesson.id);
  check(Boolean(lesson.title && lesson.pillar && lesson.ageBand), `lesson ${lesson.id} has title, pillar, ageBand`);
  check(lesson.game && lesson.song && lesson.rhyme, `lesson ${lesson.id} has game, song and rhyme plan`);
  check(lesson.localisation && lesson.localisation.status, `lesson ${lesson.id} has localisation plan`);
  check(lesson.media && lesson.media.basis === "video", `lesson ${lesson.id} is video-based`);
  check(lesson.media && lesson.media.voice === "neutral", `lesson ${lesson.id} has neutral voice`);
  check(lesson.media && lesson.media.languages.length === 14 && lesson.media.languages.includes('hinglish') && lesson.media.languages.includes('gbm') && lesson.media.languages.includes('kfy'), `lesson ${lesson.id} has 14 regional languages incl. Hinglish, Garhwali, Kumaoni`);
}
check(counts["4-7"] === 40, `40 lessons for ages 4-7 (got ${counts["4-7"]})`);
check(counts["8-11"] === 48, `48 lessons for ages 8-11 (got ${counts["8-11"]})`);
check(counts["12-16"] === 48, `48 lessons for ages 12-16 (got ${counts["12-16"]})`);

const requiredFiles = [
  "index.html",
  "app/parent.html",
  "app/lesson.html",
  "app/curriculum.html",
  "css/styles.css",
  "js/app.js",
  "js/parent.js",
  "js/lesson-player.js",
  "js/curriculum.js",
  "data/curriculum.js",
  "data/lessons.json",
  "docs/concept-positioning.md",
  "docs/curriculum-4-16.md",
  "docs/structure-architecture.md",
  "docs/video-voice-spec.md",
  "docs/ai-companion-spec.md",
  "docs/katha-character-bible.md",
  "docs/cultural-localisation.md",
  "docs/games-and-songs-spec.md",
  "docs/money-counting-saving.md",
  "docs/daily-planning-discipline.md",
  "app/games.html",
  "js/games.js",
  "lessons/sample-lesson-ages-4-7-my-body-belongs-to-me.md",
  "lessons/sample-lesson-ages-8-11-the-secret-that-must-be-told.md",
  "lessons/sample-lesson-ages-12-16-just-one-photo.md",
  "lessons/anaya-first-scene-sab-has-rahe-the.md",
  "lessons/aarav-first-scene-bachat-peti.md",
  "lessons/tara-veer-first-scene-ajnabi-ne-kaha-chalo.md",
  "lessons/chinnu-first-scene-achanak-khushi-ya-chhupi-baat.md",
  "lessons/ta/chinnu-tamil-first-scene-inba-aachariyam.md",
  "lessons/ta/tara-veer-tamil-first-scene-theriyaadhavar-sonnaar-vaa.md",
  "lessons/ta/anaya-tamil-first-scene-ellarum-sirichanga.md",
  "lessons/mr/marathi-tukaram-ramcharitmanas-stories.md"
];
for (const file of requiredFiles) {
  check(fs.existsSync(path.join(root, file)), `exists: ${file}`);
}

if (failures > 0) {
  console.error(`\n${failures} check(s) failed.`);
  process.exit(1);
}
console.log("\nAll checks passed.");
