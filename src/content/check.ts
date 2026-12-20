/* Content sanity check: run with `npx tsx src/content/check.ts`. */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { LANGUAGES, MODES, allLessons, allModeLessons } from "./index";

const art = readFileSync(join(__dirname, "../components/illustrations/art.tsx"), "utf8");
const pictures = new Set([...art.matchAll(/^  ([a-z_]+):/gm)].map((m) => m[1]));
const ALL_TYPES = ["image_to_word", "word_to_image", "multiple_choice", "fill_blank", "translate", "arrange", "listening", "pronunciation", "flashcards", "sentence_build", "conversation", "audio_comprehension"];
const problems: string[] = [];
const bad = (where: string, msg: string) => problems.push(`${where}: ${msg}`);

const lessons = allLessons();
for (const { lesson, language } of [...lessons, ...allModeLessons()]) {
  const at = `${lesson.id}`;
  const ids = new Set<string>();
  for (const v of lesson.vocab) {
    if (!pictures.has(v.illustration)) bad(at, `vocab ${v.id} has unknown picture ${v.illustration}`);
    if (!v.id.startsWith(`${language}-`)) bad(at, `vocab id ${v.id} lacks language prefix`);
  }
  for (const ex of lesson.exercises) {
    const w = `${at}/${ex.id}`;
    if (ids.has(ex.id)) bad(w, "duplicate exercise id");
    ids.add(ex.id);
    const opts = "options" in ex ? ex.options : null;
    if (opts && "answer" in ex && typeof ex.answer === "number" && (ex.answer < 0 || ex.answer >= opts.length)) bad(w, "answer out of range");
    if (opts && new Set(opts.map((o) => ("text" in o ? o.text : o.illustration))).size !== opts.length) bad(w, "duplicate options");
    if (ex.type === "image_to_word" && !pictures.has(ex.image)) bad(w, `unknown picture ${ex.image}`);
    if (ex.type === "word_to_image") for (const o of ex.options) if (!pictures.has(o.illustration)) bad(w, `unknown picture ${o.illustration}`);
    if (ex.type === "flashcards") for (const c of ex.cards) if (!lesson.vocab.some((v) => v.id === c)) bad(w, `unknown card ${c}`);
    if (ex.type === "conversation")
      for (const t of ex.turns) if (t.speaker === "you" && (t.answer < 0 || t.answer >= t.options.length)) bad(w, "reply answer out of range");
    if (ex.type === "arrange" && ex.tokens.length < 3) bad(w, "too few tiles");
    if (ex.type === "sentence_build" && ex.distractors.some((d) => ex.answer.includes(d))) bad(w, "distractor equals an answer tile");
    if (ex.type === "translate" && !ex.accepted.length) bad(w, "no accepted answers");
  }
}
for (const l of LANGUAGES) {
  const mine = lessons.filter((x) => x.language === l.code);
  const types = new Set(mine.flatMap((x) => x.lesson.exercises.map((e) => e.type)));
  const missing = ALL_TYPES.filter((t) => !types.has(t as never));
  console.log(`${l.name.padEnd(9)} ${mine.length} lessons, ${mine.reduce((n, x) => n + x.lesson.exercises.length, 0)} exercises, ${types.size}/12 types${missing.length ? ` (missing: ${missing.join(", ")})` : ""}`);
  if (missing.length) bad(l.code, `missing types ${missing.join(", ")}`);
}
for (const m of MODES) {
  for (const l of LANGUAGES) {
    const mine = allModeLessons(m.id).filter((x) => x.language === l.code);
    if (mine.length < 2) bad(`${l.code}/${m.id}`, `only ${mine.length} mode lessons`);
    for (const x of mine) if (x.lesson.exercises.some((e) => e.type !== m.id)) bad(x.lesson.id, "mixes exercise types");
  }
}
console.log(`Modes: ${allModeLessons().length} lessons (${MODES.length} modes × ${LANGUAGES.length} languages × 2)`);
if (problems.length) {
  console.error(`\n${problems.length} problem(s):\n` + problems.join("\n"));
  process.exit(1);
}
console.log("\nAll content checks passed.");
