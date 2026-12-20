"use client";

import { MotionConfig } from "framer-motion";

/* One theme only: white with orange. Animations respect the device's
   reduced-motion setting. */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
