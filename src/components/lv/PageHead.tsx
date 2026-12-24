import { WORLDS } from "@/content/worlds";
import { Scape, TileField } from "./Scape";

const TILES = [
  { ch: "あ", color: WORLDS.ja.color, lang: "ja" },
  { ch: "한", color: WORLDS.ko.color, lang: "ko" },
  { ch: "é", color: WORLDS.fr.color },
  { ch: "ñ", color: WORLDS.es.color },
  { ch: "好", color: WORLDS.zh.color, lang: "zh" },
  { ch: "A", color: WORLDS.en.color },
];

/** The night-sky header every page shares with the home page. */
export function PageHead({ kicker, title, sub, children }: { kicker?: string; title: React.ReactNode; sub?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="page-head">
      <Scape name="home" />
      <TileField tiles={TILES} />
      <div className="wrap">
        {kicker && <p className="kicker">{kicker}</p>}
        <h1>{title}</h1>
        {sub && <p className="lead">{sub}</p>}
        {children}
      </div>
    </section>
  );
}
