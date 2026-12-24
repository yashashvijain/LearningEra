import type { Metadata } from "next";
import { DayProgress, type LessonInfo } from "@/components/app/DayProgress";
import { findLesson, getLanguage, getMode } from "@/content";
import { getActivity, localMoment, requireLearner } from "@/lib/auth";

export const metadata: Metadata = { title: "Daily progress" };

export default async function ProgressPage() {
  const me = await requireLearner("/profile/progress");
  const { today, completions } = await getActivity(me);
  const lessons: Record<string, LessonInfo> = {};
  for (const { lessonId } of completions) {
    if (lessons[lessonId]) continue;
    const f = findLesson(lessonId);
    if (!f) continue;
    const l = getLanguage(f.language)!;
    lessons[lessonId] = {
      title: f.lesson.title,
      language: l.code,
      languageName: l.name,
      glyph: l.glyph,
      kind: f.mode ? `${getMode(f.mode)!.name} mode` : "Course lesson",
      words: f.lesson.vocab.filter((v) => !v.tokens).map((v) => ({ text: v.text, meaning: v.meaning })),
    };
  }
  return <DayProgress completions={completions} lessons={lessons} today={today} joined={localMoment(new Date(me.joinedAt), me.timeZone).day} />;
}
