import type { Metadata } from "next";
import { PageHead } from "@/components/lv/PageHead";
import { WorldCards } from "@/components/lv/WorldCards";
import { LANGUAGES, allLessons, allModeLessons } from "@/content";

export const metadata: Metadata = { title: "Languages" };

export default function LanguagesPage() {
  const lessons = [...allLessons(), ...allModeLessons()];
  return (
    <>
      <PageHead kicker="Six languages, six worlds" title="Pick your world" sub="Each world has its own landscape, its own colour and its own lessons, from your first hello onwards." />
      <section className="band tinted">
        <div className="wrap">
          <WorldCards items={LANGUAGES.map((language) => ({ language, ready: lessons.filter((l) => l.language === language.code).length }))} />
        </div>
      </section>
    </>
  );
}
