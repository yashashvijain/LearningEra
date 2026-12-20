import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { METHODS } from "@/components/lv/methods-data";
import { WorldHero } from "@/components/lv/WorldHero";
import { WorldPath, type PathNode, type PathTopic } from "@/components/lv/WorldPath";
import { Loader } from "@/components/lv/bits";
import { LANGUAGES, getCourses, getLanguage } from "@/content";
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
  const topics: PathTopic[] = core.topics.map((topic, ti) => {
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
      done: nodes.filter((n) => n.state === "done").length,
      total: nodes.length,
      nodes,
    };
  });

  const all = topics.flatMap((t) => t.nodes);
  const completed = all.filter((n) => n.state === "done").length;
  const pct = Math.round((completed / Math.max(1, all.length)) * 100);
  const nextUp = all.find((n) => n.state === "current") ?? all.find((n) => n.state === "open");

  return (
    <div style={worldStyle(language.code)}>
      <WorldHero language={language}>
        <div className="world-progress">
          <div className="bar" role="progressbar" aria-label="Course progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
            <i style={{ width: `${pct}%` }} />
          </div>
          <span>
            {completed} of {all.length} lessons · {pct}%
          </span>
        </div>
        <div className="world-actions">
          {nextUp ? (
            <Link href={nextUp.href!} className="btn btn-lg btn-light">
              {completed ? "Continue" : "Start"}: {nextUp.title}
            </Link>
          ) : (
            <span className="pill">Lessons in preparation</span>
          )}
          <Link href="/languages">Change world</Link>
        </div>
      </WorldHero>

      <section className="band">
        <div className="wrap">
          <h2>Your path</h2>
          <p className="sub">
            {core.title} · {core.level}. Finish a lesson to unlock the next one. In this preview, every written lesson is open so
            you can try each exercise type.
          </p>
          <WorldPath topics={topics} lang={language.code} />
          {writing && (
            <div className="course-card">
              <div>
                <h3>{writing.title}</h3>
                <p>{writing.description}</p>
              </div>
              <span className="pill">Lessons in preparation</span>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
