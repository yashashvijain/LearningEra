"use client";

/* Image-to-word, word-to-image, multiple choice, fill in the blank,
   listening and audio comprehension: all single-answer choice exercises. */

import { useState } from "react";
import type { Choice } from "@/content/types";
import { Illustration } from "@/components/illustrations/Illustration";
import { SpeakButton } from "@/components/audio/SpeakButton";
import { cn } from "@/lib/utils";
import { CheckButton, ChoiceButton, Prompt, choiceState, choiceTone, type ExerciseProps, type Result } from "./shared";

const fmt = (c: Choice) => (c.romanization ? `${c.text} (${c.romanization})` : c.text);

function useChoice(answer: number, options: Choice[], submit: (r: Result) => void) {
  const [sel, setSel] = useState<number | null>(null);
  const check = () => submit(sel === answer ? { outcome: "correct" } : { outcome: "incorrect", solution: fmt(options[answer]) });
  return { sel, setSel, check };
}

function Options({
  options,
  answer,
  sel,
  setSel,
  locked,
  lang,
  cols = 2,
}: {
  options: Choice[];
  answer: number;
  sel: number | null;
  setSel: (i: number) => void;
  locked: boolean;
  lang: string;
  cols?: 1 | 2;
}) {
  return (
    <div className={cn("grid gap-3", cols === 2 && "sm:grid-cols-2")}>
      {options.map((o, i) => (
        <ChoiceButton key={i} index={i} choice={o} lang={lang} state={choiceState(i, sel, answer, locked)} onClick={() => setSel(i)} disabled={locked} />
      ))}
    </div>
  );
}

export function ImageToWord({ ex, language, locked, submit }: ExerciseProps<"image_to_word">) {
  const c = useChoice(ex.answer, ex.options, submit);
  return (
    <div className="space-y-6">
      <div className="grid place-items-center rounded-card border border-border bg-surface py-6">
        <Illustration name={ex.image} size={150} label="Picture to match" />
      </div>
      <Options options={ex.options} answer={ex.answer} sel={c.sel} setSel={c.setSel} locked={locked} lang={language.code} />
      {!locked && <CheckButton disabled={c.sel === null} onClick={c.check} />}
    </div>
  );
}

export function WordToImage({ ex, language, locked, submit }: ExerciseProps<"word_to_image">) {
  const [sel, setSel] = useState<number | null>(null);
  return (
    <div className="space-y-6">
      <Prompt>
        <div className="flex items-center gap-4">
          <SpeakButton text={ex.word.text} locale={language.ttsLocale} label={`Play ${ex.word.romanization ?? ex.word.text}`} size="lg" />
          <div>
            <p lang={language.code} className="text-3xl font-semibold">
              {ex.word.text}
            </p>
            {ex.word.romanization && <p className="text-muted">{ex.word.romanization}</p>}
          </div>
        </div>
      </Prompt>
      <div className="grid grid-cols-2 gap-3">
        {ex.options.map((o, i) => (
          <button
            key={i}
            type="button"
            disabled={locked}
            onClick={() => setSel(i)}
            aria-pressed={sel === i}
            aria-label={o.label}
            className={cn("grid place-items-center rounded-card border p-4 transition-colors", choiceTone[choiceState(i, sel, ex.answer, locked)])}
          >
            <Illustration name={o.illustration} size={96} />
          </button>
        ))}
      </div>
      {!locked && (
        <CheckButton
          disabled={sel === null}
          onClick={() => submit(sel === ex.answer ? { outcome: "correct" } : { outcome: "incorrect", solution: ex.options[ex.answer].label })}
        />
      )}
    </div>
  );
}

export function MultipleChoice({ ex, language, locked, submit }: ExerciseProps<"multiple_choice">) {
  const c = useChoice(ex.answer, ex.options, submit);
  return (
    <div className="space-y-6">
      <Prompt>
        <p className="text-xl font-medium">{ex.question}</p>
      </Prompt>
      <Options options={ex.options} answer={ex.answer} sel={c.sel} setSel={c.setSel} locked={locked} lang={language.code} />
      {!locked && <CheckButton disabled={c.sel === null} onClick={c.check} />}
    </div>
  );
}

export function FillBlank({ ex, language, locked, submit }: ExerciseProps<"fill_blank">) {
  const c = useChoice(ex.answer, ex.options, submit);
  const shown = c.sel === null ? null : ex.options[c.sel];
  return (
    <div className="space-y-6">
      <Prompt>
        <p lang={language.code} className="flex flex-wrap items-center gap-1 text-2xl font-medium">
          <span>{ex.before}</span>
          <span
            className={cn(
              "inline-flex min-w-24 items-center justify-center rounded-md border-b-2 px-2 py-0.5",
              shown ? "border-accent-strong text-accent-ink" : "border-border-strong text-transparent",
            )}
          >
            {shown?.text ?? "＿＿"}
          </span>
          <span>{ex.after}</span>
        </p>
        <p className="mt-3 text-muted">{ex.translation}</p>
      </Prompt>
      <Options options={ex.options} answer={ex.answer} sel={c.sel} setSel={c.setSel} locked={locked} lang={language.code} cols={1} />
      {!locked && <CheckButton disabled={c.sel === null} onClick={c.check} />}
    </div>
  );
}

export function Listening({ ex, language, locked, submit }: ExerciseProps<"listening">) {
  const c = useChoice(ex.answer, ex.options, submit);
  return (
    <div className="space-y-6">
      <Prompt>
        <div className="flex flex-col items-center gap-3 py-2">
          <div className="flex items-center gap-3">
            <SpeakButton text={ex.audio.text} locale={language.ttsLocale} label="Play audio" size="lg" />
            <SpeakButton text={ex.audio.text} locale={language.ttsLocale} label="Play audio slowly" slow />
          </div>
          {locked && (
            <p className="anim-rise text-center">
              <span lang={language.code} className="text-xl font-semibold">
                {ex.audio.text}
              </span>
              <span className="block text-sm text-muted">{ex.audio.romanization}</span>
            </p>
          )}
        </div>
      </Prompt>
      <Options options={ex.options} answer={ex.answer} sel={c.sel} setSel={c.setSel} locked={locked} lang={language.code} />
      {!locked && <CheckButton disabled={c.sel === null} onClick={c.check} />}
    </div>
  );
}

export function AudioComprehension({ ex, language, locked, submit }: ExerciseProps<"audio_comprehension">) {
  const c = useChoice(ex.answer, ex.options, submit);
  return (
    <div className="space-y-6">
      <Prompt>
        <div className="flex items-center gap-3">
          <SpeakButton text={ex.audio.text} locale={language.ttsLocale} label="Play recording" size="lg" />
          <SpeakButton text={ex.audio.text} locale={language.ttsLocale} label="Play recording slowly" slow />
          <p className="text-sm text-muted">Play it as many times as you like.</p>
        </div>
        {locked && (
          <div className="anim-rise mt-4 border-t border-border pt-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Transcript</p>
            <p lang={language.code} className="mt-1 text-lg font-medium">
              {ex.audio.text}
            </p>
            <p className="text-sm text-muted">{ex.audio.romanization}</p>
            <p className="text-sm">{ex.audio.meaning}</p>
          </div>
        )}
      </Prompt>
      <p className="text-lg font-medium">{ex.question}</p>
      <Options options={ex.options} answer={ex.answer} sel={c.sel} setSel={c.setSel} locked={locked} lang={language.code} cols={1} />
      {!locked && <CheckButton disabled={c.sel === null} onClick={c.check} />}
    </div>
  );
}
