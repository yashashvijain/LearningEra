"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/auth-paths";
import { validateEmail, validateNewPassword, validatePassword, validateUsername } from "@/lib/validation";

export type FormState = {
  errors?: Record<string, string | undefined>;
  message?: string;
  tone?: "error" | "success" | "info";
  values?: Record<string, string>;
};

const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const hasErrors = (e: Record<string, string | undefined>) => Object.values(e).some(Boolean);

async function siteOrigin() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? (host?.startsWith("localhost") ? "http" : "https");
  return host ? `${proto}://${host}` : (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");
}

function friendly(message: string) {
  const m = message.toLowerCase();
  if (m.includes("invalid login")) return "That email and password don't match an account.";
  if (m.includes("email not confirmed")) return "Please confirm your email first: open the link we sent you, then log in.";
  if (m.includes("already registered") || m.includes("already exists")) return "An account with this email already exists. Try logging in.";
  if (m.includes("rate limit") || m.includes("security purposes")) return "Too many attempts. Please wait a minute and try again.";
  if (m.includes("weak") || m.includes("password should")) return "Please choose a stronger password.";
  return "Something went wrong. Please try again.";
}

export async function signUp(_: FormState, form: FormData): Promise<FormState> {
  const values = { username: text(form, "username"), email: text(form, "email") };
  const password = String(form.get("password") ?? "");
  const errors = { username: validateUsername(values.username), email: validateEmail(values.email), password: validateNewPassword(password) };
  if (hasErrors(errors)) return { errors, values };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: values.email,
    password,
    options: {
      data: { username: values.username, display_name: values.username },
      emailRedirectTo: `${await siteOrigin()}/auth/callback?next=/onboarding`,
    },
  });
  if (error) return { message: friendly(error.message), tone: "error", values };
  // With email confirmation on, an existing address comes back as a user with no identities.
  if (data.user && data.user.identities?.length === 0)
    return { message: "An account with this email already exists. Try logging in.", tone: "error", values };
  if (data.session) redirect("/onboarding");
  return {
    tone: "success",
    message: `Almost there! We sent a confirmation link to ${values.email}. Open it to finish creating your account.`,
  };
}

export async function signIn(_: FormState, form: FormData): Promise<FormState> {
  const values = { email: text(form, "email") };
  const password = String(form.get("password") ?? "");
  const errors = { email: validateEmail(values.email), password: validatePassword(password) };
  if (hasErrors(errors)) return { errors, values };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email: values.email, password });
  if (error) return { message: friendly(error.message), tone: "error", values };
  redirect(safeNext(text(form, "next")));
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

export async function requestPasswordReset(_: FormState, form: FormData): Promise<FormState> {
  const values = { email: text(form, "email") };
  const err = validateEmail(values.email);
  if (err) return { errors: { email: err }, values };
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(values.email, {
    redirectTo: `${await siteOrigin()}/auth/callback?next=/reset-password`,
  });
  if (error && friendly(error.message).startsWith("Too many")) return { message: friendly(error.message), tone: "error", values };
  // Same answer whether or not the address has an account, so it can't be used to look up emails.
  return { tone: "success", message: "If that email has an account, a reset link is on its way. Check your inbox." };
}

export async function resetPassword(_: FormState, form: FormData): Promise<FormState> {
  const password = String(form.get("password") ?? "");
  const errors = {
    password: validateNewPassword(password),
    confirm: form.get("confirm") !== password ? "The passwords don't match." : undefined,
  };
  if (hasErrors(errors)) return { errors };
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { tone: "error", message: "This reset link has expired. Ask for a new one from “Forgot your password?”." };
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { tone: "error", message: friendly(error.message) };
  redirect("/dashboard");
}

export async function deleteAccount(_: FormState, form: FormData): Promise<FormState> {
  if (text(form, "confirm") !== "DELETE") return { errors: { confirm: "Type DELETE in capitals to confirm." } };
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  // Runs as the signed-in user; the database function deletes only that user's own account.
  const { error } = await supabase.rpc("delete_my_account");
  if (error) return { tone: "error", message: "We couldn't delete your account. Please try again." };
  await supabase.auth.signOut();
  redirect("/?account=deleted");
}
