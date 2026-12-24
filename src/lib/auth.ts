import "server-only";
import { createHash } from "node:crypto";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isAvatar } from "@/lib/avatar";
import type { LanguageCode } from "@/content/types";
import { findLesson } from "@/content";
import { computeBadges, type Completion, type LearnerBadge } from "@/lib/badges";

export type Learner = {
  id: string;
  username: string;
  displayName: string;
  /** Address of their picture, or null when they have none. */
  avatarUrl: string | null;
  totalXp: number;
  level: number;
  xpIntoLevel: number;
  xpForNextLevel: number;
  lessonsCompleted: number;
  minutesLearned: number;
  currentStreak: number;
  longestStreak: number;
  dailyGoalMinutes: number;
  activeLanguage: LanguageCode | null;
  joined: string;
  joinedAt: string;
  timeZone: string;
  languages: { code: LanguageCode; xp: number }[];
};

/** Level n starts at 25·(n−1)² XP (same formula as the database's level_for_xp). */
function levelInfo(xp: number) {
  const level = Math.floor(Math.sqrt(Math.max(xp, 0) / 25)) + 1;
  const start = 25 * (level - 1) ** 2;
  const next = 25 * level ** 2;
  return { level, xpIntoLevel: xp - start, xpForNextLevel: next - start };
}

/** The signed-in learner, or null, always read fresh. */
export async function loadLearner(): Promise<Learner | null> {
  const supabase = await createClient();
  // Checks the session's signature locally; the database checks it again on every query.
  const { data: auth } = await supabase.auth.getClaims();
  if (!auth) return null;
  const { sub: id, email } = auth.claims;
  const [{ data: p }, { data: langs }] = await Promise.all([
    supabase
      .from("profiles")
      .select("username, display_name, avatar, total_xp, lessons_completed, total_seconds, current_streak, longest_streak, daily_goal, active_language, timezone, created_at")
      .eq("id", id)
      .maybeSingle(),
    supabase.from("user_languages").select("language_code, xp").eq("user_id", id).order("started_at"),
  ]);
  const xp = p?.total_xp ?? 0;
  const joinedAt = p?.created_at ?? new Date().toISOString();
  return {
    id,
    username: p?.username ?? email?.split("@")[0] ?? "learner",
    displayName: p?.display_name || p?.username || "Learner",
    avatarUrl: isAvatar(p?.avatar) ? `/avatar?v=${createHash("sha256").update(p.avatar).digest("hex").slice(0, 16)}` : null,
    totalXp: xp,
    ...levelInfo(xp),
    lessonsCompleted: p?.lessons_completed ?? 0,
    minutesLearned: Math.round((p?.total_seconds ?? 0) / 60),
    currentStreak: p?.current_streak ?? 0,
    longestStreak: p?.longest_streak ?? 0,
    dailyGoalMinutes: p?.daily_goal ?? 10,
    activeLanguage: (p?.active_language as LanguageCode | null) ?? null,
    joinedAt,
    timeZone: safeTimeZone(p?.timezone) ?? "UTC",
    joined: new Date(joinedAt).toLocaleDateString("en-GB", { month: "long", year: "numeric" }),
    languages: (langs ?? []).map((l) => ({ code: l.language_code as LanguageCode, xp: l.xp })),
  };
}

/** The signed-in learner, or null, read once per request. Reads cookies, so call it inside a <Suspense> boundary. */
export const getLearner = cache(loadLearner);

/** Like getLearner, but sends visitors to the login page. */
export async function requireLearner(next = "/dashboard"): Promise<Learner> {
  const learner = await getLearner();
  if (!learner) redirect(`/login?next=${encodeURIComponent(next)}`);
  return learner;
}

/** The time zone if the runtime knows it, else null. */
export function safeTimeZone(tz: unknown): string | null {
  if (typeof tz !== "string" || !tz || tz.length > 64) return null;
  try {
    new Intl.DateTimeFormat("en", { timeZone: tz });
    return tz;
  } catch {
    return null;
  }
}

/** Date (YYYY-MM-DD) and time of a moment in a time zone. */
export function localMoment(at: Date, timeZone: string) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(at)
      .map((x) => [x.type, x.value]),
  );
  return { day: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour), time: `${p.hour}:${p.minute}` };
}

const PAGE = 1000;

/** Every lesson the learner has finished, newest first (RLS limits the query to their rows). */
export async function loadCompletions(me: Learner): Promise<Completion[]> {
  const supabase = await createClient();
  const out: Completion[] = [];
  for (let from = 0; from < 20 * PAGE; from += PAGE) {
    const { data, error } = await supabase
      .from("lesson_completions")
      .select("lesson_id, completed_at, correct, total, seconds, xp")
      .eq("user_id", me.id)
      .order("completed_at", { ascending: false })
      .order("id", { ascending: false })
      .range(from, from + PAGE - 1);
    if (error) throw new Error("Couldn't load your lessons.");
    for (const c of data) {
      out.push({ lessonId: c.lesson_id, ...localMoment(new Date(c.completed_at), me.timeZone), correct: c.correct, total: c.total, seconds: c.seconds, xp: c.xp });
    }
    if (data.length < PAGE) break;
  }
  return out;
}

export const getCompletions = cache(loadCompletions);

export type Activity = {
  today: string;
  week: { day: string; xp: number }[];
  completions: Completion[];
  /** Every lesson the learner has finished at least once. */
  completed: Set<string>;
  minutesToday: number;
};

const DAY = 86_400_000;

export async function getActivity(me: Learner): Promise<Activity> {
  const completions = await getCompletions(me);
  const today = localMoment(new Date(), me.timeZone).day;
  const xpByDay = new Map<string, number>();
  for (const c of completions) xpByDay.set(c.day, (xpByDay.get(c.day) ?? 0) + c.xp);
  // Monday to Sunday of the current week.
  const now = Date.parse(today);
  const monday = now - ((new Date(now).getUTCDay() + 6) % 7) * DAY;
  const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => ({ day, xp: xpByDay.get(new Date(monday + i * DAY).toISOString().slice(0, 10)) ?? 0 }));
  const secondsToday = completions.reduce((n, c) => (c.day === today ? n + c.seconds : n), 0);
  return { today, week, completions, completed: new Set(completions.map((c) => c.lessonId)), minutesToday: Math.round(secondsToday / 60) };
}

/** Badges from the learner's real records. */
export function badgesFor(me: Learner, completions: Completion[]): LearnerBadge[] {
  return computeBadges({
    completions,
    totalXp: me.totalXp,
    lessonsCompleted: me.lessonsCompleted,
    longestStreak: me.longestStreak,
    dailyGoalMinutes: me.dailyGoalMinutes,
    today: localMoment(new Date(), me.timeZone).day,
    lookup: (id) => {
      const f = findLesson(id);
      return f && { language: f.language, mode: f.mode, words: f.lesson.vocab.filter((v) => !v.tokens).map((v) => v.text) };
    },
  });
}

/** Lessons the visitor has finished (empty for visitors who aren't signed in). */
export async function getCompletedLessonIds(): Promise<Set<string>> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return new Set();
  const { data } = await supabase.from("lesson_completions").select("lesson_id").limit(2000);
  return new Set((data ?? []).map((r) => r.lesson_id as string));
}
