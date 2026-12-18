"use client";

import type { Choice, Exercise, Language, Lesson } from "@/content/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export type Result = { outcome: "correct" | "incorrect" | "practice"; solution?: string; note?: string };

export type ExerciseProps<T extends Exercise["type"]> = {
  ex: Extract<Exercise, { type: T }>;
  lesson: Lesson;
  language: Language;
  /** True once the answer has been submitted: inputs lock and show right/wrong. */
  locked: boolean;
  submit: (r: Result) => void;
};

export type ChoiceState = "idle" | "selected" | "correct" | "wrong" | "dim";

export function choiceState(i: number, selected: number | null, answer: number, locked: boolean): ChoiceState {
  if (!locked) return selected === i ? "selected" : "idle";
  if (i === answer) return "correct";
  if (i === selected) return "wrong";
  return "dim";
}

export const choiceTone: Record<ChoiceState, string> = {
  idle: "border-border bg-surface hover:border-border-strong",
  selected: "border-accent-strong bg-accent-soft",
  correct: "border-success bg-success-soft",
  wrong: "border-danger bg-danger-soft",
  dim: "border-border bg-surface opacity-60",
};

/** A text choice: native script (+ romanization) or plain English. */
export function ChoiceButton({
  choice,
  lang,
  state,
  onClick,
  disabled,
  index,
}: {
  choice: Choice;
  lang?: string;
  state: ChoiceState;
  onClick: () => void;
  disabled: boolean;
  index: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={state === "selected"}
      className={cn(
        "flex w-full items-center gap-3 rounded-card border px-4 py-3.5 text-left transition-colors disabled:cursor-default",
        choiceTone[state],
      )}
    >
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-border-strong text-xs text-muted" aria-hidden>
        {index + 1}
      </span>
      <span className="min-w-0">
        <span lang={choice.romanization ? lang : undefined} className="block text-[17px] font-medium">
          {choice.text}
        </span>
        {choice.romanization && <span className="block text-sm text-muted">{choice.romanization}</span>}
      </span>
    </button>
  );
}

export function CheckButton({ disabled, onClick, label = "Check" }: { disabled: boolean; onClick: () => void; label?: string }) {
  return (
    <Button size="lg" className="w-full sm:w-auto sm:min-w-40" disabled={disabled} onClick={onClick}>
      {label}
    </Button>
  );
}

export function Prompt({ children }: { children: React.ReactNode }) {
  return <div className="rounded-card border border-border bg-surface p-5 sm:p-6">{children}</div>;
}
