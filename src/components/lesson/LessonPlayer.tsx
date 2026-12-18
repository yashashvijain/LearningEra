"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import { X, CheckCircle2, XCircle, Sparkles, RotateCcw } from "lucide-react";
import type { Exercise, Language, Lesson, VocabItem } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/primitives";
import { Mascot } from "@/components/mascot/Mascot";
import { IntroCard } from "./IntroCard";
import { CompletionScreen } from "./CompletionScreen";
import type { Result } from "@/components/exercises/shared";
import { AudioComprehension, FillBlank, ImageToWord, Listening, MultipleChoice, WordToImage } from "@/components/exercises/ChoiceExercises";
import { Arrange, SentenceBuild, Translate } from "@/components/exercises/BuildExercises";
import { Conversation, Flashcards, Pronunciation } from "@/components/exercises/PracticeExercises";
import { cn } from "@/lib/utils";
import { shuffleForRetry } from "@/lib/shuffle-exercise";

type Step = ({ kind: "intro"; item: VocabItem } | { kind: "exercise"; ex: Exercise }) & { attempt: number };

type Common = { lesson: Lesson; language: Language; locked: boolean; submit: (r: Result) => void };

function renderExercise(ex: Exercise, p: Common) {
  switch (ex.type) {
    case "image_to_word": return <ImageToWord key={ex.id} ex={ex} {...p} />;
    case "word_to_image": return <WordToImage key={ex.id} ex={ex} {...p} />;
    case "multiple_choice": return <MultipleChoice key={ex.id} ex={ex} {...p} />;
    case "fill_blank": return <FillBlank key={ex.id} ex={ex} {...p} />;
    case "translate": return <Translate key={ex.id} ex={ex} {...p} />;
    case "arrange": return <Arrange key={ex.id} ex={ex} {...p} />;
    case "listening": return <Listening key={ex.id} ex={ex} {...p} />;
    case "pronunciation": return <Pronunciation key={ex.id} ex={ex} {...p} />;
    case "flashcards": return <Flashcards key={ex.id} ex={ex} {...p} />;
    case "sentence_build": return <SentenceBuild key={ex.id} ex={ex} {...p} />;
    case "conversation": return <Conversation key={ex.id} ex={ex} {...p} />;
    case "audio_comprehension": return <AudioComprehension key={ex.id} ex={ex} {...p} />;
  }
}

export function LessonPlayer({
  lesson,
  language,
  exitHref,
  next,
}: {
  lesson: Lesson;
  language: Language;
  exitHref: string;
  next: { id: string; title: string } | null;
}) {
  // The queue starts with every intro and exercise. A wrong answer puts that exercise
  // back at the end, so the lesson only ends once every question is answered correctly.
  const [queue, setQueue] = useState<Step[]>(() => [
    ...lesson.vocab.map((item) => ({ kind: "intro" as const, item, attempt: 1 })),
    ...lesson.exercises.map((ex) => ({ kind: "exercise" as const, ex, attempt: 1 })),
  ]);
  const total = lesson.vocab.length + lesson.exercises.length;
  const [index, setIndex] = useState(0);
  const [cleared, setCleared] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [firstTry, setFirstTry] = useState<Record<string, Result["outcome"]>>({});
  const [retried, setRetried] = useState(0);
  const [startedAt] = useState(() => Date.now());
  const [finishedAt, setFinishedAt] = useState<number | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const step = queue[index];
  const done = index >= queue.length;

  // Move focus to the new step's heading for keyboard and screen-reader users.
  useEffect(() => {
    headingRef.current?.focus();
  }, [index]);

  function submit(r: Result) {
    setResult(r);
    if (step.kind === "exercise" && step.attempt === 1) {
      const id = step.ex.id;
      setFirstTry((f) => ({ ...f, [id]: r.outcome }));
    }
  }

  function advance() {
    let length = queue.length;
    if (step.kind === "exercise" && result?.outcome === "incorrect") {
      const attempt = step.attempt + 1;
      const again: Step = { kind: "exercise", ex: shuffleForRetry(step.ex, attempt), attempt };
      setQueue((q) => [...q, again]);
      setRetried((n) => n + 1);
      length++;
    } else {
      setCleared((c) => c + 1);
    }
    setResult(null);
    if (index + 1 >= length) setFinishedAt(Date.now());
    setIndex((i) => i + 1);
  }

  if (done) {
    const graded = Object.values(firstTry).filter((o) => o !== "practice");
    const correct = graded.filter((o) => o === "correct").length;
    return (
      <CompletionScreen
        lesson={lesson}
        language={language}
        correct={correct}
        graded={graded.length}
        retried={retried}
        seconds={Math.round(((finishedAt ?? startedAt) - startedAt) / 1000)}
        next={next}
        exitHref={exitHref}
      />
    );
  }

  const retrying = step.kind === "exercise" && step.attempt > 1;
  const toFix = queue.slice(index).filter((s) => s.attempt > 1).length;
  const isLast = index + 1 >= queue.length && result?.outcome !== "incorrect";

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-10 border-b border-border bg-bg/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-3xl items-center gap-4 px-5">
          <Link href={exitHref} aria-label="Leave lesson" className="grid h-9 w-9 place-items-center rounded-[10px] text-muted hover:bg-surface-2 hover:text-text">
            <X size={20} />
          </Link>
          <ProgressBar value={cleared / total} label="Lesson progress" className="h-2" />
          <span className="shrink-0 text-sm tabular-nums text-muted">
            {cleared}/{total}
          </span>
        </div>
      </header>

      <main id="main" className="mx-auto w-full max-w-3xl flex-1 px-5 pb-48 pt-8">
        {retrying && (
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-danger-soft px-3 py-1 text-sm font-medium text-danger">
            <RotateCcw size={14} aria-hidden /> Let&apos;s try this one again
            {toFix > 1 && <span className="font-normal">· {toFix} left to fix</span>}
          </p>
        )}
        <h1 ref={headingRef} tabIndex={-1} className="mb-6 text-xl font-semibold outline-none sm:text-2xl">
          {step.kind === "intro" ? lesson.title : step.ex.instruction}
        </h1>
        {step.kind === "intro" ? (
          <IntroCard key={step.item.id} item={step.item} language={language} />
        ) : (
          <Fragment key={`${step.ex.id}-${step.attempt}`}>{renderExercise(step.ex, { lesson, language, locked: !!result, submit })}</Fragment>
        )}
      </main>

      {/* Bottom bar: continue for intros, feedback after an answer. */}
      {(step.kind === "intro" || result) && (
        <div
          className={cn(
            "fixed inset-x-0 bottom-0 z-20 border-t pb-[env(safe-area-inset-bottom)]",
            !result && "border-border bg-bg",
            result?.outcome === "correct" && "border-success/40 bg-success-soft",
            result?.outcome === "incorrect" && "border-danger/40 bg-danger-soft",
            result?.outcome === "practice" && "border-border bg-surface-2",
          )}
        >
          <div className="anim-rise mx-auto flex max-w-3xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center">
            {result && <Feedback result={result} explanation={step.kind === "exercise" ? step.ex.explanation : undefined} />}
            <Button size="lg" className="w-full sm:ml-auto sm:w-auto sm:min-w-40" onClick={advance} autoFocus>
              {isLast ? "Finish" : result?.outcome === "incorrect" ? "Continue, try again later" : "Continue"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function Feedback({ result, explanation }: { result: Result; explanation?: string }) {
  const { outcome } = result;
  return (
    <div className="flex flex-1 items-start gap-3" role="status" aria-live="assertive">
      {outcome === "correct" ? (
        <Mascot mood="happy" size={52} className="hidden shrink-0 sm:block" />
      ) : outcome === "incorrect" ? (
        <Mascot mood="encouraging" size={52} className="hidden shrink-0 sm:block" />
      ) : (
        <Mascot mood="idle" size={52} className="hidden shrink-0 sm:block" />
      )}
      <div className="min-w-0">
        <p
          className={cn(
            "flex items-center gap-1.5 text-lg font-semibold",
            outcome === "correct" && "text-success",
            outcome === "incorrect" && "text-danger",
          )}
        >
          {outcome === "correct" && (
            <>
              <CheckCircle2 size={20} aria-hidden /> Correct
            </>
          )}
          {outcome === "incorrect" && (
            <>
              <XCircle size={20} aria-hidden /> Not quite
            </>
          )}
          {outcome === "practice" && (
            <>
              <Sparkles size={18} aria-hidden /> Good practice
            </>
          )}
        </p>
        {result.solution && (
          <p className="mt-0.5 text-sm">
            Correct answer: <span className="font-semibold">{result.solution}</span>
          </p>
        )}
        {result.note && <p className="mt-0.5 text-sm text-muted">{result.note}</p>}
        {explanation && outcome !== "practice" && <p className="mt-1 text-sm text-muted">{explanation}</p>}
        {outcome === "incorrect" && (
          <p className="mt-1 text-sm font-medium">You&apos;ll get this question again before the lesson ends.</p>
        )}
        {outcome === "incorrect" && (
          <Link href="/assistant" className="mt-1 inline-block text-sm font-semibold text-accent-ink hover:underline">
            Ask the assistant why
          </Link>
        )}
      </div>
    </div>
  );
}
