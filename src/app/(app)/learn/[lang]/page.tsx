import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Lock, Play, Eye } from "lucide-react";
import { Illustration } from "@/components/illustrations/Illustration";
import { LanguageGlyph } from "@/components/marketing/LanguageCard";
import { Badge, Card, ProgressBar } from "@/components/ui/primitives";
import { LANGUAGES, getCourses, getLanguage } from "@/content";
import type { LessonSlot } from "@/content/types";
import { sampleLessonState, type LessonState } from "@/lib/sample/learner";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return LANGUAGES.map((l) => ({ lang: l.code }));
}

export async function generateMetadata({ params }: PageProps<"/learn/[lang]">): Promise<Metadata> {
  const l = getLanguage((await params).lang);
  return { title: l ? `${l.name} programme` : "Programme" };
}

export default function ProgrammePage({ params }: PageProps<"/learn/[lang]">) {
  return (
    <Suspense fallback={<div className="h-96 animate-pulse rounded-card bg-surface-2" />}>
      <Programme params={params} />
    </Suspense>
  );
}

async function Programme({ params }: Pick<PageProps<"/learn/[lang]">, "params">) {
  const language = getLanguage((await params).lang);
  if (!language) notFound();
  const courses = getCourses(language.code);
  const core = courses.find((c) => c.kind === "core")!;
  const writing = courses.find((c) => c.kind === "writing");

  const states = (slot: LessonSlot) => sampleLessonState(slot.id, !!slot.content);
  const allSlots = core.topics.flatMap((t) => t.lessons);
  const done = allSlots.filter((s) => states(s) === "completed").length;

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-center gap-4">
        <LanguageGlyph language={language} size="lg" />
        <div className="min-w-48 flex-1">
          <p className="text-sm text-muted">{language.name} · {core.level}</p>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{core.title}</h1>
        </div>
        <Link href="/languages" className="text-sm font-medium text-accent-ink hover:underline">
          Change language
        </Link>
      </header>

      <Card className="p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
          <span className="font-semibold">Course progress</span>
          <span className="text-muted">
            {done} of {allSlots.length} lessons
          </span>
        </div>
        <ProgressBar value={done / allSlots.length} label="Course progress" className="mt-3" />
      </Card>

      <ol className="space-y-4">
        {core.topics.map((topic, ti) => {
          const topicDone = topic.lessons.filter((s) => states(s) === "completed").length;
          const topicLocked = topic.lessons.every((s) => states(s) === "locked");
          return (
            <li key={topic.id}>
              <Card className={cn("overflow-hidden", topicLocked && "bg-surface/60")}>
                <div className="flex items-center gap-4 border-b border-border p-5">
                  <Illustration name={topic.illustration} size={48} className={cn("shrink-0", topicLocked && "opacity-50")} />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">Topic {ti + 1}</p>
                    <h2 className="font-semibold">{topic.title}</h2>
                    <p className="text-sm text-muted">{topic.description}</p>
                  </div>
                  <span className="hidden text-sm text-muted sm:block">
                    {topicDone}/{topic.lessons.length}
                  </span>
                </div>
                <ul className="divide-y divide-border">
                  {topic.lessons.map((slot, li) => (
                    <LessonRow key={slot.id} slot={slot} index={li} state={states(slot)} />
                  ))}
                </ul>
              </Card>
            </li>
          );
        })}
      </ol>

      {writing && (
        <Card className="flex flex-wrap items-center gap-5 p-6">
          <Illustration name="book" size={56} />
          <div className="min-w-0 flex-1">
            <h2 className="font-semibold">{writing.title}</h2>
            <p className="text-sm text-muted">{writing.description}</p>
          </div>
          <Badge>Lessons in preparation</Badge>
        </Card>
      )}
    </div>
  );
}

function LessonRow({ slot, index, state }: { slot: LessonSlot; index: number; state: LessonState }) {
  const meta = slot.content ? `${slot.content.minutes} min · ${slot.content.xp} XP` : "In preparation";
  const icon = {
    completed: <Check size={16} aria-hidden />,
    current: <Play size={14} aria-hidden />,
    preview: <Eye size={15} aria-hidden />,
    locked: <Lock size={14} aria-hidden />,
  }[state];
  const stateLabel = { completed: "Completed", current: "Current lesson", preview: "Open as preview", locked: "Locked" }[state];
  const inner = (
    <>
      <span
        className={cn(
          "grid h-8 w-8 shrink-0 place-items-center rounded-full",
          state === "completed" && "bg-sage-soft text-sage-strong",
          state === "current" && "bg-accent-strong text-on-accent",
          state === "preview" && "bg-accent-soft text-accent-ink",
          state === "locked" && "bg-surface-2 text-muted",
        )}
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className={cn("block truncate font-medium", state === "locked" && "text-muted")}>
          {index + 1}. {slot.title}
        </span>
        <span className="block text-xs text-muted">
          {stateLabel} · {meta}
        </span>
      </span>
      {state === "current" && <Badge tone="accent">Continue</Badge>}
      {state === "preview" && <Badge>Preview</Badge>}
    </>
  );
  const cls = "flex items-center gap-3 px-5 py-3.5";
  return (
    <li>
      {state === "locked" || !slot.content ? (
        <div className={cls}>{inner}</div>
      ) : (
        <Link href={`/lesson/${slot.id}`} className={cn(cls, "transition-colors hover:bg-surface-2")}>
          {inner}
        </Link>
      )}
    </li>
  );
}
