"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { LanguageCode } from "@/content/types";
import { worldStyle } from "@/content/worlds";
import type { Completion } from "@/lib/badges";
import { formatSeconds } from "@/lib/utils";

export type LessonInfo = { title: string; language: LanguageCode; languageName: string; glyph: string; kind: string; words: { text: string; meaning: string }[] };

const utc = (day: string) => new Date(`${day}T00:00:00Z`);
const sum = (list: Completion[], f: (c: Completion) => number) => list.reduce((n, c) => n + f(c), 0);

/** A month calendar. Pick a day to see how long you learned and exactly which lessons and words. */
export function DayProgress({ completions, lessons, today, joined }: { completions: Completion[]; lessons: Record<string, LessonInfo>; today: string; joined: string }) {
  const [month, setMonth] = useState(today.slice(0, 7));
  const [day, setDay] = useState(today);

  const byDay = new Map<string, Completion[]>();
  for (const c of completions) byDay.set(c.day, [...(byDay.get(c.day) ?? []), c]);

  const first = utc(`${month}-01`);
  const count = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const lead = (first.getUTCDay() + 6) % 7;
  const days = Array.from({ length: count }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`);
  const shift = (n: number) => {
    const m = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + n, 1)).toISOString().slice(0, 7);
    setMonth(m);
    // Select the latest active day of that month, or its first day.
    const active = [...byDay.keys()].filter((d) => d.startsWith(m)).sort().at(-1);
    setDay(m === today.slice(0, 7) ? today : (active ?? `${m}-01`));
  };
  const minMonth = [joined, completions.at(-1)?.day ?? today].sort()[0].slice(0, 7);

  const inMonth = completions.filter((c) => c.day.startsWith(month));
  const activeDays = new Set(inMonth.map((c) => c.day)).size;
  const list = byDay.get(day) ?? [];
  const correct = sum(list, (c) => c.correct);
  const total = sum(list, (c) => c.total);
  const longDate = (d: string) => utc(d).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
  const level = (s: number) => (s === 0 ? "" : s < 300 ? "l1" : s < 900 ? "l2" : "l3");

  return (
    <div className="day-grid">
      <div className="panel">
        <div className="month-head">
          <button type="button" onClick={() => shift(-1)} disabled={month <= minMonth} aria-label="Previous month">
            <ChevronLeft size={20} aria-hidden />
          </button>
          <h2 aria-live="polite">{first.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" })}</h2>
          <button type="button" onClick={() => shift(1)} disabled={month >= today.slice(0, 7)} aria-label="Next month">
            <ChevronRight size={20} aria-hidden />
          </button>
        </div>
        <div className="month">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
            <span key={d}>{d}</span>
          ))}
          {days.map((d, i) => {
            const items = byDay.get(d) ?? [];
            const secs = sum(items, (c) => c.seconds);
            const lv = items.length ? level(Math.max(secs, 1)) : "";
            return (
              <button
                key={d}
                type="button"
                className={`day ${lv} ${d === today ? "today" : ""}`}
                style={i === 0 ? { gridColumnStart: lead + 1 } : undefined}
                disabled={d > today}
                aria-pressed={d === day}
                aria-label={`${longDate(d)}: ${items.length ? `${items.length} ${items.length === 1 ? "lesson" : "lessons"}, ${formatSeconds(secs)}` : "no lessons"}`}
                onClick={() => setDay(d)}
              >
                {i + 1}
                {items.length > 0 && <small>{secs < 60 ? "<1m" : `${Math.round(secs / 60)}m`}</small>}
              </button>
            );
          })}
        </div>
        <p className="month-sum">
          This month: <b>{activeDays}</b> active {activeDays === 1 ? "day" : "days"} · <b>{inMonth.length}</b> {inMonth.length === 1 ? "lesson" : "lessons"} ·{" "}
          <b>{formatSeconds(sum(inMonth, (c) => c.seconds))}</b> · <b>{sum(inMonth, (c) => c.xp)}</b> XP
        </p>
      </div>

      <div className="panel" aria-live="polite">
        <h2>{day === today ? `Today, ${longDate(day)}` : longDate(day)}</h2>
        {list.length === 0 ? (
          <>
            <p className="muted">{day === today ? "Nothing yet today. Finish a lesson and it will show up here." : "No lessons on this day."}</p>
            {day === today && (
              <Link href="/learn" className="btn">
                Start a lesson
              </Link>
            )}
          </>
        ) : (
          <>
            <dl className="day-stats">
              <div>
                <dt>Time</dt>
                <dd>{formatSeconds(sum(list, (c) => c.seconds))}</dd>
              </div>
              <div>
                <dt>Lessons</dt>
                <dd>{list.length}</dd>
              </div>
              <div>
                <dt>XP</dt>
                <dd>{sum(list, (c) => c.xp)}</dd>
              </div>
              <div>
                <dt>First try</dt>
                <dd>{total ? Math.round((correct / total) * 100) : 0}%</dd>
              </div>
            </dl>
            <ul className="day-list">
              {list.map((c, i) => {
                const l = lessons[c.lessonId];
                return (
                  <li key={`${c.time}-${i}`} style={l ? worldStyle(l.language) : undefined}>
                    <span className="badge" lang={l?.language} aria-hidden>
                      {l?.glyph ?? "?"}
                    </span>
                    <div>
                      <b>{l?.title ?? c.lessonId}</b>
                      <small>
                        {l ? `${l.languageName} · ${l.kind} · ` : ""}
                        {c.time} · {formatSeconds(c.seconds)} · {c.correct}/{c.total} first try
                      </small>
                      {l && l.words.length > 0 && (
                        <div className="day-words" aria-label="Words in this lesson">
                          {l.words.map((w) => (
                            <span key={w.text}>
                              <b lang={l.language}>{w.text}</b> {w.meaning}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <span className="xp">+{c.xp} XP</span>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
