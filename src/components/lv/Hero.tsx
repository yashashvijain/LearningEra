"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Scene } from "./Scene";
import type { Glyph } from "./GlyphScene";

const HERO_GLYPHS: Glyph[] = [
  ["あ", "#e5383b"], ["한", "#2563eb"], ["é", "#0f9d8a"], ["A", "#f59e0b"], ["ñ", "#db2777"], ["中", "#7c3aed"],
  ["語", "#e5383b"], ["ㄱ", "#2563eb"], ["ç", "#0f9d8a"], ["&", "#f59e0b"], ["¿", "#db2777"], ["好", "#7c3aed"],
  ["カ", "#e5383b"], ["밥", "#2563eb"], ["à", "#0f9d8a"], ["Q", "#f59e0b"],
].map(([ch, color]) => ({ ch, color }));

export function Hero({ worlds, lessons, modes }: { worlds: number; lessons: number; modes: number }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <motion.p className="kicker" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          French · Spanish · Korean · Chinese · Japanese · English
        </motion.p>
        <motion.h1 id="hero-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
          Learn languages by building them
        </motion.h1>
        <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          Each language is its own world. Meet every word with a picture and a voice, build sentences tile by tile, and
          talk your way through real scenes. Get one wrong and it comes back until you&apos;ve got it.
        </motion.p>
        <motion.div className="hero-cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <a href="#worlds" className="btn btn-lg">
            Choose a world
          </a>
          <Link href="/#modes" className="btn btn-ghost btn-lg">
            Pick a learning mode
          </Link>
        </motion.div>
        <motion.dl className="hero-stats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
          <div>
            <dt>Worlds</dt>
            <dd>{worlds}</dd>
          </div>
          <div>
            <dt>Lessons ready</dt>
            <dd>{lessons || "–"}</dd>
          </div>
          <div>
            <dt>Learning modes</dt>
            <dd>{modes}</dd>
          </div>
        </motion.dl>
      </div>
      <div className="hero-3d" aria-hidden="true">
        <Scene glyphs={HERO_GLYPHS} core="#f4f1ea" />
      </div>
    </section>
  );
}
