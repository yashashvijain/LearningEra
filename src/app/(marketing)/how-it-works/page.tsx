import type { Metadata } from "next";
import { Illustration } from "@/components/illustrations/Illustration";
import { ButtonLink } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "How it works" };

const SECTIONS = [
  {
    art: "steps",
    title: "A clear path",
    text: "Each language has a course split into levels and topics: greetings, numbers, food, directions and more. Each topic has a few short lessons, and the next topic opens when you finish the one before.",
  },
  {
    art: "book",
    title: "New words, introduced gently",
    text: "A lesson starts with a handful of new words and sentences. Each one has a drawing, the native script, a romanized reading and its meaning, and you can play it at normal speed, slowly or word by word.",
  },
  {
    art: "cards",
    title: "Twelve kinds of practice",
    text: "Match pictures and words, listen and choose, fill in the blank, put words in order, translate, build sentences, review flashcards, answer questions about a short recording, reply in a conversation and practise saying phrases out loud.",
  },
  {
    art: "assistant",
    title: "Help when you need it",
    text: "When something doesn't make sense, the learning assistant can explain the grammar, give more examples, or practise a conversation with you. It sits outside your lessons so they stay focused.",
  },
  {
    art: "target",
    title: "Little and often",
    text: "Set a daily goal of five to twenty minutes. Streaks, XP and badges keep track quietly, and the leaderboard is there if you like a little friendly competition.",
  },
];

export default function HowItWorksPage() {
  return (
    <Container className="py-14 sm:py-20">
      <SectionHeading as="h1" eyebrow="How it works" title="Learn the way you'd learn from a good teacher" intro="Look, listen, practise, then use it. Every lesson follows the same calm rhythm." />
      <ol className="mt-14 space-y-12">
        {SECTIONS.map((s, i) => (
          <li key={s.title} className="grid grid-cols-1 gap-5 sm:grid-cols-[auto_1fr] sm:gap-8">
            <Illustration name={s.art} size={72} />
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-accent-ink">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-1 text-xl font-semibold">{s.title}</h2>
              <p className="mt-2 text-muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <ButtonLink href="/signup" size="lg" className="mt-14">
        Start learning
      </ButtonLink>
    </Container>
  );
}
