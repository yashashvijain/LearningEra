import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Illustration } from "@/components/illustrations/Illustration";
import { MethodDemo } from "@/components/lv/Methods";
import { METHODS } from "@/components/lv/methods-data";
import { WorldHero } from "@/components/lv/WorldHero";
import { WorldPath, type PathNode, type PathTopic } from "@/components/lv/WorldPath";
import { Loader } from "@/components/lv/bits";
import { LANGUAGES, allModeLessons, getCourses, getLanguage } from "@/content";
import { WORLDS, worldStyle } from "@/content/worlds";
import { getCompletedLessonIds } from "@/lib/auth";

export function generateStaticParams() {
  return LANGUAGES.map((l) => ({ lang: l.code }));
}

export async function generateMetadata({ params }: PageProps<"/learn/[lang]">): Promise<Metadata> {
  const l = getLanguage((await params).lang);
  return { title: l ? `${WORLDS[l.code].world} · ${l.name}` : "Programme" };
}

export default function ProgrammePage({ params }: PageProps<"/learn/[lang]">) {
  return (
    <Suspense fallback={<Loader />}>
      <Programme params={params} />
    </Suspense>
  );
}

const methodName = Object.fromEntries(METHODS.map((m) => [m.id, m.name])) as Record<string, string>;

async function Programme({ params }: Pick<PageProps<"/learn/[lang]">, "params">) {
  const language = getLanguage((await params).lang);
  if (!language) notFound();
  const world = WORLDS[language.code];
  const courses = getCourses(language.code);
  const core = courses.find((c) => c.kind === "core")!;
  const writing = courses.find((c) => c.kind === "writing");

  const completedIds = await getCompletedLessonIds();
  const firstOpen = core.topics.flatMap((t) => t.lessons).find((s) => s.content && !completedIds.has(s.id))?.id;
  let glyph = 0;
  const allTopics: PathTopic[] = core.topics.map((topic, ti) => {
    const nodes: PathNode[] = topic.lessons.map((slot, li) => {
      const state: PathNode["state"] = !slot.content ? "locked" : completedIds.has(slot.id) ? "done" : slot.id === firstOpen ? "current" : "open";
      const kinds = slot.content ? [...new Set(slot.content.exercises.map((e) => methodName[e.type]))].slice(0, 4) : [];
      return {
        id: slot.id,
        number: li + 1,
        title: slot.title,
        meta: slot.content ? `${slot.content.minutes} min · ${slot.content.xp} XP${slot.content.status === "draft" ? " · Draft, awaiting native review" : ""}` : "In preparation",
        icon: world.glyphs[glyph++ % world.glyphs.length],
        state,
        kinds,
        href: state === "locked" ? null : `/lesson/${slot.id}`,
      };
    });
    return {
      id: topic.id,
      index: ti + 1,
      title: topic.title,
      description: topic.description,
      illustration: topic.illustration,
      done: nodes.filter((n) => n.state === "done").length,
      total: nodes.length,
      nodes,
    };
  });

  // The path shows topics you can study now. The rest are listed below it.
  const topics = allTopics.filter((t) => t.nodes.some((n) => n.state !== "locked"));
  const upcoming = allTopics.filter((t) => !topics.includes(t));
  const modeLessons = allModeLessons().filter((x) => x.language === language.code);
  const modes = METHODS.map((m) => {
    const lessons = modeLessons.filter((x) => x.mode === m.id).map(({ lesson }) => ({ id: lesson.id, title: lesson.title, done: completedIds.has(lesson.id) }));
    return { ...m, lessons };
  });

  const nodes = topics.flatMap((t) => t.nodes).filter((n) => n.state !== "locked");
  const total = nodes.length + modeLessons.length;
  const completed = nodes.filter((n) => n.state === "done").length + modeLessons.filter((x) => completedIds.has(x.lesson.id)).length;
  const pct = Math.round((completed / Math.max(1, total)) * 100);
  const nextUp = nodes.find((n) => n.state === "current") ?? nodes.find((n) => n.state === "open");

  return (
    <div style={worldStyle(language.code)}>
      <WorldHero language={language}>
        <div className="world-progress">
          <div className="bar" role="progressbar" aria-label="Lessons finished in this world" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
            <i style={{ width: `${pct}%` }} />
          </div>
          <span>
            {completed} of {total} lessons · {pct}%
          </span>
        </div>
        <div className="world-actions">
          {nextUp ? (
            <Link href={nextUp.href!} className="btn btn-lg">
              {completed ? "Continue" : "Start"}: {nextUp.title}
            </Link>
          ) : (
            <a href="#practise" className="btn btn-lg">
              Keep practising
            </a>
          )}
          <Link href="/languages" className="btn btn-lg btn-ghost">
            Change world
          </Link>
        </div>
      </WorldHero>

      <section className="path-clip band tinted">
        <div className="wrap">
          <h2>Your path</h2>
          <p className="sub">
            {core.title} · {core.level}. Each lesson introduces new words, then practises them in every way.
          </p>
          <WorldPath topics={topics} lang={language.code} />
        </div>
      </section>

      <section className="band band-ink world-modes" id="practise" aria-labelledby="practise-h">
        <div className="wrap">
          <h2 id="practise-h">Practise your way</h2>
          <p className="sub">Twelve modes, two {language.name} lessons in each. Pick the kind of practice you feel like.</p>
          <ul className="wm-grid">
            {modes.map((m) => (
              <li key={m.id} className="wm">
                <div aria-hidden="true">
                  <MethodDemo id={m.id} />
                </div>
                <h3>{m.name}</h3>
                <div className="wm-lessons">
                  {m.lessons.map((l, i) => (
                    <Link key={l.id} href={`/lesson/${l.id}`} className={l.done ? "done" : undefined} aria-label={`${m.name}, lesson ${i + 1}: ${l.title}${l.done ? " (done)" : ""}`}>
                      <b>{l.done ? "✓" : i + 1}</b> {l.title}
                    </Link>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band tinted">
        <div className="wrap">
          <h2>Further along the road</h2>
          <p className="sub">These topics are planned for this world. Their lessons aren&apos;t written yet.</p>
          <ol className="topic-grid">
            {upcoming.map((t) => (
              <li key={t.id}>
                <span className="tg-art">
                  <Illustration name={t.illustration} size={40} />
                </span>
                <span>
                  <b>{t.title}</b>
                  <small>{t.description}</small>
                </span>
              </li>
            ))}
            {writing && (
              <li>
                <span className="tg-art" lang={language.code}>
                  {language.glyph}
                </span>
                <span>
                  <b>{writing.title}</b>
                  <small>{writing.description}</small>
                </span>
              </li>
            )}
          </ol>
        </div>
      </section>
    </div>
  );
}
