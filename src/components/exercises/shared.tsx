"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { Choice, Exercise, Language, Lesson } from "@/content/types";

export type Result = { outcome: "correct" | "incorrect" | "practice"; solution?: string; note?: string };

export type ExerciseProps<T extends Exercise["type"]> = {
  ex: Extract<Exercise, { type: T }>;
  lesson: Lesson;
  language: Language;
  /** True once the answer has been submitted: inputs lock and show right/wrong. */
  locked: boolean;
  submit: (r: Result) => void;
};

export const fmt = (c: Choice) => (c.romanization ? `${c.text} (${c.romanization})` : c.text);

export const SHAKE = { x: [0, -10, 10, -6, 6, 0] };

/** Lets learners press 1, 2, 3… to choose the answer with that number. */
export function useNumberKeys(pick: (index: number) => void) {
  const ref = useRef(pick);
  useEffect(() => {
    ref.current = pick;
  });
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const n = Number(e.key);
      if (Number.isInteger(n) && n >= 1) ref.current(n - 1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
}

/** Learning Era answer buttons: pick one and it's checked straight away. */
export function Options({
  options,
  answer,
  locked,
  onPick,
  lang,
  one = false,
  onSelect,
}: {
  options: Choice[];
  answer: number;
  locked: boolean;
  onPick: (correct: boolean, index: number) => void;
  lang?: string;
  one?: boolean;
  onSelect?: (index: number) => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const pick = (n: number) => {
    if (locked || picked != null || n >= options.length) return;
    setPicked(n);
    onSelect?.(n);
    onPick(n === answer, n);
  };
  useNumberKeys(pick);
  return (
    <div className={`options ${one ? "one" : ""}`}>
      {options.map((o, n) => {
        const state = picked == null ? "" : n === answer ? "right" : n === picked ? "wrong" : "dim";
        return (
          <motion.button
            key={`${o.text}-${n}`}
            type="button"
            className={`opt ${state}`}
            disabled={locked || picked != null}
            initial={{ opacity: 0, y: 16 }}
            animate={state === "wrong" ? { ...SHAKE, opacity: 1, y: 0 } : { opacity: 1, y: 0, scale: state === "right" ? 1.04 : 1 }}
            transition={{ delay: picked == null ? n * 0.06 : 0 }}
            whileHover={picked == null && !locked ? { y: -3 } : {}}
            whileTap={{ scale: 0.97 }}
            onClick={() => pick(n)}
          >
            <span className="opt-key" aria-hidden>
              {n + 1}
            </span>
            <span lang={o.romanization ? lang : undefined}>{o.text}</span>
            {o.romanization && <span className="romaji">{o.romanization}</span>}
          </motion.button>
        );
      })}
    </div>
  );
}

/** Speech bubble holding the prompt. */
export function Bubble({ children }: { children: React.ReactNode }) {
  return <div className="prompt-bubble">{children}</div>;
}
