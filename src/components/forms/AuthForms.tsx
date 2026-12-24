"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { Field, PasswordField } from "./Field";
import { FormNotice } from "./AuthCard";
import { requestPasswordReset, resetPassword, signIn, signUp, type FormState } from "@/lib/actions/auth";

const EMPTY: FormState = {};

function Message({ state }: { state: FormState }) {
  return state.message ? <FormNotice tone={state.tone ?? "info"}>{state.message}</FormNotice> : null;
}

export function SignupForm() {
  const [state, action, pending] = useActionState(signUp, EMPTY);
  if (state.tone === "success") return <Message state={state} />;
  return (
    <form action={action} noValidate className="space-y-4">
      <Field label="Username" name="username" autoComplete="username" defaultValue={state.values?.username} error={state.errors?.username} hint="3–20 letters, numbers or underscores." />
      <Field label="Email" name="email" type="email" autoComplete="email" defaultValue={state.values?.email} error={state.errors?.email} />
      <PasswordField label="Password" name="password" autoComplete="new-password" error={state.errors?.password} hint="At least 8 characters, with a letter and a number." />
      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Creating your account…" : "Create account"}
      </Button>
      <Message state={state} />
    </form>
  );
}

/** Why an email link brought them here instead of signing them in. */
const LINK_NOTICES: Record<string, { tone: "error" | "info"; text: string }> = {
  link: { tone: "error", text: "That link has expired or was already used. Log in, or ask for a new link." },
  confirmed: { tone: "info", text: "Your email should be confirmed now. Log in to continue." },
  browser: { tone: "error", text: "Open the reset link in the same browser you asked for it from, or ask for a new one here." },
};

export function LoginForm({ next, notice }: { next?: string; notice?: string }) {
  const [state, action, pending] = useActionState(signIn, EMPTY);
  const link = notice && Object.hasOwn(LINK_NOTICES, notice) ? LINK_NOTICES[notice] : null;
  return (
    <form action={action} noValidate className="space-y-4">
      {link && !state.message && <FormNotice tone={link.tone}>{link.text}</FormNotice>}
      <input type="hidden" name="next" value={next ?? ""} />
      <Field label="Email" name="email" type="email" autoComplete="email" defaultValue={state.values?.email} error={state.errors?.email} />
      <div>
        <PasswordField label="Password" name="password" autoComplete="current-password" error={state.errors?.password} />
        <Link href="/forgot-password" className="mt-2 inline-block text-sm font-medium text-accent-ink hover:underline">
          Forgot your password?
        </Link>
      </div>
      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Logging in…" : "Log in"}
      </Button>
      <Message state={state} />
    </form>
  );
}

export function ForgotForm() {
  const [state, action, pending] = useActionState(requestPasswordReset, EMPTY);
  if (state.tone === "success") return <Message state={state} />;
  return (
    <form action={action} noValidate className="space-y-4">
      <Field label="Email" name="email" type="email" autoComplete="email" defaultValue={state.values?.email} error={state.errors?.email} />
      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Sending…" : "Send reset link"}
      </Button>
      <Message state={state} />
    </form>
  );
}

export function ResetForm() {
  const [state, action, pending] = useActionState(resetPassword, EMPTY);
  return (
    <form action={action} noValidate className="space-y-4">
      <PasswordField label="New password" name="password" autoComplete="new-password" error={state.errors?.password} hint="At least 8 characters, with a letter and a number." />
      <PasswordField label="Repeat new password" name="confirm" autoComplete="new-password" error={state.errors?.confirm} />
      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Saving…" : "Save new password"}
      </Button>
      <Message state={state} />
    </form>
  );
}
