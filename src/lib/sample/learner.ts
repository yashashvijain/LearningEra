/* ------------------------------------------------------------------
   SAMPLE DATA (Phase 2 preview only). Every screen that uses this file
   shows a "Preview" notice. Phase 3 replaces it with Supabase queries.
------------------------------------------------------------------- */
import type { LanguageCode } from "@/content/types";

export const sampleLearner = {
  username: "sam",
  displayName: "Sam",
  avatar: "person",
  activeLanguage: "ja" as LanguageCode,
  level: 4,
  totalXp: 640,
  xpIntoLevel: 140,
  xpForNextLevel: 250,
  currentStreak: 6,
  longestStreak: 11,
  lessonsCompleted: 23,
  minutesLearned: 312,
  dailyGoalMinutes: 10,
  minutesToday: 6,
  joined: "September 2026",
  languages: [
    { code: "ja" as LanguageCode, progress: 0.04, level: "Beginner (A1)" },
    { code: "fr" as LanguageCode, progress: 0.38, level: "Beginner (A1)" },
  ],
};

/** XP per day, Monday → Sunday of this week. */
export const sampleWeek = [
  { day: "Mon", xp: 30 },
  { day: "Tue", xp: 45 },
  { day: "Wed", xp: 0 },
  { day: "Thu", xp: 25 },
  { day: "Fri", xp: 60 },
  { day: "Sat", xp: 35 },
  { day: "Sun", xp: 15 },
];

/** Minutes learned per day for the last 12 weeks (oldest first), deterministic. */
export const sampleCalendar = Array.from({ length: 84 }, (_, i) => {
  const v = (i * 37 + 11) % 23;
  return i > 77 ? [6, 12, 0, 9, 14, 7][i - 78] : v < 7 ? 0 : v;
});

export const sampleRecentVocab = ["ja-thanks", "ja-morning", "ja-excuse", "ja-hello"];

export const sampleMission = {
  title: "Daily mission",
  text: "Finish one lesson and review 6 words.",
  progress: 0.5,
};

export const sampleChallenge = {
  title: "Weekly challenge",
  text: "Earn 250 XP this week.",
  current: 210,
  target: 250,
};

export const sampleAchievements = [
  { id: "first-steps", title: "First steps", text: "Complete your first lesson.", earned: true, icon: "steps" },
  { id: "streak-7", title: "One week", text: "Keep a 7-day streak.", earned: false, icon: "calendar" },
  { id: "perfect", title: "Spotless", text: "Finish a lesson with no mistakes.", earned: true, icon: "badge" },
  { id: "listener", title: "Good listener", text: "Complete 20 listening exercises.", earned: true, icon: "headphones" },
  { id: "speaker", title: "First words", text: "Complete a speaking exercise.", earned: false, icon: "speak" },
  { id: "polyglot", title: "Second language", text: "Start a second language.", earned: true, icon: "globe" },
];

export const sampleHistory = [
  { when: "Today", title: "Hello and goodbye", language: "Japanese", xp: 10, score: "7/8" },
  { when: "Yesterday", title: "At the café", language: "French", xp: 15, score: "11/12" },
  { when: "2 days ago", title: "Numbers one to ten", language: "French", xp: 15, score: "12/12" },
  { when: "4 days ago", title: "Where I'm from", language: "French", xp: 10, score: "8/9" },
];

/** Fictional handles, clearly sample. */
export const sampleLeaderboard = {
  weekly: [
    { rank: 1, username: "mika_reads", avatar: "book", xp: 980 },
    { rank: 2, username: "tomas.k", avatar: "globe", xp: 845 },
    { rank: 3, username: "leafnotes", avatar: "plant", xp: 760 },
    { rank: 4, username: "ana_aprende", avatar: "chat", xp: 610 },
    { rank: 5, username: "joon", avatar: "headphones", xp: 455 },
    { rank: 6, username: "pilar", avatar: "map", xp: 330 },
    { rank: 7, username: "sam", avatar: "person", xp: 210, you: true },
    { rank: 8, username: "noor", avatar: "calendar", xp: 180 },
    { rank: 9, username: "li.wei", avatar: "speak", xp: 140 },
    { rank: 10, username: "eli", avatar: "cards", xp: 95 },
  ],
  allTime: [
    { rank: 1, username: "tomas.k", avatar: "globe", xp: 18420 },
    { rank: 2, username: "mika_reads", avatar: "book", xp: 15230 },
    { rank: 3, username: "ana_aprende", avatar: "chat", xp: 9875 },
    { rank: 4, username: "leafnotes", avatar: "plant", xp: 7410 },
    { rank: 5, username: "li.wei", avatar: "speak", xp: 5120 },
    { rank: 6, username: "joon", avatar: "headphones", xp: 3890 },
    { rank: 7, username: "noor", avatar: "calendar", xp: 2260 },
    { rank: 8, username: "pilar", avatar: "map", xp: 1530 },
    { rank: 9, username: "eli", avatar: "cards", xp: 990 },
    { rank: 10, username: "sam", avatar: "person", xp: 640, you: true },
  ],
};

export type LessonState = "completed" | "current" | "locked" | "preview";

/** Sample progress: the learner is on the first Japanese lesson. Written lessons
 *  further on are open as previews so every exercise type can be tried. */
export function sampleLessonState(lessonId: string, hasContent: boolean): LessonState {
  if (lessonId === "ja-a1-greetings-1") return "current";
  return hasContent ? "preview" : "locked";
}
