import type { Metadata } from "next";
import { PageHead } from "@/components/lv/PageHead";
import Link from "next/link";

export const metadata: Metadata = { title: "How it works" };

const SECTIONS = [
  {
    title: "A clear path",
    text: "Each language has a course split into levels and topics: greetings, numbers, food, directions and more. Each topic has a few short lessons, and the next one opens when you finish the one before.",
  },
  {
    title: "New words, introduced gently",
    text: "A lesson starts with story cards for its new words and sentences. Each has a drawing, the native script, a romanized reading and its meaning, played at normal speed, slowly or word by word.",
  },
  {
    title: "Twelve kinds of practice",
    text: "Match pictures and words, listen and choose, fill the gap, put words in order, translate, build meanings, flip flashcards, answer questions about a recording, reply in a scene and say phrases out loud.",
  },
  {
    title: "Wrong answers come back",
    text: "Miss a question and it returns later in the same lesson with its answers reshuffled. The lesson only finishes once you've got every question right.",
  },
  {
    title: "Help when you need it",
    text: "When something doesn't make sense, the learning assistant can explain the grammar, give more examples, or practise a conversation with you, outside your lessons so they stay focused.",
  },
  {
    title: "Little and often",
    text: "Set a daily goal of five to twenty minutes. Streaks, XP, stars and badges keep track, and the leaderboard is there if you like a little friendly competition.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
    <PageHead title="How it works" sub="Look, listen, practise, then use it. Every lesson follows the same rhythm." />
    <section className="band tinted">
      <div className="wrap">
        <ol className="steps">
          {SECTIONS.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <Link href="/signup" className="btn btn-lg" style={{ marginTop: 36 }}>
          Start learning
        </Link>
      </div>
    </section>
    </>
  );
}
