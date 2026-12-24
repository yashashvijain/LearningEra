"use server";

import { createClient } from "@/lib/supabase/server";
import { badgesFor, loadCompletions, loadLearner, safeTimeZone } from "@/lib/auth";
import type { LearnerBadge } from "@/lib/badges";

export type NewBadge = Pick<LearnerBadge, "id" | "title" | "icon" | "color" | "level" | "tiers">;
export type SaveResult = { saved: true; xp: number; streak: number; badges: NewBadge[] } | { saved: false; reason: "signed-out" | "error" };

/** Records a finished lesson. The database decides the XP from its own lesson catalog.
 *  `timeZone` keeps days and streaks on the learner's own calendar. */
export async function recordLesson(lessonId: string, correct: number, total: number, seconds: number, timeZone?: string): Promise<SaveResult> {
  const supabase = await createClient();
  const before = await loadLearner();
  if (!before) return { saved: false, reason: "signed-out" };

  const tz = safeTimeZone(timeZone);
  if (tz && tz !== before.timeZone) {
    const { error } = await supabase.from("profiles").update({ timezone: tz }).eq("id", before.id);
    if (!error) before.timeZone = tz;
  }
  // Badges are a bonus: never let them stop a lesson from being saved.
  const had = await loadCompletions(before).then((c) => badgesFor(before, c), () => null);

  const { data, error } = await supabase.rpc("record_lesson_completion", {
    p_lesson: lessonId,
    p_correct: Math.max(0, Math.floor(correct)),
    p_total: Math.max(1, Math.floor(total)),
    p_seconds: Math.max(0, Math.floor(seconds)),
  });
  const row = Array.isArray(data) ? data[0] : data;
  if (error || !row) return { saved: false, reason: "error" };

  let badges: NewBadge[] = [];
  if (had) {
    try {
      const after = await loadLearner();
      if (after) {
        const level = new Map(had.map((b) => [b.id, b.level]));
        badges = badgesFor(after, await loadCompletions(after))
          .filter((b) => b.level > (level.get(b.id) ?? 0))
          .map(({ id, title, icon, color, level, tiers }) => ({ id, title, icon, color, level, tiers }));
      }
    } catch {
      // The lesson is saved; the badges will still show on the profile.
    }
  }
  return { saved: true, xp: row.xp_awarded, streak: row.current_streak, badges };
}
