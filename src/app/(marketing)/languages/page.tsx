import type { Metadata } from "next";
import { LanguageCard } from "@/components/marketing/LanguageCard";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { LANGUAGES } from "@/content";

export const metadata: Metadata = { title: "Languages" };

export default function LanguagesPage() {
  return (
    <Container className="py-14 sm:py-20">
      <SectionHeading as="h1"
        eyebrow="Languages"
        title="What would you like to learn?"
        intro="Each language has a structured beginner course. Japanese, Korean and Chinese also have a writing course to help you read."
      />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LANGUAGES.map((l) => (
          <li key={l.code}>
            <LanguageCard language={l} detailed />
          </li>
        ))}
      </ul>
    </Container>
  );
}
