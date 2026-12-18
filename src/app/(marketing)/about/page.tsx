import type { Metadata } from "next";
import { Illustration } from "@/components/illustrations/Illustration";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <Container className="max-w-3xl py-14 sm:py-20">
      <Eyebrow>About</Eyebrow>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Why we built {site.name}</h1>
      <div className="mt-8 space-y-5 text-lg text-muted">
        <p>
          Learning a language should feel calm and clear. We wanted lessons that show you a word, let you hear it properly,
          and help you use it, without noise, without pressure and without pretending you&apos;re playing a game.
        </p>
        <p>
          Every word and sentence is written by hand and checked, with its native script and a reading you can follow.
          The drawings are our own, made to make each word easy to remember.
        </p>
        <p>
          We keep the motivation gentle: a daily goal, a streak, some badges. The rest of your time goes into learning.
        </p>
      </div>
      <div className="mt-12 flex items-center gap-5">
        <Illustration name="plant" size={64} />
        <ButtonLink href="/languages">Explore languages</ButtonLink>
      </div>
    </Container>
  );
}
