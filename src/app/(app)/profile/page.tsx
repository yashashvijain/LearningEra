import type { Metadata } from "next";
import { Clock, Flame, Zap, BookCheck } from "lucide-react";
import { Illustration } from "@/components/illustrations/Illustration";
import { LanguageGlyph } from "@/components/marketing/LanguageCard";
import { LearningCalendar, WeekBars } from "@/components/app/Charts";
import { ButtonLink } from "@/components/ui/Button";
import { Card, ProgressBar } from "@/components/ui/primitives";
import { getLanguage } from "@/content";
import { sampleAchievements, sampleCalendar, sampleHistory, sampleLearner as me, sampleWeek } from "@/lib/sample/learner";
import { formatMinutes, formatNumber } from "@/lib/utils";

export const metadata: Metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <Card className="flex flex-wrap items-center gap-5 p-6">
        <span className="grid h-20 w-20 place-items-center rounded-full border border-border bg-surface-2">
          <Illustration name={me.avatar} size={52} />
        </span>
        <div className="flex-1">
          <h1 className="text-2xl font-bold tracking-tight">{me.displayName}</h1>
          <p className="text-sm text-muted">
            @{me.username} · Level {me.level} · Learning since {me.joined}
          </p>
          <ProgressBar value={me.xpIntoLevel / me.xpForNextLevel} label="Progress to next level" tone="sage" className="mt-3 max-w-xs" />
        </div>
        <ButtonLink href="/settings" variant="secondary" size="sm">
          Edit profile
        </ButtonLink>
      </Card>

      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat icon={<Zap size={18} className="text-gold" />} label="Total XP" value={formatNumber(me.totalXp)} />
        <Stat icon={<Flame size={18} className="text-accent" />} label="Current streak" value={`${me.currentStreak} days`} sub={`Best: ${me.longestStreak}`} />
        <Stat icon={<BookCheck size={18} className="text-sage-strong" />} label="Lessons completed" value={String(me.lessonsCompleted)} />
        <Stat icon={<Clock size={18} className="text-muted" />} label="Time learning" value={formatMinutes(me.minutesLearned)} />
      </ul>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="font-semibold">Languages</h2>
          <ul className="mt-4 space-y-4">
            {me.languages.map((l) => {
              const lang = getLanguage(l.code)!;
              return (
                <li key={l.code} className="flex items-center gap-3">
                  <LanguageGlyph language={lang} size="sm" />
                  <div className="flex-1">
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold">{lang.name}</span>
                      <span className="text-muted">{Math.round(l.progress * 100)}%</span>
                    </div>
                    <ProgressBar value={l.progress} label={`${lang.name} course progress`} className="mt-1.5" />
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
        <Card className="p-6">
          <h2 className="font-semibold">XP this week</h2>
          <div className="mt-4">
            <WeekBars data={sampleWeek} />
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="font-semibold">Learning calendar</h2>
        <p className="mt-1 text-sm text-muted">Last 12 weeks</p>
        <div className="mt-4">
          <LearningCalendar minutes={sampleCalendar} />
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="font-semibold">Achievements</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sampleAchievements.map((a) => (
            <li key={a.id} className={`flex items-center gap-3 rounded-[10px] p-3 ${a.earned ? "bg-gold-soft" : "bg-surface-2"}`}>
              <Illustration name={a.icon} size={40} className={a.earned ? "" : "opacity-40"} />
              <div>
                <p className="text-sm font-semibold">
                  {a.title}
                  {!a.earned && <span className="font-normal text-muted"> · locked</span>}
                </p>
                <p className="text-xs text-muted">{a.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="p-6">
        <h2 className="font-semibold">Learning history</h2>
        <ul className="mt-2 divide-y divide-border">
          {sampleHistory.map((h, i) => (
            <li key={i} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
              <div>
                <p className="font-medium">{h.title}</p>
                <p className="text-muted">
                  {h.language} · {h.when}
                </p>
              </div>
              <p className="text-muted">
                {h.score} correct · <span className="font-semibold text-text">+{h.xp} XP</span>
              </p>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function Stat({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub?: string }) {
  return (
    <li>
      <Card className="h-full p-4">
        <div className="flex items-center gap-2 text-sm text-muted">
          <span aria-hidden>{icon}</span>
          {label}
        </div>
        <p className="mt-1 text-xl font-bold">{value}</p>
        {sub && <p className="text-xs text-muted">{sub}</p>}
      </Card>
    </li>
  );
}
