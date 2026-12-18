import { redirect } from "next/navigation";
import { sampleLearner } from "@/lib/sample/learner";

/** /learn opens the learner's active language programme. */
export default function LearnIndex() {
  redirect(`/learn/${sampleLearner.activeLanguage}`);
}
