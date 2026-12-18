import type { Metadata } from "next";
import { Onboarding } from "@/components/forms/Onboarding";
import { LANGUAGES } from "@/content";

export const metadata: Metadata = { title: "Get started" };

export default function OnboardingPage() {
  return <Onboarding languages={LANGUAGES} />;
}
