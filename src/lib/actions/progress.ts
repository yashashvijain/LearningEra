"use server";

import { createClient } from "@/lib/supabase/server";

export type SaveResult = { saved: true; xp: number; streak: number } | { saved: false; reason: "signed-out" | "error" };

/** Records a finished lesson. The database decides the XP from its own lesson catalog. */
export async function recordLesson(lessonId: string, correct: number, total: number, seconds: number): Promise<SaveResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { saved: false, reason: "signed-out" };
  const { data, error } = await supabase.rpc("record_lesson_completion", {
    p_lesson: lessonId,
    p_correct: Math.max(0, Math.floor(correct)),
    p_total: Math.max(1, Math.floor(total)),
    p_seconds: Math.max(0, Math.floor(seconds)),
  });
  const row = Array.isArray(data) ? data[0] : data;
  if (error || !row) return { saved: false, reason: "error" };
  return { saved: true, xp: row.xp_awarded, streak: row.current_streak };
}
