import { LANGUAGES, getLanguage } from "./languages";
import { jaCourses } from "./courses/ja";
import { outlineTopics } from "./courses/outline";
import type { Course, LanguageCode, Lesson, Topic } from "./types";

export { LANGUAGES, getLanguage };
export type * from "./types";

const WRITING: Partial<Record<LanguageCode, { title: string; description: string }>> = {
  ko: { title: "Korean writing basics", description: "Learn Hangul: consonants, vowels and how they form syllable blocks." },
  zh: { title: "Chinese writing basics", description: "Tones, pinyin and how characters are built from components." },
};

function defaultCourses(lang: LanguageCode): Course[] {
  const l = getLanguage(lang)!;
  const courses: Course[] = [
    {
      id: `${lang}-a1`,
      language: lang,
      title: `${l.name} for beginners`,
      kind: "core",
      level: "Beginner (A1)",
      description: `Everyday ${l.name} for real situations: greetings, introductions, food, shopping and travel.`,
      hours: "20–25 h",
      topics: outlineTopics(lang),
    },
  ];
  const w = WRITING[lang];
  if (w) courses.push({ id: `${lang}-writing`, language: lang, title: w.title, kind: "writing", level: "Beginner (A1)", description: w.description, hours: "6–8 h", topics: [] });
  return courses;
}

const COURSES: Record<LanguageCode, Course[]> = {
  ja: jaCourses,
  fr: defaultCourses("fr"),
  es: defaultCourses("es"),
  ko: defaultCourses("ko"),
  zh: defaultCourses("zh"),
  en: defaultCourses("en"),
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

export function findLesson(id: string) {
  return allLessons().find((x) => x.lesson.id === id) ?? null;
}

export function findVocab(id: string) {
  for (const { lesson, language } of allLessons()) {
    const v = lesson.vocab.find((x) => x.id === id);
    if (v) return { ...v, language };
  }
  return null;
}

/** The next written lesson after this one in the same course, if any. */
export function nextLesson(id: string) {
  const all = allLessons();
  const i = all.findIndex((x) => x.lesson.id === id);
  const cur = all[i];
  const next = all[i + 1];
  return next && cur && next.language === cur.language ? next : null;
}
