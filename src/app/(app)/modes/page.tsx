import type { Metadata } from "next";
import { PageHead } from "@/components/lv/PageHead";
import { MethodGrid } from "@/components/lv/MethodGrid";
import { LANGUAGES, MODES } from "@/content";

export const metadata: Metadata = { title: "Learning modes" };

export default function ModesPage() {
  return (
    <>
      <PageHead
        kicker="Learn your way"
        title="Twelve learning modes"
        sub={`Prefer listening? Love building sentences? Pick a mode and practise only that way. ${MODES.length * LANGUAGES.length * 2} lessons across ${LANGUAGES.length} languages.`}
      />
      <section className="band band-ink">
        <div className="wrap">
          <MethodGrid />
        </div>
      </section>
    </>
  );
}
