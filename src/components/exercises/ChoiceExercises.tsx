"use client";

/* Image-to-word, word-to-image, multiple choice, fill in the blank,
   listening and audio comprehension: single-answer choice exercises. */

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Illustration } from "@/components/illustrations/Illustration";
import { SpeakButton } from "@/components/audio/SpeakButton";
import { canSpeak, speak } from "@/lib/speech";
import { Bubble, Options, SHAKE, fmt, useNumberKeys, type ExerciseProps } from "./shared";

export function ImageToWord({ ex, language, locked, submit }: ExerciseProps<"image_to_word">) {
  return (
    <div>
      <motion.div className="pic-stage" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <Illustration name={ex.image} size={150} label="Picture to match" />
      </motion.div>
      <Options
        options={ex.options}
        answer={ex.answer}
        locked={locked}
        lang={language.code}
        onPick={(ok) => submit(ok ? { outcome: "correct" } : { outcome: "incorrect", solution: fmt(ex.options[ex.answer]) })}
      />
    </div>
  );
}

export function WordToImage({ ex, language, locked, submit }: ExerciseProps<"word_to_image">) {
  const [picked, setPicked] = useState<number | null>(null);
  const pick = (i: number) => {
    if (locked || picked != null || i >= ex.options.length) return;
    setPicked(i);
    submit(i === ex.answer ? { outcome: "correct" } : { outcome: "incorrect", solution: ex.options[ex.answer].label });
  };
  useNumberKeys(pick);
  return (
    <div>
      <Bubble>
        <SpeakButton text={ex.word.text} locale={language.ttsLocale} label={`Play ${ex.word.romanization ?? ex.word.text}`} />
        <span>
          <span className="native" lang={language.code}>
            {ex.word.text}
          </span>
          {ex.word.romanization && <span className="romaji">{ex.word.romanization}</span>}
        </span>
      </Bubble>
      <div className="options" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
        {ex.options.map((o, i) => {
          const state = picked == null ? "" : i === ex.answer ? "right" : i === picked ? "wrong" : "dim";
          return (
            <motion.button
              key={`${o.label}-${i}`}
              type="button"
              className={`opt pic ${state}`}
              disabled={locked || picked != null}
              aria-label={o.label}
              initial={{ opacity: 0, y: 16 }}
              animate={state === "wrong" ? { ...SHAKE, opacity: 1, y: 0 } : { opacity: 1, y: 0, scale: state === "right" ? 1.04 : 1 }}
              transition={{ delay: picked == null ? i * 0.06 : 0 }}
              whileHover={picked == null ? { y: -3 } : {}}
              whileTap={{ scale: 0.97 }}
              onClick={() => pick(i)}
            >
              <span className="opt-key" aria-hidden>
                {i + 1}
              </span>
              <Illustration name={o.illustration} size={92} />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export function MultipleChoice({ ex, language, locked, submit }: ExerciseProps<"multiple_choice">) {
  return (
    <div>
      <Bubble>{ex.question}</Bubble>
      <Options
        options={ex.options}
        answer={ex.answer}
        locked={locked}
        lang={language.code}
        onPick={(ok) => submit(ok ? { outcome: "correct" } : { outcome: "incorrect", solution: fmt(ex.options[ex.answer]) })}
      />
    </div>
  );
}

export function FillBlank({ ex, language, locked, submit }: ExerciseProps<"fill_blank">) {
  const [sel, setSel] = useState<number | null>(null);
  return (
    <div>
      <Bubble>
        <span>
          <span className="native" lang={language.code}>
            {ex.before}
            <span className="blank">{sel == null ? "\u00a0" : ex.options[sel].text}</span>
            {ex.after}
          </span>
          <span className="romaji">{ex.translation}</span>
        </span>
      </Bubble>
      <Options
        options={ex.options}
        answer={ex.answer}
        locked={locked}
        lang={language.code}
        one
        onSelect={setSel}
        onPick={(ok) => submit(ok ? { outcome: "correct" } : { outcome: "incorrect", solution: fmt(ex.options[ex.answer]) })}
      />
    </div>
  );
}

/** Pulsing orb with a big play button; plays once when it appears. */
function ListenOrb({ text, locale, label }: { text: string; locale: string; label: string }) {
  useEffect(() => {
    const t = setTimeout(() => void speak(text, locale, 0.95), 350);
    return () => clearTimeout(t);
  }, [text, locale]);
  return (
    <div className="listen-orb">
      {[0, 1, 2].map((r) => (
        <motion.span key={r} className="ring" animate={{ scale: [1, 1.9], opacity: [0.5, 0] }} transition={{ repeat: Infinity, duration: 2, delay: r * 0.6 }} />
      ))}
      <SpeakButton text={text} locale={locale} label={label} size="lg" />
    </div>
  );
}

function NoVoice({ text, lang }: { text: string; lang: string }) {
  if (canSpeak()) return null;
  return (
    <p className="step-hint">
      Sound isn&apos;t available in this browser. The words are: <b lang={lang}>{text}</b>
    </p>
  );
}

export function Listening({ ex, language, locked, submit }: ExerciseProps<"listening">) {
  return (
    <div>
      <ListenOrb text={ex.audio.text} locale={language.ttsLocale} label="Play again" />
      <div className="listen-row">
        <SpeakButton text={ex.audio.text} locale={language.ttsLocale} label="Play slowly" slow />
        <NoVoice text={ex.audio.text} lang={language.code} />
      </div>
      {locked && (
        <motion.p className="transcript" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <b lang={language.code}>{ex.audio.text}</b>
          <span className="romaji">{ex.audio.romanization}</span>
        </motion.p>
      )}
      <Options
        options={ex.options}
        answer={ex.answer}
        locked={locked}
        lang={language.code}
        onPick={(ok) => submit(ok ? { outcome: "correct" } : { outcome: "incorrect", solution: fmt(ex.options[ex.answer]) })}
      />
    </div>
  );
}

export function AudioComprehension({ ex, language, locked, submit }: ExerciseProps<"audio_comprehension">) {
  return (
    <div>
      <ListenOrb text={ex.audio.text} locale={language.ttsLocale} label="Play the recording again" />
      <div className="listen-row">
        <SpeakButton text={ex.audio.text} locale={language.ttsLocale} label="Play the recording slowly" slow />
        <p className="step-hint">Play it as many times as you like.</p>
        <NoVoice text={ex.audio.text} lang={language.code} />
      </div>
      {locked && (
        <motion.div className="transcript" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <b lang={language.code}>{ex.audio.text}</b>
          <span className="romaji">
            {ex.audio.romanization} · {ex.audio.meaning}
          </span>
        </motion.div>
      )}
      <p className="q">{ex.question}</p>
      <Options
        options={ex.options}
        answer={ex.answer}
        locked={locked}
        lang={language.code}
        one
        onPick={(ok) => submit(ok ? { outcome: "correct" } : { outcome: "incorrect", solution: fmt(ex.options[ex.answer]) })}
      />
    </div>
  );
}
