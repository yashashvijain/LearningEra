"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field, PasswordField } from "./Field";
import { FormNotice } from "./AuthCard";
import { validateEmail, validateNewPassword, validatePassword, validateUsername } from "@/lib/validation";

type Errors = Record<string, string | undefined>;

/** Phase 2: forms validate input; accounts are connected to Supabase in Phase 3. */
function PreviewDone({ children, next }: { children: React.ReactNode; next?: { href: string; label: string } }) {
  return (
    <FormNotice tone="info">
      <p>{children}</p>
      {next && (
        <Link href={next.href} className="mt-2 inline-block font-semibold text-accent-ink underline-offset-2 hover:underline">
          {next.label}
        </Link>
      )}
    </FormNotice>
  );
}

function read(e: FormEvent<HTMLFormElement>) {
  return Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
}

export function SignupForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = read(e);
    const errs = { username: validateUsername(v.username), email: validateEmail(v.email), password: validateNewPassword(v.password) };
    setErrors(errs);
    setDone(!Object.values(errs).some(Boolean));
  }
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <Field label="Username" name="username" autoComplete="username" error={errors.username} hint="3–20 letters, numbers, dots or underscores." />
      <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
      <PasswordField label="Password" name="password" autoComplete="new-password" error={errors.password} hint="At least 8 characters, with a letter and a number." />
      <Button type="submit" className="w-full">
        Create account
      </Button>
      {done && (
        <PreviewDone next={{ href: "/onboarding", label: "Continue the preview: choose a language →" }}>
          Your details look good. Accounts are connected in Phase 3, so no account was created yet.
        </PreviewDone>
      )}
    </form>
  );
}

export function LoginForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = read(e);
    const errs = { email: validateEmail(v.email), password: validatePassword(v.password) };
    setErrors(errs);
    setDone(!Object.values(errs).some(Boolean));
  }
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
      <div>
        <PasswordField label="Password" name="password" autoComplete="current-password" error={errors.password} />
        <Link href="/forgot-password" className="mt-2 inline-block text-sm font-medium text-accent-ink hover:underline">
          Forgot your password?
        </Link>
      </div>
      <Button type="submit" className="w-full">
        Log in
      </Button>
      {done && (
        <PreviewDone next={{ href: "/dashboard", label: "Open the dashboard preview →" }}>
          Logging in is connected in Phase 3. Until then, you can look around with sample data.
        </PreviewDone>
      )}
    </form>
  );
}

export function ForgotForm() {
  const [error, setError] = useState<string>();
  const [done, setDone] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const err = validateEmail(read(e).email);
    setError(err);
    setDone(!err);
  }
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <Field label="Email" name="email" type="email" autoComplete="email" error={error} />
      <Button type="submit" className="w-full">
        Send reset link
      </Button>
      {done && (
        <PreviewDone>
          Reset emails are sent once accounts are connected (Phase 3). No email was sent.
        </PreviewDone>
      )}
    </form>
  );
}

export function ResetForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = read(e);
    const errs = {
      password: validateNewPassword(v.password),
      confirm: v.confirm !== v.password ? "The passwords don't match." : undefined,
    };
    setErrors(errs);
    setDone(!Object.values(errs).some(Boolean));
  }
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <PasswordField label="New password" name="password" autoComplete="new-password" error={errors.password} hint="At least 8 characters, with a letter and a number." />
      <PasswordField label="Repeat new password" name="confirm" autoComplete="new-password" error={errors.confirm} />
      <Button type="submit" className="w-full">
        Save new password
      </Button>
      {done && <PreviewDone>Saving a new password works once accounts are connected (Phase 3). Nothing was changed.</PreviewDone>}
    </form>
  );
}
