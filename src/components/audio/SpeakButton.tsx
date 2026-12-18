"use client";

import { useState } from "react";
import { Snail, Volume2 } from "lucide-react";
import { speak } from "@/lib/speech";
import { cn } from "@/lib/utils";

/** Plays text with the device voice. `slow` plays at 0.6× speed. */
export function SpeakButton({
  text,
  locale,
  label,
  slow = false,
  size = "md",
  className,
}: {
  text: string;
  locale: string;
  label: string;
  slow?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const Icon = slow ? Snail : Volume2;
  const s = { sm: "h-8 w-8", md: "h-10 w-10", lg: "h-14 w-14" }[size];

  async function play() {
    setPlaying(true);
    const ok = await speak(text, locale, slow ? 0.6 : 1);
    setPlaying(false);
    setFailed(!ok);
  }

  return (
    <button
      type="button"
      onClick={play}
      aria-label={label}
      title={failed ? "No voice available for this language on this device" : label}
      className={cn(
        "grid shrink-0 place-items-center rounded-full border transition-colors",
        playing ? "border-accent-strong bg-accent-soft text-accent-ink" : "border-border-strong bg-surface text-text hover:bg-surface-2",
        s,
        className,
      )}
    >
      <Icon size={size === "lg" ? 24 : size === "sm" ? 15 : 18} aria-hidden />
    </button>
  );
}
