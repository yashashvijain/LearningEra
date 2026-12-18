import type { Metadata } from "next";
import { Leaderboard } from "@/components/app/Leaderboard";
import { PreviewNotice } from "@/components/ui/primitives";
import { sampleLeaderboard } from "@/lib/sample/learner";

export const metadata: Metadata = { title: "Leaderboard" };

export default function LeaderboardPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Leaderboard</h1>
        <p className="mt-1 text-muted">Learners around the world, ranked by XP.</p>
      </div>
      <PreviewNotice>
        These names are fictional sample data. From Phase 3 the leaderboard is calculated from real accounts and
        server-validated XP.
      </PreviewNotice>
      <Leaderboard weekly={sampleLeaderboard.weekly} allTime={sampleLeaderboard.allTime} />
    </div>
  );
}
