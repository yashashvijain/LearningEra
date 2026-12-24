"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { LANGUAGES } from "@/content";
import { isAvatar, NO_AVATAR } from "@/lib/avatar";

const GOALS = [5, 10, 15, 20];

/** Saves the onboarding choices to the signed-in learner's profile. */
export async function saveOnboarding(language: string, dailyGoal: number) {
  if (!LANGUAGES.some((l) => l.code === language) || !GOALS.includes(dailyGoal)) return { error: "Please choose a language and a goal." };
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/onboarding");
  const { error } = await supabase.from("profiles").update({ active_language: language, daily_goal: dailyGoal }).eq("id", user.id);
  if (error) return { error: "We couldn't save your choices. Please try again." };
  // Ignore "already added" when someone repeats onboarding.
  await supabase.from("user_languages").upsert({ user_id: user.id, language_code: language }, { onConflict: "user_id,language_code", ignoreDuplicates: true });
  redirect("/dashboard");
}

/** Settings: display name and daily goal. */
export async function saveSettings(displayName: string, dailyGoal: number) {
  const name = displayName.trim();
  if (name.length < 1 || name.length > 40) return { error: "Use 1 to 40 characters for your name." };
  if (!GOALS.includes(dailyGoal)) return { error: "Choose a daily goal." };
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/settings");
  const { error } = await supabase.from("profiles").update({ display_name: name, daily_goal: dailyGoal }).eq("id", user.id);
  return error ? { error: "We couldn't save your settings. Please try again." } : { ok: true as const };
}

async function setAvatar(avatar: string): Promise<{ ok?: true; error?: string }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Please log in again to change your picture." };
  const { error } = await supabase.from("profiles").update({ avatar }).eq("id", user.id);
  if (error) return { error: "We couldn't save your picture. Please try again." };
  // The picture is in the bar on every page.
  revalidatePath("/", "layout");
  return { ok: true };
}

/** Saves a new profile picture (a small square JPEG made in the browser). */
export async function savePhoto(photo: string) {
  if (!isAvatar(photo)) return { error: "That picture can't be used. Please choose another one." };
  return setAvatar(photo);
}

export async function removePhoto() {
  return setAvatar(NO_AVATAR);
}
