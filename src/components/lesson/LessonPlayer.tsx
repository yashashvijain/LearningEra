"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import type { Exercise, Language, Lesson, VocabItem } from "@/content/types";
import { WORLDS, worldStyle } from "@/content/worlds";
import { IntroCard } from "./IntroCard";
import { CompletionScreen } from "./CompletionScreen";
import type { Result } from "@/components/exercises/shared";
import { AudioComprehension, FillBlank, ImageToWord, Listening, MultipleChoice, WordToImage } from "@/components/exercises/ChoiceExercises";
import { Arrange, SentenceBuild, Translate } from "@/components/exercises/BuildExercises";
import { Conversation, Flashcards, Pronunciation } from "@/components/exercises/PracticeExercises";
import { METHODS } from "@/components/lv/methods-data";
import { Scape, TileField } from "@/components/lv/Scape";
import { shuffleForRetry } from "@/lib/shuffle-exercise";

type Step = ({ kind: "intro"; item: VocabItem } | { kind: "exercise"; ex: Exercise }) & { attempt: number };
type Common = { lesson: Lesson; language: Language; locked: boolean; submit: (r: Result) => void };

const MODE_NAME = Object.fromEntries(METHODS.map((m) => [m.id, m.name])) as Record<Exercise["type"], string>;
const PRAISE = ["Nice!", "Brilliant!", "Spot on!", "You got it!", "Excellent!", "Perfect!"];

function renderExercise(ex: Exercise, p: Common) {
  switch (ex.type) {
    case "image_to_word": return <ImageToWord ex={ex} {...p} />;
    case "word_to_image": return <WordToImage ex={ex} {...p} />;
    case "multiple_choice": return <MultipleChoice ex={ex} {...p} />;
    case "fill_blank": return <FillBlank ex={ex} {...p} />;
    case "translate": return <Translate ex={ex} {...p} />;
    case "arrange": return <Arrange ex={ex} {...p} />;
    case "listening": return <Listening ex={ex} {...p} />;
    case "pronunciation": return <Pronunciation ex={ex} {...p} />;
    case "flashcards": return <Flashcards ex={ex} {...p} />;
    case "sentence_build": return <SentenceBuild ex={ex} {...p} />;
    case "conversation": return <Conversation ex={ex} {...p} />;
    case "audio_comprehension": return <AudioComprehension ex={ex} {...p} />;
  }
}

export function LessonPlayer({ lesson, language, exitHref, next }: { lesson: Lesson; language: Language; exitHref: string; next: { id: string; title: string } | null }) {
  // A wrong answer puts the exercise back at the end of the queue (answers reshuffled),
  // so the lesson only ends once every question is answered correctly.
  const [queue, setQueue] = useState<Step[]>(() => [
    ...(lesson.skipIntro ? [] : lesson.vocab).map((item) => ({ kind: "intro" as const, item, attempt: 1 })),
    ...lesson.exercises.map((ex) => ({ kind: "exercise" as const, ex, attempt: 1 })),
  ]);
  const total = (lesson.skipIntro ? 0 : lesson.vocab.length) + lesson.exercises.length;
  const [index, setIndex] = useState(0);
  const [cleared, setCleared] = useState(0);
  const [result, setResult] = useState<(Result & { praise: string }) | null>(null);
  const [firstTry, setFirstTry] = useState<Record<string, Result["outcome"]>>({});
  const [retried, setRetried] = useState(0);
  const [combo, setCombo] = useState(0);
  const [startedAt] = useState(() => Date.now());
  const [finishedAt, setFinishedAt] = useState<number | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  // The step that may still advance. The outgoing step stays on screen (and clickable)
  // during its exit animation, so a second click must not skip the next question.
  const liveIndex = useRef(0);

  const step = queue[index];
  const done = index >= queue.length;

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [index]);

  function submit(r: Result) {
    if (result) return;
    setResult({ ...r, praise: PRAISE[(index * 7 + cleared) % PRAISE.length] });
    if (r.outcome === "correct") setCombo((c) => c + 1);
    if (r.outcome === "incorrect") setCombo(0);
    if (step.kind === "exercise" && step.attempt === 1) {
      const id = step.ex.id;
      setFirstTry((f) => ({ ...f, [id]: r.outcome }));
    }
  }

  function advance(from: number) {
    if (from !== liveIndex.current) return;
    liveIndex.current = from + 1;
    let length = queue.length;
    if (step.kind === "exercise" && result?.outcome === "incorrect") {
      const attempt = step.attempt + 1;
      setQueue((q) => [...q, { kind: "exercise", ex: shuffleForRetry(step.ex, attempt), attempt }]);
      setRetried((n) => n + 1);
      length++;
    } else {
      setCleared((c) => c + 1);
    }
    setResult(null);
    if (index + 1 >= length) setFinishedAt(Date.now());
    setIndex((i) => i + 1);
  }

  // Enter continues once feedback is showing.
  const advanceRef = useRef(() => advance(index));
  useEffect(() => {
    advanceRef.current = () => advance(index);
  });
  useEffect(() => {
    if (!result) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Enter" && !(e.target instanceof HTMLButtonElement) && !(e.target instanceof HTMLAnchorElement)) {
        e.preventDefault();
        advanceRef.current();
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [result]);

  if (done) {
    const graded = Object.values(firstTry).filter((o) => o !== "practice");
    return (
      <CompletionScreen
        lesson={lesson}
        language={language}
        correct={graded.filter((o) => o === "correct").length}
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
  const progress = ((cleared + (result && result.outcome !== "incorrect" ? 1 : 0)) / total) * 100;
  const title = step.kind === "intro" ? (step.item.tokens?.length ? "New sentence" : "New word") : step.ex.instruction;
  const nextIsIntro = queue[index + 1]?.kind === "intro";

  return (
    <div className="lesson" style={worldStyle(language.code)}>
      <Scape name={language.code} fixed />
      <TileField tiles={WORLDS[language.code].glyphs.slice(0, 8).map((ch) => ({ ch, lang: language.code }))} />
      <header className="lesson-top">
        <Link href={exitHref} className="close" aria-label="Leave lesson">
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
        </Link>
        <div className="lesson-bar" role="progressbar" aria-label="Lesson progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={cleared}>
          <motion.i animate={{ width: `${progress}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
        </div>
        <span className="lesson-count">
          {cleared}/{total}
        </span>
        <AnimatePresence>
          {combo >= 2 && (
            <motion.span key={combo} className="combo" initial={{ scale: 0.4, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, opacity: 0 }}>
              {combo}× combo
            </motion.span>
          )}
        </AnimatePresence>
      </header>
      <div className="lesson-head">
        <span>{WORLDS[language.code].world}</span> · <span>{lesson.title}</span>
      </div>

      <main id="main" className="lesson-stage">
        <AnimatePresence mode="wait">
          <motion.div key={index} className="step lesson-panel" initial={{ opacity: 0, x: 80, rotate: 1.5 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={{ opacity: 0, x: -80, rotate: -1.5 }} transition={{ duration: 0.3 }}>
            <span className="step-chip">{step.kind === "intro" ? "Discover" : MODE_NAME[step.ex.type]}</span>
            {retrying && (
              <p className="retry-tag">
                <RotateCcw size={14} aria-hidden /> Let&apos;s try this one again
                {toFix > 1 && <span style={{ fontWeight: 500 }}>· {toFix} left to fix</span>}
              </p>
            )}
            <h1 ref={headingRef} tabIndex={-1} className="step-title">
              {title}
            </h1>
            {step.kind === "intro" ? (
              <IntroCard key={step.item.id} item={step.item} language={language} onDone={() => advance(index)} last={!nextIsIntro} />
            ) : (
              <Fragment key={`${step.ex.id}-${step.attempt}`}>{renderExercise(step.ex, { lesson, language, locked: !!result, submit })}</Fragment>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {result && (
          <motion.div
            className={`feedback ${result.outcome === "correct" ? "ok" : result.outcome === "incorrect" ? "no" : "practice"}`}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
          >
            <div className="feedback-in" role="status" aria-live="assertive">
              <motion.span className="fb-icon" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.1, type: "spring" }} aria-hidden>
                {result.outcome === "correct" ? "✓" : result.outcome === "incorrect" ? "✗" : "★"}
              </motion.span>
              <div className="fb-text">
                <strong>{result.outcome === "correct" ? result.praise : result.outcome === "incorrect" ? "Not quite" : "Good practice"}</strong>
                {result.solution && <span>Correct answer: {result.solution}</span>}
                {result.note && <span className="muted">{result.note}</span>}
                {step.kind === "exercise" && step.ex.explanation && result.outcome !== "practice" && <span className="muted">{step.ex.explanation}</span>}
                {result.outcome === "incorrect" && (
                  <>
                    <span className="muted">
                      <b>You&apos;ll get this question again before the lesson ends.</b>
                    </span>
                    <Link href="/assistant">Ask the assistant why</Link>
                  </>
                )}
              </div>
              <button type="button" className="btn btn-lg" onClick={() => advance(index)} autoFocus>
                {isLast ? "Finish" : result.outcome === "incorrect" ? "Continue, try again later" : "Continue"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
