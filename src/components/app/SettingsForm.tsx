"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { Field } from "@/components/forms/Field";
import { FormNotice } from "@/components/forms/AuthCard";
import { saveSettings } from "@/lib/actions/profile";

export function SettingsForm({ displayName, dailyGoal, username, email }: { displayName: string; dailyGoal: number; username: string; email: string }) {
  const [goal, setGoal] = useState(dailyGoal);
  const [name, setName] = useState(displayName);
  const [pending, start] = useTransition();
  const [result, setResult] = useState<{ ok?: boolean; error?: string } | null>(null);

  return (
    <>
      <div className="panel">
        <h2>Learning</h2>
        <fieldset style={{ border: 0, padding: 0, margin: "0 0 10px" }}>
          <legend style={{ fontWeight: 700, marginBottom: 8 }}>Daily goal</legend>
          <div className="pick-grid" style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))", marginTop: 0 }}>
            {[5, 10, 15, 20].map((g) => (
              <button key={g} type="button" aria-pressed={goal === g} onClick={() => setGoal(g)} className={`pick ${goal === g ? "on" : ""}`}>
                <b>{g}</b>
                <small>min</small>
              </button>
            ))}
          </div>
        </fieldset>
        <Field label="Display name" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} autoComplete="nickname" hint="Shown on your profile and the dashboard." />
        <button
          type="button"
          className="btn"
          disabled={pending}
          onClick={() =>
            start(async () => {
              setResult(await saveSettings(name, goal));
            })
          }
        >
          {pending ? "Saving…" : "Save changes"}
        </button>
        {result?.ok && <FormNotice tone="success">Saved.</FormNotice>}
        {result?.error && <FormNotice tone="error">{result.error}</FormNotice>}
      </div>

      <div className="panel">
        <h2>Sign-in details</h2>
        <Field label="Username" value={`@${username}`} readOnly />
        <Field label="Email" type="email" value={email} readOnly />
        <Link href="/forgot-password" className="text-link">
          Change password (we&apos;ll email you a link)
        </Link>
      </div>
    </>
  );
}
