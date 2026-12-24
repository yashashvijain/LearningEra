import type { Language } from "@/content/types";
import { WORLDS, worldStyle } from "@/content/worlds";
import { Scape } from "./Scape";
import { Scene } from "./Scene";

/** A language world's header: its landscape at night with the spinning 3D glyphs above it. */
export function WorldHero({ language, heading, children }: { language: Language; heading?: string; children?: React.ReactNode }) {
  const w = WORLDS[language.code];
  const glyphs = w.glyphs.map((ch, i) => (i % 3 === 2 ? { ch, color: "#ffffff", ink: w.color } : { ch, color: w.color, ink: w.onColor }));
  return (
    <section className="world-hero" style={worldStyle(language.code)}>
      <Scape name={language.code} />
      <div className="world-copy">
        <span className="wc-native big" lang={language.code}>
          {language.nativeName}
        </span>
        <h1>{heading ?? w.world}</h1>
        <p className="lead">{language.description}</p>
        {children}
      </div>
      <div className="world-3d" aria-hidden="true">
        <Scene glyphs={glyphs} core="#f4f1ea" radius={3} camZ={8.5} spin={0.18} />
      </div>
    </section>
  );
}
