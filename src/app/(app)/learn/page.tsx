import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Loader } from "@/components/lv/bits";
import { getLearner } from "@/lib/auth";

/** /learn opens the learner's active language, or the world picker for visitors. */
export default function LearnIndex() {
  return (
    <Suspense fallback={<Loader />}>
      <GoToLanguage />
    </Suspense>
  );
}

async function GoToLanguage() {
  const me = await getLearner();
  redirect(me?.activeLanguage ? `/learn/${me.activeLanguage}` : "/languages");
  return null;
}
