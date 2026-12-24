import { Suspense } from "react";
import { getLearner } from "@/lib/auth";
import { Nav } from "./Nav";

async function NavWithUser() {
  const l = await getLearner();
  return <Nav user={l && { displayName: l.displayName, currentStreak: l.currentStreak, totalXp: l.totalXp, avatarUrl: l.avatarUrl }} />;
}

/** The nav bar with the signed-in learner streamed in. */
export function SiteNav() {
  return (
    <Suspense fallback={<Nav />}>
      <NavWithUser />
    </Suspense>
  );
}
