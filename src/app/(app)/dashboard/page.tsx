import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Illustration } from "@/components/illustrations/Illustration";
import { BadgeArt } from "@/components/app/BadgeArt";
import { WeekBars } from "@/components/app/Charts";
import { SpeakButton } from "@/components/audio/SpeakButton";
import { Flame, Loader } from "@/components/lv/bits";
import { PageHead } from "@/components/lv/PageHead";
import { WorldCards } from "@/components/lv/WorldCards";
import { LANGUAGES, allLessons, allModeLessons, findLesson, getCoreCourse, getLanguage } from "@/content";
import { WORLDS, worldStyle } from "@/content/worlds";
import { badgesFor, getActivity, requireLearner } from "@/lib/auth";
import { formatNumber } from "@/lib/utils";

export const metadata: Metadata = { title: "Home" };

export default function DashboardPage() {
  return (
    <>
    <Suspense fallback={<Loader />}>
      <Dashboard />
    </Suspense>
    <section className="band tinted">
      <div className="wrap">
        <h2>All worlds</h2>
        <WorldCards items={LANGUAGES.map((language) => ({ language, ready: [...allLessons(), ...allModeLessons()].filter((l) => l.language === language.code).length }))} />
      </div>
    </section>
    </>
  );
}

async function Dashboard() {
  const me = await requireLearner("/dashboard");
  const activity = await getActivity(me);
  const lang = getLanguage(me.activeLanguage ?? "ja")!;
  const course = getCoreCourse(lang.code);
  // The first written lesson not finished yet, else the first lesson to repeat.
  const slots = course.topics.flatMap((t) => t.lessons.map((s) => ({ topic: t, slot: s }))).filter((x) => x.slot.content);
  const next = slots.find((x) => !activity.completed.has(x.slot.id)) ?? slots[0];
  const recent = activity.completions[0] ? findLesson(activity.completions[0].lessonId) : null;
  const recentVocab = recent ? recent.lesson.vocab.filter((v) => !v.tokens).slice(0, 4) : [];
  const recentLang = recent ? getLanguage(recent.language)! : null;
  const goalPct = Math.min(100, (activity.minutesToday / me.dailyGoalMinutes) * 100);
  // Closest to the next level first.
  const badges = badgesFor(me, activity.completions)
    .filter((b) => b.next !== null)
    .sort((a, b) => b.value / b.next! - a.value / a.next!)
    .slice(0, 4);

  return (
    <>
      <PageHead kicker="Good to see you" title={me.displayName} sub="Pick up where you left off, or try something new today." />
      <section className="band-tight tinted" style={{ paddingBottom: 0 }}>
      <div className="wrap">

      {next && (
        <div className="continue" style={worldStyle(lang.code)}>
          <span className="glyph" lang={lang.code} aria-hidden>
            {lang.glyph}
          </span>
          <div>
            <small style={{ fontWeight: 700, textTransform: "uppercase", letterSpacing: ".08em" }}>
              {activity.completed.size ? "Continue" : "Start"} · {WORLDS[lang.code].world}
            </small>
            <h2>{next.slot.title}</h2>
            <p>
              {next.topic.title} · {course.title}
            </p>
          </div>
          <Link href={`/lesson/${next.slot.id}`} className="btn btn-lg btn-light">
            Start lesson
          </Link>
        </div>
      )}

      <dl className="big-stats">
        <div>
          <dt>Day streak</dt>
          <dd>
            <Flame /> {me.currentStreak}
          </dd>
        </div>
        <div>
          <dt>Total XP</dt>
          <dd>{formatNumber(me.totalXp)}</dd>
        </div>
        <div>
          <dt>Lessons done</dt>
          <dd>{me.lessonsCompleted}</dd>
        </div>
        <div>
          <dt>Level {me.level}</dt>
          <dd>
            {me.xpIntoLevel}
            <small>/ {me.xpForNextLevel} XP</small>
          </dd>
        </div>
      </dl>

      <div className="grid-2">
        <div className="panel">
          <h2>This week</h2>
          <WeekBars data={activity.week} />
        </div>
        <div className="panel">
          <h2>Today</h2>
          <div className="goal" style={{ marginBottom: 18 }}>
            <Illustration name="target" size={48} />
            <div style={{ flex: 1 }}>
              <b>Daily goal</b>
              <p className="muted" style={{ margin: "2px 0 8px" }}>
                {activity.minutesToday} of {me.dailyGoalMinutes} minutes
              </p>
              <div className="bar" role="progressbar" aria-label="Daily goal" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(goalPct)}>
                <i style={{ width: `${goalPct}%` }} />
              </div>
            </div>
          </div>
          <div className="goal">
            <Illustration name="cards" size={48} />
            <div style={{ flex: 1 }}>
              <b>Try a learning mode</b>
              <p className="muted" style={{ margin: "2px 0 8px" }}>
                Practise the way you like: listening, speaking, building sentences and more.
              </p>
              <Link href="/modes" className="text-link">
                Choose a mode →
              </Link>
            </div>
          </div>
        </div>
        <div className="panel">
          <h2>Recently learned</h2>
          {recentVocab.length === 0 || !recentLang ? (
            <p className="muted">Words from your latest lesson will appear here.</p>
          ) : (
            <ul className="rows">
              {recentVocab.map((v) => (
                <li key={v.id}>
                  <Illustration name={v.illustration} size={36} />
                  <span className="grow">
                    <span className="native" lang={recentLang.code}>
                      {v.text}
                    </span>
                    <small>
                      {v.romanization ? `${v.romanization} · ` : ""}
                      {v.meaning}
                    </small>
                  </span>
                  <SpeakButton text={v.text} locale={recentLang.ttsLocale} label={`Play ${v.romanization ?? v.text}`} />
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="panel">
          <h2>Next badges</h2>
          <ul className="rows">
            {badges.map((b) => (
              <li key={b.id}>
                <BadgeArt badge={b} size={44} />
                <span className="grow">
                  <b>{b.title}</b>
                  <small>{b.text}</small>
                </span>
                <b>
                  {formatNumber(b.value)}/{formatNumber(b.next!)}
                </b>
              </li>
            ))}
          </ul>
          <p style={{ marginTop: 16, display: "flex", gap: 18 }}>
            <Link href="/profile/badges" className="text-link">
              All badges
            </Link>
            <Link href="/profile/progress" className="text-link">
              Daily progress
            </Link>
          </p>
        </div>
      </div>
      </div>
      </section>
    </>
  );
}
