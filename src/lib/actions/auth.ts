"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { AuthError } from "@supabase/supabase-js";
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

/** Turns a Supabase auth error into something a learner can act on. */
function friendly(error: AuthError) {
  switch (error.code) {
    case "invalid_credentials":
      return "That email and password don't match an account. Check them, or create an account if you're new.";
    case "email_not_confirmed":
      return "Please confirm your email first: open the link we sent you, then log in.";
    case "user_already_exists":
    case "email_exists":
      return "An account with this email already exists. Try logging in.";
    case "over_email_send_rate_limit":
      return "We've sent too many emails for now. Please try again in an hour.";
    case "over_request_rate_limit":
      return "Too many attempts. Please wait a minute and try again.";
    case "weak_password":
      return "Please choose a stronger password.";
    case "email_address_invalid":
      return "We can't use that email address. Please check it or try another one.";
  }
  // Anything else is a problem on our side: keep the reason in the server log (never the email address).
  console.error("auth error", error.status, error.code ?? error.name);
  if (error.code === "email_address_not_authorized" || /sending .*email/i.test(error.message))
    return "We couldn't send your confirmation email, so your account isn't ready. This is a problem on our side, not yours.";
  if (error.name === "AuthRetryableFetchError") return "We can't reach our accounts service right now. Please try again in a minute.";
  return "Something went wrong on our side. Please try again.";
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
  if (error) return { message: friendly(error), tone: "error", values };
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
  if (error) return { message: friendly(error), tone: "error", values };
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
  if (error?.code?.startsWith("over_") || error?.name === "AuthRetryableFetchError") return { message: friendly(error), tone: "error", values };
  if (error) console.error("password reset email failed", error.status, error.code ?? error.name);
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
  if (error) return { tone: "error", message: friendly(error) };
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
