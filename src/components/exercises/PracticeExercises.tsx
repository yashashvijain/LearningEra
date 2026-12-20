"use client";

/* Pronunciation practice, flashcards and conversation practice. */

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mic, MicOff, Square } from "lucide-react";
import type { Phrase } from "@/content/types";
import { Illustration } from "@/components/illustrations/Illustration";
import { SpeakButton } from "@/components/audio/SpeakButton";
import { getRecognition, speak } from "@/lib/speech";
import { similarity } from "@/lib/grading";
import { Bubble, SHAKE, type ExerciseProps } from "./shared";

const noop = () => () => {};

export function Pronunciation({ ex, language, locked, submit }: ExerciseProps<"pronunciation">) {
  const supported = useSyncExternalStore(noop, () => "SpeechRecognition" in window || "webkitSpeechRecognition" in window, () => false);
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
      const best = alts.map((t) => ({ t, s: Math.max(...targets.map((x) => similarity(t, x))) })).sort((a, b) => b.s - a.s)[0];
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

  const listening = state === "listening";
  return (
    <div>
      <Bubble>
        <SpeakButton text={ex.target.text} locale={language.ttsLocale} label="Play the phrase" />
        <span>
          <span className="native" lang={language.code}>
            {ex.target.text}
          </span>
          {ex.target.romanization && <span className="romaji">{ex.target.romanization}</span>}
          <span className="romaji">{ex.target.meaning}</span>
        </span>
      </Bubble>
      <div className="listen-row">
        <SpeakButton text={ex.target.text} locale={language.ttsLocale} label="Play the phrase slowly" slow />
      </div>

      {!locked && supported && (
        <>
          <div className="listen-orb">
            {listening &&
              [0, 1, 2].map((r) => (
                <motion.span key={r} className="ring" style={{ borderColor: "#e11d48" }} animate={{ scale: [1, 1.9], opacity: [0.5, 0] }} transition={{ repeat: Infinity, duration: 1.6, delay: r * 0.5 }} />
              ))}
            <motion.button
              type="button"
              className={`mic ${listening ? "on" : ""}`}
              whileTap={{ scale: 0.9 }}
              onClick={() => (listening ? recRef.current?.stop() : listen())}
              aria-label={listening ? "Stop listening" : "Start speaking"}
            >
              {listening ? <Square size={34} aria-hidden /> : <Mic size={40} aria-hidden />}
            </motion.button>
          </div>
          <p className="step-hint" aria-live="polite">
            {listening ? "Listening… say the phrase now." : "Tap the microphone and say the phrase."}
          </p>
          {state === "heard" && (
            <motion.p className="step-hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} aria-live="polite">
              We heard{" "}
              <b lang={language.code} style={{ color: "var(--ink)" }}>
                “{heard || "…"}”
              </b>
              . Not quite, try again.
            </motion.p>
          )}
          {state === "error" && (
            <p role="alert" className="error">
              {error}
            </p>
          )}
          <button
            type="button"
            className="link-btn"
            onClick={() => submit({ outcome: "practice", note: tries ? "Skipped after a few tries. Keep listening and repeating." : "Skipped." })}
          >
            {tries ? "Continue without a match" : "Skip speaking for now"}
          </button>
        </>
      )}

      {!locked && !supported && (
        <div className="notice" style={{ textAlign: "left", marginTop: 18 }}>
          <p style={{ display: "flex", alignItems: "center", gap: 8, margin: 0 }}>
            <MicOff size={16} aria-hidden /> <b>Speech recognition isn&apos;t available in this browser</b>
          </p>
          <p style={{ margin: "6px 0 14px" }}>Listen, then say the phrase out loud a few times. Chrome, Edge and Safari can check what you say.</p>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => submit({ outcome: "practice", note: "Practised by listening and repeating." })}>
            I said it out loud
          </button>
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

  if (locked || i >= cards.length) return <p className="step-hint">Review finished.</p>;

  const long = card.text.length > 6;
  return (
    <div>
      <p className="step-hint">Tap the card to flip it.</p>
      <div className="card-stage">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={i}
            className="flip-wrap"
            initial={{ x: 160, opacity: 0, rotate: 8 }}
            animate={{ x: 0, opacity: 1, rotate: 0 }}
            exit={{ x: -160, opacity: 0, rotate: -8 }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
          >
            <motion.button
              type="button"
              className="flip"
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 18 }}
              onClick={() => setFlipped((f) => !f)}
              aria-label={flipped ? "Show the front of the card" : "Turn the card over"}
            >
              <span className="face front">
                <span className="pic-chip">
                  <Illustration name={card.illustration} size={72} />
                </span>
                <b lang={language.code} className={long ? "long" : undefined}>
                  {card.text}
                </b>
              </span>
              <span className="face back">
                {card.reading && (
                  <small lang={language.code} className="cjk">
                    {card.reading}
                  </small>
                )}
                <b>{card.romanization ?? card.text}</b>
                <em>{card.meaning}</em>
              </span>
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="card-controls">
        <SpeakButton text={card.text} locale={language.ttsLocale} label={`Play ${card.romanization ?? card.text}`} />
        <div className="dots" aria-label={`Card ${i + 1} of ${cards.length}`}>
          {cards.map((c, n) => (
            <i key={c.id} className={n === i ? "on" : n < i ? "seen" : ""} />
          ))}
        </div>
        {flipped ? (
          <>
            <button type="button" className="btn btn-ghost" onClick={() => rate(false)}>
              Still learning
            </button>
            <button type="button" className="btn" onClick={() => rate(true)}>
              I knew it
            </button>
          </>
        ) : (
          <button type="button" className="btn" onClick={() => setFlipped(true)}>
            Show answer
          </button>
        )}
      </div>
    </div>
  );
}

type Line = { who: "them" | "you"; line: Phrase };

export function Conversation({ ex, language, locked, submit }: ExerciseProps<"conversation">) {
  const [answers, setAnswers] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);
  // Replies already tried for the current turn stay marked and can't be picked again.
  const [tried, setTried] = useState<number[]>([]);
  const [showMeaning, setShowMeaning] = useState(false);
  const [shown, setShown] = useState(0);

  // Walk through the turns until the first unanswered "you" turn.
  const lines: Line[] = [];
  let pending: Extract<(typeof ex.turns)[number], { speaker: "you" }> | null = null;
  let youIndex = 0;
  for (const t of ex.turns) {
    if (t.speaker === "them") {
      lines.push({ who: "them", line: t.line });
      continue;
    }
    const a = answers[youIndex];
    if (a === undefined) {
      pending = t;
      break;
    }
    lines.push({ who: "you", line: t.options[a] });
    youIndex++;
  }
  const youTurns = ex.turns.filter((t) => t.speaker === "you").length;

  // Reveal the other person's lines one by one, speaking each as it appears.
  const upcoming = lines[shown];
  const upWho = upcoming?.who;
  const upText = upcoming?.line.text;
  useEffect(() => {
    if (!upWho || !upText) return;
    const t = setTimeout(
      () => {
        if (upWho === "them") void speak(upText, language.ttsLocale, 0.95);
        setShown((s) => s + 1);
      },
      upWho === "you" ? 0 : shown === 0 ? 500 : 1200,
    );
    return () => clearTimeout(t);
  }, [shown, upWho, upText, language.ttsLocale]);

  const ready = shown >= lines.length;

  function choose(i: number) {
    if (!pending) return;
    if (i !== pending.answer) {
      setMistakes((m) => m + 1);
      setWrong(i);
      setTried((t) => [...t, i]);
      return;
    }
    setWrong(null);
    setTried([]);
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
    <div>
      <div className="chat-tools">
        <p className="step-hint" style={{ margin: 0 }}>
          {ex.scene}
        </p>
        <button type="button" className="link-btn" style={{ margin: 0 }} onClick={() => setShowMeaning((s) => !s)} aria-pressed={showMeaning}>
          {showMeaning ? "Hide English" : "Show English"}
        </button>
      </div>
      <ol className="chat" aria-live="polite" style={{ listStyle: "none" }}>
        {lines.slice(0, shown).map((m, idx) => (
          <motion.li key={idx} className={`bubble ${m.who === "you" ? "me" : ""}`} initial={{ opacity: 0, y: 14, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}>
            <small>{m.who === "you" ? "You" : "Them"}</small>
            <span lang={language.code}>{m.line.text}</span>
            <em className="tr">
              {m.line.romanization}
              {showMeaning && ` · ${m.line.meaning}`}
            </em>
            {m.who === "them" && <SpeakButton text={m.line.text} locale={language.ttsLocale} label="Play this line" size="sm" />}
          </motion.li>
        ))}
        {!ready && (
          <li className="bubble typing" aria-label="Typing">
            <i />
            <i />
            <i />
          </li>
        )}
      </ol>
      <AnimatePresence>
        {pending && ready && !locked && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ width: "100%" }}>
            <p className="q">Your reply</p>
            <div className="options one">
              {pending.options.map((o, i) => (
                <motion.button
                  key={`${o.text}-${i}`}
                  type="button"
                  className={`opt ${tried.includes(i) ? "wrong" : ""}`}
                  disabled={tried.includes(i)}
                  animate={wrong === i ? SHAKE : {}}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => choose(i)}
                >
                  <span className="opt-key" aria-hidden>
                    {i + 1}
                  </span>
                  <span lang={language.code}>{o.text}</span>
                  <span className="romaji">
                    {o.romanization}
                    {showMeaning && ` · ${o.meaning}`}
                  </span>
                </motion.button>
              ))}
            </div>
            {wrong !== null && (
              <p role="status" className="error" style={{ marginTop: 10 }}>
                That doesn&apos;t fit here. Try another reply.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
