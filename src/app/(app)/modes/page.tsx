import type { Metadata } from "next";
import { MethodGrid } from "@/components/lv/MethodGrid";
import { LANGUAGES, MODES } from "@/content";

export const metadata: Metadata = { title: "Learning modes" };

export default function ModesPage() {
  return (
    <section className="band band-ink">
      <div className="wrap">
        <p className="kicker">Learn your way</p>
        <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)" }}>Twelve learning modes</h1>
        <p className="lead" style={{ maxWidth: 720 }}>
          Prefer listening? Love building sentences? Pick a mode and practise only that way. Every mode has {2} lessons in each of the{" "}
          {LANGUAGES.length} languages: {MODES.length * LANGUAGES.length * 2} lessons in all.
        </p>
        <MethodGrid />
      </div>
    </section>
  );
}
