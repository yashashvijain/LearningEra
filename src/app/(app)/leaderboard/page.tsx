import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Leaderboard, type Board as BoardData } from "@/components/app/Leaderboard";
import { Medal } from "@/components/app/Medal";
import { Loader } from "@/components/lv/bits";
import { Scape } from "@/components/lv/Scape";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Leaderboard" };

type DbRow = { rank: number; user_id: string; username: string; xp: number };
type DbRank = { rank: number; xp: number };

export default function LeaderboardPage() {
  return (
    <section className="arena">
      <Scape name="home" />
      <div className="wrap">
        <div className="arena-head">
          <h1>Leaderboard</h1>
          <p className="lead">Learners around the world, ranked by the XP they earn in lessons.</p>
        </div>
        <Suspense fallback={<Loader />}>
          <Board />
        </Suspense>
      </div>
    </section>
  );
}

function Message({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="arena-empty">
      <div className="medals">
        <Medal place={2} size={62} />
        <Medal place={1} size={86} />
        <Medal place={3} size={62} />
      </div>
      <h2>{title}</h2>
      <p>{text}</p>
      {children}
    </div>
  );
}

async function Board() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  // The database only shares rankings with signed-in learners.
  if (!user)
    return (
      <Message title="Log in to see the rankings" text="The board shows learners' usernames, so it's open to members only. Joining is free.">
        <div className="summary-btns">
          <Link href="/signup" className="btn btn-lg">
            Create an account
          </Link>
          <Link href="/login?next=/leaderboard" className="btn btn-lg btn-ghost">
            Log in
          </Link>
        </div>
      </Message>
    );

  const load = async (period: "weekly" | "all"): Promise<BoardData | null> => {
    const [board, mine] = await Promise.all([supabase.rpc("get_leaderboard", { p_period: period, p_limit: 50 }).select("rank, user_id, username, xp"), supabase.rpc("get_my_rank", { p_period: period })]);
    if (board.error) return null;
    // Only what the page needs goes to the browser: no user ids.
    const rows = ((board.data ?? []) as DbRow[]).map((r) => ({ rank: Number(r.rank), username: r.username, xp: Number(r.xp), you: r.user_id === user.id }));
    const me = ((mine.data ?? []) as DbRank[])[0];
    return { rows, me: me ? { rank: Number(me.rank), xp: Number(me.xp) } : null };
  };
  const [weekly, allTime] = await Promise.all([load("weekly"), load("all")]);
  if (!weekly || !allTime)
    return (
      <Message title="The leaderboard didn't load" text="Something went wrong on our side. Please try again in a moment.">
        <a href="/leaderboard" className="btn btn-lg">
          Try again
        </a>
      </Message>
    );

  // The database starts each week on Monday, 00:00 UTC.
  const left = 7 - ((new Date().getUTCDay() + 6) % 7);
  return <Leaderboard weekly={weekly} allTime={allTime} weekNote={left === 1 ? "The week ends tonight at midnight UTC." : `${left} days left this week. It restarts on Monday.`} />;
}
