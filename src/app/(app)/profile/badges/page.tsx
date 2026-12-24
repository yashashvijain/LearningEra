import type { Metadata } from "next";
import { BadgeCard } from "@/components/app/BadgeArt";
import { badgesFor, getCompletions, requireLearner } from "@/lib/auth";

export const metadata: Metadata = { title: "Badges" };

export default async function BadgesPage() {
  const me = await requireLearner("/profile/badges");
  const badges = badgesFor(me, await getCompletions(me));
  const earned = badges.filter((b) => b.level > 0);
  const locked = badges.filter((b) => b.level === 0);
  return (
    <>
      <h2>Earned ({earned.length})</h2>
      {earned.length ? (
        <ul className="badge-grid">
          {earned.map((b) => (
            <BadgeCard key={b.id} badge={b} />
          ))}
        </ul>
      ) : (
        <p className="sub">Finish your first lesson and your first badge will appear here.</p>
      )}
      {locked.length > 0 && (
        <>
          <h2>Still to earn ({locked.length})</h2>
          <ul className="badge-grid">
            {locked.map((b) => (
              <BadgeCard key={b.id} badge={b} />
            ))}
          </ul>
        </>
      )}
    </>
  );
}
