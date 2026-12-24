import type { Metadata } from "next";
import Link from "next/link";
import { AccountPanel } from "@/components/app/AccountPanel";
import { BadgeCard } from "@/components/app/BadgeArt";
import { WeekBars } from "@/components/app/Charts";
import { Flame } from "@/components/lv/bits";
import { getCoreCourse, getLanguage } from "@/content";
import { WORLDS, worldStyle } from "@/content/worlds";
import { badgesFor, getActivity, requireLearner } from "@/lib/auth";
import { formatMinutes, formatNumber } from "@/lib/utils";

export const metadata: Metadata = { title: "Profile" };

export default async function ProfilePage() {
  const me = await requireLearner("/profile");
  const activity = await getActivity(me);
  const badges = badgesFor(me, activity.completions);
  const earned = badges.filter((b) => b.level > 0).sort((a, b) => b.level - a.level);
  const shown = (earned.length ? earned : badges).slice(0, 4);

  return (
    <>
      <dl className="big-stats">
        <div>
          <dt>Total XP</dt>
          <dd>{formatNumber(me.totalXp)}</dd>
          <small>
            {me.xpForNextLevel - me.xpIntoLevel} XP to level {me.level + 1}
          </small>
        </div>
        <div>
          <dt>Streak</dt>
          <dd>
            <Flame /> {me.currentStreak}
          </dd>
          <small>Best: {me.longestStreak} days</small>
        </div>
        <div>
          <dt>Lessons done</dt>
          <dd>{me.lessonsCompleted}</dd>
        </div>
        <div>
          <dt>Time learning</dt>
          <dd style={{ fontSize: "clamp(18px, 5.2vw, 36px)", whiteSpace: "nowrap" }}>{formatMinutes(me.minutesLearned)}</dd>
        </div>
      </dl>

      <div className="grid-2">
        <div className="panel">
          <h2>XP this week</h2>
          <WeekBars data={activity.week} />
          <p style={{ margin: "16px 0 0" }}>
            <Link href="/profile/progress" className="text-link">
              See every day →
            </Link>
          </p>
        </div>
        <div className="panel">
          <h2>Languages</h2>
          {me.languages.length === 0 ? (
            <p className="muted">
              No languages yet. <Link href="/languages">Choose a world</Link> to start.
            </p>
          ) : (
            <ul className="rows">
              {me.languages.map((l) => {
                const lang = getLanguage(l.code)!;
                return (
                  <li key={l.code} style={worldStyle(l.code)}>
                    <span className="badge" lang={l.code} aria-hidden style={{ width: 44, height: 44, fontSize: 22, background: "var(--c)", color: "var(--on-c)" }}>
                      {lang.glyph}
                    </span>
                    <span className="grow">
                      <Link href={`/learn/${l.code}`} style={{ fontWeight: 700 }}>
                        {lang.name}
                      </Link>
                      <small>
                        {WORLDS[l.code].world} · {getCoreCourse(l.code).title}
                      </small>
                    </span>
                    <b>{formatNumber(l.xp)} XP</b>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      <h2>Badges</h2>
      <p className="sub" style={{ marginBottom: 20 }}>
        {earned.length} of {badges.length} earned. <Link href="/profile/badges">See them all</Link>
      </p>
      <ul className="badge-grid">
        {shown.map((b) => (
          <BadgeCard key={b.id} badge={b} />
        ))}
      </ul>

      <AccountPanel username={me.username} />
    </>
  );
}
