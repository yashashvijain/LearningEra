/* Badges, worked out from a learner's real lesson records. Nothing is stored:
   the same records always give the same badges. */

export type Completion = {
  lessonId: string;
  /** Local date (YYYY-MM-DD) and hour in the learner's time zone. */
  day: string;
  hour: number;
  time: string;
  correct: number;
  total: number;
  seconds: number;
  xp: number;
};

export type BadgeIcon = "flame" | "zap" | "book" | "target" | "globe" | "shapes" | "clock" | "goal" | "words" | "sunrise" | "moon" | "calendar";

export type LearnerBadge = {
  id: string;
  title: string;
  text: string;
  icon: BadgeIcon;
  color: string;
  value: number;
  unit: string;
  tiers: number[];
  /** How many tiers are earned. 0 = still locked. */
  level: number;
  next: number | null;
};

export type BadgeStats = {
  completions: Completion[];
  totalXp: number;
  lessonsCompleted: number;
  longestStreak: number;
  dailyGoalMinutes: number;
  today: string;
  /** What a lesson contains, from the course content. */
  lookup: (lessonId: string) => { language: string; mode?: string; words: string[] } | null;
};

export function computeBadges(s: BadgeStats): LearnerBadge[] {
  const languages = new Set<string>();
  const modes = new Set<string>();
  const words = new Set<string>();
  const secondsByDay = new Map<string, number>();
  let flawless = 0;
  let seconds = 0;
  let early = 0;
  let late = 0;
  for (const c of s.completions) {
    const l = s.lookup(c.lessonId);
    if (l) {
      languages.add(l.language);
      if (l.mode) modes.add(l.mode);
      for (const w of l.words) words.add(`${l.language}:${w}`);
    }
    // One-question lessons don't count: some of them can't be answered wrongly.
    if (c.total > 1 && c.correct === c.total) flawless++;
    seconds += c.seconds;
    secondsByDay.set(c.day, (secondsByDay.get(c.day) ?? 0) + c.seconds);
    if (c.hour >= 4 && c.hour < 8) early++;
    if (c.hour >= 21) late++;
  }
  const goalDays = [...secondsByDay.values()].filter((x) => x >= s.dailyGoalMinutes * 60).length;
  const month = s.today.slice(0, 7);
  const monthDays = [...secondsByDay.keys()].filter((d) => d.startsWith(month)).length;
  const monthName = new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" });

  const make = (id: string, title: string, icon: BadgeIcon, color: string, value: number, unit: string, tiers: number[], text: (goal: number) => string): LearnerBadge => {
    const level = tiers.filter((t) => value >= t).length;
    const next = tiers[level] ?? null;
    return { id, title, icon, color, value, unit, tiers, level, next, text: text(next ?? tiers[tiers.length - 1]) };
  };
  return [
    make("streak", "On fire", "flame", "#ff6a00", s.longestStreak, "days", [3, 7, 14, 30, 100], (g) => `Learn ${g} days in a row`),
    make("month", `${monthName} challenge`, "calendar", "#e5383b", monthDays, "days", [15], (g) => `Learn on ${g} days in ${monthName}`),
    make("xp", "XP hunter", "zap", "#f59e0b", s.totalXp, "XP", [50, 200, 500, 1000, 2500], (g) => `Earn ${g.toLocaleString("en")} XP`),
    make("lessons", "Lesson climber", "book", "#2563eb", s.lessonsCompleted, "lessons", [1, 10, 25, 50, 100], (g) => `Finish ${g} ${g === 1 ? "lesson" : "lessons"}`),
    make("flawless", "Flawless", "target", "#16a34a", flawless, "lessons", [1, 5, 15, 30], (g) => `Get every answer right first time in ${g} ${g === 1 ? "lesson" : "lessons"}`),
    make("goal", "Goal keeper", "goal", "#db2777", goalDays, "days", [1, 5, 15, 30], (g) => `Reach your daily goal on ${g} ${g === 1 ? "day" : "days"}`),
    make("words", "Word collector", "words", "#0f9d8a", words.size, "words", [10, 25, 40, 60], (g) => `Practise ${g} different words`),
    make("modes", "Mode explorer", "shapes", "#7c3aed", modes.size, "modes", [3, 6, 12], (g) => `Try ${g} of the 12 learning modes`),
    make("worlds", "World traveller", "globe", "#0284c7", languages.size, "worlds", [2, 4, 6], (g) => `Finish a lesson in ${g} worlds`),
    make("time", "Deep focus", "clock", "#be123c", Math.floor(seconds / 60), "minutes", [30, 120, 300, 600], (g) => `Spend ${g} minutes learning`),
    make("early", "Early bird", "sunrise", "#ea580c", early, "lessons", [1, 10], (g) => `Finish ${g === 1 ? "a lesson" : `${g} lessons`} between 4 and 8 in the morning`),
    make("night", "Night owl", "moon", "#4338ca", late, "lessons", [1, 10], (g) => `Finish ${g === 1 ? "a lesson" : `${g} lessons`} after 9 in the evening`),
  ];
}
