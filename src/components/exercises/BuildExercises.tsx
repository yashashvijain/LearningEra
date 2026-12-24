"use client";

/* Arrange words, sentence building and typed translation. */

import { useEffect, useMemo, useState } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { SpeakButton } from "@/components/audio/SpeakButton";
import { matchesAny, normalize, seededShuffle } from "@/lib/grading";
import { speak } from "@/lib/speech";
import { Bubble, SHAKE, type ExerciseProps } from "./shared";

type Tile = { id: number; text: string; romanization?: string };

/** Learning Era sentence forge: tap tiles and they fly onto the answer line. */
function Forge({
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
  result?: "right" | "wrong";
}) {
  const byId = new Map(tiles.map((t) => [t.id, t]));
  const toggle = (id: number) => {
    if (locked) return;
    setPlaced(placed.includes(id) ? placed.filter((p) => p !== id) : [...placed, id]);
  };
  const face = (t: Tile) => (
    <>
      <span lang={lang}>{t.text}</span>
      {t.romanization && <small>{t.romanization}</small>}
    </>
  );
  const spring = { type: "spring", stiffness: 400, damping: 30 } as const;
  return (
    <LayoutGroup>
      <motion.div className={`answer-line ${result ?? ""}`} aria-label="Your answer" animate={result === "wrong" ? SHAKE : {}}>
        {placed.map((id) => {
          const t = byId.get(id)!;
          return (
            <motion.button layoutId={`t${id}`} key={id} type="button" className="tile" onClick={() => toggle(id)} transition={spring} aria-label={`Remove ${t.text}`} disabled={locked}>
              {face(t)}
            </motion.button>
          );
        })}
        {!placed.length && <span className="placeholder">Tap the words below</span>}
      </motion.div>
      <div className="tile-pool" aria-label="Word bank">
        {tiles.map((t) => (
          <span key={t.id} className="tile-slot">
            {!placed.includes(t.id) && (
              <motion.button layoutId={`t${t.id}`} type="button" className="tile" onClick={() => toggle(t.id)} whileHover={{ y: -3 }} transition={spring} aria-label={`Add ${t.text}`} disabled={locked}>
                {face(t)}
              </motion.button>
            )}
            <span className="tile ghost" aria-hidden="true">
              {face(t)}
            </span>
          </span>
        ))}
      </div>
    </LayoutGroup>
  );
}

export function Arrange({ ex, language, locked, submit }: ExerciseProps<"arrange">) {
  const tiles = useMemo(() => seededShuffle(ex.tokens.map((t, id) => ({ id, ...t })), ex.id), [ex]);
  const [placed, setPlaced] = useState<number[]>([]);
  const [res, setRes] = useState<"right" | "wrong">();
  const correctText = ex.tokens.map((t) => t.text).join("");
  return (
    <div>
      <Bubble>
        <span>
          <span className="romaji" style={{ marginTop: 0 }}>
            Build this in {language.name}
          </span>
          {ex.translation}
        </span>
      </Bubble>
      <Forge tiles={tiles} placed={placed} setPlaced={setPlaced} locked={locked} lang={language.code} result={res} />
      {!locked && (
        <button
          type="button"
          className="btn btn-lg"
          disabled={placed.length !== tiles.length}
          onClick={() => {
            const ok = placed.map((id) => tiles.find((t) => t.id === id)!.text).join("") === correctText;
            setRes(ok ? "right" : "wrong");
            submit(ok ? { outcome: "correct" } : { outcome: "incorrect", solution: ex.tokens.map((t) => t.text).join(" ") });
          }}
        >
          Check
        </button>
      )}
    </div>
  );
}

/** Prompt bubble: the sentence in the target language, or (listenOnly) only its audio. */
function SourceBubble({ source, listenOnly, language }: { source: { text: string; romanization?: string }; listenOnly?: boolean; language: ExerciseProps<"translate">["language"] }) {
  useEffect(() => {
    if (!listenOnly) return;
    const t = setTimeout(() => void speak(source.text, language.ttsLocale, 0.95), 350);
    return () => clearTimeout(t);
  }, [listenOnly, source.text, language.ttsLocale]);
  if (listenOnly)
    return (
      <Bubble>
        <SpeakButton text={source.text} locale={language.ttsLocale} label="Play the sentence" />
        <SpeakButton text={source.text} locale={language.ttsLocale} label="Play the sentence slowly" slow />
        <span>Listen as many times as you like.</span>
      </Bubble>
    );
  return (
    <Bubble>
      <SpeakButton text={source.text} locale={language.ttsLocale} label="Play sentence" />
      <span>
        <span className="native" lang={language.code}>
          {source.text}
        </span>
        {source.romanization && <span className="romaji">{source.romanization}</span>}
      </span>
    </Bubble>
  );
}

export function SentenceBuild({ ex, language, locked, submit }: ExerciseProps<"sentence_build">) {
  const tiles = useMemo(() => seededShuffle([...ex.answer, ...ex.distractors].map((text, id) => ({ id, text })), ex.id), [ex]);
  const [placed, setPlaced] = useState<number[]>([]);
  const [res, setRes] = useState<"right" | "wrong">();
  return (
    <div>
      <SourceBubble source={ex.source} listenOnly={ex.listenOnly} language={language} />
      <Forge tiles={tiles} placed={placed} setPlaced={setPlaced} locked={locked} result={res} />
      {!locked && (
        <button
          type="button"
          className="btn btn-lg"
          disabled={placed.length === 0}
          onClick={() => {
            const built = placed.map((id) => tiles.find((t) => t.id === id)!.text).join(" ");
            const ok = normalize(built) === normalize(ex.answer.join(" "));
            setRes(ok ? "right" : "wrong");
            submit(ok ? { outcome: "correct" } : { outcome: "incorrect", solution: ex.listenOnly ? ex.answer.join(" ") : ex.source.meaning });
          }}
        >
          Check
        </button>
      )}
    </div>
  );
}

export function Translate({ ex, language, locked, submit }: ExerciseProps<"translate">) {
  const [value, setValue] = useState("");
  const [res, setRes] = useState<"right" | "wrong">();
  const check = () => {
    const ok = matchesAny(value, ex.accepted);
    setRes(ok ? "right" : "wrong");
    submit(ok ? { outcome: "correct" } : { outcome: "incorrect", solution: ex.listenOnly ? ex.source.text : ex.source.meaning });
  };
  return (
    <div>
      <SourceBubble source={ex.source} listenOnly={ex.listenOnly} language={language} />
      <label htmlFor={`t-${ex.id}`} className="sr-only">
        Your translation
      </label>
      <motion.textarea
        id={`t-${ex.id}`}
        rows={2}
        value={value}
        disabled={locked}
        animate={res === "wrong" ? SHAKE : {}}
        style={res ? { borderColor: res === "right" ? "var(--ok)" : "var(--no)" } : undefined}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            // Keep this Enter from also reaching the lesson's "Enter = continue" shortcut.
            e.stopPropagation();
            if (value.trim() && !locked) check();
          }
        }}
        placeholder={ex.listenOnly ? "Type what you hear" : "Type it in English"}
        autoComplete="off"
        autoCapitalize="sentences"
        className="type-box"
      />
      {!locked && (
        <button type="button" className="btn btn-lg" disabled={!value.trim()} onClick={check}>
          Check
        </button>
      )}
    </div>
  );
}
