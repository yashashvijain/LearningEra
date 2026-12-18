import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock, BookOpen, Layers } from "lucide-react";
import { Illustration } from "@/components/illustrations/Illustration";
import { LanguageGlyph } from "@/components/marketing/LanguageCard";
import { ButtonLink } from "@/components/ui/Button";
import { Badge, Card, Container } from "@/components/ui/primitives";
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
    <Container className="py-14 sm:py-20">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-card bg-surface-2" />}>
        <LanguageDetail params={params} />
      </Suspense>
    </Container>
  );
}

async function LanguageDetail({ params }: Pick<PageProps<"/languages/[lang]">, "params">) {
  const language = getLanguage((await params).lang);
  if (!language) notFound();
  const courses = getCourses(language.code);

  return (
    <>
      <div className="flex flex-wrap items-center gap-4">
        <LanguageGlyph language={language} size="lg" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Learn {language.name}</h1>
          <p lang={language.code} className="text-lg text-muted">
            {language.nativeName}
          </p>
        </div>
      </div>
      <p className="mt-6 max-w-2xl text-muted">{language.description}</p>
      <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm">
        <div>
          <dt className="inline text-muted">Writing: </dt>
          <dd className="inline font-medium">{language.script}</dd>
        </div>
        {language.romanization && (
          <div>
            <dt className="inline text-muted">Romanization: </dt>
            <dd className="inline font-medium">{language.romanization}</dd>
          </div>
        )}
        <div>
          <dt className="inline text-muted">Level: </dt>
          <dd className="inline font-medium">{language.level}</dd>
        </div>
      </dl>

      <h2 className="mt-14 text-xl font-semibold">Choose your course</h2>
      <ul className="mt-5 grid gap-4 lg:grid-cols-2">
        {courses.map((course) => {
          const lessons = course.topics.reduce((n, t) => n + t.lessons.length, 0);
          return (
            <li key={course.id}>
              <Card className="flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <Illustration name={course.kind === "writing" ? "book" : "steps"} size={52} />
                  <Badge tone="sage">{course.level}</Badge>
                </div>
                <h3 className="mt-4 text-lg font-semibold">{course.title}</h3>
                <p className="mt-2 text-sm text-muted">{course.description}</p>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                  <li className="inline-flex items-center gap-1.5">
                    <Clock size={15} aria-hidden /> {course.hours}
                  </li>
                  {course.kind === "core" && (
                    <>
                      <li className="inline-flex items-center gap-1.5">
                        <Layers size={15} aria-hidden /> {course.topics.length} topics
                      </li>
                      <li className="inline-flex items-center gap-1.5">
                        <BookOpen size={15} aria-hidden /> {lessons} lessons
                      </li>
                    </>
                  )}
                </ul>
                <ButtonLink href={`/signup?lang=${language.code}`} className="mt-6 self-start">
                  Start learning
                </ButtonLink>
              </Card>
            </li>
          );
        })}
      </ul>

      {courses[0].topics.length > 0 && (
        <>
          <h2 className="mt-14 text-xl font-semibold">What you&apos;ll learn in {courses[0].title}</h2>
          <ol className="mt-5 grid gap-3 sm:grid-cols-2">
            {courses[0].topics.map((t, i) => (
              <li key={t.id} className="flex items-center gap-4 rounded-card border border-border bg-surface p-4">
                <Illustration name={t.illustration} size={40} className="shrink-0" />
                <div>
                  <p className="font-semibold">
                    <span className="mr-1.5 text-muted">{i + 1}.</span>
                    {t.title}
                  </p>
                  <p className="text-sm text-muted">{t.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </>
      )}
    </>
  );
}
