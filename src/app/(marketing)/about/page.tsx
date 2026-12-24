import type { Metadata } from "next";
import { PageHead } from "@/components/lv/PageHead";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
    <PageHead kicker="About" title={<>Why we built {site.name}</>} />
    <section className="band tinted">
      <div className="wrap prose">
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
    </>
  );
}
