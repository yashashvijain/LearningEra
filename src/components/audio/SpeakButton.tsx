"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Snail, Volume2 } from "lucide-react";
import { speak } from "@/lib/speech";
import { cn } from "@/lib/utils";

/** Plays text with the device voice (Learning Era speaker button). `slow` plays at 0.6× speed. */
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

  async function play(e: React.MouseEvent) {
    e.stopPropagation();
    setPlaying(true);
    const ok = await speak(text, locale, slow ? 0.6 : 0.95);
    setPlaying(false);
    setFailed(!ok);
  }

  return (
    <motion.button
      type="button"
      onClick={play}
      whileTap={{ scale: 0.9 }}
      aria-label={label}
      title={failed ? "No voice available for this language on this device" : label}
      className={cn("speak", size === "lg" && "big", playing && "playing", className)}
    >
      <Icon size={size === "lg" ? 40 : size === "sm" ? 16 : 18} aria-hidden />
      {slow && size !== "lg" && <span>Slow</span>}
    </motion.button>
  );
}
