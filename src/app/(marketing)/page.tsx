import { Hero } from "@/components/lv/Hero";
import { MethodGrid } from "@/components/lv/MethodGrid";
import { METHODS } from "@/components/lv/methods-data";
import { WorldCards } from "@/components/lv/WorldCards";
import { Faq } from "@/components/marketing/Faq";
import { LANGUAGES, allLessons, allModeLessons } from "@/content";

const FLOW: [string, string][] = [
  ["Discover", "Story cards introduce each new word or sentence with a picture, a voice and a word-by-word breakdown."],
  ["Recognise", "Picture matches and sound hunts lock in what each item looks and sounds like."],
  ["Build", "Forge sentences tile by tile, fill gaps and type translations to produce the language yourself."],
  ["Use", "Live scenes and speaking practice test you in context. Wrong answers come back until you get them right."],
];

export default function HomePage() {
  const lessons = [...allLessons(), ...allModeLessons()];
  const ready = (code: string) => lessons.filter((l) => l.language === code).length;

  return (
    <>
      <Hero worlds={LANGUAGES.length} lessons={lessons.length} modes={METHODS.length} />

      <section className="band" id="worlds" aria-labelledby="worlds-title">
        <div className="wrap">
          <h2 id="worlds-title">Pick your world</h2>
          <p className="sub">Six languages, six worlds, one beginner programme each: greetings, food, directions, shopping, travel and everyday conversations.</p>
          <WorldCards items={LANGUAGES.map((language) => ({ language, ready: ready(language.code) }))} />
        </div>
      </section>

      <section className="band band-ink" id="modes" aria-labelledby="methods-title">
        <div className="wrap">
          <h2 id="methods-title">Twelve learning modes</h2>
          <p className="sub">Every lesson mixes these modes, so you see, hear, build and use each word before moving on.</p>
          <MethodGrid />
        </div>
      </section>

      <section className="band" aria-labelledby="flow-title">
        <div className="wrap">
          <h2 id="flow-title">How a lesson flows</h2>
          <ol className="flow">
            {FLOW.map(([t, d], i) => (
              <li key={t} style={{ "--w": `${25 * (i + 1)}%` } as React.CSSProperties}>
                <span className="flow-bar" />
                <strong>{t}</strong>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band band-tight" id="faq" aria-labelledby="faq-title" style={{ paddingBottom: "clamp(48px, 7vw, 100px)" }}>
        <div className="wrap">
          <h2 id="faq-title">Questions</h2>
          <Faq />
        </div>
      </section>
    </>
  );
}
