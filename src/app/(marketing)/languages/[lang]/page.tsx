import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Illustration } from "@/components/illustrations/Illustration";
import { WorldHero } from "@/components/lv/WorldHero";
import { Loader } from "@/components/lv/bits";
import { worldStyle } from "@/content/worlds";
import { LANGUAGES, getCourses, getLanguage } from "@/content";

export function generateStaticParams() {
  return LANGUAGES.map((l) => ({ lang: l.code }));
}

export async function generateMetadata({ params }: PageProps<"/languages/[lang]">): Promise<Metadata> {
  const l = getLanguage((await params).lang);
  return { title: l ? `Learn ${l.name}` : "Language" };
}

export default function LanguagePage({ params }: PageProps<"/languages/[lang]">) {
  return (
    <Suspense fallback={<Loader />}>
      <LanguageDetail params={params} />
    </Suspense>
  );
}

async function LanguageDetail({ params }: Pick<PageProps<"/languages/[lang]">, "params">) {
  const language = getLanguage((await params).lang);
  if (!language) notFound();
  const courses = getCourses(language.code);
  const core = courses[0];

  return (
    <div style={worldStyle(language.code)}>
      <WorldHero language={language} heading={`Learn ${language.name}`}>
        <p className="facts">
          <b>
            <span>Writing: </span>
            {language.script}
          </b>
          {language.romanization && (
            <b>
              <span>Romanization: </span>
              {language.romanization}
            </b>
          )}
          <b>
            <span>Level: </span>
            {language.level}
          </b>
        </p>
        <div className="world-actions">
          <Link href={`/learn/${language.code}`} className="btn btn-lg">
            Enter world
          </Link>
          <Link href={`/signup?lang=${language.code}`} className="btn btn-lg btn-ghost">Create a profile</Link>
        </div>
      </WorldHero>

      <section className="band tinted">
        <div className="wrap">
          <h2>Choose your course</h2>
          <p className="sub">Short illustrated lessons with audio, from your first hello to everyday conversations.</p>
          <div className="grid-2">
            {courses.map((course) => {
              const lessons = course.topics.reduce((n, t) => n + t.lessons.length, 0);
              return (
                <article key={course.id} className="panel">
                  <span className="pill">{course.level}</span>
                  <h3 style={{ marginTop: 12 }}>{course.title}</h3>
                  <p className="muted">{course.description}</p>
                  <p className="facts" style={{ margin: "14px 0 18px" }}>
                    <b>{course.hours}</b>
                    {course.kind === "core" && (
                      <>
                        <b>{course.topics.length} topics</b>
                        <b>{lessons} lessons</b>
                      </>
                    )}
                  </p>
                  {course.kind === "core" ? (
                    <Link href={`/learn/${language.code}`} className="btn">
                      Start learning
                    </Link>
                  ) : (
                    <span className="pill">Lessons in preparation</span>
                  )}
                </article>
              );
            })}
          </div>

          {core.topics.length > 0 && (
            <>
              <h2>What you&apos;ll learn</h2>
              <ol className="topic-grid">
                {core.topics.map((t, i) => (
                  <li key={t.id}>
                    <span className="tg-art">
                      <Illustration name={t.illustration} size={40} />
                    </span>
                    <span>
                      <b>
                        {i + 1}. {t.title}
                      </b>
                      <small>{t.description}</small>
                    </span>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
