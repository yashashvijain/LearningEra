import { Suspense } from "react";
import { getLearner } from "@/lib/auth";
import { Nav } from "./Nav";

async function NavWithUser({ app }: { app: boolean }) {
  const l = await getLearner();
  return <Nav app={app} user={l && { displayName: l.displayName, currentStreak: l.currentStreak, totalXp: l.totalXp }} />;
}

/** The nav bar with the signed-in learner streamed in. */
export function SiteNav({ app = false }: { app?: boolean }) {
  return (
    <Suspense fallback={<Nav app={app} />}>
      <NavWithUser app={app} />
    </Suspense>
  );
}
