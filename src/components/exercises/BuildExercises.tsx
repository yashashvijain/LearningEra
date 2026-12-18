"use client";

/* Arrange words, sentence building and typed translation. */

import { useMemo, useState } from "react";
import { SpeakButton } from "@/components/audio/SpeakButton";
import { matchesAny, normalize, seededShuffle } from "@/lib/grading";
import { cn } from "@/lib/utils";
import { CheckButton, Prompt, type ExerciseProps } from "./shared";

type Tile = { id: number; text: string; romanization?: string };

function TileBoard({
  tiles,
  placed,
  setPlaced,
  locked,
  lang,
  result,
}: {
  tiles: Tile[];
  placed: number[];
  setPlaced: (p: number[]) => void;
  locked: boolean;
  lang?: string;
  result?: "correct" | "incorrect";
}) {
  const byId = new Map(tiles.map((t) => [t.id, t]));
  const tile = (t: Tile, onClick: () => void, inAnswer: boolean) => (
    <button
      key={t.id}
      type="button"
      disabled={locked}
      onClick={onClick}
      aria-label={inAnswer ? `Remove ${t.text}` : `Add ${t.text}`}
      className="rounded-[10px] border border-border-strong bg-surface px-3.5 py-2 text-left transition-colors hover:bg-surface-2 disabled:cursor-default"
    >
      <span lang={lang} className="block text-lg font-medium">
        {t.text}
      </span>
      {t.romanization && <span className="block text-xs text-muted">{t.romanization}</span>}
    </button>
  );
  return (
    <div className="space-y-5">
      <div
        aria-label="Your answer"
        className={cn(
          "flex min-h-[72px] flex-wrap items-center gap-2 rounded-card border-2 border-dashed p-3",
          result === "correct" ? "border-success bg-success-soft" : result === "incorrect" ? "border-danger bg-danger-soft" : "border-border-strong",
        )}
      >
        {placed.length === 0 && <span className="px-1 text-sm text-muted">Tap the words below to build your answer.</span>}
        {placed.map((id) => tile(byId.get(id)!, () => setPlaced(placed.filter((p) => p !== id)), true))}
      </div>
      <div aria-label="Word bank" className="flex flex-wrap gap-2">
        {tiles.filter((t) => !placed.includes(t.id)).map((t) => tile(t, () => setPlaced([...placed, t.id]), false))}
      </div>
    </div>
  );
}

export function Arrange({ ex, language, locked, submit }: ExerciseProps<"arrange">) {
  const tiles = useMemo(() => seededShuffle(ex.tokens.map((t, id) => ({ id, ...t })), ex.id), [ex]);
  const [placed, setPlaced] = useState<number[]>([]);
  const [res, setRes] = useState<"correct" | "incorrect">();
  const correctText = ex.tokens.map((t) => t.text).join("");
  return (
    <div className="space-y-6">
      <Prompt>
        <p className="text-sm text-muted">Translate into {language.name}</p>
        <p className="mt-1 text-xl font-medium">{ex.translation}</p>
      </Prompt>
      <TileBoard tiles={tiles} placed={placed} setPlaced={setPlaced} locked={locked} lang={language.code} result={res} />
      {!locked && (
        <CheckButton
          disabled={placed.length !== tiles.length}
          onClick={() => {
            const ok = placed.map((id) => tiles.find((t) => t.id === id)!.text).join("") === correctText;
            setRes(ok ? "correct" : "incorrect");
            submit(ok ? { outcome: "correct" } : { outcome: "incorrect", solution: ex.tokens.map((t) => t.text).join(" ") });
          }}
        />
      )}
    </div>
  );
}

export function SentenceBuild({ ex, language, locked, submit }: ExerciseProps<"sentence_build">) {
  const tiles = useMemo(
    () => seededShuffle([...ex.answer, ...ex.distractors].map((text, id) => ({ id, text })), ex.id),
    [ex],
  );
  const [placed, setPlaced] = useState<number[]>([]);
  const [res, setRes] = useState<"correct" | "incorrect">();
  return (
    <div className="space-y-6">
      <Prompt>
        <div className="flex items-center gap-4">
          <SpeakButton text={ex.source.text} locale={language.ttsLocale} label="Play sentence" />
          <div>
            <p lang={language.code} className="text-2xl font-medium">
              {ex.source.text}
            </p>
            {ex.source.romanization && <p className="text-muted">{ex.source.romanization}</p>}
          </div>
        </div>
      </Prompt>
      <TileBoard tiles={tiles} placed={placed} setPlaced={setPlaced} locked={locked} result={res} />
      {!locked && (
        <CheckButton
          disabled={placed.length === 0}
          onClick={() => {
            const built = placed.map((id) => tiles.find((t) => t.id === id)!.text).join(" ");
            const ok = normalize(built) === normalize(ex.answer.join(" "));
            setRes(ok ? "correct" : "incorrect");
            submit(ok ? { outcome: "correct" } : { outcome: "incorrect", solution: ex.source.meaning });
          }}
        />
      )}
    </div>
  );
}

export function Translate({ ex, language, locked, submit }: ExerciseProps<"translate">) {
  const [value, setValue] = useState("");
  const check = () =>
    submit(matchesAny(value, ex.accepted) ? { outcome: "correct" } : { outcome: "incorrect", solution: ex.source.meaning });
  return (
    <div className="space-y-6">
      <Prompt>
        <div className="flex items-center gap-4">
          <SpeakButton text={ex.source.text} locale={language.ttsLocale} label="Play sentence" />
          <div>
            <p lang={language.code} className="text-2xl font-medium">
              {ex.source.text}
            </p>
            {ex.source.romanization && <p className="text-muted">{ex.source.romanization}</p>}
          </div>
        </div>
      </Prompt>
      <div>
        <label htmlFor={`t-${ex.id}`} className="mb-1.5 block text-sm font-medium">
          Your translation
        </label>
        <textarea
          id={`t-${ex.id}`}
          rows={2}
          value={value}
          disabled={locked}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              if (value.trim()) check();
            }
          }}
          placeholder="Type in English"
          autoComplete="off"
          autoCapitalize="sentences"
          className="w-full resize-none rounded-card border border-border-strong bg-surface p-4 text-lg outline-none focus:border-accent-strong disabled:opacity-80"
        />
      </div>
      {!locked && <CheckButton disabled={!value.trim()} onClick={check} />}
    </div>
  );
}
