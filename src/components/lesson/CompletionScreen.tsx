"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, motion } from "framer-motion";
import confetti from "canvas-confetti";
import type { Language, Lesson } from "@/content/types";
import { WORLDS, worldStyle } from "@/content/worlds";
import { BadgeArt } from "@/components/app/BadgeArt";
import { Scape } from "@/components/lv/Scape";
import { Stars } from "@/components/lv/bits";
import { recordLesson, type SaveResult } from "@/lib/actions/progress";


/** Learning Era lesson summary: confetti, stars and an XP count-up. */
export function CompletionScreen({
  lesson,
  language,
  correct,
  graded,
  retried,
  seconds,
  next,
  exitHref,
}: {
  lesson: Lesson;
  language: Language;
  correct: number;
  graded: number;
  retried: number;
  seconds: number;
  next: { id: string; title: string } | null;
  exitHref: string;
}) {
  const [save, setSave] = useState<SaveResult | null>(null);
  const sent = useRef(false);
  const xp = save?.saved ? save.xp : 0;
  const accuracy = graded ? Math.round((correct / graded) * 100) : 100;
  const stars = accuracy === 100 ? 3 : accuracy >= 70 ? 2 : 1;
  const mins = Math.max(1, Math.round(seconds / 60));
  const words = lesson.vocab.filter((v) => !v.tokens);
  const missed = graded - correct;
  const xpRef = useRef<HTMLElement>(null);
  const w = WORLDS[language.code];

  // Save once, even if React runs this effect twice in development.
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    recordLesson(lesson.id, graded ? correct : 1, Math.max(graded, 1), seconds, Intl.DateTimeFormat().resolvedOptions().timeZone).then(setSave, () => setSave({ saved: false, reason: "error" }));
  }, [lesson.id, correct, graded, seconds]);

  useEffect(() => {
    const colors = [w.color, "#ffffff", "#ffc53d"];
    confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 }, colors, disableForReducedMotion: true });
    const t = setTimeout(() => confetti({ particleCount: 80, angle: 60, spread: 60, origin: { x: 0 }, colors, disableForReducedMotion: true }), 300);
    const t2 = setTimeout(() => confetti({ particleCount: 80, angle: 120, spread: 60, origin: { x: 1 }, colors, disableForReducedMotion: true }), 500);
    const ctl = animate(0, xp, {
      duration: 1.2,
      delay: 0.4,
      onUpdate: (v) => {
        if (xpRef.current) xpRef.current.textContent = `+${Math.round(v)}`;
      },
    });
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
      ctl.stop();
    };
  }, [xp, w.color]);

  return (
    <main id="main" className="summary" style={worldStyle(language.code)}>
      <Scape name={language.code} fixed />
      <motion.div className="summary-card" initial={{ scale: 0.8, opacity: 0, y: 40 }} animate={{ scale: 1, opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 160, damping: 16 }}>
        <motion.div className="summary-icon" initial={{ rotateY: 0 }} animate={{ rotateY: 360 }} transition={{ duration: 1.2, delay: 0.2 }} lang={language.code} aria-hidden>
          {language.glyph}
        </motion.div>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 44px)" }}>Lesson complete</h1>
        <p className="sub" style={{ margin: "0 auto" }}>
          {lesson.title} · {w.world}
        </p>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6, type: "spring" }} style={{ marginTop: 18 }}>
          <Stars n={stars} size={44} />
        </motion.div>
        <dl className="summary-stats">
          <div>
            <dt>XP earned</dt>
            <dd ref={xpRef}>+0</dd>
          </div>
          <div>
            <dt>First-try accuracy</dt>
            <dd>{accuracy}%</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>{mins} min</dd>
          </div>
        </dl>
        <p className="step-hint">
          {correct} of {graded} right on the first try
        </p>
        {retried > 0 && (
          <p className="step-hint">
            You went back to {missed} {missed === 1 ? "question" : "questions"} and got {missed === 1 ? "it" : "them all"} right in the end
            {retried > missed && ` (${retried} retries)`}.
          </p>
        )}

        {words.length > 0 && (
          <ul className="summary-words" aria-label="Words from this lesson">
            {words.map((v) => (
              <li key={v.id}>
                <b lang={language.code}>{v.text}</b> · {v.meaning}
              </li>
            ))}
          </ul>
        )}

        {save?.saved && save.badges.length > 0 && (
          <div className="new-badges" role="status">
            {save.badges.map((b) => (
              <motion.div key={b.id} className="new-badge" initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", delay: 0.2 }}>
                <BadgeArt badge={b} size={52} />
                <span>
                  <small>New badge</small>
                  <b>
                    {b.title}
                    {b.tiers.length > 1 && `, level ${b.level}`}
                  </b>
                </span>
              </motion.div>
            ))}
          </div>
        )}

        <p className="step-hint" role="status" style={{ marginTop: 18 }}>
          {!save && "Saving your progress…"}
          {save?.saved && (save.xp > 0 ? `Saved to your profile · ${save.streak} day streak` : `Saved · you've already earned XP for this lesson today · ${save.streak} day streak`)}
          {save && !save.saved && save.reason === "signed-out" && (
            <>
              <Link href="/signup">Create an account</Link> or <Link href="/login">log in</Link> to save XP and progress.
            </>
          )}
          {save && !save.saved && save.reason === "error" && "We couldn't save this lesson. Your connection may have dropped."}
        </p>

        <div className="summary-btns">
          <Link href={exitHref} className="btn btn-ghost btn-lg">
            Back to path
          </Link>
          {next && (
            <Link href={`/lesson/${next.id}`} className="btn btn-lg" autoFocus>
              Next lesson
            </Link>
          )}
        </div>
      </motion.div>
    </main>
  );
}
