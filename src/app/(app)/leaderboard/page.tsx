import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Leaderboard } from "@/components/app/Leaderboard";
import { Loader, Notice } from "@/components/lv/bits";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Leaderboard" };

type DbRow = { rank: number; user_id: string; username: string; avatar: string; xp: number };

export default function LeaderboardPage() {
  return (
    <section className="band">
      <div className="wrap">
        <h1 style={{ fontSize: "clamp(36px, 5vw, 52px)" }}>Leaderboard</h1>
        <p className="sub">Learners around the world, ranked by XP earned in lessons.</p>
        <Suspense fallback={<Loader />}>
          <Board />
        </Suspense>
      </div>
    </section>
  );
}

async function Board() {
  const supabase = await createClient();
  const [{ data: auth }, weekly, allTime] = await Promise.all([
    supabase.auth.getUser(),
    supabase.rpc("get_leaderboard", { p_period: "weekly", p_limit: 50 }),
    supabase.rpc("get_leaderboard", { p_period: "all", p_limit: 50 }),
  ]);
  if (weekly.error || allTime.error) return <Notice>The leaderboard couldn&apos;t be loaded. Please refresh the page.</Notice>;
  const me = auth.user?.id;
  // Only what the page needs goes to the browser: no user ids.
  const rows = (data: DbRow[] | null) =>
    (data ?? []).map((r) => ({ rank: Number(r.rank), username: r.username, avatar: r.avatar, xp: Number(r.xp), you: r.user_id === me }));
  const w = rows(weekly.data as DbRow[] | null);
  const a = rows(allTime.data as DbRow[] | null);
  return (
    <>
      {a.length === 0 && (
        <Notice className="mb-6">
          Nobody has earned XP yet. Finish a lesson to be the first on the board.{!me && <> <Link href="/signup">Create an account</Link> to take part.</>}
        </Notice>
      )}
      <Leaderboard weekly={w} allTime={a} />
    </>
  );
}
