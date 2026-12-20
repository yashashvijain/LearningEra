import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Loader } from "@/components/lv/bits";
import { MethodDemo } from "@/components/lv/Methods";
import { LANGUAGES, MODES, allModeLessons, getMode } from "@/content";
import { WORLDS, worldStyle } from "@/content/worlds";
import { getCompletedLessonIds } from "@/lib/auth";

export function generateStaticParams() {
  return MODES.map((m) => ({ mode: m.id }));
}

export async function generateMetadata({ params }: PageProps<"/modes/[mode]">): Promise<Metadata> {
  const m = getMode((await params).mode);
  return { title: m ? `${m.name} mode` : "Learning mode" };
}

export default function ModePage({ params }: PageProps<"/modes/[mode]">) {
  return (
    <section className="band">
      <div className="wrap">
        <Suspense fallback={<Loader />}>
          <Mode params={params} />
        </Suspense>
      </div>
    </section>
  );
}

async function Mode({ params }: Pick<PageProps<"/modes/[mode]">, "params">) {
  const mode = getMode((await params).mode);
  if (!mode) notFound();
  const done = await getCompletedLessonIds();
  const lessons = allModeLessons(mode.id);

  return (
    <>
      <nav className="mode-tabs" aria-label="Learning modes">
        {MODES.map((m) => (
          <Link key={m.id} href={`/modes/${m.id}`} aria-current={m.id === mode.id ? "page" : undefined}>
            {m.name}
          </Link>
        ))}
      </nav>

      <div className="grid-2" style={{ alignItems: "center", marginBottom: 40 }}>
        <div>
          <p className="kicker">Learning mode</p>
          <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)", margin: "0 0 10px" }}>{mode.name}</h1>
          <p className="sub">{mode.text} Two lessons in every language. Pick one to start.</p>
        </div>
        <div className="method" aria-hidden style={{ maxWidth: 420 }}>
          <MethodDemo id={mode.id} />
        </div>
      </div>

      <div className="mode-langs">
        {LANGUAGES.map((l) => (
          <section key={l.code} id={l.code} className="mode-lang" style={worldStyle(l.code)} aria-labelledby={`${l.code}-h`}>
            <h2 id={`${l.code}-h`}>
              <span className="badge" style={{ width: 40, height: 40, fontSize: 20, background: "var(--c)", color: "var(--on-c)" }} lang={l.code} aria-hidden>
                {l.glyph}
              </span>
              {l.name}
              <small className="muted" style={{ fontSize: 15, fontWeight: 500 }}>
                {WORLDS[l.code].world}
              </small>
            </h2>
            <ul className="mode-lessons">
              {lessons
                .filter((x) => x.language === l.code)
                .map(({ lesson }, i) => (
                  <li key={lesson.id}>
                    <Link href={`/lesson/${lesson.id}`} className={`mode-lesson ${done.has(lesson.id) ? "done" : ""}`}>
                      <span className="n" aria-hidden>
                        {done.has(lesson.id) ? "✓" : i + 1}
                      </span>
                      <span>
                        <b>{lesson.title}</b>
                        <small>
                          {lesson.exercises.length} {lesson.exercises.length === 1 ? "exercise" : "exercises"} · {lesson.xp} XP
                          {done.has(lesson.id) ? " · Done" : ""}
                        </small>
                      </span>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
