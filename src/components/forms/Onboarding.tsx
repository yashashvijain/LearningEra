"use client";

import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Language } from "@/content/types";
import { WORLDS } from "@/content/worlds";
import { Button } from "@/components/ui/Button";
import { FormNotice } from "./AuthCard";
import { saveOnboarding } from "@/lib/actions/profile";

const LEVELS = [
  { id: "new", title: "I'm completely new", text: "Start from the very first lesson." },
  { id: "some", title: "I know a few words", text: "Start at the beginning; you'll move quickly." },
];
const GOALS = [5, 10, 15, 20];

export function Onboarding({ languages }: { languages: Language[] }) {
  const [step, setStep] = useState(0);
  const [lang, setLang] = useState<string | null>(null);
  const [level, setLevel] = useState<string | null>(null);
  const [goal, setGoal] = useState<number | null>(10);
  const canContinue = [lang, level, goal][step] != null;
  const [saving, startSaving] = useTransition();
  const [error, setError] = useState<string>();
  const finish = () =>
    startSaving(async () => {
      const r = await saveOnboarding(lang!, goal!);
      if (r?.error) setError(r.error);
    });

  return (
    <motion.div className="start-card wide" initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
      <div className="lesson-bar" role="progressbar" aria-label={`Step ${step + 1} of 3`} aria-valuemin={1} aria-valuemax={3} aria-valuenow={step + 1}>
        <motion.i animate={{ width: `${((step + 1) / 3) * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
      </div>
      <p className="field-hint">Step {step + 1} of 3</p>

      <AnimatePresence mode="wait">
        <motion.section key={step} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }}>
          {step === 0 && (
            <>
              <h1 style={{ fontSize: 32, marginTop: 18 }}>Which world will you enter?</h1>
              <div className="pick-grid" role="radiogroup" aria-label="Language">
                {languages.map((l) => (
                  <Pick key={l.code} selected={lang === l.code} onSelect={() => setLang(l.code)}>
                    <span className="badge" style={{ width: 40, height: 40, fontSize: 20, background: WORLDS[l.code].color, color: WORLDS[l.code].onColor, marginBottom: 8 }} lang={l.code}>
                      {l.glyph}
                    </span>
                    <b>{l.name}</b>
                    <small lang={l.code}>{l.nativeName}</small>
                  </Pick>
                ))}
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <h1 style={{ fontSize: 32, marginTop: 18 }}>How much do you know already?</h1>
              <div className="pick-grid" role="radiogroup" aria-label="Starting level">
                {LEVELS.map((l) => (
                  <Pick key={l.id} selected={level === l.id} onSelect={() => setLevel(l.id)}>
                    <b>{l.title}</b>
                    <small>{l.text}</small>
                  </Pick>
                ))}
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <h1 style={{ fontSize: 32, marginTop: 18 }}>Choose a daily goal</h1>
              <div className="pick-grid" role="radiogroup" aria-label="Daily goal">
                {GOALS.map((g) => (
                  <Pick key={g} selected={goal === g} onSelect={() => setGoal(g)}>
                    <b style={{ fontSize: 30 }}>{g}</b>
                    <small>min / day</small>
                  </Pick>
                ))}
              </div>
              <p className="field-hint">You can change this any time in Settings.</p>
            </>
          )}
        </motion.section>
      </AnimatePresence>

      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginTop: 28 }}>
        <Button variant="ghost" onClick={() => setStep((s) => s - 1)} disabled={step === 0}>
          Back
        </Button>
        <Button disabled={!canContinue || saving} onClick={() => (step < 2 ? setStep((s) => s + 1) : finish())}>
          {step < 2 ? "Continue" : saving ? "Saving…" : "Go to my dashboard"}
        </Button>
      </div>
      {error && <FormNotice tone="error">{error}</FormNotice>}
    </motion.div>
  );
}

function Pick({ selected, onSelect, children }: { selected: boolean; onSelect: () => void; children: React.ReactNode }) {
  return (
    <motion.button type="button" role="radio" aria-checked={selected} onClick={onSelect} className={`pick ${selected ? "on" : ""}`} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
      {children}
    </motion.button>
  );
}
