import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";
import { allLessons, findLesson, getLanguage, nextLesson } from "@/content";

export function generateStaticParams() {
  return allLessons().map(({ lesson }) => ({ lessonId: lesson.id }));
}

export async function generateMetadata({ params }: PageProps<"/lesson/[lessonId]">): Promise<Metadata> {
  const found = findLesson((await params).lessonId);
  return { title: found ? found.lesson.title : "Lesson" };
}

export default function LessonPage({ params }: PageProps<"/lesson/[lessonId]">) {
  return (
    <Suspense fallback={<div className="mx-auto mt-24 h-72 max-w-3xl animate-pulse rounded-card bg-surface-2" />}>
      <LessonLoader params={params} />
    </Suspense>
  );
}

/* Phase 2 note: the whole lesson (including answers) is sent to the browser because it's
   sample content. Phase 4 sends exercises without answers and checks them on the server. */
async function LessonLoader({ params }: Pick<PageProps<"/lesson/[lessonId]">, "params">) {
  const found = findLesson((await params).lessonId);
  if (!found) notFound();
  const language = getLanguage(found.language)!;
  const n = nextLesson(found.lesson.id);
  return (
    <LessonPlayer
      lesson={found.lesson}
      language={language}
      exitHref={`/learn/${language.code}`}
      next={n ? { id: n.lesson.id, title: n.lesson.title } : null}
    />
  );
}
