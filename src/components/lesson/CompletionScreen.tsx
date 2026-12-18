"use client";

import { ArrowRight } from "lucide-react";
import type { Language, Lesson } from "@/content/types";
import { Mascot } from "@/components/mascot/Mascot";
import { Illustration } from "@/components/illustrations/Illustration";
import { ButtonLink } from "@/components/ui/Button";
import { Card, PreviewNotice } from "@/components/ui/primitives";

const PERFECT_BONUS = 5;

export function CompletionScreen({
  lesson,
  language,
  correct,
  graded,
  retried,
  seconds,
  next,
  exitHref,
}: {
  lesson: Lesson;
  language: Language;
  correct: number;
  graded: number;
  retried: number;
  seconds: number;
  next: { id: string; title: string } | null;
  exitHref: string;
}) {
  const perfect = graded > 0 && correct === graded;
  const xp = lesson.xp + (perfect ? PERFECT_BONUS : 0);
  const accuracy = graded ? Math.round((correct / graded) * 100) : 100;
  const mins = Math.max(1, Math.round(seconds / 60));
  const words = lesson.vocab.filter((v) => !v.tokens);

  return (
    <main id="main" className="mx-auto flex min-h-dvh max-w-2xl flex-col items-center px-5 py-12 text-center">
      <Mascot mood={perfect ? "excited" : "happy"} size={96} />
      <h1 className="mt-4 text-3xl font-bold tracking-tight">Lesson complete</h1>
      <p className="mt-2 text-muted">
        {lesson.title} · {language.name}
      </p>

      <dl className="mt-8 grid w-full grid-cols-3 gap-3">
        <Card className="p-4">
          <dt className="text-xs text-muted">XP</dt>
          <dd className="mt-1 text-2xl font-bold text-gold">+{xp}</dd>
        </Card>
        <Card className="p-4">
          <dt className="text-xs text-muted">First-try accuracy</dt>
          <dd className="mt-1 text-2xl font-bold">{accuracy}%</dd>
        </Card>
        <Card className="p-4">
          <dt className="text-xs text-muted">Time</dt>
          <dd className="mt-1 text-2xl font-bold">{mins} min</dd>
        </Card>
      </dl>
      <p className="mt-3 text-sm text-muted">
        {correct} of {graded} right on the first try{perfect && ` · +${PERFECT_BONUS} XP for a perfect lesson`}
      </p>
      {retried > 0 && (
        <p className="mt-1 text-sm text-muted">
          You went back to {graded - correct} {graded - correct === 1 ? "question" : "questions"} and got{" "}
          {graded - correct === 1 ? "it" : "them all"} right in the end
          {retried > graded - correct && ` (${retried} retries)`}.
        </p>
      )}

      {words.length > 0 && (
        <Card className="mt-8 w-full p-5 text-left">
          <h2 className="font-semibold">Words from this lesson</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {words.map((w) => (
              <li key={w.id} className="flex items-center gap-3">
                <Illustration name={w.illustration} size={32} />
                <span>
                  <span lang={language.code} className="font-semibold">
                    {w.text}
                  </span>
                  <span className="text-sm text-muted"> · {w.meaning}</span>
                </span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <PreviewNotice className="mt-6 w-full text-left">
        XP, streaks and progress are saved once accounts are connected (Phase 3).
      </PreviewNotice>

      <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
        {next ? (
          <ButtonLink href={`/lesson/${next.id}`} size="lg">
            Next lesson: {next.title} <ArrowRight size={18} aria-hidden />
          </ButtonLink>
        ) : null}
        <ButtonLink href={exitHref} variant={next ? "secondary" : "primary"} size="lg">
          Back to programme
        </ButtonLink>
      </div>
    </main>
  );
}
