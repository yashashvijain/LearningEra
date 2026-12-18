import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Flame, Trophy, User, Zap, BookCheck } from "lucide-react";
import { Illustration } from "@/components/illustrations/Illustration";
import { Mascot } from "@/components/mascot/Mascot";
import { LanguageGlyph } from "@/components/marketing/LanguageCard";
import { WeekBars } from "@/components/app/Charts";
import { SpeakButton } from "@/components/audio/SpeakButton";
import { ButtonLink } from "@/components/ui/Button";
import { Badge, Card, ProgressBar, Ring } from "@/components/ui/primitives";
import { findVocab, getCoreCourse, getLanguage } from "@/content";
import {
  sampleAchievements,
  sampleChallenge,
  sampleLearner as me,
  sampleMission,
  sampleRecentVocab,
  sampleWeek,
} from "@/lib/sample/learner";
import { formatNumber } from "@/lib/utils";

export const metadata: Metadata = { title: "Home" };

export default function DashboardPage() {
  const lang = getLanguage(me.activeLanguage)!;
  const course = getCoreCourse(lang.code);
  const topic = course.topics[0];
  const lesson = topic.lessons[0];
  const goalPct = me.minutesToday / me.dailyGoalMinutes;

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted">Good to see you,</p>
          <h1 className="text-3xl font-bold tracking-tight">{me.displayName}</h1>
        </div>
        <Link href="/languages" className="flex items-center gap-3 rounded-card border border-border bg-surface px-3 py-2 hover:bg-surface-2">
          <LanguageGlyph language={lang} size="sm" />
          <span className="text-sm">
            <span className="block font-semibold">{lang.name}</span>
            <span className="block text-muted">{lang.level}</span>
          </span>
        </Link>
      </section>

      {/* Continue + daily goal */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Card className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center">
          <Illustration name={topic.illustration} size={88} className="shrink-0" />
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-accent-ink">Continue learning</p>
            <h2 className="mt-1 text-xl font-semibold">{lesson.title}</h2>
            <p className="mt-1 text-sm text-muted">
              {topic.title} · {course.title}
            </p>
            <ProgressBar value={0} label="Lesson progress" className="mt-4 max-w-xs" />
          </div>
          <ButtonLink href={`/lesson/${lesson.id}`} className="self-start sm:self-center">
            Start lesson <ArrowRight size={16} aria-hidden />
          </ButtonLink>
        </Card>

        <Card className="flex items-center gap-5 p-6">
          <Ring value={goalPct} size={84} stroke={7} label={`Daily goal: ${me.minutesToday} of ${me.dailyGoalMinutes} minutes`}>
            <span className="text-sm font-bold tabular-nums">
              {me.minutesToday}/{me.dailyGoalMinutes}
            </span>
          </Ring>
          <div>
            <h2 className="font-semibold">Daily goal</h2>
            <p className="mt-1 text-sm text-muted">
              {me.dailyGoalMinutes - me.minutesToday} more minutes to reach today&apos;s goal.
            </p>
          </div>
        </Card>
      </div>

      {/* Stats */}
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat icon={<Flame size={18} className="text-accent" />} label="Day streak" value={String(me.currentStreak)} />
        <Stat icon={<Zap size={18} className="text-gold" />} label="Total XP" value={formatNumber(me.totalXp)} />
        <Stat icon={<BookCheck size={18} className="text-sage-strong" />} label="Lessons completed" value={String(me.lessonsCompleted)} />
        <li>
          <Card className="h-full p-4">
            <p className="text-sm text-muted">Level {me.level}</p>
            <p className="mt-1 text-sm">
              <span className="font-bold">{me.xpIntoLevel}</span>
              <span className="text-muted"> / {me.xpForNextLevel} XP</span>
            </p>
            <ProgressBar value={me.xpIntoLevel / me.xpForNextLevel} label="Progress to next level" tone="sage" className="mt-2" />
          </Card>
        </li>
      </ul>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
        {/* Weekly progress */}
        <Card className="p-6">
          <div className="flex items-baseline justify-between">
            <h2 className="font-semibold">This week</h2>
            <span className="text-sm text-muted">{sampleWeek.reduce((n, d) => n + d.xp, 0)} XP</span>
          </div>
          <div className="mt-6">
            <WeekBars data={sampleWeek} />
          </div>
        </Card>

        {/* Mission + challenge */}
        <div className="space-y-6">
          <Card className="p-5">
            <div className="flex items-start gap-4">
              <Illustration name="target" size={44} className="shrink-0" />
              <div className="flex-1">
                <h2 className="font-semibold">{sampleMission.title}</h2>
                <p className="mt-1 text-sm text-muted">{sampleMission.text}</p>
                <ProgressBar value={sampleMission.progress} label="Daily mission progress" className="mt-3" />
              </div>
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex items-start gap-4">
              <Illustration name="badge" size={44} className="shrink-0" />
              <div className="flex-1">
                <h2 className="font-semibold">{sampleChallenge.title}</h2>
                <p className="mt-1 text-sm text-muted">{sampleChallenge.text}</p>
                <ProgressBar value={sampleChallenge.current / sampleChallenge.target} label="Weekly challenge progress" tone="sage" className="mt-3" />
                <p className="mt-1.5 text-xs text-muted">
                  {sampleChallenge.current} / {sampleChallenge.target} XP
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent vocabulary */}
        <Card className="p-6">
          <h2 className="font-semibold">Recently learned</h2>
          <ul className="mt-4 divide-y divide-border">
            {sampleRecentVocab.map((id) => {
              const v = findVocab(id);
              if (!v) return null;
              const l = getLanguage(v.language)!;
              return (
                <li key={id} className="flex items-center gap-3 py-3">
                  <Illustration name={v.illustration} size={36} className="shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p lang={v.language} className="truncate font-semibold">
                      {v.text}
                    </p>
                    <p className="truncate text-sm text-muted">
                      {v.romanization} · {v.meaning}
                    </p>
                  </div>
                  <SpeakButton text={v.text} locale={l.ttsLocale} label={`Play ${v.romanization ?? v.text}`} />
                </li>
              );
            })}
          </ul>
        </Card>

        {/* Achievements + quick links */}
        <Card className="p-6">
          <div className="flex items-baseline justify-between">
            <h2 className="font-semibold">Achievements</h2>
            <Link href="/profile" className="text-sm font-medium text-accent-ink hover:underline">
              See all
            </Link>
          </div>
          <ul className="mt-4 grid grid-cols-3 gap-3">
            {sampleAchievements.slice(0, 3).map((a) => (
              <li key={a.id} className={`rounded-[10px] p-3 text-center ${a.earned ? "bg-gold-soft" : "bg-surface-2 opacity-60"}`}>
                <Illustration name={a.icon} size={36} className="mx-auto" />
                <p className="mt-2 text-xs font-semibold">{a.title}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center gap-3 rounded-[10px] bg-surface-2 p-3">
            <Mascot mood="encouraging" size={44} />
            <p className="text-sm">You&apos;re 40 XP away from this week&apos;s challenge.</p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <ButtonLink href="/profile" variant="secondary" size="sm">
              <User size={16} aria-hidden /> Profile
            </ButtonLink>
            <ButtonLink href="/leaderboard" variant="secondary" size="sm">
              <Trophy size={16} aria-hidden /> Leaderboard
            </ButtonLink>
          </div>
        </Card>
      </div>
      <p className="text-center text-xs text-muted">
        <Badge>Sample data</Badge>
      </p>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <li>
      <Card className="h-full p-4">
        <div className="flex items-center gap-2 text-sm text-muted">
          <span aria-hidden>{icon}</span>
          {label}
        </div>
        <p className="mt-1 text-2xl font-bold tabular-nums">{value}</p>
      </Card>
    </li>
  );
}
