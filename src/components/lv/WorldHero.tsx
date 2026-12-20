import type { Language } from "@/content/types";
import { WORLDS, worldStyle } from "@/content/worlds";
import { Scene } from "./Scene";

/** A language world's coloured header with its spinning 3D glyphs. */
export function WorldHero({ language, heading, children }: { language: Language; heading?: string; children?: React.ReactNode }) {
  const w = WORLDS[language.code];
  const glyphs = w.glyphs.map((ch) => ({ ch, color: "#ffffff", ink: w.color }));
  return (
    <section className="world-hero" style={worldStyle(language.code)}>
      <div className="world-copy">
        <span className="wc-native big" lang={language.code}>
          {language.nativeName}
        </span>
        <h1>{heading ?? w.world}</h1>
        <p className="lead">{language.description}</p>
        {children}
      </div>
      <div className="world-3d" aria-hidden="true">
        <Scene glyphs={glyphs} core="#1b1f26" radius={3} camZ={8.5} spin={0.18} />
      </div>
    </section>
  );
}
