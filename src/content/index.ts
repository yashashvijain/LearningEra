import { LANGUAGES, getLanguage } from "./languages";
import { jaCourses } from "./courses/ja";
import { outlineTopics } from "./courses/outline";
import { frFood, frGreetings } from "./courses/fr";
import { esFood, esGreetings } from "./courses/es";
import { koFood, koGreetings } from "./courses/ko";
import { zhFood, zhGreetings } from "./courses/zh";
import { enFood, enGreetings } from "./courses/en";
import { frBank } from "./banks/fr";
import { esBank } from "./banks/es";
import { koBank } from "./banks/ko";
import { zhBank } from "./banks/zh";
import { jaBank } from "./banks/ja";
import { enBank } from "./banks/en";
import type { Bank } from "./banks/types";
import { MODES, buildModeLessons, getMode, type ModeInfo } from "./modes";
import type { Course, ExerciseType, LanguageCode, Lesson, Topic } from "./types";

export { MODES, getMode, type ModeInfo };

export { LANGUAGES, getLanguage };
export type * from "./types";

const WRITING: Partial<Record<LanguageCode, { title: string; description: string }>> = {
  ko: { title: "Korean writing basics", description: "Learn Hangul: consonants, vowels and how they form syllable blocks." },
  zh: { title: "Chinese writing basics", description: "Tones, pinyin and how characters are built from components." },
};

/** Courses built from the shared outline, with the lessons written so far slotted in. */
function defaultCourses(lang: LanguageCode, written: Lesson[] = []): Course[] {
  const l = getLanguage(lang)!;
  const topics = outlineTopics(lang);
  for (const lesson of written) {
    const slot = topics.flatMap((t) => t.lessons).find((s) => s.id === lesson.id);
    if (!slot) throw new Error(`No outline slot for lesson ${lesson.id}`);
    slot.content = lesson;
  }
  const courses: Course[] = [
    {
      id: `${lang}-a1`,
      language: lang,
      title: `${l.name} for beginners`,
      kind: "core",
      level: "Beginner (A1)",
      description: `Everyday ${l.name} for real situations: greetings, introductions, food, shopping and travel.`,
      hours: "20–25 h",
      topics,
    },
  ];
  const w = WRITING[lang];
  if (w) courses.push({ id: `${lang}-writing`, language: lang, title: w.title, kind: "writing", level: "Beginner (A1)", description: w.description, hours: "6–8 h", topics: [] });
  return courses;
}

const COURSES: Record<LanguageCode, Course[]> = {
  ja: jaCourses,
  fr: defaultCourses("fr", [frGreetings, frFood]),
  es: defaultCourses("es", [esGreetings, esFood]),
  ko: defaultCourses("ko", [koGreetings, koFood]),
  zh: defaultCourses("zh", [zhGreetings, zhFood]),
  en: defaultCourses("en", [enGreetings, enFood]),
};

export function getCourses(lang: LanguageCode) {
  return COURSES[lang];
}

export function getCoreCourse(lang: LanguageCode) {
  return COURSES[lang].find((c) => c.kind === "core")!;
}

export function getTopic(lang: LanguageCode, topicSlug: string): Topic | null {
  return getCoreCourse(lang).topics.find((t) => t.id === `${lang}-a1-${topicSlug}`) ?? null;
}

export function topicSlug(topic: Topic) {
  return topic.id.split("-a1-")[1];
}

export function allLessons(): { lesson: Lesson; language: LanguageCode; topic: Topic }[] {
  const out: { lesson: Lesson; language: LanguageCode; topic: Topic }[] = [];
  for (const lang of LANGUAGES) {
    for (const course of COURSES[lang.code]) {
      for (const topic of course.topics) {
        for (const slot of topic.lessons) if (slot.content) out.push({ lesson: slot.content, language: lang.code, topic });
      }
    }
  }
  return out;
}

const BANKS: Record<LanguageCode, Bank> = { fr: frBank, es: esBank, ko: koBank, zh: zhBank, ja: jaBank, en: enBank };

/** Mode lessons are built from each language's first greetings and food lessons plus its practice bank. */
const MODE_LESSONS: { lesson: Lesson; language: LanguageCode; mode: ExerciseType }[] = LANGUAGES.flatMap((l) => {
  const topics = getCoreCourse(l.code).topics;
  const greetings = topics[0].lessons[0].content;
  const food = topics[3].lessons[0].content;
  if (!greetings || !food) throw new Error(`Modes need the first greetings and food lessons for ${l.code}`);
  return buildModeLessons(l.code, greetings, food, BANKS[l.code]).map((lesson) => ({
    lesson,
    language: l.code,
    mode: lesson.exercises[0].type,
  }));
});

/** Every mode lesson, optionally for one mode. */
export function allModeLessons(mode?: ExerciseType) {
  return mode ? MODE_LESSONS.filter((x) => x.mode === mode) : MODE_LESSONS;
}

/** A course lesson or a mode lesson. `mode` is set for mode lessons. */
export function findLesson(id: string): { lesson: Lesson; language: LanguageCode; mode?: ExerciseType } | null {
  return allLessons().find((x) => x.lesson.id === id) ?? MODE_LESSONS.find((x) => x.lesson.id === id) ?? null;
}

export function findVocab(id: string) {
  for (const { lesson, language } of allLessons()) {
    const v = lesson.vocab.find((x) => x.id === id);
    if (v) return { ...v, language };
  }
  return null;
}

/** The next written lesson after this one in the same course, if any. */
export function nextLesson(id: string): { lesson: Lesson } | null {
  const m = MODE_LESSONS.findIndex((x) => x.lesson.id === id);
  if (m >= 0) {
    const cur = MODE_LESSONS[m];
    const next = MODE_LESSONS[m + 1];
    return next && next.language === cur.language && next.mode === cur.mode ? next : null;
  }
  const all = allLessons();
  const i = all.findIndex((x) => x.lesson.id === id);
  const cur = all[i];
  const next = all[i + 1];
  return next && cur && next.language === cur.language ? next : null;
}
