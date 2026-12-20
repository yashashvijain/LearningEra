import type { Metadata } from "next";
import { WorldCards } from "@/components/lv/WorldCards";
import { LANGUAGES, allLessons } from "@/content";

export const metadata: Metadata = { title: "Languages" };

export default function LanguagesPage() {
  const lessons = allLessons();
  return (
    <section className="band">
      <div className="wrap">
        <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)" }}>Pick your world</h1>
        <p className="sub">
          Each language has a structured beginner course. Japanese, Korean and Chinese also have a writing course to help you read.
        </p>
        <WorldCards items={LANGUAGES.map((language) => ({ language, ready: lessons.filter((l) => l.language === language.code).length }))} />
      </div>
    </section>
  );
}
