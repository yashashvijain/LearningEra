"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { loadCjkFonts } from "@/lib/cjk-fonts";

/* One theme only: white with orange. Animations respect the device's
   reduced-motion setting. */
export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => void loadCjkFonts(), []);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
