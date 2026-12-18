"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import type { Language } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { PreviewNotice, ProgressBar } from "@/components/ui/primitives";
import { LanguageGlyph } from "@/components/marketing/LanguageCard";
import { cn } from "@/lib/utils";

const LEVELS = [
  { id: "new", title: "I'm completely new", text: "Start from the very first lesson." },
  { id: "some", title: "I know a few words", text: "Start at the beginning; you'll move quickly." },
];
const GOALS = [5, 10, 15, 20];

export function Onboarding({ languages }: { languages: Language[] }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [lang, setLang] = useState<string | null>(null);
  const [level, setLevel] = useState<string | null>(null);
  const [goal, setGoal] = useState<number | null>(10);
  const canContinue = [lang, level, goal][step] != null;

  return (
    <div className="w-full max-w-2xl">
      <ProgressBar value={(step + 1) / 3} label={`Step ${step + 1} of 3`} />
      <p className="mt-3 text-sm text-muted">Step {step + 1} of 3</p>

      {step === 0 && (
        <Step title="Which language would you like to learn?">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Language">
            {languages.map((l) => (
              <Option key={l.code} selected={lang === l.code} onSelect={() => setLang(l.code)}>
                <LanguageGlyph language={l} size="sm" />
                <span>
                  <span className="block font-semibold">{l.name}</span>
                  <span lang={l.code} className="block text-sm text-muted">
                    {l.nativeName}
                  </span>
                </span>
              </Option>
            ))}
          </div>
        </Step>
      )}

      {step === 1 && (
        <Step title="How much do you know already?">
          <div className="grid gap-3" role="radiogroup" aria-label="Starting level">
            {LEVELS.map((l) => (
              <Option key={l.id} selected={level === l.id} onSelect={() => setLevel(l.id)}>
                <span>
                  <span className="block font-semibold">{l.title}</span>
                  <span className="block text-sm text-muted">{l.text}</span>
                </span>
              </Option>
            ))}
          </div>
        </Step>
      )}

      {step === 2 && (
        <Step title="Choose a daily goal">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" role="radiogroup" aria-label="Daily goal">
            {GOALS.map((g) => (
              <Option key={g} selected={goal === g} onSelect={() => setGoal(g)} center>
                <span>
                  <span className="block text-2xl font-bold">{g}</span>
                  <span className="block text-sm text-muted">min / day</span>
                </span>
              </Option>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">You can change this any time in Settings.</p>
        </Step>
      )}

      <div className="mt-8 flex items-center justify-between">
        <Button variant="ghost" onClick={() => setStep((s) => s - 1)} disabled={step === 0}>
          Back
        </Button>
        <Button
          disabled={!canContinue}
          onClick={() => (step < 2 ? setStep((s) => s + 1) : router.push("/dashboard"))}
        >
          {step < 2 ? "Continue" : "Go to my dashboard"}
        </Button>
      </div>
      <PreviewNotice className="mt-6">Your choices are saved to your account once accounts are connected (Phase 3).</PreviewNotice>
    </div>
  );
}

function Step({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="anim-rise mt-6">
      <h1 className="mb-6 text-2xl font-bold tracking-tight">{title}</h1>
      {children}
    </section>
  );
}

function Option({
  selected,
  onSelect,
  children,
  center,
}: {
  selected: boolean;
  onSelect: () => void;
  children: React.ReactNode;
  center?: boolean;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        "relative flex items-center gap-3 rounded-card border bg-surface p-4 text-left transition-colors",
        center && "justify-center text-center",
        selected ? "border-accent-strong bg-accent-soft" : "border-border hover:border-border-strong",
      )}
    >
      {children}
      {selected && <Check size={16} className="absolute right-3 top-3 text-accent-ink" aria-hidden />}
    </button>
  );
}
