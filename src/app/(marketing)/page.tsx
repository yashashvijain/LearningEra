import { ArrowRight, Flame, Star, Zap } from "lucide-react";
import { HeroArt } from "@/components/illustrations/HeroArt";
import { Illustration } from "@/components/illustrations/Illustration";
import { LanguageCard } from "@/components/marketing/LanguageCard";
import { Faq } from "@/components/marketing/Faq";
import { ButtonLink } from "@/components/ui/Button";
import { Badge, Card, Container, Eyebrow, ProgressBar, SectionHeading } from "@/components/ui/primitives";
import { LANGUAGES, getCoreCourse, getCourses, getLanguage } from "@/content";
import { site } from "@/config/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Languages />
      <Method />
      <Programmes />
      <Why />
      <Missions />
      <ProgressPreview />
      <Testimonials />
      <FaqSection />
    </>
  );
}

function Hero() {
  return (
    <section className="border-b border-border">
      <Container className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Eyebrow>Six languages · Beginner friendly</Eyebrow>
          <h1 className="mt-3 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">{site.tagline}</h1>
          <p className="mt-5 max-w-lg text-lg text-muted">
            Short illustrated lessons with native-script audio, real practice and a patient learning assistant. A few
            minutes a day is enough to start.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/signup" size="lg">
              Start learning <ArrowRight size={18} aria-hidden />
            </ButtonLink>
            <ButtonLink href="/languages" variant="secondary" size="lg">
              Explore languages
            </ButtonLink>
          </div>
        </div>
        <HeroArt className="mx-auto w-full max-w-md lg:max-w-none" />
      </Container>
    </section>
  );
}

function Languages() {
  return (
    <section aria-labelledby="langs" className="py-20">
      <Container>
        <SectionHeading id="langs" eyebrow="Languages" title="Choose a language to begin" intro="Every course starts from zero and teaches what you'll really use." />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LANGUAGES.map((l) => (
            <li key={l.code}>
              <LanguageCard language={l} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

const STEPS = [
  { art: "book", title: "See it", text: "Each new word comes with a simple drawing, the native script and a romanized reading." },
  { art: "headphones", title: "Hear it", text: "Play it at normal speed, slowly, or word by word until it sounds familiar." },
  { art: "cards", title: "Practise it", text: "Short exercises check that it stuck: pictures, listening, ordering and typing." },
  { art: "speak", title: "Use it", text: "Say it out loud and reply in small, realistic conversations." },
];

function Method() {
  return (
    <section aria-labelledby="method" className="border-y border-border bg-surface py-20">
      <Container>
        <SectionHeading id="method" eyebrow="How it works" title="A simple method that builds real habits" />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <Illustration name={s.art} size={56} />
              <p className="mt-4 text-sm font-semibold text-accent-ink">Step {i + 1}</p>
              <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <ButtonLink href="/how-it-works" variant="secondary" className="mt-10">
          More about the method
        </ButtonLink>
      </Container>
    </section>
  );
}

function Programmes() {
  const featured = [
    { course: getCoreCourse("ja"), art: "rice" },
    { course: getCoreCourse("fr"), art: "bread" },
    { course: getCourses("ko").find((c) => c.kind === "writing")!, art: "book" },
  ];
  return (
    <section aria-labelledby="programmes" className="py-20">
      <Container>
        <SectionHeading id="programmes" eyebrow="Programmes" title="Structured courses, one topic at a time" intro="Topics move from greetings to real conversations. Each lesson takes about five to ten minutes." />
        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {featured.map(({ course, art }) => {
            const lang = getLanguage(course.language)!;
            const lessons = course.topics.reduce((n, t) => n + t.lessons.length, 0);
            return (
              <li key={course.id}>
                <Card className="flex h-full flex-col p-6">
                  <div className="flex items-start justify-between">
                    <Illustration name={art} size={56} />
                    <Badge tone="sage">{course.level}</Badge>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{course.title}</h3>
                  <p className="mt-2 text-sm text-muted">{course.description}</p>
                  <p className="mt-4 text-xs text-muted">
                    {course.kind === "core" ? `${course.topics.length} topics · ${lessons} lessons · ` : ""}
                    {course.hours}
                  </p>
                  <ButtonLink href={`/languages/${lang.code}`} variant="secondary" size="sm" className="mt-6 self-start">
                    View programme
                  </ButtonLink>
                </Card>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

const WHY = [
  { art: "book", title: "Native scripts, properly", text: "Japanese, Korean and Chinese are shown in their own writing, with romanization alongside while you need it." },
  { art: "headphones", title: "Audio everywhere", text: "Every word and sentence can be played normally, slowly, or one word at a time." },
  { art: "speak", title: "Speaking practice", text: "Say phrases out loud and get feedback where your browser supports speech recognition." },
  { art: "assistant", title: "A learning assistant", text: "Ask about grammar, get example sentences, or practise a conversation in your own time." },
  { art: "steps", title: "Small, steady steps", text: "Lessons are short and topics unlock in order, so you always know what's next." },
  { art: "target", title: "Gentle motivation", text: "Daily goals, streaks and badges that encourage you without getting in the way." },
];

function Why() {
  return (
    <section aria-labelledby="why" className="border-y border-border bg-surface py-20">
      <Container>
        <SectionHeading id="why" eyebrow="Why learn with us" title="Designed for learning, not for distraction" />
        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w) => (
            <li key={w.title} className="flex gap-4">
              <Illustration name={w.art} size={44} className="shrink-0" />
              <div>
                <h3 className="font-semibold">{w.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{w.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function Missions() {
  const missions = [
    { art: "cards", title: "Review six words", text: "Turn over your flashcards from yesterday." },
    { art: "headphones", title: "Two listening exercises", text: "Train your ear with short audio clips." },
    { art: "speak", title: "Say one sentence", text: "Practise out loud, even just once." },
  ];
  return (
    <section aria-labelledby="missions" className="py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <SectionHeading
          id="missions"
          eyebrow="Daily missions"
          title="A small, clear goal every day"
          intro="Each day you get one short mission that fits your daily goal. Finish it to keep your streak going."
        />
        <ul className="space-y-3">
          {missions.map((m) => (
            <li key={m.title}>
              <Card className="flex items-center gap-4 p-4">
                <Illustration name={m.art} size={40} className="shrink-0" />
                <div>
                  <p className="font-semibold">{m.title}</p>
                  <p className="text-sm text-muted">{m.text}</p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function ProgressPreview() {
  return (
    <section aria-labelledby="progress" className="border-y border-border bg-surface py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <Card className="p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Example progress</p>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <MiniStat icon={<Flame size={18} className="text-accent" aria-hidden />} value="6" label="day streak" />
              <MiniStat icon={<Zap size={18} className="text-gold" aria-hidden />} value="640" label="total XP" />
              <MiniStat icon={<Star size={18} className="text-sage" aria-hidden />} value="Level 4" label="Beginner" />
            </div>
            <div className="mt-6">
              <div className="flex justify-between text-sm">
                <span>Food and drinks</span>
                <span className="text-muted">2 of 3 lessons</span>
              </div>
              <ProgressBar value={2 / 3} label="Topic progress" className="mt-2" />
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Badge tone="gold">First steps</Badge>
              <Badge tone="gold">Good listener</Badge>
              <Badge>One week · locked</Badge>
            </div>
          </Card>
        </div>
        <div className="order-1 lg:order-2">
          <SectionHeading
            id="progress"
            eyebrow="Progress"
            title="See how far you've come"
            intro="Your streak, XP, levels and badges are saved to your account, so you can pick up on any device."
          />
        </div>
      </Container>
    </section>
  );
}

function MiniStat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="rounded-[10px] bg-surface-2 p-3">
      <div className="flex justify-center">{icon}</div>
      <p className="mt-1 font-bold">{value}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}

/** Placeholder slots only: real learner quotes must be added before launch. */
function Testimonials() {
  return (
    <section aria-labelledby="testimonials" className="py-20">
      <Container>
        <SectionHeading id="testimonials" eyebrow="Testimonials" title="What learners say" />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <li key={n}>
              <figure className="flex h-full flex-col rounded-card border border-dashed border-border-strong p-6">
                <blockquote className="text-muted">Placeholder: add a real quote from a learner here before launch.</blockquote>
                <figcaption className="mt-auto pt-6 text-sm font-semibold">Learner name · Language</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 border-t border-border bg-surface py-20">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading id="faq-title" eyebrow="FAQ" title="Frequently asked questions" />
        <Faq />
      </Container>
    </section>
  );
}
