import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { LanguageCode } from "@/content/types";

export type Learner = {
  id: string;
  username: string;
  displayName: string;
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
  languages: { code: LanguageCode; xp: number }[];
};

/** Level n starts at 25·(n−1)² XP (same formula as the database's level_for_xp). */
function levelInfo(xp: number) {
  const level = Math.floor(Math.sqrt(Math.max(xp, 0) / 25)) + 1;
  const start = 25 * (level - 1) ** 2;
  const next = 25 * level ** 2;
  return { level, xpIntoLevel: xp - start, xpForNextLevel: next - start };
}

/** The signed-in learner, or null. Reads cookies, so call it inside a <Suspense> boundary. */
export async function getLearner(): Promise<Learner | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const [{ data: p }, { data: langs }] = await Promise.all([
    supabase
      .from("profiles")
      .select("username, display_name, total_xp, lessons_completed, total_seconds, current_streak, longest_streak, daily_goal, active_language, created_at")
      .eq("id", user.id)
      .maybeSingle(),
    supabase.from("user_languages").select("language_code, xp").eq("user_id", user.id).order("started_at"),
  ]);
  const xp = p?.total_xp ?? 0;
  return {
    id: user.id,
    username: p?.username ?? user.email?.split("@")[0] ?? "learner",
    displayName: p?.display_name || p?.username || "Learner",
    totalXp: xp,
    ...levelInfo(xp),
    lessonsCompleted: p?.lessons_completed ?? 0,
    minutesLearned: Math.round((p?.total_seconds ?? 0) / 60),
    currentStreak: p?.current_streak ?? 0,
    longestStreak: p?.longest_streak ?? 0,
    dailyGoalMinutes: p?.daily_goal ?? 10,
    activeLanguage: (p?.active_language as LanguageCode | null) ?? null,
    joined: new Date(p?.created_at ?? user.created_at).toLocaleDateString("en-GB", { month: "long", year: "numeric" }),
    languages: (langs ?? []).map((l) => ({ code: l.language_code as LanguageCode, xp: l.xp })),
  };
}

/** Like getLearner, but sends visitors to the login page. */
export async function requireLearner(next = "/dashboard"): Promise<Learner> {
  const learner = await getLearner();
  if (!learner) redirect(`/login?next=${encodeURIComponent(next)}`);
  return learner;
}

export type Activity = {
  week: { day: string; xp: number }[];
  /** Minutes per day for the last 84 days, oldest first. */
  calendar: number[];
  history: { lessonId: string; when: string; correct: number; total: number; xp: number }[];
  /** Every lesson the learner has finished at least once. */
  completed: Set<string>;
  minutesToday: number;
};

const DAY = 86_400_000;
const iso = (d: Date) => d.toISOString().slice(0, 10);

/** The learner's own activity (RLS limits every query to their rows). */
export async function getActivity(): Promise<Activity> {
  const supabase = await createClient();
  const today = new Date();
  const since = new Date(today.getTime() - 83 * DAY);
  const [{ data: days }, { data: done }, { data: ids }] = await Promise.all([
    supabase.from("daily_activity").select("activity_date, xp, seconds").gte("activity_date", iso(since)),
    supabase.from("lesson_completions").select("lesson_id, completed_at, correct, total, xp").order("completed_at", { ascending: false }).limit(8),
    supabase.from("lesson_completions").select("lesson_id").limit(2000),
  ]);
  const byDate = new Map((days ?? []).map((d) => [d.activity_date as string, d]));
  const calendar = Array.from({ length: 84 }, (_, i) => Math.round((byDate.get(iso(new Date(since.getTime() + i * DAY)))?.seconds ?? 0) / 60));
  // Monday → Sunday of the current week.
  const monday = new Date(today.getTime() - ((today.getUTCDay() + 6) % 7) * DAY);
  const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => ({
    day,
    xp: byDate.get(iso(new Date(monday.getTime() + i * DAY)))?.xp ?? 0,
  }));
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const history = (done ?? []).map((c) => {
    const daysAgo = Math.round((Date.parse(iso(today)) - Date.parse(String(c.completed_at).slice(0, 10))) / DAY);
    const when = rtf.format(-daysAgo, "day");
    return { lessonId: c.lesson_id, when: when[0].toUpperCase() + when.slice(1), correct: c.correct, total: c.total, xp: c.xp };
  });
  return { week, calendar, history, completed: new Set((ids ?? []).map((r) => r.lesson_id as string)), minutesToday: calendar[83] };
}

/** Achievements worked out from the learner's real totals. */
export function achievementsFor(l: Learner) {
  return [
    { id: "first-steps", title: "First steps", text: "Complete your first lesson.", earned: l.lessonsCompleted >= 1, icon: "steps" },
    { id: "ten-lessons", title: "Getting serious", text: "Complete 10 lessons.", earned: l.lessonsCompleted >= 10, icon: "book" },
    { id: "xp-100", title: "Hundred club", text: "Earn 100 XP.", earned: l.totalXp >= 100, icon: "badge" },
    { id: "streak-7", title: "One week", text: "Keep a 7-day streak.", earned: l.longestStreak >= 7, icon: "calendar" },
    { id: "hour", title: "Hour of practice", text: "Spend 60 minutes learning.", earned: l.minutesLearned >= 60, icon: "target" },
    { id: "polyglot", title: "Second language", text: "Study a second language.", earned: l.languages.length >= 2, icon: "globe" },
  ];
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
