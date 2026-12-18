"use client";

import Link from "next/link";
import { useSyncExternalStore, useState } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";
import { Card, PreviewNotice } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/forms/Field";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};

export function SettingsForm() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const [goal, setGoal] = useState(10);
  const [romanization, setRomanization] = useState(true);
  const [slowFirst, setSlowFirst] = useState(false);

  return (
    <>
      <Section title="Appearance" description="Saved on this device now, and to your account from Phase 3.">
        <div role="radiogroup" aria-label="Theme" className="grid grid-cols-3 gap-2">
          {(
            [
              ["light", "Light", Sun],
              ["dark", "Dark", Moon],
              ["system", "System", Monitor],
            ] as const
          ).map(([id, label, Icon]) => {
            const on = mounted && theme === id;
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setTheme(id)}
                className={cn(
                  "flex flex-col items-center gap-2 rounded-[10px] border p-3 text-sm transition-colors",
                  on ? "border-accent-strong bg-accent-soft font-semibold" : "border-border hover:border-border-strong",
                )}
              >
                <Icon size={18} aria-hidden />
                {label}
              </button>
            );
          })}
        </div>
      </Section>

      <Section title="Learning">
        <fieldset>
          <legend className="text-sm font-medium">Daily goal</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {[5, 10, 15, 20].map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={goal === g}
                onClick={() => setGoal(g)}
                className={cn(
                  "rounded-[10px] border px-4 py-2 text-sm transition-colors",
                  goal === g ? "border-accent-strong bg-accent-soft font-semibold" : "border-border hover:border-border-strong",
                )}
              >
                {g} min
              </button>
            ))}
          </div>
        </fieldset>
        <Toggle label="Show romanization" description="Readings like “konnichiwa” under native script." checked={romanization} onChange={setRomanization} />
        <Toggle label="Play audio slowly first" description="New words play at slow speed the first time." checked={slowFirst} onChange={setSlowFirst} />
      </Section>

      <Section title="Account">
        <Field label="Username" defaultValue="sam" autoComplete="username" />
        <Field label="Email" type="email" defaultValue="sam@example.com" autoComplete="email" />
        <div className="flex flex-wrap gap-3">
          <Button disabled>Save changes</Button>
          <Link href="/reset-password" className="inline-flex h-11 items-center px-2 text-sm font-semibold text-accent-ink hover:underline">
            Change password
          </Link>
        </div>
        <PreviewNotice>Saving account details, learning preferences and logging out are connected in Phase 3.</PreviewNotice>
      </Section>
    </>
  );
}

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <Card className="p-6">
      <h2 className="font-semibold">{title}</h2>
      {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      <div className="mt-5 space-y-5">{children}</div>
    </Card>
  );
}

function Toggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn("relative h-6 w-11 shrink-0 rounded-full transition-colors", checked ? "bg-accent-strong" : "bg-border-strong")}
      >
        <span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white transition-[left]", checked ? "left-[22px]" : "left-0.5")} />
      </button>
    </div>
  );
}
