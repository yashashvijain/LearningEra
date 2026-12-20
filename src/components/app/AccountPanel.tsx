"use client";

import { useActionState, useState } from "react";
import { LogOut, Trash2 } from "lucide-react";
import { Field } from "@/components/forms/Field";
import { FormNotice } from "@/components/forms/AuthCard";
import { deleteAccount, signOut, type FormState } from "@/lib/actions/auth";

/** Log out, and permanently delete the account (with a typed confirmation). */
export function AccountPanel({ username }: { username: string }) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(deleteAccount, {} as FormState);

  return (
    <div className="grid-2" style={{ alignItems: "start" }}>
      <div className="panel">
        <h2>Account</h2>
        <p className="muted">
          Signed in as <b>@{username}</b>.
        </p>
        <form action={signOut}>
          <button type="submit" className="btn btn-ghost">
            <LogOut size={18} aria-hidden /> Log out
          </button>
        </form>
      </div>

      <div className="panel danger-zone">
        <h2>Delete account</h2>
        <p className="muted">
          This permanently deletes your account, your profile, your XP, streaks and all learning history. It can&apos;t be undone.
        </p>
        {!open ? (
          <button type="button" className="btn btn-danger" onClick={() => setOpen(true)}>
            <Trash2 size={18} aria-hidden /> Delete my account…
          </button>
        ) : (
          <form action={action} noValidate>
            <Field label="Type DELETE to confirm" name="confirm" autoComplete="off" error={state.errors?.confirm} />
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button type="submit" className="btn btn-danger" disabled={pending}>
                {pending ? "Deleting…" : "Permanently delete my account"}
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)} disabled={pending}>
                Cancel
              </button>
            </div>
            {state.message && <FormNotice tone="error">{state.message}</FormNotice>}
          </form>
        )}
      </div>
    </div>
  );
}
