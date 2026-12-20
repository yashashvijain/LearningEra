"use client";

import { motion } from "framer-motion";
import type { Language } from "@/content/types";
import { WORLDS, worldStyle } from "@/content/worlds";
import { TiltCard } from "./TiltCard";

export type WorldCardData = { language: Language; ready: number };

/** The six language worlds as tilting 3D cards. */
export function WorldCards({ items, hrefBase = "/learn" }: { items: WorldCardData[]; hrefBase?: string }) {
  return (
    <ul className="worlds">
      {items.map(({ language: l, ready }, i) => {
        const w = WORLDS[l.code];
        return (
          <motion.li key={l.code} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 * i, duration: 0.5 }}>
            <TiltCard href={`${hrefBase}/${l.code}`} className="world-card" style={worldStyle(l.code)} label={`${l.name}: ${w.world}. Enter world`}>
              <div className="wc-glyphs" aria-hidden="true">
                {w.glyphs.slice(0, 5).map((g, j) => (
                  <span key={j} style={{ "--i": j } as React.CSSProperties} lang={l.code}>
                    {g}
                  </span>
                ))}
              </div>
              <div className="wc-body">
                <span className="wc-native" lang={l.code}>
                  {l.nativeName}
                </span>
                <h3>{l.name}</h3>
                <p className="wc-world">{w.world}</p>
                <p className="wc-tag">{w.tagline}</p>
                <span className="wc-meta">{ready ? `${ready} lessons` : "Coming soon"} · Enter world →</span>
              </div>
            </TiltCard>
          </motion.li>
        );
      })}
    </ul>
  );
}
