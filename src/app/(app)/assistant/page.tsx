import type { Metadata } from "next";
import { Assistant } from "@/components/app/Assistant";

export const metadata: Metadata = { title: "Learning assistant" };

export default function AssistantPage() {
  return <Assistant />;
}
