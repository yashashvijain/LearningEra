import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="band">
      <div className="wrap prose">
        <p className="kicker" style={{ color: "var(--accent-ink)" }}>
          About
        </p>
        <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)" }}>Why we built {site.name}</h1>
        <p>
          Learning a language should feel like exploring, not like homework. So every language is a world of its own: you
          meet each word with a picture and a voice, then build it, hear it and use it until it sticks.
        </p>
        <p>
          Every word and sentence is written by hand and checked, with its native script and a reading you can follow. The
          drawings are our own, made to make each word easy to remember.
        </p>
        <p>
          The motivation is there when you want it: a daily goal, a streak, XP and badges. Get something wrong and it simply
          comes back later in the lesson, until you&apos;ve got it.
        </p>
        <Link href="/#worlds" className="btn btn-lg" style={{ marginTop: 18 }}>
          Choose a world
        </Link>
      </div>
    </section>
  );
}
