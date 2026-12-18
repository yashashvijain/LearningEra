"use client";

/* Pronunciation practice, flashcards and conversation practice. */

import { useRef, useState, useSyncExternalStore } from "react";
import { Mic, MicOff, Square } from "lucide-react";
import type { Phrase } from "@/content/types";
import { Illustration } from "@/components/illustrations/Illustration";
import { SpeakButton } from "@/components/audio/SpeakButton";
import { Button } from "@/components/ui/Button";
import { getRecognition } from "@/lib/speech";
import { similarity } from "@/lib/grading";
import { cn } from "@/lib/utils";
import { Prompt, type ExerciseProps } from "./shared";

const noop = () => () => {};

export function Pronunciation({ ex, language, locked, submit }: ExerciseProps<"pronunciation">) {
  const supported = useSyncExternalStore(
    noop,
    () => "SpeechRecognition" in window || "webkitSpeechRecognition" in window,
    () => false,
  );
  const [state, setState] = useState<"idle" | "listening" | "heard" | "error">("idle");
  const [heard, setHeard] = useState("");
  const [error, setError] = useState("");
  const [tries, setTries] = useState(0);
  const recRef = useRef<ReturnType<typeof getRecognition>>(null);

  function listen() {
    const rec = getRecognition(language.ttsLocale);
    if (!rec) return;
    recRef.current = rec;
    setState("listening");
    setError("");
    rec.onresult = (e) => {
      const alts = Array.from(e.results[0] as ArrayLike<{ transcript: string }>).map((a) => a.transcript);
      const targets = [ex.target.text, ex.target.reading].filter(Boolean) as string[];
      const best = alts
        .map((t) => ({ t, s: Math.max(...targets.map((x) => similarity(t, x))) }))
        .sort((a, b) => b.s - a.s)[0];
      setHeard(best?.t ?? "");
      setTries((n) => n + 1);
      setState("heard");
      if (best && best.s >= 0.75) submit({ outcome: "correct", note: `We heard: “${best.t}”` });
    };
    rec.onerror = (e) => {
      setState("error");
      setError(
        e.error === "not-allowed" || e.error === "service-not-allowed"
          ? "Microphone access was blocked. Allow it in your browser to practise speaking."
          : e.error === "no-speech"
            ? "We didn't hear anything. Try again a little closer to the microphone."
            : "Speech recognition stopped unexpectedly. Try again.",
      );
    };
    rec.onend = () => setState((s) => (s === "listening" ? "idle" : s));
    rec.start();
  }

  return (
    <div className="space-y-6">
      <Prompt>
        <div className="flex items-center gap-4">
          <div className="flex flex-col gap-2">
            <SpeakButton text={ex.target.text} locale={language.ttsLocale} label="Play the phrase" size="lg" />
            <SpeakButton text={ex.target.text} locale={language.ttsLocale} label="Play the phrase slowly" slow className="self-center" />
          </div>
          <div>
            <p lang={language.code} className="text-3xl font-semibold">
              {ex.target.text}
            </p>
            {ex.target.romanization && <p className="text-lg text-muted">{ex.target.romanization}</p>}
            <p className="mt-1 text-sm">{ex.target.meaning}</p>
          </div>
        </div>
      </Prompt>

      {!locked && supported && (
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => (state === "listening" ? recRef.current?.stop() : listen())}
            aria-label={state === "listening" ? "Stop listening" : "Start speaking"}
            className={cn(
              "grid h-20 w-20 place-items-center rounded-full border-2 transition-colors",
              state === "listening" ? "border-danger bg-danger-soft text-danger" : "border-accent-strong bg-accent-soft text-accent-ink hover:bg-accent-soft/70",
            )}
          >
            {state === "listening" ? <Square size={26} /> : <Mic size={30} />}
          </button>
          <p className="text-sm text-muted" aria-live="polite">
            {state === "listening" ? "Listening… say the phrase now." : "Tap the microphone and say the phrase."}
          </p>
          {state === "heard" && (
            <p className="anim-rise text-center text-sm" aria-live="polite">
              We heard <span lang={language.code} className="font-semibold">“{heard || "…"}”</span>. Not quite, try again.
            </p>
          )}
          {state === "error" && (
            <p role="alert" className="text-center text-sm text-danger">
              {error}
            </p>
          )}
          <button
            type="button"
            onClick={() => submit({ outcome: "practice", note: tries ? "Skipped after a few tries. Keep listening and repeating." : "Skipped." })}
            className="text-sm font-medium text-muted underline-offset-2 hover:text-text hover:underline"
          >
            {tries ? "Continue without a match" : "Skip speaking for now"}
          </button>
        </div>
      )}

      {!locked && !supported && (
        <div className="rounded-card border border-dashed border-border-strong p-5 text-sm">
          <p className="flex items-center gap-2 font-semibold">
            <MicOff size={16} aria-hidden /> Speech recognition isn&apos;t available in this browser
          </p>
          <p className="mt-1 text-muted">
            Listen, then say the phrase out loud a few times. Chrome, Edge and Safari can check what you say.
          </p>
          <Button variant="secondary" className="mt-4" onClick={() => submit({ outcome: "practice", note: "Practised by listening and repeating." })}>
            I said it out loud
          </Button>
        </div>
      )}
    </div>
  );
}

export function Flashcards({ ex, lesson, language, locked, submit }: ExerciseProps<"flashcards">) {
  const cards = ex.cards.map((id) => lesson.vocab.find((v) => v.id === id)!).filter(Boolean);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const card = cards[Math.min(i, cards.length - 1)];

  function rate(knew: boolean) {
    const k = known + (knew ? 1 : 0);
    setKnown(k);
    if (i + 1 >= cards.length) {
      submit({ outcome: "practice", note: `You knew ${k} of ${cards.length} straight away.` });
      setI(cards.length);
    } else {
      setI(i + 1);
      setFlipped(false);
    }
  }

  if (locked || i >= cards.length) {
    return (
      <Prompt>
        <p className="text-center text-muted">Review finished.</p>
      </Prompt>
    );
  }

  return (
    <div className="space-y-5">
      <p className="text-sm text-muted">
        Card {i + 1} of {cards.length}
      </p>
      <div className="flip" data-flipped={flipped}>
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          aria-label={flipped ? "Show the front of the card" : "Turn the card over"}
          className="flip-inner relative block h-64 w-full"
        >
          <span className="flip-face absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-card border border-border bg-surface p-6">
            <Illustration name={card.illustration} size={96} />
            <span lang={language.code} className="text-3xl font-semibold">
              {card.text}
            </span>
          </span>
          <span className="flip-face flip-back absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-card border border-accent/40 bg-accent-soft p-6">
            {card.reading && (
              <span lang={language.code} className="text-muted">
                {card.reading}
              </span>
            )}
            <span className="text-xl font-semibold">{card.romanization}</span>
            <span className="text-lg">{card.meaning}</span>
          </span>
        </button>
      </div>
      <div className="flex items-center justify-between gap-3">
        <SpeakButton text={card.text} locale={language.ttsLocale} label={`Play ${card.romanization ?? card.text}`} />
        {flipped ? (
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => rate(false)}>
              Still learning
            </Button>
            <Button onClick={() => rate(true)}>I knew it</Button>
          </div>
        ) : (
          <Button variant="secondary" onClick={() => setFlipped(true)}>
            Show answer
          </Button>
        )}
      </div>
    </div>
  );
}

export function Conversation({ ex, language, locked, submit }: ExerciseProps<"conversation">) {
  const [answers, setAnswers] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);
  const [showMeaning, setShowMeaning] = useState(false);

  // Walk through the turns until the first unanswered "you" turn.
  const visible: ({ who: "them" | "you"; line: Phrase })[] = [];
  let pending: Extract<(typeof ex.turns)[number], { speaker: "you" }> | null = null;
  let youIndex = 0;
  for (const t of ex.turns) {
    if (t.speaker === "them") {
      visible.push({ who: "them", line: t.line });
      continue;
    }
    const a = answers[youIndex];
    if (a === undefined) {
      pending = t;
      break;
    }
    visible.push({ who: "you", line: t.options[a] });
    youIndex++;
  }
  const youTurns = ex.turns.filter((t) => t.speaker === "you").length;

  function choose(i: number) {
    if (!pending) return;
    if (i !== pending.answer) {
      setMistakes((m) => m + 1);
      setWrong(i);
      return;
    }
    setWrong(null);
    const next = [...answers, i];
    setAnswers(next);
    if (next.length === youTurns) {
      submit(
        mistakes === 0
          ? { outcome: "correct" }
          : { outcome: "incorrect", note: `You found the right replies after ${mistakes} ${mistakes === 1 ? "try" : "tries"}.` },
      );
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted">{ex.scene}</p>
        <button type="button" onClick={() => setShowMeaning((s) => !s)} aria-pressed={showMeaning} className="text-sm font-medium text-accent-ink hover:underline">
          {showMeaning ? "Hide English" : "Show English"}
        </button>
      </div>
      <ol className="space-y-3" aria-live="polite">
        {visible.map((m, idx) => (
          <li key={idx} className={cn("flex items-end gap-2", m.who === "you" && "flex-row-reverse")}>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface-2">
              <Illustration name={m.who === "them" ? "chat" : "person"} size={22} />
            </span>
            <div
              className={cn(
                "anim-rise max-w-[80%] rounded-2xl border px-4 py-2.5",
                m.who === "them" ? "rounded-bl-md border-border bg-surface" : "rounded-br-md border-accent/40 bg-accent-soft",
              )}
            >
              <div className="flex items-center gap-2">
                <p lang={language.code} className="text-lg font-medium">
                  {m.line.text}
                </p>
                <SpeakButton text={m.line.text} locale={language.ttsLocale} label="Play this line" size="sm" />
              </div>
              <p className="text-sm text-muted">{m.line.romanization}</p>
              {showMeaning && <p className="text-sm">{m.line.meaning}</p>}
            </div>
          </li>
        ))}
      </ol>
      {pending && !locked && (
        <div className="space-y-2 border-t border-border pt-4">
          <p className="text-sm font-semibold">Your reply</p>
          {pending.options.map((o, i) => (
            <button
              key={i}
              type="button"
              onClick={() => choose(i)}
              className={cn(
                "flex w-full items-center justify-between gap-3 rounded-card border px-4 py-3 text-left transition-colors",
                wrong === i ? "anim-shake border-danger bg-danger-soft" : "border-border bg-surface hover:border-border-strong",
              )}
            >
              <span>
                <span lang={language.code} className="block text-[17px] font-medium">
                  {o.text}
                </span>
                <span className="block text-sm text-muted">
                  {o.romanization}
                  {showMeaning && ` · ${o.meaning}`}
                </span>
              </span>
            </button>
          ))}
          {wrong !== null && (
            <p role="status" className="text-sm text-danger">
              That doesn&apos;t fit here. Try another reply.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
