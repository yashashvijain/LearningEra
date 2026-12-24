"use client";

import { motion } from "framer-motion";

/** The Learning Era "start" card used by every account screen. */
export function AuthCard({
  title,
  intro,
  children,
  footer,
}: {
  title: string;
  intro?: string;
  /** Kept for compatibility; the Learning Era card has no picture. */
  art?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <motion.div className="start-card" initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
      <h1>{title}</h1>
      {intro && <p className="sub">{intro}</p>}
      {children}
      {footer && <p className="field-hint" style={{ textAlign: "center", marginTop: 22, fontSize: 15 }}>{footer}</p>}
    </motion.div>
  );
}

export function FormNotice({ tone, children }: { tone: "info" | "error" | "success"; children: React.ReactNode }) {
  const color = tone === "error" ? "var(--no)" : tone === "success" ? "var(--ok)" : "var(--line)";
  return (
    <div role={tone === "error" ? "alert" : "status"} className="notice" style={{ borderColor: color, marginTop: 16 }}>
      {children}
    </div>
  );
}
