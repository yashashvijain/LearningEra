import Link from "next/link";
import { Illustration } from "@/components/illustrations/Illustration";
import { LearningCalendar, WeekBars } from "@/components/app/Charts";
import { AccountPanel } from "@/components/app/AccountPanel";
import { Badge, Flame } from "@/components/lv/bits";
import { findLesson, getCoreCourse, getLanguage } from "@/content";
import { WORLDS, worldStyle } from "@/content/worlds";
import { achievementsFor, getActivity, requireLearner } from "@/lib/auth";
import { formatMinutes, formatNumber } from "@/lib/utils";

/** The signed-in learner's profile. Reads the session, so render it inside <Suspense>. */
export async function ProfileView() {
  const me = await requireLearner("/profile");
  const activity = await getActivity();
  const achievements = achievementsFor(me);

  return (
    <section className="band">
      <div className="wrap">
        <div className="profile-head">
          <Badge name={me.displayName} size={88} />
          <div>
            <h1>{me.displayName}</h1>
            <p className="sub">
              @{me.username} · Level {me.level} · Learning since {me.joined}
            </p>
          </div>
          <Link href="/settings" className="btn btn-ghost">
            Edit profile
          </Link>
        </div>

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
            <dd style={{ fontSize: "clamp(26px, 3vw, 36px)", whiteSpace: "nowrap" }}>{formatMinutes(me.minutesLearned)}</dd>
          </div>
        </dl>

        <h2>Languages</h2>
        {me.languages.length === 0 ? (
          <p className="muted" style={{ marginBottom: 50 }}>
            No languages yet. <Link href="/#worlds">Choose a world</Link> to start.
          </p>
        ) : (
          <div style={{ display: "grid", gap: 10, marginBottom: 50 }}>
            {me.languages.map((l) => {
              const lang = getLanguage(l.code)!;
              return (
                <Link key={l.code} href={`/learn/${l.code}`} className="lp-row" style={worldStyle(l.code)}>
                  <span className="lp-native" lang={l.code}>
                    {lang.nativeName}
                  </span>
                  <span className="lp-name">
                    {lang.name}
                    <small>{WORLDS[l.code].world}</small>
                  </span>
                  <span className="muted">{getCoreCourse(l.code).title}</span>
                  <span className="lp-pct">{formatNumber(l.xp)} XP</span>
                </Link>
              );
            })}
          </div>
        )}

        <div className="grid-2">
          <div className="panel">
            <h2>XP this week</h2>
            <WeekBars data={activity.week} />
          </div>
          <div className="panel">
            <h2>Learning calendar</h2>
            <p className="muted" style={{ marginTop: -8 }}>Last 12 weeks</p>
            <LearningCalendar minutes={activity.calendar} />
          </div>
        </div>

        <h2>Achievements</h2>
        <ul className="achievements" style={{ marginBottom: 50 }}>
          {achievements.map((a) => (
            <li key={a.id} className={`ach ${a.earned ? "" : "off"}`}>
              <span className="medal">
                <Illustration name={a.icon} size={30} />
              </span>
              <span>
                <b>{a.title}</b>
                <small>
                  {a.text}
                  {!a.earned && " · Locked"}
                </small>
              </span>
            </li>
          ))}
        </ul>

        <h2>Learning history</h2>
        {activity.history.length === 0 ? (
          <p className="muted" style={{ marginBottom: 50 }}>Lessons you finish will show up here.</p>
        ) : (
          <ul className="rows panel" style={{ marginBottom: 50 }}>
            {activity.history.map((h, i) => {
              const found = findLesson(h.lessonId);
              return (
                <li key={i}>
                  <span className="grow">
                    <b>{found?.lesson.title ?? h.lessonId}</b>
                    <small>
                      {found ? getLanguage(found.language)?.name : ""} · {h.when}
                    </small>
                  </span>
                  <span>
                    {h.correct}/{h.total} first try · <b>+{h.xp} XP</b>
                  </span>
                </li>
              );
            })}
          </ul>
        )}

        <AccountPanel username={me.username} />
      </div>
    </section>
  );
}
